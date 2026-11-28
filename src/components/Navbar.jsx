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
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="relative inline-flex h-8 w-20 items-center rounded-full bg-white-soft border border-border-custom transition-all duration-300 hover:border-blue"
            aria-label="Switch language"
            title={language === 'en' ? 'Beralih ke Bahasa Indonesia' : 'Switch to English'}
            role="switch"
            aria-checked={language === 'en'}
          >
            <span 
              className={`absolute left-1.5 text-[10px] font-semibold font-mono transition-all duration-300 ${language === 'en' ? 'text-blue' : 'text-ink-faint'}`}
            >
              ID
            </span>
            <span 
              className={`absolute right-1.5 text-[10px] font-semibold font-mono transition-all duration-300 ${language === 'en' ? 'text-ink-faint' : 'text-blue'}`}
            >
              EN
            </span>
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-blue shadow-sm transition-transform duration-300 ease-in-out ${language === 'en' ? 'translate-x-9' : 'translate-x-0'}`}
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
        {/* Mobile Language Switcher */}
        <button
          onClick={() => {
            toggleLanguage();
            setIsOpen(false);
          }}
          className="flex items-center justify-between w-full px-2 py-2 text-[14px] font-medium text-ink-soft"
        >
          <span className={`flex items-center gap-2 ${language === 'en' ? 'text-blue' : 'text-ink-faint'}`}>
            <span className="text-[10px] font-mono font-semibold">ID</span>
            <span>Bahasa Indonesia</span>
          </span>
          <span className={`flex items-center gap-2 ${language === 'en' ? 'text-ink-faint' : 'text-blue'}`}>
            <span>English</span>
            <span className="text-[10px] font-mono font-semibold">EN</span>
          </span>
          <span
            className={`relative inline-flex h-6 w-11 items-center rounded-full bg-white-soft border border-border-custom transition-all duration-300 ${language === 'en' ? 'bg-blue border-blue' : ''}`}
            aria-hidden="true"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-blue shadow-sm transition-transform duration-300 ease-in-out ${language === 'en' ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
