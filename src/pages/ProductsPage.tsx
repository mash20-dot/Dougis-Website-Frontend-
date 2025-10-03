import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import { FilterIcon, SlidersIcon, GridIcon, ListIcon } from 'lucide-react';
const ProductsPage = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const categories = [...new Set(products.map(product => product.category))];
  return <div className="bg-gray-50 w-full min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Mobile Filter Toggle */}
          <button className="md:hidden flex items-center bg-white px-4 py-2 rounded-lg shadow-sm" onClick={() => setShowFilters(!showFilters)}>
            <FilterIcon size={18} className="mr-2" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          {/* Filters - Desktop always visible, mobile conditional */}
          <div className={`w-full md:w-64 bg-white rounded-lg shadow-sm p-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Filters</h3>
              <SlidersIcon size={18} />
            </div>
            <div className="border-t border-gray-200 pt-4 mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Categories</h4>
              <div className="space-y-2">
                {categories.map((category, index) => <div key={index} className="flex items-center">
                    <input type="checkbox" id={`category-${index}`} className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
                    <label htmlFor={`category-${index}`} className="text-gray-600">
                      {category}
                    </label>
                  </div>)}
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4 mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
              <div className="flex items-center space-x-4">
                <input type="number" placeholder="Min" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm" />
                <span className="text-gray-500">-</span>
                <input type="number" placeholder="Max" className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm" />
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-medium text-gray-700 mb-3">Rating</h4>
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map(rating => <div key={rating} className="flex items-center">
                    <input type="checkbox" id={`rating-${rating}`} className="rounded text-indigo-600 focus:ring-indigo-500 mr-2" />
                    <label htmlFor={`rating-${rating}`} className="text-gray-600">
                      {rating} Stars & Above
                    </label>
                  </div>)}
              </div>
            </div>
          </div>
          {/* Products */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
              <div className="flex items-center space-x-2">
                <button onClick={() => setView('grid')} className={`p-2 rounded-md ${view === 'grid' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                  <GridIcon size={18} />
                </button>
                <button onClick={() => setView('list')} className={`p-2 rounded-md ${view === 'list' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                  <ListIcon size={18} />
                </button>
              </div>
            </div>
            <div className={view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
              {products.map(product => <div key={product.id} className={view === 'list' ? 'w-full' : ''}>
                  <ProductCard product={product} />
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default ProductsPage;