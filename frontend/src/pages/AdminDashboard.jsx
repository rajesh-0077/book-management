
import { useEffect, useState } from "react";
import api from "../api";

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [feedbackCount, setFeedbackCount] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const bRes = await api.get("/admin/books");
        setBooks(bRes.data || []);

        try {
          const fRes = await api.get("/admin/feedbacks");
          setFeedbackCount((fRes.data || []).length);
        } catch {
          setFeedbackCount(0);
        }
      } catch (e) {
        console.error("Failed to load admin data", e);
      }
    };

    load();
  }, []);

  const totalBooks = books.length;
  const outOfStock = books.filter((b) => b.stock === 0).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-500">
            Quick overview of your store performance.
          </p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
          <p className="text-xs font-medium text-slate-500 mb-1">Total Books</p>
          <p className="text-2xl font-bold text-slate-900">{totalBooks}</p>
          <p className="text-xs text-slate-400 mt-1">All books in catalog</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
          <p className="text-xs font-medium text-slate-500 mb-1">
            Out of Stock Titles
          </p>
          <p className="text-2xl font-bold text-amber-600">{outOfStock}</p>
          <p className="text-xs text-slate-400 mt-1">Books with stock 0</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
          <p className="text-xs font-medium text-slate-500 mb-1">Feedback</p>
          <p className="text-2xl font-bold text-emerald-600">{feedbackCount}</p>
          <p className="text-xs text-slate-400 mt-1">
            Total customer feedback received
          </p>
        </div>
      </div>

      {/* Books preview */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Recent Books
          </h2>
          <p className="text-xs text-slate-400">
            Showing up to 5 latest entries
          </p>
        </div>

        {books.length === 0 ? (
          <p className="text-sm text-slate-500">No books added yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {books.slice(0, 5).map((b) => (
              <li key={b.id} className="py-2 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">Book Name : {b.name}</p>
                  <p className="text-xs text-slate-500">Author :by {b.author}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-800">Price : ₹{b.price}</p>
                  <p
                    className={`text-xs ${
                      b.stock > 0 ? "text-emerald-600" : "text-rose-500"
                    }`}
                  >
                    Stock: {b.stock}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
