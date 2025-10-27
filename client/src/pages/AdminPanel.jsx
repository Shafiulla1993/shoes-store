import { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: 0,
    stock: 0,
    discount: 0,
    sizes: [],
    image: "",
  });
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const p = await api.get("/admin/products");
    setProducts(p.data);
    const o = await api.get("/orders");
    setOrders(o.data);
  };
  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    await api.post("/admin/products", {
      ...form,
      sizes: form.sizes.split(",").map((s) => s.trim()),
    });
    setForm({
      name: "",
      price: 0,
      stock: 0,
      discount: 0,
      sizes: [],
      image: "",
    });
    load();
  };
  const remove = async (id) => {
    await api.delete(`/admin/products/${id}`);
    load();
  };
  const update = async (id) => {
    /* simple update using form */ await api.put(`/admin/products/${id}`, {
      ...form,
      sizes: form.sizes.split(","),
    });
    load();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Products</h3>
        {products.map((p) => (
          <div
            key={p._id}
            className="border p-2 mb-2 flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-gray-500">
                ₹{p.price} • {p.sizes?.join(", ")}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => update(p._id)}
                className="px-2 py-1 bg-blue-600 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => remove(p._1d || p._id)}
                className="px-2 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        <div className="mt-4">
          <h4 className="font-semibold">Add / Edit</h4>
          <input
            placeholder="Name"
            className="w-full border p-2 mb-2"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Price"
            type="number"
            className="w-full border p-2 mb-2"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
          <input
            placeholder="Stock"
            type="number"
            className="w-full border p-2 mb-2"
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: Number(e.target.value) })
            }
          />
          <input
            placeholder="Discount (%)"
            type="number"
            className="w-full border p-2 mb-2"
            value={form.discount}
            onChange={(e) =>
              setForm({ ...form, discount: Number(e.target.value) })
            }
          />
          <input
            placeholder="Sizes (comma)"
            className="w-full border p-2 mb-2"
            value={form.sizes}
            onChange={(e) => setForm({ ...form, sizes: e.target.value })}
          />
          <input
            placeholder="Image URL"
            className="w-full border p-2 mb-2"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <div className="flex gap-2">
            <button
              onClick={add}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Orders</h3>
        {orders.map((o) => (
          <div key={o._id} className="border p-2 mb-2">
            <div className="font-semibold">Order {o._id}</div>
            <div className="text-sm">
              User: {o.userId?.name} {o.phone}
            </div>
            <div className="text-sm">Status: {o.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
