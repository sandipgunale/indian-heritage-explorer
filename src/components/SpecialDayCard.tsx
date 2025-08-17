// /components/SpecialDayCard.tsx
// I've updated this component to include a "Learn More" link.
// It will only appear if the 'moreInfo' field is present in the data for a specific day.

import React from 'react';
import { Calendar, Info, Award, Sword, Heart, Flag } from 'lucide-react';
import { SpecialDay } from '../types';

interface SpecialDayCardProps {
  day: SpecialDay;
  onClick: () => void;
}

const SpecialDayCard: React.FC<SpecialDayCardProps> = ({ day, onClick }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'independence': return Flag;
      case 'battle': return Sword;
      case 'cultural': return Heart;
      case 'birth': return Award;
      default: return Info;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'independence': return 'bg-green-100 text-green-700 border-green-200';
      case 'battle': return 'bg-red-100 text-red-700 border-red-200';
      case 'cultural': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'birth': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const Icon = getCategoryIcon(day.category);

  return (
    <div 
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group border-l-4 border-orange-500"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full">
            <Calendar className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
              {day.title}
            </h3>
            <p className="text-sm text-gray-600">{day.date}, {day.year}</p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-1 px-3 py-1 rounded-full border ${getCategoryColor(day.category)}`}>
          <Icon className="w-4 h-4" />
          <span className="text-xs font-medium capitalize">{day.category}</span>
        </div>
      </div>

      <p className="text-gray-700 leading-relaxed mb-4 line-clamp-3">
        {day.description}
      </p>

      <div className="flex items-center justify-end">
        {day.moreInfo && (
          <a
            href={day.moreInfo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()} 
            className="flex items-center text-orange-600 text-sm font-medium group-hover:text-orange-700 hover:underline"
          >
            <Info className="w-4 h-4 mr-1" />
            Learn More
          </a>
        )}
      </div>
    </div>
  );
};

export default SpecialDayCard;
