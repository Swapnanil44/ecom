import mongoose, { Schema, models, model, Document, Types } from "mongoose";
import { IUser } from "./User"; // Import the User interface

// 1. Define the Address Interface
export interface IAddress extends Document {
  userId: Types.ObjectId; // Reference the User's ObjectId
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

// 2. Define the Mongoose Schema
const AddressSchema = new Schema<IAddress>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  country: { type: String, required: true },
  isDefault: {
    type: Boolean,
    default: false,
  },
});

// 3. Export the Model
export default (models.Address as mongoose.Model<IAddress>) ||
  model<IAddress>("Address", AddressSchema);