import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CheckCircleIcon, AlertCircleIcon } from 'lucide-react';
const PaystackCheckout: React.FC<{
  email: string;
  name: string;
}> = ({
  email,
  name
}) => {
  const {
    totalPrice,
    clearCart
  } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const handlePayment = () => {
    setLoading(true);
    // Simulate Paystack integration
    setTimeout(() => {
      setLoading(false);
      setPaymentStatus('success');
      // In a real implementation, you would handle the Paystack callback here
      setTimeout(() => {
        clearCart();
        navigate('/');
      }, 2000);
    }, 2000);
  };
  if (paymentStatus === 'success') {
    return <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <CheckCircleIcon size={48} className="mx-auto mb-4 text-green-500" />
        <h3 className="text-xl font-semibold text-green-800 mb-2">
          Payment Successful!
        </h3>
        <p className="text-green-700 mb-4">
          Thank you for your purchase. Your order is being processed.
        </p>
        <p className="text-sm text-green-600">Redirecting to homepage...</p>
      </div>;
  }
  if (paymentStatus === 'error') {
    return <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <AlertCircleIcon size={48} className="mx-auto mb-4 text-red-500" />
        <h3 className="text-xl font-semibold text-red-800 mb-2">
          Payment Failed
        </h3>
        <p className="text-red-700 mb-4">
          There was an issue processing your payment. Please try again.
        </p>
        <button onClick={() => setPaymentStatus('idle')} className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md">
          Try Again
        </button>
      </div>;
  }
  return <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <h3 className="text-lg font-semibold mb-4">Payment Details</h3>
      <p className="mb-6 text-gray-600">
        Complete your purchase securely with Paystack
      </p>
      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Customer:</span>
          <span className="font-medium">{name}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Email:</span>
          <span className="font-medium">{email}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Amount:</span>
          <span className="font-semibold text-indigo-700">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="pt-4 border-t border-gray-200">
        <button onClick={handlePayment} disabled={loading} className={`w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-md flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
          {loading ? <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </> : 'Pay Now with Paystack'}
        </button>
      </div>
      <div className="mt-6 flex items-center justify-center space-x-4">
        <img src="https://assets.paystack.com/assets/img/logos/paystack-badge-cards.png" alt="Paystack payment methods" className="h-8" />
      </div>
    </div>;
};
export default PaystackCheckout;