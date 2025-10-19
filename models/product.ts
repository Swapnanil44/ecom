import mongoose, { model, models, Schema, Types } from "mongoose";

export interface IProduct {
  seller: Types.ObjectId;
  name: string;
  description: string;
  image: string;
  stock: number;
  price: number;
  isOutOfStock: boolean;
}

const ProductSchema = new Schema<IProduct>(
  {
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    isOutOfStock: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default (models.Product as mongoose.Model<IProduct>) ||
  model<IProduct>("Product", ProductSchema);
