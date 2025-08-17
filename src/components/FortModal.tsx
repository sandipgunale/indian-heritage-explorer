import React from 'react';
import { X, MapPin, Calendar, Crown, Star, Map } from 'lucide-react';
import { Fort } from '../types';

interface FortModalProps {
  fort: Fort;
  isOpen: boolean;
  onClose: () => void;
}

const FortModal: React.FC<FortModalProps> = ({ fort, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="relative h-56 sm:h-64 md:h-80">
          <img 
            src={fort.image} 
            alt={fort.name}
            className="w-full h-full object-cover rounded-t-xl"
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/1000x400/E2E8F0/4A5568?text=Image+Not+Found'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/30 backdrop-blur-sm rounded-full p-2 hover:bg-white/50 transition-colors text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">{fort.name}</h2>
            <div className="flex items-center text-sm sm:text-base opacity-90">
                <MapPin className="w-4 h-4 mr-2" />
                {fort.location}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {/* Key Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
              <Calendar className="w-6 h-6 text-orange-500 flex-shrink-0" />
              <div>
                <div className="text-sm text-gray-600">Year Built</div>
                <div className="font-semibold">{fort.yearBuilt}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <Crown className="w-6 h-6 text-green-500 flex-shrink-0" />
              <div>
                <div className="text-sm text-gray-600">Primary Ruler</div>
                <div className="font-semibold">{fort.ruler}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg sm:col-span-2 lg:col-span-1">
              <Map className="w-6 h-6 text-blue-500 flex-shrink-0" />
              <div>
                <div className="text-sm text-gray-600">Region</div>
                <div className="font-semibold">{fort.region}</div>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">History</h3>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">{fort.history}</p>
          </div>

          {/* Significance */}
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">Significance</h3>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">{fort.significance}</p>
          </div>

          {/* Interesting Facts */}
          {fort.facts && fort.facts.length > 0 && (
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">Interesting Facts</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fort.facts.map((fact, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FortModal;
