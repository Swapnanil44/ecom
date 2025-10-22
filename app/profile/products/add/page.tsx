import AddProductForm from "@/components/forms/addProductForm";
import {
  Card,
  CardContent,
  CardDescription, // Import CardDescription
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AddProductPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Add New Product</CardTitle>
          {/* ADDED: A description makes the card look more complete */}
          <CardDescription>
            Fill in the details below to add a new product to your store.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AddProductForm />
        </CardContent>
      </Card>
    </div>
  );
}