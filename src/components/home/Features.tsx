import React from 'react';
import { TruckIcon, ShieldCheckIcon, RefreshCwIcon, HeadphonesIcon } from 'lucide-react';
const features = [{
  id: 1,
  title: 'Free Shipping',
  description: 'Free shipping on all orders over $50. We ship internationally.',
  icon: TruckIcon,
  color: 'bg-blue-100 text-blue-600'
}, {
  id: 2,
  title: 'Secure Payments',
  description: 'All payments are processed securely through Paystack.',
  icon: ShieldCheckIcon,
  color: 'bg-green-100 text-green-600'
}, {
  id: 3,
  title: 'Easy Returns',
  description: "30-day money back guarantee if you're not satisfied.",
  icon: RefreshCwIcon,
  color: 'bg-amber-100 text-amber-600'
}, {
  id: 4,
  title: '24/7 Support',
  description: 'Our customer service team is available around the clock.',
  icon: HeadphonesIcon,
  color: 'bg-purple-100 text-purple-600'
}];
const Features = () => {
  return <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Shop With Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We're committed to providing the best shopping experience with these
            amazing benefits.
          </p>
        </div>
        <div className="gap-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.map(feature => <div key={feature.id} className="border border-gray-100 bg-white hover:border-gray-200 hover:shadow-md p-6 rounded-xl shadow-sm transition-all duration-300">
              <div className={`w-12 h-12 ${feature.color} rounded-full flex items-center justify-center mb-4`}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Features;