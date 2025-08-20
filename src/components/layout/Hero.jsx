// src/components/layout/Hero.js
import React from 'react';
import Button from '../ui/Button';

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-pulse">
          Level Up Your Gaming
        </h1>
        <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
          Discover the latest games, exclusive deals, and epic adventures. Your next favorite game is waiting.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-900 hover:bg-gray-100">
            Shop Now
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
            Browse Categories
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
