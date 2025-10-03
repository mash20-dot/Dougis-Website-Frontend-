import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon, MenuIcon, XIcon, SearchIcon, UserIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
const Header = () => {
  const {
    totalItems
  } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            DOUGIS
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">
              Home
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-indigo-600 font-medium">
              Shop
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-indigo-600 font-medium">
              Categories
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
              Contact
            </Link>
          </nav>
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-gray-700 hover:text-indigo-600">
              <SearchIcon size={20} />
            </button>
            <button className="text-gray-700 hover:text-indigo-600">
              <UserIcon size={20} />
            </button>
            <Link to="/cart" className="relative">
              <ShoppingBagIcon size={20} className="text-gray-700 hover:text-indigo-600" />
              {totalItems > 0 && <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>}
            </Link>
          </div>
          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden mt-4 py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">
                Home
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-indigo-600 font-medium">
                Shop
              </Link>
              <Link to="/categories" className="text-gray-700 hover:text-indigo-600 font-medium">
                Categories
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
                About
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-200">
              <button className="text-gray-700 hover:text-indigo-600">
                <SearchIcon size={20} />
              </button>
              <button className="text-gray-700 hover:text-indigo-600">
                <UserIcon size={20} />
              </button>
              <Link to="/cart" className="relative">
                <ShoppingBagIcon size={20} className="text-gray-700 hover:text-indigo-600" />
                {totalItems > 0 && <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>}
              </Link>
            </div>
          </div>}
      </div>
    </header>;
};
export default Header;