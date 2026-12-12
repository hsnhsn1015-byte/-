export type GameType =
  | 'order'
  | 'match'
  | 'categorize'
  | 'label-diagram'
  | 'flip-cards'
  | 'odd-one-out'
  | 'true-false'
  | 'spot-danger';

export interface OrderGame {
  type: 'order';
  title: string;
  instruction: string;
  items: string[]; // in correct order
}

export interface MatchGame {
  type: 'match';
  title: string;
  instruction: string;
  pairs: { left: string; right: string }[];
}

export interface CategorizeGame {
  type: 'categorize';
  title: string;
  instruction: string;
  categories: { id: string; label: string }[];
  items: { text: string; categoryId: string }[];
}

export interface LabelDiagramGame {
  type: 'label-diagram';
  title: string;
  instruction: string;
  diagramType: 'uterus-segments' | 'auscultation-abdomen' | 'skin-map';
  targets: { id: string; x: number; y: number; answer: string }[];
  labels: string[];
}

export interface FlipCardsGame {
  type: 'flip-cards';
  title: string;
  instruction: string;
  cards: { front: string; back: string; tag?: string }[];
}

export interface OddOneOutGame {
  type: 'odd-one-out';
  title: string;
  instruction: string;
  rounds: {
    prompt: string;
    options: string[];
    oddIndex: number;
    explanation: string;
  }[];
}

export interface TrueFalseGame {
  type: 'true-false';
  title: string;
  instruction: string;
  statements: {
    text: string;
    isTrue: boolean;
    correction: string;
  }[];
}

export interface SpotDangerGame {
  type: 'spot-danger';
  title: string;
  instruction: string;
  scenarios: {
    sceneTitle: string;
    findings: { id: string; label: string; isDanger: boolean; reason: string }[];
  }[];
}

export type SectionGame =
  | OrderGame
  | MatchGame
  | CategorizeGame
  | LabelDiagramGame
  | FlipCardsGame
  | OddOneOutGame
  | TrueFalseGame
  | SpotDangerGame;

