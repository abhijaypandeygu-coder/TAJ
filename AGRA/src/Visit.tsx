

interface VisitProps {
  onNavigate: (page: string) => void;
}

export default function Visit({ onNavigate }: VisitProps) {
  return (
    <section className="relative w-full h-[60vh] sm:h-[80vh] flex items-center bg-black overflow-hidden font-inter">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2000" 
          alt="Visit Agra" 
          className="w-full h-full object-cover opacity-50 scale-105 hover:scale-100 transition-transform duration-[10s] ease-out"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-24 w-full max-w-7xl mx-auto flex flex-col items-start">
        <h4 className="text-sm md:text-base tracking-[0.2em] uppercase text-white/90 mb-4 font-medium" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          It's time to
        </h4>
        <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-serif text-white mb-6 tracking-tight leading-none" style={{ fontFamily: '"Playfair Display", Georgia, serif', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
          VISIT AGRA
        </h2>
        
        <p className="text-sm md:text-base text-gray-200 max-w-lg leading-relaxed mb-8 font-light" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          Crave historical adventures, majestic experiences and timeless beauty? You need to visit Agra. We make sure that you'll get an experience you'll never forget.
        </p>

        <button 
          onClick={() => onNavigate('visit-info')}
          className="px-8 py-3.5 rounded-full border border-white/60 text-white text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
        >
          Our Offers
        </button>
      </div>
    </section>
  );
}
