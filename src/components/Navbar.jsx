import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, Menu, Heart, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const categories = [
    'Living Room',
    'Bedroom',
    'Dining Room',
    'Mattresses',
    'Kids',
    'Outdoor',
    'Home Decor',
    'Sale'
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            <Menu size={24} />
          </button>

          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 logo-gradient rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-bold text-gray-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300">Ashley</span>
          </Link>

          <div className="hidden lg:flex items-center flex-1 mx-8">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search furniture..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/contact" className="text-gray-700 hover:text-gray-900 flex items-center gap-2 group">
              <MessageCircle size={24} className="group-hover:text-blue-600 transition-colors" />
              <span className="hidden md:inline font-medium group-hover:text-blue-600 transition-colors">Contact</span>
            </Link>
            <Link to="/wishlist" className="relative text-gray-700 hover:text-gray-900">
              <Heart size={24} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            {!isAuthenticated ? (
              <button
                className="text-gray-700 hover:text-gray-900 flex items-center gap-2"
                onClick={() => {
                  const redirect = encodeURIComponent(location.pathname + location.search);
                  navigate(`/login?redirect=${redirect}`);
                }}
              >
                <User size={24} />
                <span className="hidden sm:inline font-medium">Login</span>
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-gray-700 hover:text-gray-900 font-medium"
                >
                  Logout
                </button>
              </div>
            )}
            <Link to="/cart" className="relative text-gray-700 hover:text-gray-900">
              <ShoppingCart size={24} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center space-x-8 pb-4 border-t border-gray-200 pt-4">
          {categories.map((category) => (
            <Link
              key={category}
              to={category === 'Sale' ? '/shop?sale=true' : `/shop?category=${encodeURIComponent(category)}`}
              className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors hover:scale-110 transform duration-200"
            >
              {category}
            </Link>
          ))}
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search furniture..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            </div>
            <div className="flex flex-col space-y-3">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={category === 'Sale' ? '/shop?sale=true' : `/shop?category=${encodeURIComponent(category)}`}
                  className="text-gray-700 hover:text-gray-900 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
