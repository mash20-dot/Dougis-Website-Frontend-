import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingBagIcon, HeartIcon, StarIcon, CheckIcon, TruckIcon, ShieldIcon } from 'lucide-react';
const ProductDetailPage = () => {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const product = products.find(p => p.id === parseInt(id || '0'));
  const {
    addToCart
  } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  if (!product) {
    return <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Product Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md">
          Back to Products
        </Link>
      </div>;
  }
  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity
    });
  };
  return <div className="bg-white w-full">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Product Images */}
          <div className="lg:w-1/2">
            <div className="mb-4 rounded-lg overflow-hidden bg-gray-100 h-96">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="flex space-x-4">
              {product.images.map((image, index) => <button key={index} onClick={() => setSelectedImage(index)} className={`w-20 h-20 rounded-md overflow-hidden border-2 ${selectedImage === index ? 'border-indigo-500' : 'border-transparent'}`}>
                  <img src={image} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" />
                </button>)}
            </div>
          </div>
          {/* Product Details */}
          <div className="lg:w-1/2">
            {product.discount > 0 && <span className="inline-block bg-red-500 text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {product.discount}% OFF
              </span>}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <div className="flex items-center mb-4">
              <div className="flex mr-2">
                {[1, 2, 3, 4, 5].map(star => <StarIcon key={star} size={18} className={star <= Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />)}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
            <div className="mb-6">
              {product.discount > 0 ? <div className="flex items-center">
                  <span className="text-3xl font-bold text-indigo-600">
                    ₵{(product.price * (1 - product.discount / 100)).toFixed(2)}
                  </span>
                  <span className="text-lg text-gray-500 line-through ml-3">
                    ₵{product.price.toFixed(2)}
                  </span>
                </div> : <span className="text-3xl font-bold text-indigo-600">
                  ₵{product.price.toFixed(2)}
                </span>}
            </div>
            <p className="text-gray-700 mb-6">{product.description}</p>
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Features:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => <li key={index} className="flex items-start">
                    <CheckIcon size={18} className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>)}
              </ul>
            </div>
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <div className="mr-6">
                  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button type="button" className="px-3 py-1 text-gray-600 hover:bg-gray-100" onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
                      -
                    </button>
                    <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(parseInt(e.target.value) || 1)} min="1" className="w-12 border-0 text-center focus:ring-0" />
                    <button type="button" className="px-3 py-1 text-gray-600 hover:bg-gray-100" onClick={() => setQuantity(quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <span className="block text-sm font-medium text-gray-700 mb-1">
                    Availability
                  </span>
                  <span className={`inline-flex items-center ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                    {product.inStock ? <>
                        <CheckIcon size={16} className="mr-1" /> In Stock
                      </> : 'Out of Stock'}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleAddToCart} disabled={!product.inStock} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-md flex items-center justify-center disabled:bg-gray-400">
                  <ShoppingBagIcon size={18} className="mr-2" />
                  Add to Cart
                </button>
                <button className="sm:w-12 h-12 border border-gray-300 rounded-md flex items-center justify-center hover:bg-gray-50">
                  <HeartIcon size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 space-y-4">
              <div className="flex items-center">
                <TruckIcon size={18} className="text-indigo-600 mr-3" />
                <span className="text-gray-700">
                  Free delivery within Obuasi
                </span>
              </div>
              <div className="flex items-center">
                <ShieldIcon size={18} className="text-indigo-600 mr-3" />
                <span className="text-gray-700">
                  Warranty available on electronics
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default ProductDetailPage;