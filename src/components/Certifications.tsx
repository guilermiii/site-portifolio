import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { Certification } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { cn } from '../utils/cn';

type FilterType = 'all' | 'certification' | 'skill_badge';

export default function Certifications() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].certifications;
  const data = getPortfolioData(lang);

  const [activeTab, setActiveTab] = useState<FilterType>('all');

  const officialCerts = data.certifications.filter((c) => c.type === 'certification');
  const skillBadges = data.certifications.filter((c) => c.type === 'skill_badge');

  const visibleItems: Certification[] =
    activeTab === 'all'
      ? data.certifications
      : activeTab === 'certification'
        ? officialCerts
        : skillBadges;

  return (
    <section id="certifications" className="pt-4 pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Clean Editorial Subheader */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-editorial-ink">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-editorial-muted max-w-2xl">
              {lang === 'en'
                ? 'Official proctored exams (LFCA, 3× Oracle OCI, Magalu Cloud Fundamentals) and hands-on skill badges verified on Credly.'
                : 'Exames oficiais (LFCA, 3× Oracle OCI e Magalu Cloud Fundamentos) e skill badges práticos validados no Credly.'}
            </p>
          </div>

          <a
            href={data.profile.credly}
            target="_blank"
            rel="noreferrer"
            className="min-h-[42px] inline-flex items-center space-x-2 px-4 py-2 rounded-md border border-editorial-olive/35 bg-editorial-surface hover:border-editorial-olive text-xs font-mono font-semibold text-editorial-ink transition w-fit shrink-0"
          >
            <ShieldCheck className="w-4 h-4 text-editorial-olive" />
            <span>{t.profileBtn}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Minimalist Editorial Tabs */}
        <div role="tablist" aria-label="Filter credentials" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: `${t.tabAll} (${data.certifications.length})` },
            { id: 'certification' as const, label: `${t.tabCert} (${officialCerts.length})` },
            { id: 'skill_badge' as const, label: `${t.tabBadge} (${skillBadges.length})` },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-mono transition border',
                  isActive
                    ? 'bg-editorial-accent text-[#474306] border-editorial-olive/60 font-bold'
                    : 'bg-editorial-surface/60 text-editorial-muted border-editorial-olive/20 hover:border-editorial-olive/50 hover:text-editorial-ink'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Editorial Credentials List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-editorial-olive/20">
          {visibleItems.map((cert) => {
            const isCert = cert.type === 'certification';
            return (
              <article
                key={cert.id}
                className="py-5 border-b border-editorial-olive/15 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={cn(
                          'px-2 py-0.5 rounded font-semibold',
                          isCert
                            ? 'bg-editorial-accent/80 text-[#474306]'
                            : 'bg-editorial-surface text-editorial-olive border border-editorial-olive/25'
                        )}
                      >
                        {cert.issuer}
                      </span>
                      {cert.badgeLevel && (
                        <span className="text-[11px] text-editorial-muted">{cert.badgeLevel}</span>
                      )}
                    </div>
                    <span className="text-editorial-muted shrink-0">{cert.date}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-editorial-ink leading-snug">
                    {cert.title}
                  </h3>

                  {cert.validity && (
                    <p className="text-xs font-mono text-editorial-olive">✓ {cert.validity}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs font-mono">
                  <span className="text-editorial-muted truncate">
                    {cert.skills.slice(0, 3).join(' · ')}
                  </span>
                  <a
                    href={cert.credlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-editorial-ink hover:underline font-semibold shrink-0"
                  >
                    <span>{t.verifyCredly}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
