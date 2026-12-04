import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, BookOpen } from 'lucide-react';
import { curriculumSection } from '../data/curriculum';

/**
 * Displays one semester's course list with expandable course overviews
 * and visual badges differentiating common core vs. stream specialization.
 */
export default function SemesterAccordion({ semester }) {
  const [expandedCode, setExpandedCode] = useState(
    semester.courses[0]?.code || null
  );

  const totalCredits = semester.courses.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  const toggleCourse = (code) => {
    setExpandedCode((prev) => (prev === code ? null : code));
  };

  return (
    <div className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      {/* Semester Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-text">
            {semester.name}
          </h3>
          <p className="text-xs text-muted sm:text-sm">{semester.subtitle}</p>
        </div>

        <div className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-right">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
            {curriculumSection.totalCreditsLabel}
          </span>
          <span className="font-mono text-sm font-semibold text-accent">
            {totalCredits} {curriculumSection.creditsUnit}
          </span>
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-2.5">
        {semester.courses.map((course) => {
          const isOpen = expandedCode === course.code;
          const isStream = course.type === 'stream';
          const panelId = `course-panel-${semester.id}-${course.code.replace(/\s+/g, '-')}`;

          return (
            <div
              key={course.code}
              className={`overflow-hidden rounded-xl border transition ${
                isOpen
                  ? 'border-accent/60 bg-surface-elevated/50'
                  : 'border-border/80 bg-bg/50 hover:border-border'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleCourse(course.code)}
                className="flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      {course.code}
                    </span>

                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-medium ${
                        isStream
                          ? 'border border-accent-secondary/40 bg-accent-secondary/15 text-accent-secondary'
                          : 'border border-accent/30 bg-accent/10 text-accent'
                      }`}
                    >
                      {course.trackLabel ||
                        (isStream
                          ? curriculumSection.streamBadge
                          : curriculumSection.commonBadge)}
                    </span>

                    <span className="font-mono text-[11px] text-muted">
                      {course.credits} {curriculumSection.creditsUnit}
                    </span>
                  </div>

                  <p className="font-display text-sm font-semibold text-text sm:text-base">
                    {course.name}
                  </p>
                </div>

                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-accent' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border/70 px-4 py-3 text-sm leading-relaxed text-muted">
                      <div className="flex items-start gap-2.5">
                        <BookOpen
                          className="mt-1 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <p>{course.overview}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
