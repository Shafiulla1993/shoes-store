import { useState, useEffect } from "react";
import api from "../api/axiosClient";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [mobile, setMobile] = useState(user?.mobile || "");
  const [address, setAddress] = useState(user?.address || "");

  const save = async () => {
    try {
      const res = await api.put("/users/profile", { mobile, address });
      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Saved");
    } catch (err) {
      alert("Save failed");
    }
  };

  if (!user) return <div>Please login</div>;

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Profile</h2>
      <div className="mb-2">Name: {user.name}</div>
      <div className="mb-2">Email: {user.email}</div>
      <input
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        placeholder="Mobile (optional)"
        className="w-full border p-2 mb-2"
      />
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Address"
        className="w-full border p-2 mb-2"
      ></textarea>
      <button
        onClick={save}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
}
