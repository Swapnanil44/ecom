"use server";


import { auth } from "../auth";
import Address from "@/models/address";
import dbConnect from "../dbConnect";
import { revalidatePath } from "next/cache";
import { AddressFormState, AddressSchema } from "../types/address.types";
import User from "@/models/user";


export async function createAddress(
  formState: AddressFormState,
  formData: FormData
): Promise<AddressFormState> {
  const session = await auth();
  if (!session?.user.id) {
    return {
      message: "Not Authenticated please login",
      success: false,
    };
  }
  const userId = session.user.id;

  const rawData = {
    street: formData.get("street"),
    city: formData.get("city"),
    state: formData.get("state"),
    zipCode: formData.get("zipCode"),
    country: formData.get("country"),
    isDefault: formData.get("isDefault") === "on",
  };

  const validationResult = AddressSchema.safeParse(rawData);

  if (!validationResult.success) {
    return {
      message: "Validation failed. Please check your entries.",
      success: false,
      errors: validationResult.error.flatten().fieldErrors,
    };
  }
  const data = validationResult.data;
  try {
    await dbConnect();

    if (data.isDefault) {
      await Address.updateMany(
        { userId: userId, isDefault: true },
        { $set: { isDefault: false } }
      );
    }

    const newAddress = new Address({
      userId: userId,
      street: data.street,
      city: data.city,
      state: data.state,
      zipCode: data.zipCode,
      country: data.country,
      isDefault: data.isDefault,
    });

    await newAddress.save();

    await User.findByIdAndUpdate(
      userId,
      { $push: { addresses: newAddress._id } },
      { new: true }
    );

    revalidatePath("/profile");

    return {
      message: "Address added successfully!",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to add address.",
      success: false,
    };
  }
}
