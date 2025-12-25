
// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import api from "../api";

// export default function ProfilePage() {
//   const navigate = useNavigate();

//   const [profile, setProfile] = useState(null);
//   const [orders, setOrders] = useState([]);

//   // Profile edit state
//   const [editMode, setEditMode] = useState(false);
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");

//   // Address state
//   const [address, setAddress] = useState(null);
//   const [addressEdit, setAddressEdit] = useState(false);

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [addressField, setAddressField] = useState("");
//   const [city, setCity] = useState("");
//   const [pincode, setPincode] = useState("");

//   // ⭐ NEW STATE TO SHOW "GO TO CART" BUTTON
//   const [addressJustSaved, setAddressJustSaved] = useState(false);

//   // Load profile + orders
//   const loadData = async () => {
//     const profileRes = await api.get("/profile/me");
//     setProfile(profileRes.data);
//     setUsername(profileRes.data.username);
//     setEmail(profileRes.data.email);

//     const orderRes = await api.get("/orders/my");
//     setOrders(orderRes.data || []);

//     loadAddress();
//   };

//   // Load Address
//   const loadAddress = async () => {
//     try {
//       const res = await api.get("/address");
//       if (res.data) {
//         setAddress(res.data);
//         setName(res.data.name);
//         setPhone(res.data.phone);
//         setAddressField(res.data.address);
//         setCity(res.data.city);
//         setPincode(res.data.pincode);
//       }
//     } catch (e) {
//       console.log("No address found");
//     }
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   // Update profile
//   const updateProfile = async () => {
//     try {
//       await api.put("/profile/update", {
//         username,
//         email,
//       });

//       alert("Profile updated successfully");
//       setEditMode(false);
//       loadData();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update profile");
//     }
//   };

//   // ⭐ SAVE ADDRESS WITH PHONE VALIDATION + GO TO CART BUTTON
//   const saveAddress = async () => {
//     // ⭐ 10-DIGIT PHONE VALIDATION
//     if (!/^\d{10}$/.test(phone)) {
//       alert("Phone number must be exactly 10 digits");
//       return;
//     }

//     try {
//       await api.post("/address/save", {
//         name,
//         phone,
//         address: addressField,
//         city,
//         pincode,
//       });

//       alert("Address saved successfully");
//       setAddressEdit(false);
//       setAddressJustSaved(true); // ⭐ Show GO TO CART button
//       loadAddress();

//     } catch (err) {
//       alert("Failed to save address");
//     }
//   };

//   if (!profile) return <p className="p-6 text-slate-500">Loading...</p>;

//   return (
//     <div className="max-w-4xl mx-auto px-4 py-8">

//       {/* PROFILE HEADER */}
//       <h1 className="text-2xl font-bold mb-4">👤 My Profile</h1>

//       {/* PROFILE CARD */}
//       <div className="bg-white border rounded-xl p-5 shadow-sm mb-6 space-y-3">

//         {/* Username */}
//         <div>
//           <label className="text-sm text-slate-500">Username</label>
//           <input
//             disabled={!editMode}
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             className={`w-full border rounded p-2 mt-1 ${
//               editMode ? "bg-white" : "bg-slate-100"
//             }`}
//           />
//         </div>

//         {/* Email */}
//         <div>
//           <label className="text-sm text-slate-500">Email</label>
//           <input
//             disabled={!editMode}
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className={`w-full border rounded p-2 mt-1 ${
//               editMode ? "bg-white" : "bg-slate-100"
//             }`}
//           />
//         </div>

//         {/* Role */}
//         <div>
//           <label className="text-sm text-slate-500">Role</label>
//           <input
//             disabled
//             value={profile.role}
//             className="w-full border rounded p-2 mt-1 bg-slate-100"
//           />
//         </div>

//         {/* Buttons */}
//         {!editMode ? (
//           <button
//             onClick={() => setEditMode(true)}
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mt-2"
//           >
//             Edit Profile
//           </button>
//         ) : (
//           <div className="flex gap-3 mt-3">
//             <button
//               onClick={updateProfile}
//               className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
//             >
//               Save
//             </button>

//             <button
//               onClick={() => {
//                 setEditMode(false);
//                 setUsername(profile.username);
//                 setEmail(profile.email);
//               }}
//               className="bg-slate-300 hover:bg-slate-400 px-4 py-2 rounded"
//             >
//               Cancel
//             </button>
//           </div>
//         )}
//       </div>