export const SECTION_GAMES: Record<string, SectionGame[]> = {
  'sec-1-definition-duration': [
    {
      type: 'order',
      title: 'Order Early Development & Trimester Progression',
      instruction: 'Arrange the pregnancy milestones from Slide 2–3 in exact chronological order.',
      items: [
        'First day of last menstrual period (LMP reference point)',
        'Egg fertilized by sperm (conception)',
        'Implantation in the lining of the uterus → placenta & embryo/fetus',
        'First trimester (conception to 12 weeks)',
        'Second trimester (13–27 weeks)',
        'Third trimester (28–40 weeks / 280 days / 10 lunar months)',
      ],
    },
    {
      type: 'flip-cards',
      title: 'Flip Cards: Exact Duration & Trimester Numbers',
      instruction: 'Tap each card to test your recall of Slide 3 numbers.',
      cards: [
        { front: 'Total duration of pregnancy (weeks)', back: 'Usually 40 weeks from 1st day of LMP', tag: 'Slide 3' },
        { front: 'Total duration in days & lunar months', back: '280 days or 10 lunar months', tag: 'Slide 3' },
        { front: 'First trimester boundary', back: 'Conception to 12 weeks', tag: 'Fine print · Red text' },
        { front: 'Second & Third trimester boundaries', back: '2nd: 13–27 weeks · 3rd: 28–40 weeks', tag: 'Fine print · Red text' },
      ],
    },
  ],
  'sec-2-first-trimester': [
    {
      type: 'match',
      title: 'Match Symptom to Exact Mechanism or Timing',
      instruction: 'Tap a symptom on the left, then match it to its lecture mechanism/timing on the right.',
      pairs: [
        { left: 'Amenorrhoea', right: 'Absence of menstruation in a woman of reproductive age' },
        { left: 'Morning sickness', right: '~50% of cases; weeks 6 to 14; high HCG' },
        { left: 'Frequency of micturition', right: 'Weeks 8–12; anteverted uterus on bladder + ↑ GFR' },
        { left: 'Breast discomfort', right: '6th week; valuable only in primipara; colostrum by 12th wk' },
        { left: 'Constipation', right: '↑ progesterone slows bowel & relaxes smooth muscle; worsened by iron' },
      ],
    },
    {
      type: 'true-false',
      title: 'True / False: First Trimester Fine Print',
      instruction: 'Identify whether each statement matches the exact lecture rules.',
      statements: [
        {
          text: 'Breast discomfort symptoms are valuable in both primipara and multipara equally.',
          isTrue: false,
          correction: 'False — Slide 6 states: "These are valuable only in primipara, compared to multipara."',
        },
        {
          text: 'Colostrum (thick yellowish secretion) can be expressed as early as the 12th week.',
          isTrue: true,
          correction: 'True — Colostrum can be expressed as early as the 12th week (Slide 6).',
        },
        {
          text: 'Frequency of micturition persists unchanged throughout the entire second trimester.',
          isTrue: false,
          correction: 'False — It is present during 8–12 weeks and subsides after 12 weeks (Slide 5).',
        },
        {
          text: 'Iron supplementation can cause or worsen constipation in pregnancy.',
          isTrue: true,
          correction: 'True — Slide 7 warns in red text that constipation can be caused or worsened by iron supplementation.',
        },
      ],
    },
  ],
  'sec-3-second-trimester': [
    {
      type: 'label-diagram',
      title: 'Label the Second Trimester Auscultation & Examination Map',
      instruction: 'Select a label below, then tap the matching target point on the abdomen diagram.',
      diagramType: 'auscultation-abdomen',
      targets: [
        { id: 't1', x: 50, y: 24, answer: 'Fundal height (palpation)' },
        { id: 't2', x: 50, y: 52, answer: 'Fetal Heart Sound (110–150 bpm, 18–20 wks)' },
        { id: 't3', x: 24, y: 68, answer: 'Uterine souffle (best on left side, maternal pulse)' },
        { id: 't4', x: 74, y: 58, answer: 'Fetal / Funic souffle (umbilical arteries)' },
      ],
      labels: [
        'Fundal height (palpation)',
        'Fetal Heart Sound (110–150 bpm, 18–20 wks)',
        'Uterine souffle (best on left side, maternal pulse)',
        'Fetal / Funic souffle (umbilical arteries)',
      ],
    },
    {
      type: 'spot-danger',
      title: 'Spot the Danger & Pick the Right Management',
      instruction: 'Tap the findings below that signal danger or require urgent cervical assessment / specific intervention.',
      scenarios: [
        {
          sceneTitle: 'Second-Trimester Clinic Triage (Slides 13–15)',
          findings: [
            {
              id: 'f1',
              label: 'Regular contractions every 10–15 minutes',
              isDanger: true,
              reason: 'DANGER (Slide 13): Regular contractions every 10–15 min are a sign of preterm labor and must be assessed by cervical examination.',
            },
            {
              id: 'f2',
              label: 'Occasional, irregular, painless contractions improved by fluids',
              isDanger: false,
              reason: 'Normal Braxton Hicks contractions (aggravated by dehydration, improved by increased fluid intake).',
            },
            {
              id: 'f3',
              label: 'Advising patient with leg edema to sleep flat on her back (supine)',
              isDanger: true,
              reason: 'DANGER (Slides 15 & 31): Patient must sleep on her SIDE to prevent gravid uterus compression of the inferior vena cava.',
            },
            {
              id: 'f4',
              label: 'Treating round ligament lower abdominal pain with paracetamol',
              isDanger: false,
              reason: 'Standard lecture treatment: lower abdominal pain from round ligament stretch is treated with paracetamol (acetaminophen).',
            },
          ],
        },
      ],
    },
    {
      type: 'order',
      title: 'Order Sonic Aid Instrument Procedure (Slide 12)',
      instruction: 'Put the embedded Slide 12 Sonic Aid steps in order.',
      items: [
        'Pick up the machine and put the probe, gently pull out',
        'Apply appropriate amount of coupling agent to the probe',
        'Detect fetal heart rate at corresponding locations according to time of pregnancy',
      ],
    },
  ],
  'sec-4-phys-overview-endocrine': [
    {
      type: 'categorize',
      title: 'Sort Endocrine Lab Values: Increased vs Normal/Unchanged',
      instruction: 'Sort each Slide 20–21 parameter into whether it INCREASES or stays NORMAL/UNCHANGED in normal pregnancy.',
      categories: [
        { id: 'up', label: 'Increases in Pregnancy' },
        { id: 'same', label: 'Remains Normal / Unchanged' },
      ],
      items: [
        { text: 'Thyroid-binding globulin (TBG) — doubles', categoryId: 'up' },
        { text: 'Total thyroxine (T4) & Total T3', categoryId: 'up' },
        { text: 'Free thyroxine (T4) & Free T3', categoryId: 'same' },
        { text: 'Total cortisol', categoryId: 'up' },
        { text: 'Free cortisol', categoryId: 'same' },
        { text: 'Oestriol (thousandfold) & Oestrone/Oestradiol (hundredfold)', categoryId: 'up' },
      ],
    },
    {
      type: 'odd-one-out',
      title: 'Tap the Odd One Out: Endocrine & Hormones',
      instruction: 'Identify the single incorrect item in each group.',
      rounds: [
        {
          prompt: 'Which is NOT an action of Progesterone listed on Slide 21?',
          options: [
            'Colon activity reduced / constipation',
            'Bladder and ureteric tone reduced',
            'Diastolic pressure reduced & venous dilatation',
            'Increases sodium excretion by the kidney',
          ],
          oddIndex: 3,
          explanation: 'Progesterone reduces colon activity, bladder/ureteric tone, and diastolic BP, and raises temperature. Oestrogens reduce sodium excretion (not progesterone increasing it).',
        },
        {
          prompt: 'Which statement about Thyroid changes (Slide 20) does NOT belong?',
          options: [
            'Most pregnant women are euthyroid',
            'Increased kidney iodide clearance causes relative iodine deficiency',
            'Free T3 and Free T4 double during pregnancy',
            'Thyroid enlarges and is more easily felt in 1st trimester',
          ],
          oddIndex: 2,
          explanation: 'Total T3 and T4 increase (because TBG doubles), NOT free T3 and free T4 — free T3 and T4 remain normal.',
        },
      ],
    },
  ],
  'sec-5-genital-tract': [
    {
      type: 'label-diagram',
      title: 'Label the Pregnant Uterus & Genital Tract',
      instruction: 'Select a label and tap the matching anatomical structure.',
      diagramType: 'uterus-segments',
      targets: [
        { id: 'u1', x: 50, y: 22, answer: 'Upper uterine segment (thick interlocking myometrium)' },
        { id: 'u2', x: 50, y: 55, answer: 'Lower uterine segment (thinner, C/S site; PPH risk if placenta here)' },
        { id: 'u3', x: 50, y: 74, answer: 'Cervix (columnar ectropion → contact bleeding)' },
        { id: 'u4', x: 50, y: 90, answer: 'Vagina (↑ desquamation & acidity prevents infection)' },
      ],
      labels: [
        'Upper uterine segment (thick interlocking myometrium)',
        'Lower uterine segment (thinner, C/S site; PPH risk if placenta here)',
        'Cervix (columnar ectropion → contact bleeding)',
        'Vagina (↑ desquamation & acidity prevents infection)',
      ],
    },
    {
      type: 'order',
      title: 'Order Post-Placental Hemostasis Mechanism (Slide 24)',
      instruction: 'Arrange the events immediately after delivery of the placenta.',
      items: [
        'Placenta separates from the wall of the uterus',
        'Interlocking muscle fibers of the myometrium contract',
        'Blood sinuses of the placental bed are occluded',
        'Post-partum blood loss is reduced (unless placenta was in lower segment)',
      ],
    },
  ],
  'sec-6-water-blood': [
    {
      type: 'categorize',
      title: 'Sort Blood & Fluid Parameters: Rises vs Falls',
      instruction: 'Classify each hematologic/coagulation value from Slides 28–29.',
      categories: [
        { id: 'rises', label: 'Rises / Increases' },
        { id: 'falls', label: 'Falls / Decreases (Haemodilution or Consumption)' },
      ],
      items: [
        { text: 'Plasma volume (+50%) & Blood volume (+40%)', categoryId: 'rises' },
        { text: 'RBC mass (+25%) & WBC count (neutrophils)', categoryId: 'rises' },
        { text: 'Hb conc., PCV (hematocrit), RBC count & platelets', categoryId: 'falls' },
        { text: 'Plasma albumin & plasma folate conc.', categoryId: 'falls' },
        { text: 'Factors VII, VIII, X & plasma fibrinogen (doubles)', categoryId: 'rises' },
        { text: 'Antithrombin III & fibrinolytic activity', categoryId: 'falls' },
      ],
    },
    {
      type: 'flip-cards',
      title: 'Flip Cards: Fluid & Blood Numbers',
      instruction: 'Tap to reveal exact percentages and weights from Slides 27–29.',
      cards: [
        { front: 'Fluid retention vs total maternal weight gain', back: '8–10 Kg fluid retention out of 11–13 Kg average maternal weight gain', tag: 'Slide 27' },
        { front: 'Leg edema prevalence in pregnant women', back: '80% of pregnant women (due to reduced albumin & oncotic pressure)', tag: 'Slide 28' },
        { front: 'Blood volume, plasma volume & RBC mass % rises', back: 'Blood volume +40% · Plasma volume +50% · RBC mass +25%', tag: 'Slide 29' },
        { front: 'Coagulation factor changes', back: 'Factors VII, VIII, X ↑ · Fibrinogen doubles · Antithrombin III ↓ · High ESR', tag: 'Fine print · Slide 29' },
      ],
    },
  ],
  'sec-7-cardio-resp': [
    {
      type: 'order',
      title: 'Order Cardiac Output (COP) Rise Across Labor',
      instruction: 'Order the progressive COP increases from baseline pregnancy through 2nd stage labor (Slide 30).',
      items: [
        'Latent phase of labor: +17% increase in COP',
        'Active labor: +23% increase in COP',
        'Late 1st stage and 2nd stage of labor: +34% increase in COP',
      ],
    },
    {
      type: 'spot-danger',
      title: 'Spot the Cardiovascular / Respiratory Clinical Trap',
      instruction: 'Tap the abnormal/dangerous condition or clinical misinterpretation.',
      scenarios: [
        {
          sceneTitle: 'Cardiorespiratory Ward Assessment (Slides 31–34)',
          findings: [
            {
              id: 'cr1',
              label: 'Patient develops hypotension while lying supine during late pregnancy',
              isDanger: true,
              reason: 'DANGER (Slide 31): Gravid uterus compresses venous return in supine position → hypotension state. Turn to side!',
            },
            {
              id: 'cr2',
              label: 'Systolic murmur in pregnancy that disappears after delivery (seen in 95%)',
              isDanger: false,
              reason: 'Normal physiological heart sound change in 95% of pregnant ladies (Slide 32).',
            },
            {
              id: 'cr3',
              label: 'Primigravida at term reports sudden easing of breathlessness ("lightening")',
              isDanger: false,
              reason: 'Normal physiological event at term due to engagement of the fetal head in the pelvis (Slide 34).',
            },
            {
              id: 'cr4',
              label: 'Assuming vital capacity and functional residual capacity increase in pregnancy',
              isDanger: true,
              reason: 'TRAP (Slide 34): Both vital capacity AND functional residual capacity DECREASE during pregnancy.',
            },
          ],
        },
      ],
    },
  ],
  'sec-8-breast-skin-summary': [
    {
      type: 'label-diagram',
      title: 'Label the Pregnancy Skin & Breast Map',
      instruction: 'Select a label and tap the matching body site.',
      diagramType: 'skin-map',
      targets: [
        { id: 's1', x: 50, y: 15, answer: 'Chloasma gravidarum / Melasma (butterfly face, sun-exposed)' },
        { id: 's2', x: 50, y: 38, answer: 'Breast hypertrophy, duct proliferation, pigmented nipples' },
        { id: 's3', x: 50, y: 66, answer: 'Linea nigra (more marked below umbilicus)' },
        { id: 's4', x: 28, y: 68, answer: 'Striae gravidarum (pink in flanks → white after labor)' },
      ],
      labels: [
        'Chloasma gravidarum / Melasma (butterfly face, sun-exposed)',
        'Breast hypertrophy, duct proliferation, pigmented nipples',
        'Linea nigra (more marked below umbilicus)',
        'Striae gravidarum (pink in flanks → white after labor)',
      ],
    },
    {
      type: 'match',
      title: 'Match the 6 Systems from Slide 39 Summary Diagram',
      instruction: 'Match each system to its exact Slide 39 image summary point.',
      pairs: [
        { left: 'Endocrine system', right: 'hCG stimulates corpus luteum to synthesize progesterone & estrogen' },
        { left: 'Circulatory & cardiovascular', right: 'Estrogens, progesterone & prostaglandins relax vascular smooth muscle' },
        { left: 'Renal system', right: 'Kidneys larger & heavier; bladder capacity diminished → frequent urination' },
        { left: 'Gastrointestinal system', right: 'Progesterone relaxes LES → reflux & heartburn' },
        { left: 'Hematologic system', right: '↑ plasma, RBC mass, WBC & coagulation factors; ↓ platelet counts' },
      ],
    },
  ],
};
