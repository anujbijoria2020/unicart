import express from 'express';
import { getFilteredProducts, getProductDetails } from '../controllers/shop/products-control.js';
const userProductRouter = express.Router();
userProductRouter.get("/fetch", getFilteredProducts);
userProductRouter.get("/getProductDetails/:ProductId", getProductDetails);
export default userProductRouter;
//# sourceMappingURL=userProductRouter.js.map