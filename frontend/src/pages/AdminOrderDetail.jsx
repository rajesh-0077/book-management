// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../api";

// export default function AdminOrderDetail() {
//   const { id } = useParams();
//   const [order, setOrder] = useState(null);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await api.get(`/api/orders/admin/${id}`);
//         setOrder(res.data);
//       } catch (e) {
//         console.error(e);
//       }
//     };
//     load();
//   }, [id]);

//   if (!order) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">Order Detail (Admin)</h2>

//       <p className="text-sm text-gray-600 mb-4">
//         Order ID: <b>{order.id}</b><br />
//         Customer: {order.user.username} ({order.user.email})<br />
//         Date: {new Date(order.orderDate).toLocaleString()}<br />
//         Status: {order.status}
//       </p>

//       <div className="space-y-3">
//         {order.orderItems?.map(it => (
//           <div key={it.id} className="border rounded p-3 flex gap-3">
//             <img
//               src={it.book.imageUrl ? `http://localhost:8088${it.book.imageUrl}` : "/placeholder.png"}
//               className="w-16 h-20"
//             />
//             <div>
//               <div className="font-semibold">{it.book.name}</div>
//               <div>Qty: {it.quantity}</div>
//               <div>Price: ₹{it.book.price}</div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="mt-4 text-xl font-bold">
//         Total: ₹{order.total}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function AdminOrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/api/orders/admin/${id}`);
        setOrder(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    load();
  }, [id]);

  if (!order)
    return (
      <div className="p-6 text-center text-lg text-gray-500 fade-in">
        Loading order details...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 fade-in">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        📦 Order Details (Admin)
      </h2>

      {/* Order Info Card */}
      <div className="bg-white shadow-md rounded-2xl p-6 mb-6">
        <p className="text-[15px] text-gray-700 leading-7">
          <b className="text-gray-900">Order ID:</b> {order.id} <br />
          <b className="text-gray-900">Customer:</b> {order.user.username} (
          {order.user.email}) <br />
          <b className="text-gray-900">Date:</b>{" "}
          {new Date(order.orderDate).toLocaleString()} <br />
          <b className="text-gray-900">Status:</b>{" "}
          <span className="px-2 py-1 rounded-lg bg-indigo-100 text-indigo-700 font-semibold">
            {order.status}
          </span>
        </p>
      </div>

      {/* Items List */}
      <h3 className="text-xl font-semibold text-slate-800 mb-3">Items</h3>

      <div className="space-y-4">
        {order.orderItems?.map((it) => (
          <div
            key={it.id}
            className="bg-white border rounded-xl p-4 shadow-sm flex gap-4 items-start card-hover fade-in"
          >
            <img
              src={
                it.book.imageUrl
                  ? `http://localhost:8088${it.book.imageUrl}`
                  : "/placeholder.png"
              }
              className="w-20 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">
              <div className="font-semibold text-slate-900 text-lg">
                {it.book.name}
              </div>
              <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
              <div className="text-sm text-gray-600">
                Price: ₹{it.book.price}
              </div>
            </div>

            <div className="text-lg font-bold text-emerald-700">
              ₹{(it.book.price * it.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="mt-6 text-2xl font-bold text-slate-900">
        Total Amount:{" "}
        <span className="text-emerald-700">₹{order.total}</span>
      </div>
    </div>
  );
}

/* Extra CSS (add in index.css if not present)
.fade-in {
  animation: fadeIn 0.4s ease-in;
}

.card-hover:hover {
  transform: translateY(-4px);
  transition: 0.2s ease;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
*/