//       {/* ADDRESS SECTION */}
//       <h2 className="text-xl font-semibold mb-3">📍 Delivery Address</h2>

//       <div className="bg-white border p-5 rounded-xl shadow-sm space-y-3">
//         {!addressEdit ? (
//           <>
//             <p><b>Name:</b> {address?.name || "Not set"}</p>
//             <p><b>Phone:</b> {address?.phone || "Not set"}</p>
//             <p><b>Address:</b> {address?.address || "Not set"}</p>
//             <p><b>City:</b> {address?.city || "Not set"}</p>
//             <p><b>Pincode:</b> {address?.pincode || "Not set"}</p>

//             <button
//               onClick={() => setAddressEdit(true)}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
//             >
//               Edit Address
//             </button>

//             {/* ⭐ SHOW GO TO CART BUTTON WHEN ADDRESS IS JUST SAVED */}
//             {addressJustSaved && (
//               <button
//                 onClick={() => navigate("/cart")}
//                 className="mt-3 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded"
//               >
//                 Go to Cart →
//               </button>
//             )}
//           </>
//         ) : (
//           <>
//             <div>
//               <label className="text-sm text-slate-500">Full Name</label>
//               <input
//                 className="w-full border rounded p-2 mt-1"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </div>

//             <div>
//               <label className="text-sm text-slate-500">Phone Number</label>
//               <input
//                 className="w-full border rounded p-2 mt-1"
//                 value={phone}
//                 maxLength={10}
//                 onChange={(e) => {
//                   const val = e.target.value.replace(/\D/g, "");
//                   setPhone(val);
//                 }}
//               />
//             </div>

//             <div>
//               <label className="text-sm text-slate-500">Address</label>
//               <input
//                 className="w-full border rounded p-2 mt-1"
//                 value={addressField}
//                 onChange={(e) => setAddressField(e.target.value)}
//               />
//             </div>

//             <div>
//               <label className="text-sm text-slate-500">City</label>
//               <input
//                 className="w-full border rounded p-2 mt-1"
//                 value={city}
//                 onChange={(e) => setCity(e.target.value)}
//               />
//             </div>

//             <div>
//               <label className="text-sm text-slate-500">Pincode</label>
//               <input
//                 className="w-full border rounded p-2 mt-1"
//                 value={pincode}
//                 onChange={(e) => setPincode(e.target.value)}
//               />
//             </div>

//             <div className="flex gap-3 mt-3">
//               <button
//                 onClick={saveAddress}
//                 className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>

//               <button
//                 onClick={() => setAddressEdit(false)}
//                 className="bg-slate-300 hover:bg-slate-400 px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </>
//         )}
//       </div>

//       {/* ORDERS SECTION */}
//       <h2 className="text-xl font-semibold mb-3 mt-8">📦 Recent Orders</h2>

//       {orders.length === 0 && (
//         <p className="text-slate-500 text-sm">No orders yet.</p>
//       )}

//       {orders.slice(0, 5).map((o) => (
//         <div key={o.id} className="bg-white border rounded-xl p-4 mb-3 shadow-sm">
//           <p><b>Order ID:</b> {o.id}</p>
//           <p><b>Date:</b> {o.orderDate.replace("T", " • ")}</p>
//           <p><b>Status:</b> {o.status}</p>
//           <p><b>Total:</b> ₹{o.total}</p>

//           <Link
//             to={`/order-summary/${o.id}`}
//             className="text-blue-600 text-sm underline mt-2 inline-block"
//           >
//             View Details →
//           </Link>
//         </div>
//       ))}

