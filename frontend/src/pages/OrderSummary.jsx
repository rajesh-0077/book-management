
// import { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import api from "../api";

// export default function OrderSummary() {
//   const { id } = useParams();
//   const [order, setOrder] = useState(null);

//   // ❌ If orderId is missing
//   if (!id || id === "undefined" || id === "null") {
//     return <p className="p-6 text-red-500">Invalid Order. Try Again.</p>;
//   }

//   // Load order details
//   useEffect(() => {
//     api.get(`/orders/my/${id}`).then((res) => setOrder(res.data));
//   }, [id]);

//   // 🟦 PayPal Payment Handler
//   const handlePayPal = async () => {
//     try {
//       const res = await api.post("/paypal/create", null, {
//         params: { orderId: id },
//       });

//       if (!res.data.url) {
//         alert("PayPal link missing");
//         return;
//       }

//       window.location.href = res.data.url;
//     } catch (e) {
//       console.error(e);
//       alert("PayPal payment failed");
//     }
//   };

//   // 🟩 COD Payment
//   const handleCOD = async () => {
//     try {
//       await api.put(`/orders/cod/${id}`);
//       alert("COD Confirmed");
//       window.location.reload();
//     } catch (err) {
//       alert("COD failed");
//     }
//   };

//   if (!order) return <p className="p-6 text-slate-500">Loading...</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8">

//       <h1 className="text-2xl font-bold text-emerald-700 mb-4">
//         🎉 Order Placed Successfully!
//       </h1>

//       {/* Order Info */}
//       <div className="bg-white border p-5 rounded-xl shadow-sm mb-6">
//         <p><b>Order ID:</b> {order.id}</p>
//         <p><b>Date:</b> {order.orderDate.replace("T", " • ")}</p>
//         <p>
//           <b>Status:</b>{" "}
//           <span className={order.status === "PAID" ? "text-green-600" : "text-orange-600"}>
//             {order.status}
//           </span>
//         </p>
//       </div>

//       {/* Delivery Address */}
//       <div className="bg-white border p-5 rounded-xl shadow-sm mb-6">
//         <h2 className="text-lg font-semibold mb-2">📍 Delivery Address</h2>

//         <p><b>Name:</b> {order.deliveryName}</p>
//         <p><b>Phone:</b> {order.deliveryPhone}</p>
//         <p><b>Address:</b> {order.deliveryAddress}</p>
//         <p><b>City:</b> {order.deliveryCity}</p>
//         <p><b>Pincode:</b> {order.deliveryPincode}</p>
//       </div>

//       {/* Items */}
//       <h2 className="text-xl font-semibold mb-3">📚 Items Ordered</h2>

//       {order.orderItems.map((item) => (
//         <div key={item.id} className="bg-white p-4 mb-3 border rounded-xl shadow-sm flex gap-4">
//           <img
//             src={`http://localhost:8088${item.book.imageUrl}`}
//             alt={item.book.name}
//             className="w-20 h-24 object-cover rounded-md"
//           />

//           <div className="flex-1">
//             <p className="font-semibold">{item.book.name}</p>
//             <p className="text-sm text-slate-500">by {item.book.author}</p>
//             <p className="mt-2 text-sm">Qty: {item.quantity}</p>
//             <p className="font-bold mt-1">₹{item.quantity * item.price}</p>
//           </div>
//         </div>
//       ))}

//       {/* Payment Section */}
//       <div className="bg-white p-5 border rounded-xl shadow-sm">
//         <h2 className="text-lg font-semibold mb-3">💳 Payment</h2>

//         <div className="space-y-3">

//           {/* COD Button */}
//           <button
//   className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 py-2 rounded-lg"
//   onClick={async () => {
//   try {
//     const res = await api.put(`/orders/cod/${id}`);
//     alert("COD Order Confirmed");
//     window.location.reload();
//   } catch (err) {
//     console.log("COD ERROR:", err.response);  // ⭐ Add this line
//     alert(err?.response?.data || "Failed to confirm COD");
//   }
// }}

// >
//   Cash on Delivery (COD)
// </button>


//           {/* PayPal Button */}
//           <button
//             className={`w-full text-white py-2 rounded-lg ${
//               order.status === "PAID"
//                 ? "bg-green-500 cursor-not-allowed"
//                 : "bg-blue-600 hover:bg-blue-700"
//             }`}
//             onClick={order.status === "PAID" ? null : handlePayPal}
//             disabled={order.status === "PAID"}
//           >
//             {order.status === "PAID" ? "Payment Completed ✔" : "Pay with PayPal"}
//           </button>
//         </div>

//         <div className="flex justify-between mt-5 text-lg font-bold">
//           <span>Total Amount</span>
//           <span>₹{order.total}</span>
//         </div>
//       </div>

