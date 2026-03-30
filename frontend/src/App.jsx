import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Layouts */
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

/* User Pages */
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderPage from "./pages/OrderPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import ProfilePage from "./pages/ProfilePage";

/* Auth Pages */
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

/* Policy Pages */
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ReturnPolicyPage from "./pages/ReturnPolicyPage";
import ShippingPolicyPage from "./pages/ShippingPolicyPage";
import FAQPage from "./pages/FAQPage";

/* Admin Pages */
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminCouponsPage from "./pages/AdminCouponsPage";
import AddProductPage from "./pages/AddProductPage";
import EditProductPage from "./pages/EditProductPage";
import AddCouponPage from "./pages/AddCouponPage";
import EditCouponPage from "./pages/EditCouponPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import VerifyPhonePage from "./pages/VerifyPhonePage";
import AdminOrderDetailPage from "./pages/AdminOrderDetailPage";
import AdminContactMessagesPage from "./pages/AdminContactMessagesPage";
import AdminNewsletterPage from "./pages/AdminNewsletterPage";
import UnsubscribePage from "./pages/UnsubscribePage";
import SocialAuthSuccessPage from "./pages/SocialAuthSuccessPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import TermsAndConditionsPage from "./pages/TermsAndConditionsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* USER ROUTES */}
        <Route path="/" element={<UserLayout />}>

          <Route index element={<HomePage />} />

          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="product/:id" element={<ProductDetailsPage />} />

          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<CheckoutPage />} />

          <Route path="order/:id" element={<OrderPage />} />
          <Route path="order-success/:id" element={<OrderSuccessPage />} />
          <Route path="my-orders" element={<MyOrdersPage />} />

          <Route path="profile" element={<ProfilePage />} />

          {/* Policies */}
          <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="return-policy" element={<ReturnPolicyPage />} />
          <Route path="shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
<Route
  path="/terms-and-conditions"
  element={<TermsAndConditionsPage />}
/>
<Route path="verify-email" element={<VerifyEmailPage />} />
<Route path="verify-phone" element={<VerifyPhonePage />} />
<Route path="unsubscribe/:token" element={<UnsubscribePage />} />
        {/* AUTH ROUTES */}
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
       <Route path="/social-auth-success" element={<SocialAuthSuccessPage />} />
        <Route path="reset-password/" element={<ResetPasswordPage />} />
        </Route>

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminLayout />}>

          <Route path="dashboard" element={<AdminDashboardPage />} />

          <Route path="users" element={<AdminUsersPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="coupons" element={<AdminCouponsPage />} />

          <Route path="product/add" element={<AddProductPage />} />
          <Route path="product/edit/:id" element={<EditProductPage />} />
<Route path="newsletter" element={<AdminNewsletterPage />} />
          <Route path="coupon/add" element={<AddCouponPage />} />
          <Route path="coupon/edit/:id" element={<EditCouponPage />} />
<Route path="order/:id" element={<AdminOrderDetailPage />} />
<Route path="contact-messages" element={<AdminContactMessagesPage />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
