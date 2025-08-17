import React from 'react';
import { Heart, Target, Users, BookOpen, Award, Globe, UserCircle, Mail } from 'lucide-react';

// Define the props interface to accept the onPageChange function
interface AboutProps {
  onPageChange: (page: string) => void;
}

const About: React.FC<AboutProps> = ({ onPageChange }) => {
  const features = [
    {
      icon: BookOpen,
      title: 'Rich Historical Content',
      description: 'Carefully curated information about India\'s magnificent forts, legendary rulers, and pivotal historical moments.'
    },
    {
      icon: Globe,
      title: 'Interactive Maps',
      description: 'Explore fort locations with integrated Leaflet maps and discover the geographical spread of Indian heritage.'
    },
    {
      icon: Users,
      title: 'Legendary Figures',
      description: 'Learn about the great kings, warriors, and visionaries who shaped the course of Indian civilization.'
    },
    {
      icon: Award,
      title: 'Special Days',
      description: 'Commemorate important dates and events that define India\'s journey through history.'
    }
  ];

  // Function to handle smooth scrolling to a section
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-green-600">Indian Heritage Explorer</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover, explore, and celebrate the rich cultural and historical heritage of India through an immersive digital experience.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 md:p-12 mb-12 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="w-8 h-8 text-orange-500" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                Indian Heritage Explorer aims to make India's rich historical and cultural heritage accessible to everyone. 
                We believe that understanding our past helps us appreciate our present and shape our future.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Through interactive maps, detailed historical accounts, and immersive storytelling, we bring centuries 
                of Indian civilization to your fingertips, fostering a deeper connection with our incredible heritage.
              </p>
            </div>
            <div className="relative h-64 sm:h-80 w-full">
              <img 
                src="https://images.pexels.com/photos/1583329/pexels-photo-1583329.jpeg"
                alt="Indian heritage"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div id="features-section" className="mb-12 sm:mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-lg sm:text-xl text-gray-600">Comprehensive tools and resources for heritage exploration</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-xl shadow-lg p-6 sm:p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-green-500 rounded-full flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Creator Info Section */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About the Creator</h2>
            <p className="text-lg sm:text-xl text-gray-600">The passionate individual behind this project</p>
          </div>
          
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-100 to-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <UserCircle className="w-16 h-16 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Sandip Guanle</h3>
              <div className="text-orange-600 font-semibold mb-3">Project Creator & Developer</div>
              <p className="text-gray-700 leading-relaxed mb-4">I am deeply passionate about history and cultural heritage... This project reflects my motivation to make history more engaging and accessible by blending research with technology.</p>
              <div className="flex items-center justify-center text-gray-600">
                <Mail className="w-5 h-5 mr-2" />
                <a href="mailto:sandipgunale257@gmail.com" className="hover:underline break-all">sandipgunale257@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
   
        {/* Call to Action */}
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 text-center">
          <Heart className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Journey</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Help us preserve and share India's incredible heritage for future generations. 
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => onPageChange('home')}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-green-500 text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
            >
              Start Exploring
            </button>
            <button 
              onClick={() => handleScrollTo('features-section')}
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
