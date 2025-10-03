import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon, HeartIcon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Product } from '../../data/products';
type ProductCardProps = {
  product: Product;
};
const ProductCard: React.FC<ProductCardProps> = ({
  product
}) => {
  const {
    addToCart
  } = useCart();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0]
    });
  };
  return <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="relative h-64 overflow-hidden">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          {product.discount > 0 && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {product.discount}% OFF
            </span>}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="bg-white rounded-full p-2 shadow-sm hover:bg-gray-100">
              <HeartIcon size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-gray-900 font-medium mb-1 truncate">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {product.discount > 0 ? <>
                  <span className="text-indigo-600 font-semibold">
                    ₵{(product.price * (1 - product.discount / 100)).toFixed(2)}
                  </span>
                  <span className="text-gray-500 text-sm line-through ml-2">
                    ₵{product.price.toFixed(2)}
                  </span>
                </> : <span className="text-indigo-600 font-semibold">
                  ₵{product.price.toFixed(2)}
                </span>}
            </div>
            <button onClick={handleAddToCart} className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 p-2 rounded-full transition-colors duration-300">
              <ShoppingBagIcon size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>;
};
export default ProductCard;