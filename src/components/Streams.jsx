import React, { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import StreamCard, { STREAM_ICONS } from './StreamCard';
import StreamQuiz from './StreamQuiz';
import { streams, streamsSection } from '../data/streams';

/**
 * Interactive 5-stream explorer with accessible keyboard-navigable tabs,
 * detail card, and the "Which stream fits you?" quiz.
 */
export default function Streams({ onOpenProject, onJumpToProjects }) {
  const [selectedId, setSelectedId] = useState(streams[0].id);
  const streamPanelAnchorRef = useRef(null);
  const tabRefs = useRef([]);

  const selectedStream =
    streams.find((item) => item.id === selectedId) || streams[0];

  const handleRecommendStream = (streamId) => {
    setSelectedId(streamId);
    streamPanelAnchorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // Arrow-key navigation for WAI-ARIA tablist
  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % streams.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + streams.length) % streams.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = streams.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetStream = streams[nextIndex];
      setSelectedId(targetStream.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="streams"
      className="relative border-t border-border/70 bg-surface-elevated/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={streamsSection.eyebrow}
          title={streamsSection.title}
          subtitle={streamsSection.subtitle}
        />

        {/* Stream Selector Tabs */}
        <div
          ref={streamPanelAnchorRef}
          role="tablist"
          aria-label={streamsSection.tabListAriaLabel}
          className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 scroll-mt-24"
        >
          {streams.map((stream, index) => {
            const Icon = STREAM_ICONS[stream.icon];
            const isSelected = stream.id === selectedId;
            return (
              <button
                key={stream.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`stream-tab-${stream.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`stream-panel-${stream.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(stream.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`group flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-accent bg-surface shadow-glow-sm'
                    : 'border-border bg-surface/65 hover:border-accent/45 hover:bg-surface'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition ${
                    isSelected
                      ? 'border-accent/40 bg-accent/15 text-accent'
                      : 'border-border bg-surface-elevated text-muted group-hover:text-accent'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" aria-hidden="true" />}
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    0{index + 1}
                  </span>
                  <span
                    className={`block truncate font-display text-sm font-semibold ${
                      isSelected ? 'text-accent' : 'text-text'
                    }`}
                  >
                    {stream.shortName}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stream Detail Panel */}
        <AnimatePresence mode="wait">
          <StreamCard
            key={selectedStream.id}
            stream={selectedStream}
            onOpenProject={onOpenProject}
            onJumpToProjects={onJumpToProjects}
          />
        </AnimatePresence>

        {/* Interactive Stream Finder Quiz */}
        <StreamQuiz onRecommendStream={handleRecommendStream} />
      </div>
    </section>
  );
}
