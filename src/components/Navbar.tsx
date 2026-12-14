import { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Terminal, Mail, Menu, X, Sun, Moon, FileDown, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { cn } from '../utils/cn';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const t = UI_STRINGS[lang].nav;
  const data = getPortfolioData(lang);
  const isHome = location.pathname === '/';

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      e.preventDefault();
      navigate(`/#${id}`);
    }
  };

  const navItems = useMemo(
    () => [
      { id: 'overview', label: t.overview },
      { id: 'projects', label: t.projects },
      { id: 'experience', label: t.experience },
      { id: 'skills', label: t.skills },
      { id: 'certifications', label: t.certifications },
      { id: 'pipeline', label: t.lab },
    ],
    [t]
  );

  const sectionIds = useMemo(() => [...navItems.map((item) => item.id), 'terminal', 'contact'], [navItems]);
  const activeSection = useScrollSpy(sectionIds);
  const isLabActive = activeSection === 'pipeline' || activeSection === 'terminal';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800/80 bg-white/90 dark:bg-brand-bg/85 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <a
          href="/#overview"
          onClick={(e) => handleSectionLink(e, 'overview')}
          aria-label={`Voltar ao início - ${data.profile.name}`}
          className="flex items-center space-x-3 group shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-900 dark:text-slate-100 tracking-tight text-sm sm:text-base">
                guilherme<span className="text-emerald-600 dark:text-emerald-400">.sre</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse motion-reduce:animate-none mr-1.5" />
                ONLINE
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono hidden sm:block">
              devops • sre • cloud &amp; on-prem
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center space-x-1 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = isHome
              ? item.id === 'pipeline'
                ? isLabActive
                : activeSection === item.id
              : item.id === 'projects' && location.pathname.startsWith('/projetos/');
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionLink(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'px-3 py-2 rounded-lg transition-colors text-xs xl:text-sm',
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100/70 dark:hover:bg-slate-900/70'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden sm:flex items-center space-x-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            title={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            className="min-h-[44px] px-3 inline-flex items-center space-x-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 font-mono text-xs font-bold transition shadow-sm"
          >
            <Languages className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === 'pt' ? 'PT' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? t.lightMode : t.darkMode}
            title={darkMode ? t.lightMode : t.darkMode}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition shadow-sm"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={data.profile.resumePdf}
            download="curriculo-guilherme-souza.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label={t.downloadCv}
            className="hidden xl:inline-flex items-center space-x-1.5 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 transition"
          >
            <FileDown className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{t.cv}</span>
          </a>

          <a
            href="/#contact"
            onClick={(e) => handleSectionLink(e, 'contact')}
            className="inline-flex items-center space-x-1.5 min-h-[44px] px-4 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-sm shadow-emerald-500/20"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{t.contact}</span>
          </a>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center space-x-1.5 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            className="sm:hidden min-h-[44px] px-2.5 inline-flex items-center space-x-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs font-bold"
          >
            <Languages className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? t.lightMode : t.darkMode}
            className="sm:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-bg px-4 py-4 space-y-3"
        >
          <div className="flex flex-col space-y-1 text-sm">
            {navItems.map((item) => {
              const isActive = isHome
                ? item.id === 'pipeline'
                  ? isLabActive
                  : activeSection === item.id
                : item.id === 'projects' && location.pathname.startsWith('/projetos/');
              return (
                <a
                  key={item.id}
                  onClick={(e) => handleSectionLink(e, item.id)}
                  href={`/#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'min-h-[44px] px-3 flex items-center rounded-xl transition-colors',
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2.5">
            <a
              onClick={() => setMobileMenuOpen(false)}
              href={data.profile.resumePdf}
              download="curriculo-guilherme-souza.pdf"
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center space-x-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
            >
              <FileDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.downloadCv}</span>
            </a>
            <a
              onClick={() => setMobileMenuOpen(false)}
              href="#contact"
              className="min-h-[44px] inline-flex items-center justify-center space-x-1.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>{t.contact}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
