import { Link } from 'react-router-dom';

export default function CategorySection({ title, subtitle, image, reverse = false }) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 my-16`}>
      <div className={`flex-1 ${reverse ? 'animate-slideInRight' : 'animate-slideInLeft'}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-[400px] object-cover rounded-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
        />
      </div>
      <div className={`flex-1 px-4 ${reverse ? 'animate-slideInLeft' : 'animate-slideInRight'}`}>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">{title}</h2>
        <p className="text-xl text-gray-600 mb-6">{subtitle}</p>
        <Link
          to="/shop"
          className="inline-block bg-gray-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all transform hover:scale-105"
        >
          Explore Collection
        </Link>
      </div>
    </div>
  );
}
