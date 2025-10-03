import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { TrashIcon, ShoppingBagIcon, ArrowRightIcon } from 'lucide-react';
const CartPage = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice
  } = useCart();
  if (items.length === 0) {
    return <div className="bg-gray-50 min-h-screen w-full">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-lg shadow-sm p-8 max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
              <ShoppingBagIcon size={24} className="text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Link to="/products" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md inline-flex items-center">
              Start Shopping <ArrowRightIcon size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>;
  }
  return <div className="bg-gray-50 min-h-screen w-full">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-5 gap-4 p-4 bg-gray-50 border-b border-gray-200">
                <div className="col-span-2">
                  <span className="font-medium text-gray-700">Product</span>
                </div>
                <div className="text-center">
                  <span className="font-medium text-gray-700">Price</span>
                </div>
                <div className="text-center">
                  <span className="font-medium text-gray-700">Quantity</span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-700">Subtotal</span>
                </div>
              </div>
              {items.map(item => <div key={item.id} className="p-4 border-b border-gray-200 last:border-b-0">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {/* Product */}
                    <div className="col-span-2 flex items-center">
                      <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden mr-4">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {item.name}
                        </h3>
                        <button onClick={() => removeFromCart(item.id)} className="mt-1 text-sm text-red-600 hover:text-red-800 flex items-center">
                          <TrashIcon size={14} className="mr-1" /> Remove
                        </button>
                      </div>
                    </div>
                    {/* Price */}
                    <div className="flex items-center justify-center md:block">
                      <div className="md:hidden font-medium text-gray-700 mr-2">
                        Price:
                      </div>
                      <div className="text-gray-900">
                        ${item.price.toFixed(2)}
                      </div>
                    </div>
                    {/* Quantity */}
                    <div className="flex items-center md:justify-center">
                      <div className="md:hidden font-medium text-gray-700 mr-2">
                        Quantity:
                      </div>
                      <div className="flex items-center border border-gray-300 rounded-md">
                        <button type="button" className="px-3 py-1 text-gray-600 hover:bg-gray-100" onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}>
                          -
                        </button>
                        <input type="number" value={item.quantity} onChange={e => updateQuantity(item.id, parseInt(e.target.value) || 1)} min="1" className="w-12 border-0 text-center focus:ring-0" />
                        <button type="button" className="px-3 py-1 text-gray-600 hover:bg-gray-100" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    {/* Subtotal */}
                    <div className="flex items-center justify-end">
                      <div className="md:hidden font-medium text-gray-700 mr-2">
                        Subtotal:
                      </div>
                      <div className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>
            <div className="mt-6 flex justify-between">
              <Link to="/products" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
                ← Continue Shopping
              </Link>
            </div>
          </div>
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Order Summary
              </h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">
                    ${(totalPrice * 0.1).toFixed(2)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between font-bold">
                    <span>Total</span>
                    <span>${(totalPrice + totalPrice * 0.1).toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <Link to="/checkout" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-md flex items-center justify-center">
                Proceed to Checkout
              </Link>
              <div className="mt-6 text-center text-sm text-gray-600">
                <p>We accept secure payments via Paystack</p>
                <div className="flex justify-center mt-3">
                  <img src="https://assets.paystack.com/assets/img/logos/paystack-badge-cards.png" alt="Payment methods" className="h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default CartPage;