import React, { useState } from 'react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../data/lectureData';

function findGlossaryMatch(phrase: string): GlossaryTerm | undefined {
  const lower = phrase.toLowerCase();
  return GLOSSARY_TERMS.find(
    (g) =>
      g.term.toLowerCase() === lower ||
      g.aliases?.some((a) => a.toLowerCase() === lower)
  );
}

interface InteractiveTextProps {
  text: string;
  highlightedTerms: string[];
}

export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, highlightedTerms }) => {
  const [activeTerm, setActiveTerm] = useState<{ label: string; entry: GlossaryTerm } | null>(null);

  if (!highlightedTerms.length) {
    return <span>{text}</span>;
  }

  // Build regex matching longest highlightedTerms first
  const sorted = [...highlightedTerms].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className="relative">
      {parts.map((part, idx) => {
        const matched = sorted.some((t) => t.toLowerCase() === part.toLowerCase());
        const glossaryEntry = matched ? findGlossaryMatch(part) : undefined;
        if (matched && glossaryEntry) {
          const isOpen = activeTerm?.label === `${idx}-${part}`;
          return (
            <span key={`${idx}-${part}`} className="relative inline-block">
              <button
                type="button"
                onClick={() =>
                  setActiveTerm(isOpen ? null : { label: `${idx}-${part}`, entry: glossaryEntry })
                }
                onMouseEnter={() => setActiveTerm({ label: `${idx}-${part}`, entry: glossaryEntry })}
                onMouseLeave={() => setActiveTerm(null)}
                className="underline decoration-dotted decoration-[var(--accent)] underline-offset-4 font-semibold text-[var(--accent-text)] hover:opacity-80 cursor-pointer text-left"
              >
                {part}
              </button>
              {isOpen && (
                <span
                  role="tooltip"
                  className="absolute left-0 top-full z-30 mt-1.5 w-64 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--text-primary)] shadow-lg"
                >
                  <span className="block font-bold text-[var(--accent-text)]">
                    {glossaryEntry.term} ({glossaryEntry.slideRef})
                  </span>
                  <span className="mt-1 block text-[var(--text-secondary)] leading-snug">
                    {glossaryEntry.definition}
                  </span>
                </span>
              )}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
