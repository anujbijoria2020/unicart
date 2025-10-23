import express from "express";
import { AddProduct, DeleteProduct, EditProduct, FetchAllProducts, uploadProductImages } from "../controllers/admin/productsController.js";
import { upload } from "../utils/cloudinary.js";
const productRouter = express.Router();
productRouter.post("/upload-image", upload.array("product-images"), uploadProductImages);
productRouter.post("/addProduct", AddProduct);
productRouter.get("/fetchProducts", FetchAllProducts);
productRouter.put("/editProduct/:productId", EditProduct);
productRouter.delete("/deleteProduct/:productId", DeleteProduct);
export default productRouter;
//# sourceMappingURL=productRoutes.js.map