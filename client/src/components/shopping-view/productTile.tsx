import type { AddProductPayload } from "@/store/admin/product-slice";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

export type ShoppingProductCardProps = {
  Product: AddProductPayload;
};

export const ProductTile = ({ Product }: ShoppingProductCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="w-full max-w-[250px] sm:max-w-[280px] mx-auto rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-101"
    onClick={()=>{
      navigate(`/shop/listings/product-details/${Product._id}`);
    }}
    >
      {/* Image Section */}
      <div className="relative h-[230px] sm:h-[250px] overflow-hidden">
        <img
          src={Product.images?.[0]}
          alt={Product.title || "Product image"}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {Product.salePrice ? (
          <Badge className="absolute top-2 left-2 bg-red-700 text-white text-xs px-2 py-0.5">
            Sale
          </Badge>
        ) : (
          <Badge className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-0.5">
            New
          </Badge>
        )}
      </div>

      {/* Content Section */}
      <CardContent className="px-3 py-2">
        <p className="text-xs text-muted-foreground uppercase font-medium">
          {Product.brand}
        </p>
        <h3 className="text-base font-semibold leading-tight line-clamp-1">
          {Product.title}
        </h3>

        <div className="flex items-center gap-2 mt-1">
          <span
            className={`${
              Product.salePrice ? "line-through opacity-70" : ""
            } text-sm font-medium`}
          >
            ₹{Product.price}
          </span>
          {Product.salePrice && (
            <span className="text-sm font-semibold text-red-600">
              ₹{Product.salePrice}
            </span>
          )}
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="px-3 pb-3 pt-0">
        <Button className="w-full text-xs sm:text-sm font-medium py-1.5 rounded-lg">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};
