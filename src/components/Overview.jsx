import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Lightbulb, Globe, Wrench, Compass } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { overviewContent } from '../data/overview';

const ICON_MAP = {
  Lightbulb,
  Globe,
  Wrench,
};

/**
 * Animated number counter that counts smoothly from 0 to target when visible.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return undefined;
    }

    let frameId;
    const duration = 900;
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
    <span ref={ref} className="font-display text-3xl font-bold text-text sm:text-4xl">
      {displayValue}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

/**
 * Department Overview section: plain-language explanation, career paths,
 * and 4 animated stat counters. All copy comes from src/data/overview.js.
 */
export default function Overview() {
  return (
    <section id="overview" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={overviewContent.eyebrow}
          title={overviewContent.title}
          subtitle={overviewContent.subtitle}
        />

        {/* Animated Stat Counters */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewContent.stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/50 hover:shadow-glow-sm"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent to-accent-secondary opacity-70"
              />
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <p className="mt-2 text-sm font-semibold text-text">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Three Core Explanatory Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {overviewContent.cards.map((card, index) => {
            const Icon = ICON_MAP[card.icon] || Lightbulb;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7 transition hover:border-accent/45"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-text">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {card.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Career Paths Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mt-8 rounded-2xl border border-border bg-surface-elevated/60 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="mb-2 inline-flex items-center gap-2 text-accent">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-text">
                  {overviewContent.careerBlock.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {overviewContent.careerBlock.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2.5 lg:max-w-2xl lg:justify-end">
              {overviewContent.careerBlock.paths.map((path) => (
                <li
                  key={path}
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text shadow-sm"
                >
                  {path}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
