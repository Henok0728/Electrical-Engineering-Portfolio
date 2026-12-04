import React from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Cpu,
  Radio,
  Laptop,
  Sliders,
  CheckCircle2,
  Briefcase,
  FolderGit2,
  ArrowUpRight,
} from 'lucide-react';
import { streamsSection } from '../data/streams';
import { projects as allProjects } from '../data/projects';

export const STREAM_ICONS = {
  Zap,
  Cpu,
  Radio,
  Laptop,
  Sliders,
};

/**
 * Detailed view of a single ECE stream, including description, analogy,
 * skills, career paths, and 2-3 selected student projects.
 */
export default function StreamCard({ stream, onOpenProject, onJumpToProjects }) {
  const Icon = STREAM_ICONS[stream.icon] || Cpu;
  const featuredProjects = allProjects.filter((proj) =>
    stream.featuredProjectIds.includes(proj.id)
  );

  return (
    <motion.div
      key={stream.id}
      role="tabpanel"
      id={`stream-panel-${stream.id}`}
      aria-labelledby={`stream-tab-${stream.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28 }}
      className="rounded-2xl border border-border bg-surface p-6 shadow-lg sm:p-8"
    >
      {/* Stream Header */}
      <div className="flex flex-col gap-5 border-b border-border/80 pb-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-accent/10 text-accent shadow-glow-sm">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <span className="font-mono text-xs font-medium tracking-wider text-accent">
              {stream.badge}
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-text sm:text-3xl">
              {stream.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-muted sm:text-base">
              {stream.tagline}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onJumpToProjects(stream.id)}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold text-text transition hover:border-accent/60 hover:text-accent"
        >
          <span>{streamsSection.labels.viewAllProjects}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Plain-language Explanation + Analogy */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
            {streamsSection.labels.whatTheyDo}
          </h4>
          <p className="mt-2.5 text-base leading-relaxed text-text/95">
            {stream.description}
          </p>
          <div className="mt-4 rounded-xl border border-accent/25 bg-accent/5 px-4 py-3 text-sm text-text">
            <span className="font-semibold text-accent">
              {streamsSection.labels.analogyPrefix}{' '}
            </span>
            <span className="text-muted">{stream.analogy}</span>
          </div>
        </div>

        {/* Careers */}
        <div className="rounded-xl border border-border/80 bg-surface-elevated/45 p-5 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 text-text">
            <Briefcase className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
            <h4 className="font-display text-base font-semibold">
              {streamsSection.labels.careersHeading}
            </h4>
          </div>
          <ul className="space-y-2">
            {stream.careers.map((career) => (
              <li key={career} className="flex items-start gap-2 text-sm text-muted">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary"
                />
                <span>{career}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Skills */}
      <div className="mt-8">
        <h4 className="mb-3 font-display text-base font-semibold text-text">
          {streamsSection.labels.skillsHeading}
        </h4>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {stream.skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2.5 rounded-xl border border-border/75 bg-bg/60 px-3.5 py-2.5 text-sm text-text"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Projects for this Stream */}
      <div className="mt-8 border-t border-border/80 pt-6">
        <div className="mb-4 flex items-center gap-2">
          <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />
          <h4 className="font-display text-base font-semibold text-text">
            {streamsSection.labels.projectsHeading}
          </h4>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              className="group flex flex-col justify-between rounded-xl border border-border bg-surface-elevated/45 p-4 text-left transition hover:border-accent/60 hover:bg-surface-elevated"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent">
                    {project.year}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <h5 className="font-display text-sm font-semibold text-text group-hover:text-accent">
                  {project.title}
                </h5>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border/80 bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
