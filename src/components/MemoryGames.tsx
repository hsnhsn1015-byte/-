import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
} from 'lucide-react';
import {
  SectionGame,
  OrderGame,
  MatchGame,
  CategorizeGame,
  LabelDiagramGame,
  FlipCardsGame,
  OddOneOutGame,
  TrueFalseGame,
  SpotDangerGame,
} from '../data/gamesData';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---------------- 1. ORDER GAME (Drag or Tap Up/Down) ---------------- */
const OrderGameView: React.FC<{ game: OrderGame }> = ({ game }) => {
  const initialOrder = useMemo(() => {
    const shuffled = shuffleArray(game.items);
    if (shuffled.every((v, i) => v === game.items[i]) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    return shuffled;
  }, [game]);

  const [items, setItems] = useState<string[]>(initialOrder);
  const [checked, setChecked] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    setChecked(false);
  };

  const reset = () => {
    setItems(shuffleArray(game.items));
    setChecked(false);
  };

  const allCorrect = checked && items.every((item, idx) => item === game.items[idx]);

  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--text-secondary)]">{game.instruction} (Drag rows or use arrows.)</p>
      <div className="space-y-1.5">
        {items.map((item, idx) => {
          const isCorrectPos = checked && item === game.items[idx];
          const isWrongPos = checked && item !== game.items[idx];
          return (
            <div
              key={item}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== idx) {
                  move(dragIdx, idx);
                }
                setDragIdx(null);
              }}
              className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors cursor-grab ${
                isCorrectPos
                  ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                  : isWrongPos
                  ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-data font-bold text-[var(--text-muted)]">{idx + 1}.</span>
                <span className="font-medium">{item}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, idx - 1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="rounded border border-[var(--border-hairline)] p-1 hover:bg-[var(--bg-elevated)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, idx + 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move down"
                  className="rounded border border-[var(--border-hairline)] p-1 hover:bg-[var(--bg-elevated)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 cursor-pointer"
        >
          Check Order
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </button>
        {checked && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${
              allCorrect ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'
            }`}
          >
            {allCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {allCorrect ? 'All steps in correct lecture order!' : 'Highlighted items are out of sequence.'}
          </span>
        )}
      </div>
      {checked && !allCorrect && (
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Correct sequence:</strong>{' '}
          {game.items.map((it, i) => `${i + 1}) ${it}`).join(' → ')}
        </div>
      )}
    </div>
  );
};

/* ---------------- 2. MATCH GAME ---------------- */
const MatchGameView: React.FC<{ game: MatchGame }> = ({ game }) => {
  const rightChoices = useMemo(() => shuffleArray(game.pairs.map((p) => p.right)), [game]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const handleRightTap = (rightVal: string) => {
    if (!selectedLeft) return;
    setMatches((prev) => ({ ...prev, [selectedLeft]: rightVal }));
    setSelectedLeft(null);
    setChecked(false);
  };

  const reset = () => {
    setMatches({});
    setSelectedLeft(null);
    setChecked(false);
  };

  const allMatched = Object.keys(matches).length === game.pairs.length;
  const score = game.pairs.filter((p) => matches[p.left] === p.right).length;

  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          {game.pairs.map((p) => {
            const assigned = matches[p.left];
            const isSel = selectedLeft === p.left;
            const isRight = checked && assigned === p.right;
            const isWrong = checked && assigned !== p.right;
            return (
              <button
                key={p.left}
                type="button"
                onClick={() => setSelectedLeft(p.left)}
                className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
                  isRight
                    ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                    : isWrong
                    ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                    : isSel
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                }`}
              >
                <div className="font-semibold">{p.left}</div>
                {assigned && (
                  <div className="mt-1 text-[11px] text-[var(--text-muted)] truncate">→ {assigned}</div>
                )}
              </button>
            );
          })}
        </div>
        <div className="space-y-1.5">
          {rightChoices.map((r) => {
            const used = Object.values(matches).includes(r);
            return (
              <button
                key={r}
                type="button"
                onClick={() => handleRightTap(r)}
                disabled={!selectedLeft}
                className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer disabled:cursor-default ${
                  used
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : selectedLeft
                    ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setChecked(true)}
          disabled={!allMatched}
          className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 disabled:opacity-40 cursor-pointer"
        >
          Check Matches
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </button>
        {checked && (
          <span className={`text-xs font-semibold ${score === game.pairs.length ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'}`}>
            {score}/{game.pairs.length} matched correctly
          </span>
        )}
      </div>
      {checked && score < game.pairs.length && (
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs space-y-1 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Correct pairs:</strong>
          {game.pairs.map((p) => (
            <div key={p.left}>• <strong>{p.left}</strong> → {p.right}</div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------------- 3. CATEGORIZE GAME ---------------- */
const CategorizeGameView: React.FC<{ game: CategorizeGame }> = ({ game }) => {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const assign = (itemText: string, catId: string) => {
    setAssignments((prev) => ({ ...prev, [itemText]: catId }));
    setSelectedItem(null);
    setChecked(false);
  };

  const reset = () => {
    setAssignments({});
    setSelectedItem(null);
    setChecked(false);
  };

  const unassigned = game.items.filter((i) => !assignments[i.text]);
  const allAssigned = unassigned.length === 0;
  const correctCount = game.items.filter((i) => assignments[i.text] === i.categoryId).length;

  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--text-secondary)]">
        {game.instruction} (Tap an item, then tap a category box, or drag &amp; drop.)
      </p>

      {unassigned.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {unassigned.map((item) => (
            <button
              key={item.text}
              type="button"
              draggable
              onDragStart={() => setSelectedItem(item.text)}
              onClick={() => setSelectedItem(item.text)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                selectedItem === item.text
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              {item.text}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {game.categories.map((cat) => {
          const catItems = game.items.filter((i) => assignments[i.text] === cat.id);
          return (
            <div
              key={cat.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => selectedItem && assign(selectedItem, cat.id)}
              onClick={() => selectedItem && assign(selectedItem, cat.id)}
              className={`rounded-lg border p-3 min-h-[100px] transition-colors ${
                selectedItem
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30 cursor-pointer'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="text-xs font-bold text-[var(--text-primary)] mb-2">{cat.label}</div>
              <div className="space-y-1.5">
                {catItems.map((it) => {
                  const ok = checked && it.categoryId === cat.id;
                  const bad = checked && it.categoryId !== cat.id;
                  return (
                    <div
                      key={it.text}
                      className={`rounded border px-2 py-1 text-xs ${
                        ok
                          ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                          : bad
                          ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                      }`}
                    >
                      {it.text}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setChecked(true)}
          disabled={!allAssigned}
          className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 disabled:opacity-40 cursor-pointer"
        >
          Check Categories
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </button>
        {checked && (
          <span className={`text-xs font-semibold ${correctCount === game.items.length ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'}`}>
            {correctCount}/{game.items.length} sorted correctly
          </span>
        )}
      </div>
    </div>
  );
};

/* ---------------- 4. LABEL DIAGRAM GAME ---------------- */
const LabelDiagramView: React.FC<{ game: LabelDiagramGame }> = ({ game }) => {
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const placeOnTarget = (targetId: string) => {
    if (!selectedLabel) return;
    setPlaced((prev) => ({ ...prev, [targetId]: selectedLabel }));
    setSelectedLabel(null);
    setChecked(false);
  };

  const reset = () => {
    setPlaced({});
    setSelectedLabel(null);
    setChecked(false);
  };

  const score = game.targets.filter((t) => placed[t.id] === t.answer).length;
  const allPlaced = Object.keys(placed).length === game.targets.length;

  return (
    <div className="space-y-3">
      <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
      <div className="flex flex-wrap gap-1.5">
        {game.labels.map((lbl) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setSelectedLabel(lbl)}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
              selectedLabel === lbl
                ? 'border-[var(--accent)] bg-[var(--accent)] text-white dark:text-slate-950'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="relative rounded-lg border border-[var(--border-hairline)] bg-[var(--svg-bg)] overflow-hidden">
        <svg viewBox="0 0 320 220" className="w-full max-h-60">
          {game.diagramType === 'uterus-segments' && (
            <>
              <path d="M95,18 C95,4 225,4 225,18 L205,125 L182,155 L138,155 L115,125 Z" fill="var(--svg-organ-uterus)" fillOpacity="0.4" stroke="var(--svg-organ-uterus-stroke)" strokeWidth="2" />
              <line x1="110" y1="95" x2="210" y2="95" stroke="var(--svg-stroke)" strokeDasharray="4 3" />
              <rect x="142" y="155" width="36" height="24" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" />
              <rect x="136" y="180" width="48" height="32" fill="var(--svg-organ-bladder)" fillOpacity="0.4" stroke="var(--svg-organ-bladder-stroke)" />
            </>
          )}
          {game.diagramType === 'auscultation-abdomen' && (
            <>
              <ellipse cx="160" cy="115" rx="75" ry="90" fill="var(--svg-organ-uterus)" fillOpacity="0.32" stroke="var(--svg-organ-uterus-stroke)" strokeWidth="2" />
              <circle cx="160" cy="115" r="4" fill="var(--svg-muted)" />
            </>
          )}
          {game.diagramType === 'skin-map' && (
            <>
              <circle cx="160" cy="34" r="22" fill="var(--svg-skin)" fillOpacity="0.45" stroke="var(--svg-skin-stroke)" strokeWidth="1.5" />
              <path d="M115,65 L205,65 L212,195 L108,195 Z" fill="var(--svg-skin)" fillOpacity="0.32" stroke="var(--svg-skin-stroke)" strokeWidth="1.5" />
              <line x1="160" y1="120" x2="160" y2="190" stroke="#7c2d12" strokeWidth="2.5" />
            </>
          )}

          {game.targets.map((t, i) => {
            const cx = (t.x / 100) * 320;
            const cy = (t.y / 100) * 220;
            const assigned = placed[t.id];
            const ok = checked && assigned === t.answer;
            const bad = checked && assigned !== t.answer;
            return (
              <g key={t.id} onClick={() => placeOnTarget(t.id)} className="cursor-pointer">
                <circle
                  cx={cx}
                  cy={cy}
                  r="13"
                  fill={ok ? 'var(--safe-solid)' : bad ? 'var(--danger-solid)' : assigned ? 'var(--accent)' : 'var(--svg-card)'}
                  stroke="var(--svg-text)"
                  strokeWidth="1.5"
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill={assigned || ok || bad ? '#ffffff' : 'var(--svg-text)'}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
          {game.targets.map((t, i) => {
            const assigned = placed[t.id];
            const ok = checked && assigned === t.answer;
            const bad = checked && assigned !== t.answer;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => placeOnTarget(t.id)}
                className={`text-left rounded border px-2 py-1.5 cursor-pointer ${
                  ok
                    ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                    : bad
                    ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                <strong>Point {i + 1}:</strong> {assigned || 'Tap a label above, then tap here'}
                {bad && <span className="block text-[11px] font-semibold mt-0.5">Correct: {t.answer}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setChecked(true)}
          disabled={!allPlaced}
          className="rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950 disabled:opacity-40 cursor-pointer"
        >
          Check Diagram Labels
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </button>
        {checked && (
          <span className={`text-xs font-semibold ${score === game.targets.length ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'}`}>
            {score}/{game.targets.length} labels correct
          </span>
        )}
      </div>
    </div>
  );
};

/* ---------------- 5. FLIP CARDS ---------------- */
const FlipCardsView: React.FC<{ game: FlipCardsGame }> = ({ game }) => {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
        <button
          type="button"
          onClick={() => setFlipped({})}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Cards
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {game.cards.map((c, idx) => {
          const isFlipped = !!flipped[idx];
          return (
            <button
              key={c.front}
              type="button"
              onClick={() => setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              className={`text-left rounded-lg border p-3.5 min-h-[88px] transition-colors cursor-pointer ${
                isFlipped
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
                <span>{isFlipped ? 'Answer' : 'Question · Tap to flip'}</span>
                {c.tag && <span>{c.tag}</span>}
              </div>
              <div className="mt-1.5 text-xs font-semibold text-[var(--text-primary)] leading-snug">
                {isFlipped ? c.back : c.front}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- 6. ODD ONE OUT ---------------- */
const OddOneOutView: React.FC<{ game: OddOneOutGame }> = ({ game }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Retry
        </button>
      </div>
      {game.rounds.map((r, rIdx) => {
        const picked = answers[rIdx];
        const answered = picked !== undefined;
        return (
          <div key={r.prompt} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2">
            <div className="text-xs font-bold text-[var(--text-primary)]">{r.prompt}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {r.options.map((opt, oIdx) => {
                const isPicked = picked === oIdx;
                const isOdd = oIdx === r.oddIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [rIdx]: oIdx }))}
                    className={`text-left rounded-md border px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                      !answered
                        ? 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                        : isOdd
                        ? 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)] font-semibold'
                        : isPicked
                        ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className="text-xs text-[var(--text-secondary)] pt-1">
                <strong className={picked === r.oddIndex ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'}>
                  {picked === r.oddIndex ? 'Correct: ' : 'Incorrect — '}
                </strong>
                {r.explanation}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- 7. TRUE / FALSE CARDS ---------------- */
const TrueFalseView: React.FC<{ game: TrueFalseGame }> = ({ game }) => {
  const [responses, setResponses] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
        <button
          type="button"
          onClick={() => setResponses({})}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Retry
        </button>
      </div>
      <div className="space-y-2">
        {game.statements.map((st, idx) => {
          const picked = responses[idx];
          const answered = picked !== undefined;
          const isCorrect = answered && picked === st.isTrue;
          return (
            <div key={st.text} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2">
              <div className="text-xs font-medium text-[var(--text-primary)]">{st.text}</div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResponses((p) => ({ ...p, [idx]: true }))}
                  className={`rounded px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    picked === true
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white dark:text-slate-950'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  True
                </button>
                <button
                  type="button"
                  onClick={() => setResponses((p) => ({ ...p, [idx]: false }))}
                  className={`rounded px-3 py-1 text-xs font-semibold border cursor-pointer ${
                    picked === false
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-white dark:text-slate-950'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                  }`}
                >
                  False
                </button>
                {answered && (
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold ${isCorrect ? 'text-[var(--safe-text)]' : 'text-[var(--danger-text)]'}`}>
                    {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                    {st.correction}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- 8. SPOT THE DANGER ---------------- */
const SpotDangerView: React.FC<{ game: SpotDangerGame }> = ({ game }) => {
  const [tapped, setTapped] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-secondary)]">{game.instruction}</p>
        <button
          type="button"
          onClick={() => setTapped({})}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Retry
        </button>
      </div>
      {game.scenarios.map((sc) => (
        <div key={sc.sceneTitle} className="space-y-2">
          <div className="text-xs font-bold text-[var(--text-primary)]">{sc.sceneTitle}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sc.findings.map((f) => {
              const revealed = !!tapped[f.id];
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTapped((p) => ({ ...p, [f.id]: true }))}
                  className={`text-left rounded-lg border p-3 text-xs transition-colors cursor-pointer ${
                    !revealed
                      ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'
                      : f.isDanger
                      ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                      : 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                  }`}
                >
                  <div className="flex items-start gap-1.5 font-semibold">
                    {revealed && (
                      f.isDanger ? <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" /> : <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <span>{f.label}</span>
                  </div>
                  {revealed && <p className="mt-1.5 text-[11px] opacity-95">{f.reason}</p>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------------- ROUTER ---------------- */
export const MemoryGamesPanel: React.FC<{ games: SectionGame[] }> = ({ games }) => {
  const [activeGameIdx, setActiveGameIdx] = useState(0);
  const current = games[activeGameIdx] || games[0];
  if (!current) return null;

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-[var(--text-primary)]">
          Memory Games · {current.title}
        </h4>
        {games.length > 1 && (
          <div className="flex flex-wrap gap-1">
            {games.map((g, idx) => (
              <button
                key={g.title}
                type="button"
                onClick={() => setActiveGameIdx(idx)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                  activeGameIdx === idx
                    ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                Game {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {current.type === 'order' && <OrderGameView game={current} />}
      {current.type === 'match' && <MatchGameView game={current} />}
      {current.type === 'categorize' && <CategorizeGameView game={current} />}
      {current.type === 'label-diagram' && <LabelDiagramView game={current} />}
      {current.type === 'flip-cards' && <FlipCardsView game={current} />}
      {current.type === 'odd-one-out' && <OddOneOutView game={current} />}
      {current.type === 'true-false' && <TrueFalseView game={current} />}
      {current.type === 'spot-danger' && <SpotDangerView game={current} />}
    </div>
  );
};
