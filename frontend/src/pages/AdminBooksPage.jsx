
import { useEffect, useState, useRef } from "react";
import api from "../api";

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageFile, setImageFile] = useState(null);

  // 🔝 REFS
  const formTopRef = useRef(null);
  const imageInputRef = useRef(null);

  // LOAD BOOKS
  const loadBooks = async () => {
    const res = await api.get("/admin/books");
    setBooks(res.data || []);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  // ✅ RESET FORM (INCLUDING IMAGE INPUT)
  const resetForm = () => {
    setEditId(null);
    setName("");
    setAuthor("");
    setPrice("");
    setStock("");
    setImageFile(null);

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("author", author);
    formData.append("price", price);
    formData.append("stock", stock);
    if (imageFile) formData.append("image", imageFile);

    if (editId) {
      await api.put(`/admin/books/${editId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      await api.post("/admin/books", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }

    resetForm();
    loadBooks();
  };

  // ✅ EDIT + PERFECT SCROLL
  const editBook = (b) => {
    setEditId(b.id);
    setName(b.name);
    setAuthor(b.author);
    setPrice(b.price);
    setStock(b.stock);

    // 🔥 PERFECT SCROLL FIX
    setTimeout(() => {
      if (formTopRef.current) {
        const navbarOffset = 120; // adjust if navbar height changes
        const elementTop =
          formTopRef.current.getBoundingClientRect().top +
          window.pageYOffset;

        window.scrollTo({
          top: elementTop - navbarOffset,
          behavior: "smooth",
        });
      }
    }, 150);
  };

  // DELETE
  const deleteBook = async (id) => {
    if (!confirm("Delete this book?")) return;
    await api.delete(`/admin/books/${id}`);
    loadBooks();
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      <h1 className="text-4xl font-bold text-indigo-700 mb-3">
        📚 Manage Books
      </h1>
      <p className="text-slate-600 mb-8 text-lg">
        Add, update or remove books from your store.
      </p>

      {/* 🔝 SCROLL ANCHOR */}
      <div ref={formTopRef}></div>

      {/* ================= FORM ================= */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-2xl shadow-lg p-6 grid grid-cols-5 gap-4 mb-12"
      >
        {editId && (
          <div className="col-span-5 text-indigo-600 font-semibold">
            ✏️ Editing Book ID: {editId}
          </div>
        )}

        <input
          className="border p-3 rounded-lg"
          placeholder="Book Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded-lg"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded-lg"
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          className="border p-3 rounded-lg"
          placeholder="Stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="border p-3 rounded-lg col-span-2"
        />

        <button
          type="submit"
          className="col-span-3 bg-indigo-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition"
        >
          {editId ? "Update Book" : "Add Book"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={resetForm}
            className="col-span-2 bg-slate-300 py-3 rounded-xl font-semibold hover:bg-slate-400"
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* ================= BOOK LIST ================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {books.map((b) => (
          <div
            key={b.id}
            className="bg-white rounded-2xl shadow-md border p-5 hover:shadow-lg transition"
          >
            {b.imageUrl && (
              <img
                src={`http://localhost:8088${b.imageUrl}`}
                alt={b.name}
                className="w-full h-52 object-cover rounded-xl mb-4"
              />
            )}

            <h2 className="text-lg font-bold">
              Book Name : {b.name}
            </h2>
            <p className="text-sm text-gray-500">
              Author : {b.author}
            </p>
            <p className="font-semibold text-indigo-600">
              Price : ₹{b.price}
            </p>
            <p className="text-green-600 text-sm">
              Stock : {b.stock}
            </p>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => editBook(b)}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Edit
              </button>

              <button
                onClick={() => deleteBook(b.id)}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
