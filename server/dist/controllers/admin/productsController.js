import { uploadToCloudinary } from "../../utils/cloudinary.js";
import { Product } from '../../models/Product.js';
export const uploadProductImages = async (req, res) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({ success: false, message: "No files uploaded" });
        }
        const urls = await uploadToCloudinary(files);
        res.status(200).json({
            success: true,
            message: "Images uploaded successfully",
            urls,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Image upload failed",
        });
    }
};
export const AddProduct = async (req, res) => {
    try {
        const { images, title, category, gender, price, salePrice, size, brand, color, description, totalStock, tags } = req.body;
        const createdProduct = new Product({
            images,
            title,
            category,
            gender,
            price,
            salePrice,
            size,
            brand,
            color,
            description,
            totalStock,
            tags
        });
        await createdProduct.save();
        res.status(200).json({
            success: true,
            message: "Product created successfully",
            data: createdProduct
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error occured"
        });
    }
};
export const FetchAllProducts = async (req, res) => {
    try {
        const listOfProducts = await Product.find({});
        return res.status(200).json({
            success: true,
            message: "products fetched successfully",
            data: listOfProducts
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error occured"
        });
    }
};
export const EditProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        const { images, title, category, gender, price, salePrice, size, brand, color, description, totalstock, tags } = req.body;
        const existingProduct = await Product.findById(productId);
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        const updatedProduct = await Product.findByIdAndUpdate(productId, {
            images,
            title,
            description,
            size,
            gender,
            category,
            brand,
            color,
            price,
            salePrice,
            totalstock,
            tags
        });
        return res.status(200).json({
            success: true,
            message: "Product edited successfully",
            data: updatedProduct
        });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Error occured"
        });
    }
};
export const DeleteProduct = async (req, res) => {
    try {
        const { productId } = req.params;
        console.log("Product ID received:", productId);
        if (!productId) {
            return res.status(400).json({
                success: false,
                message: "Product ID is required",
            });
        }
        const existingProduct = await Product.findById(productId);
        console.log("Existing Product:", existingProduct);
        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }
        await Product.deleteOne({ _id: productId });
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error occurred while deleting product",
        });
    }
};
//# sourceMappingURL=productsController.js.map