import { useState, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Github, Linkedin, Mail, Menu, X, Sun, Moon, Languages, BookOpen } from 'lucide-react';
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
  const isArticlesRoute = location.pathname === '/artigos' || location.pathname.startsWith('/projetos/');

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      e.preventDefault();
      navigate(`/#${id}`);
    }
  };

  const sectionLinks = useMemo(
    () => [
      { id: 'overview', label: t.overview },
      { id: 'experience', label: t.about },
      { id: 'projects', label: t.projects },
      { id: 'skills', label: t.skills },
    ],
    [t]
  );

  const sectionIds = useMemo(() => ['overview', 'experience', 'projects', 'skills', 'certifications'], []);
  const activeSection = useScrollSpy(sectionIds);

  return (
    <header className="sticky top-0 z-50 w-full bg-editorial-canvas/90 backdrop-blur-md border-b border-editorial-olive/10 transition-colors">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="/#overview"
          onClick={(e) => handleSectionLink(e, 'overview')}
          aria-label={`${data.profile.name} — ${t.overview}`}
          className="font-semibold text-editorial-ink tracking-tight text-lg sm:text-xl hover:opacity-80 transition shrink-0"
        >
          {data.profile.name}
        </a>

        {/* Center Editorial Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-1 lg:space-x-2 text-sm">
          {sectionLinks.map((item) => {
            const isActive =
              isHome &&
              (item.id === 'skills'
                ? activeSection === 'skills' || activeSection === 'certifications'
                : activeSection === item.id);

            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionLink(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'px-3.5 py-2 rounded-lg transition-colors',
                  isActive
                    ? 'text-editorial-ink font-semibold bg-editorial-accent/60 dark:bg-editorial-accent/15'
                    : 'text-editorial-muted hover:text-editorial-ink hover:bg-editorial-surface/70'
                )}
              >
                {item.label}
              </a>
            );
          })}

          <Link
            to="/artigos"
            aria-current={isArticlesRoute ? 'page' : undefined}
            className={cn(
              'inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg transition-colors',
              isArticlesRoute
                ? 'text-editorial-ink font-semibold bg-editorial-accent/70 dark:bg-editorial-accent/15'
                : 'text-editorial-muted hover:text-editorial-ink hover:bg-editorial-surface/70'
            )}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t.articles}</span>
          </Link>
        </nav>

        {/* Right Socials + Subtle Controls */}
        <div className="hidden md:flex items-center space-x-1.5">
          <a
            href={data.profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-editorial-ink hover:bg-editorial-surface/80 transition"
          >
            <Github className="w-[18px] h-[18px]" />
          </a>
          <a
            href={data.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-editorial-ink hover:bg-editorial-surface/80 transition"
          >
            <Linkedin className="w-[18px] h-[18px]" />
          </a>
          <a
            href={`mailto:${data.profile.email}`}
            aria-label={`Email: ${data.profile.email}`}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-editorial-ink hover:bg-editorial-surface/80 transition"
          >
            <Mail className="w-[18px] h-[18px]" />
          </a>

          <span aria-hidden="true" className="h-4 w-px bg-editorial-olive/20 mx-1" />

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            className="min-h-[38px] px-2.5 inline-flex items-center space-x-1 rounded-lg border border-editorial-olive/20 bg-editorial-surface/70 text-editorial-ink hover:border-editorial-olive/50 font-mono text-xs font-semibold transition"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? t.lightMode : t.darkMode}
            title={darkMode ? t.lightMode : t.darkMode}
            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/20 bg-editorial-surface/70 text-editorial-ink hover:border-editorial-olive/50 transition"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center space-x-1.5 md:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'}
            className="min-h-[44px] px-2.5 inline-flex items-center space-x-1 rounded-lg border border-editorial-olive/20 bg-editorial-surface text-editorial-ink font-mono text-xs font-semibold"
          >
            <span>{lang.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? t.lightMode : t.darkMode}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/20 bg-editorial-surface text-editorial-ink"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/25 bg-editorial-surface text-editorial-ink"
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
          className="md:hidden border-b border-editorial-olive/15 bg-editorial-surface px-5 py-4 space-y-2"
        >
          {sectionLinks.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleSectionLink(e, item.id)}
              className="min-h-[44px] px-3 flex items-center rounded-lg text-sm font-medium text-editorial-ink hover:bg-editorial-accent/50 transition"
            >
              {item.label}
            </a>
          ))}

          <Link
            to="/artigos"
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              'min-h-[44px] px-3 flex items-center space-x-2 rounded-lg text-sm font-semibold transition',
              isArticlesRoute
                ? 'bg-editorial-accent text-[#474306]'
                : 'text-editorial-ink hover:bg-editorial-accent/50'
            )}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.articles}</span>
          </Link>

          <div className="pt-3 mt-2 border-t border-editorial-olive/15 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/20 text-editorial-ink"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/20 text-editorial-ink"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${data.profile.email}`}
                aria-label="Email"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-editorial-olive/20 text-editorial-ink"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <a
              href={data.profile.resumePdf}
              download="curriculo-guilherme-souza.pdf"
              target="_blank"
              rel="noreferrer"
              className="editorial-btn editorial-btn-primary min-h-[44px] px-4 text-xs font-semibold"
            >
              {t.downloadCv}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
