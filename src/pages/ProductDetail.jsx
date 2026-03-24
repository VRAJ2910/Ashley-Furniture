import { useParams, Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import { ShoppingCart, Heart, ChevronLeft, Truck, Shield, RotateCcw, Star, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import AnimatedSection from '../components/AnimatedSection';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      const foundProduct = data.find((p) => p.id === parseInt(id));
      setProduct(foundProduct);
      if (foundProduct) {
        setSelectedImage(foundProduct.image);
        if (foundProduct.colors && foundProduct.colors.length > 0) {
          setSelectedColor(foundProduct.colors[0]);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-2xl text-gray-600 animate-pulse-slow">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <Link to="/shop" className="text-blue-600 hover:text-blue-700 font-semibold">
          Return to Shop
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      const redirect = encodeURIComponent(location.pathname + location.search);
      navigate(`/login?redirect=${redirect}`);
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);
    setSelectedImage(color.image);
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      const redirect = encodeURIComponent(location.pathname + location.search);
      navigate(`/login?redirect=${redirect}`);
      return;
    }
    // Add to cart and redirect to checkout
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link to="/shop" className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
        <ChevronLeft size={20} />
        <span className="ml-1">Back to Shop</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="animate-slideInLeft">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-[600px] object-cover rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="animate-slideInRight">
          <div className="mb-4">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-semibold">{product.rating} / 5</span>
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            {product.originalPrice && (
              <span className="text-2xl text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-4xl font-bold text-gray-900">${product.price}</span>
            {product.discount && (
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Save {product.discount}%
              </span>
            )}
          </div>

          <p className="text-lg text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          {/* Color Variations */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Available Colors: <span className="text-gray-900">{selectedColor?.name}</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => handleColorChange(color)}
                    className={`w-12 h-12 rounded-full border-4 transition-all ${
                      selectedColor?.name === color.name
                        ? 'border-blue-600 scale-110'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Product Details */}
          {(product.dimensions || product.material || product.care) && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Product Details</h3>
              <div className="space-y-2 text-sm">
                {product.dimensions && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-32">Dimensions:</span>
                    <span className="text-gray-600">{product.dimensions}</span>
                  </div>
                )}
                {product.material && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-32">Material:</span>
                    <span className="text-gray-600">{product.material}</span>
                  </div>
                )}
                {product.care && (
                  <div className="flex">
                    <span className="font-semibold text-gray-700 w-32">Care:</span>
                    <span className="text-gray-600">{product.care}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-xl font-semibold text-gray-600 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-6 py-2 text-xl font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-xl font-semibold text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart size={24} />
              Add to Cart
            </button>
            <button
              onClick={handleWishlistToggle}
              className={`px-6 py-4 rounded-lg border-2 transition-colors ${
                inWishlist
                  ? 'bg-red-500 border-red-500 text-white hover:bg-red-600'
                  : 'border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
              }`}
            >
              <Heart size={24} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Buy Now Button */}
          <button
            onClick={handleBuyNow}
            className="w-full bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 mb-8"
          >
            <Package size={24} />
            Buy Now
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-gray-200">
            <div className="flex items-start gap-3">
              <Truck className="text-blue-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-800">Free Shipping</h4>
                <p className="text-sm text-gray-600">On orders over $499</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-800">Warranty</h4>
                <p className="text-sm text-gray-600">1-year protection</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="text-orange-600 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-semibold text-gray-800">Easy Returns</h4>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div>
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">You May Also Like</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product, index) => (
              <AnimatedSection key={product.id} animation="scaleIn" delay={index * 100}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
