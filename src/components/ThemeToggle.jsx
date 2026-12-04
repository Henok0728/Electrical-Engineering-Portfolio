import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { siteMeta } from '../data/overview';

/**
 * Accessible light/dark mode toggle button.
 * Labels are pulled from src/data/overview.js (siteMeta.themeToggle).
 */
export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  const ariaLabel = isDark
    ? siteMeta.themeToggle.switchToLight
    : siteMeta.themeToggle.switchToDark;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      aria-pressed={isDark}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/90 px-3 py-2 text-xs font-mono font-medium text-text shadow-sm transition hover:border-accent/60 hover:text-accent"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
          <span className="hidden sm:inline">{siteMeta.themeToggle.lightLabel}</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="hidden sm:inline">{siteMeta.themeToggle.darkLabel}</span>
        </>
      )}
    </button>
  );
}
