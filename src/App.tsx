import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/app/Layout";

import Home from "./components/Home";
import Categories from "./components/Categories";
import Shops from "./components/Shops";
import Offers from "./components/Offers";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";

import Shop from "./components/Shops";
import ShopDetails from "./components/shop/ShopDetails";

import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import ForgotPassword from "./components/auth/ForgotPassword";
import VerifyOtp from "./components/auth/VerifyOtp";
import ResetPassword from "./components/auth/ResetPassword";

import Webhook from "./components/Webhook";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Webhook Testing */}
        <Route path="/" element={<Webhook />} />


        {/* Customer Routes (Navbar + Footer) */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />

          <Route
            path="/categories"
            element={<Categories />}
          />

          <Route
            path="/shops"
            element={<Shops />}
          />

          {/* Shop Module */}
          <Route
            path="/shop"
            element={<Shop />}
          />

          <Route
            path="/shop/:id"
            element={<ShopDetails />}
          />

          <Route
            path="/offers"
            element={<Offers />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />
        </Route>


        {/* Auth Routes (No Navbar / Footer) */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/verify-otp"
          element={<VerifyOtp />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />


        {/* 404 */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;