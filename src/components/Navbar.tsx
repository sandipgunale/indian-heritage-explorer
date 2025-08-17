import React, { useState } from "react";
import { Home, Mountain, Users, Calendar, Info, Menu, X } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "forts", label: "Forts", icon: Mountain },
    { id: "figures", label: "Historical Figures", icon: Users },
    { id: "special-days", label: "Special Days", icon: Calendar },
    { id: "about", label: "About", icon: Info },
  ];

  const handlePageChange = (page: string) => {
    onPageChange(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => handlePageChange("home")}
            className="flex items-center space-x-2 flex-shrink-0"
          >
            <Mountain className="w-7 h-7 sm:w-8 sm:h-8 text-orange-600" />
            <span className="text-lg sm:text-xl font-bold text-gray-800">
              Indian Heritage
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-2 lg:space-x-4">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handlePageChange(id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm lg:text-base font-medium transition-colors duration-200 ${
                  currentPage === id
                    ? "bg-orange-100 text-orange-700"
                    : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-orange-600 hover:bg-orange-50"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md animate-slide-down">
          <div className="px-2 pt-3 pb-4 space-y-1 sm:px-3">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handlePageChange(id)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-md text-base font-medium transition-colors duration-200 ${
                  currentPage === id
                    ? "bg-orange-100 text-orange-700"
                    : "text-gray-700 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
