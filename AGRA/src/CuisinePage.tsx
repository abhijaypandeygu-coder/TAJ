import { ArrowLeft, Flame, Utensils, Sparkles } from 'lucide-react';

interface CuisinePageProps {
  onNavigate: (page: string) => void;
}

export default function CuisinePage({ onNavigate }: CuisinePageProps) {
  return (
    <div className="w-full min-h-screen bg-[#111317] font-inter text-gray-300 relative selection:bg-yellow-900/50 selection:text-white">
      
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('home')}
        className="fixed top-8 right-8 z-50 flex items-center justify-center w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-full hover:bg-white/10 transition-colors shadow-2xl group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-32 pb-24 flex flex-col md:flex-row items-center gap-12 lg:gap-24">
        {/* Left Image */}
        <div className="w-full md:w-1/2 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111317] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=1000" 
            alt="Mughlai Cuisine" 
            className="w-full aspect-[4/3] md:aspect-square object-cover rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 text-center md:text-left z-20">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#f2ecd3] mb-4 tracking-wider" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
            AGRA
          </h1>
          <p className="text-[#f2ecd3] tracking-[0.2em] text-sm md:text-base uppercase mb-8">
            Exquisite Spices. Pure Royalty.
          </p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md mx-auto md:mx-0 mb-10">
            Experience contemporary dining where traditional Mughlai precision meets exceptional local ingredients in a sophisticated atmosphere.
          </p>
          <button className="px-8 py-3 bg-[#1e2a3b] hover:bg-[#2a394f] text-[#a4c5e3] text-xs font-semibold tracking-widest transition-colors rounded-sm border border-[#2a394f]">
            EXPLORE MENU
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto w-full px-6 md:px-12 py-24 border-t border-white/5">
        <h2 className="text-center text-[#f2ecd3] text-2xl font-serif tracking-widest mb-12" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
          FEATURES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'MUGHLAI HERITAGE', desc: 'Rich curries & kebabs from the royal kitchens.', icon: Flame },
            { title: 'STREET FOOD GEMS', desc: 'Spicy chaats and crispy kachoris from local vendors.', icon: Utensils },
            { title: 'FAMOUS SWEETS', desc: 'The iconic ash-gourd Petha and crispy hot Jalebis.', icon: Sparkles },
          ].map((feature, idx) => (
            <div key={idx} className="bg-[#1c1e22] border border-white/5 rounded-xl p-8 text-center flex flex-col items-center group shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-shadow">
              <feature.icon size={32} className="text-[#e27a5e] mb-5 opacity-90 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
              <h3 className="text-gray-100 text-[13px] font-semibold tracking-widest mb-3 uppercase">{feature.title}</h3>
              <p className="text-gray-400 text-[11px] leading-relaxed max-w-[180px]">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Highlights Section */}
      <div className="max-w-6xl mx-auto w-full px-6 md:px-12 py-24 border-t border-white/5">
        <h2 className="text-center text-[#f2ecd3] text-2xl font-serif tracking-widest mb-12" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
          MENU HIGHLIGHTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              title: 'AGRA PETHA', 
              desc: 'The iconic translucent soft candy of Agra made from ash gourd.',
              image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
            },
            { 
              title: 'BEDAI & JALEBI', 
              desc: 'Crispy deep-fried bread with spicy potato curry and sweet jalebi.',
              image: 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?w=600'
            },
            { 
              title: 'MUGHLAI CURRY', 
              desc: 'Rich, creamy curries cooked with aromatic spices and nuts.',
              image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600'
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-[#1c1e22] border border-white/5 rounded-xl p-4 flex flex-col group shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-shadow">
              <div className="w-full h-44 mb-6 overflow-hidden rounded-lg bg-black">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="px-4 pb-4 text-center">
                <h3 className="text-gray-100 text-[13px] font-semibold tracking-widest mb-3 uppercase">{item.title}</h3>
                <p className="text-gray-400 text-[11px] leading-relaxed max-w-[220px] mx-auto">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Local Restaurants Section */}
      <div className="relative w-full h-[60vh] mt-24">
        {/* Background Image of a Restaurant */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600" 
            alt="Local Restaurants" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111317] via-[#111317]/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">
          <div className="max-w-md">
            <h2 className="text-4xl md:text-5xl font-serif text-[#f2ecd3] tracking-widest mb-6" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
              LOCAL FAVORITES
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
              Agra delivers an elevated dining experience, celebrating legendary freshness and meticulous technique in the heart of the city. Explore top-rated places like Peshawri and Dasaprakash.
            </p>
            <button className="px-8 py-3 bg-[#1e2a3b] hover:bg-[#2a394f] text-[#a4c5e3] text-xs font-semibold tracking-widest transition-colors rounded-sm border border-[#2a394f]">
              VIEW RESTAURANTS
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
