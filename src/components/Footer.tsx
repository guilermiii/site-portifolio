import { Link } from 'react-router-dom';
import { ArrowUp, Check, Copy, Github, Linkedin, FileDown, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

export default function Footer() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].footer;
  const nav = UI_STRINGS[lang].nav;
  const data = getPortfolioData(lang);
  const { copied, copy } = useCopyToClipboard();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-editorial-olive/15 bg-editorial-canvas text-editorial-muted py-8 transition-colors">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-xs sm:text-sm">
        <div className="text-center md:text-left">
          <span className="font-semibold text-editorial-ink">{data.profile.name}</span>
          <span className="mx-2 text-editorial-olive/50">•</span>
          <span>
            © {new Date().getFullYear()} {t.rights}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => copy(data.profile.email)}
            aria-label={lang === 'en' ? 'Copy email address' : 'Copiar endereço de e-mail'}
            className="min-h-[36px] inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md border border-editorial-olive/25 bg-editorial-surface hover:border-editorial-olive text-editorial-ink transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-editorial-emerald" />
                <span>{lang === 'en' ? 'Email copied!' : 'E-mail copiado!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-editorial-olive" />
                <span>{data.profile.email}</span>
              </>
            )}
          </button>

          <Link to="/artigos" className="hover:text-editorial-ink transition font-medium">
            {nav.articles}
          </Link>

          <a
            href={data.profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1 hover:text-editorial-ink transition"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={data.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1 hover:text-editorial-ink transition"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href={data.profile.credly}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1 hover:text-editorial-ink transition"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Credly</span>
          </a>

          <a
            href={data.profile.resumePdf}
            download="curriculo-guilherme-souza.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-1 hover:text-editorial-ink transition"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t.backToTop}
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md border border-editorial-olive/25 bg-editorial-surface hover:border-editorial-olive text-editorial-ink transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
