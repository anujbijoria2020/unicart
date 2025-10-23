import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

// console.log(BACKEND_URI)

export interface AddProductPayload {
    _id?:string|undefined;
    images: string[]; 
  title: string;
  category: "jeans" | "tshirt" | "shirt" | "trousers" | "hoodie" | "jackets" | "trackpants" | "sweatshirts";
  gender: "men" | "women" | "girl" | "boy";
  price: number;
  salePrice?: number;
  size: "s" | "m" | "l" | "xl" | "xxl";
  brand: string;
  color: string;
  description: string;
  totalStock: number;
  tags?: string;
}


const initialState = {
isLoading:false,
productList:[]
}

export const addNewProduct = createAsyncThunk<{ success: boolean }, AddProductPayload>(
  "admin/products/addproducts",
  async (formData: AddProductPayload) => {
   try{
     const result = await axios.post(`${BACKEND_URI}/api/admin/products/addProduct`, formData, {
      headers: { "Content-Type": "application/json" },
    });
    return result.data; 
   }catch(error){
    console.log(error);
   }
  }
);


export const  fetchAllProducts = createAsyncThunk("admin/products/fetchAllProducts",async()=>{
    const result = await axios.get(`${BACKEND_URI}/api/admin/products/fetchProducts`,{
        headers:{
            "Content-Type":"application/json"
        }
    });
    return result.data;
});


export const  editProduct = createAsyncThunk("admin/products/editProduct",async({productId,formData}:{ productId: string; formData: AddProductPayload })=>{
    const result = await axios.put(`${BACKEND_URI}/api/admin/products/editProduct/${productId}`,formData,{
        headers:{
            "Content-Type":"application/json"
        }
    });
    return result.data;
});


export const  deleteProduct = createAsyncThunk("admin/products/deleteProduct",async(productId:string)=>{
    const result = await axios.delete(`${BACKEND_URI}/api/admin/products/deleteProduct/${productId}`,{
        headers:{
            "Content-Type":"application/json"
        }
    });
    return result.data;
});


const AdminProductSlice = createSlice({
    name:"adminProduct",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
   builder
   .addCase(addNewProduct.pending,(state)=>{
    state.isLoading =  true
   }).addCase(addNewProduct.fulfilled,(state)=>{
    state.isLoading = false;
   }).addCase(addNewProduct.rejected,(state)=>{
    state.isLoading = false;
   })
   .addCase(fetchAllProducts.pending,(state)=>{
    state.isLoading=true
   }).addCase(fetchAllProducts.fulfilled,(state,action)=>{
    console.log(action.payload.data);
    state.isLoading = false;
    state.productList = action.payload.data!;
   }).addCase(fetchAllProducts.rejected,(state)=>{
    state.isLoading = false;
    state.productList= []
   })
   .addCase(deleteProduct.pending,(state)=>{
    state.isLoading=true
   }).addCase(deleteProduct.fulfilled,(state)=>{
    state.isLoading = false;
   }).addCase(deleteProduct.rejected,(state)=>{
    state.isLoading = false;
   })
    }
});

export default AdminProductSlice.reducer;