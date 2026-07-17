import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const MONUMENTS = [
  "Taj Mahal", "Agra Fort", "Fatehpur Sikri", 
  "Tomb of Itmad-ud-Daula", "Akbar's Tomb (Sikandra)", 
  "Mehtab Bagh", "Tomb of Mariam-uz-Zamani", 
  "Chini Ka Rauza", "Ram Bagh"
];

const CAROUSEL_IMAGES = [
  "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1587595431973-160d0d94add1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1555503022-790d5f814b62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
];

export default function Monuments() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [activeTag, setActiveTag] = useState("Taj Mahal");

  // Auto-scroll marquee effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % CAROUSEL_IMAGES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setActiveIndex((i) => (i + 1) % CAROUSEL_IMAGES.length);
  const prevSlide = () => setActiveIndex((i) => (i - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length);

  return (
    <section className="w-full bg-white text-black py-20 px-4 sm:px-8 md:px-12 flex flex-col items-center overflow-hidden">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-medium mb-4 tracking-tight text-gray-900">Agra's Monuments</h2>
        <p className="text-gray-500 text-lg max-w-md mx-auto">
          See the rich history of the Mughal era: adventures in architecture and time
        </p>
      </div>

      {/* Tags / Marquee */}
      <div className="w-full max-w-[90vw] overflow-x-auto pb-6 mb-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex items-center justify-start md:justify-center min-w-max gap-3 mx-auto px-4">
          {MONUMENTS.map((monument) => (
            <button
              key={monument}
              onClick={() => setActiveTag(monument)}
              className={`px-5 py-2.5 rounded-full border transition-all duration-300 whitespace-nowrap text-sm font-medium shadow-lg shadow-black/5 backdrop-blur-md ${
                activeTag === monument 
                  ? 'bg-gray-900/90 text-white border-gray-800' 
                  : 'bg-white/70 text-gray-600 border-white/40 hover:bg-white/90 hover:shadow-xl hover:shadow-black/10'
              }`}
            >
              {monument}
            </button>
          ))}
          <button className="px-5 py-2.5 rounded-full border border-white/40 bg-white/70 text-gray-800 hover:bg-white/90 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 whitespace-nowrap text-sm font-medium flex items-center gap-1 shadow-lg shadow-black/5 backdrop-blur-md">
            View More &rarr;
          </button>
        </div>
      </div>

      {/* 3D Carousel / Marquee */}
      <div className="relative w-full max-w-6xl h-[400px] md:h-[500px] flex items-center justify-center perspective-1000">
        {CAROUSEL_IMAGES.map((src, i) => {
          const diff = (i - activeIndex + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length;
          
          let offset = diff;
          if (offset > Math.floor(CAROUSEL_IMAGES.length / 2)) {
            offset -= CAROUSEL_IMAGES.length;
          }

          const isCenter = offset === 0;
          const absOffset = Math.abs(offset);
          
          // Smooth 3D math
          const translateX = offset * 50; 
          const scale = 1 - absOffset * 0.18;
          const zIndex = 50 - absOffset;
          const opacity = 1 - absOffset * 0.25;
          const blur = absOffset > 0 ? 'blur(2px)' : 'blur(0px)';

          return (
            <div
              key={i}
              className="absolute w-[75%] sm:w-[50%] md:w-[35%] h-[320px] md:h-[480px] transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer rounded-2xl overflow-hidden shadow-2xl"
              style={{
                transform: `translateX(${translateX}%) scale(${scale})`,
                zIndex,
                opacity,
                filter: blur,
              }}
              onClick={() => setActiveIndex(i)}
            >
              <img src={src} alt="Monument" className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 bg-black/10 transition-opacity duration-300 hover:bg-transparent" />
              
              {isCenter && (
                <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md rounded-full p-3 text-white shadow-lg border border-white/30">
                  <Play size={20} className="fill-white" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <div className="flex items-center gap-4 mt-12">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>
      
    </section>
  );
}
