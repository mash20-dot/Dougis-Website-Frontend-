import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TimerIcon } from 'lucide-react';
const PromoBanner = () => {
  // Set end date to 7 days from now
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 7);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = endDate.getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(difference / (1000 * 60 * 60) % 24),
          minutes: Math.floor(difference / 1000 / 60 % 60),
          seconds: Math.floor(difference / 1000 % 60)
        });
      }
    };
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);
  return <section className="relative py-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src="https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Promotion background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-indigo-900/80"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-indigo-500 text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
            Limited Time Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Special Sale <span className="text-pink-300">25% OFF</span>{' '}
            Everything
          </h2>
          <p className="text-indigo-100 text-xl mb-8">
            Don't miss out on our biggest sale of the season. Visit our store in
            Obuasi zongo high Street to take advantage of these amazing deals!
          </p>
          {/* Countdown Timer */}
          <div className="flex justify-center mb-8">
            <div className="grid grid-cols-4 gap-4">
              <div className="flex flex-col items-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg w-20 h-20 flex items-center justify-center text-3xl font-bold text-white">
                  {timeLeft.days}
                </div>
                <span className="text-indigo-100 text-sm mt-2">Days</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg w-20 h-20 flex items-center justify-center text-3xl font-bold text-white">
                  {timeLeft.hours}
                </div>
                <span className="text-indigo-100 text-sm mt-2">Hours</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg w-20 h-20 flex items-center justify-center text-3xl font-bold text-white">
                  {timeLeft.minutes}
                </div>
                <span className="text-indigo-100 text-sm mt-2">Minutes</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg w-20 h-20 flex items-center justify-center text-3xl font-bold text-white">
                  {timeLeft.seconds}
                </div>
                <span className="text-indigo-100 text-sm mt-2">Seconds</span>
              </div>
            </div>
          </div>
          <Link to="/products" className="inline-flex items-center bg-white text-indigo-900 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold text-lg transition-colors">
            <TimerIcon size={18} className="mr-2" />
            Shop the Sale
          </Link>
        </div>
      </div>
    </section>;
};
export default PromoBanner;