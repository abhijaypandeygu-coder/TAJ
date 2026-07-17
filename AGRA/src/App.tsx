import { useState } from 'react';
import { Play, Star, Clock, Calendar } from 'lucide-react';
import About from './About';
import Visit from './Visit';
import MenuSection from './MenuSection';
import MonumentsPage from './MonumentsPage';
import CuisinePage from './CuisinePage';
import TourismPage from './TourismPage';
import VisitInfoPage from './VisitInfoPage';

function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex flex-col">
      {/* Background Video Removed */}
      
      {/* Bottom Blur Overlay */}
      <div 
        className="absolute inset-0 z-[1] backdrop-blur-xl pointer-events-none"
        style={{
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 45%)'
        }}
      ></div>

      {/* NAVBAR */}
      <nav className="relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
        <div className="text-2xl font-bold tracking-widest text-white animate-blur-fade-up h-8 md:h-10 flex items-center" style={{ animationDelay: '0ms' }}>
          AGRA HERITAGE
        </div>

      </nav>

      {/* HERO CONTENT */}
      <main className="relative z-10 flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16 pointer-events-none">
        <div className="pointer-events-auto flex flex-col md:flex-row items-start md:items-end gap-8 w-full">
          
          {/* Left side */}
          <div className="flex-1">
            {/* Metadata row */}
            <div 
              className="flex flex-wrap items-center gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm text-white font-medium animate-blur-fade-up"
              style={{ animationDelay: '300ms' }}
            >
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-white" />
                <span>UNESCO World Heritage</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Est. 1504</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Uttar Pradesh, India</span>
              </div>
            </div>

            <h1 
              className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal mb-4 md:mb-6 animate-blur-fade-up tracking-[0.04em]"
              style={{ animationDelay: '400ms', letterSpacing: '-0.04em' }}
            >
              A Timeless Heritage.
            </h1>
            
            <p 
              className="text-gray-400 text-base sm:text-lg md:text-xl mb-6 md:mb-12 max-w-2xl animate-blur-fade-up"
              style={{ animationDelay: '500ms' }}
            >
              Agra is one of India's most historic cities, world-renowned for its unparalleled collection of Mughal-era architecture.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <button 
                className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 transition-colors rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 animate-blur-fade-up"
                style={{ animationDelay: '600ms' }}
              >
                <Play size={18} className="fill-black" />
                Explore Agra
              </button>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  if (currentPage === 'monuments') {
    return <MonumentsPage onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'cuisine') {
    return <CuisinePage onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'tourism') {
    return <TourismPage onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'visit-info') {
    return <VisitInfoPage onNavigate={setCurrentPage} />;
  }

  return (
    <div className="relative w-full bg-black flex flex-col font-inter overflow-x-hidden">
      <Hero />
      <MenuSection onNavigate={setCurrentPage} />
      <About />
      <Visit onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
