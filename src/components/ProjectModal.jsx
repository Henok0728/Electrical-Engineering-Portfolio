import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Users, Calendar, Layers, CheckCircle2, Wrench } from 'lucide-react';
import { projectsSection } from '../data/projects';

/**
 * Generates bespoke inline SVG circuit/waveform artwork per stream
 * so every project card and modal has crisp visual identity with zero external images.
 */
export function ProjectSchematic({ streamId, title }) {
  const paletteByStream = {
    power: { primary: '#f59e0b', secondary: '#22d3ee', bg: '#0b162b' },
    microelectronics: { primary: '#22d3ee', secondary: '#a855f7', bg: '#0c1326' },
    'electronics-communication': { primary: '#38bdf8', secondary: '#f43f5e', bg: '#0a1628' },
    computer: { primary: '#10b981', secondary: '#22d3ee', bg: '#091922' },
    'industrial-control': { primary: '#fb923c', secondary: '#38bdf8', bg: '#101524' },
  };

  const colors = paletteByStream[streamId] || paletteByStream.computer;

  return (
    <svg
      viewBox="0 0 400 170"
      role="img"
      aria-label={title}
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`grad-${streamId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.primary} stopOpacity="0.28" />
          <stop offset="100%" stopColor={colors.secondary} stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <rect width="400" height="170" fill={colors.bg} />
      <rect width="400" height="170" fill={`url(#grad-${streamId})`} />

      {/* Subtle Grid Lines */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        {[40, 80, 120].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="400" y2={y} />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="170" />
        ))}
      </g>

      {/* Stream-specific technical motif */}
      {streamId === 'power' && (
        <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M30 85 H110 L130 55 L155 115 L180 55 L205 115 L225 85 H370"
            stroke={colors.primary}
          />
          <circle cx="290" cy="85" r="24" stroke={colors.secondary} strokeDasharray="5 4" />
          <path d="M294 70 L282 87 H293 L286 101 L301 82 H290 Z" fill={colors.primary} stroke="none" />
        </g>
      )}

      {streamId === 'microelectronics' && (
        <g fill="none" strokeWidth="2">
          <rect x="145" y="40" width="110" height="90" rx="8" stroke={colors.primary} />
          <rect x="165" y="58" width="70" height="54" rx="4" stroke={colors.secondary} />
          {[55, 75, 95, 115].map((y) => (
            <g key={y}>
              <line x1="95" y1={y} x2="145" y2={y} stroke={colors.secondary} />
              <line x1="255" y1={y} x2="305" y2={y} stroke={colors.secondary} />
            </g>
          ))}
          <circle cx="200" cy="85" r="10" fill={colors.primary} fillOpacity="0.35" stroke={colors.primary} />
        </g>
      )}

      {streamId === 'electronics-communication' && (
        <g fill="none" strokeWidth="2.2" strokeLinecap="round">
          <path
            d="M25 110 Q 65 40 105 110 T 185 110 T 265 110 T 345 110"
            stroke={colors.primary}
          />
          <circle cx="200" cy="52" r="10" stroke={colors.secondary} />
          <path d="M180 38 A 28 28 0 0 1 220 38" stroke={colors.secondary} />
          <path d="M168 27 A 44 44 0 0 1 232 27" stroke={colors.primary} strokeOpacity="0.65" />
        </g>
      )}

      {streamId === 'computer' && (
        <g fill="none" strokeWidth="2">
          <rect x="70" y="45" width="70" height="80" rx="8" stroke={colors.primary} />
          <rect x="165" y="38" width="70" height="94" rx="8" stroke={colors.secondary} />
          <rect x="260" y="45" width="70" height="80" rx="8" stroke={colors.primary} />
          <path d="M140 72 H165 M140 98 H165 M235 72 H260 M235 98 H260" stroke={colors.secondary} />
          <circle cx="200" cy="85" r="14" stroke={colors.primary} />
        </g>
      )}

      {streamId === 'industrial-control' && (
        <g fill="none" strokeWidth="2.2">
          <rect x="65" y="60" width="70" height="46" rx="8" stroke={colors.primary} />
          <rect x="245" y="60" width="85" height="46" rx="8" stroke={colors.secondary} />
          <path d="M135 83 H245" stroke={colors.primary} />
          <path d="M287 106 V132 H100 V106" stroke={colors.secondary} strokeDasharray="6 4" />
          <circle cx="190" cy="83" r="10" fill={colors.bg} stroke={colors.secondary} />
        </g>
      )}
    </svg>
  );
}

/**
 * Accessible modal displaying full details of a selected student project.
 */
export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Header Artwork */}
            <div className="relative h-44 w-full overflow-hidden border-b border-border">
              <ProjectSchematic streamId={project.streamId} title={project.title} />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={projectsSection.modalLabels.close}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white transition hover:bg-slate-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="absolute bottom-3 left-5 rounded-md border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-xs text-cyan-300">
                {project.streamName}
              </span>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-text"
              >
                {project.title}
              </h3>

              {/* Metadata Grid */}
              <div className="mt-4 grid gap-3 rounded-xl border border-border bg-surface-elevated/55 p-4 sm:grid-cols-3">
                <div className="flex items-start gap-2">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {projectsSection.modalLabels.stream}
                    </p>
                    <p className="text-xs font-semibold text-text">{project.streamName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {projectsSection.modalLabels.year}
                    </p>
                    <p className="text-xs font-semibold text-text">{project.year}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {projectsSection.modalLabels.team}
                    </p>
                    <p className="text-xs font-semibold text-text">{project.team}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  {projectsSection.modalLabels.overview}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-text/95 sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Key Outcomes */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                  {projectsSection.modalLabels.highlights}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools & Technologies */}
              <div className="mt-6 border-t border-border/80 pt-5">
                <div className="mb-2.5 flex items-center gap-2 text-muted">
                  <Wrench className="h-3.5 w-3.5 text-accent-secondary" aria-hidden="true" />
                  <h4 className="font-mono text-xs uppercase tracking-wider">
                    {projectsSection.modalLabels.tools}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-text"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
