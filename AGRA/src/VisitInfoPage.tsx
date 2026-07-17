import { ArrowLeft, MapPin, IndianRupee, Clock, Info } from 'lucide-react';

interface VisitInfoPageProps {
  onNavigate: (page: string) => void;
}

export default function VisitInfoPage({ onNavigate }: VisitInfoPageProps) {
  const attractions = [
    {
      name: "Taj Mahal",
      desc: "The iconic symbol of eternal love. Best visited at sunrise.",
      indFee: "₹50",
      forFee: "₹1100",
      hours: "30 Mins before sunrise to 30 Mins before sunset (Closed Fridays)",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800"
    },
    {
      name: "Agra Fort",
      desc: "Historic 16th-century Mughal monument and UNESCO World Heritage site.",
      indFee: "₹50",
      forFee: "₹650",
      hours: "Sunrise to Sunset",
      image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800"
    },
    {
      name: "Fatehpur Sikri",
      desc: "The perfectly preserved red sandstone ghost town of Emperor Akbar.",
      indFee: "₹50",
      forFee: "₹610",
      hours: "Sunrise to Sunset",
      image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=800"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#0a0a0a] font-inter text-gray-300 overflow-x-hidden flex flex-col">
      
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('home')}
        className="fixed top-8 left-8 md:left-auto md:right-8 z-50 flex items-center justify-center w-12 h-12 bg-black/40 backdrop-blur-md border border-white/10 text-white rounded-full hover:bg-white/10 transition-colors shadow-2xl group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Hero Section */}
      <div className="relative w-full h-[50vh] bg-black overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2000" 
            alt="Agra Landscape" 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <h4 className="text-sm md:text-base tracking-[0.3em] uppercase text-[#d4af37] mb-4 font-medium drop-shadow-lg">
            Visitor Guide
          </h4>
          <h1 className="text-5xl md:text-7xl font-serif text-white tracking-tight drop-shadow-2xl" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
            Plan Your Visit
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 py-20">
        
        {/* Attractions & Costs Section */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#d4af37]"></div>
            <h2 className="text-3xl font-serif text-white tracking-wide uppercase">Where to Visit & Costs</h2>
            <div className="flex-1 h-[1px] bg-white/10"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attractions.map((place, idx) => (
              <div key={idx} className="bg-[#111111] rounded-2xl border border-white/5 overflow-hidden group hover:border-[#d4af37]/30 transition-all duration-500 flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-serif text-white mb-2">{place.name}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-1">{place.desc}</p>
                  
                  <div className="space-y-3 pt-4 border-t border-white/10 text-sm">
                    <div className="flex justify-between items-center text-gray-300">
                      <span className="flex items-center gap-2"><IndianRupee size={14} className="text-[#d4af37]" /> Indian</span>
                      <span className="font-semibold">{place.indFee}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-300">
                      <span className="flex items-center gap-2"><IndianRupee size={14} className="text-[#d4af37]" /> Foreigner</span>
                      <span className="font-semibold">{place.forFee}</span>
                    </div>
                    <div className="flex justify-between items-start text-gray-300 mt-2 pt-2 border-t border-white/5">
                      <span className="flex items-center gap-2 mt-0.5"><Clock size={14} className="text-[#d4af37] shrink-0" /> Timings</span>
                      <span className="text-right text-xs leading-relaxed max-w-[150px]">{place.hours}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Essential Info Section */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-[#d4af37]"></div>
            <h2 className="text-3xl font-serif text-white tracking-wide uppercase">Essential Information</h2>
            <div className="flex-1 h-[1px] bg-white/10"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <MapPin size={100} />
              </div>
              <h3 className="text-xl font-serif text-[#d4af37] mb-4 relative z-10">How to Reach</h3>
              <ul className="space-y-4 text-gray-300 relative z-10 text-sm md:text-base">
                <li><strong className="text-white">By Air:</strong> Agra Airport (AGR) offers limited domestic flights. New Delhi (DEL) is the closest major international airport (~220km).</li>
                <li><strong className="text-white">By Train:</strong> Agra Cantt (AGC) is well-connected to major Indian cities. The Gatimaan Express offers a fast 100-minute journey from Delhi.</li>
                <li><strong className="text-white">By Road:</strong> The Yamuna Expressway provides a smooth, fast drive from Delhi (approx. 3-4 hours).</li>
              </ul>
            </div>
            
            <div className="bg-[#111] p-8 rounded-2xl border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Info size={100} />
              </div>
              <h3 className="text-xl font-serif text-[#d4af37] mb-4 relative z-10">Best Time & Tips</h3>
              <ul className="space-y-4 text-gray-300 relative z-10 text-sm md:text-base">
                <li><strong className="text-white">Best Time to Visit:</strong> October to March offers the most pleasant weather. Summers (April-June) are extremely hot.</li>
                <li><strong className="text-white">Local Transport:</strong> Auto-rickshaws, cycle-rickshaws, and prepaid taxis are common. App-based cabs (Ola, Uber) are also available.</li>
                <li><strong className="text-white">Pro Tip:</strong> Buy tickets online in advance via the ASI website to skip the long queues at monument ticket counters.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
