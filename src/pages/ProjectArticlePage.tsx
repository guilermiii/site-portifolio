import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Github,
  ExternalLink,
  BookOpen,
  FileWarning,
  Images,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getArticleBySlug, getArticles, type ArticleScreenshot } from '../data/articles';

interface LightboxState {
  items: ArticleScreenshot[];
  index: number;
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

export default function ProjectArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const articles = getArticles(lang);
  const article = slug ? getArticleBySlug(slug, lang) : undefined;
  const gallery = article?.gallery ?? [];

  const openLightbox = (items: ArticleScreenshot[], index = 0) => {
    setZoom(1);
    setLightbox({ items, index });
  };

  const closeLightbox = () => {
    setLightbox(null);
    setZoom(1);
  };

  const zoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  const resetZoom = () => setZoom(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLightbox(null);
    setZoom(1);
  }, [slug]);

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === '+' || e.key === '=') {
        zoomIn();
      } else if (e.key === '-') {
        zoomOut();
      } else if (e.key === '0') {
        resetZoom();
      } else if (e.key === 'ArrowRight' && lightbox.items.length > 1) {
        setZoom(1);
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      } else if (e.key === 'ArrowLeft' && lightbox.items.length > 1) {
        setZoom(1);
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox]);

  if (!article) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <FileWarning className="w-7 h-7" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'en' ? 'Article not found' : 'Artigo não encontrado'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang === 'en'
            ? 'The technical deep-dive you requested does not exist or has moved.'
            : 'O deep-dive técnico solicitado não foi encontrado ou foi movido.'}
        </p>
        <Link
          to="/#projects"
          className="min-h-[44px] inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'en' ? 'Back to Projects' : 'Voltar para Projetos'}</span>
        </Link>
      </section>
    );
  }

  const currentIdx = articles.findIndex((item) => item.slug === article.slug);
  const prevArticle = currentIdx > 0 ? articles[currentIdx - 1] : null;
  const nextArticle = currentIdx >= 0 && currentIdx < articles.length - 1 ? articles[currentIdx + 1] : null;
  const activeShot = lightbox ? lightbox.items[lightbox.index] : null;

  return (
    <article className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/#projects"
            className="min-h-[40px] inline-flex items-center space-x-2 text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Projects' : 'Voltar para Projetos'}</span>
          </Link>

          <span className="inline-flex items-center space-x-1.5 text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'TECHNICAL DEEP-DIVE' : 'ARTIGO TÉCNICO • DEEP-DIVE'}</span>
          </span>
        </div>

        {/* Article Header */}
        <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-sky-700 dark:text-sky-400 font-semibold uppercase tracking-wider">
              {article.category}
            </span>
            <span>•</span>
            <span className="inline-flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.date}</span>
            </span>
            <span>•</span>
            <span className="inline-flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readingTime}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.subtitle}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Repository Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={article.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>{article.repoLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {article.secondaryRepoUrl && article.secondaryRepoLabel && (
              <a
                href={article.secondaryRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition shadow-sm"
              >
                <Github className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{article.secondaryRepoLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Top Architecture Diagram (Clickable with Zoom) */}
        {article.diagramUrl && (
          <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 space-y-2.5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 px-1">
              <span>{lang === 'en' ? 'Architecture Diagram' : 'Diagrama de Arquitetura'}</span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() =>
                    openLightbox([
                      {
                        src: article.diagramUrl!,
                        title: article.diagramAlt ?? article.title,
                        caption: article.subtitle,
                      },
                    ])
                  }
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 transition"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Expand & Zoom' : 'Expandir & Zoom'}</span>
                </button>
                <a
                  href={article.diagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-slate-400 hover:text-white transition"
                >
                  <span>{lang === 'en' ? 'New tab' : 'Nova aba'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                openLightbox([
                  {
                    src: article.diagramUrl!,
                    title: article.diagramAlt ?? article.title,
                    caption: article.subtitle,
                  },
                ])
              }
              aria-label={`${lang === 'en' ? 'Expand diagram' : 'Expandir diagrama'}: ${article.diagramAlt ?? article.title}`}
              className="group relative block w-full overflow-hidden rounded-xl focus:outline-none"
            >
              <img
                src={article.diagramUrl}
                alt={article.diagramAlt ?? article.title}
                className="w-full h-auto rounded-xl bg-slate-950 group-hover:opacity-95 transition"
              />
            </button>
          </figure>
        )}

        {/* Markdown Body (every inline image is expandable with zoom) */}
        <div
          className="prose prose-slate dark:prose-invert max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-slate-200 dark:prose-h2:border-slate-800
            prose-h3:text-lg prose-h3:mt-6
            prose-a:text-emerald-600 dark:prose-a:text-emerald-400 prose-a:no-underline hover:prose-a:underline
            prose-code:font-mono prose-code:text-emerald-700 dark:prose-code:text-emerald-300 prose-code:bg-slate-100 dark:prose-code:bg-slate-900 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-[#070b12] prose-pre:border prose-pre:border-slate-800 prose-pre:rounded-xl prose-pre:text-slate-200
            prose-table:text-xs sm:prose-table:text-sm prose-th:font-mono prose-th:bg-slate-100 dark:prose-th:bg-slate-900/80"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              img: ({ src, alt }) => {
                if (!src) return null;
                const label = alt || article.title;
                return (
                  <span className="not-prose block my-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 sm:p-4 shadow-lg">
                    <span className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 mb-2.5 px-1">
                      <span className="truncate">{label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          openLightbox([
                            {
                              src,
                              title: label,
                              caption: label,
                            },
                          ])
                        }
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 transition shrink-0"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'Expand & Zoom' : 'Expandir & Zoom'}</span>
                      </button>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openLightbox([
                          {
                            src,
                            title: label,
                            caption: label,
                          },
                        ])
                      }
                      aria-label={`${lang === 'en' ? 'Expand image' : 'Expandir imagem'}: ${label}`}
                      className="block w-full overflow-hidden rounded-xl cursor-zoom-in"
                    >
                      <img src={src} alt={label} loading="lazy" className="w-full h-auto rounded-xl bg-slate-950" />
                    </button>
                  </span>
                );
              },
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>

        {/* Real Screenshots Gallery (only shown for articles that actually have real screenshots) */}
        {gallery.length > 0 && (
          <section className="pt-8 mt-10 border-t border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Images className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? 'Real Screenshots' : 'Capturas Reais'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'en'
                      ? 'Click any screenshot to expand and zoom.'
                      : 'Clique em qualquer captura para expandir e aplicar zoom.'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                {gallery.length} {lang === 'en' ? 'captures' : 'capturas'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gallery.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => openLightbox(gallery, idx)}
                  aria-label={`${lang === 'en' ? 'Expand screenshot' : 'Ampliar captura'}: ${shot.title}`}
                  className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-emerald-500/50 transition overflow-hidden shadow-sm hover:shadow-md flex flex-col cursor-zoom-in"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center space-x-1 px-2 py-1 rounded-lg bg-slate-950/80 text-white text-[10px] font-mono border border-white/10">
                      <Maximize2 className="w-3 h-3 text-emerald-400" />
                      <span>{lang === 'en' ? 'Expand & Zoom' : 'Expandir & Zoom'}</span>
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
                      {shot.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{shot.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Deep-Dive Navigation */}
        <nav
          aria-label={lang === 'en' ? 'Article navigation' : 'Navegação entre artigos'}
          className="pt-8 mt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevArticle ? (
            <Link
              to={`/projetos/${prevArticle.slug}`}
              className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-500/40 transition flex flex-col justify-between"
            >
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 inline-flex items-center space-x-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Previous Deep-Dive' : 'Artigo Anterior'}</span>
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 mt-1 transition">
                {prevArticle.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextArticle && (
            <Link
              to={`/projetos/${nextArticle.slug}`}
              className="group p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-500/40 transition flex flex-col justify-between sm:text-right sm:items-end"
            >
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 inline-flex items-center space-x-1">
                <span>{lang === 'en' ? 'Next Deep-Dive' : 'Próximo Artigo'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 mt-1 transition">
                {nextArticle.title}
              </span>
            </Link>
          )}
        </nav>
      </div>

      {/* Unified Lightbox Modal with Zoom Controls */}
      {activeShot && lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[110] bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-7xl rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-2xl flex flex-col max-h-[94vh]"
          >
            {/* Top Toolbar with Zoom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-slate-800 bg-slate-950/90">
              <div className="min-w-0 flex-1">
                {lightbox.items.length > 1 && (
                  <p className="text-[11px] font-mono text-emerald-400">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </p>
                )}
                <h3 className="text-sm sm:text-base font-bold text-white truncate">{activeShot.title}</h3>
              </div>

              <div className="flex items-center flex-wrap gap-1.5 shrink-0">
                {/* Zoom Controls */}
                <div className="inline-flex items-center rounded-xl bg-slate-900 border border-slate-700 p-0.5">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label={lang === 'en' ? 'Zoom out' : 'Diminuir zoom'}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-200 hover:bg-slate-800 disabled:opacity-40 transition"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span
                    aria-live="polite"
                    className="px-2.5 text-xs font-mono font-bold text-emerald-400 min-w-[54px] text-center"
                  >
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label={lang === 'en' ? 'Zoom in' : 'Aumentar zoom'}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-200 hover:bg-slate-800 disabled:opacity-40 transition"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={resetZoom}
                    disabled={zoom === 1}
                    aria-label={lang === 'en' ? 'Reset zoom' : 'Resetar zoom'}
                    className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Gallery Prev/Next */}
                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setLightbox({
                          ...lightbox,
                          index: (lightbox.index - 1 + lightbox.items.length) % lightbox.items.length,
                        });
                      }}
                      aria-label={lang === 'en' ? 'Previous image' : 'Imagem anterior'}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-emerald-500 transition"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setLightbox({
                          ...lightbox,
                          index: (lightbox.index + 1) % lightbox.items.length,
                        });
                      }}
                      aria-label={lang === 'en' ? 'Next image' : 'Próxima imagem'}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-emerald-500 transition"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={lang === 'en' ? 'Close lightbox' : 'Fechar visualização'}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:border-rose-500 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Zoom Viewport */}
            <div className="flex-1 overflow-auto bg-slate-950 p-4">
              <div
                style={{ width: `${Math.round(zoom * 100)}%` }}
                className="min-w-full mx-auto transition-[width] duration-150"
              >
                <img
                  src={activeShot.src}
                  alt={activeShot.title}
                  className="w-full h-auto rounded-lg block mx-auto"
                />
              </div>
            </div>

            {/* Caption */}
            {activeShot.caption && activeShot.caption !== activeShot.title && (
              <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/90 text-xs sm:text-sm text-slate-300">
                {activeShot.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
