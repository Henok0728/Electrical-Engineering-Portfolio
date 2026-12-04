import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable section header with monospace eyebrow, display title, and subtitle.
 * All text props are passed in from data files.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-3xl mb-12 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-accent font-medium mb-3">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-secondary" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
