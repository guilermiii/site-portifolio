import { useState } from 'react';
import { GitCommit, ShieldCheck, Box, Database, RefreshCw, Cpu, Activity, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { SectionHeader } from './ui/SectionHeader';
import { cn } from '../utils/cn';

const stepIcons = [GitCommit, ShieldCheck, Box, Database, RefreshCw, Cpu, Activity];

export default function PipelineViewer() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].pipeline;
  const data = getPortfolioData(lang);

  const [activeStepId, setActiveStepId] = useState<number>(3);
  const currentStep = data.pipelineSteps.find((s) => s.id === activeStepId) || data.pipelineSteps[0];
  const CurrentIcon = stepIcons[currentStep.id - 1] || Activity;

  return (
    <section id="pipeline" className="py-16 border-t border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          accent="sky"
          badge={t.badge}
          title={t.title}
          description={t.description}
          icon={<RefreshCw className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" />}
        />

        {/* Pipeline Horizontal Stepper */}
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[760px] flex items-center justify-between relative px-2">
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-6 h-0.5 bg-slate-200 dark:bg-slate-800 -z-0"
            />

            {data.pipelineSteps.map((step, idx) => {
              const Icon = stepIcons[idx] || Activity;
              const isActive = step.id === activeStepId;
              const isPast = step.id < activeStepId;

              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    aria-pressed={isActive}
                    aria-label={`${t.stepOf} ${step.id}: ${step.name} (${step.phase})`}
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center transition-all',
                      isActive
                        ? 'bg-emerald-500 text-slate-950 scale-110 shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/20'
                        : isPast
                          ? 'bg-white dark:bg-slate-900 border border-emerald-500/50 text-emerald-600 dark:text-emerald-400 shadow-sm hover:scale-105'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-800 dark:hover:text-slate-200 shadow-sm'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                  <div className="mt-2 text-center">
                    <span className="block text-[11px] font-mono text-slate-500 dark:text-slate-400 font-semibold">
                      {step.phase}
                    </span>
                    <span
                      className={cn(
                        'block text-xs font-medium truncate max-w-[96px]',
                        isActive ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-500'
                      )}
                    >
                      {step.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detailed View Card */}
        <div className="mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8 shadow-xl backdrop-blur-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
                  {t.stepOf} {currentStep.id} {t.of} {data.pipelineSteps.length} • {currentStep.phase}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {currentStep.name}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{t.toolLabel}</span>
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sky-700 dark:text-sky-300">
                {currentStep.tool}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5">
            <div className="md:col-span-7 space-y-3">
              <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider font-mono">
                {t.descTitle}
              </h4>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {currentStep.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {currentStep.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="inline-flex items-center space-x-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/40 px-2.5 py-1 rounded border border-emerald-500/30"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-slate-800/80 p-4 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800 pb-1">
                // Stage Spec • {currentStep.phase}
              </div>
              <div>
                <span className="text-slate-500">trigger: </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{currentStep.spec.trigger}</span>
              </div>
              <div>
                <span className="text-slate-500">runner: </span>
                <span className="text-sky-700 dark:text-sky-300">{currentStep.spec.runner}</span>
              </div>
              <div>
                <span className="text-slate-500">compliance: </span>
                <span className="text-slate-700 dark:text-slate-300">{currentStep.spec.compliance}</span>
              </div>
              <div>
                <span className="text-slate-500">output: </span>
                <span className="text-amber-600 dark:text-amber-400">{currentStep.spec.output}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
