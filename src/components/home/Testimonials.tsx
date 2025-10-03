import React from 'react';
import { StarIcon } from 'lucide-react';
const testimonials = [{
  id: 1,
  name: 'Sarah Johnson',
  avatar: 'https://randomuser.me/api/portraits/women/12.jpg',
  rating: 5,
  text: 'I love shopping here! The products are high quality and the Paystack checkout process is so smooth. Will definitely be a repeat customer.'
}, {
  id: 2,
  name: 'Michael Chen',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  rating: 5,
  text: 'Fast shipping and excellent customer service. I had an issue with my order and they resolved it immediately. Highly recommend!'
}, {
  id: 3,
  name: 'Olivia Smith',
  avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  rating: 4,
  text: 'Great selection of products and very reasonable prices. The website is easy to navigate and checkout was quick and secure.'
}];
const Testimonials = () => {
  return <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => <div key={testimonial.id} className="bg-gray-50 rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} size={16} className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-700">{testimonial.text}</p>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Testimonials;