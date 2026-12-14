import React from 'react';
import {
  Terminal,
  Shield,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Award,
  Download,
  ShieldCheck,
  Cloud,
  Server,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { cn } from '../utils/cn';

const highlightIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  cloud: Cloud,
  server: Server,
};

const highlightStyles: Record<string, { icon: string; pill: string; borderHover: string; cta: string }> = {
  'onprem-ops': {
    icon: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
    pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    borderHover: 'hover:border-emerald-500/50 dark:hover:border-emerald-500/45',
    cta: 'text-emerald-700 dark:text-emerald-400',
  },
  'cloud-iac': {
    icon: 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400',
    pill: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
    borderHover: 'hover:border-sky-500/50 dark:hover:border-sky-500/45',
    cta: 'text-sky-700 dark:text-sky-400',
  },
  'lab-certs': {
    icon: 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400',
    pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    borderHover: 'hover:border-amber-500/50 dark:hover:border-amber-500/45',
    cta: 'text-amber-700 dark:text-amber-400',
  },
};

export default function Hero() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].hero;
  const data = getPortfolioData(lang);

  return (
    <section id="overview" className="relative pt-10 sm:pt-14 pb-16 overflow-hidden">
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-500/10 via-sky-500/5 to-transparent blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Main Above-the-Fold Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Identity, Value Prop & 2 Focused CTAs */}
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse motion-reduce:animate-none" />
                <span>{t.availability}</span>
              </div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono bg-sky-500/10 dark:bg-sky-950/60 border border-sky-500/30 text-sky-700 dark:text-sky-400">
                <Shield className="w-3.5 h-3.5" />
                <span>LFCA &amp; OCI CERTIFIED</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono text-slate-600 dark:text-slate-400">
                {t.greeting}{' '}
                <span className="font-bold text-slate-900 dark:text-white">{data.profile.name}</span>
              </p>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {t.titleStart}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400">
                  {t.titleHighlight}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {data.profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#projects"
                className="min-h-[46px] inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-sm bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 transition shadow-lg shadow-emerald-500/20"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={data.profile.resumePdf}
                download="curriculo-guilherme-souza.pdf"
                target="_blank"
                rel="noreferrer"
                className="min-h-[46px] inline-flex items-center space-x-2 px-5 py-3 rounded-xl font-semibold text-sm bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 transition shadow-sm"
              >
                <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.ctaCv}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-1 text-xs text-slate-600 dark:text-slate-400">
              <a
                href={data.profile.github}
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] inline-flex items-center space-x-1.5 hover:text-slate-900 dark:hover:text-white transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] inline-flex items-center space-x-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={data.profile.credly}
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] inline-flex items-center space-x-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition"
              >
                <Award className="w-4 h-4" />
                <span>{t.credlyLabel}</span>
              </a>
              <a
                href="#terminal"
                className="min-h-[40px] inline-flex items-center space-x-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition font-mono"
              >
                <Terminal className="w-4 h-4" />
                <span>{t.terminalLabel}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Professional Portrait Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[300px]">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/30 via-sky-500/20 to-transparent blur-xl opacity-75"
              />
              <div className="relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3 shadow-xl">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80">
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

                <div className="mt-3 px-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {data.profile.name}
                    </span>
                    <span className="inline-flex items-center space-x-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>SRE</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{t.locationShort}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified Compact Fact Strip (Linear / Vercel style) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/60 shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800/80">
            {data.telemetry.map((fact) => (
              <div key={fact.id} className="px-5 py-4 space-y-0.5">
                <div className="text-lg sm:text-xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white">
                  {fact.value}
                </div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{fact.label}</div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{fact.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Clickable Bento Highlight Cards (Unified Pillars + Quick Navigation) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {data.heroHighlights.map((card) => {
            const Icon = highlightIcons[card.icon] || ShieldCheck;
            const style = highlightStyles[card.id] || highlightStyles['onprem-ops'];

            return (
              <a
                key={card.id}
                href={card.href}
                className={cn(
                  'group relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between text-left',
                  style.borderHover
                )}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105',
                        style.icon
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={cn('text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border', style.pill)}>
                      {card.pill}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {card.eyebrow}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                      {card.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-950/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={cn('inline-flex items-center space-x-1 text-xs font-mono font-semibold', style.cta)}>
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
