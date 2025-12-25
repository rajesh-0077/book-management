
// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import api from "../api";

// export default function CheckoutPage() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // If buy-now mode, this contains { bookId, qty }
//   const buyState = location.state?.buyNow ? location.state : null;

//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [placing, setPlacing] = useState(false);
//   const [error, setError] = useState("");

//   // Load cart or buy-now item
//   useEffect(() => {
//     const load = async () => {
//       try {
//         if (buyState) {
//           const res = await api.get(`/api/books/${buyState.bookId}`);
//           setItems([{ book: res.data, quantity: buyState.qty || 1 }]);
//         } else {
//           const res = await api.get("/api/cart");
//           setItems(res.data || []);
//         }
//       } catch (e) {
//         console.error(e);
//         setError("Failed to load items");
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, [buyState]);

//   const total = items.reduce(
//     (s, it) => s + (it.book.price || 0) * (it.quantity || 1),
//     0
//   );

//   // 🟢 PLACE ORDER HANDLER - SUPPORTS TEXT + JSON BACKEND
//   const handleConfirm = async () => {
//     setPlacing(true);
//     setError("");

//     try {
//       let res;

//       // -------------------------------
//       // BUY NOW MODE (backend returns TEXT)
//       // -------------------------------
//       if (buyState) {
//         res = await api.post(
//           `/api/orders/buy-now/${buyState.bookId}`,
//           null,
//           { params: { qty: buyState.qty || 1 } }
//         );

//         const match = String(res.data).match(/Order ID\s*=\s*(\d+)/);
//         const orderId = match ? match[1] : null;

//         if (!orderId) {
//           alert("Order ID not found in BUY NOW response");
//           return;
//         }

//         navigate(`/order-summary/${orderId}`);
//         return;
//       }

//       // -------------------------------
//       // CART CHECKOUT (backend returns JSON)
//       // -------------------------------
//       res = await api.post("/api/orders/place");

//       const orderId = res.data.orderId;
//       if (!orderId) {
//         alert("Order ID missing from backend");
//         return;
//       }

//       navigate(`/order-summary/${orderId}`);

//     } catch (e) {
//       console.error(e);
//       setError("Order failed");
//     } finally {
//       setPlacing(false);
//     }
//   };

//   if (loading) return <div className="p-6">Loading checkout...</div>;
//   if (!items.length) return <div className="p-6">No items to checkout.</div>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>

//       <div className="space-y-4">
//         {items.map((it, i) => (
//           <div key={i} className="flex items-center gap-4 border p-3 rounded">
//             <img
//               src={it.book.image || "/placeholder.png"}
//               alt={it.book.name}
//               className="w-20 h-28 object-cover rounded"
//             />

//             <div className="flex-1">
//               <div className="font-semibold">{it.book.name}</div>
//               <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
//               <div className="text-sm text-gray-600">Price: ₹{it.book.price}</div>
//             </div>

//             <div className="text-lg font-semibold">
//               ₹{(it.book.price * it.quantity).toFixed(2)}
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="mt-6 flex justify-between items-center">
//         <div>
//           <div className="text-gray-600">Total</div>
//           <div className="text-2xl font-bold">₹{total.toFixed(2)}</div>
//         </div>

//         <div className="flex gap-3">
//           <button onClick={() => navigate(-1)} className="px-4 py-2 border rounded">
//             Back
//           </button>
//           <button
//             onClick={handleConfirm}
//             disabled={placing}
//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//           >
//             {placing ? "Placing..." : "Confirm & Pay"}
//           </button>
//         </div>
//       </div>

//       {error && <div className="mt-4 text-red-600">{error}</div>}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const buyState = location.state?.buyNow ? location.state : null;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        if (buyState) {
          const res = await api.get(`/api/books/${buyState.bookId}`);
          setItems([{ book: res.data, quantity: buyState.qty || 1 }]);
        } else {
          const res = await api.get("/api/cart");
          setItems(res.data || []);
        }
      } catch (e) {
        console.error(e);
        setError("Failed to load items");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [buyState]);

  const total = items.reduce(
    (s, it) => s + (it.book.price || 0) * (it.quantity || 1),
    0
  );

  const handleConfirm = async () => {
    setPlacing(true);
    setError("");

    try {
      let res;

      if (buyState) {
        res = await api.post(
          `/api/orders/buy-now/${buyState.bookId}`,
          null,
          { params: { qty: buyState.qty || 1 } }
        );

        const match = String(res.data).match(/Order ID\s*=\s*(\d+)/);
        const orderId = match ? match[1] : null;
        navigate(`/order-summary/${orderId}`);
        return;
      }

      res = await api.post("/api/orders/place");

      navigate(`/order-summary/${res.data.orderId}`);

    } catch (e) {
      console.error(e);
      setError("Order failed");
    } finally {
      setPlacing(false);
    }
  };

  if (loading)
    return (
      <div className="p-6 text-center animate-pulse text-lg text-slate-500">
        Loading checkout…
      </div>
    );

  if (!items.length)
    return <div className="p-6 text-lg text-slate-600">No items to checkout.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 fade-in">
      <h2 className="text-3xl font-bold mb-6 text-slate-900 tracking-wide">
        🧾 Checkout Summary
      </h2>

      {/* ORDER ITEMS */}
      <div className="space-y-5">
        {items.map((it, i) => (
          <div
            key={i}
            className="
              flex items-center gap-5 bg-white border rounded-2xl p-4 shadow-md 
              hover:shadow-xl transition-all duration-300 animate-slide-up
            "
          >
            <img
              src={it.book.imageUrl ? `http://localhost:8088${it.book.imageUrl}` : "/placeholder.png"}
              alt={it.book.name}
              className="w-24 h-32 object-cover rounded-lg shadow"
            />

            <div className="flex-1">
              <div className="font-semibold text-lg">{it.book.name}</div>
              <div className="text-sm text-gray-600">Qty: {it.quantity}</div>
              <div className="text-sm text-gray-600">Price: ₹{it.book.price}</div>
            </div>

            <div className="text-xl font-bold text-emerald-700">
              ₹{(it.book.price * it.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      {/* TOTAL + BUTTONS */}
      <div className="mt-8 bg-white border rounded-2xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-5">
          <div className="text-slate-600 text-lg">Total Amount</div>
          <div className="text-3xl font-bold text-slate-900">
            ₹{total.toFixed(2)}
          </div>
        </div>

        <div className="flex gap-4 justify-end">
          <button
            onClick={() => navigate(-1)}
            className="
              px-5 py-2 rounded-xl border text-slate-700 
              hover:bg-slate-100 transition shadow-sm
            "
          >
            Back
          </button>

          <button
            onClick={handleConfirm}
            disabled={placing}
            className="
              bg-emerald-600 text-white px-6 py-3 rounded-xl text-lg font-semibold 
              hover:bg-emerald-700 hover:scale-[1.02] transition-all 
              shadow-md active:scale-[0.97]
            "
          >
            {placing ? "Placing..." : "Confirm & Pay"}
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 text-red-600 text-center font-semibold">{error}</div>
      )}
    </div>
  );
}
