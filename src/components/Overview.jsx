import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  Lightbulb,
  Globe,
  Wrench,
  Compass,
  CheckCircle2,
  Radio,
  ChevronRight,
  Rocket,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { overviewContent } from '../data/overview';

const ICON_MAP = {
  Lightbulb,
  Globe,
  Wrench,
};

/**
 * Animated SpaceX-style precision telemetry counter.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return undefined;
    }

    let frameId;
    const duration = 950;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span
      ref={ref}
      className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl"
    >
      {displayValue}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

/**
 * Subtle aerospace corner reticle markers for HUD framing.
 */
function HudCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-accent/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-accent/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent/60"
      />
    </>
  );
}

/**
 * Dynamic inline SVG telemetry schematic that adapts to the selected Overview pillar.
 */
function PillarVisualizer({ visualType, title }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border/80 bg-bg/85 p-4 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
          {overviewContent.visualizerLabels[visualType] || title}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" aria-hidden="true" />
        </span>
      </div>

      <svg
        viewBox="0 0 460 175"
        role="img"
        aria-label={title}
        className="h-44 w-full"
      >
        <defs>
          <linearGradient id="hudArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0.15" />
            <stop offset="50%" stopColor="rgb(var(--color-accent))" stopOpacity="0.9" />
            <stop offset="100%" stopColor="rgb(var(--color-accent-secondary))" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="planetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0.32" />
            <stop offset="100%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Faint reference grid */}
        <g stroke="rgb(var(--color-border))" strokeOpacity="0.35" strokeWidth="1">
          <line x1="0" y1="45" x2="460" y2="45" strokeDasharray="3 5" />
          <line x1="0" y1="90" x2="460" y2="90" strokeDasharray="3 5" />
          <line x1="0" y1="135" x2="460" y2="135" strokeDasharray="3 5" />
          <line x1="115" y1="0" x2="115" y2="175" strokeDasharray="3 5" />
          <line x1="230" y1="0" x2="230" y2="175" strokeDasharray="3 5" />
          <line x1="345" y1="0" x2="345" y2="175" strokeDasharray="3 5" />
        </g>

        {visualType === 'system-bridge' && (
          <g>
            {/* Three linked nodes: Physics/Energy -> Silicon -> Intelligent Software */}
            <path
              d="M78 88 H192 M268 88 H382"
              stroke="url(#hudArcGrad)"
              strokeWidth="2.5"
            />
            <motion.circle
              cy="88"
              r="4"
              fill="rgb(var(--color-accent))"
              animate={{ cx: [78, 192] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cy="88"
              r="4"
              fill="rgb(var(--color-accent-secondary))"
              animate={{ cx: [268, 382] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
            />

            {/* Node 1: Energy */}
            <circle
              cx="65"
              cy="88"
              r="34"
              fill="rgb(var(--color-surface))"
              stroke="rgb(var(--color-accent))"
              strokeWidth="1.8"
            />
            <text
              x="65"
              y="84"
              textAnchor="middle"
              fill="rgb(var(--color-text))"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="600"
            >
              ENERGY
            </text>
            <text
              x="65"
              y="99"
              textAnchor="middle"
              fill="rgb(var(--color-accent))"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              &amp; SIGNALS
            </text>

            {/* Node 2: Silicon Core */}
            <rect
              x="192"
              y="50"
              width="76"
              height="76"
              rx="10"
              fill="rgb(var(--color-surface-elevated))"
              stroke="rgb(var(--color-accent))"
              strokeWidth="2"
            />
            <rect
              x="204"
              y="62"
              width="52"
              height="52"
              rx="5"
              fill="rgb(var(--color-bg))"
              stroke="rgb(var(--color-accent-secondary))"
              strokeWidth="1.2"
            />
            <text
              x="230"
              y="86"
              textAnchor="middle"
              fill="rgb(var(--color-text))"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="700"
            >
              SILICON
            </text>
            <text
              x="230"
              y="99"
              textAnchor="middle"
              fill="rgb(var(--color-accent-secondary))"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              HARDWARE
            </text>

            {/* Node 3: Code & Control */}
            <circle
              cx="395"
              cy="88"
              r="34"
              fill="rgb(var(--color-surface))"
              stroke="rgb(var(--color-accent-secondary))"
              strokeWidth="1.8"
            />
            <text
              x="395"
              y="84"
              textAnchor="middle"
              fill="rgb(var(--color-text))"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="600"
            >
              SYSTEM
            </text>
            <text
              x="395"
              y="99"
              textAnchor="middle"
              fill="rgb(var(--color-accent-secondary))"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
            >
              SOFTWARE
            </text>
          </g>
        )}

        {visualType === 'orbital-impact' && (
          <g>
            <circle cx="230" cy="88" r="64" fill="url(#planetGlow)" />
            <circle
              cx="230"
              cy="88"
              r="32"
              fill="rgb(var(--color-surface-elevated))"
              stroke="rgb(var(--color-accent))"
              strokeWidth="1.8"
            />
            <text
              x="230"
              y="92"
              textAnchor="middle"
              fill="rgb(var(--color-text))"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fontWeight="600"
            >
              EARTH-LINK
            </text>

            {/* Tilted orbital rings */}
            <ellipse
              cx="230"
              cy="88"
              rx="135"
              ry="42"
              transform="rotate(-14 230 88)"
              fill="none"
              stroke="rgb(var(--color-accent))"
              strokeOpacity="0.55"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />
            <ellipse
              cx="230"
              cy="88"
              rx="105"
              ry="34"
              transform="rotate(18 230 88)"
              fill="none"
              stroke="rgb(var(--color-accent-secondary))"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />

            {/* Orbiting beacon */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '230px 88px' }}
            >
              <circle cx="355" cy="88" r="5.5" fill="rgb(var(--color-accent))" />
              <circle cx="105" cy="88" r="4.5" fill="rgb(var(--color-accent-secondary))" />
            </motion.g>

            {/* Sector Tags */}
            <text x="48" y="34" fill="rgb(var(--color-muted))" fontSize="9" fontFamily="var(--font-mono)">
              CLEAN GRID
            </text>
            <text x="355" y="34" fill="rgb(var(--color-muted))" fontSize="9" fontFamily="var(--font-mono)">
              SAT-COMMS
            </text>
            <text x="48" y="154" fill="rgb(var(--color-muted))" fontSize="9" fontFamily="var(--font-mono)">
              MED-TECH
            </text>
            <text x="355" y="154" fill="rgb(var(--color-muted))" fontSize="9" fontFamily="var(--font-mono)">
              AI SILICON
            </text>
          </g>
        )}

        {visualType === 'trajectory' && (
          <g>
            {/* Launch arc from Y1 to Y5 */}
            <path
              d="M36 142 C 130 140, 210 112, 418 34"
              fill="none"
              stroke="rgb(var(--color-border))"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <motion.path
              d="M36 142 C 130 140, 210 112, 418 34"
              fill="none"
              stroke="url(#hudArcGrad)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />

            {[
              { x: 46, y: 141, label: 'Y1-Y2' },
              { x: 165, y: 124, label: 'Y3 LAB' },
              { x: 295, y: 80, label: 'Y4 STREAM' },
              { x: 416, y: 35, label: 'Y5 LAUNCH' },
            ].map((pt, idx) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="6"
                  fill="rgb(var(--color-surface))"
                  stroke={idx >= 2 ? 'rgb(var(--color-accent-secondary))' : 'rgb(var(--color-accent))'}
                  strokeWidth="2.2"
                />
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  fill="rgb(var(--color-text))"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * SpaceX-inspired Mission Control Overview section with orbital horizon backdrop,
 * telemetry stat deck, interactive pillar visualizer, 4-stage flight plan, and career matrix.
 */
export default function Overview() {
  const [activePillarId, setActivePillarId] = useState(overviewContent.cards[0].id);
  const tabRefs = useRef([]);

  const activeCard =
    overviewContent.cards.find((c) => c.id === activePillarId) ||
    overviewContent.cards[0];

  const handlePillarKeyDown = (event, index) => {
    const count = overviewContent.cards.length;
    let nextIndex = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActivePillarId(overviewContent.cards[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-border/70 py-24 sm:py-28 space-starfield"
    >
      {/* Subtle architectural HUD grid overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hud-grid opacity-70" />

      {/* Cinematic Orbital Horizon Glow (SpaceX-style planetary rim) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[340px] w-[1100px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-56 w-full opacity-80"
        >
          <defs>
            <linearGradient id="orbitalHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
              <stop offset="30%" stopColor="rgb(var(--color-accent))" stopOpacity="0.55" />
              <stop offset="50%" stopColor="rgb(var(--color-text))" stopOpacity="0.8" />
              <stop offset="70%" stopColor="rgb(var(--color-accent-secondary))" stopOpacity="0.55" />
              <stop offset="100%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-80 210 Q 720 18 1520 210"
            stroke="url(#orbitalHorizon)"
            strokeWidth="1.6"
          />
          <path
            d="M40 235 Q 720 68 1400 235"
            stroke="rgb(var(--color-accent))"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Telemetry Status Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-widest text-accent">
            <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
            <span>{overviewContent.telemetryTag}</span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-surface/80 px-3 py-1 font-mono text-[11px] font-medium text-text backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{overviewContent.telemetryStatus}</span>
          </div>
        </motion.div>

        <SectionHeading
          eyebrow={overviewContent.eyebrow}
          title={overviewContent.title}
          subtitle={overviewContent.subtitle}
        />

        {/* SpaceX Telemetry Stat Deck */}
        <div className="relative mb-14 overflow-hidden rounded-2xl border border-border/90 bg-surface/75 shadow-2xl backdrop-blur-xl">
          <HudCorners />
          <div className="grid divide-y divide-border/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {overviewContent.stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between p-6 sm:p-7 transition hover:bg-surface-elevated/45"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-widest text-muted">
                    {stat.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-6 rounded-full bg-border transition-colors group-hover:bg-accent"
                  />
                </div>

                <div>
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wide text-text">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {stat.detail}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-5 h-0.5 w-full overflow-hidden rounded-full bg-border/60"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.15 + index * 0.1 }}
                    className="h-full bg-gradient-to-r from-accent to-accent-secondary"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Mission Pillars Console */}
        <div className="relative mb-14 rounded-2xl border border-border/90 bg-surface/80 p-5 shadow-2xl backdrop-blur-xl sm:p-8">
          <HudCorners />

          <div className="mb-6 flex flex-col gap-2 border-b border-border/75 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold tracking-tight text-text sm:text-2xl">
                {overviewContent.pillarsHeading}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {overviewContent.pillarsSubheading}
              </p>
            </div>
            <span className="font-mono text-xs text-accent">
              {activeCard.code} // {activeCard.metricValue}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Interactive Module Selector */}
            <div
              role="tablist"
              aria-label={overviewContent.pillarsHeading}
              className="flex flex-col gap-3 lg:col-span-5"
            >
              {overviewContent.cards.map((card, index) => {
                const Icon = ICON_MAP[card.icon] || Lightbulb;
                const isSelected = card.id === activeCard.id;

                return (
                  <button
                    key={card.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`overview-pillar-tab-${card.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`overview-pillar-panel-${card.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActivePillarId(card.id)}
                    onKeyDown={(e) => handlePillarKeyDown(e, index)}
                    className={`group relative flex items-start gap-4 rounded-xl border p-4 text-left transition sm:p-5 ${
                      isSelected
                        ? 'border-accent bg-surface-elevated/90 shadow-glow-sm'
                        : 'border-border/80 bg-bg/55 hover:border-accent/45 hover:bg-surface-elevated/40'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="overview-active-bar"
                        className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-accent"
                      />
                    )}

                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
                        isSelected
                          ? 'border-accent/50 bg-accent/15 text-accent'
                          : 'border-border bg-surface text-muted group-hover:text-accent'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                          {card.code}
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${
                            isSelected
                              ? 'translate-x-0.5 text-accent'
                              : 'text-muted group-hover:translate-x-0.5'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="mt-1 font-display text-lg font-semibold text-text">
                        {card.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {card.metricLabel}: <span className="text-text/90">{card.metricValue}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Live Visualizer & Briefing Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard.id}
                  role="tabpanel"
                  id={`overview-pillar-panel-${activeCard.id}`}
                  aria-labelledby={`overview-pillar-tab-${activeCard.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col justify-between gap-5 rounded-xl border border-border/80 bg-bg/60 p-5 sm:p-6"
                >
                  <PillarVisualizer
                    visualType={activeCard.visualType}
                    title={activeCard.title}
                  />

                  <div>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-2xl font-bold text-text">
                        {activeCard.title}
                      </h4>
                      <span className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-xs text-accent">
                        {activeCard.metricValue}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {activeCard.body}
                    </p>
                  </div>

                  <ul className="grid gap-2.5 border-t border-border/75 pt-4 sm:grid-cols-1">
                    {activeCard.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-text/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 4-Stage Flight Plan Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 rounded-2xl border border-border/90 bg-surface/75 p-6 backdrop-blur-xl sm:p-8"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <Rocket className="h-5 w-5 text-accent" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold tracking-tight text-text sm:text-xl">
              {overviewContent.trajectoryTitle}
            </h3>
          </div>

          <div className="relative grid gap-4 md:grid-cols-4">
            {/* Connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-6 hidden h-px bg-gradient-to-r from-accent via-accent-secondary to-accent md:block opacity-45"
            />

            {overviewContent.trajectory.map((stage, idx) => (
              <div
                key={stage.phase}
                className="relative rounded-xl border border-border/80 bg-bg/65 p-4 transition hover:border-accent/55"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex h-6 items-center rounded-md border border-accent/35 bg-surface px-2 font-mono text-[10px] font-semibold text-accent">
                    {stage.phase}
                  </span>
                  <span className="font-mono text-xs text-accent-secondary">
                    {stage.window}
                  </span>
                </div>
                <h4 className="font-display text-base font-semibold text-text">
                  {stage.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {stage.summary}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-3 block font-mono text-[10px] text-muted/70"
                >
                  0{idx + 1} / 04
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Career Destinations Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-2xl border border-border/90 bg-surface/80 p-6 backdrop-blur-xl sm:p-8"
        >
          <HudCorners />

          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-1.5 inline-flex items-center gap-2 text-accent">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-text">
                  {overviewContent.careerBlock.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {overviewContent.careerBlock.description}
              </p>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {overviewContent.careerBlock.paths.map((item) => (
              <li
                key={item.role}
                className="group flex flex-col justify-between rounded-xl border border-border/80 bg-bg/70 p-4 transition hover:border-accent/60 hover:shadow-glow-sm"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-accent">
                    {item.sector}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent-secondary transition-transform group-hover:scale-150"
                  />
                </div>
                <span className="font-display text-sm font-semibold text-text group-hover:text-accent transition-colors">
                  {item.role}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
