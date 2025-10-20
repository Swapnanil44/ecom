import Link from 'next/link';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/dbConnect';
import User, { IUser } from '@/models/user';
// IMPORTANT: Import the Address model to register it with Mongoose
import Address, { IAddress } from '@/models/address';

// Import shadcn/ui components
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

// Import Icons
import {
  LayoutDashboard,
  Package,
  Plus,
  ShoppingCart,
  User as UserIcon,
} from 'lucide-react';
import { auth } from '@/lib/auth';
import mongoose, { Types } from 'mongoose';

type LeanAddress = IAddress & {
  _id: Types.ObjectId;
};

type PopulatedUser = Omit<IUser, 'addresses'> & {
  _id: Types.ObjectId;
  addresses: LeanAddress[];
};

export default async function ProfilePage() {
  const session = await auth();

  // 1. Check for session
  if (!session || !session.user || !session.user.email) {
    redirect('/api/auth/signin');
  }

  // 2. Connect to DB
  await dbConnect();

   if (!mongoose.models.Address) {
    // Force import/registration
    Address;
  }

  // 3. Fetch user from DB and populate addresses
  // The Address import above ensures the model is registered
  const user = (await User.findOne({ email: session.user.email })
    .populate('addresses')
    .lean()) as PopulatedUser | null;


  console.log("the user is", user);

  // 4. Handle if user not found in DB
  if (!user) {
    return (
      <div className="flex-1 p-8 pt-6">
        <p>User not found.</p>
      </div>
    );
  }

  // Helper function to get user initials
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
      {/* --- User Info Card --- */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <Avatar className="h-20 w-20">
            <AvatarImage
              src={user.image || ''}
              alt={user.name || 'User profile picture'}
            />
            <AvatarFallback className="text-2xl">
              {user.name ? (
                getInitials(user.name)
              ) : (
                <UserIcon className="h-8 w-8" />
              )}
            </AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <CardTitle className="text-2xl">{user.name}</CardTitle>
            <p className="text-muted-foreground">{user.email}</p>
            <span className="w-fit rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
              {user.role}
            </span>
          </div>
        </CardHeader>
      </Card>

      {/* --- Navigation Buttons --- */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Button asChild variant="outline">
          <Link href="/profile/orders">
            <ShoppingCart className="mr-2 h-4 w-4" />
            View Orders
          </Link>
        </Button>

        <Button asChild variant="outline">
          <Link href="/profile/products">
            <Package className="mr-2 h-4 w-4" />
            My Products
          </Link>
        </Button>

        {(
          <>
            <Button asChild>
              <Link href="/profile/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Link>
            </Button>
            <Button asChild>
              <Link href="/profile/products/add">
                <Plus className="mr-2 h-4 w-4" />
                Add New Product
              </Link>
            </Button>
          </>
        )}
      </div>

      <Separator className="my-8" />

      {/* --- Addresses Section --- */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            My Addresses
          </h2>
          <Button asChild variant="outline">
            <Link href="/profile/addresses/new">
              <Plus className="mr-2 h-4 w-4" />
              Add New Address
            </Link>
          </Button>
        </div>

        {(!user.addresses || user.addresses.length === 0) ? (
          <p className="text-muted-foreground">
            You have not added any addresses yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {user.addresses.map((address) => (
              <Card key={address._id.toString()}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>
                      {address.isDefault
                        ? 'Default Address'
                        : 'Shipping Address'}
                    </span>
                    {address.isDefault && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                        Default
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-sm text-muted-foreground">
                  <p className="font-medium text-primary-foreground">
                    {user.name}
                  </p>
                  <p>{address.street}</p>
                  <p>
                    {address.city}, {address.state} {address.zipCode}
                  </p>
                  <p>{address.country}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}