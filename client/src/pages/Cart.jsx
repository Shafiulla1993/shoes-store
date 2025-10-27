import { useState, useEffect } from "react";
import api from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  useEffect(
    () => setCart(JSON.parse(localStorage.getItem("cart") || "[]")),
    []
  );

  if (!user)
    return (
      <div className="text-center">
        Please{" "}
        <a className="text-blue-600" href="/login">
          login
        </a>{" "}
        to see cart
      </div>
    );

  const total = cart.reduce((s, i) => s + (i.price || 0), 0);

  const handleCheckout = async () => {
    if (!address.trim())
      return alert("Please enter full address before checkout");
    setLoading(true);
    try {
      // update profile address first
      await api.put("/users/profile", { address });
      // create order in backend
      const res = await api.post("/orders", { items: cart, total });
      setOrderId(res.data.orderId);
      // open whatsapp using user's mobile (fallback if not present)
      if (user.mobile) {
        const msg = `OrderID:${res.data.orderId}%0AItems:${cart
          .map((i) => i.name)
          .join(", ")}%0ATotal:₹${total}%0AAddress:${encodeURIComponent(
          address
        )}`;
        const waUrl = `https://wa.me/${user.mobile}?text=${msg}`;
        window.open(waUrl, "_blank");
      } else {
        // no mobile saved in user profile: ask to input mobile
        alert(
          "Please add mobile number in profile to open WhatsApp. You can notify admin instead."
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  const notifyAdmin = async () => {
    if (!orderId) {
      const res = await api.post("/orders", { items: cart, total });
      setOrderId(res.data.orderId);
    }
    // call notify-admin
    await api.post(`/orders/notify-admin`, { orderId: orderId });
    alert("Admin notified — they will contact you.");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cart.map((c, i) => (
        <div key={i} className="flex justify-between p-2 border-b">
          {c.name}
          <span>₹{c.price}</span>
        </div>
      ))}
      <div className="mt-4 font-bold">Total: ₹{total}</div>

      <div className="mt-4">
        <label className="block text-sm font-medium">Full Address</label>
        <textarea
          className="w-full border p-2"
          rows="4"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={handleCheckout}
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Checkout via WhatsApp
        </button>
        <button
          onClick={notifyAdmin}
          className="bg-yellow-500 text-black px-4 py-2 rounded"
        >
          Can't open WhatsApp? Notify Admin
        </button>
      </div>
    </div>
  );
}
