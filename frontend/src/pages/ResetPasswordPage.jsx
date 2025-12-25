// import { useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import api from "../api";

// export default function ResetPasswordPage() {
//   const [params] = useSearchParams();
//   const token = params.get("token");

//   const [password, setPassword] = useState("");
//   const [msg, setMsg] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg("");
//     setError("");

//     try {
//       const res = await api.post("/auth/reset-password", {
//         token: token,
//         password: password,   // ⭐ EXACT NAME NEEDED BY BACKEND
//       });

//       setMsg("Password reset successfully!");
//     } catch (err) {
//       setError("Invalid or expired token");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-[80vh]">
//       <form onSubmit={handleSubmit} className="bg-white shadow-lg p-8 rounded-lg w-96">
//         <h2 className="text-2xl font-bold text-center mb-6">Reset Password</h2>

//         {error && <p className="text-red-500 mb-3">{error}</p>}
//         {msg && <p className="text-green-600 mb-3">{msg}</p>}

//         <input
//           type="password"
//           className="w-full border p-2 rounded mb-4"
//           placeholder="New Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button
//           type="submit"
//           className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
//         >
//           Reset Password
//         </button>
//       </form>
//     </div>
//   );
// }
// // import { useState } from "react";
// // import api from "../api";
// // import { useNavigate } from "react-router-dom";

// // export default function SignupPage() {
// //   const [form, setForm] = useState({
// //     username: "",
// //     email: "",
// //     password: "",
// //   });

// //   const [msg, setMsg] = useState("");
// //   const [error, setError] = useState("");
// //   const [showPassword, setShowPassword] = useState(false); // 👈 NEW

// //   const navigate = useNavigate();

// //   const handleChange = (e) => {
// //     setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
// //   };

// //   const signup = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     // Email validation
// //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //     if (!emailRegex.test(form.email)) {
// //       setError("Invalid email format");
// //       return;
// //     }

// //     // Password validation
// //     if (form.password.length < 6 || form.password.length > 16) {
// //       setError("Password must be 6–16 characters");
// //       return;
// //     }

// //     try {
// //       await api.post("/auth/signup", form);
// //       setMsg("Signup successful! Redirecting...");
// //       setTimeout(() => navigate("/login"), 1500);
// //     } catch {
// //       setError("Signup failed");
// //     }
// //   };

// //   return (
// //     <div className="flex justify-center items-center h-[80vh]">
// //       <form onSubmit={signup} className="bg-white shadow-lg p-8 rounded-lg w-96">
// //         <h2 className="text-2xl font-bold text-center mb-6">Customer Signup</h2>

// //         {error && <p className="text-red-500 mb-3">{error}</p>}

// //         <input
// //           name="username"
// //           className="w-full border p-2 rounded mb-4"
// //           placeholder="Username"
// //           value={form.username}
// //           onChange={handleChange}
// //         />

// //         <input
// //           name="email"
// //           className="w-full border p-2 rounded mb-4"
// //           placeholder="Email"
// //           value={form.email}
// //           onChange={handleChange}
// //         />

// //         {/* ⭐ Password field with Show/Hide icon */}
// //         <div className="relative mb-4">
// //           <input
// //             name="password"
// //             type={showPassword ? "text" : "password"}
// //             className="w-full border p-2 rounded"
// //             placeholder="Password"
// //             value={form.password}
// //             onChange={handleChange}
// //           />

// //           {/* Eye icon */}
// //           <span
// //             className="absolute right-3 top-3 cursor-pointer text-gray-500"
// //             onClick={() => setShowPassword(!showPassword)}
// //           >
// //             {showPassword ? "👁️" : "🙈"}
// //           </span>
// //         </div>

// //         <button className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600">
// //           Signup
// //         </button>

// //         {msg && <p className="text-blue-600 mt-3">{msg}</p>}
// //       </form>
// //     </div>
// //   );
// // }
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/reset-password", {
        token: token,
        password: password, // ✅ exact backend field
      });

      setMsg("✅ Password reset successfully! You can now login.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError("Invalid or expired reset link");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold text-center mb-2 text-slate-800">
          Reset Password
        </h2>

        <p className="text-sm text-center text-slate-500 mb-6">
          Create a new secure password for your account
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg mb-4">
            {error}
          </div>
        )}

        {msg && (
          <div className="bg-green-50 text-green-700 text-sm px-4 py-2 rounded-lg mb-4">
            {msg}
          </div>
        )}

        {/* PASSWORD */}
        <div className="relative mb-4">
          <label className="text-sm font-medium text-slate-600">
            New Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            className="w-full border rounded-xl px-4 py-3 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            className="absolute right-4 top-[44px] cursor-pointer text-slate-500 select-none"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "👁️" : "👁"}
          </span>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-6">
          <label className="text-sm font-medium text-slate-600">
            Confirm Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            className="w-full border rounded-xl px-4 py-3 mt-1 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg transition"
        >
          Reset Password
        </button>

        {/* INFO */}
        <p className="text-xs text-center text-slate-500 mt-4">
          Make sure your password is strong and unique
        </p>
      </form>
    </div>
  );
}
