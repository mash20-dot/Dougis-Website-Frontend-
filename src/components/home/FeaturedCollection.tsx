import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ShoppingBagIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
const collections = [{
  id: 1,
  name: 'Summer Essentials',
  description: 'Beat the heat with our curated collection of summer must-haves.',
  image: 'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  productId: 2
}, {
  id: 2,
  name: 'Tech Gadgets',
  description: 'Discover the latest innovations in technology and electronics.',
  image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  productId: 1
}, {
  id: 3,
  name: 'Home & Living',
  description: 'Transform your space with our premium home collection.',
  image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  productId: 5
}];
const FeaturedCollection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const {
    addToCart
  } = useCart();
  const handleAddToCart = (e: React.MouseEvent, productId: number) => {
    e.preventDefault();
    e.stopPropagation();
    // In a real app, you'd fetch the product details first
    addToCart({
      id: productId,
      name: collections.find(c => c.productId === productId)?.name || 'Product',
      price: 99.99,
      image: collections.find(c => c.productId === productId)?.image || ''
    });
  };
  return <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Featured Collections
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Discover our handpicked selections curated for every lifestyle and
              occasion.
            </p>
          </div>
          <Link to="/products" className="mt-4 md:mt-0 inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
            View All Collections
            <ArrowRightIcon size={16} className="ml-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => <Link key={collection.id} to={`/product/${collection.productId}`} className="group relative block" onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
              <div className="relative h-96 overflow-hidden rounded-xl">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent z-10"></div>
                {/* Image */}
                <img src={collection.image} alt={collection.name} className={`w-full h-full object-cover transition-transform duration-700 ${hoveredIndex === index ? 'scale-110' : 'scale-100'}`} />
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-gray-200 mb-4">{collection.description}</p>
                  <div className="flex items-center space-x-3">
                    <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm transition-all duration-300 group-hover:bg-white group-hover:text-indigo-900">
                      Explore
                    </span>
                    <button onClick={e => handleAddToCart(e, collection.productId)} className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-colors" aria-label="Add to cart">
                      <ShoppingBagIcon size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </Link>)}
        </div>
      </div>
    </section>;
};
export default FeaturedCollection;