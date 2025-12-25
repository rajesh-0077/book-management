// import { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import api from "../api";

// export default function CustomerProfile() {
//   const { id } = useParams();
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     api.get(`/admin/customers/${id}`).then((res) => {
//       setData(res.data);
//     });
//   }, [id]);

//   if (!data) return <p className="p-6 text-slate-500">Loading...</p>;

//   const { user, orders } = data;

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-4">👤 {user.username}'s Profile</h1>

//       <div className="bg-white border p-5 rounded-xl shadow-sm mb-6">
//         <p><b>Username:</b> {user.username}</p>
//         <p><b>Email:</b> {user.email}</p>
//         <p><b>Role:</b> {user.role}</p>
//         <p><b>Total Orders:</b> {orders.length}</p>
//       </div>

//       <h2 className="text-xl font-semibold mb-3">📦 Order History</h2>

//       {orders.length === 0 && (
//         <p className="text-slate-500">No orders yet.</p>
//       )}

//       {orders.map((o) => (
//         <div
//           key={o.id}
//           className="bg-white border p-4 rounded-xl mb-3 shadow-sm"
//         >
//           <p><b>Order ID:</b> {o.id}</p>
//           <p><b>Date:</b> {o.orderDate.replace("T", " • ")}</p>
//           <p><b>Status:</b> {o.status}</p>
//           <p><b>Total:</b> ₹{o.total}</p>

//           <Link
//             to={`/admin/orders/${o.id}`}
//             className="text-blue-600 underline mt-2 inline-block"
//           >
//             View Order →
//           </Link>
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function CustomerProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/admin/customers/${id}`).then((res) => {
      setData(res.data);
    });
  }, [id]);

  if (!data)
    return (
      <p className="p-8 text-center text-lg text-slate-500 animate-pulse">
        Loading profile...
      </p>
    );

  const { user, orders } = data;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 text-slate-900">
        👤 {user.username}'s Profile
      </h1>

      {/* PROFILE CARD */}
      <div className="bg-white border rounded-2xl shadow-md p-6 mb-8 grid md:grid-cols-2 gap-4 text-[15px]">
        <p>
          <span className="font-semibold text-slate-600">Username:</span>{" "}
          {user.username}
        </p>
        <p>
          <span className="font-semibold text-slate-600">Email:</span>{" "}
          {user.email}
        </p>
        <p>
          <span className="font-semibold text-slate-600">Role:</span>{" "}
          {user.role}
        </p>
        <p>
          <span className="font-semibold text-slate-600">Total Orders:</span>{" "}
          {orders.length}
        </p>
      </div>

      {/* ORDER HISTORY */}
      <h2 className="text-2xl font-semibold mb-4 text-slate-800">
        📦 Order History
      </h2>

      {orders.length === 0 && (
        <div className="bg-white rounded-xl shadow p-5 text-slate-500">
          No orders yet.
        </div>
      )}

      <div className="space-y-4">
        {orders.map((o) => (
          <div
            key={o.id}
            className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

              {/* ORDER INFO */}
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Order ID:</span> {o.id}
                </p>
                <p>
                  <span className="font-semibold">Date:</span>{" "}
                  {o.orderDate.replace("T", " • ")}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  <span
                    className={`font-semibold ${
                      o.status === "PAID"
                        ? "text-emerald-600"
                        : o.status === "PENDING"
                        ? "text-orange-500"
                        : "text-slate-600"
                    }`}
                  >
                    {o.status}
                  </span>
                </p>
                <p>
                  <span className="font-semibold">Total:</span>{" "}
                  <span className="text-slate-900 font-bold">₹{o.total}</span>
                </p>
              </div>

              {/* ACTION */}
              {/* <Link
                to={`/admin/orders/${o.id}`}
                className="inline-block px-5 py-2 rounded-lg text-white text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 transition shadow"
              >
                View Order →
              </Link> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
