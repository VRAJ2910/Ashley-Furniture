import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/api';
import { SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const saleParam = searchParams.get('sale');
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else if (saleParam === 'true') {
      setSelectedCategory('Sale');
    } else {
      setSelectedCategory('All');
    }
  }, [categoryParam, saleParam]);

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining Room', 'Mattresses', 'Kids', 'Outdoor', 'Home Decor'];

  const filteredProducts = products.filter(product => {
    let categoryMatch = true;
    if (selectedCategory === 'Sale') {
      categoryMatch = product.discount > 0;
    } else if (selectedCategory !== 'All') {
      categoryMatch = product.category === selectedCategory;
    }

    let priceMatch = true;
    if (priceRange === 'under500') priceMatch = product.price < 500;
    if (priceRange === '500to1000') priceMatch = product.price >= 500 && product.price < 1000;
    if (priceRange === 'over1000') priceMatch = product.price >= 1000;

    return categoryMatch && priceMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <AnimatedSection animation="fadeInUp">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Shop All Furniture</h1>
          <p className="text-xl text-gray-600">Discover quality furniture for every room in your home</p>
        </div>
      </AnimatedSection>

      <button
        onClick={() => setShowFilters(!showFilters)}
        className="lg:hidden flex items-center gap-2 mb-4 px-4 py-2 bg-gray-900 text-white rounded-lg"
      >
        <SlidersHorizontal size={20} />
        Filters
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className={`lg:block ${showFilters ? 'block' : 'hidden'} w-full lg:w-64 space-y-6`}>
          <div className="bg-white p-6 rounded-lg shadow-md animate-slideInLeft hover-lift">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Category</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md animate-slideInLeft delay-200 hover-lift">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Price Range</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="all"
                  checked={priceRange === 'all'}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">All Prices</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="under500"
                  checked={priceRange === 'under500'}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">Under $500</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="500to1000"
                  checked={priceRange === '500to1000'}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">$500 - $1000</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="over1000"
                  checked={priceRange === 'over1000'}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">Over $1000</span>
              </label>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <AnimatedSection key={product.id} animation="scaleIn" delay={index * 50}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>

          {loading && (
            <div className="text-center py-16">
              <p className="text-2xl text-gray-600 animate-pulse-slow">Loading products...</p>
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-16 animate-fadeIn">
              <p className="text-2xl text-gray-600">No products found matching your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
