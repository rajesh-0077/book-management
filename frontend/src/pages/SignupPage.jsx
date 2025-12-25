
// import { useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";

// export default function SignupPage() {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const [msg, setMsg] = useState("");
//   const [error, setError] = useState("");
//   const [showPassword, setShowPassword] = useState(false); // 👈 NEW

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
//   };

//   const signup = async (e) => {
//     e.preventDefault();
//     setError("");

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(form.email)) {
//       setError("Invalid email format");
//       return;
//     }

//     // Password validation
//     if (form.password.length < 6 || form.password.length > 16) {
//       setError("Password must be 6–16 characters");
//       return;
//     }

//     try {
//       await api.post("/auth/signup", form);
//       setMsg("Signup successful! Redirecting...");
//       setTimeout(() => navigate("/login"), 1500);
//     } catch {
//       setError("Signup failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-[80vh]">
//       <form onSubmit={signup} className="bg-white shadow-lg p-8 rounded-lg w-96">
//         <h2 className="text-2xl font-bold text-center mb-6">Customer Signup</h2>

//         {error && <p className="text-red-500 mb-3">{error}</p>}

//         <input
//           name="username"
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Username"
//           value={form.username}
//           onChange={handleChange}
//         />

//         <input
//           name="email"
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//         />

//         {/* ⭐ Password field with Show/Hide icon */}
//         <div className="relative mb-4">
//           <input
//             name="password"
//             type={showPassword ? "text" : "password"}
//             className="w-full border p-2 rounded"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//           />

//           {/* Eye icon */}
//           <span
//             className="absolute right-3 top-3 cursor-pointer text-gray-500"
//             onClick={() => setShowPassword(!showPassword)}
//           >
//             {showPassword ? "👁️" : "👁"}
//           </span>
//         </div>

//         <button className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600">
//           Signup
//         </button>

//         {msg && <p className="text-blue-600 mt-3">{msg}</p>}
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",     // ⭐ NEW FIELD
    password: "",
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const signup = async (e) => {
    e.preventDefault();
    setError("");

    // Email validation
    //const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(form.email)) {
      setError("Invalid email format");
      return;
    }
    

    // ⭐ Phone number validation
    if (!/^\d{10}$/.test(form.phone)) {
      setError("Phone number must be exactly 10 digits");
      return;
    }

    // Password validation
    if (form.password.length < 6 || form.password.length > 16) {
      setError("Password must be 6–16 characters");
      return;
    }

    try {
      await api.post("/auth/signup", form);

      setMsg("Signup successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      const backend = err?.response?.data;

      if (backend === "Email already exists") {
        setError("Email already registered. Try another email.");
      } else if (backend === "Username already exists") {
        setError("Username already taken. Try another one.");
      } else {
        setError("Signup failed");
      }
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={signup} className="bg-white shadow-lg p-8 rounded-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Customer Signup</h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          name="username"
          className="w-full border p-2 rounded mb-4"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />

        <input
          name="email"
          className="w-full border p-2 rounded mb-4"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        {/* ⭐ PHONE NUMBER FIELD */}
        <input
          name="phone"
          className="w-full border p-2 rounded mb-4"
          placeholder="Phone Number (10 digits)"
          value={form.phone}
          onChange={handleChange}
          maxLength="10"
        />

        {/* ⭐ Password field with Show/Hide icon */}
        <div className="relative mb-4">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            className="w-full border p-2 rounded"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "👁️" : "👁"}
          </span>
        </div>

        <button className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600">
          Signup
        </button>

        {msg && <p className="text-blue-600 mt-3">{msg}</p>}
      </form>
    </div>
  );
}
