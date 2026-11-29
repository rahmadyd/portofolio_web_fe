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
    if (isProjectsPage) return `/#${id}`;
    return `#${id}`;
  };

  /* Segmented pill — reusable */
  const LangPill = () => (
    <button
      onClick={toggleLanguage}
      className="inline-flex h-9 items-center rounded-full bg-white-soft border border-border-custom p-1 gap-0.5 transition-all duration-200 hover:border-blue"
      aria-label="Switch language"
      title={language === 'en' ? 'Beralih ke Bahasa Indonesia' : 'Switch to English'}
    >
      <span
        className={`px-3.5 py-1 rounded-full text-[13px] font-semibold transition-all duration-200 ${
          language === 'id' ? 'bg-blue text-white shadow-sm' : 'text-ink-faint hover:text-ink'
        }`}
      >
        ID
      </span>
      <span
        className={`px-3.5 py-1 rounded-full text-[13px] font-semibold transition-all duration-200 ${
          language === 'en' ? 'bg-blue text-white shadow-sm' : 'text-ink-faint hover:text-ink'
        }`}
      >
        EN
      </span>
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-[rgba(253,253,251,0.82)] backdrop-blur-[10px] border-b border-border-custom">
      <div className="max-w-[1120px] mx-auto px-8 py-4 flex items-center justify-between">
        <Link to="/" className="font-heading font-bold text-lg flex items-center gap-2">Rahmad Hidayad</Link>

        {/* Desktop nav */}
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

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-4">
          <LangPill />
          <a
            href={isProjectsPage ? '/#contact' : '#contact'}
            className="text-[13px] font-semibold py-[9px] px-[18px] rounded-full bg-ink text-white transition-all duration-200 hover:bg-blue hover:-translate-y-[1px]"
          >
            {t({ id: 'Hubungi Saya', en: 'Contact Me' })}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1 bg-transparent border-none cursor-pointer p-1.5"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Buka menu"
        >
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]" />
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]" />
          <span className="w-[22px] h-[2px] bg-ink block rounded-[2px]" />
        </button>
      </div>

      {/* Mobile menu */}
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
        <div onClick={() => setIsOpen(false)}>
          <LangPill />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
