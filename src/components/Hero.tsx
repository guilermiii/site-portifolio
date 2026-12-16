import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';

export default function Hero() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].hero;
  const data = getPortfolioData(lang);

  return (
    <section id="overview" className="pt-10 sm:pt-16 pb-16 sm:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14 sm:space-y-16">
        {/* Main Editorial Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Exact user-approved editorial copy */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-editorial-surface border border-editorial-emerald/35 text-editorial-olive dark:text-editorial-accent font-mono text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-editorial-emerald animate-pulse motion-reduce:animate-none" />
              <span>{t.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-2xl font-medium text-editorial-ink">
                {data.profile.heroGreeting}
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-editorial-ink leading-[1.08]">
                {data.profile.heroTitle}
              </h1>

              <p className="text-xl sm:text-2xl font-bold text-editorial-ink pt-1">
                {data.profile.heroSubtitle}
              </p>

              <p className="text-base sm:text-lg text-editorial-muted leading-relaxed max-w-xl mx-auto lg:mx-0 pt-1">
                {data.profile.heroDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-4">
              <a
                href={data.profile.resumePdf}
                download="curriculo-guilherme-souza.pdf"
                target="_blank"
                rel="noreferrer"
                className="editorial-btn editorial-btn-primary min-h-[48px] px-7 py-3 text-sm sm:text-base font-medium"
              >
                {t.ctaCv}
              </a>

              <a
                href="#projects"
                className="editorial-btn editorial-btn-secondary min-h-[48px] px-7 py-3 text-sm sm:text-base font-medium"
              >
                {t.ctaProjects}
              </a>
            </div>
          </div>

          {/* Right Column: Circular Portrait with Signature Offset Ring & Geometric Marks */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[370px] lg:h-[370px]">
              {/* Signature +++ Geometric Accent (Top Right) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 52 58"
                fill="none"
                className="absolute -top-3 -right-2 w-11 h-12 sm:w-12 sm:h-14 text-editorial-olive pointer-events-none"
              >
                <path
                  d="M14 4v14M7 11h14M38 14v14M31 21h14M18 36v14M11 43h14"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Offset Thin Olive Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-3 translate-y-3 rounded-full border-[1.5px] border-editorial-olive/70 pointer-events-none"
              />

              {/* Circular Portrait */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-editorial-accent/40 border border-editorial-olive/20 shadow-sm">
                <picture>
                  <source srcSet={data.profile.avatar} type="image/webp" />
                  <img
                    src={data.profile.avatarFallback}
                    alt={t.portraitAlt}
                    width={512}
                    height={512}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>

              {/* Signature ///// Diagonal Strokes (Bottom Left) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 104 30"
                fill="none"
                className="absolute bottom-5 -left-4 w-20 h-6 sm:w-24 sm:h-7 text-editorial-olive pointer-events-none"
              >
                <path
                  d="M14 4 4 26M34 4 24 26M54 4 44 26M74 4 64 26M94 4 84 26"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* 4 Highlight Cards: CEFET-MG, Sistemas de Info., 3+ Anos Experiência, 5 Certificações */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {data.telemetry.map((card) => (
            <div
              key={card.id}
              className="rounded-xl border border-editorial-olive/20 bg-editorial-surface px-5 py-5 space-y-1 transition hover:border-editorial-olive/45"
            >
              <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-editorial-ink">
                {card.value}
              </div>
              <div className="text-sm font-semibold text-editorial-olive">{card.label}</div>
              <p className="text-xs text-editorial-muted leading-relaxed pt-0.5">{card.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
