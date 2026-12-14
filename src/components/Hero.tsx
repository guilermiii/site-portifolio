import React from 'react';
import {
  Terminal,
  Shield,
  ArrowRight,
  Github,
  Linkedin,
  Award,
  Download,
  ShieldCheck,
  Cloud,
  Server,
  MapPin,
  Clock,
  Code2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { cn } from '../utils/cn';

const pillarIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  cloud: Cloud,
  terminal: Terminal,
  server: Server,
};

const telemetryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  clock: Clock,
  code: Code2,
};

const telemetryAccents: Record<string, { bar: string; iconBg: string; valueText: string }> = {
  sla: {
    bar: 'from-emerald-500 to-teal-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
    valueText: 'text-emerald-600 dark:text-emerald-400',
  },
  rpo: {
    bar: 'from-sky-500 to-cyan-400',
    iconBg: 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400',
    valueText: 'text-sky-600 dark:text-sky-400',
  },
  iac: {
    bar: 'from-amber-500 to-emerald-400',
    iconBg: 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400',
    valueText: 'text-amber-600 dark:text-amber-400',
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Above-the-Fold Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Identity, Value Prop & 2 Focused CTAs */}
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            {/* Status Pills */}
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

            {/* Headline */}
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

            {/* Primary & Secondary CTAs (Max 2) */}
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

            {/* Social & Quick Access Links */}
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

        {/* Redesigned Operational Impact Highlights (3 Balanced Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.telemetry.map((metric) => {
            const Icon = telemetryIcons[metric.icon] || ShieldCheck;
            const accent = telemetryAccents[metric.id] || telemetryAccents.sla;

            return (
              <div
                key={metric.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/80 p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200"
              >
                <div
                  aria-hidden="true"
                  className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-85', accent.bar)}
                />
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-mono font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                      {metric.eyebrow}
                    </span>
                    <div className={cn('text-2xl sm:text-3xl font-extrabold font-mono tracking-tight', accent.valueText)}>
                      {metric.value}
                    </div>
                  </div>
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105',
                      accent.iconBg
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{metric.label}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{metric.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Pillars Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.engineeringPillars.map((pillar) => {
            const IconComponent = pillarIcons[pillar.icon] || ShieldCheck;
            return (
              <div
                key={pillar.id}
                className="group relative p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 transition-all duration-200 shadow-sm hover:shadow-md text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 gap-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 dark:bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold tracking-wider uppercase px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/80">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/70">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-950/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
