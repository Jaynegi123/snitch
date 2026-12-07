import { createBrowserRouter } from "react-router";
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";
import CreateProduct from "../features/product/pages/Createproduct";
import Dashboard from "../features/product/pages/Dashboard";
import Protected from "../components/Protected";
import Home from "../features/product/pages/Home";
import Productdetail from "../features/product/pages/Productdetail";
import Sellerproduct from "../features/product/pages/Sellerproduct";
import Cart from "../features/cart/pages/Cart";
import Applayout from "./Applayout";
import OrderSuccess from "../features/cart/pages/ordersucess";
import Wishlist from "../features/product/pages/Wishlist1";
import Search from "../features/product/pages/Search";

export const routes = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  {
    element: <Applayout />, // layout route: navbar shows on every child page
    children: [
      { path: "/", element: <Home /> },
      { path: "/product/:productId", element: <Productdetail /> },
      {
        path: "/seller",
        children: [
          {
            path: "create-product",
            element: (
              <Protected role="seller">
                <CreateProduct />
              </Protected>
            ),
          },
          {
            path: "dashboard",
            element: (
              <Protected role="seller">
                <Dashboard />
              </Protected>
            ),
          },
          {
            path: "product/:productId",
            element: (
              <Protected role="seller">
                <Sellerproduct />
              </Protected>
            ),
          },
        ],
      },
      {
        path: "/cart",
        element: (
          <Protected>
            <Cart />
          </Protected>
        ),
      },
      {
        path: "/order/success",
        element: <OrderSuccess />,
      },
      {
        path: "/wishlist",
        element: (
          <Protected>
            <Wishlist />
          </Protected>
        ),
      },
      {
        path: "/search",
        element: <Search />,
      },
    ],
  },
]);
