// import { useEffect, useState } from "react";
// import api from "../api";

// export default function AdminOrders() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const load = async () => {
//       const res = await api.get("/orders/admin/all");
//       setOrders(res.data);
//     };
//     load();
//   }, []);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold text-slate-900 mb-4">📦 All Orders</h1>

//       {orders.map((order) => (
//         <div
//           key={order.id}
//           className="bg-white border border-slate-200 rounded-xl p-5 mb-4 shadow-sm"
//         >
//           <p>
//             <b>Order ID:</b> {order.id}
//           </p>
//           <p>
//             <b>Customer:</b> {order.user?.username} ({order.user?.email})
//           </p>
//           <p>
//             <b>Date:</b> {order.orderDate.replace("T", " • ")}
//           </p>
//           <p>
//             <b>Status:</b>{" "}
//             <span className="text-emerald-700 font-bold">{order.status}</span>
//           </p>

//           <div className="mt-3">
//             <b>Items:</b>

//             {order.orderItems.map((oi) => (
//               <div key={oi.id} className="ml-4 mt-1">
//                 • {oi.book.name} — Qty: {oi.quantity} — ₹{oi.price}
//               </div>
//             ))}
//           </div>

//           <p className="mt-3">
//             <b>Total Amount:</b> ₹{order.total}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/orders/admin/all");
      setOrders(res.data);
    };
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 fade-in">
      <h1 className="text-3xl font-bold text-slate-900 mb-6 tracking-wide">
        📦 All Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white border border-slate-200 rounded-2xl p-6 mb-6 shadow-md
                     card-hover transition overflow-hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center">
            <p className="text-lg font-semibold text-slate-800">
              Order ID: #{order.id}
            </p>

            <span
              className={`px-3 py-1 text-sm font-semibold rounded-full ${
                order.status === "PENDING"
                  ? "bg-yellow-100 text-yellow-700"
                  : order.status === "PAID"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {order.status}
            </span>
          </div>

          {/* Customer Info */}
          <p className="mt-2 text-slate-600 text-sm">
            <b>Customer:</b> {order.user?.username} ({order.user?.email})
          </p>
          <p className="text-slate-600 text-sm">
            <b>Date:</b> {order.orderDate.replace("T", " • ")}
          </p>

          {/* Items */}
          <div className="mt-4">
            <b className="text-slate-700">Items:</b>
            <div className="mt-2 space-y-1 pl-3">
              {order.orderItems.map((oi) => (
                <div
                  key={oi.id}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <span className="text-slate-500">•</span>
                  <span className="font-medium">Book Name : {oi.book.name}</span>
                  <span className="text-slate-500">| Qty:</span>
                  {oi.quantity}
                  <span className="text-slate-500">| Price:</span> ₹{oi.price}
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="mt-5 text-xl font-bold text-emerald-700">
            Total Amount: ₹{order.total}
          </div>
        </div>
      ))}

      {orders.length === 0 && (
        <p className="text-slate-500 text-center mt-10">
          No orders available at the moment.
        </p>
      )}
    </div>
  );
}
