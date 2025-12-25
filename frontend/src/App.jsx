
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBooksPage from "./pages/AdminBooksPage";
import CustomerHome from "./pages/CustomerHome";
import CartPage from "./pages/CartPage";
import FeedbackPage from "./pages/FeedbackPage";
import AdminFeedback from "./pages/AdminFeedback";
import Navbar from "./components/Navbar";
import AdminCustomers from "./pages/AdminCustomers";
import CustomerProfile from "./pages/CustomerProfile";
import ProfilePage from "./pages/ProfilePage";
import WishlistPage from "./pages/WishlistPage";


import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import BookDetail from "./pages/BookDetail";

// ⭐ ORDER SYSTEM PAGES
import ProductDetails from "./pages/ProductDetails";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSummary from "./pages/OrderSummary";
import CustomerOrders from "./pages/CustomerOrders";
import AdminOrders from "./pages/AdminOrders";

// ⭐ PAYPAL RETURN PAGES
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailed from "./pages/PaymentFailed";

export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* ROOT LOGIN REDIRECT */}
        <Route
          path="/"
          element={
            token ? (
              <Navigate to={role === "ADMIN" ? "/admin/dashboard" : "/home"} />
            ) : (
              <LoginPage />
            )
          }
        />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* ---------------------------------------------------------- */}
        {/* PAYPAL RETURN ROUTES (PUBLIC) */}
        {/* ---------------------------------------------------------- */}

        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />

        {/* ---------------------------------------------------------- */}
        {/* CUSTOMER ROUTES */}
        {/* ---------------------------------------------------------- */}

        <Route
          path="/home"
          element={role === "CUSTOMER" ? <CustomerHome /> : <Navigate to="/login" />}
        />

        <Route
          path="/cart"
          element={role === "CUSTOMER" ? <CartPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/feedback"
          element={role === "CUSTOMER" ? <FeedbackPage /> : <Navigate to="/login" />}
        />

        {/* ⭐ Product detail */}
        <Route
          path="/book/:id"
          element={role === "CUSTOMER" ? <ProductDetails /> : <Navigate to="/login" />}
        />

        {/* ⭐ Checkout */}
        <Route
          path="/checkout"
          element={role === "CUSTOMER" ? <CheckoutPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/details/:id"
          element={role === "CUSTOMER" ? <BookDetail /> : <Navigate to="/login" />}
        />

        {/* ⭐ Order Summary */}
        <Route
          path="/order-summary/:id"
          element={role === "CUSTOMER" ? <OrderSummary /> : <Navigate to="/login" />}
        />

        {/* ⭐ Customer Orders */}
        <Route
          path="/my-orders"
          element={role === "CUSTOMER" ? <CustomerOrders /> : <Navigate to="/login" />}
        />

        {/* ⭐ Profile */}
        <Route
          path="/profile"
          element={role === "CUSTOMER" ? <ProfilePage /> : <Navigate to="/login" />}
        />
        

        <Route
          path="/wishlist"
          element={role === "CUSTOMER" ? <WishlistPage /> : <Navigate to="/login" />}
        />

        {/* ---------------------------------------------------------- */}
        {/* ADMIN ROUTES */}
        {/* ---------------------------------------------------------- */}

        <Route
          path="/admin/dashboard"
          element={role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/books"
          element={role === "ADMIN" ? <AdminBooksPage /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/feedback"
          element={role === "ADMIN" ? <AdminFeedback /> : <Navigate to="/login" />}
        />

        {/* ⭐ Admin Orders */}
        <Route
          path="/admin/orders"
          element={role === "ADMIN" ? <AdminOrders /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/customers"
          element={role === "ADMIN" ? <AdminCustomers /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin/customers/:id"
          element={role === "ADMIN" ? <CustomerProfile /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
