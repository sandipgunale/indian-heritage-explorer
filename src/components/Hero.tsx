// /components/Hero.tsx
// I've adjusted the grid layout for the stats.
// It will now be a 2x2 grid on mobile and a 4x1 row on larger screens, ensuring it looks great everywhere.

import React from 'react';
import { Mountain, Users, Calendar, MapPin } from 'lucide-react';
import fortsData from '../data/forts.json';
import figuresData from '../data/historicalFigures.json';
import specialDaysData from '../data/specialDays.json';

const Hero: React.FC = () => {
  const stats = [
    { icon: Mountain, label: 'Historic Forts', value: `${fortsData.length}+` },
    { icon: Users, label: 'Legendary Figures', value: `${figuresData.length}+` },
    { icon: Calendar, label: 'Special Days', value: `${specialDaysData.length}+` },
    { icon: MapPin, label: 'Locations Covered', value: `${new Set(fortsData.map(f => f.location)).size}+` },
  ];

  return (
    <div className="relative bg-gradient-to-br from-orange-50 via-white to-green-50 py-16 sm:py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-green-400"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Discover India's
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-green-600">
              Rich Heritage
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Explore magnificent forts, legendary rulers, and historic moments that shaped 
            the incredible story of India.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6 sm:gap-8 mt-16">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-green-500 rounded-full text-white mb-4 group-hover:scale-110 transition-transform duration-200">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
                <div className="text-sm text-gray-600">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
