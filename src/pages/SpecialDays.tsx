// /pages/SpecialDays.tsx
// Changed the modal rendering to be safer.
// It now only renders when 'selectedDay' is not null, avoiding potential errors.

import React, { useState, useMemo } from 'react';
import SpecialDayCard from '../components/SpecialDayCard';
import SpecialDayModal from '../components/SpecialDayModal';
import SearchFilter from '../components/SearchFilter';
import { SpecialDay } from '../types';
import specialDaysData from '../data/specialDays.json';

const SpecialDays: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedDay, setSelectedDay] = useState<SpecialDay | null>(null);
  
  const specialDays: SpecialDay[] = specialDaysData;

  const filteredDays = useMemo(() => {
    return specialDays.filter(day => {
      const matchesSearch = day.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           day.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           day.date.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = filterBy === 'all' || day.category === filterBy;
      
      return matchesSearch && matchesFilter;
    });
  }, [specialDays, searchTerm, filterBy]);

  const filterOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'independence', label: 'Independence' },
    { value: 'battle', label: 'Battles' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'birth', label: 'Birth Anniversaries' },
    { value: 'festival', label: 'Festivals' },
    { value: 'event', label: 'Events' },
    { value: 'other', label: 'Other' },
  ];

  const sortedDays = useMemo(() => {
    return [...filteredDays].sort((a, b) => {
      if (a.year && b.year) return a.year - b.year;
      return 0; // Basic sort, can be improved
    });
  }, [filteredDays]);

  return (
    <div className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Historic Days of India</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Commemorate the dates and events that have defined the Indian subcontinent's history.
          </p>
        </div>

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          filterOptions={filterOptions}
          placeholder="Search by title, description, or date..."
        />

        <div className="mb-6 text-gray-600">
          Showing {sortedDays.length} of {specialDays.length} special days
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {sortedDays.map(day => (
            <SpecialDayCard 
              key={day.id} 
              day={day} 
              onClick={() => setSelectedDay(day)}
            />
          ))}
        </div>

        {sortedDays.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl text-gray-300 mb-4">🗓️</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No days found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {selectedDay && (
          <SpecialDayModal 
            day={selectedDay}
            isOpen={!!selectedDay}
            onClose={() => setSelectedDay(null)}
          />
        )}
      </div>
    </div>
  );
};

export default SpecialDays;