//       <Link to="/home" className="inline-block text-blue-600 underline mt-6">
//         Continue Shopping →
//       </Link>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

export default function OrderSummary() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  // ❌ If orderId is missing
  if (!id || id === "undefined" || id === "null") {
    return <p className="p-6 text-red-500">Invalid Order. Try Again.</p>;
  }

  // Load order details
  useEffect(() => {
    api.get(`/orders/my/${id}`).then((res) => setOrder(res.data));
  }, [id]);

  // 🟦 PayPal Payment Handler
  const handlePayPal = async () => {
    try {
      const res = await api.post("/paypal/create", null, {
        params: { orderId: id },
      });

      if (!res.data.url) {
        alert("PayPal link missing");
        return;
      }

      window.location.href = res.data.url;
    } catch (e) {
      console.error(e);
      alert("PayPal payment failed");
    }
  };

  // 🟩 COD Payment
  const handleCOD = async () => {
    try {
      await api.put(`/orders/cod/${id}`);
      alert("COD Confirmed");
      window.location.reload();
    } catch (err) {
      alert("COD failed");
    }
  };

  if (!order) return <p className="p-6 text-slate-500">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 animate-fadeIn">

      {/* SUCCESS HEADER */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-emerald-700 mb-2">
          🎉 Order Placed Successfully!
        </h1>
        <p className="text-slate-500">
          Thank you for shopping with us
        </p>
      </div>

      {/* ORDER INFO */}
      <div className="bg-white border rounded-2xl shadow-md p-6 mb-6">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <p><b>Order ID:</b> {order.id}</p>
          <p><b>Date:</b> {order.orderDate.replace("T", " • ")}</p>
          <p>
            <b>Status:</b>{" "}
            <span
              className={`font-semibold ${
                order.status === "PAID"
                  ? "text-green-600"
                  : "text-orange-600"
              }`}
            >
              {order.status}
            </span>
          </p>
        </div>
      </div>

      {/* DELIVERY ADDRESS */}
      <div className="bg-white border rounded-2xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
          📍 Delivery Address
        </h2>

        <div className="text-sm text-slate-700 space-y-1">
          <p><b>Name:</b> {order.deliveryName}</p>
          <p><b>Phone:</b> {order.deliveryPhone}</p>
          <p><b>Address:</b> {order.deliveryAddress}</p>
          <p>
            <b>City:</b> {order.deliveryCity} — {order.deliveryPincode}
          </p>
        </div>
      </div>

      {/* ITEMS */}
      <h2 className="text-2xl font-semibold mb-4">📚 Items Ordered</h2>

      <div className="space-y-4 mb-6">
        {order.orderItems.map((item) => (
          <div
            key={item.id}
            className="bg-white border rounded-2xl shadow-sm p-4 flex gap-4 hover:shadow-md transition"
          >
            <img
              src={`http://localhost:8088${item.book.imageUrl}`}
              alt={item.book.name}
              className="w-24 h-28 object-cover rounded-xl"
            />

            <div className="flex-1">
              <p className="font-semibold text-lg">{item.book.name}</p>
              <p className="text-sm text-slate-500">by {item.book.author}</p>

              <div className="mt-3 flex justify-between items-center text-sm">
                <span>Qty: {item.quantity}</span>
                <span className="font-bold text-emerald-700">
                  ₹{item.quantity * item.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAYMENT */}
      <div className="bg-white border rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">💳 Payment</h2>

        <div className="space-y-3">
          {/* COD */}
          <button
            className="w-full bg-slate-200 hover:bg-slate-300 text-slate-800 py-3 rounded-xl font-semibold transition"
            onClick={handleCOD}
          >
            💵 Cash on Delivery (COD)
          </button>

          {/* PAYPAL */}
          <button
            className={`w-full py-3 rounded-xl font-semibold text-white transition ${
              order.status === "PAID"
                ? "bg-green-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            onClick={order.status === "PAID" ? null : handlePayPal}
            disabled={order.status === "PAID"}
          >
            {order.status === "PAID"
              ? "Payment Completed ✔"
              : "Pay with PayPal"}
          </button>
        </div>

        <div className="flex justify-between mt-6 text-xl font-bold">
          <span>Total Amount</span>
          <span className="text-emerald-700">₹{order.total}</span>
        </div>
      </div>

      {/* CONTINUE SHOPPING */}
      {/* <div className="text-center mt-6">
        <Link
          to="/home"
          className="inline-block text-indigo-600 font-semibold hover:underline text-lg"
        >
          Continue Shopping →
        </Link>
      </div> */}
      <div className="text-center mt-8">
  <Link
    to="/home"
    className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 
               text-white px-6 py-3 rounded-xl text-lg font-semibold 
               shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-blue-700 
               transition"
  >
    Continue Shopping
    <span className="text-xl">→</span>
  </Link>
</div>

    </div>
  );
}
