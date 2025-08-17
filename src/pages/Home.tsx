import React from 'react';
import { Mountain, Users, Calendar, ArrowRight, MapPin } from 'lucide-react';
import Hero from '../components/Hero';
import fortsData from '../data/forts.json';
import figuresData from '../data/historicalFigures.json';
import specialDaysData from '../data/specialDays.json';

// Define the props interface for the Home component to accept the navigation function
interface HomeProps {
  onPageChange: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPageChange }) => {
  const featuredFort = fortsData[0];
  const recentDays = specialDaysData.slice(0, 3);

  // Safely get the image source, handling cases where it might be an array
  const featuredFortImage = Array.isArray(featuredFort.image) ? featuredFort.image[0] : featuredFort.image;

  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      
      {/* Featured Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured This Month
            </h2>
            <p className="text-xl text-gray-600">
              Discover the magnificence of {featuredFort.name}
            </p>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-green-50 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="h-64 lg:h-full">
                <img 
                  src={featuredFortImage} 
                  alt={featuredFort.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/800x600/E2E8F0/4A5568?text=Image+Not+Found'; }}
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-2 text-orange-600 font-semibold mb-4">
                  <Mountain className="w-5 h-5" />
                  <span>Featured Fort</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  {featuredFort.name}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {featuredFort.history.substring(0, 200)}...
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {featuredFort.location}
                  </div>
                  <div>{featuredFort.yearBuilt}</div>
                </div>
                <button 
                  onClick={() => onPageChange('forts')}
                  className="inline-flex items-center self-start text-orange-600 font-semibold hover:text-orange-700 transition-colors cursor-pointer"
                >
                  Explore All Forts
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Collections
            </h2>
            <p className="text-xl text-gray-600">
              Dive deep into India's rich heritage through our curated sections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Forts */}
            <div className="group cursor-pointer" onClick={() => onPageChange('forts')}>
              <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full text-white mb-6 group-hover:scale-110 transition-transform">
                  <Mountain className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Historic Forts</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Explore magnificent fortresses that witnessed the rise and fall of empires
                </p>
                <div className="text-orange-600 font-semibold group-hover:text-orange-700">
                  {fortsData.length} Forts Available
                </div>
              </div>
            </div>

            {/* Historical Figures */}
            <div className="group cursor-pointer" onClick={() => onPageChange('figures')}>
              <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full text-white mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Legendary Figures</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Learn about the great rulers, warriors, and leaders who shaped India
                </p>
                <div className="text-green-600 font-semibold group-hover:text-green-700">
                  {figuresData.length} Figures Profiled
                </div>
              </div>
            </div>

            {/* Special Days */}
            <div className="group cursor-pointer" onClick={() => onPageChange('special-days')}>
              <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full text-white mb-6 group-hover:scale-110 transition-transform">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Historical Days</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Commemorate the significant dates that defined our nation's journey
                </p>
                <div className="text-blue-600 font-semibold group-hover:text-blue-700">
                  {specialDaysData.length} Special Days
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Historical Days */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Important Historical Days
            </h2>
            <p className="text-xl text-gray-600">
              Remember the moments that shaped our nation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentDays.map(day => (
              <div key={day.id} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                <div className="text-orange-600 font-semibold text-sm mb-2">{day.date}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{day.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {day.description.substring(0, 150)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
