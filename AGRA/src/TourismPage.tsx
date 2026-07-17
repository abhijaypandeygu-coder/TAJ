import { ArrowLeft, ArrowRight, Compass, MapPin, Map } from 'lucide-react';

interface TourismPageProps {
  onNavigate: (page: string) => void;
}

export default function TourismPage({ onNavigate }: TourismPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] font-inter text-gray-300 overflow-x-hidden flex flex-col">
      
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('home')}
        className="fixed top-8 right-8 z-50 flex items-center justify-center w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-full hover:bg-white/10 transition-colors shadow-2xl group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Section 1: Hero - Fractal Haze Effect */}
      <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
        {/* Background Base Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=1600" 
            alt="Taj Mahal" 
            className="w-full h-full object-cover grayscale opacity-40 object-center"
          />
        </div>

        {/* Directional Blur / Fractal Haze Simulation */}
        {/* We use multiple overlapping div layers with intense horizontal scaling and blur to simulate the wind/fractal effect */}
        <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
           <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=1600" 
            alt="Taj Mahal Blur" 
            className="w-full h-full object-cover grayscale opacity-30 object-center blur-xl scale-x-150"
          />
        </div>
        <div className="absolute inset-0 z-0 pointer-events-none">
           <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=1600" 
            alt="Taj Mahal Blur Edge" 
            className="w-full h-full object-cover grayscale opacity-20 object-center blur-2xl scale-x-[3]"
          />
        </div>

        {/* Dark Gradient Overlay to merge with next section */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a] opacity-90 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent opacity-80 z-10"></div>

        {/* Hero Content mirroring the reference layout */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full">
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white tracking-wider leading-[1.1] mb-8" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
            BEYOND <br />
            ETERNITY <br />
            <span className="text-gray-400">AGRA</span>
          </h1>

          <div className="flex items-center gap-4 group cursor-pointer w-fit">
            <div className="px-4 py-1.5 rounded-full border border-white/20 text-white text-xs font-semibold tracking-widest backdrop-blur-md">
              Link in my bio
            </div>
            <div className="flex items-center gap-2 text-gray-300 font-bold tracking-widest text-sm hover:text-white transition-colors">
              <Compass size={18} />
              DISCOVER
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                 <ArrowRight size={14} />
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-6 md:left-12">
            <p className="text-white text-xs font-bold tracking-[0.2em] uppercase">FREE TO DOWNLOAD</p>
          </div>
        </div>
      </div>

      {/* Section 2: Diagonal & Horizontal Marquees */}
      <div className="relative w-full py-32 bg-[#0a0a0a] overflow-hidden flex flex-col justify-center items-center min-h-screen">
        

        {/* Why Visit Text Block (Overlay) */}
        <div className="relative z-20 max-w-3xl mx-auto px-8 py-10 mt-12 mb-12 text-center bg-black/60 backdrop-blur-md rounded-xl border border-[#d4af37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)]">
          <h2 className="text-[#d4af37] text-xl font-bold tracking-[0.3em] uppercase mb-6">
            Why Visit Agra
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-serif italic">
            Agra, the crown jewel of India's historical tapestry, beckons travelers with its unparalleled legacy of Mughal grandeur. Beyond the mesmerizing silhouette of the Taj Mahal—an enduring symbol of eternal love—Agra is a vibrant canvas of architectural marvels, including the imposing red sandstone walls of Agra Fort and the ancient city of Fatehpur Sikri. History breathes through every intricately carved marble block and bustling marketplace. Visitors are captivated not only by its UNESCO World Heritage sites but also by the rich aromas of Mughlai cuisine and the delicate artistry of local craftsmen. A journey here is an unforgettable immersion into a timeless world.
          </p>
        </div>
      </div>

      {/* Section 3: Why Visit (Royal Colors) */}
      <div className="w-full bg-[#111111] py-32 px-6 md:px-12 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative z-10">
          
          <div className="flex flex-col justify-center">
            <h2 className="text-[#d4af37] text-sm font-bold tracking-[0.3em] uppercase mb-6">
              Why Visit Agra
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-8" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
              A Legacy Carved <br/> in White Marble & <br/> Red Sandstone.
            </h3>
            <p className="text-gray-400 leading-relaxed mb-10 max-w-lg">
              Agra is not merely a city; it is a canvas of the Mughal Empire. It invites you to witness the pinnacle of Indo-Islamic architecture, savor the royal Mughlai culinary heritage, and walk through streets that echo tales of emperors and artisans.
            </p>
            <button className="w-fit px-8 py-3 bg-[#800000] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#600000] transition-colors border border-[#a00000]">
              Plan Your Journey
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#1a1a1a] p-8 border border-white/5 hover:border-[#d4af37]/30 transition-colors">
              <MapPin size={24} className="text-[#d4af37] mb-6" />
              <h4 className="text-white text-lg font-bold mb-3">The Monuments</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Home to three UNESCO World Heritage sites: the Taj Mahal, Agra Fort, and Fatehpur Sikri.</p>
            </div>
            <div className="bg-[#1a1a1a] p-8 border border-white/5 hover:border-[#d4af37]/30 transition-colors sm:translate-y-12">
              <Map size={24} className="text-[#d4af37] mb-6" />
              <h4 className="text-white text-lg font-bold mb-3">The Culture</h4>
              <p className="text-gray-400 text-sm leading-relaxed">Experience vibrant bazaars, intricate Zardozi embroidery, and centuries-old Pietra Dura marble inlay work.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Section 4: Vertical Marquee & Footer */}
      <div className="relative w-full h-[60vh] bg-black flex overflow-hidden">
        
        {/* Left Side Content */}
        <div className="flex-1 flex flex-col justify-center px-6 md:px-24 z-10">
          <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-8">
            Experience <br/> The Magic.
          </h2>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#d4af37] text-sm font-bold tracking-widest uppercase hover:text-white transition-colors border-b border-[#d4af37] pb-1">
              Book Tickets
            </a>
            <a href="#" className="text-gray-400 text-sm font-bold tracking-widest uppercase hover:text-white transition-colors border-b border-transparent pb-1">
              View Itineraries
            </a>
          </div>
        </div>

        {/* Right Side Vertical Marquee */}
        <div className="w-32 md:w-48 h-full bg-[#800000] border-l border-white/10 flex items-center justify-center overflow-hidden shrink-0">
          <div className="animate-marquee-vertical flex flex-col items-center justify-center text-white/50 text-6xl md:text-8xl font-black tracking-widest uppercase" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            <span className="my-8">AGRA</span>
            <span className="my-8">INDIA</span>
            <span className="my-8">AGRA</span>
            <span className="my-8">INDIA</span>
            <span className="my-8">AGRA</span>
            <span className="my-8">INDIA</span>
            <span className="my-8">AGRA</span>
            <span className="my-8">INDIA</span>
          </div>
        </div>

      </div>

    </div>
  );
}
