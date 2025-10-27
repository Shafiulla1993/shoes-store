import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-3">
        Welcome to Shoes Store
      </h1>
      <p className="text-gray-600 mb-6">
        Browse latest shoes. Login to add to cart and checkout via WhatsApp.
      </p>
      <Link to="/products" className="px-4 py-2 bg-blue-600 text-white rounded">
        Shop Now
      </Link>
    </div>
  );
}
