
import React from 'react';
import { EXPERIMENTS } from '../siteData';
import { Language, ViewState } from '../types';

interface ExperimentsProps {
  lang: Language;
  darkMode?: boolean;
  onOpenEditor: () => void;
}

export const Experiments: React.FC<ExperimentsProps> = ({ lang, darkMode, onOpenEditor }) => {
  return (
    <div className="h-full flex flex-col p-8 overflow-y-auto">
      <div className={`border-b ${darkMode ? 'border-white' : 'border-black'} pb-4 mb-8`}>
        <h2 className="text-2xl font-bold uppercase tracking-tighter">EXPERIMENTS / SERIES</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {EXPERIMENTS.map((exp) => (
          <div key={exp.id} className={`border border-current p-4 flex flex-col group transition-all ${darkMode ? 'hover:bg-white hover:text-black' : 'hover:bg-black hover:text-white'}`}>
            <div className={`aspect-[4/3] mb-4 border border-current overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
              <img src={exp.image} alt={exp.title[lang]} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <h3 className="text-[10px] font-bold uppercase mb-1">{exp.title[lang]}</h3>
            <p className="text-[8px] uppercase opacity-60 mb-6">{exp.description[lang]}</p>
            {exp.id === 'exp3' && (
              <button 
                onClick={onOpenEditor}
                className={`mt-auto border border-current py-2 text-[8px] font-bold uppercase transition-all ${darkMode ? 'group-hover:bg-black group-hover:text-white' : 'group-hover:bg-white group-hover:text-black'}`}
              >
                OPEN AI TOOL
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
