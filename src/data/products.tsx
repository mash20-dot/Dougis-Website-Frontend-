import React from 'react';
export type Product = {
  id: number;
  name: string;
  price: number;
  discount: number;
  category: string;
  description: string;
  images: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
};
export const products: Product[] = [{
  id: 1,
  name: 'Premium Wireless Headphones',
  price: 799.99,
  discount: 15,
  category: 'Electronics',
  description: 'Experience crystal-clear sound with our premium wireless headphones. Features noise cancellation and 30-hour battery life.',
  images: ['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/3394665/pexels-photo-3394665.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.8,
  reviews: 245,
  inStock: true,
  features: ['Active Noise Cancellation', '30-hour battery life', 'Bluetooth 5.0', 'Built-in microphone', 'Foldable design']
}, {
  id: 2,
  name: 'Smart Fitness Watch',
  price: 599.99,
  discount: 0,
  category: 'Electronics',
  description: 'Track your fitness goals with our advanced smart watch. Monitors heart rate, steps, sleep quality and more.',
  images: ['https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.5,
  reviews: 187,
  inStock: true,
  features: ['Heart rate monitoring', 'Sleep tracking', 'Water resistant', '7-day battery life', 'Customizable watch faces']
}, {
  id: 3,
  name: 'Designer Leather Backpack',
  price: 349.99,
  discount: 10,
  category: 'Fashion',
  description: 'Stylish and functional leather backpack perfect for work or travel. Features multiple compartments and laptop sleeve.',
  images: ['https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/934673/pexels-photo-934673.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.7,
  reviews: 156,
  inStock: true,
  features: ['Genuine leather', 'Laptop compartment (fits up to 15")', 'Multiple pockets', 'Adjustable straps', 'Water-resistant']
}, {
  id: 4,
  name: 'Smart Home Speaker',
  price: 499.99,
  discount: 20,
  category: 'Electronics',
  description: 'Transform your home with our smart speaker. Control your smart devices, play music, and get information with voice commands.',
  images: ['https://images.pexels.com/photos/6039244/pexels-photo-6039244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/6039245/pexels-photo-6039245.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.6,
  reviews: 210,
  inStock: true,
  features: ['Voice control', 'Smart home integration', 'High-quality sound', 'Multi-room audio', 'Compact design']
}, {
  id: 5,
  name: 'Premium Coffee Maker',
  price: 799.99,
  discount: 0,
  category: 'Home & Living',
  description: 'Brew barista-quality coffee at home with our premium coffee maker. Features programmable settings and thermal carafe.',
  images: ['https://images.pexels.com/photos/6205791/pexels-photo-6205791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/6205788/pexels-photo-6205788.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.9,
  reviews: 178,
  inStock: true,
  features: ['Programmable brewing', 'Thermal carafe', 'Built-in grinder', 'Multiple brew strengths', 'Self-cleaning function']
}, {
  id: 6,
  name: 'Yoga Mat Premium',
  price: 199.99,
  discount: 0,
  category: 'Sports & Outdoors',
  description: 'High-quality, non-slip yoga mat perfect for all types of yoga and fitness routines. Eco-friendly and durable.',
  images: ['https://images.pexels.com/photos/6740056/pexels-photo-6740056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/6740174/pexels-photo-6740174.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.7,
  reviews: 132,
  inStock: true,
  features: ['Non-slip surface', 'Eco-friendly materials', '1/4 inch thickness', 'Lightweight and portable', 'Includes carrying strap']
}, {
  id: 7,
  name: 'Stainless Steel Water Bottle',
  price: 119.99,
  discount: 5,
  category: 'Sports & Outdoors',
  description: 'Keep your drinks cold for 24 hours or hot for 12 hours with our vacuum-insulated water bottle. Durable and leak-proof design.',
  images: ['https://images.pexels.com/photos/1188649/pexels-photo-1188649.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/4000083/pexels-photo-4000083.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.8,
  reviews: 215,
  inStock: true,
  features: ['Vacuum insulated', '24 hours cold / 12 hours hot', 'BPA-free', 'Leak-proof lid', 'Multiple color options']
}, {
  id: 8,
  name: 'Wireless Earbuds',
  price: 299.99,
  discount: 15,
  category: 'Electronics',
  description: 'True wireless earbuds with premium sound quality and long battery life. Includes charging case and multiple ear tip sizes.',
  images: ['https://images.pexels.com/photos/7156886/pexels-photo-7156886.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.6,
  reviews: 189,
  inStock: true,
  features: ['True wireless design', 'Touch controls', '8-hour battery life', '24 additional hours with charging case', 'Water resistant']
}, {
  id: 9,
  name: 'Modern Dining Table',
  price: 1299.99,
  discount: 10,
  category: 'Home & Living',
  description: 'Elegant dining table with solid wood construction. Perfect for family gatherings and entertaining guests.',
  images: ['https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/6198654/pexels-photo-6198654.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.9,
  reviews: 75,
  inStock: true,
  features: ['Solid wood construction', 'Seats 6 people comfortably', 'Modern design', 'Easy assembly', 'Scratch-resistant surface']
}, {
  id: 10,
  name: 'Designer Dress',
  price: 599.99,
  discount: 20,
  category: 'Fashion',
  description: 'Elegant designer dress perfect for special occasions. Features high-quality fabric and modern design.',
  images: ['https://images.pexels.com/photos/981619/pexels-photo-981619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.7,
  reviews: 120,
  inStock: true,
  features: ['Premium fabric', 'Modern cut', 'Available in multiple sizes', 'Elegant design', 'Perfect for formal events']
}, {
  id: 11,
  name: 'Air Conditioner',
  price: 2499.99,
  discount: 5,
  category: 'Home Appliances',
  description: 'Energy-efficient air conditioner with smart features. Cool your space quickly and control via smartphone.',
  images: ['https://images.pexels.com/photos/5824901/pexels-photo-5824901.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/5824897/pexels-photo-5824897.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.8,
  reviews: 95,
  inStock: true,
  features: ['Energy efficient', 'Smart control via app', 'Multiple cooling modes', 'Timer function', 'Low noise operation']
}, {
  id: 12,
  name: 'Refrigerator',
  price: 3299.99,
  discount: 10,
  category: 'Home Appliances',
  description: 'Spacious refrigerator with advanced cooling technology. Features adjustable shelves and energy-efficient operation.',
  images: ['https://images.pexels.com/photos/5825580/pexels-photo-5825580.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 'https://images.pexels.com/photos/5825578/pexels-photo-5825578.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'],
  rating: 4.9,
  reviews: 110,
  inStock: true,
  features: ['Large capacity', 'Energy efficient', 'Adjustable shelves', 'Humidity control', 'Frost-free operation']
}];
export const categories = [{
  id: 1,
  name: 'Electronics',
  description: 'Latest gadgets and electronic devices',
  image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 120
}, {
  id: 2,
  name: 'Fashion',
  description: 'Trendy clothing and accessories',
  image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 350
}, {
  id: 3,
  name: 'Home & Living',
  description: 'Furniture and home decor items',
  image: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 215
}, {
  id: 4,
  name: 'Sports & Outdoors',
  description: 'Equipment for sports and outdoor activities',
  image: 'https://images.pexels.com/photos/1080882/pexels-photo-1080882.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 180
}, {
  id: 5,
  name: 'Home Appliances',
  description: 'Essential appliances for modern homes',
  image: 'https://images.pexels.com/photos/6969831/pexels-photo-6969831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 95
}, {
  id: 6,
  name: 'Beauty & Personal Care',
  description: 'Products for personal grooming and care',
  image: 'https://images.pexels.com/photos/2659939/pexels-photo-2659939.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 210
}, {
  id: 7,
  name: 'Phones & Tablets',
  description: 'Latest smartphones and tablets',
  image: 'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 150
}, {
  id: 8,
  name: 'Kitchen Essentials',
  description: 'Tools and appliances for your kitchen',
  image: 'https://images.pexels.com/photos/6996085/pexels-photo-6996085.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  itemCount: 130
}];