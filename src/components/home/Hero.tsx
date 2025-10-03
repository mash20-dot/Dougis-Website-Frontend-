import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ShoppingBagIcon, TruckIcon, ShieldCheckIcon, StarIcon } from 'lucide-react';
const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [{
    title: 'Elevate Your Lifestyle',
    subtitle: 'Discover premium products curated for modern living',
    image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }, {
    title: 'Fashion Collection',
    subtitle: 'Refresh your style with our latest boutique arrivals',
    image: 'https://images.pexels.com/photos/1488463/pexels-photo-1488463.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }, {
    title: 'Home Appliances',
    subtitle: 'Modern appliances to transform your home',
    image: 'https://images.pexels.com/photos/6969809/pexels-photo-6969809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }];
  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 min-h-[90vh] flex items-center">
      {/* Background Animations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {/* Animated Circles */}
          <div className="absolute w-96 h-96 rounded-full bg-indigo-400 blur-3xl -top-20 -left-20 animate-pulse"></div>
          <div className="absolute w-96 h-96 rounded-full bg-purple-400 blur-3xl bottom-20 right-20 animate-pulse" style={{
          animationDelay: '1s'
        }}></div>
          <div className="absolute w-80 h-80 rounded-full bg-pink-400 blur-3xl top-40 right-0 animate-pulse" style={{
          animationDelay: '2s'
        }}></div>
        </div>
      </div>
      {/* Hero Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="bg-white/10 backdrop-blur-lg p-1 rounded-full inline-flex items-center mb-6">
              <span className="bg-white text-indigo-900 rounded-full px-4 py-1 text-sm font-medium">
                Welcome
              </span>
              <span className="text-white px-4 text-sm">
                DOUGIS COLLECTIONS AND MALL
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              {heroSlides[currentSlide].title}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-indigo-300 mt-2">
                With Style
              </span>
            </h1>
            <p className="text-xl text-indigo-100 mb-8 max-w-lg">
              {heroSlides[currentSlide].subtitle} with exceptional service in
              Obuasi.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/products" className="group bg-white hover:bg-gray-100 text-indigo-900 px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center transition-all duration-300 shadow-lg hover:shadow-xl">
                Shop Now
                <ArrowRightIcon size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/categories" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-900 px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center transition-all duration-300">
                <ShoppingBagIcon size={18} className="mr-2" />
                View Categories
              </Link>
            </div>
            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center">
                <TruckIcon size={20} className="text-pink-300 mr-2" />
                <span className="text-white text-sm">Local Delivery</span>
              </div>
              <div className="flex items-center">
                <ShieldCheckIcon size={20} className="text-pink-300 mr-2" />
                <span className="text-white text-sm">Quality Products</span>
              </div>
              <div className="flex items-center">
                <StarIcon size={20} className="text-pink-300 mr-2 fill-pink-300" />
                <span className="text-white text-sm">Top Rated</span>
              </div>
            </div>
          </div>
          {/* Hero Image */}
          <div className="relative">
            {heroSlides.map((slide, index) => <div key={index} className={`
                  transition-all duration-1000 ease-in-out transform rounded-lg overflow-hidden
                  ${currentSlide === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute inset-0'}
                `}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/30 to-transparent rounded-lg"></div>
                  <img src={slide.image} alt="Featured product" className="w-full h-[500px] object-cover rounded-lg shadow-2xl" />
                </div>
              </div>)}
            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
              {heroSlides.map((_, index) => <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white scale-125' : 'bg-white/50'}`} aria-label={`Go to slide ${index + 1}`} />)}
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-lg p-4 shadow-xl max-w-[200px] animate-bounce" style={{
            animationDuration: '3s'
          }}>
              <div className="flex items-center mb-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(star => <StarIcon key={star} size={14} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <span className="ml-1 text-xs font-medium">5.0</span>
              </div>
              <p className="text-xs text-gray-600">
                "Great quality products and excellent service!"
              </p>
              <div className="mt-2 flex items-center">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer" className="w-6 h-6 rounded-full" />
                <span className="ml-2 text-xs font-medium">Abena K.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
          <path fill="#ffffff" fillOpacity="1" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>;
};
export default Hero;