// auth.ts (in your project root)
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import clientPromise from "@/lib/mongoClient"
import dbConnect from "@/lib/dbConnect"
import UserModel from '@/models/user'

// This is the core of the new setup
export const { handlers, signIn, signOut, auth } = NextAuth({
  // 1. ADAPTER
  adapter: MongoDBAdapter(clientPromise),
  
  // 2. PROVIDERS
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  
  // 3. SESSION STRATEGY
  session: {
    strategy: "jwt",
  },
  
  // 4. EVENTS - THIS IS THE FIX
  events: {
    async createUser({ user }) {
      // When a new user is created, update them with default role
      await dbConnect();
      await UserModel.findByIdAndUpdate(
        user.id,
        {
          $set: {
            role: "USER",
            addresses: [],
            orders: [],
            products: []
          }
        },
        { new: true }
      );
    }
  },
  
  // 5. CALLBACKS
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // On initial sign-in
        await dbConnect();
        const dbUser = await UserModel.findById(user.id);
        if (dbUser) {
          token.id = dbUser._id.toString();
          token.role = dbUser.role;
        }
      }
      return token;
    },
    async session({ session, token }) {
      // Add info to the session object
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as "USER" | "ADMIN";
      }
      return session;
    },
  },
})