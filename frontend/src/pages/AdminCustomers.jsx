// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../api";

// export default function AdminCustomers() {
//   const [customers, setCustomers] = useState([]);

//   useEffect(() => {
//     api.get("/admin/customers").then((res) => {
//       setCustomers(res.data);
//     });
//   }, []);

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-2xl font-bold text-slate-900 mb-4">👥 All Customers</h1>

//       {customers.map((c) => (
//         <div
//           key={c.id}
//           className="bg-white border border-slate-200 rounded-xl p-5 mb-3 shadow-sm"
//         >
//           <p><b>Name:</b> {c.username}</p>
//           <p><b>Email:</b> {c.email}</p>
//           <p><b>Total Orders:</b> {c.orderCount}</p>

//           <Link
//             to={`/admin/customers/${c.id}`}
//             className="text-blue-600 underline mt-2 inline-block"
//           >
//             View Profile →
//           </Link>
//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    api.get("/admin/customers").then((res) => {
      setCustomers(res.data);
    });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 fade-in">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6 tracking-tight">
        👥 Customer List
      </h1>

      {customers.length === 0 && (
        <p className="text-slate-500 text-lg">No customers found.</p>
      )}

      <div className="space-y-5">
        {customers.map((c) => (
          <div
            key={c.id}
            className="bg-white border rounded-2xl p-6 shadow-md card-hover fade-in"
          >
            <div className="text-lg font-semibold text-slate-800 mb-2">
              {c.username}
            </div>

            <p className="text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Email:</span>{" "}
              {c.email}
            </p>

            <p className="text-sm text-slate-600 mt-1">
              <span className="font-semibold text-slate-700">
                Total Orders:
              </span>{" "}
              {c.orderCount}
            </p>

            <Link
              to={`/admin/customers/${c.id}`}
              className="text-indigo-600 font-semibold mt-3 inline-block hover:underline hover:text-indigo-800 transition"
            >
              View Profile →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
