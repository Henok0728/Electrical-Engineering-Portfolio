import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Quote,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { feedbackList, feedbackSection } from '../data/feedback';

/**
 * Accessible testimonial carousel with keyboard arrow navigation,
 * auto-play, pause-on-hover/focus, and manual play/pause control.
 */
export default function Feedback() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const total = feedbackList.length;
  const activeItem = feedbackList[index];

  const goToNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || userPaused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = setInterval(goToNext, 6000);
    return () => clearInterval(timer);
  }, [goToNext, isPaused, userPaused]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrev();
    }
  };

  const effectivelyPaused = isPaused || userPaused;

  return (
    <section id="feedback" className="relative border-t border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={feedbackSection.eyebrow}
          title={feedbackSection.title}
          subtitle={feedbackSection.subtitle}
          align="center"
        />

        {/* Carousel Region */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={feedbackSection.carouselAriaLabel}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="mx-auto max-w-4xl rounded-2xl border border-border bg-surface p-6 shadow-lg sm:p-10"
        >
          {/* Top Status & Controls */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/75 pb-4">
            <span className="font-mono text-xs text-muted" aria-live="polite">
              {effectivelyPaused
                ? feedbackSection.pausedStatus
                : feedbackSection.playingStatus}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={
                  userPaused
                    ? feedbackSection.playLabel
                    : feedbackSection.pauseLabel
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 font-mono text-xs text-text transition hover:border-accent/60 hover:text-accent"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={goToPrev}
                aria-label={feedbackSection.previousLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-text transition hover:border-accent/60 hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label={feedbackSection.nextLabel}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-text transition hover:border-accent/60 hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active Slide */}
          <div className="min-h-[210px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <Quote
                    className="mt-1 h-8 w-8 shrink-0 text-accent/60"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-relaxed text-text sm:text-xl">
                    “{activeItem.quote}”
                  </p>
                </div>

                {/* Author Footer with SVG/Initials Avatar Placeholder */}
                <footer className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${activeItem.avatarGradient} font-display text-sm font-bold text-white shadow-md`}
                    >
                      {activeItem.initials}
                    </div>
                    <div>
                      <cite className="block font-display text-base font-bold not-italic text-text">
                        {activeItem.name}
                      </cite>
                      <span className="block text-xs text-muted sm:text-sm">
                        {activeItem.role} · {activeItem.affiliation}
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                    {activeItem.category}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Pagination Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {feedbackList.map((item, idx) => {
              const isCurrent = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`${item.name} (${idx + 1} / ${total})`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    isCurrent
                      ? 'w-8 bg-accent'
                      : 'w-2.5 bg-border hover:bg-muted'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
