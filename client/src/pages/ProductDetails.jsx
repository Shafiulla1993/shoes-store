import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosClient";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products`).then((res) => {
      const p = res.data.find((x) => x._id === id);
      setProduct(p);
    });
  }, [id]);

  if (!product) return <div>Loading...</div>;

  const user = JSON.parse(localStorage.getItem("user"));

  const addToCart = () => {
    if (!user) return navigate("/login");
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      size: product.sizes?.[0] || "",
    });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src={product.image || "https://via.placeholder.com/600x400"}
        className="w-full h-96 object-cover rounded"
        alt={product.name}
      />
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-xl font-bold">₹{product.price}</p>
        <p className="text-sm text-gray-500">
          Sizes: {product.sizes?.join(", ")}
        </p>
        <div className="mt-6">
          <button
            onClick={addToCart}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
