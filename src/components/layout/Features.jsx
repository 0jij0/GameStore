import React from 'react';
import { Shield, Truck, GamepadIcon } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Secure Payments",
      description: "Your transactions are protected with bank-level security"
    },
    {
      icon: <Truck className="h-8 w-8 text-blue-600" />,
      title: "Instant Delivery",
      description: "Get your digital games immediately after purchase"
    },
    {
      icon: <GamepadIcon className="h-8 w-8 text-blue-600" />,
      title: "Latest Releases",
      description: "Stay up-to-date with the newest game releases"
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GameHub?</h2>
          <p className="text-lg text-gray-600">Experience gaming like never before</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;