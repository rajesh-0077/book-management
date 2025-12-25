
// import { useState } from "react";
// import api from "../api";

// export default function FeedbackPage() {
//   const [message, setMessage] = useState("");
//   const [status, setStatus] = useState("");

//   const submit = async (e) => {
//     e.preventDefault();
//     setStatus("");

//     try {
//       await api.post("/feedback", { message });
//       setMessage("");
//       setStatus("Thank you! Your feedback has been submitted.");
//     } catch (e) {
//       console.error(e);
//       setStatus("Failed to submit feedback.");
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold text-slate-900 mb-2">
//         Share your feedback
//       </h1>
//       <p className="text-sm text-slate-500 mb-6">
//         Help us improve your book shopping experience.
//       </p>

//       <form
//         onSubmit={submit}
//         className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4"
//       >
//         <textarea
//           className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm min-h-[120px] resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
//           placeholder="Write your feedback here..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />

//         <button
//           type="submit"
//           className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm"
//         >
//           Submit Feedback
//         </button>

//         {status && (
//           <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2">
//             {status}
//           </p>
//         )}
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import api from "../api";

export default function FeedbackPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setStatus("");

    try {
      await api.post("/feedback", { message });
      setMessage("");
      setStatus("Thank you! Your feedback has been submitted.");
    } catch (e) {
      console.error(e);
      setStatus("Failed to submit feedback.");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10 bg-slate-50">

      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8 animate-fadeIn">

        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            💬 Share Your Feedback
          </h1>
          <p className="text-base text-slate-500">
            Help us improve your book shopping experience
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={submit}
          className="space-y-5"
        >
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1">
              Your Feedback
            </label>

            <textarea
              className="w-full border border-slate-300 rounded-xl px-4 py-3 text-base min-h-[140px] resize-y
                         focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                         transition"
              placeholder="Write your thoughts here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold
                       py-3 rounded-xl shadow-md transition transform hover:-translate-y-0.5"
          >
            🚀 Submit Feedback
          </button>

          {status && (
            <div
              className={`text-center text-sm font-medium px-4 py-3 rounded-xl transition ${
                status.includes("Thank")
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-rose-50 text-rose-700 border border-rose-200"
              }`}
            >
              {status}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
