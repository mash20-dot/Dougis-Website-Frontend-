import React from 'react';
import ProductCard from '../products/ProductCard';
import { products } from '../../data/products';
const FeaturedProducts = () => {
  // Get 4 featured products
  const featuredProducts = products.slice(0, 4);
  return <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <a href="/products" className="text-indigo-600 hover:text-indigo-800 font-medium">
            View All <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>;
};
export default FeaturedProducts;