import { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // optional icons, or use text

export default function PasswordInput({ value, onChange, placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-full">
      <input
        type={show ? "text" : "password"}
        className="w-full border p-2 rounded"
        placeholder={placeholder || "Password"}
        value={value}
        onChange={onChange}
      />

      <span
        className="absolute right-3 top-3 cursor-pointer text-gray-600"
        onClick={() => setShow(!show)}
      >
        {show ? <EyeOff size={20} /> : <Eye size={20} />}
      </span>
    </div>
  );
}
