
import React, { useState } from 'react';

interface ProjectCarouselProps {
  images: string[];
  darkMode?: boolean;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ images, darkMode }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const next = () => { setImageLoaded(false); setActiveIndex((prev) => (prev + 1) % images.length); };
  const prev = () => { setImageLoaded(false); setActiveIndex((prev) => (prev - 1 + images.length) % images.length); };

  const borderColor = darkMode ? 'border-white' : 'border-black';
  const bgColor = darkMode ? 'bg-[#111]' : 'bg-gray-50';
  const thumbBg = darkMode ? 'bg-[#0a0a0a]' : 'bg-white';
  const btnBg = darkMode ? 'bg-[#0a0a0a] border-white text-white hover:bg-white hover:text-black' : 'bg-white border-black hover:bg-black hover:text-white';
  const thumbActive = darkMode ? 'bg-white' : 'bg-black';
  const thumbHover = darkMode ? 'group-hover:bg-gray-600' : 'group-hover:bg-gray-200';

  return (
    <div className="flex h-full w-full relative">
      <div className={`flex-1 ${bgColor} flex items-center justify-center overflow-hidden border-r ${borderColor} relative`}>
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-6 h-6 border-b-2 ${darkMode ? 'border-white' : 'border-black'} rounded-full animate-spin`} />
          </div>
        )}
        <img 
          src={images[activeIndex]} 
          alt={`Project view ${activeIndex + 1}`}
          className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={prev}
              className={`w-8 h-8 flex items-center justify-center border transition-colors ${btnBg}`}
            >
              ←
            </button>
            <button 
              onClick={next}
              className={`w-8 h-8 flex items-center justify-center border transition-colors ${btnBg}`}
            >
              →
            </button>
          </div>
        )}
      </div>

      <div className={`w-16 border-r ${borderColor} flex flex-col items-center py-4 ${thumbBg} overflow-y-auto`}>
        {images.map((img, idx) => (
          <div 
            key={idx}
            className={`cursor-pointer mb-2 w-10 flex flex-col items-center group`}
            onClick={() => { setImageLoaded(false); setActiveIndex(idx); }}
          >
            <div className={`w-1 h-20 mb-1 border ${borderColor} ${activeIndex === idx ? thumbActive : `bg-transparent ${thumbHover}`}`} />
            <span className="text-[10px] uppercase [writing-mode:vertical-lr] tracking-tighter">
              IMAGE {idx + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
