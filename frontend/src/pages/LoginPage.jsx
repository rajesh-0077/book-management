// import { useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";

// export default function LoginPage() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMsg, setErrorMsg] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setErrorMsg("");

//     try {
//       const res = await api.post("/auth/login", { username, password });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);
//       // localStorage.setItem("accessToken", res.data.accessToken);
//       // localStorage.setItem("refreshToken", res.data.refreshToken);
//       // localStorage.setItem("role", res.data.role);


//       if (res.data.role === "ADMIN") {
//         navigate("/admin/dashboard");
//       } else {
//         navigate("/home");
//       }

//       window.location.reload(); // 🔥 force navbar update
//     } catch (err) {
//       setErrorMsg("Invalid credentials");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-[80vh]">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white shadow-lg p-8 rounded-lg w-96"
//       >
//         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

//         <input
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <input
//           className="w-full border p-2 rounded mb-4"
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {errorMsg && <p className="text-red-500 mb-3">{errorMsg}</p>}

//         <button className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import PasswordInput from "../components/PasswordInput";


export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const res = await api.post("/auth/login", { username, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("userId", res.data.userId);

      if (res.data.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/home");
      }

      window.location.reload();
    } catch (err) {
      setErrorMsg("Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg p-8 rounded-lg w-96"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <input
          className="w-full border p-2 rounded mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <PasswordInput
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Enter Password"
/>


        {errorMsg && <p className="text-red-500 mb-3">{errorMsg}</p>}

        <button className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600">
          Login
        </button>

        {/* ⭐ Added Forgot Password link */}
        <div className="text-center mt-4">
          <a href="/forgot-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </a>
        </div>
      </form>
    </div>
  );
}


//above is the corrected code
// import { useState } from "react";
// import api from "../api";
// import { useNavigate } from "react-router-dom";

// export default function LoginPage() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMsg, setErrorMsg] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setErrorMsg("");

//     try {
//       const res = await api.post("/auth/login", {
//         username,
//         password,
//       });

//       // Save data in localStorage
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);
//       localStorage.setItem("userId", res.data.userId); // ✅ important for cart & buy

//       // Redirect based on role
//       if (res.data.role === "ADMIN") {
//         navigate("/admin/dashboard");
//       } else {
//         navigate("/home");
//       }

//       window.location.reload(); // refresh navbar
//     } catch (err) {
//       setErrorMsg("Invalid credentials");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleLogin}
//         className="bg-white p-8 rounded-lg shadow-lg w-96"
//       >
//         <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

//         <input
//           type="text"
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Enter Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <input
//           type="password"
//           className="w-full border p-2 rounded mb-4"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         {errorMsg && (
//           <p className="text-red-500 text-center mb-4">{errorMsg}</p>
//         )}

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }
// // import { useState } from "react";
// // import api from "../api";
// // import { useNavigate } from "react-router-dom";

// // export default function LoginPage() {
// //   const [username, setUsername] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [errorMsg, setErrorMsg] = useState("");
// //   const navigate = useNavigate();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setErrorMsg("");

// //     try {
// //       const res = await api.post("/auth/login", { username, password });


// //       // 🔥 SAVE EVERYTHING
// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);
// //       localStorage.setItem("userId", res.data.userId);  // <<--- IMPORTANT !!!

// //       if (res.data.role === "ADMIN") {
// //         navigate("/admin/dashboard");
// //       } else {
// //         navigate("/home");
// //       }

// //       window.location.reload();
// //     } catch (err) {
// //       setErrorMsg("Invalid credentials");
// //     }
// //   };

// //   return (
// //     <div className="flex justify-center items-center h-[80vh]">
// //       <form onSubmit={handleLogin} className="bg-white shadow-lg p-8 rounded-lg w-96">
// //         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

// //         <input className="w-full border p-2 rounded mb-4"
// //           placeholder="Username"
// //           value={username}
// //           onChange={(e) => setUsername(e.target.value)}
// //         />

// //         <input className="w-full border p-2 rounded mb-4"
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />

// //         {errorMsg && <p className="text-red-500 mb-3">{errorMsg}</p>}

// //         <button className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600">
// //           Login
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }
