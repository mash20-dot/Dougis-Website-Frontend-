import React from 'react';
import Hero from '../components/home/Hero';
import BrandsShowcase from '../components/home/BrandsShowcase';
import Features from '../components/home/Features';
import FeaturedProducts from '../components/home/FeaturedProducts';
import FeaturedCollection from '../components/home/FeaturedCollection';
import PromoBanner from '../components/home/PromoBanner';
import Categories from '../components/home/Categories';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
const HomePage = () => {
  return <div className="bg-gray-50 w-full">
      <Hero />
      <BrandsShowcase />
      <Features />
      <FeaturedProducts />
      <PromoBanner />
      <FeaturedCollection />
      <Categories />
      <Testimonials />
      <Newsletter />
    </div>;
};
export default HomePage;