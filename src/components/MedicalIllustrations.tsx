import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  ChevronRight,
  RotateCcw,
  Activity,
  HeartPulse,
  Droplets,
  Wind,
  Baby,
} from 'lucide-react';

interface VisualProps {
  sectionId: string;
}

const WarningChip: React.FC<{
  level: 'danger' | 'caution' | 'safe';
  label: string;
  detail: string;
}> = ({ level, label, detail }) => {
  const styles =
    level === 'danger'
      ? 'bg-[var(--danger-bg)] border-[var(--danger-border)] text-[var(--danger-text)]'
      : level === 'caution'
      ? 'bg-[var(--caution-bg)] border-[var(--caution-border)] text-[var(--caution-text)]'
      : 'bg-[var(--safe-bg)] border-[var(--safe-border)] text-[var(--safe-text)]';

  const Icon = level === 'safe' ? ShieldCheck : AlertTriangle;

  return (
    <div className={`rounded-lg border px-3 py-2 text-xs leading-snug ${styles}`}>
      <div className="flex items-center gap-1.5 font-semibold">
        <Icon className="h-3.5 w-3.5 shrink-0" />
        <span>{label}</span>
      </div>
      <p className="mt-1 opacity-95">{detail}</p>
    </div>
  );
};

/* ============================================================================
 * SECTION 1: Definition & Duration of Pregnancy
 * ============================================================================ */
