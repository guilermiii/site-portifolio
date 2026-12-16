import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/i18n';

export default function Experience() {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);

  return (
    <section id="experience" className="pt-6 sm:pt-10 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Giant Editorial Lowercase Display Heading */}
        <div className="space-y-6">
          <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight text-editorial-display dark:text-editorial-accent/90 leading-none select-none">
            {lang === 'en' ? 'about.' : 'sobre.'}
          </h2>

          <p className="text-base sm:text-xl text-editorial-ink leading-relaxed sm:leading-[1.75] max-w-4xl">
            {data.profile.bio}
          </p>
        </div>

        {/* Signature Ref 1 Indented Vertical Timeline (2 Professional Experiences) */}
        <div className="md:pl-16 lg:pl-44 pt-4 space-y-12">
          {data.experience.map((exp, idx) => (
            <article key={idx} className="relative pl-7 sm:pl-9">
              {/* Signature Navy Dot */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-2.5 w-3 h-3 rounded-full bg-editorial-ink"
              />

              <div className="space-y-3">
                <div className="space-y-1">
                  <p className="font-mono text-xs sm:text-sm font-semibold text-editorial-olive">
                    {exp.period} • {exp.location}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-editorial-ink leading-snug">
                    {exp.company}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-editorial-muted">{exp.role}</p>
                </div>

                <p className="text-sm sm:text-base text-editorial-muted leading-relaxed max-w-3xl">
                  {exp.highlight}
                </p>

                {/* Promotion Steps (Unimed) */}
                {exp.promotions && exp.promotions.length > 0 ? (
                  <div className="pt-2 space-y-5">
                    {exp.promotions.map((promo, pIdx) => (
                      <div
                        key={pIdx}
                        className="pl-4 border-l-2 border-editorial-olive/25 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h4 className="text-sm sm:text-base font-bold text-editorial-ink">{promo.role}</h4>
                          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-editorial-accent/60 dark:bg-editorial-accent/15 text-editorial-olive">
                            {promo.badge}
                          </span>
                          <span className="text-xs font-mono text-editorial-muted">{promo.period}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-editorial-muted italic">{promo.summary}</p>
                        <ul className="space-y-1 pt-1">
                          {promo.highlights.map((item, hIdx) => (
                            <li
                              key={hIdx}
                              className="text-xs sm:text-sm text-editorial-muted leading-relaxed flex items-start gap-2"
                            >
                              <span aria-hidden="true" className="text-editorial-olive font-bold mt-0.5">
                                —
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  exp.achievements && (
                    <ul className="space-y-1.5 pt-1 max-w-3xl">
                      {exp.achievements.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="text-xs sm:text-sm text-editorial-muted leading-relaxed flex items-start gap-2"
                        >
                          <span aria-hidden="true" className="text-editorial-olive font-bold mt-0.5">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}

                {/* Subtle Inline Tech Keywords */}
                <p className="pt-2 font-mono text-[11px] sm:text-xs text-editorial-olive/80 leading-relaxed">
                  {exp.techStack.join('  ·  ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
