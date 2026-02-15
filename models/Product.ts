import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { en: String, fr: String },
  description: { en: String, fr: String },
  price: Number,
  featured: Boolean,
  slug: String
});

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
