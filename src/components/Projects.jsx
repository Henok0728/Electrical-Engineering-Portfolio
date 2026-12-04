import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ProjectSchematic } from './ProjectModal';
import { projects, projectsSection } from '../data/projects';
import { streams } from '../data/streams';

/**
 * Filterable Student Projects Gallery.
 * Clicking any card triggers the accessible ProjectModal in App.jsx.
 */
export default function Projects({
  activeFilter,
  onFilterChange,
  onSelectProject,
}) {
  const filterOptions = [
    { id: 'all', label: projectsSection.allFilterLabel },
    ...streams.map((s) => ({ id: s.id, label: s.shortName })),
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((project) => project.streamId === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="relative border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          subtitle={projectsSection.subtitle}
        />

        {/* Stream Filter Chips */}
        <div
          role="group"
          aria-label={projectsSection.filterAriaLabel}
          className="mb-8 flex flex-wrap gap-2.5"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(option.id)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'border-accent bg-accent text-slate-950 shadow-glow-sm'
                    : 'border-border bg-surface text-muted hover:border-accent/50 hover:text-text'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <p className="rounded-xl border border-border bg-surface p-6 text-sm text-muted">
            {projectsSection.emptyMessage}
          </p>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:border-accent/60 hover:shadow-glow-sm"
                >
                  {/* Inline SVG Header */}
                  <div className="relative h-36 overflow-hidden border-b border-border/80">
                    <ProjectSchematic
                      streamId={project.streamId}
                      title={project.title}
                    />
                    <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      {project.streamName}
                    </span>
                    <span className="absolute right-3 top-3 rounded-md border border-white/15 bg-slate-950/75 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                      {project.year}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-text group-hover:text-accent transition">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-border bg-surface-elevated/70 px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                      <span className="inline-flex items-center gap-1.5 truncate pr-2 text-xs text-muted">
                        <Users className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        <span className="truncate">{project.team}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-accent transition hover:underline"
                      >
                        <span>{projectsSection.cardCtaLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
