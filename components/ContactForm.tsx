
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="p-8 border border-black h-full flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold uppercase mb-4">{t.success}</h2>
        <Button onClick={() => setSent(false)}>OK</Button>
      </div>
    );
  }

  const inputClasses = `w-full p-3 border border-current focus:bg-gray-50 focus:text-black focus:outline-none text-xs rounded-none bg-transparent ${darkMode ? 'text-white' : 'text-black'}`;

  return (
    <form onSubmit={handleSubmit} className="p-8 space-y-6 max-w-xl mx-auto h-full overflow-y-auto">
      <div className="border-b border-current pb-4 mb-8">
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
          <option value="" className="text-black">SELECT SUBJECT</option>
          <option className="text-black">PROJECT INQUIRY</option>
          <option className="text-black">SHOP ORDER ISSUE</option>
          <option className="text-black">PRESS / INTERVIEW</option>
          <option className="text-black">OTHER</option>
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold uppercase">{t.message}</label>
        <textarea required rows={5} className={`${inputClasses} resize-none`} />
      </div>

      <Button type="submit" className="w-full py-4 text-sm">{t.send}</Button>
    </form>
  );
};
