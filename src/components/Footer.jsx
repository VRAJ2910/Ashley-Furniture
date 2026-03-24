import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="animate-fadeInUp">
            <h3 className="text-xl font-bold mb-4">About Ashley</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Press</Link></li>
            </ul>
          </div>

          <div className="animate-fadeInUp delay-100">
            <h3 className="text-xl font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-400 hover:t1ext-white transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div className="animate-fadeInUp delay-200">
            <h3 className="text-xl font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Ashley Advantage</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Financing Options</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Design Inspiration</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Store Locator</Link></li>
            </ul>
          </div>

          <div className="animate-fadeInUp delay-300">
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe for exclusive deals and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-full text-gray-900 focus:outline-none"
              />
              <button className="bg-blue-600 px-6 py-2 rounded-r-full hover:bg-blue-700 transition-colors">
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                &copy; 2025 Ashley Furniture. All rights reserved.
              </p>
            </div>

            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-all transform hover:scale-110">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>|</span>
              <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
              <span>|</span>
              <Link to="/" className="hover:text-white transition-colors">Accessibility</Link>
              <span>|</span>
              <Link to="/" className="hover:text-white transition-colors">Site Map</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
