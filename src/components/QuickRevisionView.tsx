import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { LECTURE_SECTIONS } from '../data/lectureData';

interface QuickRevisionViewProps {
  onJumpToSection: (sectionId: string) => void;
}

const SECTION_VISUAL_TABLES: Record<string, { metric: string; value: string }[]> = {
  'sec-1-definition-duration': [
    { metric: 'Total Pregnancy Duration', value: '40 wks · 280 days · 10 lunar mos (from 1st day LMP)' },
    { metric: '1st / 2nd / 3rd Trimester', value: 'Conception–12 wks · 13–27 wks · 28–40 wks' },
  ],
  'sec-2-first-trimester': [
    { metric: 'Morning Sickness (HCG)', value: '~50% cases · starts ~6 wks · disappears ~14 wks' },
    { metric: 'Micturition Frequency', value: '8–12 wks (subsides >12 wks) · anteverted uterus + ↑GFR' },
    { metric: 'Breast Changes', value: '6–8 wks · colostrum 12th wk · Primipara only' },
  ],
  'sec-3-second-trimester': [
    { metric: 'Fetal Heart Sound (FHS)', value: '110–150 bpm · 18–20 wks · Most conclusive sign' },
    { metric: 'Uterine vs Funic Souffle', value: 'Left side + maternal pulse vs umbilical arteries' },
    { metric: 'Contractions & Treatment', value: 'Irregular (Braxton Hicks → fluids) vs q10–15m (Preterm → cervical exam)' },
  ],
  'sec-4-phys-overview-endocrine': [
    { metric: 'Thyroid & Adrenals', value: 'TBG 2x · Total T3/T4 & Cortisol ↑ · FREE T3/T4 & Cortisol NORMAL' },
    { metric: 'Oestrogens Fold Rise', value: 'Oestrone & Oestradiol 100x · Oestriol 1000x (placenta + fetal adrenals)' },
  ],
  'sec-5-genital-tract': [
    { metric: 'Uterus Growth', value: '50 g → 1 Kg · muscle length 15 X · hypertrophy + hyperplasia' },
    { metric: 'Lower Segment', value: 'Thinner, less muscle → C/S site · PPH risk if placenta attached here' },
    { metric: 'Cervix & Vagina', value: 'Ectropion → contact bleeding · Vagina ↑ acidity prevents infection' },
  ],
  'sec-6-water-blood': [
    { metric: 'Fluid Retention & Weight', value: '8–10 Kg fluid out of 11–13 Kg total · 80% leg edema' },
    { metric: 'Blood & Haemodilution', value: 'Vol +40% (Plasma +50%, RBC +25%) → ↓ Hb, PCV, Folate, Platelets' },
    { metric: 'Hypercoagulable State', value: '↑ VII, VIII, X · Fibrinogen 2x (High ESR) · ↓ Antithrombin III' },
  ],
  'sec-7-cardio-resp': [
    { metric: 'COP & Labor Stages', value: '+30–50% baseline · +17% latent · +23% active · +34% late 1st/2nd' },
    { metric: 'TPR, MAP & Heart Sounds', value: 'TPR ↓35% · MAP ↓10% · 95% systolic murmur · 20% transient diastolic' },
    { metric: 'Respiratory & Lightening', value: '↑ TV, ↓ pCO2 15–20%, ↑ HCO3⁻ excr, ↓ VC & FRC · Head engagement eases dyspnea' },
  ],
  'sec-8-breast-skin-summary': [
    { metric: 'Breast & Skin (MSH)', value: 'Duct hypertrophy · Linea nigra (< umbilicus) · Melasma (sun-exposed face)' },
    { metric: 'Striae & 6-System Map', value: 'Pink flanks → white postpartum · ↑ kidney weight, ↓ bladder capacity, ↓ LES tone' },
  ],
};

export const QuickRevisionView: React.FC<QuickRevisionViewProps> = ({ onJumpToSection }) => {
  return (
    <div className="space-y-6">
      <div className="theme-surface rounded-2xl border p-5 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
          Quick Revision · Visual Summary Sheets
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          One-screen high-yield summary per section in exact lecture order, pairing numbers and Don&apos;t Miss warnings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LECTURE_SECTIONS.map((sec) => {
          const rows = SECTION_VISUAL_TABLES[sec.id] || [];
          return (
            <section
              key={sec.id}
              className="theme-surface rounded-2xl border p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div>
                    <div className="text-xs font-medium text-[var(--text-muted)]">
                      Section {sec.number} · {sec.slideRange}
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                      {sec.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(sec.id)}
                    className="text-xs font-semibold text-[var(--accent-text)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open full →
                  </button>
                </div>

                {/* Compact Data Table */}
                <div className="space-y-1.5">
                  {rows.map((r) => (
                    <div
                      key={r.metric}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                    >
                      <div className="font-semibold text-[var(--text-primary)]">{r.metric}</div>
                      <div className="font-mono-data text-[var(--accent-text)] mt-0.5">{r.value}</div>
                    </div>
                  ))}
                </div>

                {/* Don't Miss Warnings */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-xs font-bold text-[var(--danger-text)]">Don&apos;t Miss</div>
                  {sec.dontMiss.map((dm) => {
                    const Icon = dm.severity === 'safe' ? ShieldCheck : AlertTriangle;
                    return (
                      <div
                        key={dm.id}
                        className={`rounded-md border px-2.5 py-1.5 text-xs flex items-start gap-2 ${
                          dm.severity === 'danger'
                            ? 'border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-text)]'
                            : dm.severity === 'caution'
                            ? 'border-[var(--caution-border)] bg-[var(--caution-bg)] text-[var(--caution-text)]'
                            : 'border-[var(--safe-border)] bg-[var(--safe-bg)] text-[var(--safe-text)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <span className="text-[var(--text-primary)]">
                          {dm.isFinePrint && <strong>[Fine print] </strong>}
                          {dm.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
