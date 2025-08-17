import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Forts from './pages/Forts';
import HistoricalFigures from './pages/HistoricalFigures';
import SpecialDays from './pages/SpecialDays';
import About from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'forts':
        return <Forts />;
      case 'figures':
        return <HistoricalFigures />;
      case 'special-days':
        return <SpecialDays />;
      case 'about':
        // FIX: Pass the setCurrentPage function to the About component
        return <About onPageChange={setCurrentPage} />;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
