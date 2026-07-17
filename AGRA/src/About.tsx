import React, { useEffect, useRef, useState, type ReactNode } from 'react';

// Custom Intersection Observer Hook/Component for Scroll Animations
function FadeIn({ 
  children, 
  delay = 0, 
  className = "", 
  direction = "up",
  style = {}
}: { 
  children: ReactNode, 
  delay?: number, 
  className?: string,
  direction?: "up" | "left" | "right" | "none",
  style?: React.CSSProperties
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, []);

  const getTransform = () => {
    if (isVisible) return "translate-x-0 translate-y-0 blur-none";
    switch (direction) {
      case "up": return "translate-y-12 blur-sm";
      case "left": return "-translate-x-12 blur-sm";
      case "right": return "translate-x-12 blur-sm";
      default: return "blur-sm";
    }
  };

  return (
    <div
      ref={domRef}
      className={`transition-all duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${getTransform()} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function About() {
  const [isLineVisible, setLineVisible] = useState(false);
  const [isHistoryHovered, setIsHistoryHovered] = useState(false);
  const [isCultureHovered, setIsCultureHovered] = useState(false);
  const [isArchitectureHovered, setIsArchitectureHovered] = useState(false);
  const [isModernEraHovered, setIsModernEraHovered] = useState(false);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setLineVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    
    if (lineRef.current) observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-[#0a0a0a] text-white overflow-hidden py-32 font-inter">
      
      {/* Header Area with Floating Images & Giant Text */}
      <div className="relative w-full min-h-[60vh] flex flex-col items-center pt-20">
        
        {/* Floating Images */}
        <FadeIn className="absolute top-0 left-[30%] md:left-[40%] w-20 md:w-32 h-24 md:h-40 z-10 hidden sm:block" delay={200} direction="up">
          <img src="https://images.unsplash.com/photo-1548013146-72479768bada?w=400&q=80" alt="BW Photo" className="w-full h-full object-cover grayscale opacity-80" />
        </FadeIn>
        
        <FadeIn className="absolute top-10 right-[35%] md:right-[45%] w-32 md:w-48 h-48 md:h-72 z-30 shadow-2xl" delay={400} direction="up">
          <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&q=80" alt="Color Photo" className="w-full h-full object-cover" />
        </FadeIn>

        <FadeIn className="absolute top-40 right-[20%] w-20 md:w-28 h-20 md:h-28 z-10 hidden md:block" delay={600} direction="left">
          <img src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&q=80" alt="Texture" className="w-full h-full object-cover saturate-200 hue-rotate-90" />
        </FadeIn>

        {/* Top small text */}
        <FadeIn className="absolute top-4 right-[45%] text-[#ccff00] text-xs font-mono tracking-widest z-20" delay={800}>
          main / <span className="italic">about agra</span>
        </FadeIn>

        {/* Giant Overlapping Text */}
        <FadeIn delay={100} className="w-full z-20 mt-32 mix-blend-difference pointer-events-none">
          <h1 className="text-[15vw] leading-none font-bold tracking-tighter text-white w-full text-center">
            about agra
          </h1>
        </FadeIn>

      </div>

      {/* Central Content */}
      <div className="relative z-40 max-w-4xl mx-auto px-6 mt-10 mb-32 flex flex-col items-center text-center">
        <FadeIn delay={100} direction="up" className="flex flex-col items-center">
          <div className="text-xl mb-4 font-bold">+</div>
          <p className="text-sm text-gray-400 mb-12 uppercase tracking-widest">
            Located in Uttar Pradesh,<br /> India
          </p>
          <div className="w-[1px] h-16 bg-gray-600 mb-12" />
        </FadeIn>

        <FadeIn delay={300} direction="up">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight tracking-tight mb-16">
            we are a timeless city of majestic monuments, rich cultural heritage, mughal architecture, and centuries of history.
          </h2>
        </FadeIn>

        <FadeIn delay={500} direction="up" className="w-full flex justify-end">
          <p className="text-sm text-gray-400 text-left max-w-xs leading-relaxed">
            Together, we preserve the legacy of an empire, embracing high-impact beauty to craft memorable, innovative experiences.<br/><br/>
            Our diverse history allows us to approach each era with fresh eyes and deliver exceptional stories. People don't just visit Agra—they talk about it.
          </p>
        </FadeIn>
      </div>

      {/* Winding Timeline Area */}
      <div className="relative w-full max-w-4xl mx-auto h-[1200px] mt-20" ref={lineRef}>
        
        {/* The SVG Path */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <svg viewBox="0 0 1000 1200" preserveAspectRatio="none" className="w-full h-full overflow-visible">
            <path 
              d="M 600,0 C 600,100 800,200 800,350 C 800,550 200,550 200,750 C 200,950 800,950 800,1150 C 800,1250 500,1250 500,1200" 
              fill="none" 
              stroke="#ccff00" 
              strokeWidth="2" 
              className="opacity-60 transition-all duration-[3000ms] ease-in-out"
              strokeDasharray="4000"
              strokeDashoffset={isLineVisible ? 0 : 4000}
            />
          </svg>
        </div>

        {/* Timeline Nodes */}
        {/* Node: Start (Process) */}
        <FadeIn delay={500} direction="left" className="absolute" style={{ top: '0%', left: '60%' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ccff00] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute top-1/2 left-full -translate-y-1/2 ml-4 flex items-center">
            <span className="text-[#ccff00] font-bold text-lg tracking-tight italic">explore.</span>
          </div>
        </FadeIn>

        {/* Node 01: History */}
        <FadeIn delay={1000} direction="right" className="absolute z-50" style={{ top: '25%', left: '79.2%' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ccff00] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 right-full -translate-y-1/2 mr-4 flex flex-col items-end text-right w-[250px] cursor-pointer group"
            onMouseEnter={() => setIsHistoryHovered(true)}
            onMouseLeave={() => setIsHistoryHovered(false)}
          >
            <div className="flex items-center gap-2 mb-2 group-hover:scale-105 transition-transform origin-right">
              <span className="text-[#ccff00] text-sm font-mono italic">01.</span>
              <span className="text-white font-bold text-lg whitespace-nowrap">history</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed group-hover:text-white transition-colors">
              We trace our roots through the centuries, establishing the core message and direction for the future.
            </p>

            {/* Hover Panel */}
            <div className={`absolute top-1/2 right-full -translate-y-1/2 mr-8 w-[400px] bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-500 origin-right flex flex-col ${isHistoryHovered ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
              <div className="w-full h-48 relative">
                 <img src="https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80" alt="History" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
                 <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white tracking-tight">Historic Legacy</h3>
              </div>
              <div className="p-6 pt-0 flex flex-col gap-3 text-left">
                <p className="text-[14px] text-gray-300 leading-relaxed font-light">
                  Once the glorious capital of the Mughal Empire, Agra's history spans centuries of architectural brilliance, legendary conquests, and enduring romance. From Sikandar Lodi to Shah Jahan, emperors shaped its monumental destiny.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#ccff00]">1504 Est.</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Mughal Capital</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">UNESCO Sites</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Node 02: Culture & Traditions (Moved to position 2) */}
        <FadeIn delay={1500} direction="left" className="absolute z-50" style={{ top: '45%', left: '52.6%' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ccff00] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 left-full -translate-y-1/2 ml-4 flex flex-col items-start text-left w-[250px] cursor-pointer group"
            onMouseEnter={() => setIsCultureHovered(true)}
            onMouseLeave={() => setIsCultureHovered(false)}
          >
            <div className="flex items-center gap-2 mb-2 group-hover:scale-105 transition-transform origin-left">
              <span className="text-[#ccff00] text-sm font-mono italic">02.</span>
              <span className="text-white font-bold text-lg whitespace-nowrap">culture & traditions</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed group-hover:text-white transition-colors">
              We provide 3D visualisations and a manifesto to convey the key message and ensure lasting impact.
            </p>

            {/* Hover Panel */}
            <div className={`absolute top-1/2 left-full -translate-y-1/2 ml-8 w-[400px] bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-500 origin-left flex flex-col ${isCultureHovered ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
              <div className="w-full h-48 relative">
                 <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80" alt="Culture" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
                 <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white tracking-tight">Vibrant Culture</h3>
              </div>
              <div className="p-6 pt-0 flex flex-col gap-3 text-left">
                <p className="text-[14px] text-gray-300 leading-relaxed font-light">
                  A unique blend of Mughal legacy and vibrant Brij traditions. Known for warm hospitality, exquisite Pietra Dura marble inlay, zardozi embroidery, and rich culinary delights like Petha and savory Mughlai cuisines.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#ccff00]">Taj Mahotsav</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Handicrafts</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Mughlai Cuisine</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Node 03: Architecture (Moved to position 3) */}
        <FadeIn delay={2000} direction="right" className="absolute z-50" style={{ top: '65%', left: '20.0%' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ccff00] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 left-full -translate-y-1/2 ml-4 flex flex-col items-start text-left w-[250px] cursor-pointer group"
            onMouseEnter={() => setIsArchitectureHovered(true)}
            onMouseLeave={() => setIsArchitectureHovered(false)}
          >
            <div className="flex items-center gap-2 mb-2 group-hover:scale-105 transition-transform origin-left">
              <span className="text-[#ccff00] text-sm font-mono italic">03.</span>
              <span className="text-white font-bold text-lg whitespace-nowrap">architecture</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed group-hover:text-white transition-colors">
              We construct unique concepts for each era, bringing ideas to life with monumental scale.
            </p>

            {/* Hover Panel */}
            <div className={`absolute top-1/2 left-full -translate-y-1/2 ml-8 w-[400px] bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-500 origin-left flex flex-col ${isArchitectureHovered ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
              <div className="w-full h-48 relative">
                 <img src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=600&q=80" alt="Architecture" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
                 <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white tracking-tight">Monumental Scale</h3>
              </div>
              <div className="p-6 pt-0 flex flex-col gap-3 text-left">
                <p className="text-[14px] text-gray-300 leading-relaxed font-light">
                  A testament to the grandeur of Mughal emperors, seamlessly blending Islamic, Persian, and Indian styles. The skyline is defined by majestic domes, red sandstone forts, pristine white marble, and perfectly symmetrical Charbagh gardens.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#ccff00]">White Marble</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Red Sandstone</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Symmetry</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Node 04: Modern Era */}
        <FadeIn delay={2500} direction="left" className="absolute z-50" style={{ top: '90%', left: '77.5%' }}>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ccff00] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div 
            className="absolute top-1/2 right-full -translate-y-1/2 mr-4 flex flex-col items-end text-right w-[250px] cursor-pointer group"
            onMouseEnter={() => setIsModernEraHovered(true)}
            onMouseLeave={() => setIsModernEraHovered(false)}
          >
            <div className="flex items-center gap-2 mb-2 group-hover:scale-105 transition-transform origin-right">
              <span className="text-[#ccff00] text-sm font-mono italic">04.</span>
              <span className="text-white font-bold text-lg whitespace-nowrap">modern era</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed group-hover:text-white transition-colors">
              We offer transparent access to the world's most incredible sights, with no hidden beauty.
            </p>

            {/* Hover Panel */}
            <div className={`absolute top-1/2 right-full -translate-y-1/2 mr-8 w-[400px] bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition-all duration-500 origin-right flex flex-col ${isModernEraHovered ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
              <div className="w-full h-48 relative">
                 <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80" alt="Modern Era" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent"></div>
                 <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white tracking-tight">Agra Today</h3>
              </div>
              <div className="p-6 pt-0 flex flex-col gap-3 text-left">
                <p className="text-[14px] text-gray-300 leading-relaxed font-light">
                  Balancing its profound historical legacy with modern aspirations, today's Agra is a bustling metropolis. It embraces smart city initiatives, sustainable heritage conservation, and a thriving local economy while welcoming the world.
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#ccff00]">Smart City</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Conservation</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">Global Tourism</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>

    </section>
  );
}
