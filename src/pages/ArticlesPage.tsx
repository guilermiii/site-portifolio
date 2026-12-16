import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, FileText, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getArticles } from '../data/articles';

export default function ArticlesPage() {
  const { lang } = useLanguage();
  const articles = getArticles(lang);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-xs sm:text-sm font-mono text-editorial-olive hover:text-editorial-ink transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Home' : 'Voltar ao Início'}</span>
          </Link>

          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight text-editorial-display dark:text-editorial-accent/90 leading-none select-none">
            {lang === 'en' ? 'articles.' : 'artigos.'}
          </h1>

          <p className="text-base sm:text-xl text-editorial-ink leading-relaxed max-w-3xl">
            {lang === 'en'
              ? 'Technical deep-dives documenting real cloud architectures, Terraform stacks, Kubernetes operations, and troubleshooting lessons.'
              : 'Deep-dives técnicos documentando arquiteturas reais em nuvem, stacks Terraform, operação Kubernetes e aprendizados práticos.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {articles.map((article) => (
            <article key={article.slug} className="group flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {article.diagramUrl && (
                  <Link
                    to={`/projetos/${article.slug}`}
                    className="block aspect-[16/10] w-full rounded-xl overflow-hidden border border-editorial-olive/20 bg-[#FDFCF8] p-2 sm:p-2.5 transition group-hover:border-editorial-olive/50"
                  >
                    <img
                      src={article.diagramUrl}
                      alt={article.diagramAlt ?? article.title}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </Link>
                )}

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-editorial-olive">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-editorial-accent/80 border border-editorial-olive/40 text-[#474306] font-bold uppercase tracking-wider text-[10px]">
                      <FileText className="w-3 h-3" />
                      <span>{article.category}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 text-editorial-muted">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 text-editorial-muted">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{article.readingTime}</span>
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-editorial-ink leading-snug">
                    <Link to={`/projetos/${article.slug}`} className="hover:underline">
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-[15px] text-editorial-muted leading-relaxed">
                    {article.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {article.tags.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-editorial-ink bg-editorial-surface border border-editorial-olive/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/projetos/${article.slug}`}
                  className="editorial-btn editorial-btn-primary min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold space-x-1.5"
                >
                  <span>{lang === 'en' ? 'Read Full Article' : 'Ler Artigo Completo'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
