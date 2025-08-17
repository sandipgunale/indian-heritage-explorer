import React, { useState, useMemo } from 'react';
import HistoricalFigureCard from '../components/HistoricalFigureCard';
import FigureModal from '../components/FigureModal';
import SearchFilter from '../components/SearchFilter';
import { HistoricalFigure } from '../types';
import figuresData from '../data/historicalFigures.json';

// Helper function to extract a general role from a specific title
const getRoleFromTitle = (title: string): string | null => {
  if (!title) return null;
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes('emperor') || lowerTitle.includes('sultan') || lowerTitle.includes('maharaja') || lowerTitle.includes('ruler') || lowerTitle.includes('king') || lowerTitle.includes('peshwa')) return 'Ruler';
  if (lowerTitle.includes('queen') || lowerTitle.includes('rani')) return 'Queen';
  if (lowerTitle.includes('general') || lowerTitle.includes('commander') || lowerTitle.includes('warrior')) return 'Military Leader';
  if (lowerTitle.includes('prime minister') || lowerTitle.includes('president')) return 'Statesman';
  if (lowerTitle.includes('founder')) return 'Founder';
  if (lowerTitle.includes('saint') || lowerTitle.includes('guru') || lowerTitle.includes('swami') || lowerTitle.includes('mystic')) return 'Spiritual Leader';
  if (lowerTitle.includes('reformer')) return 'Reformer';
  if (lowerTitle.includes('poet') || lowerTitle.includes('writer')) return 'Artist / Poet';
  if (lowerTitle.includes('scientist') || lowerTitle.includes('physicist') || lowerTitle.includes('mathematician')) return 'Scientist';
  return null;
};

const HistoricalFigures: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedFigure, setSelectedFigure] = useState<HistoricalFigure | null>(null);
  
  const figures: HistoricalFigure[] = figuresData as HistoricalFigure[];

  // Dynamically generate filter options for categories, periods, and now roles from titles
  const uniqueCategories = [...new Set(figures.map(figure => figure.category).filter(Boolean))].sort();
  // FIX: Used a type predicate to correctly inform TypeScript that nulls are filtered out.
  const uniqueRoles = [...new Set(figures.map(figure => getRoleFromTitle(figure.title)).filter((role): role is string => !!role))].sort();

  const filterOptions = [
    { value: 'all', label: 'All Items' },
    // Note: Dividers were removed to match the expected prop type of SearchFilter
    { value: 'ancient', label: 'Ancient (Before 1000 CE)' },
    { value: 'medieval', label: 'Medieval (1000 - 1700 CE)' },
    { value: 'modern', label: 'Modern (After 1700 CE)' },
    ...uniqueRoles.map(role => ({
      value: `role_${role.toLowerCase().replace(/ \/ /g, '-')}`,
      label: `Role: ${role}`
    })),
    ...uniqueCategories.map(category => ({
      value: `cat_${category.toLowerCase()}`,
      label: `Category: ${category.charAt(0).toUpperCase() + category.slice(1)}`
    }))
  ];

  const filteredFigures = useMemo(() => {
    return figures.filter(figure => {
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = (figure.name && figure.name.toLowerCase().includes(lowerCaseSearch)) ||
                           (figure.title && figure.title.toLowerCase().includes(lowerCaseSearch)) ||
                           (figure.biography && figure.biography.toLowerCase().includes(lowerCaseSearch));
      
      const matchesFilter = () => {
        if (filterBy === 'all') return true;
        
        // Period filtering
        if (filterBy === 'ancient') return figure.birthYear < 1000;
        if (filterBy === 'medieval') return figure.birthYear >= 1000 && figure.birthYear < 1700;
        if (filterBy === 'modern') return figure.birthYear >= 1700;
        
        // Role (from Title) filtering
        if (filterBy.startsWith('role_')) {
          const roleFilter = filterBy.substring(5);
          const figureRole = getRoleFromTitle(figure.title);
          return figureRole && figureRole.toLowerCase().replace(/ \/ /g, '-') === roleFilter;
        }

        // Category filtering
        if (filterBy.startsWith('cat_')) {
          const categoryFilter = filterBy.substring(4);
          return figure.category && figure.category.toLowerCase() === categoryFilter;
        }

        return true;
      };
      
      return matchesSearch && matchesFilter();
    });
  }, [figures, searchTerm, filterBy]);

  return (
    <div className="bg-gray-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Legendary Figures of India</h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the stories of the kings, queens, warriors, and visionaries who shaped a nation.
          </p>
        </div>

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          filterOptions={filterOptions}
          placeholder="Search figures by name, title, or biography..."
        />

        <div className="mb-6 text-gray-600">
          Showing {filteredFigures.length} of {figures.length} historical figures
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {filteredFigures.map(figure => (
            <HistoricalFigureCard 
              key={figure.id} 
              figure={figure} 
              onClick={() => setSelectedFigure(figure)}
            />
          ))}
        </div>

        {filteredFigures.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">👑</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No historical figures found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {selectedFigure && (
          <FigureModal 
            figure={selectedFigure}
            isOpen={!!selectedFigure}
            onClose={() => setSelectedFigure(null)}
          />
        )}
      </div>
    </div>
  );
};

export default HistoricalFigures;
