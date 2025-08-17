// /components/HistoricalFigureCard.tsx
// I've updated the "Learn More" button to be a functional link.
// It now opens the 'moreInfo' URL from your JSON data in a new tab.
// I've also added event propagation stoppage to prevent the modal from opening when the link is clicked.

import React from 'react';
import { Crown, Calendar, Quote, Info } from 'lucide-react';
import { HistoricalFigure } from '../types';

interface HistoricalFigureCardProps {
  figure: HistoricalFigure;
  onClick: () => void;
}

const HistoricalFigureCard: React.FC<HistoricalFigureCardProps> = ({ figure, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 group"
      onClick={onClick}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={figure.image} 
          alt={figure.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/E2E8F0/4A5568?text=Image+Not+Found'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1">{figure.name}</h3>
          <div className="flex items-center text-sm opacity-90">
            <Crown className="w-4 h-4 mr-1" />
            {figure.title}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-orange-500" />
            <span className="font-medium">
              {figure.birthYear} - {figure.deathYear || 'Present'}
            </span>
          </div>
        </div>
        
        {/* Safely render the quote only if it exists */}
        {figure.quote && (
          <div className="mb-4">
            <div className="flex items-start space-x-2">
              <Quote className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
              <p className="text-gray-700 text-sm italic leading-relaxed line-clamp-3">
                "{figure.quote}"
              </p>
            </div>
          </div>
        )}
        
        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
          {figure.biography}
        </p>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
          {/* Safely display the number of achievements using optional chaining */}
          <span className="text-xs text-gray-500">
            {figure.achievements?.length ?? 0} Major Achievements
          </span>
          <a
            href={figure.moreInfo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center text-orange-600 font-semibold text-sm group-hover:underline"
          >
            Learn More <Info className="w-4 h-4 ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HistoricalFigureCard;
