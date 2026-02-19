
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  darkMode?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', darkMode, className = '', children, ...props }) => {
  const baseStyles = "px-4 py-2 text-xs font-bold transition-all duration-200 uppercase tracking-widest border";
  
  const variants = {
    primary: darkMode
      ? "bg-white text-black border-white hover:bg-transparent hover:text-white active:bg-gray-800 disabled:bg-gray-600 disabled:border-gray-600 disabled:cursor-not-allowed"
      : "bg-black text-white border-black hover:bg-white hover:text-black active:bg-gray-100 disabled:bg-gray-400 disabled:border-gray-400 disabled:cursor-not-allowed",
    outline: darkMode
      ? "bg-transparent text-white border-white hover:bg-white hover:text-black active:bg-gray-200 disabled:text-gray-500 disabled:border-gray-600 disabled:cursor-not-allowed"
      : "bg-transparent text-black border-black hover:bg-black hover:text-white active:bg-gray-800 disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed",
    ghost: darkMode
      ? "bg-transparent text-white border-transparent hover:bg-white/10 active:bg-white/20 disabled:text-gray-600"
      : "bg-transparent text-black border-transparent hover:bg-gray-100 active:bg-gray-200 disabled:text-gray-300"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
