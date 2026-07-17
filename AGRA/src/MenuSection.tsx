import { useState } from 'react';
import { Landmark, Utensils, Compass, ArrowUpRight } from 'lucide-react';

const categories = [
  { id: 1, title: 'MONUMENTS', color: '#e6ddcf', dark: false, icon: <Landmark size={14} /> },
  { id: 3, title: 'CUISINE', color: '#ffdf9c', dark: false, icon: <Utensils size={14} /> },
  { id: 5, title: 'TOURISM', color: '#406873', dark: true, icon: <Compass size={14} /> },
];

interface MenuSectionProps {
  onNavigate?: (page: string) => void;
}

export default function MenuSection({ onNavigate }: MenuSectionProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="w-full flex flex-col md:flex-row bg-[#faf9f6] text-black min-h-[80vh] font-inter">
      
      {/* Left Panel */}
      <div className="w-full md:w-5/12 p-8 md:p-16 lg:px-24 lg:py-20 flex flex-col justify-center">
        
        {/* Top small tag */}
        <div className="w-fit mb-12 px-3 py-1 rounded-full bg-gray-200/60 text-xs text-gray-600 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
          Curating the future
        </div>
        
        {/* Abstract Image Collage */}
        <div className="relative w-64 h-64 mb-16 mx-auto md:mx-0 -rotate-3">
          <div className="absolute inset-0 bg-gray-200 overflow-hidden" style={{ clipPath: 'polygon(0 20%, 20% 0, 100% 0, 100% 80%, 80% 100%, 0 100%)' }}>
            <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80" alt="Agra" className="w-full h-full object-cover scale-110" />
          </div>
          {/* Broken pieces effect */}
          <div className="absolute top-1/2 -left-8 w-32 h-16 bg-[#faf9f6] -rotate-12" style={{ clipPath: 'polygon(0 0, 100% 0, 80% 100%, 0% 100%)' }}></div>
          <div className="absolute -bottom-4 right-8 w-24 h-24 bg-[#faf9f6] rotate-45"></div>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.1] mb-6 text-black">
          A timeless city<br />with a soul
        </h2>
        
        <p className="text-gray-500 max-w-[280px] leading-relaxed text-sm">
          We collaborate with the past and present to shape an unforgettable journey into the heart of India.
        </p>
      </div>

      {/* Right Panel - Vertical Columns */}
      <div className="w-full md:w-7/12 flex h-[60vh] md:h-auto border-t md:border-t-0 md:border-l border-gray-200">
        {categories.map((cat) => (
          <div 
            key={cat.id}
            className={`flex-1 flex flex-col justify-between items-center py-10 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer group ${hovered === cat.id ? 'flex-[1.5]' : 'flex-1'} hover:shadow-2xl z-10 hover:z-20`}
            style={{ backgroundColor: cat.color }}
            onMouseEnter={() => setHovered(cat.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              if (cat.title === 'MONUMENTS' && onNavigate) {
                onNavigate('monuments');
              }
              if (cat.title === 'CUISINE' && onNavigate) {
                onNavigate('cuisine');
              }
              if (cat.title === 'TOURISM' && onNavigate) {
                onNavigate('tourism');
              }
            }}
          >
            
            {/* Top Icon */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${cat.dark ? 'bg-white text-black' : 'bg-black text-white'}`}>
              {cat.icon}
            </div>

            {/* Vertical Text */}
            <div className="flex-1 flex items-center justify-center overflow-hidden w-full relative">
               <h3 
                 className={`font-bold tracking-widest text-lg md:text-xl whitespace-nowrap uppercase transition-colors duration-300 ${cat.dark ? 'text-white/90' : 'text-black/90'}`}
                 style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
               >
                 {cat.title}
               </h3>
            </div>

            {/* Bottom Arrow Button */}
            <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${cat.dark ? 'border-white/30 text-white group-hover:bg-white group-hover:text-black' : 'border-black/20 text-black group-hover:bg-black group-hover:text-white group-hover:border-black'}`}>
               <ArrowUpRight size={18} />
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
