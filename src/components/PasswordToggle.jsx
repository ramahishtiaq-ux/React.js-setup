import { useState } from "react";

function PasswordToggle() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Password Toggle</h2>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter Password"
        className="border p-2 rounded mr-2"
      />

      <button
        onClick={() => setShowPassword(!showPassword)}
        className="bg-blue-500 text-white p-2 rounded"
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default PasswordToggle;