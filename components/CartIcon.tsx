
import React from 'react';

export const CartIcon: React.FC<{ count: number; darkMode?: boolean }> = ({ count, darkMode }) => (
  <div className="relative inline-flex items-center">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      <circle cx="10" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
    </svg>
    {count > 0 && (
      <span className={`absolute -top-2 -right-2 text-[8px] font-bold px-1 min-w-[14px] text-center border ${
        darkMode 
          ? 'bg-white text-black border-black' 
          : 'bg-black text-white border-white'
      }`}>
        {count}
      </span>
    )}
  </div>
);
