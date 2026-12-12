import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/lectureData';

export const GlossaryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(GLOSSARY_TERMS.map((t) => t.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      const catOk = category === 'All' || t.category === category;
      const textOk =
        !q ||
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.aliases?.some((a) => a.toLowerCase().includes(q));
      return catOk && textOk;
    });
  }, [query, category]);

  return (
    <div className="space-y-5">
      <div className="theme-surface rounded-2xl border p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            Medical Terms Explained · Searchable Glossary
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Plain clinical definitions strictly aligned with the lecture ({GLOSSARY_TERMS.length} terms).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medical term or definition..."
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                  : 'bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="theme-surface rounded-xl border p-8 text-center text-sm text-[var(--text-muted)]">
          No lecture terms matched &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="theme-surface rounded-xl border p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{item.term}</h3>
                <span className="font-mono-data text-xs text-[var(--text-muted)]">
                  {item.category} · {item.slideRef}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
