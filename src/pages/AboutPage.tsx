import React, { lazy } from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, PhoneIcon, ClockIcon, CheckCircleIcon } from 'lucide-react';
const AboutPage = () => {
  return <div className="bg-gray-50 w-full">
      {/* Hero Section */}
      <div className="bg-indigo-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About DOUGIS COLLECTIONS AND MALL
            </h1>
            <p className="text-xl text-indigo-100">
              Your trusted destination for quality products in Obuasi since 2015
            </p>
          </div>
        </div>
      </div>
      {/* Company Info */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 mb-6">
              DOUGIS COLLECTIONS AND MALL started as a small boutique in Obuasi
              and has grown to become one of the leading retail destinations in
              the area. We pride ourselves on offering a wide range of products,
              from fashionable clothing to home appliances and electronics.
            </p>
            <p className="text-gray-600 mb-6">
              Our mission is to provide our customers with quality products at
              competitive prices, backed by exceptional customer service. We
              carefully select our inventory to ensure that we offer only the
              best to our valued customers.
            </p>
            <p className="text-gray-600">
              Whether you're looking for the latest fashion trends, home
              essentials, or electronic gadgets, DOUGIS COLLECTIONS AND MALL is
              your one-stop shop for all your needs.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="https://images.pexels.com/photos/3965557/pexels-photo-3965557.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Store interior" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
      {/* Values */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircleIcon size={32} className="text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-600">
                We are committed to offering only the highest quality products
                to our customers, ensuring durability and satisfaction.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-indigo-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Affordability
              </h3>
              <p className="text-gray-600">
                We believe in fair pricing and strive to make quality products
                accessible to everyone in our community.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-indigo-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Customer Service
              </h3>
              <p className="text-gray-600">
                We are dedicated to providing exceptional customer service and
                ensuring a positive shopping experience.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Store Information */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Visit Our Store
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPinIcon size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Location
                    </h3>
                    <p className="text-gray-600">
                      Obuasi zongo high Street, Ashanti Region, Ghana
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <PhoneIcon size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Contact
                    </h3>
                    <p className="text-gray-600">0242522057 / 0558697881</p>
                    <p className="text-gray-600">info@dougiscollections.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ClockIcon size={24} className="text-indigo-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Business Hours
                    </h3>
                    <p className="text-gray-600">
                      Monday - Saturday: 8:00 AM - 8:00 PM
                    </p>
                    <p className="text-gray-600">Sunday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link to="/contact" className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="h-64 lg:h-auto">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31673.31462803302!2d-1.6967567!3d6.2074948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb932e9fb5f8c5%3A0xd41845479e7ae332!2sObuasi%2C%20Ghana!5e0!3m2!1sen!2sus!4v1695123456789!5m2!1sen!2sus" width="100%" height="100%" style={{
              border: 0
            }} allowFullScreen loading="lazy" title="Store Location"></iframe>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div className="bg-indigo-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Shopping?</h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Visit our store today or browse our online catalog to discover our
            wide range of products.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/products" className="bg-white text-indigo-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-medium transition-colors">
              Shop Now
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-900 px-8 py-3 rounded-lg font-medium transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>;
};
export default AboutPage;