// types/next-auth.d.ts

import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

// 1. Extend the User session object
declare module "next-auth" {
  interface Session {
    user: {
      /** The user's database ID. */
      id: string;
      /** The user's role. */
      role: "USER" | "ADMIN";
      // ...and the default fields (name, email, image)
    } & DefaultSession["user"]; // This keeps the default properties
  }
}

// 2. Extend the JWT token object
declare module "next-auth/jwt" {
  interface JWT {
    /** The user's database ID. */
    id: string;
    /** The user's role. */
    role: "USER" | "ADMIN";
  }
}