import { Route, Routes } from "react-router-dom";
import AuthLayOut from "./components/auth/LayOut";
import { AuthLoginPage } from "./pages/auth/login";
import { AuthRegisterPage } from "./pages/auth/register";
import { AdminLayout } from "./components/admin-view/Layout";
import AdminOrders from "./pages/admin-view/Orders";
import AdminProducts from "./pages/admin-view/Products";
import AdminDashBoard from "./pages/admin-view/dashBoard";
import { ShoppingLayOut } from "./components/shopping-view/LayOut";
import NotFound from "./pages/NotFound";
import ShoppingHome from "./pages/shopping-view/home";
import ShoppingCheckoutPage from "./pages/shopping-view/checkout";
import ProductListings from "./pages/shopping-view/listings";
import UserAccount from "./pages/shopping-view/account";
import UnAuthPage from "./pages/unAuthPage";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, Rootstate } from "./store/store";
import { useAuthRedirect } from "./components/commonComponents/useAuthRedirect";
import ProductDetails from './pages/shopping-view/productDetails'
import { useEffect } from "react";
import { checkAuth } from "./store/authslice";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated, user, isLoading } = useSelector(
    (state: Rootstate) => state.auth
  );

  // useEffect(() => {
  //   dispatch(checkAuth());
  // }, []);

  useAuthRedirect({ isAuthenticated, user, isLoading });

  return (
    <div className="flex flex-col overflow-hidden bg-white dark:bg-black">
      <Routes>
        <Route path="/auth" element={<AuthLayOut />}>
          <Route path="login" element={<AuthLoginPage />} />
          <Route path="register" element={<AuthRegisterPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="orders" element={<AdminOrders />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="dashboard" element={<AdminDashBoard />} />
        </Route>

        <Route path="/shop" element={<ShoppingLayOut />}>
          <Route path="home" element={<ShoppingHome />} />
          <Route path="checkout" element={<ShoppingCheckoutPage />} />
          <Route path="listings" element={<ProductListings />} />
          <Route path="account" element={<UserAccount />} />
          <Route path="listings/product-details/:ProductId" element={<ProductDetails/>}/>
        </Route>

        <Route path="*" element={<NotFound />} />
        <Route path="/unauth-page" element={<UnAuthPage />} />
      </Routes>
    </div>
  );
}

export default App;
