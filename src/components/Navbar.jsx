import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isProjectsPage = location.pathname === '/projects';
  const { language, toggleLanguage, t } = useLanguage();

  const navItems = [
    { label: t({ id: 'Tentang', en: 'About' }), id: 'about' },
    { label: t({ id: 'Keahlian', en: 'Skills' }), id: 'skills' },
    { label: t({ id: 'Pengalaman', en: 'Experience' }), id: 'experience' },
    { label: t({ id: 'Proyek', en: 'Projects' }), id: 'projects' },
    { label: t({ id: 'Pendidikan', en: 'Education' }), id: 'more' }
  ];

  const mobileNavItems = [
    ...navItems,
    { label: t({ id: 'Kontak', en: 'Contact' }), id: 'contact' }
  ];

  const getLinkHref = (id) => {
    if (isProjectsPage) {
      return `/#${id}`;
    }
    return `#${id}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-[rgba(253,253,251,0.82)] backdrop-blur-[10px] border-b border-border-custom">
      <div className="max-w-[1120px] mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="font-heading font-bold text-lg flex items-center gap-2">Rahmad Hidayad</Link>
        <ul className="hidden md:flex gap-8 list-none">
          {navItems.map((item) => (
            <li key={item.id}>
              <a 
                href={getLinkHref(item.id)} 
                className="text-[14px] font-medium text-ink-soft relative py-1 transition-colors duration-200 hover:text-blue after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[2px] after:bg-yellow after:transition-all after:duration-250 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="hidden md:flex items-center gap-4">
          {/* Language Toggle - Slider with both flags */}
          <button
            onClick={toggleLanguage}
            className="relative inline-flex h-9 w-40 items-center rounded-full bg-white-soft border border-border-custom transition-all duration-300 hover:border-blue"
            aria-label="Switch language"
            title={language === 'en' ? 'Beralih ke Bahasa Indonesia' : 'Switch to English'}
            role="switch"
            aria-checked={language === 'en'}
          >
            {/* Left flag - Indonesian (active when language === 'id')} */}
            <span className={`absolute left-2 flex items-center justify-center w-5 h-5 transition-all duration-300 ${language === 'id' ? 'opacity-100 scale-100' : 'opacity-50 scale-90'}`}>
              <svg width="18" height="13.5" viewBox="0 0 18 13.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="18" height="13.5" rx="1.5" fill="#F5F5F5"/>
                <rect width="18" height="6.75" rx="1.5" fill="#DC1F26"/>
                <rect y="6.75" width="18" height="6.75" fill="white"/>
              </svg>
            </span>
            
            {/* Right flag - English (active when language === 'en')} */}
            <span className={`absolute right-2 flex items-center justify-center w-5 h-5 transition-all duration-300 ${language === 'en' ? 'opacity-100 scale-100' : 'opacity-50 scale-90'}`}>
              <svg width="18" height="13.5" viewBox="0 0 18 13.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="18" height="13.5" rx="1.5" fill="#012169"/>
                <path d="M0 0L18 13.5M18 0L0 13.5" stroke="white" strokeWidth="2.2"/>
                <path d="M0 0L18 13.5M18 0L0 13.5" stroke="#C8102E" strokeWidth="1.3"/>
                <path d="M9 0V13.5M0 6.75H18" stroke="white" strokeWidth="3.8"/>
                <path d="M9 0V13.5M0 6.75H18" stroke="#C8102E" strokeWidth="2.2"/>
              </svg>
            </span>
            
            {/* Slider knob */}
            <span
              className={`inline-block h-6 w-11 transform rounded-full bg-blue shadow-sm transition-transform duration-300 ease-in-out ${language === 'en' ? 'translate-x-[104px]' : 'translate-x-[2px]'}`}
              aria-hidden="true"
            />
          </button>
          
          <a 
            href={isProjectsPage ? '/#contact' : '#contact'} 
            className="text-[13px] font-semibold py-[9px] px-[18px] rounded-full bg-ink text-white transition-all duration-200 hover:bg-blue hover:-translate-y-[1px]"
          >
            {t({ id: 'Hubungi Saya', en: 'Contact Me' })}
          </a>
        </div>
        <button 
          className="md:hidden flex flex-col gap-1 bg-transparent border-none cursor-pointer p-1.5 focus-visible:outline-2 focus-visible:outline-blue focus-visible:outline-offset-4 focus-visible:rounded"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Buka menu"
        >
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]"></span>
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]"></span>
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]"></span>
        </button>
      </div>
      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-[60px] left-0 right-0 bg-white border-b border-border-custom px-8 py-5 flex-col gap-4 z-[99] shadow-custom ${isOpen ? 'flex' : 'hidden'}`}>
        {mobileNavItems.map((item) => (
          <a 
            key={item.id} 
            href={getLinkHref(item.id)} 
            className="text-[15px] font-medium text-ink-soft"
            onClick={() => setIsOpen(false)}
          >
            {item.label}
          </a>
        ))}
        {/* Mobile Language Switcher - Slider with both flags */}
        <button
          onClick={() => {
            toggleLanguage();
            setIsOpen(false);
          }}
          className="relative inline-flex h-9 w-40 items-center rounded-full bg-white-soft border border-border-custom transition-all duration-300 hover:border-blue"
          aria-label="Switch language"
        >
          {/* Left flag - Indonesian */}
          <span className={`absolute left-2 flex items-center justify-center w-5 h-5 transition-all duration-300 ${language === 'id' ? 'opacity-100 scale-100' : 'opacity-50 scale-90'}`}>
            <svg width="18" height="13.5" viewBox="0 0 18 13.5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="18" height="13.5" rx="1.5" fill="#F5F5F5"/>
              <rect width="18" height="6.75" rx="1.5" fill="#DC1F26"/>
              <rect y="6.75" width="18" height="6.75" fill="white"/>
            </svg>
          </span>
          
          {/* Right flag - English */}
          <span className={`absolute right-2 flex items-center justify-center w-5 h-5 transition-all duration-300 ${language === 'en' ? 'opacity-100 scale-100' : 'opacity-50 scale-90'}`}>
            <svg width="18" height="13.5" viewBox="0 0 18 13.5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="18" height="13.5" rx="1.5" fill="#012169"/>
              <path d="M0 0L18 13.5M18 0L0 13.5" stroke="white" strokeWidth="2.2"/>
              <path d="M0 0L18 13.5M18 0L0 13.5" stroke="#C8102E" strokeWidth="1.3"/>
              <path d="M9 0V13.5M0 6.75H18" stroke="white" strokeWidth="3.8"/>
              <path d="M9 0V13.5M0 6.75H18" stroke="#C8102E" strokeWidth="2.2"/>
            </svg>
          </span>
          
          {/* Slider knob */}
          <span
            className={`inline-block h-6 w-11 transform rounded-full bg-blue shadow-sm transition-transform duration-300 ease-in-out ${language === 'en' ? 'translate-x-[104px]' : 'translate-x-[2px]'}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
