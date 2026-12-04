import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Activity } from 'lucide-react';
import { heroContent, siteMeta } from '../data/overview';

/**
 * Hero section with animated SVG circuit traces & flowing waveform,
 * department headline, CTAs, and program highlight chips.
 */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 pcb-grid"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-accent/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-accent-secondary/10 blur-[100px]"
      />

      {/* Animated Circuit Traces & Oscilloscope Waveform SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:opacity-60"
      >
        <defs>
          <linearGradient id="traceCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0" />
            <stop offset="50%" stopColor="rgb(var(--color-accent))" stopOpacity="0.85" />
            <stop offset="100%" stopColor="rgb(var(--color-accent-secondary))" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity="0.15" />
            <stop offset="50%" stopColor="rgb(var(--color-accent))" stopOpacity="0.7" />
            <stop offset="100%" stopColor="rgb(var(--color-accent-secondary))" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* PCB Trace Paths */}
        <path
          d="M-40 140 H260 L320 200 H610 L660 150 H980"
          stroke="rgb(var(--color-border))"
          strokeWidth="1.5"
        />
        <motion.path
          d="M-40 140 H260 L320 200 H610 L660 150 H980"
          stroke="url(#traceCyan)"
          strokeWidth="2.2"
          strokeDasharray="160 900"
          initial={{ strokeDashoffset: 1060 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        />

        <path
          d="M1480 450 H1140 L1070 380 H790 L720 440 H430"
          stroke="rgb(var(--color-border))"
          strokeWidth="1.5"
        />
        <motion.path
          d="M1480 450 H1140 L1070 380 H790 L720 440 H430"
          stroke="url(#traceCyan)"
          strokeWidth="2.2"
          strokeDasharray="180 900"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: 1080 }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
        />

        {/* Flowing sine/digital hybrid waveform */}
        <motion.path
          d="M0 510 Q 120 455 240 510 T 480 510 T 720 510 T 960 510 T 1200 510 T 1440 510"
          stroke="url(#waveGrad)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0.4, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Solder Pad Nodes */}
        {[
          { cx: 260, cy: 140 },
          { cx: 610, cy: 200 },
          { cx: 980, cy: 150 },
          { cx: 1070, cy: 380 },
          { cx: 790, cy: 380 },
          { cx: 430, cy: 440 },
        ].map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="5"
              fill="rgb(var(--color-surface))"
              stroke="rgb(var(--color-accent))"
              strokeWidth="2"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="2"
              fill="rgb(var(--color-accent-secondary))"
            />
          </g>
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-surface/85 px-3.5 py-1.5 backdrop-blur-sm">
              <Activity className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-wide text-accent">
                {heroContent.eyebrow}
              </span>
            </div>

            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
              {siteMeta.departmentFull}
            </p>

            <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
              {heroContent.titleLine1}{' '}
              <span className="bg-gradient-to-r from-accent via-sky-400 to-accent-secondary bg-clip-text text-transparent">
                {heroContent.titleAccent}
              </span>{' '}
              {heroContent.titleLine2}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {heroContent.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroContent.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-glow transition hover:brightness-110"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-6 py-3.5 text-sm font-semibold text-text transition hover:border-accent/60 hover:text-accent"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Decorative Circuit & Program Highlights Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-border bg-surface/90 p-6 shadow-xl backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between border-b border-border/80 pb-3">
                <span className="font-mono text-[11px] tracking-wider text-accent">
                  {heroContent.oscilloscopeLabel}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-accent-secondary" aria-hidden="true" />
                </span>
              </div>

              {/* Inline SVG Schematic Graphic */}
              <div className="mb-5 overflow-hidden rounded-xl border border-border/70 bg-bg/90 p-4 pcb-dots">
                <svg
                  viewBox="0 0 360 150"
                  role="img"
                  aria-label={siteMeta.departmentFull}
                  className="h-36 w-full"
                >
                  {/* Central IC Chip */}
                  <rect
                    x="130"
                    y="35"
                    width="100"
                    height="80"
                    rx="10"
                    fill="rgb(var(--color-surface-elevated))"
                    stroke="rgb(var(--color-accent))"
                    strokeWidth="2"
                  />
                  <rect
                    x="146"
                    y="51"
                    width="68"
                    height="48"
                    rx="4"
                    fill="rgb(var(--color-bg))"
                    stroke="rgb(var(--color-border))"
                    strokeWidth="1.2"
                  />
                  <text
                    x="180"
                    y="79"
                    textAnchor="middle"
                    fill="rgb(var(--color-accent))"
                    fontSize="13"
                    fontFamily="var(--font-mono)"
                    fontWeight="600"
                  >
                    {heroContent.chipLabel}
                  </text>

                  {/* Left Pins & Traces */}
                  {[48, 66, 84, 102].map((y, idx) => (
                    <g key={`l-${idx}`}>
                      <path
                        d={`M20 ${y} H130`}
                        stroke="rgb(var(--color-border))"
                        strokeWidth="2"
                      />
                      <motion.circle
                        cx="20"
                        cy={y}
                        r="3.5"
                        fill="rgb(var(--color-accent))"
                        animate={{ cx: [24, 126] }}
                        transition={{
                          duration: 2.2 + idx * 0.35,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  ))}

                  {/* Right Pins & Traces */}
                  {[48, 66, 84, 102].map((y, idx) => (
                    <g key={`r-${idx}`}>
                      <path
                        d={`M230 ${y} H340`}
                        stroke="rgb(var(--color-border))"
                        strokeWidth="2"
                      />
                      <motion.circle
                        cx="234"
                        cy={y}
                        r="3.5"
                        fill="rgb(var(--color-accent-secondary))"
                        animate={{ cx: [234, 336] }}
                        transition={{
                          duration: 2.4 + idx * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </g>
                  ))}
                </svg>
              </div>

              {/* Program Highlights */}
              <div className="grid gap-3">
                {heroContent.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-xl border border-border/70 bg-surface-elevated/55 px-4 py-2.5"
                  >
                    <span className="font-mono text-xs text-muted">{item.label}</span>
                    <span className="text-sm font-semibold text-text">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
