import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, ArrowRight, Check } from 'lucide-react';
import { streamQuiz, streams } from '../data/streams';

/**
 * Interactive 5-question "Which stream fits you?" quiz.
 * Computes weighted stream compatibility and jumps to the recommended stream.
 */
export default function StreamQuiz({ onRecommendStream }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = streamQuiz.questions;
  const totalQuestions = questions.length;
  const isComplete = Object.keys(answers).length === totalQuestions;
  const currentQuestion = questions[currentIndex];

  const results = useMemo(() => {
    const scores = {};
    streams.forEach((s) => {
      scores[s.id] = 0;
    });

    Object.entries(answers).forEach(([qId, optionId]) => {
      const q = questions.find((item) => item.id === qId);
      const opt = q?.options.find((o) => o.id === optionId);
      if (opt?.weights) {
        Object.entries(opt.weights).forEach(([streamId, weight]) => {
          scores[streamId] = (scores[streamId] || 0) + weight;
        });
      }
    });

    const ranked = streams
      .map((s) => ({
        stream: s,
        score: scores[s.id] || 0,
      }))
      .sort((a, b) => b.score - a.score);

    const maxPossible = Math.max(ranked[0]?.score || 1, 1);

    return {
      top: ranked[0]?.stream || streams[0],
      ranked: ranked.map((item) => ({
        ...item,
        percent: Math.round((item.score / maxPossible) * 100),
      })),
    };
  }, [answers, questions]);

  const handleSelectOption = (questionId, optionId) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
  };

  const progressPercent = Math.round(
    (Object.keys(answers).length / totalQuestions) * 100
  );

  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-surface via-surface to-surface-elevated/80 p-6 shadow-lg sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Quiz Intro */}
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {streamQuiz.eyebrow}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold text-text">
            {streamQuiz.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {streamQuiz.subtitle}
          </p>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-muted">
              <span>
                {streamQuiz.questionCounterLabel}{' '}
                {Math.min(Object.keys(answers).length + (isComplete ? 0 : 1), totalQuestions)}{' '}
                {streamQuiz.ofLabel} {totalQuestions}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2 w-full overflow-hidden rounded-full bg-border/60"
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>

            {/* Step Dots */}
            <div className="mt-3 flex items-center gap-2">
              {questions.map((q, idx) => {
                const answered = Boolean(answers[q.id]);
                const active = !isComplete && idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`${streamQuiz.questionCounterLabel} ${idx + 1}`}
                    className={`h-2.5 flex-1 rounded-full transition ${
                      active
                        ? 'bg-accent'
                        : answered
                        ? 'bg-accent/55'
                        : 'bg-border'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Interactive Question / Result Area */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="rounded-xl border border-border bg-bg/70 p-5 sm:p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {streamQuiz.questionCounterLabel} {currentIndex + 1} {streamQuiz.ofLabel}{' '}
                  {totalQuestions}
                </p>
                <h4 className="mt-2 font-display text-lg font-semibold text-text sm:text-xl">
                  {currentQuestion.prompt}
                </h4>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((option) => {
                    const isSelected = answers[currentQuestion.id] === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          handleSelectOption(currentQuestion.id, option.id)
                        }
                        className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                          isSelected
                            ? 'border-accent bg-accent/15 text-text shadow-glow-sm'
                            : 'border-border bg-surface text-muted hover:border-accent/50 hover:text-text'
                        }`}
                      >
                        <span className="leading-relaxed">{option.text}</span>
                        {isSelected && (
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl border border-accent/45 bg-bg/80 p-5 sm:p-6"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-accent-secondary">
                  {streamQuiz.resultEyebrow}
                </span>
                <p className="mt-1 text-sm text-muted">{streamQuiz.resultIntro}</p>
                <h4 className="mt-1 font-display text-2xl font-bold text-text sm:text-3xl">
                  {results.top.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {results.top.tagline}
                </p>

                {/* Compatibility Breakdown */}
                <div className="mt-5 space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted">
                    {streamQuiz.scoreBreakdownLabel}
                  </p>
                  {results.ranked.map(({ stream, percent }) => (
                    <div key={stream.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-text">{stream.name}</span>
                        <span className="font-mono text-muted">{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-500"
                          style={{ width: `${Math.max(percent, 8)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRecommendStream(results.top.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-glow-sm transition hover:brightness-110"
                  >
                    <span>{streamQuiz.exploreButtonLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition hover:border-accent/50"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{streamQuiz.retakeButtonLabel}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
