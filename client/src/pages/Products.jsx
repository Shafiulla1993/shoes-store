import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <img
              src={p.image || "https://via.placeholder.com/400x300"}
              className="h-52 w-full object-cover mb-3"
              alt={p.name}
            />
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-500">{p.description}</p>
            <div className="mt-2 flex justify-between items-center">
              <span className="font-bold">
                ₹{p.price - (p.price * (p.discount || 0)) / 100}
              </span>
              <Link to={`/product/${p._id}`} className="text-sm text-blue-600">
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
