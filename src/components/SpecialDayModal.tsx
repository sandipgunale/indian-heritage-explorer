import React from 'react';
import { X, Calendar, Info, Award, Sword, Heart, Flag } from 'lucide-react';
import { SpecialDay } from '../types';

interface SpecialDayModalProps {
  day: SpecialDay;
  isOpen: boolean;
  onClose: () => void;
}

const SpecialDayModal: React.FC<SpecialDayModalProps> = ({ day, isOpen, onClose }) => {
  if (!isOpen) return null;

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
      case 'independence': return 'from-green-400 to-green-600';
      case 'battle': return 'from-red-400 to-red-600';
      case 'cultural': return 'from-purple-400 to-purple-600';
      case 'birth': return 'from-blue-400 to-blue-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const Icon = getCategoryIcon(day.category);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`relative bg-gradient-to-r ${getCategoryColor(day.category)} text-white p-8`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full">
              <Icon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">{day.title}</h2>
              <div className="flex items-center text-lg opacity-90 mt-2">
                <Calendar className="w-5 h-5 mr-2" />
                {day.date}, {day.year}
              </div>
            </div>
          </div>
          
          <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="font-semibold capitalize">{day.category} Event</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Event Description</h3>
            <p className="text-gray-700 leading-relaxed text-lg">{day.description}</p>
          </div>

          {/* Significance */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-900">Historical Significance</h3>
            <div className="bg-gradient-to-r from-orange-50 to-green-50 p-6 rounded-lg border-l-4 border-orange-500">
              <p className="text-gray-700 leading-relaxed text-lg">{day.significance}</p>
            </div>
          </div>

          {/* Timeline Context */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-gray-900">Timeline Context</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{day.year}</div>
                <div className="text-sm text-gray-600">Year of Event</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600">{day.date}</div>
                <div className="text-sm text-gray-600">Date Commemorated</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600 capitalize">{day.category}</div>
                <div className="text-sm text-gray-600">Event Category</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialDayModal;