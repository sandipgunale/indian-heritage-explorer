// /components/FortCard.tsx
// I've converted the "Learn More" button into a proper link.
// It now opens the 'moreInfo' URL in a new tab and prevents the modal from opening at the same time.

import React from 'react';
import { MapPin, Calendar, Crown, Info } from 'lucide-react';
import { Fort } from '../types';

interface FortCardProps {
  fort: Fort;
  onClick: () => void;
}

const FortCard: React.FC<FortCardProps> = ({ fort, onClick }) => {
  // Safely handle image source if it's an array
  const imageSrc = Array.isArray(fort.image) ? fort.image[0] : fort.image;

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 group"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={fort.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/E2E8F0/4A5568?text=Image+Not+Found'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1">{fort.name}</h3>
          <div className="flex items-center text-sm opacity-90">
            <MapPin className="w-4 h-4 mr-1" />
            {fort.location}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-4 h-4 mr-2 text-orange-500" />
            <span className="font-medium">{fort.yearBuilt}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Crown className="w-4 h-4 mr-2 text-orange-500" />
            <span className="font-medium truncate">{fort.ruler}</span>
          </div>
        </div>
        
        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
          {fort.history.substring(0, 120)}...
        </p>
        
        <div className="flex items-center justify-between">
          <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
            {fort.region}
          </span>
          {/* This is now a clickable link that opens in a new tab */}
          {fort.moreInfo && (
            <a
              href={fort.moreInfo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()} // Prevents the modal from opening
              className="flex items-center text-orange-600 text-sm font-medium group-hover:text-orange-700 hover:underline"
            >
              <Info className="w-4 h-4 mr-1" />
              Learn More
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default FortCard;
