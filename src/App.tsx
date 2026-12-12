import React, { useState, useEffect } from 'react';
import { Sun, Moon, CheckCircle2, Circle } from 'lucide-react';
import { LECTURE_META, LECTURE_SECTIONS } from './data/lectureData';
import { SectionCard } from './components/SectionCard';
import { QuickRevisionView } from './components/QuickRevisionView';
import { GlossaryView } from './components/GlossaryView';
import { FinalQuizView } from './components/FinalQuizView';

type AppTab = 'study' | 'revision' | 'glossary' | 'quiz';

function safeGetStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Safe fallback when storage is unavailable
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = safeGetStorage('obgyn-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<AppTab>('study');
  const [activeSectionId, setActiveSectionId] = useState<string>(LECTURE_SECTIONS[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    const raw = safeGetStorage('obgyn-completed-sections');
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeSetStorage('obgyn-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    safeSetStorage('obgyn-completed-sections', JSON.stringify(completedIds));
  }, [completedIds]);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const jumpToSection = (id: string) => {
    setActiveSectionId(id);
    setActiveTab('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSection =
    LECTURE_SECTIONS.find((s) => s.id === activeSectionId) || LECTURE_SECTIONS[0];
  const progressPct = Math.round((completedIds.length / LECTURE_SECTIONS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Fixed Top-Right Sun/Moon Theme Toggle */}
      <button
        type="button"
        onClick={() => setDarkMode((d) => !d)}
        aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={darkMode ? 'Light mode' : 'Dark mode'}
        className="fixed top-3 right-3 z-50 inline-flex items-center justify-center h-10 w-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-md hover:border-[var(--accent)] transition-colors cursor-pointer"
      >
        {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
      </button>

      {/* Top Navigation Bar (3-zone contract + room for fixed top-corner theme toggle) */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm pr-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('study')}
            className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Obstetrics Study Guide
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {[
              { id: 'study', label: 'Lecture Map' },
              { id: 'revision', label: 'Quick Revision' },
              { id: 'glossary', label: 'Glossary' },
              { id: 'quiz', label: 'Final Quiz' },
            ].map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => setActiveTab(nav.id as AppTab)}
                className={`whitespace-nowrap shrink-0 transition-colors pb-1 border-b-2 cursor-pointer ${
                  activeTab === nav.id
                    ? 'border-[var(--accent)] text-[var(--text-primary)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              20-MCQ Exam
            </button>
          </div>
        </div>

        {/* Mobile Secondary Tab Strip */}
        <div className="md:hidden border-t border-[var(--border-hairline)] px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {[
            { id: 'study', label: 'Lecture Map' },
            { id: 'revision', label: 'Quick Revision' },
            { id: 'glossary', label: 'Glossary' },
            { id: 'quiz', label: 'Final Quiz' },
          ].map((nav) => (
            <button
              key={nav.id}
              type="button"
              onClick={() => setActiveTab(nav.id as AppTab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === nav.id
                  ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Lecture Hero / Context Strip */}
        {activeTab === 'study' && (
          <section className="theme-surface rounded-2xl border p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <div className="text-xs font-medium text-[var(--text-muted)]">
                  {LECTURE_META.lecturer} · {LECTURE_META.course} · {LECTURE_META.totalSlides} slides
                </div>
                <h1 className="text-xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
                  {LECTURE_META.title}
                </h1>
              </div>

              {/* Progress Tracker */}
              <div className="w-full sm:w-56 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">Study Progress</span>
                  <span className="font-mono-data font-bold text-[var(--accent-text)]">
                    {completedIds.length}/{LECTURE_SECTIONS.length} ({progressPct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Lecture Map (Clickable overview in exact lecture order) */}
            <div className="space-y-2 pt-1">
              <div className="text-xs font-bold text-[var(--text-secondary)]">
                Lecture Map (Exact Lecture Order)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {LECTURE_SECTIONS.map((sec) => {
                  const isActive = sec.id === activeSectionId;
                  const isDone = completedIds.includes(sec.id);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setActiveSectionId(sec.id)}
                      className={`text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-muted)]">
                        <span>
                          {sec.number} · {sec.slideRange}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--safe-text)] shrink-0" />
                        ) : (
                          <Circle className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                        )}
                      </div>
                      <div className="mt-1 text-xs font-bold text-[var(--text-primary)] line-clamp-2">
                        {sec.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Active View */}
        {activeTab === 'study' && (
          <div className="space-y-5">
            <SectionCard
              key={activeSection.id}
              section={activeSection}
              isCompleted={completedIds.includes(activeSection.id)}
              onToggleComplete={toggleComplete}
              onOpenGlossary={() => setActiveTab('glossary')}
            />

            {/* Previous / Next Section Navigation */}
            <div className="flex items-center justify-between gap-3">
              {(() => {
                const idx = LECTURE_SECTIONS.findIndex((s) => s.id === activeSection.id);
                const prev = idx > 0 ? LECTURE_SECTIONS[idx - 1] : null;
                const next = idx < LECTURE_SECTIONS.length - 1 ? LECTURE_SECTIONS[idx + 1] : null;
                return (
                  <>
                    <button
                      type="button"
                      disabled={!prev}
                      onClick={() => prev && jumpToSection(prev.id)}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                    >
                      ← {prev ? `${prev.number}. ${prev.title}` : 'Start of Lecture'}
                    </button>
                    {next ? (
                      <button
                        type="button"
                        onClick={() => jumpToSection(next.id)}
                        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
                      >
                        Next: {next.number}. {next.title} →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveTab('quiz')}
                        className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
                      >
                        Proceed to 20-MCQ Final Quiz →
                      </button>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {activeTab === 'revision' && <QuickRevisionView onJumpToSection={jumpToSection} />}
        {activeTab === 'glossary' && <GlossaryView />}
        {activeTab === 'quiz' && <FinalQuizView onJumpToSection={jumpToSection} />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-4 px-4 sm:px-6 text-center text-xs text-[var(--text-muted)]">
        Offline Study App · Strictly aligned to Prof. Dr. Yasamin Hamza Sharif&apos;s Obstetric Lecture (Slides 1–40)
      </footer>
    </div>
  );
}
