import { ProductDialog } from "@/components/admin-view/AdminProductDialog";
import { AdminProductTile } from "@/components/admin-view/ProductTile";
import { fetchAllProducts, type AddProductPayload } from "@/store/admin/product-slice";
import type { AppDispatch, Rootstate } from "@/store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const AdminProducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { productList }: any = useSelector<Rootstate>(
    (state: any) => state.adminProduct
  );

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  return (
    <div className="p-8 min-h-screen dark:bg-black w-full">
      {/* Fixed Header Section */}
      <div className="sticky top-0 z-20 bg-white dark:bg-black flex flex-wrap items-center justify-between gap-3 px-2 py-4 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 dark:text-white">
          Admin Products
        </h1>
        <div className="flex-shrink-0">
          <ProductDialog mode="add"/>
        </div>
      </div>

      {/* Products Grid */}
      {productList && productList.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mt-8">
          {productList.map((productItem: AddProductPayload) => (
            <AdminProductTile
              key={productItem._id || productItem.title}
              Product={productItem}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-24">
          <svg
            className="w-20 h-20 text-gray-300 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h18v18H3V3z"
            />
          </svg>
          <p className="text-gray-400 text-lg text-center">
            No products found. Add new products to see them here.
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
