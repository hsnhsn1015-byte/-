import React from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Circle,
  BookOpen,
  Lightbulb,
  Star,
} from 'lucide-react';
import { LectureSection } from '../data/lectureData';
import { SECTION_GAMES } from '../data/gamesData';
import { SectionVisualSystem } from './MedicalIllustrations';
import { InteractiveText } from './InteractiveText';
import { MemoryGamesPanel } from './MemoryGames';

interface SectionCardProps {
  section: LectureSection;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
  onOpenGlossary: () => void;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  section,
  isCompleted,
  onToggleComplete,
  onOpenGlossary,
}) => {
  const games = SECTION_GAMES[section.id] || [];

  return (
    <article
      id={section.id}
      className="theme-surface rounded-2xl border p-5 sm:p-7 space-y-7"
    >
      {/* Section Header */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span>Section {section.number}</span>
            <span aria-hidden="true">·</span>
            <span>{section.slideRange}</span>
            <span aria-hidden="true">·</span>
            <span>{section.visualType}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {section.number}. {section.title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">{section.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onToggleComplete(section.id)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isCompleted
              ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)]'
          }`}
        >
          {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          <span>{isCompleted ? 'Studied' : 'Mark as Studied'}</span>
        </button>
      </header>

      {/* 1 & 2. VISUALS FIRST + "From the lecture" Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual System (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-3 order-1 lg:order-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Integrated Visual System
            </h3>
            <span className="text-xs text-[var(--text-muted)]">Interactive medical diagram</span>
          </div>
          <SectionVisualSystem sectionId={section.id} />
        </div>

        {/* From the lecture (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
              <h3 className="text-sm font-bold text-[var(--text-primary)]">From the lecture</h3>
            </div>
            <button
              type="button"
              onClick={onOpenGlossary}
              className="text-xs font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
            >
              Terms explained →
            </button>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Tap or hover underlined medical terms for plain definitions.
          </p>
          <div className="space-y-4">
            {section.blocks.map((block) => (
              <div
                key={block.heading}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-[var(--text-primary)]">{block.heading}</h4>
                  <span className="font-mono-data text-[11px] text-[var(--text-muted)]">{block.slides}</span>
                </div>
                <ul className="space-y-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)] list-disc pl-4">
                  {block.bullets.map((b, i) => (
                    <li key={i}>
                      <InteractiveText text={b} highlightedTerms={block.highlightedTerms} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Don't Miss Panel */}
      <section className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-bg)]/45 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-[var(--danger-text)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">
            Don&apos;t Miss · High-Risk, Fine Print &amp; Exceptions
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {section.dontMiss.map((item) => {
            const boxStyle =
              item.severity === 'danger'
                ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                : item.severity === 'caution'
                ? 'border-[var(--caution-border)] bg-[var(--caution-bg)] text-[var(--caution-text)]'
                : 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]';
            const Icon = item.severity === 'safe' ? ShieldCheck : AlertTriangle;

            return (
              <div key={item.id} className={`rounded-lg border p-3 text-xs space-y-1 ${boxStyle}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {item.topic}
                  </span>
                  <span className="font-mono-data text-[11px] opacity-90">
                    {item.isFinePrint ? 'Fine print · ' : ''}
                    {item.sourceNote}
                  </span>
                </div>
                <p className="text-[var(--text-primary)] leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Simply Explained & 7. Exam Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-[var(--caution-text)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Simply explained</h3>
          </div>
          <div className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
            {section.simplyExplained.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)]/50 p-4 space-y-2">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-[var(--accent-text)]" />
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Exam highlights</h3>
          </div>
          <ul className="space-y-1 text-xs text-[var(--text-primary)] list-disc pl-4 leading-relaxed">
            {section.examHighlights.map((hl, i) => (
              <li key={i}>{hl}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 6. Memory Games */}
      {games.length > 0 && <MemoryGamesPanel games={games} />}
    </article>
  );
};
