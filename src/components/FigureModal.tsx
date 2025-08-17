import React from 'react';
import { X, Star } from 'lucide-react';
import { HistoricalFigure } from '../types';

interface FigureModalProps {
  figure: HistoricalFigure;
  isOpen: boolean;
  onClose: () => void;
}

const FigureModal: React.FC<FigureModalProps> = ({ figure, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="relative h-64 md:h-80">
          <img 
            src={figure.image} 
            alt={figure.name}
            className="w-full h-full object-cover rounded-t-xl"
            onError={(e) => { e.currentTarget.src = 'https://placehold.co/1200x400/E2E8F0/4A5568?text=Image+Not+Found'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/30 backdrop-blur-sm rounded-full p-2 hover:bg-white/50 transition-colors text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">{figure.name}</h2>
            <p className="text-lg opacity-90">{figure.title}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Bio & Achievements */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">Biography</h3>
                <p className="text-gray-700 leading-relaxed text-lg">{figure.biography}</p>
              </div>
              
              {figure.achievements && figure.achievements.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Major Achievements</h3>
                  <div className="space-y-3">
                    {figure.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                        <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Timeline */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Life Timeline</h3>
              <div className="space-y-4">
                {figure.timeline && figure.timeline.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 border-l-4 border-orange-200 bg-orange-50 rounded-r-lg">
                    <div className="flex items-center justify-center w-12 h-12 bg-orange-500 text-white rounded-full flex-shrink-0 text-center">
                      <div className="text-lg font-bold leading-tight">{event.year}</div>
                    </div>
                    <div>
                      <p className="text-gray-700">{event.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FigureModal;
