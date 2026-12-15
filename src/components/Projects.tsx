import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Github,
  ExternalLink,
  Activity,
  Server,
  BookOpen,
  CheckCircle2,
  Cpu,
  Target,
  FileText,
} from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { FEATURED_ARTICLE_SLUGS } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { Modal } from './ui/Modal';
import { SectionHeader } from './ui/SectionHeader';
import { cn } from '../utils/cn';

type ProjectFilter = 'all' | Project['category'];

export default function Projects() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].projects;
  const data = getPortfolioData(lang);

  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: t.filters.all },
    { id: 'cloud', label: t.filters.cloud },
    { id: 'observability', label: t.filters.observability },
    { id: 'distributed', label: t.filters.distributed },
  ];

  const filteredProjects =
    activeFilter === 'all' ? data.projects : data.projects.filter((p) => p.category === activeFilter);

  const selectedProject = selectedProjectId ? data.projects.find((p) => p.id === selectedProjectId) ?? null : null;

  return (
    <section id="projects" className="py-16 border-t border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t.badge}
          title={t.title}
          description={t.description}
          icon={<Layers className="w-3.5 h-3.5" />}
          action={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                const count =
                  filter.id === 'all'
                    ? data.projects.length
                    : data.projects.filter((p) => p.category === filter.id).length;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      'min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-mono transition',
                      isActive
                        ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    )}
                  >
                    {filter.label} ({count})
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project: Project) => {
            const visibleStack = project.architecture.slice(0, 4);
            const remainingCount = project.architecture.length - visibleStack.length;
            const hasFullArticle = FEATURED_ARTICLE_SLUGS.has(project.id);

            return (
              <article
                key={project.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 transition-all p-6 flex flex-col justify-between group shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-sky-700 dark:text-sky-400 font-semibold">
                      {project.categoryLabel}
                    </span>
                    <span
                      className={cn(
                        'text-[10px] font-mono px-2 py-0.5 rounded-full border shrink-0',
                        project.status === 'Production' || project.status === 'Complete'
                          ? 'bg-emerald-500/10 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                          : project.status === 'In Progress'
                            ? 'bg-sky-500/10 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 border-sky-500/30'
                            : 'bg-amber-500/10 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-500/30'
                      )}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div className="mt-3.5 p-2.5 rounded-xl bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-slate-800/80 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 flex items-center space-x-2">
                      <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="truncate">{project.metrics}</span>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80">
                    <div className="flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingCount > 0 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          +{remainingCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
                  <div className="flex items-center space-x-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    <Server className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{project.footerLabel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {hasFullArticle ? (
                      <Link
                        to={`/projetos/${project.id}`}
                        className="flex-1 min-h-[42px] inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'Read Deep-Dive' : 'Ler Artigo Completo'}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProjectId(project.id)}
                        className="flex-1 min-h-[42px] inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-slate-800 hover:bg-emerald-600 dark:hover:bg-emerald-500 text-white dark:text-slate-100 hover:text-white dark:hover:text-slate-950 transition"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{t.viewCaseStudy}</span>
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub repository: ${project.title}`}
                      className="min-h-[42px] inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold bg-emerald-500/10 hover:bg-emerald-500 text-emerald-700 dark:text-emerald-400 hover:text-slate-950 border border-emerald-500/30 transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProjectId(null)}
        title={selectedProject?.title ?? ''}
        subtitle={selectedProject ? `${selectedProject.categoryLabel} • ${selectedProject.status}` : undefined}
      >
        {selectedProject && (
          <>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-1.5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Target className="w-4 h-4" />
                <span>{t.modalProblem}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedProject.caseStudy.problem}
              </p>
            </div>

            {selectedProject.caseStudy.diagramUrl && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {t.modalDiagram}
                  </h4>
                  <a
                    href={selectedProject.caseStudy.diagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>{t.modalOpenFull}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3 overflow-hidden">
                  <img
                    src={selectedProject.caseStudy.diagramUrl}
                    alt={selectedProject.caseStudy.diagramAlt ?? selectedProject.title}
                    loading="lazy"
                    className="w-full h-auto max-h-80 object-contain mx-auto rounded-lg"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                <Cpu className="w-4 h-4" />
                <span>{t.modalDecisions}</span>
              </div>
              <ul className="space-y-2">
                {selectedProject.caseStudy.decisions.map((decision, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <Activity className="w-4 h-4" />
                <span>{t.modalResults}</span>
              </div>
              <ul className="space-y-2">
                {selectedProject.caseStudy.results.map((result, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">{t.modalStack}</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.architecture.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {selectedProject.footerLabel}
              </span>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-sm"
              >
                <Github className="w-4 h-4" />
                <span>{t.modalGithub}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
}