//       <Link
//         to="/my-orders"
//         className="inline-block text-blue-600 underline mt-4 text-sm"
//       >
//         View all orders →
//       </Link>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function ProfilePage() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);

  const [editMode, setEditMode] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [address, setAddress] = useState(null);
  const [addressEdit, setAddressEdit] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressField, setAddressField] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  const [addressJustSaved, setAddressJustSaved] = useState(false);

  const loadData = async () => {
    const profileRes = await api.get("/profile/me");
    setProfile(profileRes.data);
    setUsername(profileRes.data.username);
    setEmail(profileRes.data.email);

    const orderRes = await api.get("/orders/my");
    setOrders(orderRes.data || []);

    loadAddress();
  };

  const loadAddress = async () => {
    try {
      const res = await api.get("/address");
      if (res.data) {
        setAddress(res.data);
        setName(res.data.name);
        setPhone(res.data.phone);
        setAddressField(res.data.address);
        setCity(res.data.city);
        setPincode(res.data.pincode);
      }
    } catch {}
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateProfile = async () => {
    try {
      await api.put("/profile/update", { username, email });
      alert("Profile updated successfully");
      setEditMode(false);
      loadData();
    } catch {
      alert("Failed to update profile");
    }
  };

  const saveAddress = async () => {
    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    try {
      await api.post("/address/save", {
        name,
        phone,
        address: addressField,
        city,
        pincode,
      });

      alert("Address saved successfully");
      setAddressEdit(false);
      setAddressJustSaved(true);
      loadAddress();
    } catch {
      alert("Failed to save address");
    }
  };

  if (!profile)
    return <p className="p-6 text-center text-slate-500">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 animate-fadeIn">

      {/* HEADER */}
      <h1 className="text-3xl font-extrabold mb-6">👤 My Profile</h1>

      {/* PROFILE CARD */}
      <div className="bg-white border rounded-2xl p-6 shadow-md mb-8 space-y-4">
        <h2 className="text-xl font-semibold">Account Details</h2>

        <div>
          <label className="text-sm text-slate-500">Username</label>
          <input
            disabled={!editMode}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full border rounded-lg p-3 mt-1 ${
              editMode ? "bg-white" : "bg-slate-100"
            }`}
          />
        </div>

        <div>
          <label className="text-sm text-slate-500">Email</label>
          <input
            disabled={!editMode}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full border rounded-lg p-3 mt-1 ${
              editMode ? "bg-white" : "bg-slate-100"
            }`}
          />
        </div>

        <div>
          <label className="text-sm text-slate-500">Role</label>
          <input
            disabled
            value={profile.role}
            className="w-full border rounded-lg p-3 mt-1 bg-slate-100"
          />
        </div>

        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={updateProfile}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-semibold"
            >
              Save
            </button>
            <button
              onClick={() => {
                setEditMode(false);
                setUsername(profile.username);
                setEmail(profile.email);
              }}
              className="bg-slate-300 hover:bg-slate-400 px-5 py-2.5 rounded-xl"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* ADDRESS */}
      <h2 className="text-2xl font-semibold mb-4">📍 Delivery Address</h2>

      <div className="bg-white border rounded-2xl p-6 shadow-md space-y-4">
        {!addressEdit ? (
          <>
            <p><b>Name:</b> {address?.name || "Not set"}</p>
            <p><b>Phone:</b> {address?.phone || "Not set"}</p>
            <p><b>Address:</b> {address?.address || "Not set"}</p>
            <p><b>City:</b> {address?.city || "Not set"}</p>
            <p><b>Pincode:</b> {address?.pincode || "Not set"}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setAddressEdit(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl"
              >
                Edit Address
              </button>

              {addressJustSaved && (
                <button
                  onClick={() => navigate("/cart")}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl"
                >
                  Go to Cart →
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <input
              className="w-full border rounded-lg p-3"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="w-full border rounded-lg p-3"
              placeholder="Phone (10 digits)"
              value={phone}
              maxLength={10}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
              }
            />
            <input
              className="w-full border rounded-lg p-3"
              placeholder="Address"
              value={addressField}
              onChange={(e) => setAddressField(e.target.value)}
            />
            <input
              className="w-full border rounded-lg p-3"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <input
              className="w-full border rounded-lg p-3"
              placeholder="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />

            <div className="flex gap-3">
              <button
                onClick={saveAddress}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl"
              >
                Save
              </button>
              <button
                onClick={() => setAddressEdit(false)}
                className="bg-slate-300 hover:bg-slate-400 px-5 py-2.5 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>

      {/* ORDERS */}
      <h2 className="text-2xl font-semibold mt-10 mb-4">📦 Recent Orders</h2>

      {orders.length === 0 && (
        <p className="text-slate-500">No orders yet.</p>
      )}

      <div className="space-y-4">
        {orders.slice(0, 5).map((o) => (
          <div
            key={o.id}
            className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            <p><b>Order ID:</b> {o.id}</p>
            <p><b>Date:</b> {o.orderDate.replace("T", " • ")}</p>
            <p><b>Status:</b> {o.status}</p>
            <p><b>Total:</b> ₹{o.total}</p>

            <Link
              to={`/order-summary/${o.id}`}
              className="text-indigo-600 font-semibold underline mt-2 inline-block"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>

      <Link
        to="/my-orders"
        className="inline-block mt-6 text-indigo-600 font-semibold underline"
      >
        View all orders →
      </Link>
    </div>
  );
}
