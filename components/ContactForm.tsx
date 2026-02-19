
import React, { useState } from 'react';
import { Button } from './Button';
import { Language } from '../types';
import { TRANSLATIONS } from '../siteData';

interface ContactFormProps {
  lang: Language;
  darkMode?: boolean;
}

export const ContactForm: React.FC<ContactFormProps> = ({ lang, darkMode }) => {
  const [sent, setSent] = useState(false);
  const t = TRANSLATIONS[lang].contact;
  const borderColor = darkMode ? 'border-white' : 'border-black';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className={`p-8 border ${borderColor} h-full flex flex-col items-center justify-center text-center`}>
        <h2 className="text-2xl font-bold uppercase mb-4">{t.success}</h2>
        <Button darkMode={darkMode} onClick={() => setSent(false)}>OK</Button>
      </div>
    );
  }

  const inputClasses = `w-full p-3 border border-current focus:outline-none text-xs rounded-none bg-transparent ${
    darkMode 
      ? 'text-white focus:bg-white/5 placeholder:text-white/30' 
      : 'text-black focus:bg-gray-50 placeholder:text-black/30'
  }`;

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6 max-w-xl mx-auto h-full overflow-y-auto">
      <div className={`border-b ${borderColor} pb-4 mb-8`}>
        <h2 className="text-2xl font-bold uppercase">{t.title}</h2>
        <p className="text-[10px] uppercase opacity-60">eg@eugeniosantiago.com</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase">{t.name}</label>
          <input required type="text" className={inputClasses} />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold uppercase">{t.email}</label>
          <input required type="email" className={inputClasses} />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase">{t.subject}</label>
        <select className={`${inputClasses} appearance-none`}>
          <option value="" className={darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}>SELECT SUBJECT</option>
          <option className={darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}>PROJECT INQUIRY</option>
          <option className={darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}>SHOP ORDER ISSUE</option>
          <option className={darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}>PRESS / INTERVIEW</option>
          <option className={darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}>OTHER</option>
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase">{t.message}</label>
        <textarea required rows={5} className={`${inputClasses} resize-none`} />
      </div>

      <Button darkMode={darkMode} type="submit" className="w-full py-4 text-sm">{t.send}</Button>
    </form>
  );
};
