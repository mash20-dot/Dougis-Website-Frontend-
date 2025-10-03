import React, { useState } from 'react';
import { MailIcon, CheckCircleIcon, XIcon } from 'lucide-react';
const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    // Here you would typically send this to your backend
    console.log('Subscribing email:', email);
    setSubmitted(true);
    setError('');
  };
  return <section className="py-16 bg-gradient-to-r from-indigo-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Image Column */}
            <div className="md:w-1/2 relative">
              <img src="https://images.pexels.com/photos/7319070/pexels-photo-7319070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Newsletter subscription" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/60 to-purple-900/60 flex items-center justify-center md:hidden">
                <h2 className="text-white text-3xl font-bold px-4 text-center">
                  Stay Updated
                </h2>
              </div>
            </div>
            {/* Content Column */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              {!submitted ? <>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 mb-6">
                    <MailIcon size={24} />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Stay in the loop
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Subscribe to our newsletter for exclusive offers, new
                    arrivals, and insider-only discounts.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="email" className="sr-only">
                        Email address
                      </label>
                      <div className="relative">
                        <input id="email" name="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full px-4 py-3 border ${error ? 'border-red-300' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent`} placeholder="Enter your email" />
                      </div>
                      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                      Subscribe
                    </button>
                  </form>
                  <p className="text-xs text-gray-500 mt-4">
                    By subscribing, you agree to our Privacy Policy and consent
                    to receive updates from our company.
                  </p>
                </> : <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
                    <CheckCircleIcon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Thank you for subscribing!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    You've been added to our newsletter list and will be among
                    the first to hear about new arrivals, special collections
                    and seasonal offers.
                  </p>
                  <button onClick={() => {
                setSubmitted(false);
                setEmail('');
              }} className="inline-flex items-center text-indigo-600 hover:text-indigo-800">
                    <XIcon size={16} className="mr-1" />
                    Close
                  </button>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Newsletter;