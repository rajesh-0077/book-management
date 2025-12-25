
// import { useEffect, useState } from "react";
// import api from "../api";

// export default function CartPage() {
//   const [items, setItems] = useState([]);
//   const [address, setAddress] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Load Cart
//   const loadCart = async () => {
//     try {
//       const res = await api.get("/cart");
//       setItems(res.data || []);
//     } catch (e) {
//       console.error("Failed to load cart", e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Load Address
//   const loadAddress = async () => {
//     try {
//       const res = await api.get("/address");
//       setAddress(res.data || null);
//     } catch (e) {
//       setAddress(null);
//     }
//   };

//   useEffect(() => {
//     loadCart();
//     loadAddress();
//   }, []);

//   // ➕ Increase Qty
//   const increase = async (id) => {
//     await api.post(`/cart/increase/${id}`);
//     loadCart();
//   };

//   // ➖ Decrease Qty
//   const decrease = async (id) => {
//     await api.post(`/cart/decrease/${id}`);
//     loadCart();
//   };

//   // ❌ Remove Item
//   const removeItem = async (id) => {
//     if (!confirm("Remove this item from cart?")) return;
//     await api.delete(`/cart/remove/${id}`);
//     window.dispatchEvent(new Event("cartUpdated"));
//     loadCart();
//   };

//   // 🧾 PLACE ORDER
//   const placeOrder = async () => {
//     if (!address) {
//       alert("Please add your delivery address before placing order.");
//       window.location.href = "/profile"; // redirect user to add address
//       return;
//     }

//     try {
//       const res = await api.post("/orders/place");
//       const orderId = res.data.orderId;
//       window.location.href = "/order-summary/" + orderId;
//     } catch (e) {
//       const msg =
//         e?.response?.data?.message ||
//         e?.response?.data ||
//         "Failed to place order";

//       alert(msg);
//     }
//   };

//   const total = items.reduce(
//     (sum, item) => sum + item.book.price * item.quantity,
//     0
//   );

//   if (loading) {
//     return <div className="p-6 text-center text-slate-600">Loading cart…</div>;
//   }

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold text-slate-900 mb-2">Your Cart</h1>

//       {items.length === 0 ? (
//         <p className="text-sm text-slate-500">Your cart is empty.</p>
//       ) : (
//         <div className="grid md:grid-cols-3 gap-6">
          
//           {/* CART ITEMS */}
//           <div className="md:col-span-2 space-y-4">
//             {items.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white border rounded-xl p-4 shadow-sm flex gap-4"
//               >
//                 <img
//                   src={`http://localhost:8088${item.book.imageUrl}`}
//                   alt={item.book.name}
//                   className="w-20 h-24 object-cover rounded"
//                 />

//                 <div className="flex-1">
//                   <h2 className="text-sm font-semibold">{item.book.name}</h2>

//                   <div className="flex items-center gap-3 mt-2">
//                     <button
//                       onClick={() => decrease(item.id)}
//                       className="px-2 py-1 bg-slate-200 rounded"
//                     >
//                       -
//                     </button>

//                     <span>{item.quantity}</span>

//                     <button
//                       onClick={() => increase(item.id)}
//                       className="px-2 py-1 bg-slate-200 rounded"
//                     >
//                       +
//                     </button>

//                     <button
//                       onClick={() => removeItem(item.id)}
//                       className="ml-4 text-red-600 text-sm"
//                     >
//                       Remove
//                     </button>
//                   </div>

//                   <p className="mt-2 font-semibold">
//                     ₹{item.book.price * item.quantity}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* SUMMARY + ADDRESS */}
//           <div className="bg-white border rounded-xl p-5 shadow-sm h-fit">
            
//             {/* ⭐ ADDRESS DISPLAY */}
//             <div className="mb-4">
//               <h3 className="text-sm font-semibold mb-1">Delivery Address</h3>

//               {address ? (
//                 <div className="text-sm text-slate-700">
//                   <div>{address.name}</div>
//                   <div>{address.phone}</div>
//                   <div>{address.address}</div>
//                   <div>{address.city} - {address.pincode}</div>

//                   <button
//                     onClick={() => (window.location.href = "/profile")}
//                     className="text-blue-600 text-xs underline mt-2"
//                   >
//                     Edit Address
//                   </button>
//                 </div>
//               ) : (
//                 <div className="text-sm text-red-600">
//                   No delivery address found.
//                   <br />
//                   <button
//                     onClick={() => (window.location.href = "/profile")}
//                     className="text-blue-600 underline text-xs mt-1"
//                   >
//                     Add Address
//                   </button>
//                 </div>
//               )}
//             </div>

