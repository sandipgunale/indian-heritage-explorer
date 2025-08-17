import React, { useState, useMemo } from 'react';
import FortCard from '../components/FortCard';
import FortModal from '../components/FortModal';
import SearchFilter from '../components/SearchFilter';
import MapComponent from '../components/MapComponent';
import { Fort } from '../types';
import fortsData from '../data/forts.json';
import { Map, List } from 'lucide-react';

// Helper function to determine the fort's type from its notable feature
const getFortType = (feature: string | undefined): string | null => {
  if (!feature) return null;
  const lowerFeature = feature.toLowerCase();
  if (lowerFeature.includes('hill')) return 'Hill Fort';
  if (lowerFeature.includes('sea')) return 'Sea Fort';
  if (lowerFeature.includes('island')) return 'Island Fort';
  if (lowerFeature.includes('river')) return 'River Fort';
  if (lowerFeature.includes('city')) return 'City Fort';
  if (lowerFeature.includes('palace')) return 'Palace Fort';
  if (lowerFeature.includes('rock')) return 'Rock Fort';
  return null;
};


const Forts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedFort, setSelectedFort] = useState<Fort | null>(null);
  const [showMap, setShowMap] = useState(false);
  
  const forts: Fort[] = fortsData as Fort[];

  // Dynamically generate filter options from the data
  const uniqueStates = [...new Set(forts.map(fort => fort.state).filter(Boolean))].sort();
  const uniqueTypes = [...new Set(forts.map(fort => getFortType(fort.notableFeature)).filter((type): type is string => !!type))].sort();

  const filterOptions = [
    { value: 'all', label: 'All Items' },
    { value: 'divider_state', label: '--- BY STATE ---', disabled: true },
    ...uniqueStates.map(state => ({
      value: `state_${state.toLowerCase()}`,
      label: state
    })),
    { value: 'divider_type', label: '--- BY TYPE ---', disabled: true },
    ...uniqueTypes.map(type => ({
      value: `type_${type.toLowerCase().replace(/ /g, '-')}`,
      label: type
    }))
  ];

  const filteredForts = useMemo(() => {
    return forts.filter(fort => {
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = (fort.name && fort.name.toLowerCase().includes(lowerCaseSearch)) ||
                           (fort.location && fort.location.toLowerCase().includes(lowerCaseSearch)) ||
                           (fort.ruler && fort.ruler.toLowerCase().includes(lowerCaseSearch));
      
      const matchesFilter = () => {
        if (filterBy === 'all') return true;

        if (filterBy.startsWith('state_')) {
          const stateFilter = filterBy.substring(6);
          return fort.state && fort.state.toLowerCase() === stateFilter;
        }

        if (filterBy.startsWith('type_')) {
          const typeFilter = filterBy.substring(5);
          const fortType = getFortType(fort.notableFeature);
          return fortType && fortType.toLowerCase().replace(/ /g, '-') === typeFilter;
        }
        
        return true;
      };
      
      return matchesSearch && matchesFilter();
    });
  }, [forts, searchTerm, filterBy]);


  return (
    <div className="bg-gray-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explore the Forts of India</h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Journey through architectural marvels that witnessed the rise and fall of empires.
          </p>
        </div>

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          filterOptions={filterOptions}
          placeholder="Search forts by name, location, or ruler..."
        />
        
        <div className="flex justify-end mb-6">
            <button 
                onClick={() => setShowMap(!showMap)}
                className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
                {showMap ? <List className="w-5 h-5 mr-2" /> : <Map className="w-5 h-5 mr-2" />}
                {showMap ? 'Show List' : 'Show Map'}
            </button>
        </div>

        {showMap ? (
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-8">
            <MapComponent 
              forts={filteredForts} 
              onFortSelect={setSelectedFort}
            />
          </div>
        ) : (
          <>
            <div className="mb-6 text-gray-600">
              Showing {filteredForts.length} of {forts.length} forts
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
              {filteredForts.map(fort => (
                <FortCard 
                  key={fort.id}
                  fort={fort} 
                  onClick={() => setSelectedFort(fort)}
                />
              ))}
            </div>

            {filteredForts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl text-gray-300 mb-4">🏰</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No forts found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </>
        )}

        {selectedFort && (
          <FortModal 
            fort={selectedFort}
            isOpen={!!selectedFort}
            onClose={() => setSelectedFort(null)}
          />
        )}
      </div>
    </div>
  );
};

export default Forts;
