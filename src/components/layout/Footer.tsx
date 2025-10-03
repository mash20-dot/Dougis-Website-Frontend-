import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon, CreditCardIcon, LockIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              DOUGIS COLLECTIONS AND MALL
            </h3>
            <p className="mb-4">
              Your one-stop shop for boutique fashion, home appliances, and
              electronics in Obuasi.
            </p>
            <div className="flex flex-col space-y-2 mb-4">
              <div className="flex items-center">
                <MapPinIcon size={18} className="mr-2 text-indigo-400" />
                <span>Obuasi zongo high Street</span>
              </div>
              <div className="flex items-center">
                <PhoneIcon size={18} className="mr-2 text-indigo-400" />
                <span>0242522057 / 0558697881</span>
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <TwitterIcon size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <YoutubeIcon size={20} />
              </a>
            </div>
          </div>
          {/* Shop Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="hover:text-white">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>
          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  Returns & Refunds
                </Link>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Stay Updated
            </h3>
            <p className="mb-4">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="px-4 py-2 w-full rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-r-md">
                Join
              </button>
            </form>
          </div>
        </div>
        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} DOUGIS COLLECTIONS AND MALL. All
            rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <LockIcon size={16} className="mr-1" /> Secure Payment
            </span>
            <span className="flex items-center">
              <CreditCardIcon size={16} className="mr-1" /> Cash & Mobile Money
            </span>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;