
// import { useEffect, useState } from "react";
// import api from "../api";

// export default function AdminFeedback() {
//   const [feedbacks, setFeedbacks] = useState([]);

//   useEffect(() => {
//   api
//     .get("/feedback/all")
//     .then((res) => {
//       const data = res.data || [];
//       setFeedbacks(data);

//       // ✅ Mark ALL feedback as "seen"
//       localStorage.setItem("lastSeenFeedbackCount", data.length.toString());

//       // ✅ Reset navbar badge immediately
//       window.dispatchEvent(new Event("adminViewedFeedback"));
//     })
//     .catch((err) => console.error("Error:", err));
// }, []);


//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold mb-6">Customer Feedback</h1>

//       {feedbacks.length === 0 ? (
//         <p className="text-slate-500">No feedback yet.</p>
//       ) : (
//         <div className="space-y-4">
//           {feedbacks.map((f) => (
//             <div
//               key={f.id}
//               className="bg-white border rounded-xl p-4 shadow-sm"
//             >
//               <div className="flex justify-between mb-1">
//                 <p className="font-semibold">User: {f.user?.username}</p>
//                 <p className="text-xs text-gray-400">
//                   {f.createdAt?.replace("T", " ").slice(0, 16)}
//                 </p>
//               </div>
//               <p className="text-sm">{f.message}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../api";

export default function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    api
      .get("/feedback/all")
      .then((res) => {
        const data = res.data || [];
        setFeedbacks(data);

        localStorage.setItem("lastSeenFeedbackCount", data.length.toString());
        window.dispatchEvent(new Event("adminViewedFeedback"));
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 fade-in">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 tracking-tight">
        💬 Customer Feedback
      </h1>

      {feedbacks.length === 0 ? (
        <p className="text-slate-500 text-lg">No feedback yet.</p>
      ) : (
        <div className="space-y-5">
          {feedbacks.map((f) => (
            <div
              key={f.id}
              className="bg-white border rounded-2xl p-5 shadow-md card-hover fade-in"
            >
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-slate-800 text-lg">
                  👤 {f.user?.username || "Unknown User"}
                </p>

                <p className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">
                  {f.createdAt?.replace("T", " ").slice(0, 16)}
                </p>
              </div>

              <p className="text-slate-700 text-[15px] leading-relaxed">
                {f.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
