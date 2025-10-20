import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingCart } from "lucide-react";
import { auth, signIn, signOut } from "@/lib/auth"; // Assuming your auth.ts file is in the root

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "./theme-toggle";

// A helper component for the SignOut button in the dropdown
function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut();
      }}
    >
      <Button type="submit" variant="ghost" className="w-full justify-start">
        Sign Out
      </Button>
    </form>
  );
}

// A helper component for the SignIn button
function SignInButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("google"); // Will redirect to your sign-in page
      }}
    >
      <Button type="submit" variant="ghost">
        Sign In
      </Button>
    </form>
  );
}

export async function Navbar() {
  const session = await auth();
  // console.log(session)
  const user = session?.user;
  const userId = user?.id;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 lg:px-8 w-full">
        {/* === Left Side: Logo and Desktop Nav === */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png" // Replace with your logo path
              alt="Logo"
              width={100} // Original width for aspect ratio
              height={100} // Original height for aspect ratio
            />
            {/* <span className="font-bold hidden sm:inline-block">MyApp</span>  <- REMOVED */}
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/products">
              <Button variant="ghost">Products</Button>
            </Link>
            {user && (
              <Link href={`/dashboard`}>
                <Button variant="ghost">Dashboard</Button>
              </Link>
            )}
          </nav>
        </div>

        {/* === Right Side: Theme Toggle and Auth === 
          Key Change:
          1. Added 'ml-auto' (margin-left: auto) to this group.
             This pushes it all the way to the right.
        */}
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-0 md:gap-4">
            <ThemeToggle />

            {/* ✅ Cart Icon (only when signed in) */}
            {user && (
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <ShoppingCart className="h-10 w-10" />
                </Button>
              </Link>
            )}
          </div>

          {/* Auth Button: Desktop */}
          <div className="hidden md:block">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={user.image ?? ""}
                        alt={user.name ?? "User"}
                      />
                      <AvatarFallback>
                        {user.name?.charAt(0).toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    {user.name ?? "My Account"}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard`}>Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <SignOutButton />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <SignInButton />
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetTitle></SheetTitle>
                <nav className="flex flex-col gap-4 mt-6">
                  {/* We use SheetClose to close the sheet on link click */}
                  <SheetClose asChild>
                    <Link href="/products">
                      <Button variant="ghost" className="w-full justify-start">
                        Products
                      </Button>
                    </Link>
                  </SheetClose>

                  {user && (
                    <SheetClose asChild>
                      <Link href={`/dashboard`}>
                        <Button
                          variant="ghost"
                          className="w-full justify-start"
                        >
                          Dashboard
                        </Button>
                      </Link>
                    </SheetClose>
                  )}

                  {user && (
                    <SheetClose asChild>
                      <Link href={`/cart`}>
                        <Button
                          variant="ghost"
                          className="w-full justify-start"
                        >
                          Cart
                        </Button>
                      </Link>
                    </SheetClose>
                  )}

                  {user && (
                    <SheetClose asChild>
                      <Link href="/profile">
                        <Button
                          variant="ghost"
                          className="w-full justify-start"
                        >
                          Profile
                        </Button>
                      </Link>
                    </SheetClose>
                  )}

                  {user && (
                    <div className="flex items-center gap-2 ml-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={user.image ?? ""}
                          alt={user.name ?? "User"}
                        />
                        <AvatarFallback>
                          {user.name?.charAt(0).toUpperCase() ?? "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">{user.name}</span>
                    </div>
                  )}

                  {user && <SignOutButton />}

                  {!user && <SignInButton />}

                  {/* Mobile Auth Button
                  <div className="mt-4 border-t pt-4">
                    {user ? (
                      <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2 mb-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.image ?? ""} alt={user.name ?? "User"} />
                              <AvatarFallback>
                                {user.name?.charAt(0).toUpperCase() ?? "U"}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm">{user.name}</span>
                          </div>
                        <SheetClose asChild>
                           <Link href="/profile">
                             <Button variant="ghost" className="w-full justify-start">Profile</Button>
                           </Link>
                        </SheetClose>
                        <SignOutButton />
                      </div>
                    ) : (
                      <SignInButton />
                    )}
                  </div> */}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
