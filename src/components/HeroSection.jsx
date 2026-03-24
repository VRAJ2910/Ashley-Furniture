import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <div className="relative h-[600px] bg-gradient-to-r from-gray-100 to-gray-200 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="text-white max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight animate-slideInLeft">
            Transform Your Space
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 animate-slideInLeft delay-200">
            Discover furniture that brings comfort and style to every room
          </p>
          <Link
            to="/shop"
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg animate-fadeInUp delay-400"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}
