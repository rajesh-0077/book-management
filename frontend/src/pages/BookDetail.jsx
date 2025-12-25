
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    api.get(`/customer/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => alert("Failed to load book"));
  }, [id]);

  if (!book)
    return (
      <p className="p-4 text-center text-slate-500 text-lg">Loading book...</p>
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-6">

        {/* Image */}
        <div className="w-full h-[420px] bg-slate-100 rounded-xl overflow-hidden">
          <img
            src={`http://localhost:8088${book.imageUrl}`}
            alt={book.name}
            className="w-full h-full object-cover hover:scale-110 transition"
          />
        </div>

        {/* Details Section */}
        <div className="space-y-4">

          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Book Details
          </h1>

          {/* Labels */}
          <div className="space-y-3 text-[15px]">

            <p>
              <span className="font-semibold text-slate-600">Book Name:</span>{" "}
              <span className="text-slate-900">{book.name}</span>
            </p>

            <p>
              <span className="font-semibold text-slate-600">Author:</span>{" "}
              <span className="text-slate-900">{book.author}</span>
            </p>

            <p>
              <span className="font-semibold text-slate-600">Price:</span>{" "}
              <span className="text-emerald-700 font-bold text-lg">₹{book.price}</span>
            </p>

            <p>
              <span className="font-semibold text-slate-600">Stock:</span>{" "}
              {book.stock > 0 ? (
                <span className="text-green-600 font-semibold">
                  In Stock ({book.stock} available)
                </span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </p>

          </div>

          {/* Add to Cart Button */}
          <button
            disabled={book.stock <= 0}
            onClick={async () => {
              try {
                await api.post("/cart/add", null, {
                  params: { bookId: book.id, quantity: 1 },
                });
                window.dispatchEvent(new Event("cartUpdated"));
                alert("Book added to cart!");
              } catch {
                alert("Failed to add to cart");
              }
            }}
            className={`w-full py-3 rounded-xl text-white text-lg font-semibold shadow-md transition ${
              book.stock > 0
                ? "bg-indigo-600 hover:bg-indigo-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
