// import { useState } from "react";
// import api from "../api";

// export default function ForgotPasswordPage() {
//   const [email, setEmail] = useState("");
//   const [msg, setMsg] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg("");
//     setError("");

//     if (!email.includes("@")) {
//       setError("Enter a valid email");
//       return;
//     }

//     try {
//       const res = await api.post("/auth/forgot-password", { email });

//       // ⭐ BUILD RESET URL
//       const resetUrl = `http://localhost:5173/reset-password?token=${res.data.resetToken}`;

//       // ⭐ SHOW CLICKABLE LINK
//       setMsg(resetUrl);
//     } catch (err) {
//       setError("Email not found");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-[80vh]">
//       <form onSubmit={handleSubmit} className="bg-white shadow-lg p-8 rounded-lg w-96">
//         <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>

//         {error && <p className="text-red-500 mb-3">{error}</p>}

//         {msg && (
//           <p className="text-green-600 mb-3 break-all">
//             <a href={msg} className="underline text-blue-600">
//               {msg}
//             </a>
//           </p>
//         )}

//         <input
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <button
//           type="submit"
//           className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
//         >
//           Send Reset Link
//         </button>
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import api from "../api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    try {
      const res = await api.post("/auth/forgot-password", { email });

      // ⭐ BUILD RESET URL
      const resetUrl = `http://localhost:5173/reset-password?token=${res.data.resetToken}`;

      // ⭐ SHOW CLICKABLE LINK
      setMsg(resetUrl);
    } catch (err) {
      setError("Email not found");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-slate-50">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 animate-fadeIn"
      >
        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            🔐 Forgot Password
          </h2>
          <p className="text-base text-slate-500">
            Enter your email to receive a reset link
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-4 text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {msg && (
          <div className="mb-4 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 break-all">
            <p className="mb-1">Reset link generated:</p>
            <a
              href={msg}
              className="text-indigo-600 underline font-semibold"
            >
              {msg}
            </a>
          </div>
        )}

        {/* EMAIL INPUT */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-slate-600 mb-1">
            Email Address
          </label>
          <input
            className="w-full border border-slate-300 rounded-xl px-4 py-3 text-base
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                       transition"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white
                     text-lg font-semibold py-3 rounded-xl shadow-md
                     transition transform hover:-translate-y-0.5"
        >
           Send Reset Link
        </button>
      </form>
    </div>
  );
}
