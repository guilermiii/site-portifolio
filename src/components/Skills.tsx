import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData } from '../data/i18n';

export default function Skills() {
  const { lang } = useLanguage();
  const data = getPortfolioData(lang);
  const { homelab } = data;

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Giant Editorial Lowercase Heading */}
        <div className="space-y-4">
          <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight text-editorial-display dark:text-editorial-accent/90 leading-none select-none">
            {lang === 'en' ? 'stack.' : 'stack.'}
          </h2>
          <p className="text-base sm:text-xl text-editorial-ink leading-relaxed max-w-3xl">
            {lang === 'en'
              ? 'Core technologies applied daily in mission-critical on-premise operations, cloud-native clusters, declarative IaC, and observability.'
              : 'Tecnologias aplicadas no dia a dia em sustentação de missão crítica, clusters Cloud Native, IaC declarativo e observabilidade.'}
          </p>
        </div>

        {/* Clean Editorial Typographic Index (Zero Heavy Boxes, Zero Percentage Bars) */}
        <div className="border-t border-editorial-olive/20 divide-y divide-editorial-olive/20">
          {data.skills.map((group) => (
            <div
              key={group.category}
              className="py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <h3 className="md:col-span-4 text-base sm:text-lg font-semibold text-editorial-ink">
                {group.category}
              </h3>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-md text-xs sm:text-[13px] font-mono text-editorial-ink bg-editorial-accent/45 dark:bg-editorial-accent/15"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Homelab Bare-Metal Editorial Row */}
          <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
            <div className="md:col-span-4 space-y-1">
              <h3 className="text-base sm:text-lg font-semibold text-editorial-ink">
                {lang === 'en' ? 'Bare-Metal Homelab' : 'Homelab Bare-Metal'}
              </h3>
              <p className="text-xs font-mono text-editorial-olive">
                {homelab.cpu} · {homelab.ram}
              </p>
            </div>

            <div className="md:col-span-8 space-y-2.5">
              <p className="text-sm text-editorial-muted leading-relaxed">
                {homelab.hypervisor} ({homelab.hypervisorDetails})
                {homelab.network ? ` · ${homelab.network}` : ''} — {homelab.purpose}
              </p>
              <div className="flex flex-wrap gap-2">
                {homelab.workloads.map((wl) => (
                  <span
                    key={wl}
                    className="px-3 py-1 rounded-md text-xs font-mono text-editorial-olive bg-editorial-surface border border-editorial-olive/20"
                  >
                    {wl}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
