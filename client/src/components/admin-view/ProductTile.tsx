import { deleteProduct, fetchAllProducts, type AddProductPayload } from "@/store/admin/product-slice";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, Rootstate } from "@/store/store";
import { toast } from "sonner";
import { ProductDialog } from "./AdminProductDialog";

type AdminProductTileProps = {
  Product: AddProductPayload;
};

export const AdminProductTile = ({ Product }: AdminProductTileProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isLoading}:any = useSelector<Rootstate>((state:any)=>state.adminProduct);



  const handleDeleteProduct = async () => {
    if (!Product._id) return;
    try {
        console.log(Product._id);
        
      await dispatch(deleteProduct(Product._id)).unwrap();
    //   console.log("Deleted:", result);
    toast.success("Product deleted successfully");
      dispatch(fetchAllProducts());

    } catch (err:any) {
        toast.error(err?.message)
      console.error("Delete failed:", err);
    }
  };

  return (
    <Card className="w-full max-w-sm mx-auto bg-white dark:bg-gray-900 shadow-lg hover:shadow-2xl transition-shadow rounded-xl overflow-hidden">
      {/* Product Image */}
      <div className="relative h-60 w-full">
        <img
          src={Product.images[0]}
          alt={Product.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <CardContent className="px-4 py-3">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
          {Product.title}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
          {Product.brand || ""} | {Product.size || ""} | {Product.color ||""}
        </p>
        <div className="flex items-center gap-2">
          <span
            className={`text-lg font-semibold ${
              Product.salePrice ? "line-through text-gray-400" : "text-gray-800 dark:text-white"
            }`}
          >
            &#8377; {Product.price}
          </span>
          {Product.salePrice && (
            <span className="text-lg font-bold text-green-500 dark:text-green-400">
              &#8377; {Product.salePrice}
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          Stock: {Product.totalStock}
        </p>
      </CardContent>

      {/* Action Buttons */}
      <CardFooter className="flex justify-between items-center px-4 py-3">
        <ProductDialog mode="edit" Product={Product}/>
        <Button variant="destructive" onClick={handleDeleteProduct} className="flex-1 ml-2"
        disabled={isLoading}
        >
         {isLoading?"Deleting...":"Delete"}
        </Button>
      </CardFooter>
    </Card>
  );
};
