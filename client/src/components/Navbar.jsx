import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl text-blue-600">
          ShoesStore
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/products" className="text-gray-700 hover:text-blue-600">
            Products
          </Link>
          {!user && (
            <Link to="/login" className="text-gray-700 hover:text-blue-600">
              Login
            </Link>
          )}
          {!user && (
            <Link to="/signup" className="text-gray-700 hover:text-blue-600">
              Signup
            </Link>
          )}
          {user && (
            <Link to="/cart" className="text-gray-700 hover:text-blue-600">
              Cart
            </Link>
          )}
          {user && (
            <Link to="/profile" className="text-gray-700 hover:text-blue-600">
              Profile
            </Link>
          )}
          {user?.isAdmin && (
            <Link to="/admin" className="text-gray-700 hover:text-blue-600">
              Admin
            </Link>
          )}
          {user && (
            <button
              onClick={logout}
              className="text-sm px-3 py-1 bg-red-500 text-white rounded"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
