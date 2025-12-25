// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";

// export default function CustomerHome() {
//   const [books, setBooks] = useState([]);
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();

//   const loadBooks = async () => {
//     try {
//       const res = await api.get("/customer/books");
//       setBooks(res.data || []);
//     } catch (e) {
//       console.error("Error loading books", e);
//     }
//   };

//   useEffect(() => {
//     loadBooks();
//   }, []);

//   const addToCart = async (bookId) => {
//   try {
//     await api.post("/cart/add", null, {
//       params: { bookId, quantity: 1 },
//     });

//     window.dispatchEvent(new Event("cartUpdated")); // ✅ LIVE UPDATE

//     alert("Book added to cart!");
//   } catch (e) {
//     console.error(e);
//     alert("Failed to add to cart");
//   }
// };


//   const filtered = books.filter((b) => {
//     const q = search.toLowerCase();
//     return (
//       b.name.toLowerCase().includes(q) ||
//       b.author.toLowerCase().includes(q)
//     );
//   });



// const addToWishlist = async (bookId) => {
//   try {
//     await api.post("/wishlist/add", null, {
//       params: { bookId },
//     });

//     window.dispatchEvent(new Event("wishlistUpdated")); // ✅ LIVE UPDATE

//     alert("Added to wishlist ⭐");
//   } catch (err) {
//     console.error(err);
//     alert("Failed to add to wishlist");
//   }
// };




//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">

//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">Available Books</h1>
//           <p className="text-sm text-slate-500">
//             Browse and add books to your cart.
//           </p>
//         </div>

//         <input
//           className="w-full md:w-72 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//           placeholder="Search by title or author..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {/* Books Grid */}
//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
//         {filtered.map((b) => (
//           <div
//   key={b.id}
//   onClick={() => navigate(`/details/${b.id}`)}
//   className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition"
// >

//             {/* Image */}
//             {b.imageUrl && (
//               <div className="w-full h-56 bg-slate-100 overflow-hidden">
//                 <img
//                   src={`http://localhost:8088${b.imageUrl}`}
//                   alt={b.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             )}

//             {/* Details */}
//             <div className="p-4 flex-1 flex flex-col">
//               <div className="flex-1">
//                 <h2 className="font-semibold text-slate-900 mb-1 break-words">
//                   {b.name}
//                 </h2>
//                 <p className="text-xs text-slate-500 mb-2">by {b.author}</p>
//                 <p className="text-sm font-semibold text-slate-800">
//                   ₹{b.price}
//                 </p>

//                 <p
//                   className={`text-xs mt-1 ${
//                     b.stock > 0 ? "text-emerald-600" : "text-rose-500"
//                   }`}
//                 >
//                   {b.stock > 0 ? `In stock: ${b.stock}` : "Out of stock"}
//                 </p>
//               </div>

//               {/* Add to Cart */}
//               <button
//                 disabled={b.stock <= 0}
//                 onClick={() => addToCart(b.id)}
//                 className={`mt-3 text-sm font-semibold px-3 py-2 rounded-lg shadow-sm ${
//                   b.stock > 0
//                     ? "bg-indigo-600 text-white hover:bg-indigo-700"
//                     : "bg-slate-200 text-slate-500 cursor-not-allowed"
//                 }`}
//               >
//                 {b.stock > 0 ? "🛒 Add to Cart" : "Out of Stock"}
//               </button>
//               <button
//                 onClick={() => addToWishlist(b.id)}
//                 className="text-sm font-semibold px-3 py-2 rounded-lg shadow-sm bg-pink-500 text-white hover:bg-pink-600"

//               >
//                 ⭐ Add to Wishlist
//               </button>

//             </div>
//           </div>
//         ))}

//         {filtered.length === 0 && (
//           <p className="text-sm text-slate-500 col-span-full">
//             No books found for "{search}".
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function CustomerHome() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const loadBooks = async () => {
    try {
      const res = await api.get("/customer/books");
      setBooks(res.data || []);
    } catch (e) {
      console.error("Error loading books", e);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addToCart = async (bookId) => {
    try {
      await api.post("/cart/add", null, {
        params: { bookId, quantity: 1 },
      });

      window.dispatchEvent(new Event("cartUpdated")); 
      alert("Book added to cart!");
    } catch (e) {
      console.error(e);
      alert("Failed to add to cart");
    }
  };

  const filtered = books.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.name.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q)
    );
  });

  const addToWishlist = async (bookId) => {
    try {
      await api.post("/wishlist/add", null, {
        params: { bookId },
      });

      window.dispatchEvent(new Event("wishlistUpdated"));
      alert("Added to wishlist ⭐");
    } catch (err) {
      console.error(err);
      alert("Failed to add to wishlist");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Available Books</h1>
          <p className="text-sm text-slate-500">
            Browse and add books to your cart.
          </p>
        </div>

        <input
          className="w-full md:w-72 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Books Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((b) => (
          <div
            key={b.id}
            onClick={() => navigate(`/details/${b.id}`)}
            className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-lg transition"
          >

            {/* Image */}
            {b.imageUrl && (
              <div className="w-full h-56 bg-slate-100 overflow-hidden">
                <img
                  src={`http://localhost:8088${b.imageUrl}`}
                  alt={b.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Details */}
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex-1">
                <h2 className="font-semibold text-slate-900 mb-1 break-words">
                  Book Name : {b.name}
                </h2>
                <p className="text-xs text-slate-500 mb-2">Author : {b.author}</p>
                <p className="text-sm font-semibold text-slate-800">
                  Price : ₹{b.price}
                </p>

                <p
                  className={`text-xs mt-1 ${
                    b.stock > 0 ? "text-emerald-600" : "text-rose-500"
                  }`}
                >
                  {b.stock > 0 ? `In stock: ${b.stock}` : "Out of stock"}
                </p>
              </div>

              {/* Add to Cart */}
              <button
                disabled={b.stock <= 0}
                onClick={(e) => {
                  e.stopPropagation();   // <<< ⭐ FIX ADDED
                  addToCart(b.id);
                }}
                className={`mt-3 text-sm font-semibold px-3 py-2 rounded-lg shadow-sm ${
                  b.stock > 0
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                {b.stock > 0 ? "🛒 Add to Cart" : "Out of Stock"}
              </button>

              {/* Add to Wishlist */}
              <button
                onClick={(e) => {
                  e.stopPropagation();   // <<< ⭐ FIX ADDED
                  addToWishlist(b.id);
                }}
                className="text-sm font-semibold px-3 py-2 rounded-lg shadow-sm bg-pink-500 text-white hover:bg-pink-600"
              >
                ⭐ Add to Wishlist
              </button>

            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 col-span-full">
            No books found for "{search}".
          </p>
        )}
      </div>
    </div>
  );
}
