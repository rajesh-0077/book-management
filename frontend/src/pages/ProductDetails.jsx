import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";


export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/books/${id}`); // ✅ FIXED ROUTE
        setBook(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!book) return <div className="p-6">Book not found</div>;

  const handleAddToCart = async () => {
    try {
      await api.post(`/api/cart/add`, null, {
        params: { bookId: book.id, quantity: qty },
      });
      setMsg("Added to cart");
    } catch (e) {
      console.error(e);
      setMsg("Failed to add to cart");
    }
  };

  const handleBuyNow = () => {
    navigate("/checkout", {
      state: { buyNow: true, bookId: book.id, qty },
    });
  };
  const addToWishlist = async () => {
  try {
    await api.post("/api/wishlist/add", null, {
      params: { bookId: book.id },
    });
    alert("Added to wishlist ⭐");
  } catch (e) {
    console.error("Wishlist error:", e.response?.data || e.message);
    alert("Failed to add to wishlist");
  }
};



  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex gap-8">
        
        <img
          src={`http://localhost:8088${book.imageUrl}`}   // ✅ FIXED IMAGE
          alt={book.name}
          className="w-72 h-96 object-cover rounded"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{book.name}</h1>
          <p className="text-sm text-gray-600 mb-4">by {book.author}</p>

          <div className="text-xl font-semibold mb-4">₹ {book.price}</div>

          <div className="mb-4">
            <span
              className={`px-2 py-1 rounded ${
                book.stock > 0
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <label>Qty:</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="w-20 border rounded p-1"
            />
          </div>

          <div className="flex gap-3">
            <button
              disabled={book.stock <= 0}
              onClick={handleAddToCart}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add to Cart
            </button>

            <button
              disabled={book.stock <= 0}
              onClick={handleBuyNow}
              className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
            >
              Buy Now
            </button>

           <button
             onClick={addToWishlist}
             className="mt-3 w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
           >
             ⭐ Add to Wishlist
           </button>

          </div>

          {msg && <p className="mt-3 text-sm text-green-700">{msg}</p>}
        </div>
      </div>
    </div>
  );
}
