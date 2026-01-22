
import React, { useState } from 'react';

interface ProjectCarouselProps {
  images: string[];
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="flex h-full w-full relative">
      {/* Main Image Area */}
      <div className="flex-1 bg-gray-50 flex items-center justify-center overflow-hidden border-r border-black relative">
        <img 
          src={images[activeIndex]} 
          alt={`Project view ${activeIndex + 1}`}
          className="w-full h-full object-cover"
        />
        
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={prev}
              className="w-8 h-8 flex items-center justify-center bg-white border border-black hover:bg-black hover:text-white transition-colors"
            >
              ←
            </button>
            <button 
              onClick={next}
              className="w-8 h-8 flex items-center justify-center bg-white border border-black hover:bg-black hover:text-white transition-colors"
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Thumbnail Bar (Vertical like layout) */}
      <div className="w-16 border-r border-black flex flex-col items-center py-4 bg-white overflow-y-auto">
        {images.map((img, idx) => (
          <div 
            key={idx}
            className={`cursor-pointer mb-2 w-10 flex flex-col items-center group`}
            onClick={() => setActiveIndex(idx)}
          >
            <div className={`w-1 h-20 mb-1 border border-black ${activeIndex === idx ? 'bg-black' : 'bg-transparent group-hover:bg-gray-200'}`} />
            <span className="text-[10px] uppercase [writing-mode:vertical-lr] tracking-tighter">
              IMAGE {idx + 1}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
