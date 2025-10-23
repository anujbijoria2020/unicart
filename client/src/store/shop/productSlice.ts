
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Product } from "../../../../server/src/models/Product";

const BACKEND_URI = import.meta.env.VITE_BACKEND_URI


const initialState  ={
    isLoading:false,
    productList:[],
    productDetails:null
}


export const fetchAllFilteredProducts = createAsyncThunk("/products/fetchAllFilteredProducts",async({filterParams,sortParams}:any)=>{
   console.log(sortParams);
    const query = new URLSearchParams({
        ...filterParams,
        sortBy:sortParams
    });

    const result = await axios.get(`${BACKEND_URI}/api/shop/products/fetch?${query}`,);
    return result.data;
})

export const getProductDetails = createAsyncThunk("/products/getProductDetails",async({ProductId}:{ProductId:string})=>{
    const result = await axios.get(`${BACKEND_URI}/api/shop/products/getProductDetails/${ProductId}`,);
    return result.data;
})

 const shoppingProductSlice = createSlice({
name:"shoppingProducts",
initialState,
reducers:{},
extraReducers:(builder)=>{
    builder.addCase(fetchAllFilteredProducts.pending,(state)=>{
        state.isLoading =true;
    }).addCase(fetchAllFilteredProducts.fulfilled,(state,action)=>{
        console.log("from fulfilled : ",action.payload.products);
        state.isLoading = false;
        state.productList = action.payload.products || null;
    }).addCase(fetchAllFilteredProducts.rejected,(state)=>{
        state.isLoading = false;
        state.productList = [];
    }).addCase(getProductDetails.pending,(state)=>{
        state.isLoading = true;
    }).addCase(getProductDetails.fulfilled,(state,action)=>{
        console.log(action.payload);
        state.isLoading = false;
        state.productDetails =action.payload;
    }).addCase(getProductDetails.rejected,(state)=>{
        state.isLoading = false;
    });
}
});

export default shoppingProductSlice.reducer;