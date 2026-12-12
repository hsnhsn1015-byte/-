import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertTriangle,
  ArrowRight,
  Award,
} from 'lucide-react';
import { FINAL_QUIZ_QUESTIONS, QuizQuestion } from '../data/lectureData';

export const FinalQuizView: React.FC<{ onJumpToSection: (id: string) => void }> = ({
  onJumpToSection,
}) => {
  const [activePool, setActivePool] = useState<QuizQuestion[]>(FINAL_QUIZ_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  const q = activePool[currentIdx];
  const picked = q ? answers[q.id] : undefined;
  const isAnswered = picked !== undefined;

  const stats = useMemo(() => {
    const total = activePool.length;
    const correct = activePool.filter((item) => answers[item.id] === item.correctIndex).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    const wrongQuestions = activePool.filter((item) => answers[item.id] !== item.correctIndex);
    const weakBySection: Record<string, { sectionId: string; title: string; missed: number }> = {};
    for (const w of wrongQuestions) {
      if (!weakBySection[w.sectionId]) {
        weakBySection[w.sectionId] = {
          sectionId: w.sectionId,
          title: w.sectionTitle,
          missed: 0,
        };
      }
      weakBySection[w.sectionId].missed += 1;
    }

    return {
      total,
      correct,
      pct,
      wrongQuestions,
      weakSections: Object.values(weakBySection),
    };
  }, [activePool, answers]);

  const selectOption = (optIdx: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < activePool.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const retryAll = () => {
    setActivePool(FINAL_QUIZ_QUESTIONS);
    setAnswers({});
    setCurrentIdx(0);
    setFinished(false);
  };

  const retryWrongOnly = () => {
    if (stats.wrongQuestions.length === 0) return;
    setActivePool(stats.wrongQuestions);
    setAnswers({});
    setCurrentIdx(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="theme-surface rounded-2xl border p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
              <Award className="h-4 w-4" />
              <span>Final Quiz Results</span>
            </div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Score: {stats.correct} / {stats.total} ({stats.pct}%)
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {stats.wrongQuestions.length > 0 && (
              <button
                type="button"
                onClick={retryWrongOnly}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--danger-solid)] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry Wrong Questions ({stats.wrongQuestions.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={retryAll}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart Full 20-MCQ Quiz</span>
            </button>
          </div>
        </div>

        {stats.weakSections.length === 0 ? (
          <div className="rounded-xl border border-[var(--safe-border)] bg-[var(--safe-bg)] p-4 text-sm text-[var(--safe-text)] font-semibold">
            100% accuracy across every section and fine-print question.
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Weak Sections to Review
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {stats.weakSections.map((ws) => (
                <div
                  key={ws.sectionId}
                  className="rounded-lg border border-[var(--caution-border)] bg-[var(--caution-bg)] p-3 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">{ws.title}</div>
                    <div className="text-[var(--caution-text)]">Missed {ws.missed} question(s)</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(ws.sectionId)}
                    className="font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                  >
                    Review →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Progress Header */}
      <div className="theme-surface rounded-2xl border p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[var(--accent-text)]">
            Question {currentIdx + 1} of {activePool.length} · {q.sectionTitle}
          </span>
          <span className="font-mono-data text-[var(--text-muted)]">
            {q.questionType} {q.isFinePrint ? '· Fine print / Don’t Miss' : ''}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-200"
            style={{ width: `${((currentIdx + 1) / activePool.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="theme-surface rounded-2xl border p-5 sm:p-7 space-y-5">
        <div className="space-y-2">
          {q.isFinePrint && (
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--caution-text)]">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Fine print / Don&apos;t Miss Question</span>
            </div>
          )}
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
            {q.question}
          </h2>
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            const isSelected = picked === idx;
            let stateClass =
              'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)]';

            if (isAnswered) {
              if (isCorrect) {
                stateClass = 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)] font-semibold';
              } else if (isSelected) {
                stateClass = 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]';
              } else {
                stateClass = 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)] opacity-75';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => selectOption(idx)}
                disabled={isAnswered}
                className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${stateClass}`}
              >
                <span className="font-mono-data font-bold shrink-0">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="flex-1">{opt}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="h-4 w-4 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <strong
                className={
                  picked === q.correctIndex ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'
                }
              >
                {picked === q.correctIndex ? 'Correct Answer' : `Incorrect — Correct Option is ${String.fromCharCode(65 + q.correctIndex)}`}
              </strong>
              <span className="font-mono-data text-[var(--text-muted)]">{q.lectureReference}</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{q.explanation}</p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
              >
                <span>{currentIdx + 1 < activePool.length ? 'Next Question' : 'View Final Score'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
