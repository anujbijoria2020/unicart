import { Product } from "../../models/Product.js";
export const getFilteredProducts = async (req, res) => {
    try {
        const { gender = "", category = "", size = "", color = "", priceRange = "", sortBy = "price_low_high", } = req.query;
        console.log(sortBy);
        const filters = {};
        // Category filter
        if (category) {
            filters.category = { $in: category.split(",") };
        }
        // Gender filter
        if (gender) {
            filters.gender = { $in: gender.split(",") };
        }
        // Size filter
        if (size) {
            filters.size = { $in: size.split(",") };
        }
        // Color filter
        if (color) {
            filters.color = { $in: color.split(",") };
        }
        // Price range filter (example: "0-100")
        if (priceRange) {
            const [min, max] = priceRange.split("-").map(Number);
            filters.price = { $gte: min, $lte: max };
        }
        // Sorting logic
        let sort = {};
        switch (sortBy) {
            case "price_low_high":
                sort.price = 1;
                break;
            case "price_high_low":
                sort.price = -1;
                break;
            case "newest":
                sort.createdAt = -1;
                break;
            default:
                sort.price = 1;
        }
        // Fetch products
        const products = await Product.find(filters).sort(sort);
        return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            count: products.length,
            products,
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error occurred while fetching products",
        });
    }
};
export const getProductDetails = async (req, res) => {
    const { ProductId } = req.params;
    console.log(ProductId);
    try {
        if (!ProductId)
            return res.status(404).json({
                success: false,
                message: "Product Id is required for details"
            });
        const product = await Product.findById(ProductId);
        if (!product)
            return res.status(404).json({
                success: false,
                message: "Product not founded"
            });
        return res.status(200).json({
            success: true,
            message: "Product details fetched successfully",
            ProductDetails: product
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
//# sourceMappingURL=products-control.js.map