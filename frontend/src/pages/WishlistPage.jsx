// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../api";

// export default function WishlistPage() {
//   const [items, setItems] = useState([]);

//   const load = async () => {
//     const res = await api.get("/wishlist");
//     setItems(res.data || []);
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const removeItem = async (id) => {
//   if (!confirm("Remove from wishlist?")) return;

//   await api.delete(`/wishlist/remove/${id}`);

//   window.dispatchEvent(new Event("wishlistUpdated")); // ✅ LIVE UPDATE

//   load();
// };


//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-4">⭐ My Wishlist</h1>

//       {items.length === 0 ? (
//         <p className="text-slate-500 text-sm">
//           Your wishlist is empty. Go to{" "}
//           <Link to="/home" className="text-blue-600 underline">
//             Books
//           </Link>{" "}
//           and add some!
//         </p>
//       ) : (
//         items.map((item) => (
//           <div
//             key={item.id}
//             className="bg-white border rounded-xl p-4 mb-3 shadow-sm flex gap-4"
//           >
//             {item.book.imageUrl && (
//               <img
//                 src={`http://localhost:8088${item.book.imageUrl}`}
//                 alt={item.book.name}
//                 className="w-20 h-24 object-cover rounded-md"
//               />
//             )}

//             <div className="flex-1">
//               <Link
//                 to={`/book/${item.book.id}`}
//                 className="font-semibold hover:underline"
//               >
//                 {item.book.name}
//               </Link>
//               <p className="text-sm text-slate-500">
//                 by {item.book.author}
//               </p>
//               <p className="mt-1 font-bold">₹{item.book.price}</p>

//               <button
//                 onClick={() => removeItem(item.id)}
//                 className="mt-2 text-red-600 text-sm hover:underline"
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function WishlistPage() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await api.get("/wishlist");
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const removeItem = async (id) => {
    if (!confirm("Remove from wishlist?")) return;

    await api.delete(`/wishlist/remove/${id}`);
    window.dispatchEvent(new Event("wishlistUpdated"));
    load();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 animate-fadeIn">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          ⭐ My Wishlist
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Books you’ve saved for later
        </p>
      </div>

      {/* EMPTY STATE */}
      {items.length === 0 ? (
        <div className="bg-white border rounded-2xl shadow-sm p-6 text-center">
          <p className="text-slate-600 mb-3">
            Your wishlist is empty
          </p>
          <Link
            to="/home"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition"
          >
            Browse Books →
          </Link>
        </div>
      ) : (

        /* WISHLIST ITEMS */
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-2xl p-5 shadow-sm flex gap-5 hover:shadow-md transition"
            >
              {/* IMAGE */}
              {item.book.imageUrl && (
                <img
                  src={`http://localhost:8088${item.book.imageUrl}`}
                  alt={item.book.name}
                  className="w-24 h-32 object-cover rounded-xl"
                />
              )}

              {/* DETAILS */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    to={`/details/${item.book.id}`}
                    className="text-lg font-semibold text-slate-900 hover:underline"
                  >
                    {item.book.name}
                  </Link>

                  <p className="text-sm text-slate-500 mt-1">
                    by {item.book.author}
                  </p>

                  <p className="mt-2 text-lg font-bold text-emerald-700">
                    ₹{item.book.price}
                  </p>
                </div>

                {/* ACTION */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="self-start mt-3 text-sm text-red-600 hover:text-red-700 font-medium"
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