//             <h2 className="text-sm font-semibold mb-3">Order Summary</h2>

//             <div className="flex justify-between mb-3 text-sm">
//               <span>Total</span>
//               <span className="font-semibold">₹{total}</span>
//             </div>

//             <button
//               onClick={placeOrder}
//               className="w-full bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700"
//             >
//               Place Order
//             </button>

//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../api";

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    try {
      const res = await api.get("/cart");
      setItems(res.data || []);
    } catch (e) {
      console.error("Failed to load cart", e);
    } finally {
      setLoading(false);
    }
  };

  const loadAddress = async () => {
    try {
      const res = await api.get("/address");
      setAddress(res.data || null);
    } catch (e) {
      setAddress(null);
    }
  };

  useEffect(() => {
    loadCart();
    loadAddress();
  }, []);

  const increase = async (id) => {
    await api.post(`/cart/increase/${id}`);
    loadCart();
  };

  const decrease = async (id) => {
    await api.post(`/cart/decrease/${id}`);
    loadCart();
  };

  const removeItem = async (id) => {
    if (!confirm("Remove this item from cart?")) return;
    await api.delete(`/cart/remove/${id}`);
    window.dispatchEvent(new Event("cartUpdated"));
    loadCart();
  };

  const placeOrder = async () => {
    if (!address) {
      alert("Please add your delivery address before placing order.");
      window.location.href = "/profile";
      return;
    }

    try {
      const res = await api.post("/orders/place");
      const orderId = res.data.orderId;
      window.location.href = "/order-summary/" + orderId;
    } catch (e) {
      const msg =
        e?.response?.data?.message ||
        e?.response?.data ||
        "Failed to place order";

      alert(msg);
    }
  };

  const total = items.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="p-6 text-center text-slate-600 animate-pulse text-lg">
        Loading cart…
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <h1 className="text-3xl font-bold text-slate-900 mb-6 tracking-wide">
        🛒 Your Shopping Cart
      </h1>

      {items.length === 0 ? (
        <p className="text-lg text-slate-500">Your cart is empty.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">

          {/* CART ITEMS */}
          <div className="md:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="
                  bg-white border rounded-2xl p-5 shadow-lg 
                  hover:shadow-xl transition-all duration-300 
                  flex gap-5 animate-slide-up
                "
              >
                <img
                  src={`http://localhost:8088${item.book.imageUrl}`}
                  alt={item.book.name}
                  className="w-24 h-32 object-cover rounded-lg shadow"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {item.book.name}
                  </h2>

                  <div className="flex items-center gap-4 mt-3">

                    <button
                      onClick={() => decrease(item.id)}
                      className="px-3 py-1 bg-slate-200 rounded-lg text-lg hover:bg-slate-300 transition"
                    >
                      −
                    </button>

                    <span className="text-lg font-semibold">{item.quantity}</span>

                    <button
                      onClick={() => increase(item.id)}
                      className="px-3 py-1 bg-slate-200 rounded-lg text-lg hover:bg-slate-300 transition"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-4 text-red-600 text-sm font-semibold hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-3 text-xl font-bold text-emerald-700">
                    ₹{item.book.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY + ADDRESS */}
          <div
            className="
              bg-white border rounded-2xl p-6 shadow-lg h-fit 
              animate-slide-up
            "
          >
            <h3 className="text-xl font-bold mb-3">📍 Delivery Address</h3>

            {address ? (
              <div className="text-[15px] text-slate-800 space-y-1">
                <div>{address.name}</div>
                <div>{address.phone}</div>
                <div>{address.address}</div>
                <div>
                  {address.city} - {address.pincode}
                </div>

                <button
                  onClick={() => (window.location.href = "/profile")}
                  className="text-blue-600 text-sm underline block mt-2"
                >
                  Edit Address
                </button>
              </div>
            ) : (
              <div className="text-red-600 text-sm">
                No delivery address found.
                <button
                  onClick={() => (window.location.href = "/profile")}
                  className="text-blue-600 underline text-sm mt-1 block"
                >
                  Add Address
                </button>
              </div>
            )}

            <hr className="my-4" />

            <h2 className="text-lg font-semibold mb-2">🧾 Order Summary</h2>

            <div className="flex justify-between text-lg mb-4">
              <span>Total</span>
              <span className="font-bold text-emerald-700">₹{total}</span>
            </div>

            <button
              onClick={placeOrder}
              className="
                w-full bg-emerald-600 text-white py-3 rounded-xl text-lg 
                font-semibold hover:bg-emerald-700 hover:scale-[1.02] 
                transition-all shadow-lg
              "
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
