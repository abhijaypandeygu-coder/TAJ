import { ArrowLeft } from 'lucide-react';

interface MonumentsPageProps {
  onNavigate: (page: string) => void;
}

export default function MonumentsPage({ onNavigate }: MonumentsPageProps) {
  return (
    <div className="w-full min-h-screen bg-[#fafafa] p-8 md:p-12 lg:p-20 font-inter text-black relative">
      
      {/* Back Button */}
      <button 
        onClick={() => onNavigate('home')}
        className="fixed top-8 right-8 z-50 flex items-center justify-center w-12 h-12 bg-black text-white rounded-full hover:bg-gray-800 transition-colors shadow-xl group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      <div className="max-w-[1600px] mx-auto">
        
        {/* ROW 1 */}
        <div className="flex flex-col lg:flex-row items-start justify-between mb-24">
          <div className="w-full lg:w-1/3 mb-12 lg:mb-0">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-black">
              Monuments
            </h1>
            <p className="text-gray-500 text-xs font-medium">
              8 historic marvels in Agra, built in the Mughal era
            </p>
          </div>

          <div className="w-full lg:w-2/3 flex flex-col md:flex-row items-end lg:items-start justify-end gap-6">
            <div className="w-full md:w-64 text-right md:pt-12">
              <h3 className="text-sm font-bold mb-1">Taj Mahal</h3>
              <p className="text-[10px] text-gray-500 mb-3">Agra, Uttar Pradesh</p>
              <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                An ivory-white marble mausoleum on the right bank of the river Yamuna. Commissioned in 1632 by Shah Jahan.
              </p>
              <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                Completed 1653
              </span>
            </div>
            <div className="w-full md:w-80 bg-gray-200">
              <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800" alt="Taj Mahal" className="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
        </div>

        {/* ROW 2 - The complex middle section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-16">
          
          {/* Left Column (Stacked small images) */}
          <div className="w-full lg:w-1/4 flex flex-col gap-16 pt-12">
            
            <div className="flex gap-4 items-center">
              <div className="w-3/5 text-right">
                <h3 className="text-xs font-bold mb-1">Tomb of I'timād-ud-Daulah</h3>
                <p className="text-[10px] text-gray-500 mb-3">Agra, UP</p>
                <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                  Often described as a "jewel box" or the "Baby Taj", regarded as a draft of the Taj Mahal.
                </p>
                <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                  Completed 1628
                </span>
              </div>
              <div className="w-2/5 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1625022830843-05ecb72a44ae?w=600" alt="Itmad-ud-Daulah" className="w-full aspect-square object-cover" />
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-3/5 text-right">
                <h3 className="text-xs font-bold mb-1">Mehtab Bagh</h3>
                <p className="text-[10px] text-gray-500 mb-3">Agra, UP</p>
                <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                  A charbagh complex lying north of the Taj Mahal complex, offering stunning sunset views.
                </p>
                <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                  Built 1530
                </span>
              </div>
              <div className="w-2/5 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=600" alt="Mehtab Bagh" className="w-full aspect-[4/5] object-cover" />
              </div>
            </div>

          </div>

          {/* Center Column (Large images) */}
          <div className="w-full lg:w-1/2 flex flex-col gap-12">
            <div className="bg-gray-200 w-full relative group cursor-pointer overflow-hidden">
              <img src="https://images.unsplash.com/photo-1629813292440-60b5a6c42a22?w=1200" alt="Agra Fort" className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105" />
              {/* Overlay for Agra fort */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 flex items-center justify-center">
                <p className="text-white font-bold tracking-widest text-xl">AGRA FORT</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
               <div className="w-full md:w-3/5 bg-gray-200 group overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1587315183317-1fce132bf6bc?w=800" alt="Fatehpur Sikri" className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105" />
               </div>
               <div className="w-full md:w-2/5 pt-4">
                  <h3 className="text-sm font-bold mb-1">Fatehpur Sikri</h3>
                  <p className="text-[10px] text-gray-500 mb-3">Agra District</p>
                  <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                    Founded by a 16th-century Mughal emperor. Red sandstone buildings cluster at its center.
                  </p>
                  <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                    Founded 1571
                  </span>
               </div>
            </div>
          </div>

          {/* Right Column (Stacked small images with text on right) */}
          <div className="w-full lg:w-1/4 flex flex-col gap-16 pt-8">
            
            <div className="flex flex-col-reverse md:flex-row gap-4 items-center">
              <div className="w-full md:w-2/5 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1627997931327-0b168ffae35b?w=600" alt="Akbar Tomb" className="w-full aspect-[3/4] object-cover" />
              </div>
              <div className="w-full md:w-3/5">
                <h3 className="text-xs font-bold mb-1">Akbar's Tomb</h3>
                <p className="text-[10px] text-gray-500 mb-3">Sikandra, Agra</p>
                <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                  The tomb of the Mughal emperor Akbar. This masterpiece is situated in 119 acres of grounds.
                </p>
                <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                  Built 1613
                </span>
              </div>
            </div>

            <div className="flex flex-col-reverse md:flex-row gap-4 items-center">
              <div className="w-full md:w-2/5 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1590050752112-9ae4bfc53dc7?w=600" alt="Jama Masjid" className="w-full aspect-square object-cover" />
              </div>
              <div className="w-full md:w-3/5">
                <h3 className="text-xs font-bold mb-1">Jama Masjid</h3>
                <p className="text-[10px] text-gray-500 mb-3">Agra, UP</p>
                <p className="text-[10px] leading-relaxed text-gray-600 mb-4">
                  One of the largest mosques in India, known for its striking red sandstone and intricate carvings.
                </p>
                <span className="inline-block text-[9px] uppercase tracking-wider text-black border-b border-black pb-0.5">
                  Built 1648
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
