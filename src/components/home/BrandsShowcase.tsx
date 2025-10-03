import React from 'react';
const brands = [{
  id: 1,
  name: 'TechGiant',
  logo: 'https://cdn.worldvectorlogo.com/logos/samsung-8.svg'
}, {
  id: 2,
  name: 'EcoStyle',
  logo: 'https://cdn.worldvectorlogo.com/logos/puma-logo.svg'
}, {
  id: 3,
  name: 'LuxuryBrand',
  logo: 'https://cdn.worldvectorlogo.com/logos/louis-vuitton-1-1.svg'
}, {
  id: 4,
  name: 'SportsPro',
  logo: 'https://cdn.worldvectorlogo.com/logos/nike-8.svg'
}, {
  id: 5,
  name: 'Vide Games Inc.',
  logo: 'https://cdn.worldvectorlogo.com/logos/playstation-logo-and-wordmark.svg'
}];
const BrandsShowcase = () => {
  return <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-lg font-medium text-indigo-600">
            Trusted by top brands worldwide
          </h2>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {brands.map(brand => <div key={brand.id} className="grayscale hover:grayscale-0 transition-all duration-300">
              <img src={brand.logo} alt={brand.name} className="h-8" />
            </div>)}
        </div>
      </div>
    </section>;
};
export default BrandsShowcase;