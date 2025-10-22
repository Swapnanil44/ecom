import mongoose, { Schema, models, model, Document } from "mongoose";

export enum UserTypeEnum{
  USER = "USER",
  ADMIN = "ADMIN"
}
// 1. Define the User Interface
export interface IUser{
  // Fields managed by NextAuth
  name?: string;
  email: string;
  image?: string;
  emailVerified?: Date;

  // Your Custom E-commerce Fields
  role: "USER" | "ADMIN";
  addresses: Schema.Types.ObjectId[];
  orders: Schema.Types.ObjectId[];
  products: Schema.Types.ObjectId[];
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// 2. Define the Mongoose Schema
const UserSchema = new Schema<IUser>(
  {
    name: String,
    email: {
      type: String,
      unique: true,
      required: true,
    },
    image: String,
    emailVerified: Date,

    // --- Your Custom Fields ---
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER", // Default role for new sign-ups
    },
    addresses: [
      {
        type: Schema.Types.ObjectId,
        ref: "Address",
      },
    ],
    orders: [
      {
        type: Schema.Types.ObjectId,
        ref: "Order",
      },
    ],
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product"
      }
    ]
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// 3. Export the Model
// Note: The NextAuth adapter will *automatically* create and manage
// 'accounts', 'sessions', and 'verification_tokens' collections.
// You only need to define the Mongoose model for 'User'.
const User = models.User || model<IUser>("User", UserSchema);

export default User as mongoose.Model<IUser>;