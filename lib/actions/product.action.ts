"use server";
import z from "zod";
import { auth } from "../auth";
import { UTApi } from "uploadthing/server";
import dbConnect from "../dbConnect";
import Product from "@/models/product";
import User from "@/models/user";

const utapi = new UTApi();

const productSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(10).max(1000),
  stock: z.number().int().min(0),
  price: z.number().min(0.01),
});

export async function addProduct(formData: FormData) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized. Please sign in." };
    }
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const stock = parseInt(formData.get("stock") as string);
    const price = parseFloat(formData.get("price") as string);
    const imageFile = formData.get("image") as File;

    const validatedData = productSchema.safeParse({
      name,
      description,
      stock,
      price,
    });

    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.issues[0].message,
      };
    }

    if (!imageFile || !(imageFile instanceof File)) {
      return { success: false, error: "Image file is required" };
    }

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(imageFile.type)) {
      return {
        success: false,
        error: "Invalid image format. Only JPG, PNG, and WEBP are allowed.",
      };
    }

    if (imageFile.size > 5 * 1024 * 1024) {
      return { success: false, error: "Image size must be less than 5MB" };
    }

    const uploadResult = await utapi.uploadFiles(imageFile);

    if (!uploadResult.data) {
      return { success: false, error: "Failed to upload image" };
    }

    const imageUrl = uploadResult.data.url;

    await dbConnect();

    const isOutOfStock = validatedData.data.stock === 0;

    const newProduct = await Product.create({
      seller: session.user.id,
      name: validatedData.data.name,
      description: validatedData.data.description,
      image: imageUrl,
      stock: validatedData.data.stock,
      price: validatedData.data.price,
      isOutOfStock,
    });

    await User.findByIdAndUpdate(
      session.user.id,
      { $push: { products: newProduct._id } },
      { new: true }
    );

    return {
      success: true,
      product: JSON.parse(JSON.stringify(newProduct)),
    };

  } catch (error) {
     console.error("Error adding product:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to add product",
    };
  }
}
