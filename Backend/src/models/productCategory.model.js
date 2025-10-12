import mongoose from "mongoose";

const productCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    count: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("ProductCategory", productCategorySchema, "product-categories");
