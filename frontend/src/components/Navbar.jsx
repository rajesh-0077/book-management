
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);

  // ✅ SAFE loader
  const loadCounts = async () => {
    try {
      if (role === "CUSTOMER") {
        const cartRes = await api.get("/cart");
        const wishRes = await api.get("/wishlist");

        setCartCount(Array.isArray(cartRes.data) ? cartRes.data.length : 0);
        setWishlistCount(Array.isArray(wishRes.data) ? wishRes.data.length : 0);
      }

      if (role === "ADMIN") {
        const fbRes = await api.get("/admin/feedbacks");
        const total = Array.isArray(fbRes.data) ? fbRes.data.length : 0;

        const lastSeen =
          Number(localStorage.getItem("lastSeenFeedbackCount")) || 0;

        const newCount = total - lastSeen;
        setFeedbackCount(newCount > 0 ? newCount : 0);
      }
    } catch (err) {
      console.error("Badge load error:", err);
    }
  };

  // ✅ Token listener
  useEffect(() => {
    const update = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);

  // ✅ Primary load
  useEffect(() => {
    if (token) loadCounts();
  }, [token, role]);

  // ✅ LIVE update listeners
  useEffect(() => {
    const onCart = () => loadCounts();
    const onWish = () => loadCounts();
    const onAdminFeedbackViewed = () => setFeedbackCount(0);

    window.addEventListener("cartUpdated", onCart);
    window.addEventListener("wishlistUpdated", onWish);
    window.addEventListener("adminViewedFeedback", onAdminFeedbackViewed);

    return () => {
      window.removeEventListener("cartUpdated", onCart);
      window.removeEventListener("wishlistUpdated", onWish);
      window.removeEventListener(
        "adminViewedFeedback",
        onAdminFeedbackViewed
      );
    };
  }, [token, role]);

  // ⭐⭐⭐ FIX: force re-render on route change (BACK BUTTON FIX)
  useEffect(() => {
    // location change triggers re-render
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
    window.location.reload();
  };

  // ❗ Hide back button on login/signup
  const hideBack =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* LEFT: Back + Logo */}
        <div className="flex items-center gap-4">

          {/* 🔙 BACK BUTTON */}
          {token && !hideBack && (
            <button
              onClick={() => navigate(-1)}
              className="bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-sm font-semibold transition"
            >
              ⬅ Back
            </button>
          )}

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">
              📚
            </div>
            <h1 className="text-xl font-bold tracking-wide">BookStore</h1>
          </div>
        </div>

        {/* RIGHT: Links */}
        <div className="flex items-center gap-6 text-sm font-medium relative">

          {/* Guest */}
          {!token && (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/signup"
                className="bg-yellow-400 text-black px-3 py-1.5 rounded-lg"
              >
                Signup
              </Link>
            </>
          )}

          {/* ADMIN */}
          {token && role === "ADMIN" && (
            <>
              <Link to="/admin/dashboard">Dashboard</Link>
              <Link to="/admin/books">Books</Link>
              <Link to="/admin/orders">Orders</Link>

              <div className="relative">
                <Link to="/admin/feedback">Feedback</Link>
                {feedbackCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {feedbackCount}
                  </span>
                )}
              </div>

              <Link to="/admin/customers">Customers</Link>
            </>
          )}

          {/* CUSTOMER */}
          {token && role === "CUSTOMER" && (
            <>
              <Link to="/home">Books</Link>

              <div className="relative">
                <Link to="/cart">Cart</Link>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </div>

              <div className="relative">
                <Link to="/wishlist">Wishlist</Link>
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </div>

              <Link to="/profile">Profile</Link>
              <Link to="/feedback">Feedback</Link>
            </>
          )}

          {/* Logout */}
          {token && (
            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1.5 rounded-lg"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
