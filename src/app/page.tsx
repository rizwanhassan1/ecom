// src/app/page.tsx
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10 bg-green-100">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">Welcome to Our E-Commerce Store!</h1>
      <p className="text-xl text-gray-700 mb-8">Discover amazing products from the comfort of your home.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Electronics</h2>
          <p className="text-gray-600">Explore the latest gadgets and technology.</p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">Shop Now</button>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Apparel</h2>
          <p className="text-gray-600">Find your perfect style with our fashion collection.</p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">Shop Now</button>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Home Goods</h2>
          <p className="text-gray-600">Decorate your space with quality home essentials.</p>
          <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">Shop Now</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;