
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { ViewState, Project, Language } from './types';
import { PROJECTS, QUOTES, TRANSLATIONS } from './siteData';
import { ProjectCarousel } from './components/ProjectCarousel';
import { Shop } from './components/Shop';
import { GeminiEditor } from './components/GeminiEditor';
import { ContactForm } from './components/ContactForm';
import { Experiments } from './components/Experiments';

const LogoIG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LogoFB = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const LogoBe = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
    <path d="M9 12c2 0 4-1 4-3s-2-3-4-3H5v6h4zM9 18c2.5 0 5-1.5 5-4s-2.5-4-5-4H5v8h4z"></path>
    <path d="M17 12h5"></path>
  </svg>
);

const LogoWA = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.3 8.38 8.38 0 0 1 3.8.9L22 2l-1.5 5.5Z"/>
  </svg>
);

const LogoLI = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const ScrambledNavItem: React.FC<{ label: string; active: boolean; onClick: () => void; darkMode?: boolean }> = ({ label, active, onClick, darkMode }) => {
  const [displayText, setDisplayText] = useState(label);
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  const scramble = useCallback(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        label
          .split("")
          .map((char, index) => {
            if (index < iteration) return label[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iteration >= label.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [label]);

  useEffect(() => {
    setDisplayText(label);
    const stopScramble = scramble();
    return () => stopScramble();
  }, [label, scramble]);

  const activeClass = darkMode
    ? 'bg-white text-black'
    : 'bg-black text-white';
  const hoverClass = darkMode
    ? 'hover:bg-white hover:text-black'
    : 'hover:bg-black hover:text-white';

  return (
    <button
      onClick={onClick}
      onMouseEnter={scramble}
      className={`p-3 border-r border-current text-[10px] font-bold transition-all uppercase tracking-tighter w-full h-full flex items-center justify-center ${hoverClass} ${active ? activeClass : ''}`}
    >
      {displayText}
    </button>
  );
};

// INFO page sub-sections data
const SKILLS = ['Product Design', 'Visual Arts', 'Photography', 'Furniture Design', 'Digital Art', 'Generative Art', 'Art Direction', 'Brand Identity'];
const SERVICES = ['Creative Direction', 'Visual Identity Systems', 'Editorial Design', 'Exhibition Design', 'Product Photography', 'Concept Development', 'Spatial Design', 'Digital Experiences'];
const CLIENTS = ['Adidas', 'Bauhaus Archive', 'KW Institute', 'Vitra', 'Monocle', 'Wallpaper*', 'Gestalten', 'Bureau Borsche'];
const TIMELINE = [
  { year: '2024–NOW', label: 'Independent Practice, Berlin' },
  { year: '2020–2024', label: 'Senior Designer, Studio Feixen' },
  { year: '2017–2020', label: 'Art Director, Bureau Borsche' },
  { year: '2014–2017', label: 'Designer, Gestalten' },
  { year: '2014', label: 'BA Product Design, UdK Berlin' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.WORK);
  const [prevView, setPrevView] = useState<ViewState | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project>(PROJECTS[0]);
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<Language>('EN');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTag, setActiveTag] = useState<string>('ALL');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewTransition, setViewTransition] = useState(true);

  const t = TRANSLATIONS[lang];
  const quote = useMemo(() => QUOTES[Math.floor(Math.random() * QUOTES.length)], []);

  const borderColor = darkMode ? 'border-white' : 'border-black';

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    PROJECTS.forEach(p => p.tags.forEach(tag => tags.add(tag)));
    return ['ALL', ...Array.from(tags).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTag === 'ALL') return PROJECTS;
    return PROJECTS.filter(p => p.tags.includes(activeTag));
  }, [activeTag]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const switchView = useCallback((view: ViewState) => {
    if (view === currentView) return;
    setViewTransition(false);
    setTimeout(() => {
      setPrevView(currentView);
      setCurrentView(view);
      setViewTransition(true);
      setMobileMenuOpen(false);
    }, 150);
  }, [currentView]);

  const formatTime = (date: Date) => {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    const h = date.getHours().toString().padStart(2, '0');
    const min = date.getMinutes().toString().padStart(2, '0');
    return `${d}.${m}.${y} ${h}:${min}`;
  };

  const navItems = [
    { label: t.nav.info, view: ViewState.INFO },
    { label: t.nav.work, view: ViewState.WORK },
    { label: t.nav.trials, view: ViewState.TRIALS },
    { label: t.nav.shop, view: ViewState.SHOP },
    { label: t.nav.contact, view: ViewState.CONTACT },
  ];

  const renderMainContent = () => {
    switch (currentView) {
      case ViewState.WORK:
        return <ProjectCarousel images={selectedProject.images} darkMode={darkMode} />;
      case ViewState.SHOP:
        return <Shop lang={lang} darkMode={darkMode} />;
      case ViewState.TRIALS:
        return <Experiments lang={lang} darkMode={darkMode} onOpenEditor={() => switchView(ViewState.GEMINI_EDITOR)} />;
      case ViewState.GEMINI_EDITOR:
        return <GeminiEditor darkMode={darkMode} />;
      case ViewState.INFO:
        return (
          <div className="p-8 md:p-12 h-full overflow-y-auto">
            <div className="max-w-2xl mx-auto">
              {/* Hero */}
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-bold uppercase mb-8 leading-[0.9] tracking-tight">THE<br/>PRACTICE</h2>
                <p className="text-[10px] uppercase leading-[2] tracking-[0.15em] text-justify opacity-80">
                  {t.bio}
                </p>
              </div>

              {/* Quick Facts */}
              <div className={`border-t ${borderColor} pt-8 mb-12 grid grid-cols-2 md:grid-cols-4 gap-6`}>
                <div>
                  <h4 className="text-[8px] font-bold opacity-40 mb-2 uppercase tracking-widest">Base</h4>
                  <p className="text-[11px] font-bold">BERLIN, DE</p>
                </div>
                <div>
                  <h4 className="text-[8px] font-bold opacity-40 mb-2 uppercase tracking-widest">Founded</h4>
                  <p className="text-[11px] font-bold">2014</p>
                </div>
                <div>
                  <h4 className="text-[8px] font-bold opacity-40 mb-2 uppercase tracking-widest">Focus</h4>
                  <p className="text-[11px] font-bold">INTERDISCIPLINARY</p>
                </div>
                <div>
                  <h4 className="text-[8px] font-bold opacity-40 mb-2 uppercase tracking-widest">Status</h4>
                  <p className="text-[11px] font-bold text-green-600">AVAILABLE</p>
                </div>
              </div>

              {/* Skills & Services */}
              <div className={`border-t ${borderColor} pt-8 mb-12 grid grid-cols-1 md:grid-cols-2 gap-12`}>
                <div>
                  <h3 className="text-[10px] font-bold uppercase mb-6 tracking-[0.2em] opacity-50">DISCIPLINES</h3>
                  <div className="flex flex-wrap gap-2">
                    {SKILLS.map(s => (
                      <span key={s} className={`text-[9px] font-bold uppercase px-3 py-1.5 border ${borderColor} tracking-tight`}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-[10px] font-bold uppercase mb-6 tracking-[0.2em] opacity-50">SERVICES</h3>
                  <ul className="space-y-2">
                    {SERVICES.map((s, i) => (
                      <li key={s} className="text-[9px] font-bold uppercase tracking-tight flex items-center gap-3 opacity-70">
                        <span className="opacity-30 text-[8px] w-4">{String(i + 1).padStart(2, '0')}</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Timeline */}
              <div className={`border-t ${borderColor} pt-8 mb-12`}>
                <h3 className="text-[10px] font-bold uppercase mb-6 tracking-[0.2em] opacity-50">TIMELINE</h3>
                <div className="space-y-0">
                  {TIMELINE.map((item, i) => (
                    <div key={i} className={`flex gap-6 py-3 ${i < TIMELINE.length - 1 ? `border-b ${darkMode ? 'border-white/10' : 'border-black/10'}` : ''}`}>
                      <span className="text-[10px] font-bold w-24 shrink-0 opacity-40">{item.year}</span>
                      <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Clients */}
              <div className={`border-t ${borderColor} pt-8 mb-12`}>
                <h3 className="text-[10px] font-bold uppercase mb-6 tracking-[0.2em] opacity-50">SELECTED CLIENTS</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {CLIENTS.map(c => (
                    <div key={c} className={`border ${darkMode ? 'border-white/10' : 'border-black/10'} p-4 flex items-center justify-center`}>
                      <span className="text-[10px] font-bold uppercase tracking-tight opacity-60">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case ViewState.CONTACT:
        return <ContactForm lang={lang} darkMode={darkMode} />;
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'bg-[#0a0a0a] text-white' : 'bg-white text-black'}`}>
      
      <div className={`m-2 md:m-4 flex-grow flex flex-col border ${borderColor}`}>
        
        {/* HEADER */}
        <header className={`grid grid-cols-12 border-b ${borderColor}`}>
          <div className={`col-span-8 md:col-span-7 py-3 px-4 md:px-6 border-r ${borderColor} font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-sm md:text-lg flex items-center justify-between`}>
            <span>EUGENIO SANTIAGO</span>
            <div className="hidden md:flex gap-3 text-[9px] tracking-normal font-normal">
              {(['EN', 'PT', 'DE', 'ES', 'IT'] as Language[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`hover:underline ${lang === l ? 'underline font-bold' : 'opacity-40'}`}>{l}</button>
              ))}
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:grid col-span-5 grid-cols-6 h-full">
            {navItems.map((item) => (
              <ScrambledNavItem 
                key={item.view} 
                label={item.label} 
                active={currentView === item.view} 
                onClick={() => switchView(item.view)}
                darkMode={darkMode}
              />
            ))}
            <div className="flex items-center justify-center gap-2 p-1">
               <button onClick={() => setDarkMode(false)} title="Light" className={`w-2.5 h-2.5 rounded-full border ${darkMode ? 'border-white opacity-40' : 'border-black bg-black'}`} />
               <button onClick={() => setDarkMode(true)} title="Dark" className={`w-2.5 h-2.5 rounded-full border ${darkMode ? 'border-white bg-white' : 'border-black opacity-40'}`} />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className={`col-span-4 md:hidden flex items-center justify-end px-4 gap-3`}>
            <div className="flex gap-2">
              <button onClick={() => setDarkMode(false)} title="Light" className={`w-2 h-2 rounded-full border ${darkMode ? 'border-white opacity-40' : 'border-black bg-black'}`} />
              <button onClick={() => setDarkMode(true)} title="Dark" className={`w-2 h-2 rounded-full border ${darkMode ? 'border-white bg-white' : 'border-black opacity-40'}`} />
            </div>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex flex-col gap-1 p-2"
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-[1.5px] transition-all duration-300 ${darkMode ? 'bg-white' : 'bg-black'} ${mobileMenuOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
              <span className={`block w-5 h-[1.5px] transition-all duration-300 ${darkMode ? 'bg-white' : 'bg-black'} ${mobileMenuOpen ? '-rotate-45 -translate-y-[2px]' : ''}`} />
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-b ${borderColor} ${darkMode ? 'bg-[#0a0a0a]' : 'bg-white'}`}>
            <div className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => switchView(item.view)}
                  className={`px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.2em] border-b ${darkMode ? 'border-white/10' : 'border-black/10'} transition-all ${
                    currentView === item.view 
                      ? (darkMode ? 'bg-white text-black' : 'bg-black text-white') 
                      : (darkMode ? 'hover:bg-white/5' : 'hover:bg-black/5')
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex gap-3 px-6 py-4 text-[9px] tracking-normal font-normal">
                {(['EN', 'PT', 'DE', 'ES', 'IT'] as Language[]).map(l => (
                  <button key={l} onClick={() => setLang(l)} className={`hover:underline ${lang === l ? 'underline font-bold' : 'opacity-40'}`}>{l}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TICKER / BANNER */}
        <div className={`grid grid-cols-12 border-b ${borderColor} h-10 md:h-12 bg-transparent`}>
          <div className={`col-span-12 md:col-span-7 md:border-r ${borderColor} px-4 md:px-6 flex items-center text-[8px] md:text-[9px] uppercase tracking-wider gap-4 overflow-hidden`}>
            <span className="whitespace-nowrap font-bold">:: BERLIN {formatTime(currentTime)} ::</span>
            <div className="flex-grow relative overflow-hidden h-full flex items-center">
              <div className="animate-marquee whitespace-nowrap">
                {quote} &nbsp; • &nbsp; {quote}
              </div>
            </div>
          </div>
          <div className="hidden md:flex col-span-5 px-6 items-center justify-start text-[9px] font-bold uppercase tracking-tight h-full">
            {t.available}
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="flex-grow grid grid-cols-12 overflow-hidden">
          
          <div className={`col-span-12 md:col-span-7 md:border-r ${borderColor} min-h-[400px] md:min-h-[500px] flex flex-col transition-opacity duration-300 ${viewTransition ? 'opacity-100' : 'opacity-0'}`}>
            {renderMainContent()}
          </div>

          <div className={`col-span-12 md:col-span-5 grid grid-cols-1 lg:grid-cols-2 h-full overflow-y-auto ${currentView !== ViewState.WORK ? 'hidden md:grid' : ''}`}>
            
            <div className={`border-r ${borderColor} p-6 flex flex-col gap-12`}>
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-4 border-b ${borderColor} pb-1`}>{t.meta.filter}</h3>
                <ul className="text-[9px] font-bold space-y-2">
                  {availableTags.map(tag => (
                    <li 
                      key={tag} 
                      onClick={() => setActiveTag(tag)}
                      className={`cursor-pointer transition-all hover:line-through uppercase ${activeTag === tag ? 'opacity-100 line-through' : 'opacity-40'}`}
                    >
                      {tag === 'ALL' ? 'ALL WORKS' : tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-4 border-b ${borderColor} pb-1`}>{t.meta.index}</h3>
                <div className="flex flex-col gap-1">
                  {filteredProjects.map(p => (
                    <button 
                      key={p.id} 
                      onClick={() => { setSelectedProject(p); switchView(ViewState.WORK); }}
                      className={`text-left text-[9px] font-bold p-2 border ${borderColor} transition-all ${
                        selectedProject.id === p.id 
                          ? (darkMode ? 'bg-white text-black' : 'bg-black text-white') 
                          : (darkMode ? 'hover:bg-white/10' : 'hover:bg-gray-50')
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                  {filteredProjects.length === 0 && (
                    <p className="text-[8px] uppercase opacity-40 p-2">No projects found</p>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 flex flex-col gap-8">
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-4 border-b ${borderColor} pb-1`}>{t.meta.context}</h3>
                <p className="text-[10px] leading-loose uppercase tracking-tight">
                  {selectedProject.description[lang]}
                </p>
              </div>
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-2 border-b ${borderColor} pb-1`}>{t.meta.timeline}</h3>
                <p className="text-[10px] font-bold">{selectedProject.date}</p>
                <p className="text-[9px] opacity-40 uppercase mt-1">{selectedProject.category}</p>
              </div>
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-2 border-b ${borderColor} pb-1`}>TAGS</h3>
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className={`text-[8px] font-bold uppercase px-2 py-1 border ${darkMode ? 'border-white/20' : 'border-black/20'}`}>{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className={`text-[10px] font-bold uppercase mb-4 border-b ${borderColor} pb-1`}>{t.meta.network}</h3>
                <div className="flex flex-wrap gap-5 pt-2">
                  <a href="https://wa.me/4917656713562" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all scale-110" title="WhatsApp"><LogoWA /></a>
                  <a href="https://instagram.com/eugeniosanttiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all scale-110" title="Instagram"><LogoIG /></a>
                  <a href="https://www.behance.net/EugenioSantiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all scale-110" title="Behance"><LogoBe /></a>
                  <a href="https://facebook.com/eugeniosanttiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all scale-110" title="Facebook"><LogoFB /></a>
                  <a href="https://linkedin.com/in/eugeniosantiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all scale-110" title="LinkedIn"><LogoLI /></a>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <footer className={`border-t ${borderColor} shrink-0`}>
          <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-12">
            <div className="px-4 md:px-6 py-3 flex items-center justify-center md:justify-start gap-5">
              <a href="https://instagram.com/eugeniosanttiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all" title="Instagram"><LogoIG /></a>
              <a href="https://www.behance.net/EugenioSantiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all" title="Behance"><LogoBe /></a>
              <a href="https://wa.me/4917656713562" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all" title="WhatsApp"><LogoWA /></a>
              <a href="https://linkedin.com/in/eugeniosantiago" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-all" title="LinkedIn"><LogoLI /></a>
            </div>
            <div className="px-4 md:px-6 py-3 flex items-center justify-center text-[8px] font-bold uppercase tracking-[0.2em]">
              <span className="mr-2 text-xs">©</span> {t.footer} {new Date().getFullYear()}
            </div>
            <div className="px-4 md:px-6 py-3 flex items-center justify-center md:justify-end text-[8px] uppercase tracking-wider opacity-40">
              eg@eugeniosantiago.com
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
