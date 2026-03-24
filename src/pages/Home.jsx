import { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductCard from '../components/ProductCard';
import Testimonials from '../components/Testimonials';
import AnimatedSection from '../components/AnimatedSection';
import { getProducts } from '../services/api';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const featuredProducts = products.slice(0, 4);
  const topDeals = products.filter(p => p.discount).slice(0, 4);

  return (
    <div>
      <HeroSection />

      <AnimatedSection animation="fadeIn">
        <div className="bg-orange-500 text-white py-6">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-2 animate-bounce-slow">Orange Days Sale</h2>
            <p className="text-xl">Doorbusters starting at $299 - Limited Time Only!</p>
          </div>
        </div>
      </AnimatedSection>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <AnimatedSection animation="fadeInUp">
          <CategorySection
            title="Every gathering made memorable"
            subtitle="Discover dining sets that bring family and friends together in style and comfort"
            image="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=1200"
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" delay={100}>
          <CategorySection
            title="Designed for comfort and connection"
            subtitle="Explore sofas and living room pieces that transform your space into a cozy retreat"
            image="https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=1200"
            reverse={true}
          />
        </AnimatedSection>

        <AnimatedSection animation="fadeInUp" delay={200}>
          <CategorySection
            title="Create a welcoming space"
            subtitle="Find bedroom furniture that combines elegance with the perfect night's sleep"
            image="https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=1200"
          />
        </AnimatedSection>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection animation="fadeInUp">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-2">Explore Top Furniture Deals</h2>
                <p className="text-xl text-gray-600">Quality pieces at unbeatable prices</p>
              </div>
              <Link
                to="/shop"
                className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700"
              >
                View All <ChevronRight size={20} />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topDeals.map((product, index) => (
              <AnimatedSection key={product.id} animation="scaleIn" delay={index * 100}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
            >
              View All Deals <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <AnimatedSection animation="fadeInUp">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">Change with the Season</h2>
              <p className="text-xl text-gray-600">Fresh styles for every time of year</p>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <AnimatedSection key={product.id} animation="scaleIn" delay={index * 100}>
              <ProductCard product={product} />
            </AnimatedSection>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection animation="fadeInUp">
            <h2 className="text-4xl font-bold text-center mb-12">Explore Top Mattress Brands</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Tempur-Pedic', 'Sealy', 'Stearns & Foster', 'Purple'].map((brand, index) => (
              <AnimatedSection key={brand} animation="scaleIn" delay={index * 100}>
                <div
                  className="bg-white text-gray-900 rounded-lg p-8 flex items-center justify-center text-xl font-bold hover:shadow-xl transition-shadow cursor-pointer"
                >
                  {brand}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">More Ways to Shop</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatedSection animation="scaleIn" delay={0}>
            <div className="bg-blue-50 rounded-lg p-8 text-center hover:shadow-lg transition-all hover-lift">
              <div className="text-5xl mb-4">💳</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Ashley Advantage</h3>
              <p className="text-gray-600 mb-4">Exclusive rewards and benefits for members</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700">Learn More</button>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scaleIn" delay={100}>
            <div className="bg-green-50 rounded-lg p-8 text-center hover:shadow-lg transition-all hover-lift">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Financing Options</h3>
              <p className="text-gray-600 mb-4">Flexible payment plans to fit your budget</p>
              <button className="text-green-600 font-semibold hover:text-green-700">Apply Now</button>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="scaleIn" delay={200}>
            <div className="bg-purple-50 rounded-lg p-8 text-center hover:shadow-lg transition-all hover-lift">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Design Inspiration</h3>
              <p className="text-gray-600 mb-4">Get ideas for your perfect space</p>
              <button className="text-purple-600 font-semibold hover:text-purple-700">Explore</button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <Testimonials />
    </div>
  );
}