const VisualSection1: React.FC = () => {
  const [step, setStep] = useState(0);
  const [activeTrimester, setActiveTrimester] = useState<1 | 2 | 3>(1);

  const steps = [
    {
      title: '1. Fertilization (Conception)',
      desc: 'The egg is fertilized by sperm, beginning pregnancy (state of carrying a developing embryo or fetus from conception to birth).',
    },
    {
      title: '2. Implantation in Uterine Lining',
      desc: 'The fertilized egg travels into the uterine cavity and implants in the lining of the uterus.',
    },
    {
      title: '3. Placenta + Embryo / Fetus Development',
      desc: 'Once implanted in the lining of the uterus, it develops into BOTH placenta and embryo or fetus.',
    },
  ];

  const trimesterDetails = {
    1: {
      label: 'First Trimester',
      range: 'Conception to 12 weeks',
      note: 'Includes amenorrhoea, morning sickness (~6–14 wks), micturition frequency (8–12 wks), breast discomfort (6–8 wks).',
    },
    2: {
      label: 'Second Trimester',
      range: '13–27 weeks',
      note: 'Includes quickening, abdominal skin signs, palpation, Braxton Hicks, FHS detection (18–20 wks).',
    },
    3: {
      label: 'Third Trimester',
      range: '28–40 weeks',
      note: 'Terminates at 40 weeks / 280 days / 10 lunar months; head engagement in primigravida at term causes lightening.',
    },
  };

  return (
    <div className="space-y-4">
      {/* Part A: Animated Conception -> Implantation -> Placenta & Fetus */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              Interactive Process · Slide 2
            </span>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              Fertilization, Implantation &amp; Development
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) % steps.length)}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Next step ({step + 1}/{steps.length})</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              aria-label="Reset steps"
              className="rounded-md border border-[var(--border-strong)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 540 200"
          className="w-full h-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--svg-bg)]"
          role="img"
          aria-label="Diagram showing fertilization, uterine implantation, and development into placenta and embryo or fetus"
        >
          {/* Uterus outer contour */}
          <path
            d="M170,40 C170,15 370,15 370,40 L350,130 C340,165 305,180 270,180 C235,180 200,165 190,130 Z"
            fill="var(--svg-organ-uterus)"
            fillOpacity="0.35"
            stroke="var(--svg-organ-uterus-stroke)"
            strokeWidth="2.5"
          />
          {/* Uterine cavity lining */}
          <path
            d="M195,52 C225,44 315,44 345,52 L326,125 C318,148 295,158 270,158 C245,158 222,148 214,125 Z"
            fill="var(--svg-card)"
            stroke="var(--svg-organ-uterus-stroke)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          {/* Left fallopian tube & ovary */}
          <path
            d="M175,45 C120,30 85,55 68,80"
            fill="none"
            stroke="var(--svg-organ-uterus-stroke)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />
          <ellipse cx="62" cy="105" rx="22" ry="14" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" strokeWidth="1.5" />
          <text x="62" y="133" textAnchor="middle" fontSize="10" fill="var(--svg-muted)">Ovary &amp; Tube</text>

          {/* Step 1: Fertilized Egg */}
          <g opacity={step >= 0 ? 1 : 0.25}>
            <circle cx="105" cy="48" r="11" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            <path d="M84,48 Q92,42 96,48" fill="none" stroke="#0284c7" strokeWidth="2" />
            <text x="105" y="26" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--svg-text)">
              1. Egg + Sperm
            </text>
          </g>

          {/* Arrow 1 -> 2 */}
          <path
            d="M122,48 C155,44 190,55 215,72"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            className={step >= 1 ? 'animate-flow' : ''}
            opacity={step >= 1 ? 1 : 0.25}
          />

          {/* Step 2: Implantation */}
          <g opacity={step >= 1 ? 1 : 0.25}>
            <circle cx="228" cy="82" r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="2" />
            <text x="270" y="72" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--svg-text)">
              2. Implanted in
            </text>
            <text x="270" y="84" textAnchor="middle" fontSize="10" fill="var(--svg-muted)">
              uterine lining
            </text>
          </g>

          {/* Step 3: Placenta + Embryo/Fetus */}
          <g opacity={step >= 2 ? 1 : 0.2}>
            {/* Placenta */}
            <path
              d="M312,72 C332,78 338,108 320,122 C312,110 310,90 312,72 Z"
              fill="#dc2626"
              fillOpacity="0.8"
            />
            {/* Cord & Fetus */}
            <path d="M313,97 Q292,108 278,112" fill="none" stroke="#fb7185" strokeWidth="2.5" />
            <circle cx="268" cy="108" r="11" fill="#fbcfe8" stroke="#be4d64" strokeWidth="1.5" />
            <ellipse cx="272" cy="126" rx="10" ry="13" fill="#fbcfe8" stroke="#be4d64" strokeWidth="1.5" />
            <rect x="385" y="54" width="142" height="92" rx="8" fill="var(--svg-card)" stroke="var(--svg-stroke)" />
            <text x="395" y="74" fontSize="11" fontWeight="700" fill="var(--svg-text)">3. Develops into:</text>
            <text x="395" y="94" fontSize="10.5" fill="var(--danger-text)">● Placenta</text>
            <text x="395" y="112" fontSize="10.5" fill="var(--accent-text)">● Embryo or Fetus</text>
            <text x="395" y="132" fontSize="9.5" fill="var(--svg-muted)">Conception → Birth</text>
          </g>
        </svg>

        <div className="mt-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">{steps[step].title}:</strong> {steps[step].desc}
        </div>
      </div>

      {/* Part B: 40-Week Trimester Bar + Fine Print Warning */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              Timeline Scale · Slide 3
            </span>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              40 Weeks · 280 Days · 10 Lunar Months
            </h4>
          </div>
          <span className="font-mono-data text-xs font-semibold text-[var(--text-secondary)]">
            Start: 1st Day of LMP
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {([1, 2, 3] as const).map((t) => {
            const active = activeTrimester === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTrimester(t)}
                className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-xs font-bold">{trimesterDetails[t].label}</div>
                <div className="font-mono-data text-xs font-semibold text-[var(--danger-text)] mt-0.5">
                  {trimesterDetails[t].range}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">
            {trimesterDetails[activeTrimester].label} ({trimesterDetails[activeTrimester].range}):
          </strong>{' '}
          {trimesterDetails[activeTrimester].note}
        </div>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <WarningChip
            level="caution"
            label="LMP Reference Rule"
            detail="40 weeks / 280 days / 10 lunar months are calculated from the FIRST day of the last menstrual period (not conception)."
          />
          <WarningChip
            level="danger"
            label="Fine Print · Red Highlighted Cutoffs"
            detail="1st: conception–12 wks · 2nd: 13–27 wks · 3rd: 28–40 wks."
          />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 2: First Trimester Presumptive Signs or Subjective Symptoms
 * ============================================================================ */
const VisualSection2: React.FC = () => {
  const [selected, setSelected] = useState<'amenorrhoea' | 'morning' | 'micturition' | 'breast' | 'constipation'>('micturition');

  const items = {
    amenorrhoea: {
      title: 'Amenorrhoea',
      timing: 'First trimester onward',
      mechanism: 'Absence of menstruation in a woman of reproductive age.',
      badge: null,
    },
    morning: {
      title: 'Morning Sickness',
      timing: 'Begins ~6 wks after LMP · disappears ~14 wks',
      mechanism: 'Present in ~50% of cases, mostly during first pregnancy. Due to high level of Human chorionic gonadotropin (HCG).',
      badge: { level: 'caution' as const, label: 'HCG & Parity Note', detail: '~50% of cases, mostly first pregnancy; resolves ~14 weeks.' },
    },
    micturition: {
      title: 'Frequency of Micturition',
      timing: 'Weeks 8–12 · subsides after 12 weeks',
      mechanism: '1) Resting of bulky uterus on the fundus of the bladder because of anteverted position of uterus. 2) Increased glomerular filtration rate (GFR).',
      badge: { level: 'caution' as const, label: 'Exact Window: 8–12 Weeks', detail: 'Subsides after 12 weeks once uterus rises out of pelvis.' },
    },
    breast: {
      title: 'Breast Discomfort & Changes',
      timing: 'Discomfort 6th wk · changes 6–8 wks · colostrum 12th wk',
      mechanism: 'Tenderness, tingling, fullness, ↑ size, pricking sensation; vascular engorgement with delicate visible veins; primary areola & nipples darker; prominent Montgomery’s tubercles; thick yellowish colostrum.',
      badge: { level: 'danger' as const, label: 'Fine Print Exception', detail: 'Valuable ONLY in primipara, compared to multipara. Colostrum as early as 12th week.' },
    },
    constipation: {
      title: 'Constipation',
      timing: 'First trimester',
      mechanism: 'Decreased bowel mobility secondary to elevated progesterone: (1) greater absorption of water, (2) relaxation of smooth muscle along intestinal walls.',
      badge: { level: 'danger' as const, label: 'Red Warning · Iatrogenic Factor', detail: 'Constipation can also be caused or worsened by IRON supplementation.' },
    },
  };

  const current = items[selected];

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold text-[var(--accent-text)]">
            Interactive Body-Map · Slides 4–7
          </span>
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">
            First Trimester Subjective Symptoms &amp; Pelvic Anatomy
          </h4>
        </div>
        <span className="text-xs text-[var(--text-muted)]">Tap any organ or tab</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(items) as Array<keyof typeof items>).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelected(key)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selected === key
                ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {items[key].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
        {/* Anatomical SVG */}
        <svg
          viewBox="0 0 320 260"
          className="w-full h-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--svg-bg)]"
          role="img"
          aria-label="First trimester interactive organ map showing HCG nausea, breast changes, anteverted uterus pressing bladder, and progesterone intestinal relaxation"
        >
          {/* Female torso outline */}
          <path
            d="M110,20 C140,12 180,12 210,20 L225,95 L218,240 L102,240 L95,95 Z"
            fill="var(--svg-skin)"
            fillOpacity="0.22"
            stroke="var(--svg-skin-stroke)"
            strokeWidth="1.5"
          />
          {/* Brain/Stomach HCG */}
          <g onClick={() => setSelected('morning')} className="cursor-pointer">
            <rect
              x="125"
              y="26"
              width="70"
              height="30"
              rx="8"
              fill={selected === 'morning' ? 'var(--caution-bg)' : 'var(--svg-card)'}
              stroke={selected === 'morning' ? 'var(--caution-solid)' : 'var(--svg-stroke)'}
              strokeWidth={selected === 'morning' ? 2.5 : 1.5}
            />
            <text x="160" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--svg-text)">
              ↑ HCG · 6–14w
            </text>
          </g>

          {/* Breasts */}
          <g onClick={() => setSelected('breast')} className="cursor-pointer">
            <circle
              cx="132"
              cy="86"
              r="20"
              fill={selected === 'breast' ? 'var(--danger-bg)' : 'var(--svg-organ-uterus)'}
              fillOpacity="0.65"
              stroke={selected === 'breast' ? 'var(--danger-solid)' : 'var(--svg-organ-uterus-stroke)'}
              strokeWidth={selected === 'breast' ? 2.5 : 1.5}
            />
            <circle
              cx="188"
              cy="86"
              r="20"
              fill={selected === 'breast' ? 'var(--danger-bg)' : 'var(--svg-organ-uterus)'}
              fillOpacity="0.65"
              stroke={selected === 'breast' ? 'var(--danger-solid)' : 'var(--svg-organ-uterus-stroke)'}
              strokeWidth={selected === 'breast' ? 2.5 : 1.5}
            />
            <circle cx="132" cy="86" r="5" fill="#7c2d12" />
            <circle cx="188" cy="86" r="5" fill="#7c2d12" />
            <text x="255" y="84" fontSize="9.5" fontWeight="600" fill="var(--svg-text)">Breasts (6–8w)</text>
            <text x="255" y="96" fontSize="8.5" fill="var(--danger-text)">Primipara only!</text>
          </g>

          {/* Intestines (Constipation) */}
          <g onClick={() => setSelected('constipation')} className="cursor-pointer">
            <path
              d="M128,125 Q160,115 192,125 Q196,142 160,142 Q124,142 128,125 Z"
              fill={selected === 'constipation' ? 'var(--danger-bg)' : '#fed7aa'}
              stroke={selected === 'constipation' ? 'var(--danger-solid)' : '#ea580c'}
              strokeWidth={selected === 'constipation' ? 2.5 : 1.5}
            />
            <text x="255" y="132" fontSize="9.5" fontWeight="600" fill="var(--svg-text)">Gut (Progesterone)</text>
            <text x="255" y="144" fontSize="8.5" fill="var(--danger-text)">Iron worsens!</text>
          </g>

          {/* Pelvis inset: Anteverted uterus resting on bladder fundus */}
          <g onClick={() => setSelected('micturition')} className="cursor-pointer">
            {/* Bladder */}
            <ellipse
              cx="138"
              cy="204"
              rx="24"
              ry="16"
              fill="var(--svg-organ-bladder)"
              stroke={selected === 'micturition' ? 'var(--accent)' : 'var(--svg-organ-bladder-stroke)'}
              strokeWidth={selected === 'micturition' ? 2.5 : 1.5}
            />
            <text x="138" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--svg-text)">Bladder</text>
            {/* Anteverted bulky uterus leaning forward onto bladder fundus */}
            <path
              d="M172,222 L172,188 C172,168 134,164 134,184 C134,196 154,200 162,216 Z"
              fill="var(--svg-organ-uterus)"
              stroke="var(--svg-organ-uterus-stroke)"
              strokeWidth="2"
            />
            <text x="198" y="184" fontSize="9.5" fontWeight="600" fill="var(--svg-text)">Anteverted Uterus</text>
            <text x="198" y="196" fontSize="8.5" fill="var(--svg-muted)">Rests on fundus (8–12w)</text>
          </g>

          {/* Amenorrhoea marker */}
          <g onClick={() => setSelected('amenorrhoea')} className="cursor-pointer">
            <rect
              x="16"
              y="175"
              width="82"
              height="34"
              rx="6"
              fill={selected === 'amenorrhoea' ? 'var(--accent-soft)' : 'var(--svg-card)'}
              stroke={selected === 'amenorrhoea' ? 'var(--accent)' : 'var(--svg-stroke)'}
            />
            <text x="57" y="190" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--svg-text)">Amenorrhoea</text>
            <text x="57" y="202" textAnchor="middle" fontSize="8" fill="var(--svg-muted)">No menses</text>
          </g>
        </svg>

        {/* Mechanism Detail Card */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
          <div>
            <div className="text-xs font-semibold text-[var(--accent-text)]">{current.timing}</div>
            <h5 className="text-base font-bold text-[var(--text-primary)] mt-0.5">{current.title}</h5>
            <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">{current.mechanism}</p>
          </div>
          {current.badge ? (
            <WarningChip level={current.badge.level} label={current.badge.label} detail={current.badge.detail} />
          ) : (
            <WarningChip
              level="safe"
              label="Diagnostic Context"
              detail="Earliest presumptive clue in a woman of reproductive age."
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 3: Second Trimester Subjective Symptoms & Clinical Signs
 * ============================================================================ */
const VisualSection3: React.FC = () => {
  const [tab, setTab] = useState<'auscultation' | 'contractions' | 'edema-gi'>('auscultation');
  const [sonicStep, setSonicStep] = useState(0);
  const [sideSleep, setSideSleep] = useState(false);

  const sonicSteps = [
    'Step 1: Pick up the machine and put the probe, gently pull out.',
    'Step 2: Apply an appropriate amount of coupling agent to the probe.',
    'Step 3: According to the time of pregnancy, detect fetal heart rate at corresponding locations (e.g., 141 bpm).',
  ];

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold text-[var(--accent-text)]">
            Clinical Signs &amp; Management · Slides 8–17
          </span>
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">
            Auscultation, Contractions, Pain, Edema &amp; Heartburn
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 rounded-lg bg-[var(--bg-surface)] p-1 border border-[var(--border-hairline)]">
          {[
            { id: 'auscultation', label: 'FHS & Souffles' },
            { id: 'contractions', label: 'Contractions & Pain' },
            { id: 'edema-gi', label: 'Edema & LES Reflux' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'auscultation' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-[var(--safe-border)] bg-[var(--safe-bg)] p-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--safe-text)]">
                <HeartPulse className="h-4 w-4" />
                <span>Fetal Heart Sound (FHS)</span>
              </div>
              <div className="font-mono-data text-lg font-bold text-[var(--text-primary)] mt-1">110–150 bpm</div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                <strong>Most conclusive clinical sign.</strong> Detected at <strong>18–20 weeks</strong> via stethoscope or sonic aid.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--caution-border)] bg-[var(--caution-bg)] p-3">
              <div className="text-xs font-bold text-[var(--caution-text)]">Uterine Souffle (Confused)</div>
              <div className="font-mono-data text-xs font-semibold text-[var(--text-primary)] mt-1">
                Synced with MATERNAL pulse
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Soft blowing systolic murmur low at uterine side, <strong>best on left side</strong> (dilated uterine vessels).
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div className="text-xs font-bold text-[var(--text-primary)]">Fetal / Funic Souffle</div>
              <div className="font-mono-data text-xs font-semibold text-[var(--accent-text)] mt-1">
                Umbilical arteries
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Due to rush of blood through umbilical arteries (also confused with FHS).
              </p>
            </div>
          </div>

          {/* Sonic Aid Interactive Steps (Slide 12) */}
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Sonic Aid Instrument Procedure (Slide 12)
              </span>
              <button
                type="button"
                onClick={() => setSonicStep((s) => (s + 1) % 3)}
                className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950 cursor-pointer"
              >
                <span>Next step ({sonicStep + 1}/3)</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {['1. Probe Out', '2. Coupling Agent', '3. Detect FHR (141)'].map((lbl, idx) => (
                <div
                  key={lbl}
                  className={`rounded-md border p-2 text-xs font-medium ${
                    sonicStep === idx
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] text-[var(--text-muted)]'
                  }`}
                >
                  {lbl}
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{sonicSteps[sonicStep]}</p>
          </div>
        </div>
      )}

      {tab === 'contractions' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[var(--safe-border)] bg-[var(--safe-bg)] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--safe-text)]">
                <ShieldCheck className="h-4 w-4" />
                <span>Normal: Braxton Hicks Contractions</span>
              </div>
              <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-disc pl-4">
                <li>Occasional, irregular, painless contractions several times/day</li>
                <li>Aggravated by dehydration</li>
                <li><strong>Management:</strong> Improved by increased fluid intake</li>
              </ul>
            </div>
            <div className="rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--danger-text)]">
                <AlertTriangle className="h-4 w-4" />
                <span>DANGER: Preterm Labor Contractions</span>
              </div>
              <ul className="text-xs text-[var(--text-secondary)] space-y-1 list-disc pl-4">
                <li><strong>Regular contractions (every 10–15 min)</strong></li>
                <li>Sign of preterm labor</li>
                <li><strong>Action:</strong> Must be assessed by <strong>cervical examination</strong></li>
              </ul>
            </div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              Lower Abdominal Pain (Slide 14) · Round Ligament Stretch
            </div>
            <p className="text-[var(--text-secondary)] mt-1">
              Caused by rapid expansion of the uterus and stretching of ligaments such as the <strong>round ligament</strong>. Typically treated with <strong>paracetamol (acetaminophen)</strong>.
            </p>
          </div>
        </div>
      )}

      {tab === 'edema-gi' && (
        <div className="space-y-3">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Edema Mechanism &amp; Side-Sleeping Relief (Slides 15–16)
              </span>
              <button
                type="button"
                onClick={() => setSideSleep((v) => !v)}
                className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer ${
                  sideSleep
                    ? 'bg-[var(--safe-solid)] text-white'
                    : 'bg-[var(--danger-solid)] text-white'
                }`}
              >
                {sideSleep ? 'Side-Lying Position (Relieved)' : 'Toggle: Apply Side-Sleeping Relief'}
              </button>
            </div>
            <svg viewBox="0 0 500 130" className="w-full h-auto rounded-md bg-[var(--svg-bg)] border border-[var(--border-hairline)]">
              {/* IVC */}
              <rect
                x="40"
                y="45"
                width="420"
                height={sideSleep ? '22' : '12'}
                rx="6"
                fill="var(--svg-organ-vessel-blue)"
                fillOpacity="0.75"
              />
              {/* Gravid Uterus compressing or lifted */}
              <ellipse
                cx="220"
                cy={sideSleep ? '24' : '44'}
                rx="65"
                ry="24"
                fill="var(--svg-organ-uterus)"
                stroke="var(--svg-organ-uterus-stroke)"
                strokeWidth="2"
              />
              <text x="220" y={sideSleep ? '28' : '48'} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--svg-text)">
                Gravid Uterus
              </text>
              <text x="250" y="92" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={sideSleep ? 'var(--safe-text)' : 'var(--danger-text)'}>
                {sideSleep
                  ? 'Side-sleeping lifts uterus off IVC + Pillows elevate legs above heart + Compression stockings'
                  : 'Compression of IVC & pelvic veins → ↑ hydrostatic pressure → Lower extremity pitting edema'}
              </text>
              <text x="45" y="114" fontSize="9.5" fill="var(--svg-muted)">Lower legs</text>
              <text x="415" y="114" fontSize="9.5" fill="var(--svg-muted)">Heart</text>
            </svg>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Regurgitation &amp; Heartburn (Slide 17):</strong>{' '}
            Caused by (1) relaxation of the <strong>lower esophageal sphincter (LES)</strong>, (2) increased transit time in the stomach, and (3) increased intra-abdominal pressure caused by the enlarging uterus.
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * SECTION 4: Physiological Changes Overview & Endocrine System
 * ============================================================================ */
const VisualSection4: React.FC = () => {
  const [gland, setGland] = useState<'pituitary' | 'thyroid' | 'parathyroid' | 'adrenals'>('thyroid');

  const glands = {
    pituitary: {
      name: 'Pituitary Gland',
      summary: 'Anterior pituitary increases in size and activity. Posterior pituitary releases oxytocin on the onset of labor.',
      bars: [
        { label: 'Anterior pituitary size & activity', status: '↑ Increased', type: 'up' },
        { label: 'Posterior pituitary oxytocin (at labor onset)', status: 'Released', type: 'up' },
      ],
    },
    thyroid: {
      name: 'Thyroid Gland (Euthyroid Trap)',
      summary: 'Increases in size & activity (physiological goiter, more easily felt in 1st trimester) due to ↑ renal iodide clearance → relative iodine deficiency. Estrogen doubles TBG → Total T3 & T4 increase, while Free T3 & Free T4 remain NORMAL.',
      bars: [
        { label: 'Thyroid-binding globulin (TBG)', status: '2x (Doubles)', type: 'up' },
        { label: 'Total T3 & Total T4', status: '↑ Increased', type: 'up' },
        { label: 'Free T3 & Free T4', status: 'NORMAL (Euthyroid)', type: 'normal' },
      ],
    },
    parathyroid: {
      name: 'Parathyroid Glands',
      summary: 'Increases in size and activity to regulate calcium metabolism.',
      bars: [
        { label: 'Parathyroid size & activity', status: '↑ Increased', type: 'up' },
        { label: 'Role', status: 'Calcium metabolism', type: 'normal' },
      ],
    },
    adrenals: {
      name: 'Adrenal Glands',
      summary: 'Increases in size and activity. Total cortisol is increased, while FREE cortisol is unchanged.',
      bars: [
        { label: 'Total cortisol', status: '↑ Increased', type: 'up' },
        { label: 'Free cortisol', status: 'UNCHANGED', type: 'normal' },
      ],
    },
  };

  const g = glands[gland];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              Endocrine Gauge · Slide 20
            </span>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              Total vs Free Hormone Levels &amp; Gland Changes
            </h4>
          </div>
          <div className="flex flex-wrap gap-1">
            {(['pituitary', 'thyroid', 'parathyroid', 'adrenals'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setGland(k)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${
                  gland === k
                    ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-2.5">
          <div className="text-sm font-bold text-[var(--text-primary)]">{g.name}</div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{g.summary}</p>
          <div className="space-y-1.5 pt-1">
            {g.bars.map((b) => (
              <div
                key={b.label}
                className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
              >
                <span className="text-[var(--text-primary)] font-medium">{b.label}</span>
                <span
                  className={`font-mono-data font-bold ${
                    b.type === 'up' ? 'text-[var(--caution-text)]' : 'text-[var(--safe-text)]'
                  }`}
                >
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <WarningChip
          level="danger"
          label="Fine Print Exam Trap · Total vs Free"
          detail="Total T3, Total T4, and Total Cortisol increase — NOT Free T3, Free T4, or Free Cortisol (free levels stay normal/unchanged)."
        />
      </div>

      {/* Fetal-Placental Unit Diagram (Slide 21) */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
        <span className="text-xs font-semibold text-[var(--accent-text)]">
          Fetal-Placental Unit · Slide 21
        </span>
        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
          Hormone Sources &amp; Fold Increases
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs space-y-1.5">
            <div className="font-bold text-[var(--text-primary)]">Progesterone (Corpus luteum → Placenta in 2nd tri)</div>
            <ul className="list-disc pl-4 text-[var(--text-secondary)] space-y-0.5">
              <li>Colon activity reduced, nausea, constipation</li>
              <li>Reduced bladder and ureteric tone</li>
              <li>Diastolic pressure reduced, venous dilatation</li>
              <li>Raises temperature</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs space-y-1.5">
            <div className="font-bold text-[var(--text-primary)]">Oestrogens (Ovary early → Placenta &amp; Fetal Adrenals)</div>
            <div className="flex gap-2 font-mono-data text-xs">
              <span className="rounded bg-[var(--caution-bg)] px-2 py-0.5 text-[var(--caution-text)] font-bold">
                Oestrone/Oestradiol: 100x
              </span>
              <span className="rounded bg-[var(--danger-bg)] px-2 py-0.5 text-[var(--danger-text)] font-bold">
                Oestriol: 1000x
              </span>
            </div>
            <ul className="list-disc pl-4 text-[var(--text-secondary)] space-y-0.5">
              <li>1- Induce uterine growth &amp; control function</li>
              <li>2- Breast development (with progesterone)</li>
              <li>3- Alter connective tissue, water retention</li>
              <li>4- Reduce sodium excretion</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 5: Changes in the Genital Tract
 * ============================================================================ */
const VisualSection5: React.FC = () => {
  const [placentaSite, setPlacentaSite] = useState<'upper' | 'lower'>('upper');
  const [hemoStep, setHemoStep] = useState(0);

  const hemoSteps = [
    'Step 1: Placenta separates from the wall of the uterus.',
    'Step 2: Interlocking muscle fibers of the myometrium contract.',
    'Step 3: Blood sinuses of the placental bed are occluded → blood loss reduced.',
  ];

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold text-[var(--accent-text)]">
            Uterine Segments &amp; Hemostasis · Slides 22–26
          </span>
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">
            Uterus Growth (50 g → 1 Kg), Lower Segment &amp; Ectropion
          </h4>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setPlacentaSite('upper')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
              placentaSite === 'upper'
                ? 'bg-[var(--safe-solid)] text-white'
                : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]'
            }`}
          >
            Upper Segment Placenta
          </button>
          <button
            type="button"
            onClick={() => setPlacentaSite('lower')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
              placentaSite === 'lower'
                ? 'bg-[var(--danger-solid)] text-white'
                : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]'
            }`}
          >
            Lower Segment Placenta (PPH Risk)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
        <svg viewBox="0 0 320 260" className="w-full h-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--svg-bg)]">
          {/* Outer serosa */}
          <path
            d="M85,30 C85,10 235,10 235,30 L215,155 L190,195 L130,195 L105,155 Z"
            fill="var(--svg-organ-uterus)"
            fillOpacity="0.45"
            stroke="var(--svg-organ-uterus-stroke)"
            strokeWidth="2.5"
          />
          {/* Upper/Lower segment divider */}
          <line x1="95" y1="120" x2="225" y2="120" stroke="var(--svg-text)" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="160" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--svg-text)">
            Upper Segment (Thick Muscle)
          </text>
          <text x="160" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--caution-text)">
            Lower Segment (Thinner · C/S Site)
          </text>
          {/* C/S incision dashed line */}
          <line x1="130" y1="148" x2="190" y2="148" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />

          {/* Placenta placement */}
          {placentaSite === 'upper' ? (
            <path d="M120,66 C140,60 180,60 200,66 L195,84 L125,84 Z" fill="var(--safe-solid)" fillOpacity="0.85" />
          ) : (
            <path d="M122,126 L198,126 L190,152 L130,152 Z" fill="var(--danger-solid)" fillOpacity="0.85" />
          )}

          {/* Cervix & Ectropion */}
          <rect x="142" y="195" width="36" height="28" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" strokeWidth="1.5" />
          <circle cx="160" cy="222" r="7" fill="#ef4444" fillOpacity="0.65" />
          <text x="242" y="212" fontSize="9" fontWeight="600" fill="var(--caution-text)">Cervix Ectropion</text>
          <text x="242" y="224" fontSize="8" fill="var(--svg-muted)">Contact bleeding</text>

          {/* Vagina */}
          <path d="M138,225 L182,225 L188,254 L132,254 Z" fill="var(--svg-organ-bladder)" fillOpacity="0.4" stroke="var(--svg-organ-bladder-stroke)" />
          <text x="160" y="244" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--svg-text)">
            Vagina (↑ Acidity)
          </text>
        </svg>

        <div className="flex flex-col justify-between gap-3">
          {/* Metric strip */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--text-muted)]">Uterine Weight</div>
              <div className="font-mono-data font-bold text-sm text-[var(--text-primary)]">50 g → 1 Kg</div>
            </div>
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
              <div className="text-[var(--text-muted)]">Muscle Cell Length</div>
              <div className="font-mono-data font-bold text-sm text-[var(--text-primary)]">15 X Longer</div>
            </div>
          </div>

          {/* Step-by-step hemostasis */}
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">Placental Hemostasis</span>
              <button
                type="button"
                onClick={() => setHemoStep((s) => (s + 1) % 3)}
                className="inline-flex items-center gap-1 rounded bg-[var(--accent)] px-2 py-1 text-xs font-medium text-white dark:text-slate-950 cursor-pointer"
              >
                Next step ({hemoStep + 1}/3)
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{hemoSteps[hemoStep]}</p>
          </div>

          {placentaSite === 'lower' ? (
            <WarningChip
              level="danger"
              label="Post-Partum Hemorrhage Danger (Slide 24)"
              detail="Relative lack of muscle fibers in the lower segment makes hemostasis less efficient → post-partum H.H can occur."
            />
          ) : (
            <WarningChip
              level="safe"
              label="Lower Segment Fine Print"
              detail="Lower segment is thinner with less muscle & fewer blood supply — site of incision of the majority of C/S."
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 6: Water, Electrolytes, Metabolism & Changes in the Blood
 * ============================================================================ */
const VisualSection6: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
        <span className="text-xs font-semibold text-[var(--accent-text)]">
          Fluid &amp; Haemodilution Gauges · Slides 27–29
        </span>
        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
          Weight Gain, Plasma (+50%) vs RBC (+25%) &amp; Hypercoagulability
        </h4>

        {/* Weight Gain & Edema Bar */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span>Fluid Retention: 8–10 Kg</span>
            <span className="font-mono-data text-[var(--text-muted)]">Total Avg Gain: 11–13 Kg · 80% Leg Edema</span>
          </div>
          <div className="h-4 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden flex">
            <div className="h-full bg-[var(--accent)]" style={{ width: '75%' }} title="Fluid Retention 8-10 Kg" />
            <div className="h-full bg-[var(--caution-solid)]" style={{ width: '25%' }} title="Remaining Gain" />
          </div>
        </div>

        {/* Blood Expansion Mismatch */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--text-muted)]">Total Blood Volume</div>
            <div className="font-mono-data text-xl font-bold text-[var(--accent-text)]">+40%</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--text-muted)]">Plasma Volume</div>
            <div className="font-mono-data text-xl font-bold text-[#0284c7] dark:text-sky-400">+50%</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs text-[var(--text-muted)]">RBC Mass</div>
            <div className="font-mono-data text-xl font-bold text-[var(--danger-text)]">+25%</div>
          </div>
        </div>

        {/* Haemodilution vs Hypercoagulable */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[var(--caution-border)] bg-[var(--caution-bg)] p-3 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[var(--caution-text)]">
              <Droplets className="h-4 w-4" />
              <span>Haemodilution Drops (Normal Pregnancy)</span>
            </div>
            <p className="text-[var(--text-secondary)]">
              Low: <strong>Hb, PCV (hematocrit), RBC, plasma folate conc., platelets count, albumin</strong> &amp; osmolality.
              (While WBC count increases — mostly neutrophils!)
            </p>
          </div>
          <div className="rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[var(--danger-text)]">
              <AlertTriangle className="h-4 w-4" />
              <span>Hypercoagulable State (Fine Print)</span>
            </div>
            <p className="text-[var(--text-secondary)]">
              Factors <strong>VII, VIII, X rise</strong> · Plasma <strong>fibrinogen doubles</strong> (high ESR) ·{' '}
              <strong>Antithrombin III falls</strong> · <strong>Lower fibrinolytic activity</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 7: Cardiovascular & Respiratory Systems
 * ============================================================================ */
const VisualSection7: React.FC = () => {
  const [supine, setSupine] = useState(true);

  const copBars = [
    { label: 'Pregnancy Baseline', value: '+30–50%', pct: 95 },
    { label: 'Latent Labor', value: '+17%', pct: 45 },
    { label: 'Active Labor', value: '+23%', pct: 62 },
    { label: 'Late 1st & 2nd Stage', value: '+34%', pct: 85 },
  ];

  return (
    <div className="space-y-4">
      {/* COP & Hemodynamic Bars */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-text)]">
              Hemodynamics &amp; Labor Stages · Slides 30–32
            </span>
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              COP = SV (+10%) × HR (+10–20% / +10–15 bpm)
            </h4>
          </div>
          <span className="font-mono-data text-xs font-semibold text-[var(--safe-text)]">
            TPR ↓35% · MAP ↓10%
          </span>
        </div>

        <div className="space-y-2">
          {copBars.map((b) => (
            <div key={b.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[var(--text-primary)]">{b.label}</span>
                <span className="font-mono-data font-bold text-[var(--accent-text)]">{b.value}</span>
              </div>
              <div className="h-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] overflow-hidden">
                <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Heart Sounds & Supine Hypotension */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="rounded-lg border border-[var(--caution-border)] bg-[var(--caution-bg)] p-3 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[var(--caution-text)]">
              <Activity className="h-4 w-4" />
              <span>Heart Sounds (Slide 32 Fine Print)</span>
            </div>
            <p className="text-[var(--text-secondary)]">
              Louder <strong>S1 &amp; S2</strong> · ↑ splitting of mitral/tricuspid S1 · Loud <strong>S3</strong> ·{' '}
              <strong>95%</strong> systolic murmur (disappears after delivery) · <strong>20%</strong> transient diastolic murmur.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-xs space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[var(--danger-text)]">
                {supine ? 'Supine Position: Hypotension' : 'Side Position: Venous Return Restored'}
              </span>
              <button
                type="button"
                onClick={() => setSupine((s) => !s)}
                className="rounded bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-semibold text-[var(--text-primary)] border border-[var(--border-strong)] cursor-pointer"
              >
                {supine ? 'Turn Side' : 'Lie Supine'}
              </button>
            </div>
            <p className="text-[var(--text-secondary)]">
              {supine
                ? 'Gravid uterus compresses venous return in supine position → hypotension state.'
                : 'Lateral position relieves gravid uterus compression on venous return.'}
            </p>
          </div>
        </div>
      </div>

      {/* Respiratory & Lightening */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
          <Wind className="h-4 w-4 text-[var(--accent-text)]" />
          <span>Respiratory System &amp; Lightening · Slides 33–34</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="text-[var(--text-muted)]">Tidal Volume &amp; pO2</div>
            <div className="font-bold text-[var(--safe-text)]">↑ Increased</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="text-[var(--text-muted)]">pCO2 (Chemoreceptors)</div>
            <div className="font-mono-data font-bold text-[var(--caution-text)]">↓ 15–20%</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="text-[var(--text-muted)]">HCO3⁻ Excretion</div>
            <div className="font-bold text-[var(--accent-text)]">↑ Prevents Alkalosis</div>
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
            <div className="text-[var(--text-muted)]">VC &amp; FRC</div>
            <div className="font-bold text-[var(--danger-text)]">↓ Decreased</div>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--safe-border)] bg-[var(--safe-bg)] px-3 py-2 text-xs text-[var(--safe-text)]">
          <strong>Lightening at Term (Primigravida):</strong> Head engages in pelvis → breathlessness diminishes.
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SECTION 8: Breast Changes, Skin Changes & System Summary
 * ============================================================================ */
const VisualSection8: React.FC = () => {
  const [skinFocus, setSkinFocus] = useState<'melasma' | 'linea' | 'striae'>('melasma');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Breast Non-lactating vs Engorged (Slide 35) */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 space-y-2">
          <span className="text-xs font-semibold text-[var(--accent-text)]">Breast Changes · Slide 35</span>
          <svg viewBox="0 0 280 140" className="w-full h-auto rounded-lg bg-[var(--svg-bg)] border border-[var(--border-hairline)]">
            <text x="70" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--svg-muted)">Non-lactating</text>
            <path d="M30,45 Q90,65 88,92 Q86,115 30,120 Z" fill="var(--svg-skin)" stroke="var(--svg-skin-stroke)" />
            <circle cx="88" cy="92" r="4" fill="#a16207" />
            <circle cx="52" cy="84" r="7" fill="var(--svg-organ-uterus)" />
            <circle cx="60" cy="96" r="6" fill="var(--svg-organ-uterus)" />

            <text x="205" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-text)">Engorged (Pregnancy)</text>
            <path d="M150,35 Q232,55 232,90 Q230,128 150,126 Z" fill="var(--svg-skin)" stroke="var(--svg-skin-stroke)" strokeWidth="1.5" />
            <circle cx="232" cy="90" r="8" fill="#7c2d12" />
            {/* Hypertrophied milk glands & vascularity */}
            <circle cx="178" cy="70" r="10" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" />
            <circle cx="188" cy="92" r="11" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" />
            <circle cx="176" cy="110" r="9" fill="var(--svg-organ-uterus)" stroke="var(--svg-organ-uterus-stroke)" />
            <path d="M162,55 Q195,70 220,86" fill="none" stroke="var(--svg-organ-vessel-blue)" strokeWidth="1.5" />
          </svg>
          <p className="text-xs text-[var(--text-secondary)]">
            ↑ Size, marked duct hypertrophy/proliferation (oestrogen + progesterone), ↑ vascularity, larger erectile deeply pigmented nipples.
          </p>
        </div>

        {/* Skin Changes Map (Slides 36–38) */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3.5 space-y-2">
          <span className="text-xs font-semibold text-[var(--accent-text)]">Skin Changes &amp; Melasma · Slides 36–38</span>
          <div className="flex flex-wrap gap-1">
            {[
              { id: 'melasma', label: 'Chloasma / Melasma' },
              { id: 'linea', label: 'Linea Nigra' },
              { id: 'striae', label: 'Striae Gravidarum' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSkinFocus(b.id as typeof skinFocus)}
                className={`rounded px-2 py-1 text-xs font-medium cursor-pointer ${
                  skinFocus === b.id
                    ? 'bg-[var(--accent)] text-white dark:text-slate-950'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-secondary)] min-h-[96px]">
            {skinFocus === 'melasma' && (
              <>
                <strong className="text-[var(--text-primary)]">Chloasma Gravidarum (Melasma / Mask of Pregnancy):</strong>{' '}
                MSH-driven butterfly pigmentation on face. Slide 38: excessive melanin (hypermelanosis) causing brown spots on <strong>sun-exposed areas of the face</strong>.
              </>
            )}
            {skinFocus === 'linea' && (
              <>
                <strong className="text-[var(--text-primary)]">Linea Nigra:</strong>{' '}
                MSH pigmentation of the linea alba, <strong>more marked below the umbilicus</strong>.
              </>
            )}
            {skinFocus === 'striae' && (
              <>
                <strong className="text-[var(--text-primary)]">Striae Gravidarum:</strong>{' '}
                Stretch of abdominal wall → rupture of subcutaneous elastic fibers → <strong>pink lines in flanks</strong> → <strong>become white after labor</strong>.
              </>
            )}
          </div>
        </div>
      </div>

      {/* 6-System Slide 39 Summary Hub */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4">
        <div className="flex items-center gap-2 mb-3">
          <Baby className="h-4 w-4 text-[var(--accent-text)]" />
          <h4 className="text-sm font-semibold text-[var(--text-primary)]">
            Integrated 6-System Summary (Slide 39 Diagram)
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
          {[
            { t: 'Endocrine', d: 'hCG stimulates corpus luteum → progesterone & estrogen.' },
            { t: 'Circulatory & CV', d: 'Estrogens, progesterone & prostaglandins relax vascular smooth muscle.' },
            { t: 'Respiratory', d: 'Tidal volume, ventilation & respiratory rate enhanced for fetal O2.' },
            { t: 'Renal', d: 'Kidneys larger & heavier; bladder capacity diminished → frequent urination.' },
            { t: 'Gastrointestinal', d: 'Progesterone relaxes LES → reflux & heartburn.' },
            { t: 'Hematologic', d: '↑ plasma, RBC mass, WBC & coagulation factors; ↓ platelet counts.' },
          ].map((box) => (
            <div key={box.t} className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5">
              <div className="font-bold text-[var(--accent-text)]">{box.t}</div>
              <p className="text-[var(--text-secondary)] mt-0.5">{box.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SectionVisualSystem: React.FC<VisualProps> = ({ sectionId }) => {
  switch (sectionId) {
    case 'sec-1-definition-duration':
      return <VisualSection1 />;
    case 'sec-2-first-trimester':
      return <VisualSection2 />;
    case 'sec-3-second-trimester':
      return <VisualSection3 />;
    case 'sec-4-phys-overview-endocrine':
      return <VisualSection4 />;
    case 'sec-5-genital-tract':
      return <VisualSection5 />;
    case 'sec-6-water-blood':
      return <VisualSection6 />;
    case 'sec-7-cardio-resp':
      return <VisualSection7 />;
    case 'sec-8-breast-skin-summary':
      return <VisualSection8 />;
    default:
      return null;
  }
};
