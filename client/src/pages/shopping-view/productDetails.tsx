import { getProductDetails } from "@/store/shop/productSlice";
import type { AppDispatch } from "@/store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom"

const ProductDetails = () => {
    const {ProductId} = useParams();
     const dispatch = useDispatch<AppDispatch>(); 
    //  const {isLoading,productDetails}:any = useSelector((state:any)=>state.shopProduct);


     const productid = ProductId?.toString();

    useEffect(()=>{
     dispatch(getProductDetails({ProductId:productid!}))
    },[ProductId])

  return (
    <div>
      {ProductId}
    </div>
  )
}

export default ProductDetails
