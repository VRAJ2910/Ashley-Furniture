import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import AnimatedSection from '../components/AnimatedSection';
import { Heart } from 'lucide-react';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <AnimatedSection animation="fadeIn">
          <div className="text-center">
            <Heart size={80} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Wishlist is Empty</h2>
            <p className="text-xl text-gray-600 mb-8">
              Save items you love by clicking the heart icon
            </p>
            <Link
              to="/shop"
              className="inline-block bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <AnimatedSection animation="fadeInUp">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Wishlist</h1>
        <p className="text-xl text-gray-600 mb-8">
          {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((product, index) => (
          <AnimatedSection key={product.id} animation="scaleIn" delay={index * 100}>
            <ProductCard product={product} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
