import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Target,
  Activity,
  FileText,
} from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { FEATURED_ARTICLE_SLUGS } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { getPortfolioData, UI_STRINGS } from '../data/i18n';
import { Modal } from './ui/Modal';
import { cn } from '../utils/cn';

type ProjectFilter = 'all' | Project['category'];

/** Clean editorial light-mode visual schematic for the unified CAP / ACID & BASE lab */
function CapAcidBasePreview() {
  return (
    <div className="w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-editorial-surface">
      <div className="flex items-center justify-between text-[11px] font-mono text-editorial-olive/80">
        <span>DISTRIBUTED SYSTEMS LAB</span>
        <span>CP/ACID ⇄ AP/BASE</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 my-auto py-4">
        <div className="rounded-lg border border-editorial-olive/25 bg-editorial-canvas/70 p-3 text-center space-y-1">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-editorial-olive">
            CP • ACID
          </div>
          <div className="text-xs sm:text-sm font-bold text-editorial-ink">PostgreSQL</div>
          <div className="text-[10px] font-mono text-editorial-muted">Lock + Ledger</div>
        </div>

        <div className="rounded-lg border border-editorial-olive/35 bg-editorial-accent/70 p-3 text-center space-y-1 flex flex-col justify-center">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#474306]">
            Chaos Faults
          </div>
          <div className="text-xs sm:text-sm font-bold text-[#03045E]">Toxiproxy</div>
          <div className="text-[10px] font-mono text-[#474306]">Latency &amp; Split</div>
        </div>

        <div className="rounded-lg border border-editorial-olive/25 bg-editorial-canvas/70 p-3 text-center space-y-1">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-editorial-olive">
            AP • BASE
          </div>
          <div className="text-xs sm:text-sm font-bold text-editorial-ink">Redis Cache</div>
          <div className="text-[10px] font-mono text-editorial-muted">&lt; 15ms • Drift Δ</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-editorial-muted border-t border-editorial-olive/15 pt-2.5">
        <span>Java 25 • Virtual Threads</span>
        <span className="font-semibold text-editorial-olive">30/30 JUnit • Zero Deadlock</span>
      </div>
    </div>
  );
}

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
    <section id="projects" className="py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Giant Editorial Display Header + Subtle Filter Tabs */}
        <div className="space-y-6">
          <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight text-editorial-display dark:text-editorial-accent/90 leading-none select-none">
            {t.title}
          </h2>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <p className="text-base sm:text-xl text-editorial-ink leading-relaxed max-w-3xl">
              {t.description}
            </p>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5"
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
                      'min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-mono transition border',
                      isActive
                        ? 'bg-editorial-accent text-[#474306] border-editorial-olive/60 font-bold'
                        : 'bg-editorial-surface/60 text-editorial-muted border-editorial-olive/20 hover:border-editorial-olive/50 hover:text-editorial-ink'
                    )}
                  >
                    {filter.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Editorial Case Study Grid (No Heavy Blue Boxes!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {filteredProjects.map((project: Project) => {
            const hasFullArticle = FEATURED_ARTICLE_SLUGS.has(project.id);
            const isMergedWide = filteredProjects.length % 2 === 1 && project.id === filteredProjects[filteredProjects.length - 1].id;

            return (
              <article
                key={project.id}
                className={cn(
                  'group flex flex-col justify-between space-y-4',
                  isMergedWide && 'md:col-span-2 md:max-w-2xl'
                )}
              >
                <div className="space-y-4">
                  {/* Editorial Diagram / Visual Frame (Warm Ivory Border, Real Architecture SVGs) */}
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-editorial-olive/20 bg-editorial-surface transition group-hover:border-editorial-olive/45">
                    {project.caseStudy.diagramUrl ? (
                      <div className="w-full h-full p-3 sm:p-4 bg-[#111827] flex items-center justify-center relative">
                        <img
                          src={project.caseStudy.diagramUrl}
                          alt={project.caseStudy.diagramAlt ?? project.title}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/65 text-[#FBF8CC] font-mono text-[10px] tracking-wide border border-white/15">
                          {project.status}
                        </span>
                      </div>
                    ) : (
                      <CapAcidBasePreview />
                    )}
                  </div>

                  {/* Article Available Pill + Italic Meta (Matching Guilherme's Figma Layout) */}
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {hasFullArticle && (
                        <Link
                          to={`/projetos/${project.id}`}
                          className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-editorial-accent/80 hover:bg-editorial-accent border border-editorial-olive/45 text-[#474306] font-mono text-[11px] font-bold uppercase tracking-wider transition"
                        >
                          <FileText className="w-3 h-3" />
                          <span>{t.articleAvailable}</span>
                        </Link>
                      )}
                      <span className="text-xs sm:text-sm italic text-editorial-olive">
                        {project.categoryLabel} • {project.status}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-editorial-ink leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-editorial-muted leading-relaxed">
                      {project.description}
                    </p>

                    {project.metrics && (
                      <p className="font-mono text-xs text-editorial-olive font-medium pt-0.5">
                        {project.metrics}
                      </p>
                    )}

                    {/* Subtle Editorial Stack Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 5).map((tag) => (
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

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {hasFullArticle ? (
                    <Link
                      to={`/projetos/${project.id}`}
                      className="editorial-btn editorial-btn-primary min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold space-x-1.5"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{t.readArticle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="editorial-btn editorial-btn-primary min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold space-x-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.viewCaseStudy}</span>
                    </button>
                  )}

                  {hasFullArticle && (
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="min-h-[42px] inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md border border-editorial-olive/25 bg-editorial-surface hover:border-editorial-olive/55 text-xs font-medium text-editorial-ink transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.viewCaseStudy}</span>
                    </button>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub: ${project.githubLabel ?? project.title}`}
                    className="min-h-[42px] inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md border border-editorial-olive/25 bg-editorial-surface hover:border-editorial-ink/50 text-xs font-mono font-medium text-editorial-ink transition"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{project.githubLabel ?? 'GitHub'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  {project.secondaryGithubUrl && project.secondaryGithubLabel && (
                    <a
                      href={project.secondaryGithubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`GitHub: ${project.secondaryGithubLabel}`}
                      className="min-h-[42px] inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md border border-editorial-olive/25 bg-editorial-surface hover:border-editorial-ink/50 text-xs font-mono font-medium text-editorial-ink transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{project.secondaryGithubLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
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
            <div className="rounded-xl border border-editorial-olive/20 bg-editorial-canvas/60 p-4 space-y-1.5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-editorial-olive">
                <Target className="w-4 h-4" />
                <span>{t.modalProblem}</span>
              </div>
              <p className="text-sm text-editorial-ink leading-relaxed">{selectedProject.caseStudy.problem}</p>
            </div>

            {selectedProject.caseStudy.diagramUrl && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-editorial-olive">
                    {t.modalDiagram}
                  </h4>
                  <a
                    href={selectedProject.caseStudy.diagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-mono text-editorial-ink hover:underline"
                  >
                    <span>{t.modalOpenFull}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="rounded-xl border border-editorial-olive/20 bg-[#111827] p-3 overflow-hidden">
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
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-editorial-olive">
                <Cpu className="w-4 h-4" />
                <span>{t.modalDecisions}</span>
              </div>
              <ul className="space-y-2">
                {selectedProject.caseStudy.decisions.map((decision, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-sm text-editorial-ink">
                    <CheckCircle2 className="w-4 h-4 text-editorial-olive shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{decision}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-editorial-emerald dark:text-editorial-accent">
                <Activity className="w-4 h-4" />
                <span>{t.modalResults}</span>
              </div>
              <ul className="space-y-2">
                {selectedProject.caseStudy.results.map((result, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-sm text-editorial-ink">
                    <CheckCircle2 className="w-4 h-4 text-editorial-emerald dark:text-editorial-accent shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-editorial-olive/15 space-y-2">
              <div className="text-xs font-mono font-semibold text-editorial-muted">{t.modalStack}</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.architecture.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-editorial-canvas/80 text-editorial-ink border border-editorial-olive/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-editorial-olive/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-editorial-muted">{selectedProject.footerLabel}</span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-btn editorial-btn-primary min-h-[44px] px-5 py-2 text-xs sm:text-sm font-semibold space-x-2"
                >
                  <Github className="w-4 h-4" />
                  <span>{selectedProject.githubLabel ?? t.modalGithub}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {selectedProject.secondaryGithubUrl && selectedProject.secondaryGithubLabel && (
                  <a
                    href={selectedProject.secondaryGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-btn editorial-btn-secondary min-h-[44px] px-5 py-2 text-xs sm:text-sm font-semibold space-x-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>{selectedProject.secondaryGithubLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </Modal>
    </section>
  );
}
