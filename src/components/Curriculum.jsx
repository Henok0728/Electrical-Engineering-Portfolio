import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import SemesterAccordion from './SemesterAccordion';
import { curriculumSection, curriculumYears } from '../data/curriculum';

/**
 * 5-Year / 10-Semester Curriculum Explorer with accessible year tabs
 * and visual legend distinguishing common core vs. stream courses.
 */
export default function Curriculum() {
  const [selectedYear, setSelectedYear] = useState(curriculumYears[0].year);
  const tabRefs = useRef([]);

  const activeYearObj =
    curriculumYears.find((y) => y.year === selectedYear) || curriculumYears[0];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % curriculumYears.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex =
        (index - 1 + curriculumYears.length) % curriculumYears.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = curriculumYears.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedYear(curriculumYears[nextIndex].year);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="curriculum"
      className="relative border-t border-border/70 bg-surface-elevated/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={curriculumSection.eyebrow}
          title={curriculumSection.title}
          subtitle={curriculumSection.subtitle}
        />

        {/* Common vs Stream Legend Callout */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-text">
                {curriculumSection.legendTitle}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {curriculumSection.legendDescription}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {curriculumSection.commonBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent-secondary/40 bg-accent-secondary/15 px-3 py-1 font-mono text-xs font-medium text-accent-secondary">
              <span
                className="h-2 w-2 rounded-full bg-accent-secondary"
                aria-hidden="true"
              />
              {curriculumSection.streamBadge}
            </span>
          </div>
        </div>

        {/* Year Tabs */}
        <div
          role="tablist"
          aria-label={curriculumSection.yearTabAriaLabel}
          className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {curriculumYears.map((item, idx) => {
            const isSelected = item.year === selectedYear;
            return (
              <button
                key={item.year}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`year-tab-${item.year}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`year-panel-${item.year}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedYear(item.year)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  isSelected
                    ? 'border-accent bg-surface shadow-glow-sm'
                    : 'border-border bg-surface/65 hover:border-accent/45 hover:bg-surface'
                }`}
              >
                <span
                  className={`block font-display text-base font-bold ${
                    isSelected ? 'text-accent' : 'text-text'
                  }`}
                >
                  {item.tabLabel}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[11px] text-muted">
                  {item.focusBadge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Year Summary Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="font-display text-lg font-semibold text-text">
            {activeYearObj.tabLabel}:{' '}
            <span className="font-normal text-muted">{activeYearObj.subtitle}</span>
          </p>
          <span className="font-mono text-xs text-muted">
            {curriculumSection.expandHint}
          </span>
        </div>

        {/* Two Semesters Side-by-Side */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeYearObj.year}
            role="tabpanel"
            id={`year-panel-${activeYearObj.year}`}
            aria-labelledby={`year-tab-${activeYearObj.year}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            {activeYearObj.semesters.map((semester) => (
              <SemesterAccordion key={semester.id} semester={semester} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
