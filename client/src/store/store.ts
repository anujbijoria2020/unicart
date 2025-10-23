import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authslice/index";
import adminProductSlice from './admin/product-slice/index'
import shoppingProductSlice from './shop/productSlice'

const store = configureStore({
    reducer:{
        auth:authReducer,
        adminProduct:adminProductSlice,
        shopProduct:shoppingProductSlice
    }
})

export default store;
export type Rootstate = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;