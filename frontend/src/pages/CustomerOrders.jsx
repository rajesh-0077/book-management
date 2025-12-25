// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";

// export default function CustomerOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await api.get("/api/orders/my");
//         setOrders(res.data || []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   if (loading) return <div className="p-6">Loading orders...</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">My Orders</h2>

//       {orders.length === 0 ? (
//         <div>No orders yet.</div>
//       ) : (
//         <div className="space-y-3">
//           {orders.map((o) => (
//             <div key={o.id} className="flex justify-between items-center border p-3 rounded">
//               <div>
//                 <div className="font-semibold">Order #{o.id}</div>
//                 <div className="text-sm text-gray-600">{new Date(o.orderDate).toLocaleString()}</div>
//                 <div className="text-sm">Status: <span className="font-medium">{o.status}</span></div>
//               </div>
//               <div className="flex gap-2">
//                 <button onClick={() => navigate(`/order-summary/${o.id}`)} className="px-3 py-1 border rounded">View</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function CustomerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/api/orders/my");
        setOrders(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading)
    return (
      <div className="p-8 text-center text-lg text-slate-600 animate-pulse">
        Loading orders...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* HEADER */}
      <h2 className="text-3xl font-bold mb-6 text-slate-900">
        📦 My Orders
      </h2>

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6 text-center text-slate-500 text-lg">
          You haven’t placed any orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

                {/* ORDER INFO */}
                <div className="space-y-1">
                  <div className="text-lg font-semibold text-slate-800">
                    Order #{o.id}
                  </div>

                  <div className="text-sm text-slate-500">
                    {new Date(o.orderDate).toLocaleString()}
                  </div>

                  <div className="text-sm">
                    Status:{" "}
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
                  </div>
                </div>

                {/* ACTION */}
                <button
                  onClick={() => navigate(`/order-summary/${o.id}`)}
                  className="px-5 py-2 rounded-lg text-white text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 transition shadow"
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
