import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    review: 'Absolutely love my new dining set! The quality is exceptional and it completely transformed our dining room. The delivery was prompt and the assembly service was fantastic.',
    videoUrl: 'https://www.pexels.com/video/a-woman-sitting-on-a-couch-8029576/',
    videoPoster: 'https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    name: 'Michael Chen',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    review: 'The sectional sofa we purchased is incredibly comfortable and stylish. It fits perfectly in our living room and has become the favorite spot for family gatherings.',
    videoUrl: 'https://www.pexels.com/video/a-man-sitting-on-a-couch-8029577/',
    videoPoster: 'https://images.pexels.com/photos/6585761/pexels-photo-6585761.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    review: 'Best furniture shopping experience ever! The staff was knowledgeable, the selection was amazing, and our bedroom set exceeded all expectations. Highly recommend!',
    videoUrl: 'https://www.pexels.com/video/a-woman-in-a-bedroom-8029578/',
    videoPoster: 'https://images.pexels.com/photos/6585762/pexels-photo-6585762.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    name: 'David Thompson',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    review: 'Outstanding quality and value! We furnished our entire home office with their collection. The craftsmanship is top-notch and the prices were very competitive.',
    videoUrl: 'https://www.pexels.com/video/a-man-in-an-office-8029579/',
    videoPoster: 'https://images.pexels.com/photos/6585763/pexels-photo-6585763.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    name: 'Jessica Martinez',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    review: 'The customer service was exceptional from start to finish. They helped us choose the perfect pieces for our space and the furniture quality is simply amazing!',
    videoUrl: 'https://www.pexels.com/video/a-woman-in-a-living-room-8029580/',
    videoPoster: 'https://images.pexels.com/photos/6585764/pexels-photo-6585764.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
        setIsTransitioning(false);
      }, 500);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-800 mb-4 animate-fadeInUp">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 animate-fadeInUp">
            Real stories from real customers who love their furniture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Video Section */}
          <div
            className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 transform ${
              isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
          >
            <div className="aspect-video bg-gray-900 relative">
              <img
                src={currentTestimonial.videoPoster}
                alt={`${currentTestimonial.name} testimonial`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-semibold mb-1">Customer Review</p>
                <p className="text-2xl font-bold">{currentTestimonial.name}</p>
              </div>
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-all cursor-pointer">
                  <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Testimonial Content */}
          <div
            className={`bg-white rounded-2xl shadow-xl p-8 lg:p-12 transition-all duration-700 transform ${
              isTransitioning ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'
            }`}
          >
            {/* Profile Section */}
            <div className="flex items-center mb-6">
              <div className="relative">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-blue-500 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white rounded-full p-2">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-2xl font-bold text-gray-800">
                  {currentTestimonial.name}
                </h3>
                <div className="flex items-center mt-1">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Quote Icon */}
            <div className="text-blue-500 mb-4">
              <svg
                className="w-12 h-12 opacity-50"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
              </svg>
            </div>

            {/* Review Text */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              "{currentTestimonial.review}"
            </p>

            {/* Progress Indicators */}
            <div className="flex gap-2 mt-8">
              {testimonialsData.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? 'bg-blue-500'
                      : 'bg-gray-300'
                  }`}
                >
                  {index === currentIndex && (
                    <div className="h-full bg-blue-600 rounded-full animate-progress"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Testimonial Counter */}
            <div className="text-center mt-6 text-gray-500 font-semibold">
              {currentIndex + 1} / {testimonialsData.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
