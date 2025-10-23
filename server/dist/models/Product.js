import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    images: { type: (Array) },
    title: { type: String },
    description: { type: String },
    category: { type: String },
    gender: { type: String },
    brand: { type: String },
    price: { type: Number },
    salePrice: { type: Number },
    totalStock: { type: Number },
    size: { type: String },
    color: { type: String },
    Tags: { type: (Array) }
}, { timestamps: true });
export const Product = mongoose.model("Product", productSchema);
//# sourceMappingURL=Product.js.map