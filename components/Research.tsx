
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../siteData';

interface ResearchProps {
  lang: Language;
  darkMode?: boolean;
}

export const Research: React.FC<ResearchProps> = ({ lang, darkMode }) => {
  const r = TRANSLATIONS[lang].research;
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      {/* Header */}
      <div className={`px-8 py-6 border-b ${darkMode ? 'border-white' : 'border-black'} flex items-center justify-between`}>
        <div>
          <h2 className="text-2xl font-bold uppercase tracking-tighter leading-none">{r.title}</h2>
          <p className="text-[9px] uppercase tracking-[0.3em] opacity-50 mt-1">{r.institution}</p>
        </div>
        <div className={`w-3 h-3 rounded-full ${darkMode ? 'bg-white' : 'bg-black'} animate-pulse`} />
      </div>

      <div className="flex-grow p-8 space-y-10">
        {/* Thesis */}
        <section>
          <h3 className={`text-[10px] font-bold uppercase mb-4 border-b pb-1 ${darkMode ? 'border-white' : 'border-black'}`}>
            {r.thesisLabel}
          </h3>
          <p className="text-[13px] font-bold uppercase leading-relaxed tracking-tight">
            {showOriginal ? r.thesisTitleOriginal : r.thesisTitle}
          </p>
          {lang !== 'PT' && (
            <button
              onClick={() => setShowOriginal(!showOriginal)}
              className="text-[8px] uppercase tracking-[0.2em] opacity-40 hover:opacity-100 mt-2 underline transition-opacity"
            >
              {showOriginal ? `[${lang}]` : '[PT — ORIGINAL]'}
            </button>
          )}
        </section>

        {/* Abstract */}
        <section>
          <h3 className={`text-[10px] font-bold uppercase mb-4 border-b pb-1 ${darkMode ? 'border-white' : 'border-black'}`}>
            ABSTRACT
          </h3>
          <p className="text-[10px] uppercase leading-[2] tracking-wide text-justify">
            {r.abstract}
          </p>
        </section>

        {/* Research Areas */}
        <section>
          <h3 className={`text-[10px] font-bold uppercase mb-4 border-b pb-1 ${darkMode ? 'border-white' : 'border-black'}`}>
            {r.areasLabel}
          </h3>
          <div className="flex flex-wrap gap-2">
            {r.areas.map((area: string, i: number) => (
              <span
                key={i}
                className={`text-[9px] font-bold uppercase tracking-tight px-3 py-1.5 border transition-all hover:scale-105 ${
                  darkMode
                    ? 'border-white hover:bg-white hover:text-black'
                    : 'border-black hover:bg-black hover:text-white'
                }`}
              >
                {area}
              </span>
            ))}
          </div>
        </section>

        {/* Teaching */}
        <section>
          <h3 className={`text-[10px] font-bold uppercase mb-4 border-b pb-1 ${darkMode ? 'border-white' : 'border-black'}`}>
            {r.teachingLabel}
          </h3>
          <p className="text-[10px] uppercase leading-[2] tracking-wide">
            {r.teaching}
          </p>
        </section>

        {/* Professional Practice */}
        <section>
          <h3 className={`text-[10px] font-bold uppercase mb-4 border-b pb-1 ${darkMode ? 'border-white' : 'border-black'}`}>
            {r.practiceLabel}
          </h3>
          <p className="text-[10px] uppercase leading-[2] tracking-wide">
            {r.practice}
          </p>
        </section>

        {/* Keywords */}
        <section className={`border-t pt-6 ${darkMode ? 'border-white' : 'border-black'}`}>
          <h3 className="text-[10px] font-bold uppercase mb-3 opacity-50">
            {r.keywordsLabel}
          </h3>
          <p className="text-[9px] uppercase tracking-[0.15em] opacity-60 leading-relaxed">
            {r.keywords.join(' • ')}
          </p>
        </section>
      </div>
    </div>
  );
};
