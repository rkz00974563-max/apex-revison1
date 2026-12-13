import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Sparkles,
  Award,
  Flame,
  BookOpen,
  Video,
  FileText,
  Upload,
  CheckCircle2,
  Circle,
  Send,
  X,
  ChevronRight,
  ChevronLeft,
  Download,
  Play,
  SlidersHorizontal,
  GraduationCap,
  Wand2,
  Eye,
  Menu,
  Check,
  Printer,
  Trophy,
  Target,
  Brain,
  HelpCircle,
  Star,
  Layers,
  Zap,
  Clock,
  AlertTriangle,
  Search,
  Calendar,
  BookMarked,
  MessageSquare,
} from 'lucide-react';

// ============================================================================
// 1. 10 NICHE UNIQUE THEMES (5 FOR GIRLS, 5 FOR BOYS — ZERO BRAND NAMES)
// ============================================================================
const THEMES = [
  // --- 5 GIRLS' THEMES ---
  {
    id: 'gilded-savanna',
    gender: 'girl',
    name: 'Gilded Savanna',
    subtitle: 'Gold & Obsidian Leopard Couture',
    badgeName: 'Savanna Crown Emblem',
    isDark: true,
    bgMain: '#0D0B09',
    sidebarBg: '#16120E',
    cardBg: '#1E1913',
    cardBorder: '#57421E',
    textPrimary: '#FDF8EE',
    textSecondary: '#D8C39E',
    accent: '#EAB308',
    accentSoft: 'rgba(234, 179, 8, 0.16)',
    accentText: '#0D0B09',
    gradient: 'linear-gradient(135deg, #CA8A04 0%, #FACC15 50%, #A16207 100%)',
    patternType: 'leopard',
  },
  {
    id: 'velvet-ribbon',
    gender: 'girl',
    name: 'Velvet Ribbon',
    subtitle: 'Blush Silk & Lace Aesthetic',
    badgeName: 'Silk Bow Medallion',
    isDark: false,
    bgMain: '#FFF5F8',
    sidebarBg: '#FFE9F0',
    cardBg: '#FFFFFF',
    cardBorder: '#F9A8D4',
    textPrimary: '#4A152C',
    textSecondary: '#833858',
    accent: '#DB2777',
    accentSoft: 'rgba(219, 39, 119, 0.12)',
    accentText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #F472B6 0%, #DB2777 100%)',
    patternType: 'coquette',
  },
  {
    id: 'prism-lagoon',
    gender: 'girl',
    name: 'Prism Lagoon',
    subtitle: 'Iridescent Teal & Seafoam Shimmer',
    badgeName: 'Prism Starburst Crest',
    isDark: true,
    bgMain: '#041A1C',
    sidebarBg: '#07272A',
    cardBg: '#0B3539',
    cardBorder: '#14B8A6',
    textPrimary: '#ECFEFF',
    textSecondary: '#99F6E4',
    accent: '#2DD4BF',
    accentSoft: 'rgba(45, 212, 191, 0.18)',
    accentText: '#041A1C',
    gradient: 'linear-gradient(135deg, #0D9488 0%, #2DD4BF 50%, #67E8F9 100%)',
    patternType: 'glitter',
  },
  {
    id: 'crimson-silk',
    gender: 'girl',
    name: 'Crimson Silk',
    subtitle: 'Ruby Cream & Porcelain Elegance',
    badgeName: 'Ruby Charm Seal',
    isDark: false,
    bgMain: '#FFFDF9',
    sidebarBg: '#FEF2F2',
    cardBg: '#FFFFFF',
    cardBorder: '#FCA5A5',
    textPrimary: '#450A0A',
    textSecondary: '#7F1D1D',
    accent: '#DC2626',
    accentSoft: 'rgba(220, 38, 38, 0.11)',
    accentText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)',
    patternType: 'cherry',
  },
  {
    id: 'twilight-monarch',
    gender: 'girl',
    name: 'Twilight Monarch',
    subtitle: 'Wisteria Mist & Wing Shimmer',
    badgeName: 'Monarch Wing Crest',
    isDark: false,
    bgMain: '#F8F5FF',
    sidebarBg: '#EFE9FE',
    cardBg: '#FFFFFF',
    cardBorder: '#C4B5FD',
    textPrimary: '#2E1065',
    textSecondary: '#5B21B6',
    accent: '#7C3AED',
    accentSoft: 'rgba(124, 58, 237, 0.12)',
    accentText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    patternType: 'butterfly',
  },

  // --- 5 BOYS' THEMES ---
  {
    id: 'pacific-swell',
    gender: 'boy',
    name: 'Pacific Swell',
    subtitle: 'Glacier Sky & Coastal Wave Crest',
    badgeName: 'Tidal Fin Emblem',
    isDark: false,
    bgMain: '#EFF8FF',
    sidebarBg: '#E0F2FE',
    cardBg: '#FFFFFF',
    cardBorder: '#7DD3FC',
    textPrimary: '#0C4A6E',
    textSecondary: '#0369A1',
    accent: '#0284C7',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    accentText: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
    patternType: 'surf',
  },
  {
    id: 'apex-asphalt',
    gender: 'boy',
    name: 'Apex Asphalt',
    subtitle: 'Monochrome Carbon & Track Telemetry',
    badgeName: 'Carbon Apex Badge',
    isDark: true,
    bgMain: '#09090B',
    sidebarBg: '#121215',
    cardBg: '#18181C',
    cardBorder: '#3F3F46',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    accent: '#FFFFFF',
    accentSoft: 'rgba(255, 255, 255, 0.14)',
    accentText: '#09090B',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #A1A1AA 100%)',
    patternType: 'supercar',
  },
  {
    id: 'midnight-horology',
    gender: 'boy',
    name: 'Midnight Horology',
    subtitle: 'Deep Navy & Brushed Silver Precision',
    badgeName: 'Chronograph Gear Crest',
    isDark: true,
    bgMain: '#070E1B',
    sidebarBg: '#0C172A',
    cardBg: '#12213B',
    cardBorder: '#475569',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    accent: '#E2E8F0',
    accentSoft: 'rgba(226, 232, 240, 0.15)',
    accentText: '#070E1B',
    gradient: 'linear-gradient(135deg, #F1F5F9 0%, #94A3B8 55%, #CBD5E1 100%)',
    patternType: 'horology',
  },
  {
    id: 'verdant-manor',
    gender: 'boy',
    name: 'Verdant Manor',
    subtitle: 'Racing Green & Brushed Brass Heritage',
    badgeName: 'Sovereign Laurel Shield',
    isDark: true,
    bgMain: '#071710',
    sidebarBg: '#0C2419',
    cardBg: '#123324',
    cardBorder: '#B45309',
    textPrimary: '#ECFDF5',
    textSecondary: '#A7F3D0',
    accent: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    accentText: '#071710',
    gradient: 'linear-gradient(135deg, #D97706 0%, #FBBF24 100%)',
    patternType: 'heritage',
  },
  {
    id: 'obsidian-monolith',
    gender: 'boy',
    name: 'Obsidian Monolith',
    subtitle: 'Matte Titanium & Slate Minimalism',
    badgeName: 'Monolith Hex Seal',
    isDark: true,
    bgMain: '#0B0F17',
    sidebarBg: '#111827',
    cardBg: '#1F2937',
    cardBorder: '#374151',
    textPrimary: '#F9FAFB',
    textSecondary: '#9CA3AF',
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.15)',
    accentText: '#0B0F17',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)',
    patternType: 'stealth',
  },
];

// ============================================================================
// 2. ACHIEVEMENT MILESTONE BADGES (UNLOCKED & DISPLAYED IN TOP-RIGHT CORNER)
// ============================================================================
const ACHIEVEMENT_CATALOG = [
  {
    id: 'theme-streak',
    title: 'Chapter Streak Master',
    desc: 'Completed syllabus chapters in your chosen aesthetic theme',
    icon: Flame,
  },
  {
    id: 'paper-hunter',
    title: 'Archive Explorer (2018–2026)',
    desc: 'Inspected official Question Papers & Mark Schemes',
    icon: FileText,
  },
  {
    id: 'marker-pro',
    title: 'Full-Marks Tactician',
    desc: 'Scored 70%+ on an Examiner-Graded Answer Mastery challenge',
    icon: Target,
  },
  {
    id: 'content-creator',
    title: 'Custom Study Architect',
    desc: 'Generate a custom revision PDF from your own class content',
    icon: Wand2,
  },
  {
    id: 'crash-strategist',
    title: 'Last-Minute Tactician',
    desc: 'Generate an emergency Crash Study Guide before your exam',
    icon: Clock,
  },
];

// ============================================================================
// 3. FULL MULTI-LEVEL SUBJECT CATALOG (O LEVEL / IGCSE, AS LEVEL, A LEVEL)
//    INCLUDING TRAVEL & TOURISM (0471 / 9395) & 27 SUBJECTS
// ============================================================================
const QUALIFICATION_LEVELS = [
  { id: 'olevel', short: 'O Level / IGCSE', badge: 'O-Level' },
  { id: 'as', short: 'AS Level', badge: 'AS' },
  { id: 'alevel', short: 'A Level', badge: 'A2 / A-Level' },
];

const ALL_SUBJECTS = [
  {
    id: 'travel-tourism',
    name: 'Travel & Tourism',
    cambridgeCode: '0471 / 9395',
    edexcelCode: '4TT0 / 9TT0',
    defaultBoard: 'cambridge',
    category: 'Business & Tourism',
  },
  {
    id: 'maths',
    name: 'Mathematics',
    cambridgeCode: '0580 / 9709',
    edexcelCode: '1MA1 / 9MA0',
    defaultBoard: 'edexcel',
    category: 'Mathematics',
  },
  {
    id: 'add-maths',
    name: 'Additional / Further Maths',
    cambridgeCode: '0606 / 9231',
    edexcelCode: '9FM0',
    defaultBoard: 'cambridge',
    category: 'Mathematics',
  },
  {
    id: 'biology',
    name: 'Biology',
    cambridgeCode: '0610 / 9700',
    edexcelCode: '1BI0 / 9BI0',
    defaultBoard: 'cambridge',
    category: 'Sciences',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    cambridgeCode: '0620 / 9701',
    edexcelCode: '1CH0 / 9CH0',
    defaultBoard: 'cambridge',
    category: 'Sciences',
  },
  {
    id: 'physics',
    name: 'Physics',
    cambridgeCode: '0625 / 9702',
    edexcelCode: '1PH0 / 9PH0',
    defaultBoard: 'cambridge',
    category: 'Sciences',
  },
  {
    id: 'combined-sci',
    name: 'Combined Science',
    cambridgeCode: '0653',
    edexcelCode: '1SC0',
    defaultBoard: 'edexcel',
    category: 'Sciences',
  },
  {
    id: 'env-mgmt',
    name: 'Environmental Management',
    cambridgeCode: '0680',
    edexcelCode: '4EM1',
    defaultBoard: 'cambridge',
    category: 'Sciences',
  },
  {
    id: 'eng-lang',
    name: 'English Language',
    cambridgeCode: '0500 / 9093',
    edexcelCode: '1EN0 / 9EN0',
    defaultBoard: 'edexcel',
    category: 'English',
  },
  {
    id: 'eng-lit',
    name: 'English Literature',
    cambridgeCode: '0475 / 9695',
    edexcelCode: '1ET0 / 9ET0',
    defaultBoard: 'edexcel',
    category: 'English',
  },
  {
    id: 'business',
    name: 'Business Studies',
    cambridgeCode: '0450 / 9609',
    edexcelCode: '1BS0 / 9BS0',
    defaultBoard: 'cambridge',
    category: 'Business & Tourism',
  },
  {
    id: 'economics',
    name: 'Economics',
    cambridgeCode: '0455 / 9708',
    edexcelCode: '4EC1 / 9EC0',
    defaultBoard: 'cambridge',
    category: 'Business & Tourism',
  },
  {
    id: 'accounting',
    name: 'Accounting',
    cambridgeCode: '0452 / 9706',
    edexcelCode: '4AC1 / 9AC0',
    defaultBoard: 'cambridge',
    category: 'Business & Tourism',
  },
  {
    id: 'ict',
    name: 'ICT',
    cambridgeCode: '0417 / 9626',
    edexcelCode: '4IT1',
    defaultBoard: 'cambridge',
    category: 'Computing',
  },
  {
    id: 'comp-sci',
    name: 'Computer Science',
    cambridgeCode: '0478 / 9618',
    edexcelCode: '1CP2 / 9CP0',
    defaultBoard: 'edexcel',
    category: 'Computing',
  },
  {
    id: 'geography',
    name: 'Geography',
    cambridgeCode: '0460 / 9696',
    edexcelCode: '1GA0 / 9GE0',
    defaultBoard: 'edexcel',
    category: 'Humanities',
  },
  {
    id: 'history',
    name: 'History',
    cambridgeCode: '0470 / 9489',
    edexcelCode: '1HI0 / 9HI0',
    defaultBoard: 'edexcel',
    category: 'Humanities',
  },
  {
    id: 'psychology',
    name: 'Psychology',
    cambridgeCode: '9990',
    edexcelCode: '1PS0 / 9PS0',
    defaultBoard: 'cambridge',
    category: 'Humanities',
  },
  {
    id: 'sociology',
    name: 'Sociology',
    cambridgeCode: '0495 / 9699',
    edexcelCode: '1SO0',
    defaultBoard: 'cambridge',
    category: 'Humanities',
  },
  {
    id: 'global-persp',
    name: 'Global Perspectives',
    cambridgeCode: '0457 / 9239',
    edexcelCode: '4GP0',
    defaultBoard: 'cambridge',
    category: 'Humanities',
  },
  {
    id: 'islamiyat',
    name: 'Islamiyat / Religious Studies',
    cambridgeCode: '0493 / 9488',
    edexcelCode: '1RA0 / 9RS0',
    defaultBoard: 'cambridge',
    category: 'Humanities',
  },
  {
    id: 'art',
    name: 'Art & Design',
    cambridgeCode: '0400 / 9479',
    edexcelCode: '1FA0 / 9FA0',
    defaultBoard: 'edexcel',
    category: 'Creative & PE',
  },
  {
    id: 'pe',
    name: 'Physical Education',
    cambridgeCode: '0413 / 9396',
    edexcelCode: '1PE0 / 9PE0',
    defaultBoard: 'cambridge',
    category: 'Creative & PE',
  },
  {
    id: 'arabic',
    name: 'Arabic',
    cambridgeCode: '0544 / 9680',
    edexcelCode: '1AA0 / 9AA0',
    defaultBoard: 'cambridge',
    category: 'Languages',
  },
  {
    id: 'french',
    name: 'French',
    cambridgeCode: '0520 / 9716',
    edexcelCode: '1FR0 / 9FR0',
    defaultBoard: 'edexcel',
    category: 'Languages',
  },
  {
    id: 'spanish',
    name: 'Spanish',
    cambridgeCode: '0530 / 9719',
    edexcelCode: '1SP0 / 9SP0',
    defaultBoard: 'edexcel',
    category: 'Languages',
  },
  {
    id: 'german',
    name: 'German',
    cambridgeCode: '0525 / 9717',
    edexcelCode: '1GN0 / 9GN0',
    defaultBoard: 'edexcel',
    category: 'Languages',
  },
];

const PAST_PAPER_YEARS = [
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
];

// ============================================================================
// 4. ANSWER MASTERY (LOWEST TO HIGHEST MARKER BLUEPRINT + PRACTICE QUESTIONS)
// ============================================================================
function buildAnswerMasteryData(subject, board, yearGroup, level = 'olevel') {
  const boardLabel = board === 'cambridge' ? 'Cambridge' : 'Edexcel';
  const levelObj =
    QUALIFICATION_LEVELS.find((l) => l.id === level) || QUALIFICATION_LEVELS[0];
  const isStem = [
    'maths',
    'add-maths',
    'biology',
    'chemistry',
    'physics',
    'combined-sci',
    'ict',
    'comp-sci',
  ].includes(subject.id);

  const tiers = [
    {
      id: 'tier-1',
      marksLabel: '1–2 Marks',
      tierTitle: 'Lowest Marker: Recall, Define & State',
      commandWords: [
        'State',
        'Define',
        'Identify',
        'Name',
        'Calculate (1-step)',
      ],
      formulaSteps: [
        'Give the exact textbook/mark-scheme definition or single numeric value immediately—no intro sentence.',
        'Include the precise unit or scientific/subject keyword (e.g., "per unit time", "partially permeable").',
        'For 2-mark definitions, state the core meaning (1 mark) + one distinguishing condition or example (1 mark).',
      ],
      modelExample: {
        question: isStem
          ? `Define the key rate-determining mechanism in ${subject.name} (${boardLabel}). [2 marks]`
          : `Define a core structural term in ${subject.name} (${boardLabel}). [2 marks]`,
        answer: isStem
          ? '• Mark 1: Precise statement of the core process or physical quantity.\n• Mark 2: Reference to the specific condition, unit, or proportional relationship required by the syllabus.'
          : '• Mark 1: Exact specification definition of the concept.\n• Mark 2: Clear contextual qualifier showing how it operates in practice.',
      },
      pastPaperPractice: {
        sourceLabel: `${boardLabel} ${levelObj.short} May/June 2024 • Paper 1 Q1(a)`,
        maxMarks: 2,
        question: `State TWO distinct factors or conditions that directly influence outcomes in ${subject.name} (${levelObj.short} • Year ${yearGroup}). [2 marks]`,
        keywords: [
          'factor',
          'increase',
          'decrease',
          'rate',
          'level',
          'cost',
          'temperature',
          'concentration',
          'demand',
          'structure',
          'tourist',
          'impact',
        ],
        markScheme: [
          '1 mark for the first valid, distinct factor stated clearly.',
          '1 mark for the second valid, distinct factor stated clearly (do not repeat the reverse of point 1).',
        ],
      },
    },
    {
      id: 'tier-2',
      marksLabel: '3–4 Marks',
      tierTitle: 'Mid-Low Marker: Explain & Describe Chains',
      commandWords: [
        'Explain how',
        'Describe',
        'Outline',
        'Compare',
        'Show that',
      ],
      formulaSteps: [
        'Use the "Point -> Because -> Therefore" causal chain for each point.',
        'Never just name a concept—explicitly link the cause to the mechanism and the resulting effect.',
        'For "Compare" questions, use comparative words ("whereas", "higher than", "both") in every sentence.',
      ],
      modelExample: {
        question: `Explain two reasons why accuracy and control are critical in ${subject.name}. [4 marks]`,
        answer:
          '• Point 1 (2 marks): Identifies primary mechanism [1], explaining how it prevents systematic error or loss of efficiency [1].\n• Point 2 (2 marks): Identifies secondary factor [1], linking directly to improved measurable output [1].',
      },
      pastPaperPractice: {
        sourceLabel: `${boardLabel} ${levelObj.short} Oct/Nov 2023 • Paper 2 Q3(b)`,
        maxMarks: 4,
        question: `Explain TWO ways a change in external conditions affects performance in ${subject.name}. [4 marks]`,
        keywords: [
          'because',
          'therefore',
          'leads to',
          'results in',
          'causes',
          'more',
          'less',
          'faster',
          'slower',
          'reduces',
          'improves',
        ],
        markScheme: [
          '1 mark for identifying the first valid impact + 1 mark for the causal explanation ("because/therefore").',
          '1 mark for identifying the second valid impact + 1 mark for its developed mechanism.',
        ],
      },
    },
    {
      id: 'tier-3',
      marksLabel: '6 Marks',
      tierTitle: 'High Marker: Extended Structured Analysis',
      commandWords: [
        'Analyse',
        'Explain in detail',
        'Assess the impact',
        'Devise a method',
      ],
      formulaSteps: [
        'Structure into 3 clear paragraphs or logical steps (2 marks per developed point).',
        'Anchor every paragraph in the scenario/data provided in the question stem (AO2 application).',
        'Use precise command terminology and check that you answered ALL parts of a two-part prompt.',
      ],
      modelExample: {
        question: `Analyse how two opposing factors interact within a ${subject.name} case scenario. [6 marks]`,
        answer:
          '• Paragraph 1 (3 marks): Factor A is introduced with direct reference to the question data, tracing the full cause-and-effect chain.\n• Paragraph 2 (3 marks): Factor B is analysed in context, demonstrating how it counteracts or amplifies Factor A.',
      },
      pastPaperPractice: {
        sourceLabel: `${boardLabel} ${levelObj.short} May/June 2025 • Paper 2 Q5`,
        maxMarks: 6,
        question: `Analyse the advantages and limitations of applying a standard model to solve a complex problem in ${subject.name}. [6 marks]`,
        keywords: [
          'advantage',
          'limitation',
          'however',
          'because',
          'therefore',
          'context',
          'evidence',
          'accurate',
          'assumption',
          'risk',
          'benefit',
        ],
        markScheme: [
          'Up to 3 marks for developed analysis of strengths/advantages with logical chains.',
          'Up to 3 marks for developed analysis of limitations/drawbacks grounded in context.',
        ],
      },
    },
    {
      id: 'tier-4',
      marksLabel: '8–12+ Marks',
      tierTitle: 'Highest Marker: Top-Band Evaluation & Judgement',
      commandWords: [
        'Evaluate',
        'To what extent',
        'Discuss',
        'Justify which option',
      ],
      formulaSteps: [
        'Paragraph 1 (Argument For): Build a deep, context-rich case supporting the statement/option.',
        'Paragraph 2 (Counter-Argument / Limitations): Challenge it using "However..." and weigh trade-offs.',
        'Final Paragraph (Decisive Judgement): Give a clear verdict ("Overall, X is more significant than Y because...") and state what your conclusion depends on (short-term vs long-term, scale, cost).',
      ],
      modelExample: {
        question: `Evaluate the most effective strategy or explanation in ${subject.name} (${levelObj.short} • Year ${yearGroup}). [12 marks]`,
        answer:
          '• Argument For (AO1/AO2/AO3): Primary approach delivers immediate measurable gains because [chain], directly addressing the scenario data.\n• Counter-Evaluation (AO3): However, this relies on stable external conditions and risks high opportunity costs if [limitation].\n• Justified Judgement: Overall, Option A is most effective in the long term provided that [key condition] is met first.',
      },
      pastPaperPractice: {
        sourceLabel: `${boardLabel} ${levelObj.short} Specimen / 2026 • Paper 2 Extended Section`,
        maxMarks: 10,
        question: `Evaluate whether long-term structural improvements are always more effective than short-term interventions in ${subject.name}. Justify your conclusion. [10 marks]`,
        keywords: [
          'however',
          'on the other hand',
          'overall',
          'conclusion',
          'judgement',
          'depends on',
          'short-term',
          'long-term',
          'therefore',
          'significant',
          'evaluate',
        ],
        markScheme: [
          'AO1/AO2 (4 marks): Accurate subject knowledge applied consistently to both long-term and short-term approaches.',
          'AO3 Analysis (3 marks): Balanced two-sided chains of reasoning weighing trade-offs.',
          'AO3 Evaluation (3 marks): Clear, justified final judgement explaining what the outcome depends upon.',
        ],
      },
    },
  ];

  return { boardLabel, levelObj, tiers };
}

// ============================================================================
// 4B. LAST-MINUTE CRASH STUDY GUIDE ENGINE (WHEN EXAM TIME IS SHORT)
// ============================================================================
function buildCrashStudyGuide(subject, board, level, timeframeId) {
  const boardName = board === 'cambridge' ? 'Cambridge' : 'Edexcel';
  const levelObj =
    QUALIFICATION_LEVELS.find((l) => l.id === level) || QUALIFICATION_LEVELS[0];

  const subjectHighYield = {
    'travel-tourism': {
      corePillars: [
        'Tourism Definitions & Sectors: Inbound, Outbound, Domestic, Multiplier Effect & Leakage',
        'Sustainable Tourism & Ecotourism: Economic, Environmental & Socio-Cultural impacts (Positive vs Negative)',
        'Customer Service & Quality Standards: Moments of truth, handling complaints, internal vs external customers',
        'Destination Marketing & Promotion: SWOT/PESTLE analysis, AIDA model, 4Ps marketing mix & digital distribution',
      ],
      traps: [
        'Never give generic business answers—always anchor points to tourists, host communities, tour operators, or airlines.',
        'On 8–12 mark Destination Evaluation questions, weigh Economic benefits (jobs, GDP) against Socio-Cultural/Environmental costs (overtourism, seasonal unemployment).',
      ],
      rapidDrill:
        'Define the Tourism Multiplier Effect (2 marks) & explain 2 ways leakage reduces local economic benefit (4 marks).',
    },
    maths: {
      corePillars: [
        'Algebra & Quadratics: Factorising, quadratic formula, completing the square & simultaneous equations',
        'Trigonometry & Circle Theorems: SOHCAHTOA, Sine/Cosine rules, bearings & exact angle proofs',
        'Graphs & Calculus (AS/A2): Gradients, tangents, differentiation maxima/minima & area under curves',
        'Probability & Statistics: Tree diagrams, conditional probability, histograms & cumulative frequency',
      ],
      traps: [
        'NEVER round intermediate steps—keep full calculator display until the final line, then round to 3 s.f.',
        'Always write down the formula and substitution line to guarantee Method (M1) marks even if arithmetic slips.',
      ],
      rapidDrill:
        'Solve 2x² - 7x - 15 = 0 without a calculator and state the turning point coordinates.',
    },
    biology: {
      corePillars: [
        'Cell Biology & Enzymes: Active site complementarity, denaturation (broken bonds), osmosis & active transport',
        'Human Physiology: Gas exchange alveoli adaptations, cardiac cycle, immunity & homeostatic negative feedback',
        'Bioenergetics: Limiting factors of photosynthesis & aerobic vs anaerobic respiration equations',
        'Genetics & Ecology: Mitosis vs meiosis, Punnett square ratios, natural selection & carbon/nitrogen cycles',
      ],
      traps: [
        'Never say enzymes "die"—say bonds break and the active site changes shape (denatures).',
        'In osmosis answers, always mention water potential gradient across a partially permeable membrane.',
      ],
      rapidDrill:
        'Compare diffusion, osmosis, and active transport in a 4-mark comparison table.',
    },
    business: {
      corePillars: [
        'Finance & Liquidity: Cash flow forecasts, break-even calculations, gross/net profit margins & ROCE',
        'Operations & HR: Lean production (JIT, Kaizen), motivation theories (Maslow, Taylor, Herzberg) & org charts',
        'Marketing Mix: Price elasticity, product life cycle extension strategies & e-commerce distribution',
        'External Influences: Interest rates, exchange rates (SPICED / WPIDEC), inflation & sustainability',
      ],
      traps: [
        'Every 6, 8, or 12-mark answer MUST use context from the case study (mention product name, budget, or competitors).',
        'Distinguish clearly between Profit (revenue minus total costs) and Cash Flow (timing of inflows vs outflows).',
      ],
      rapidDrill:
        'Explain why a profitable business can still fail due to poor cash flow (4 marks).',
    },
  };

  const specific = subjectHighYield[subject.id] || {
    corePillars: [
      `Core Syllabus Definitions & Terminology (${subject.name} ${levelObj.short})`,
      'Data Response, Source Interpretation & Structured Calculation Frameworks',
      '6-Mark Causal Chains: Point -> Because (Mechanism) -> Therefore (Outcome)',
      'Top-Band 8–12+ Mark Evaluation: Two-Sided Argument + Justified Judgement',
    ],
    traps: [
      'Spot the command word first: "Describe" needs WHAT happens; "Explain" needs WHY/HOW it happens.',
      'Pace yourself strictly at 1 minute per mark and never leave extended evaluation questions blank.',
    ],
    rapidDrill: `Write a 2-sentence definition of the #1 core concept in ${subject.name} and one 3-step causal chain.`,
  };

  const schedules = {
    '24h': {
      label: '24 Hours Left (Emergency Triage)',
      motto:
        'Cut low-yield details. Lock in the 20% of topics that generate 80% of exam marks.',
      blocks: [
        {
          time: 'Hours 1–3',
          task: 'Master Core Definitions & Formulas (1–3 Mark Guaranteed Points)',
          detail: specific.corePillars[0],
        },
        {
          time: 'Hours 4–6',
          task: 'High-Yield Topic Sprint + Examiner Trap Audit',
          detail: specific.corePillars[1],
        },
        {
          time: 'Hours 7–9',
          task: 'Timed Past Paper Blitz (Most Recent 2024–2026 Paper)',
          detail:
            'Complete under strict exam timing, then mark every line using the official Mark Scheme.',
        },
        {
          time: 'Final 2 Hours',
          task: 'Extended Question Blueprint + Sleep & Morning Flash Recap',
          detail: specific.corePillars[3],
        },
      ],
    },
    '3d': {
      label: '3 Days Left (High-Yield Sprint)',
      motto:
        'One day for core concepts, one day for past papers, one day for high-mark evaluation.',
      blocks: [
        {
          time: 'Day 1 (Morning & PM)',
          task: 'Rapid Pillar Consolidation (Pillars 1 & 2)',
          detail: `${specific.corePillars[0]} + ${specific.corePillars[1]}`,
        },
        {
          time: 'Day 2 (Morning & PM)',
          task: 'Advanced Topics & 2 Full Past Papers (2023–2025)',
          detail: `${specific.corePillars[2]} — log every dropped mark into an error list.`,
        },
        {
          time: 'Day 3 (Exam Eve)',
          task: '6–12 Mark Evaluation Mastery + Error List Redo',
          detail: `${specific.corePillars[3]} — redo only the questions you got wrong on Day 2.`,
        },
      ],
    },
    '7d': {
      label: '7 Days Left (Rapid Past-Paper Blitz)',
      motto:
        'Cover the entire specification in 4 days, then spend 3 days drilling real papers.',
      blocks: [
        {
          time: 'Days 1–2',
          task: 'Complete Syllabus Sweep (All 4 Core Pillars)',
          detail: specific.corePillars.join(' • '),
        },
        {
          time: 'Days 3–5',
          task: '5 Full Past Papers (2021–2026) Under Exam Conditions',
          detail:
            'Mark strictly against official mark schemes and memorise exact trigger words.',
        },
        {
          time: 'Days 6–7',
          task: 'Weak-Chapter Surgery & Extended Essay Drills',
          detail:
            'Target your lowest-scoring chapters and complete Answer Mastery Tier 3 & Tier 4 drills.',
        },
      ],
    },
    '14d': {
      label: '2 Weeks Left (Structured Top-Grade Polish)',
      motto:
        'Systematically eliminate weak chapters and climb from Grade B/6 to A*/9.',
      blocks: [
        {
          time: 'Days 1–5',
          task: 'Chapter-by-Chapter Active Recall & Summary Sheets',
          detail: specific.corePillars.join(' • '),
        },
        {
          time: 'Days 6–10',
          task: 'Past Paper Archive Mastery (2018–2026 Sessions)',
          detail:
            'Complete 1 paper per day and compare your wording against examiner reports.',
        },
        {
          time: 'Days 11–14',
          task: 'Full Mock Simulation & Top-Band Judgement Refinement',
          detail:
            'Simulate real exam mornings and review all examiner traps before exam day.',
        },
      ],
    },
  };

  const plan = schedules[timeframeId] || schedules['24h'];

  return {
    title: `${plan.label}: ${boardName} ${levelObj.short} ${subject.name}`,
    boardName,
    levelLabel: levelObj.short,
    plan,
    corePillars: specific.corePillars,
    traps: specific.traps,
    rapidDrill: specific.rapidDrill,
  };
}

// ============================================================================
// 5. SUBJECT WORKSPACE DATA BUILDER (SUPPORTS O LEVEL / IGCSE, AS & A LEVEL)
// ============================================================================
function buildSubjectWorkspace(subject, yearGroup, board, level = 'olevel') {
  const levelObj =
    QUALIFICATION_LEVELS.find((l) => l.id === level) || QUALIFICATION_LEVELS[0];
  const isALevel = level === 'as' || level === 'alevel';
  const levelLabel = `${levelObj.short} • Year ${yearGroup}`;
  const code =
    board === 'cambridge' ? subject.cambridgeCode : subject.edexcelCode;
  const boardName = board === 'cambridge' ? 'Cambridge' : 'Edexcel';

  const subjectChaptersMap = {
    'travel-tourism': [
      'Chapter 1: Key Concepts, Definitions & Structure of Global Tourism',
      'Chapter 2: Economic, Environmental & Socio-Cultural Impacts of Tourism',
      'Chapter 3: Sustainable Tourism, Ecotourism & Carrying Capacity',
      'Chapter 4: Travel & Tourism Organisations, Transport & Distribution Channels',
      'Chapter 5: Customer Service Excellence & Quality Assurance in Hospitality',
      'Chapter 6: Destination Marketing, SWOT/PESTLE & Event Management',
    ],
    maths: [
      'Chapter 1: Algebraic Manipulation, Surds & Quadratics',
      'Chapter 2: Functions, Graphs & Transformations',
      'Chapter 3: Trigonometry, Sine/Cosine Rules & Radians',
      'Chapter 4: Vectors, Geometry & Coordinate Proofs',
      'Chapter 5: Probability, Distributions & Statistical Inference',
      isALevel
        ? 'Chapter 6: Differentiation, Integration & Differential Equations'
        : 'Chapter 6: Sequences, Ratio & Mensuration',
    ],
    biology: [
      'Chapter 1: Cell Ultrastructure, Membranes & Transport',
      'Chapter 2: Biological Molecules, Enzymes & DNA Replication',
      'Chapter 3: Gas Exchange, Circulation & Immunity',
      'Chapter 4: Bioenergetics — Photosynthesis & Cellular Respiration',
      'Chapter 5: Homeostasis, Nervous & Hormonal Coordination',
      'Chapter 6: Genetics, Inheritance & Ecosystem Dynamics',
    ],
    chemistry: [
      'Chapter 1: Atomic Structure, Bonding & Intermolecular Forces',
      'Chapter 2: Quantitative Stoichiometry & Moles Calculations',
      'Chapter 3: Energetics, Enthalpy Changes & Reaction Kinetics',
      'Chapter 4: Chemical Equilibria, Acids, Bases & Redox',
      'Chapter 5: Periodic Table Trends & Transition Chemistry',
      'Chapter 6: Organic Functional Groups, Mechanisms & Analysis',
    ],
    physics: [
      'Chapter 1: Kinematics, Dynamics & Newton’s Laws',
      'Chapter 2: Work, Energy, Power & Momentum Conservation',
      'Chapter 3: Waves, Superposition & Electromagnetic Spectrum',
      'Chapter 4: Electricity, Circuits & Internal Resistance',
      'Chapter 5: Thermal Physics & Ideal Gas Laws',
      isALevel
        ? 'Chapter 6: Gravitational, Electric & Magnetic Fields'
        : 'Chapter 6: Atomic Nuclear Physics & Astrophysics',
    ],
  };

  const chapters = subjectChaptersMap[subject.id] || [
    `Chapter 1: Core Foundations & Key Terminology (${subject.name})`,
    `Chapter 2: Analytical Frameworks & Applied Theory`,
    `Chapter 3: Quantitative & Data-Response Techniques`,
    `Chapter 4: Case Studies, Context & Source Evaluation`,
    `Chapter 5: High-Mark Essay & Extended Response Structure`,
    `Chapter 6: Synoptic Integration & Examiner Mark-Scheme Mastery`,
  ];

  const videos = [
    {
      id: 'v1',
      title: `${subject.name} Complete ${levelObj.short} Crash Walkthrough`,
      duration: '18:45',
      instructor: `${boardName} Senior Examiner`,
      views: '42.1K views',
      summary: `Covers all 6 core chapters of ${boardName} ${subject.name} (${code}) with high-frequency exam traps highlighted.`,
    },
    {
      id: 'v2',
      title: `How to Score Full Marks on ${subject.name} Extended Questions`,
      duration: '14:20',
      instructor: 'Grade 9 / A* Masterclass',
      views: '29.8K views',
      summary: `Step-by-step mark scheme breakdown showing exact trigger phrases ${boardName} examiners award marks for.`,
    },
    {
      id: 'v3',
      title: `2018–2026 Hardest ${subject.name} Past Paper Questions Solved Live`,
      duration: '24:10',
      instructor: 'Apex Revision Studio',
      views: '51.4K views',
      summary: `Walkthrough of the lowest-scoring ${levelObj.short} questions from 2018 to 2026.`,
    },
    {
      id: 'v4',
      title: `10-Minute Active Recall & Formula Sprint — ${subject.name}`,
      duration: '10:05',
      instructor: 'Rapid Recall Lab',
      views: '19.3K views',
      summary: `Fast-paced memory drill designed to lock in key definitions and formulas right before mocks.`,
    },
  ];

  const pastPapers = [];
  PAST_PAPER_YEARS.forEach((yr) => {
    pastPapers.push({
      id: `${subject.id}-${yr}-mj-p1`,
      year: yr,
      session: 'May / June',
      paperName: `${boardName} ${subject.name} (${code}) — Paper 1 (${levelObj.badge})`,
      duration: isALevel ? '1h 45m' : '1h 30m',
      marks: isALevel ? '75 Marks' : '80 Marks',
      sampleQuestion: `[${yr} May/June • ${boardName} ${levelObj.short}] Analyse the primary mechanism in ${subject.name} and calculate/evaluate the resulting change under standard conditions. [6 marks]`,
      markSchemeExcerpt: `• M1: Identifies core relationship/principle accurately (1 mark)\n• M2: Applies correct data/formula from source material (2 marks)\n• A1: Reaches justified conclusion with accurate units/terminology (3 marks)`,
    });
    pastPapers.push({
      id: `${subject.id}-${yr}-on-p2`,
      year: yr,
      session: 'Oct / Nov',
      paperName: `${boardName} ${subject.name} (${code}) — Paper 2 Extended (${levelObj.badge})`,
      duration: isALevel ? '2h 00m' : '1h 45m',
      marks: isALevel ? '100 Marks' : '100 Marks',
      sampleQuestion: `[${yr} Oct/Nov • ${boardName} ${levelObj.short}] Evaluate the two competing factors shown in the case data and justify which has the greater long-term impact. [8 marks]`,
      markSchemeExcerpt: `• AO1/AO2: Accurate subject terminology applied directly to scenario (4 marks)\n• AO3: Balanced two-sided evaluation with justified final judgement (4 marks)`,
    });
  });

  return { levelLabel, code, boardName, chapters, videos, pastPapers };
}

// ============================================================================
// 6. BESPOKE SVG PATTERN OVERLAYS FOR THE 10 THEMES
// ============================================================================
function ThemePatternOverlay({ patternType, accent }) {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-[0.065]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {patternType === 'leopard' && (
          <pattern
            id="pat-leopard"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M20,18 C26,12 36,15 35,24 C34,32 22,33 18,26 Z"
              fill="none"
              stroke={accent}
              strokeWidth="3.5"
            />
            <circle cx="26" cy="23" r="3" fill={accent} />
            <path
              d="M55,50 C63,44 72,49 69,58 C66,66 54,65 52,57 Z"
              fill="none"
              stroke={accent}
              strokeWidth="3.5"
            />
            <circle cx="61" cy="56" r="3.5" fill={accent} />
          </pattern>
        )}
        {patternType === 'coquette' && (
          <pattern
            id="pat-coquette"
            width="90"
            height="90"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M45,45 C32,32 22,42 35,48 C22,54 32,64 45,45 Z"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
            <path
              d="M45,45 C58,32 68,42 55,48 C68,54 58,64 45,45 Z"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
            <circle cx="45" cy="45" r="3" fill={accent} />
          </pattern>
        )}
        {patternType === 'glitter' && (
          <pattern
            id="pat-glitter"
            width="70"
            height="70"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M35,10 L38,28 L56,31 L38,34 L35,52 L32,34 L14,31 L32,28 Z"
              fill={accent}
            />
            <circle cx="14" cy="14" r="2" fill={accent} />
            <circle cx="58" cy="56" r="2.5" fill={accent} />
          </pattern>
        )}
        {patternType === 'cherry' && (
          <pattern
            id="pat-cherry"
            width="85"
            height="85"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="32"
              cy="56"
              r="7"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
            />
            <circle
              cx="52"
              cy="58"
              r="7"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
            />
            <path
              d="M32,49 Q42,26 48,22 Q50,36 52,51"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
          </pattern>
        )}
        {patternType === 'butterfly' && (
          <pattern
            id="pat-butterfly"
            width="90"
            height="90"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M45,45 C28,25 18,38 34,48 C20,56 30,68 45,48 C60,68 70,56 56,48 C72,38 62,25 45,45 Z"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
          </pattern>
        )}
        {patternType === 'surf' && (
          <pattern
            id="pat-surf"
            width="100"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0,30 Q25,18 50,30 T100,30"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
            />
            <path
              d="M0,55 Q25,43 50,55 T100,55"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
            />
          </pattern>
        )}
        {patternType === 'supercar' && (
          <pattern
            id="pat-supercar"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M10,60 L35,20 L70,20 L45,60 Z"
              fill="none"
              stroke={accent}
              strokeWidth="1.8"
            />
            <line
              x1="0"
              y1="70"
              x2="80"
              y2="70"
              stroke={accent}
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
          </pattern>
        )}
        {patternType === 'horology' && (
          <pattern
            id="pat-horology"
            width="95"
            height="95"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="47"
              cy="47"
              r="24"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
            <circle
              cx="47"
              cy="47"
              r="18"
              fill="none"
              stroke={accent}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1="47"
              y1="47"
              x2="47"
              y2="33"
              stroke={accent}
              strokeWidth="2"
            />
            <line
              x1="47"
              y1="47"
              x2="58"
              y2="47"
              stroke={accent}
              strokeWidth="2"
            />
          </pattern>
        )}
        {(patternType === 'heritage' || patternType === 'stealth') && (
          <pattern
            id="pat-geo"
            width="75"
            height="75"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="37.5,8 65,24 65,52 37.5,68 10,52 10,24"
              fill="none"
              stroke={accent}
              strokeWidth="1.6"
            />
          </pattern>
        )}
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={
          patternType === 'heritage' || patternType === 'stealth'
            ? 'url(#pat-geo)'
            : `url(#pat-${patternType})`
        }
      />
    </svg>
  );
}

// ============================================================================
// 7. THEME STREAK BADGE EMBLEM
// ============================================================================
function ThemeStreakBadge({ theme, completedCount, compact = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border shadow-sm ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-xs sm:text-sm'
      }`}
      style={{
        backgroundColor: theme.accentSoft,
        borderColor: theme.accent,
        color: theme.textPrimary,
      }}
      title={`${theme.badgeName} — Complete chapters to grow your streak!`}
    >
      <span
        className="w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-inner shrink-0"
        style={{ background: theme.gradient, color: theme.accentText }}
      >
        <Award className="w-3.5 h-3.5" />
      </span>
      <span className="font-bold tracking-tight whitespace-nowrap">
        {theme.badgeName}
      </span>
      <span
        className="px-2 py-0.5 rounded-full text-[11px] font-extrabold flex items-center gap-1"
        style={{ background: theme.gradient, color: theme.accentText }}
      >
        <Flame className="w-3 h-3" /> {completedCount}
      </span>
    </div>
  );
}

// ============================================================================
// 8. MAIN PUBLIC REVISION APPLICATION
// ============================================================================
export default function App() {
  // --- Onboarding & Profile State ---
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1); // 1: Gender, 2: Theme, 3: Year & Qualification Level, 4: Mixed Subjects, Boards & Levels
  const [gender, setGender] = useState('girl'); // 'girl' | 'boy' | 'all'
  const [themeId, setThemeId] = useState('gilded-savanna');
  const [yearGroup, setYearGroup] = useState('11'); // '10' | '11' | '12' | '13'
  const [defaultLevel, setDefaultLevel] = useState('olevel'); // 'olevel' | 'as' | 'alevel'

  // Mixed Subjects, Per-Subject Board Map, AND Per-Subject Qualification Level Map
  const [selectedSubjectIds, setSelectedSubjectIds] = useState([
    'travel-tourism',
    'maths',
    'biology',
    'business',
  ]);
  const [subjectBoards, setSubjectBoards] = useState({
    'travel-tourism': 'cambridge',
    maths: 'edexcel',
    biology: 'cambridge',
    business: 'cambridge',
  });
  const [subjectLevels, setSubjectLevels] = useState({
    'travel-tourism': 'olevel',
    maths: 'olevel',
    biology: 'olevel',
    business: 'olevel',
  });
  const [subjectSearchQuery, setSubjectSearchQuery] = useState('');

  // --- Navigation & Workspace State ---
  const [activeNav, setActiveNav] = useState('travel-tourism'); // subjectId | 'answer-mastery' | 'upload-studio' | 'crash-guides'
  const [subjectSubTab, setSubjectSubTab] = useState('chapters'); // 'chapters' | 'videos' | 'papers'
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // --- Last-Minute Crash Study Guides Tab State ---
  const [crashSubjectId, setCrashSubjectId] = useState('travel-tourism');
  const [crashTimeframe, setCrashTimeframe] = useState('24h'); // '24h' | '3d' | '7d' | '14d'
  const [crashBoardOverride, setCrashBoardOverride] = useState('cambridge');
  const [crashLevelOverride, setCrashLevelOverride] = useState('olevel');
  const [checkedCrashSteps, setCheckedCrashSteps] = useState({});

  // --- Chapter Streak & Top-Corner Earned Badges State ---
  const [completedChapters, setCompletedChapters] = useState({
    'travel-tourism-0': true,
    'maths-0': true,
  });
  const [unlockedBadges, setUnlockedBadges] = useState(['theme-streak']);
  const [showBadgesPopover, setShowBadgesPopover] = useState(false);

  // --- Past Papers Filter & Preview Modal ---
  const [paperYearFilter, setPaperYearFilter] = useState('ALL');
  const [previewModal, setPreviewModal] = useState(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [paperUserAnswers, setPaperUserAnswers] = useState({});
  const [revealedPaperQuestions, setRevealedPaperQuestions] = useState({});

  // --- Answer Mastery (All Markers Lowest to Highest) State ---
  const [masterySubjectId, setMasterySubjectId] = useState('travel-tourism');
  const [activeTierId, setActiveTierId] = useState('tier-1');
  const [questionSource, setQuestionSource] = useState('past-paper'); // 'past-paper' | 'uploaded-content'
  const [studentPracticeAnswer, setStudentPracticeAnswer] = useState('');
  const [gradingResult, setGradingResult] = useState(null);

  // --- "Provide Content of Your Own" Studio State ---
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedRawText, setUploadedRawText] = useState('');
  const [customContentSubjectId, setCustomContentSubjectId] =
    useState('travel-tourism');
  const [generatedStudioPack, setGeneratedStudioPack] = useState(null);
  const [isGeneratingPack, setIsGeneratingPack] = useState(false);

  // --- Always-On Floating AI Assistant State (Knows EVERY Subject & Level) ---
  const [aiOpen, setAiOpen] = useState(false);
  const [aiSubjectScope, setAiSubjectScope] = useState('auto'); // 'auto' or ANY subject id from ALL_SUBJECTS
  const [aiLevelScope, setAiLevelScope] = useState('auto'); // 'auto' | 'olevel' | 'as' | 'alevel'
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Hey! I’m your Genius All-Subject AI Tutor & Examiner. I know EVERY O Level / IGCSE, AS Level, and A Level subject—including Travel & Tourism, Maths, Sciences, Business, ICT, Economics, Humanities & Languages—even if you didn’t add them to your sidebar! Pick any subject below or ask me anything.',
    },
  ]);
  const chatEndRef = useRef(null);

  // Active theme lookup
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === themeId) || THEMES[0],
    [themeId]
  );

  // Filtered themes for Step 2
  const displayedThemes = useMemo(() => {
    if (gender === 'all') return THEMES;
    return THEMES.filter((t) => t.gender === gender);
  }, [gender]);

  // Selected subject objects with their individual exam board AND individual level
  const mySubjects = useMemo(() => {
    return ALL_SUBJECTS.filter((s) => selectedSubjectIds.includes(s.id)).map(
      (s) => ({
        ...s,
        board: subjectBoards[s.id] || s.defaultBoard,
        level: subjectLevels[s.id] || defaultLevel,
      })
    );
  }, [selectedSubjectIds, subjectBoards, subjectLevels, defaultLevel]);

  // Ensure masterySubjectId stays valid when subjects change
  useEffect(() => {
    if (
      mySubjects.length > 0 &&
      !mySubjects.some((s) => s.id === masterySubjectId)
    ) {
      setMasterySubjectId(mySubjects[0].id);
    }
  }, [mySubjects, masterySubjectId]);

  // Active subject object
  const currentSubject = useMemo(() => {
    return (
      mySubjects.find((s) => s.id === activeNav) ||
      mySubjects[0] || {
        ...ALL_SUBJECTS[0],
        board: 'cambridge',
        level: defaultLevel,
      }
    );
  }, [mySubjects, activeNav, defaultLevel]);

  // Workspace data for active subject (uses that specific subject's board & level!)
  const workspace = useMemo(
    () =>
      buildSubjectWorkspace(
        currentSubject,
        yearGroup,
        currentSubject.board,
        currentSubject.level
      ),
    [currentSubject, yearGroup]
  );

  // Answer Mastery subject & data
  const masterySubject = useMemo(() => {
    return (
      mySubjects.find((s) => s.id === masterySubjectId) ||
      mySubjects[0] || {
        ...ALL_SUBJECTS[0],
        board: 'cambridge',
        level: defaultLevel,
      }
    );
  }, [mySubjects, masterySubjectId, defaultLevel]);

  const masteryBlueprint = useMemo(
    () =>
      buildAnswerMasteryData(
        masterySubject,
        masterySubject.board,
        yearGroup,
        masterySubject.level
      ),
    [masterySubject, yearGroup]
  );

  const selectedTierObj = useMemo(
    () =>
      masteryBlueprint.tiers.find((t) => t.id === activeTierId) ||
      masteryBlueprint.tiers[0],
    [masteryBlueprint, activeTierId]
  );

  // Crash Study Guide active subject & generated guide
  const crashSubjectObj = useMemo(
    () => ALL_SUBJECTS.find((s) => s.id === crashSubjectId) || ALL_SUBJECTS[0],
    [crashSubjectId]
  );

  const activeCrashGuide = useMemo(
    () =>
      buildCrashStudyGuide(
        crashSubjectObj,
        crashBoardOverride,
        crashLevelOverride,
        crashTimeframe
      ),
    [crashSubjectObj, crashBoardOverride, crashLevelOverride, crashTimeframe]
  );

  // Filtered subjects in Step 4 search
  const filteredOnboardingSubjects = useMemo(() => {
    const q = subjectSearchQuery.trim().toLowerCase();
    if (!q) return ALL_SUBJECTS;
    return ALL_SUBJECTS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.cambridgeCode.toLowerCase().includes(q) ||
        s.edexcelCode.toLowerCase().includes(q)
    );
  }, [subjectSearchQuery]);

  // Total completed chapters streak count
  const totalStreakChapters = useMemo(
    () => Object.values(completedChapters).filter(Boolean).length,
    [completedChapters]
  );

  // Helper to unlock a badge in top corner
  const unlockBadge = (badgeId) => {
    setUnlockedBadges((prev) =>
      prev.includes(badgeId) ? prev : [...prev, badgeId]
    );
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, aiOpen]);

  // Interactive Video Lesson Playback Timer
  useEffect(() => {
    if (!previewModal || previewModal.type !== 'video' || !videoPlaying) return;
    const interval = setInterval(() => {
      setVideoProgress((prev) => {
        if (prev >= 100) {
          setVideoPlaying(false);
          return 100;
        }
        const next = prev + 1;
        if (next < 25) setActiveSlideIndex(0);
        else if (next < 50) setActiveSlideIndex(1);
        else if (next < 75) setActiveSlideIndex(2);
        else setActiveSlideIndex(3);
        return next;
      });
    }, 350);
    return () => clearInterval(interval);
  }, [previewModal, videoPlaying]);

  // Helper to open full interactive Video Player
  const openVideoPlayer = (vid, subjectName, boardLabel, levelLabel) => {
    setVideoProgress(0);
    setActiveSlideIndex(0);
    setVideoPlaying(true);
    setPreviewModal({
      type: 'video',
      title: vid.title,
      badge: `${boardLabel} • ${levelLabel} • ${vid.duration}`,
      instructor: vid.instructor,
      summary: vid.summary,
      slides: [
        {
          time: '00:00',
          heading: `1. Core Syllabus Definitions (${subjectName})`,
          bullets: [
            `Exact ${boardLabel} ${levelLabel} terminology required for 1–2 mark recall questions.`,
            'Key formulas, units, and fundamental principles broken down step-by-step.',
            'Examiner warning: Avoid vague everyday words—use specification trigger phrases.',
          ],
        },
        {
          time: '04:30',
          heading: '2. Worked Data & Mechanism Walkthrough',
          bullets: [
            'How to extract numbers, trends, and context clues directly from the question stem.',
            'Building full 3–4 mark causal chains: Point -> Because -> Therefore.',
            'Step-by-step worked calculation showing Method (M1) and Accuracy (A1) checkpoints.',
          ],
        },
        {
          time: '09:15',
          heading: '3. Real 2018–2026 Past Paper Breakdown',
          bullets: [
            'Live walkthrough of a high-difficulty extended question from recent exam sessions.',
            'Comparing a Grade C/5 student answer against a Grade A*/9 full-marks script.',
            'Where students lose the easiest marks and how to lock them in.',
          ],
        },
        {
          time: '14:00',
          heading: '4. 8–12+ Mark Evaluation & Rapid Recall Summary',
          bullets: [
            'Two-sided balance: Argument For vs "However..." Counter-Argument.',
            'Writing a decisive, justified judgement ("Overall, X is more significant because...").',
            '60-second active recall checklist before closing the lesson.',
          ],
        },
      ],
    });
  };

  // Helper to open full multi-question Past Paper & Mark Scheme Viewer
  const openPastPaperViewer = (paper, initialTab = 'paper') => {
    unlockBadge('paper-hunter');
    setPreviewModal({
      type: 'paper',
      initialTab,
      paperId: paper.id,
      title: paper.paperName,
      year: paper.year,
      session: paper.session,
      duration: paper.duration,
      marks: paper.marks,
      questions: [
        {
          qNum: 'Question 1 (a)',
          marks: 2,
          prompt: `[${paper.year} ${paper.session}] Define the primary concept tested in ${paper.paperName} and state ONE key condition required for it to occur. [2 marks]`,
          markScheme: [
            '1 mark: Accurate textbook/syllabus definition using exact subject terminology.',
            '1 mark: Valid condition, unit, or contextual qualifier stated clearly.',
          ],
        },
        {
          qNum: 'Question 2 (b)',
          marks: 4,
          prompt: `[${paper.year} ${paper.session}] Using the case data provided, explain TWO ways a change in external factors impacts overall system performance. [4 marks]`,
          markScheme: [
            '1 mark for first valid impact identified + 1 mark for developed causal chain ("because/therefore").',
            '1 mark for second valid impact identified + 1 mark for linked outcome in context.',
          ],
        },
        {
          qNum: 'Question 3 (c)',
          marks: 6,
          prompt: paper.sampleQuestion,
          markScheme: paper.markSchemeExcerpt.split('\n'),
        },
        {
          qNum: 'Question 4 (Extended)',
          marks: 8,
          prompt: `[${paper.year} ${paper.session}] Evaluate whether short-term interventions or long-term structural strategies are more effective in resolving the issue shown. Justify your conclusion. [8 marks]`,
          markScheme: [
            'AO1/AO2 (3 marks): Accurate subject knowledge applied directly to both options.',
            'AO3 Analysis (3 marks): Balanced two-sided chains of reasoning weighing benefits vs limitations.',
            'AO3 Evaluation (2 marks): Clear, justified final judgement explaining what the outcome depends on.',
          ],
        },
      ],
    });
  };

  // Select gender and auto-pick first theme in that category
  const handleSelectGender = (chosenGender) => {
    setGender(chosenGender);
    const firstMatch = THEMES.find((t) => t.gender === chosenGender);
    if (firstMatch) setThemeId(firstMatch.id);
  };

  // Toggle subject during onboarding
  const toggleSubjectChoice = (subj) => {
    setSelectedSubjectIds((prev) => {
      if (prev.includes(subj.id)) {
        return prev.length > 1 ? prev.filter((item) => item !== subj.id) : prev;
      }
      setSubjectBoards((boards) => ({
        ...boards,
        [subj.id]: boards[subj.id] || subj.defaultBoard,
      }));
      setSubjectLevels((levels) => ({
        ...levels,
        [subj.id]: levels[subj.id] || defaultLevel,
      }));
      return [...prev, subj.id];
    });
  };

  // Toggle individual subject's board between Cambridge & Edexcel
  const setIndividualSubjectBoard = (subjectId, board) => {
    setSubjectBoards((prev) => ({
      ...prev,
      [subjectId]: board,
    }));
  };

  // Toggle individual subject's qualification level (O Level/IGCSE, AS Level, A Level)
  const setIndividualSubjectLevel = (subjectId, level) => {
    setSubjectLevels((prev) => ({
      ...prev,
      [subjectId]: level,
    }));
  };

  // Apply chosen default qualification level to all currently selected subjects
  const applyDefaultLevelToAllSelected = (newLevel) => {
    setDefaultLevel(newLevel);
    setSubjectLevels((prev) => {
      const updated = { ...prev };
      selectedSubjectIds.forEach((id) => {
        updated[id] = newLevel;
      });
      return updated;
    });
  };

  // Finish onboarding and jump straight into first chosen subject
  const completeOnboarding = () => {
    if (selectedSubjectIds.length > 0) {
      const firstId = selectedSubjectIds[0];
      const firstSubj =
        ALL_SUBJECTS.find((s) => s.id === firstId) || ALL_SUBJECTS[0];
      setActiveNav(firstId);
      setMasterySubjectId(firstId);
      setCrashSubjectId(firstId);
      setCrashBoardOverride(subjectBoards[firstId] || firstSubj.defaultBoard);
      setCrashLevelOverride(subjectLevels[firstId] || defaultLevel);
    }
    setOnboardingComplete(true);
  };

  // Toggle chapter completion & award streak badge
  const toggleChapterComplete = (subjectId, idx) => {
    const key = `${subjectId}-${idx}`;
    setCompletedChapters((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (Object.values(next).filter(Boolean).length >= 1) {
        unlockBadge('theme-streak');
      }
      return next;
    });
  };

  // Build active practice prompt for Answer Mastery (either Past Paper OR Uploaded Content)
  const activePracticeQuestion = useMemo(() => {
    if (
      questionSource === 'uploaded-content' &&
      uploadedRawText.trim().length > 10
    ) {
      const snippet = uploadedRawText.trim().slice(0, 140);
      return {
        sourceLabel: `Your Uploaded Class Material (${
          uploadedFileName || 'Class Notes'
        })`,
        maxMarks: selectedTierObj.pastPaperPractice.maxMarks,
        question: `Based on your uploaded material ("${snippet}..."), construct a ${selectedTierObj.marksLabel} exam response applying the ${selectedTierObj.tierTitle} structure.`,
        keywords: [
          'because',
          'therefore',
          'however',
          'factor',
          'impact',
          'evidence',
          'conclusion',
          'increase',
          'decrease',
          'analysis',
        ],
        markScheme: selectedTierObj.pastPaperPractice.markScheme,
      };
    }
    return selectedTierObj.pastPaperPractice;
  }, [questionSource, uploadedRawText, uploadedFileName, selectedTierObj]);

  // Grade student's practice answer in Answer Mastery
  const handleGradePracticeAnswer = () => {
    const ans = studentPracticeAnswer.trim();
    if (!ans) return;

    const lower = ans.toLowerCase();
    const matchedKeywords = activePracticeQuestion.keywords.filter((kw) =>
      lower.includes(kw)
    );
    const wordCount = ans.split(/\s+/).filter(Boolean).length;

    const lengthRatio = Math.min(
      1,
      wordCount / (activePracticeQuestion.maxMarks * 7)
    );
    const keywordRatio = Math.min(
      1,
      matchedKeywords.length /
        Math.max(2, Math.ceil(activePracticeQuestion.maxMarks / 2))
    );
    const combinedScore = Math.round(
      activePracticeQuestion.maxMarks * (lengthRatio * 0.5 + keywordRatio * 0.5)
    );
    const awarded = Math.max(
      1,
      Math.min(activePracticeQuestion.maxMarks, combinedScore)
    );

    if (awarded / activePracticeQuestion.maxMarks >= 0.7) {
      unlockBadge('marker-pro');
    }

    setGradingResult({
      awarded,
      maxMarks: activePracticeQuestion.maxMarks,
      matchedKeywords,
      feedback:
        awarded === activePracticeQuestion.maxMarks
          ? 'Full Marks! Clear exam structure, precise command terminology, and strong logical chains.'
          : awarded >= Math.ceil(activePracticeQuestion.maxMarks * 0.6)
          ? 'Solid mid-to-high band response. To unlock the remaining marks, add a developed "However..." counter-point or explicit "Because -> Therefore" link.'
          : 'Good start—expand your explanation with causal connectives ("because", "therefore", "which leads to") and reference the scenario directly.',
    });
  };

  // Handle PowerPoint / Class Paper file upload in "Provide Content of Your Own"
  const handleClassFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const content =
        typeof ev.target?.result === 'string' ? ev.target.result : '';
      const cleanPreview = content.replace(/[^\x20-\x7E\n]/g, ' ').trim();
      if (cleanPreview.length > 35) {
        setUploadedRawText(cleanPreview.slice(0, 2200));
      } else {
        setUploadedRawText(
          `Uploaded class deck/paper: "${file.name}". Key syllabus concepts, worked examples, and structured class questions extracted for custom video matching and PDF study guide generation.`
        );
      }
    };
    reader.readAsText(file);
  };

  // Generate matched videos + custom PDF study guide from student's uploaded content
  const handleGenerateFromOwnContent = () => {
    const topicSource =
      uploadedRawText.trim() ||
      uploadedFileName ||
      'Class PowerPoint & Worksheet Notes';
    const targetSubj =
      mySubjects.find((s) => s.id === customContentSubjectId) || currentSubject;
    const boardLabel =
      targetSubj.board === 'cambridge' ? 'Cambridge' : 'Edexcel';
    const levelLabel =
      QUALIFICATION_LEVELS.find((l) => l.id === targetSubj.level)?.short ||
      'O Level / IGCSE';

    setIsGeneratingPack(true);
    setTimeout(() => {
      const keywords = topicSource
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 4)
        .slice(0, 6);

      const focusLabel =
        keywords.length > 0
          ? keywords.slice(0, 3).join(', ')
          : `${targetSubj.name} Core Concepts`;

      setGeneratedStudioPack({
        title: `${boardLabel} ${levelLabel} ${targetSubj.name} — Custom Study Pack`,
        sourceName: uploadedFileName || 'Pasted Class Notes',
        matchedVideos: [
          {
            title: `Deep-Dive Concept Explainer: ${focusLabel}`,
            duration: '15:10',
            matchScore: '99% Topic Match',
          },
          {
            title: `Worked Exam Questions on ${focusLabel} (${boardLabel} ${levelLabel})`,
            duration: '19:40',
            matchScore: '96% Syllabus Match',
          },
          {
            title: `Common Examiner Mistakes & Mark Scheme Walkthrough`,
            duration: '11:25',
            matchScore: '94% Exam Match',
          },
        ],
        pdfSummary: {
          heading: `Custom Revision PDF: ${targetSubj.name} (${boardLabel} ${levelLabel} • Year ${yearGroup})`,
          keyDefinitions: [
            {
              term: keywords[0] ? keywords[0].toUpperCase() : 'CORE PRINCIPLE',
              def: `Essential ${boardLabel} definition derived from your class slides (${
                uploadedFileName || 'class notes'
              }), structured for 2–3 mark recall questions.`,
            },
            {
              term: keywords[1]
                ? keywords[1].toUpperCase()
                : 'APPLIED MECHANISM',
              def: `Step-by-step process showing cause, effect, and quantitative relationships required in Paper 2.`,
            },
            {
              term: keywords[2]
                ? keywords[2].toUpperCase()
                : 'EVALUATION CRITERION',
              def: `Key limitation and counter-argument used to earn top-band AO3 evaluation marks.`,
            },
          ],
          examTips: [
            `Always quote exact terminology from your uploaded ${targetSubj.name} notes rather than everyday synonyms.`,
            `Structure 6-mark answers using three "Point -> Mechanism -> Outcome" chains.`,
            `Show every intermediate calculation step to guarantee Method (M1) marks.`,
          ],
          practiceQuestions: [
            {
              q: `1. Define the primary concept covered in "${
                uploadedFileName || 'your class notes'
              }" and state one real-world application. [3 marks]`,
              ms: '1 mark for accurate definition + 2 marks for developed application.',
            },
            {
              q: `2. Explain how changing a key variable in this topic impacts the final system outcome. [4 marks]`,
              ms: '2 marks for identifying direction of change + 2 marks for causal mechanism.',
            },
            {
              q: `3. Evaluate the reliability and limitations of the model presented in your class slides. [6 marks]`,
              ms: '3 marks for strengths in context + 3 marks for justified limitations and conclusion.',
            },
          ],
        },
      });
      unlockBadge('content-creator');
      setIsGeneratingPack(false);
    }, 550);
  };

  // Download generated PDF (opens clean print-to-PDF window + fallback text download)
  const downloadGeneratedPdf = (pdfData) => {
    if (!pdfData) return;
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${pdfData.title}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 36px; color: #111827; line-height: 1.55; }
          h1 { border-bottom: 3px solid #111827; padding-bottom: 10px; font-size: 22px; }
          h2 { margin-top: 24px; font-size: 16px; text-transform: uppercase; letter-spacing: 0.05em; color: #374151; }
          .card { background: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 12px 16px; margin-bottom: 10px; }
          .ms { color: #065F46; font-size: 13px; margin-top: 6px; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>${pdfData.title}</h1>
        <p><strong>Generated by APEX REVISION</strong> • Tailored for Year ${yearGroup}</p>
        <h2>1. High-Yield Key Terms & Core Schedule</h2>
        ${pdfData.keyDefinitions
          .map(
            (d) =>
              `<div class="card"><strong>${d.term}:</strong> ${d.def}</div>`
          )
          .join('')}
        <h2>2. Examiner Mark-Scheme & Trap Checklist</h2>
        <ul>${pdfData.examTips.map((t) => `<li>${t}</li>`).join('')}</ul>
        <h2>3. Custom Exam Practice Questions & Mark Scheme</h2>
        ${pdfData.practiceQuestions
          .map(
            (pq) =>
              `<div class="card"><div><strong>${pq.q}</strong></div><div class="ms">Mark Scheme: ${pq.ms}</div></div>`
          )
          .join('')}
        <script>window.onload = function() { window.print(); };</script>
      </body>
      </html>
    `;
    const printWin = window.open('', '_blank', 'width=850,height=900');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(htmlContent);
      printWin.document.close();
    }
  };

  // Floating AI Tutor Send Message — Knows EVERY Subject & Level (even unselected!)
  const handleSendAiMessage = async (customPrompt) => {
    const query = (customPrompt ?? aiInput).trim();
    if (!query || aiLoading) return;

    const updatedHistory = [...aiMessages, { role: 'user', text: query }];
    setAiMessages(updatedHistory);
    setAiInput('');
    setAiLoading(true);

    const queryLower = query.toLowerCase();
    const detectedFromText = ALL_SUBJECTS.find(
      (s) =>
        queryLower.includes(s.name.toLowerCase()) ||
        (s.id === 'travel-tourism' &&
          (queryLower.includes('tourism') || queryLower.includes('travel'))) ||
        (s.id === 'comp-sci' && queryLower.includes('computer')) ||
        (s.id === 'env-mgmt' && queryLower.includes('environment'))
    );

    const targetSubjectObj =
      aiSubjectScope !== 'auto'
        ? ALL_SUBJECTS.find((s) => s.id === aiSubjectScope) || currentSubject
        : detectedFromText || currentSubject;

    const resolvedBoard =
      subjectBoards[targetSubjectObj.id] || targetSubjectObj.defaultBoard;
    const boardLabel =
      resolvedBoard === 'cambridge' ? 'Cambridge' : 'Pearson Edexcel';

    const resolvedLevelId =
      aiLevelScope !== 'auto'
        ? aiLevelScope
        : subjectLevels[targetSubjectObj.id] || defaultLevel;
    const levelLabel =
      QUALIFICATION_LEVELS.find((l) => l.id === resolvedLevelId)?.short ||
      'O Level / IGCSE';

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
      const systemPrompt = `You are an elite, encyclopedic UK & International Exam Tutor and Senior Examiner with complete mastery of EVERY Cambridge and Edexcel subject across O Level / IGCSE, AS Level, and A Level (including Travel & Tourism 0471/9395, Mathematics, Further Maths, Biology, Chemistry, Physics, English, Business, Economics, Accounting, ICT, Computer Science, Geography, History, Psychology, Sociology, Global Perspectives, Islamiyat, Art, PE, and Languages).
Current focus: ${boardLabel} ${levelLabel} ${targetSubjectObj.name} (Student is in Year ${yearGroup}).
Even if the student asks about a completely different subject or level, answer with 100% syllabus accuracy, exact mark-scheme definitions, worked step-by-step calculations or causal chains, and clear exam technique tips.`;

      const conversationContents = updatedHistory.slice(-6).map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: conversationContents,
          systemInstruction: { parts: [{ text: systemPrompt }] },
        }),
      });

      if (!response.ok) throw new Error('API fallback');
      const data = await response.json();
      const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!replyText) throw new Error('Empty reply');

      setAiMessages((prev) => [
        ...prev,
        { role: 'assistant', text: replyText },
      ]);
    } catch {
      const subjectTips = {
        'travel-tourism':
          '• **Key Concept:** Always link answers to tourists, travel providers (airlines/tour operators), and host destination impacts.\n• **Multiplier Effect:** Tourist spending circulates through local wages and suppliers, though **leakage** (foreign-owned hotels/imports) reduces local retention.\n• **Evaluation Tip:** Weigh economic benefits (GDP, employment) against socio-cultural & environmental costs (overtourism, seasonal jobs).',
        maths:
          '• **Method Marks (M1):** Always write the formula and substituted numbers before using a calculator.\n• **Accuracy (A1):** Keep full precision during intermediate steps and round only the final answer to 3 s.f.',
        biology:
          '• **Examiner Precision:** Use exact terms like *complementary active site*, *enzyme-substrate complex*, *water potential gradient*, and *denaturation* (never say enzymes "die").',
        business:
          '• **AO2 Context:** Quote facts from the case study in every paragraph.\n• **AO3 Evaluation:** Build `Point -> Because -> Therefore` chains and finish with a justified "Depends on..." conclusion.',
      };
      const extraInsight =
        subjectTips[targetSubjectObj.id] ||
        `• **1–2 Marks:** Give exact ${boardLabel} ${levelLabel} definitions with zero fluff.\n• **3–6 Marks:** Build two clear \`Point -> Because -> Therefore\` chains.\n• **8–12+ Marks:** Weigh both sides using "However..." and finish with a justified judgement.`;

      const fallbackReply = `**${boardLabel} ${levelLabel} • ${targetSubjectObj.name} Tutor:**\n\nRegarding *"${query}"*:\n${extraInsight}\n\nWant me to quiz you on a past-paper question or grade your written answer?`;
      setAiMessages((prev) => [
        ...prev,
        { role: 'assistant', text: fallbackReply },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  // ==========================================================================
  // ONBOARDING EXPERIENCE (PUBLIC WEBSITE WELCOME & 4-STEP SETUP)
  // ==========================================================================
  if (!onboardingComplete) {
    return (
      <div
        className="min-h-screen w-full relative overflow-x-hidden flex flex-col justify-between transition-colors duration-300"
        style={{
          backgroundColor: activeTheme.bgMain,
          color: activeTheme.textPrimary,
        }}
      >
        <ThemePatternOverlay
          patternType={activeTheme.patternType}
          accent={activeTheme.accent}
        />

        {/* Public Top Navbar */}
        <header
          className="relative z-10 w-full border-b px-4 sm:px-8 py-4 flex items-center justify-between"
          style={{
            backgroundColor: activeTheme.sidebarBg,
            borderColor: activeTheme.cardBorder,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight block leading-none">
                APEX REVISION
              </span>
              <span className="text-xs opacity-75">
                Public O Level / IGCSE, AS & A-Level Exam Hub
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span
              className="px-3 py-1 rounded-full border"
              style={{
                borderColor: activeTheme.accent,
                color: activeTheme.accent,
              }}
            >
              Step {onboardingStep} of 4
            </span>
          </div>
        </header>

        {/* Centered Onboarding Card */}
        <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-8">
          <div
            className="w-full max-w-4xl rounded-3xl border shadow-2xl p-6 sm:p-10 space-y-8"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.cardBorder,
            }}
          >
            {/* Progress Bar */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className="h-2 rounded-full transition-all"
                  style={{
                    background:
                      step <= onboardingStep
                        ? activeTheme.gradient
                        : activeTheme.cardBorder,
                  }}
                />
              ))}
            </div>

            {/* STEP 1: GIRL OR BOY */}
            {onboardingStep === 1 && (
              <div className="space-y-6 text-center">
                <div className="space-y-2">
                  <span
                    className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider"
                    style={{
                      backgroundColor: activeTheme.accentSoft,
                      color: activeTheme.accent,
                    }}
                  >
                    Welcome Student • Free Public Access
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                    Personalize Your Study Space
                  </h1>
                  <p
                    className="text-sm sm:text-base max-w-xl mx-auto"
                    style={{ color: activeTheme.textSecondary }}
                  >
                    First, choose your style profile to unlock 5 curated
                    aesthetic themes and matching chapter streak badges.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto pt-2">
                  <button
                    onClick={() => handleSelectGender('girl')}
                    className="p-6 rounded-3xl border-2 text-left transition-all hover:scale-[1.02]"
                    style={{
                      backgroundColor:
                        gender === 'girl'
                          ? activeTheme.accentSoft
                          : activeTheme.sidebarBg,
                      borderColor:
                        gender === 'girl'
                          ? activeTheme.accent
                          : activeTheme.cardBorder,
                    }}
                  >
                    <div className="text-3xl mb-3">👑</div>
                    <div className="text-xl font-extrabold">Girl</div>
                    <p
                      className="text-xs sm:text-sm mt-1"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Gilded Savanna, Velvet Ribbon, Prism Lagoon, Crimson Silk
                      & Twilight Monarch
                    </p>
                  </button>

                  <button
                    onClick={() => handleSelectGender('boy')}
                    className="p-6 rounded-3xl border-2 text-left transition-all hover:scale-[1.02]"
                    style={{
                      backgroundColor:
                        gender === 'boy'
                          ? activeTheme.accentSoft
                          : activeTheme.sidebarBg,
                      borderColor:
                        gender === 'boy'
                          ? activeTheme.accent
                          : activeTheme.cardBorder,
                    }}
                  >
                    <div className="text-3xl mb-3">🏎️</div>
                    <div className="text-xl font-extrabold">Boy</div>
                    <p
                      className="text-xs sm:text-sm mt-1"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Pacific Swell, Apex Asphalt, Midnight Horology, Verdant
                      Manor & Obsidian Monolith
                    </p>
                  </button>
                </div>

                <div className="pt-4 flex justify-center">
                  <button
                    onClick={() => setOnboardingStep(2)}
                    className="flex items-center gap-2 px-8 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:scale-105"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    <span>Choose Your Aesthetic Theme</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: PICK FROM 5 CURATED THEMES (NICHE UNIQUE NAMES) */}
            {onboardingStep === 2 && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      Pick Your Study Aesthetic
                    </h1>
                    <p
                      className="text-sm"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Each theme unlocks its own unique streak badge every time
                      you finish a chapter.
                    </p>
                  </div>

                  <div className="flex gap-1.5 text-xs font-bold">
                    {[
                      { id: 'girl', label: 'Girls (5)' },
                      { id: 'boy', label: 'Boys (5)' },
                      { id: 'all', label: 'All (10)' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setGender(tab.id)}
                        className="px-3 py-1.5 rounded-xl border transition-all"
                        style={{
                          backgroundColor:
                            gender === tab.id
                              ? activeTheme.accentSoft
                              : 'transparent',
                          borderColor:
                            gender === tab.id
                              ? activeTheme.accent
                              : activeTheme.cardBorder,
                          color:
                            gender === tab.id
                              ? activeTheme.accent
                              : activeTheme.textSecondary,
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayedThemes.map((t) => {
                    const isSelected = t.id === themeId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setThemeId(t.id)}
                        className="p-4 rounded-2xl border-2 text-left transition-all hover:scale-[1.02] flex flex-col justify-between gap-3"
                        style={{
                          backgroundColor: t.cardBg,
                          borderColor: isSelected ? t.accent : t.cardBorder,
                          color: t.textPrimary,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="w-8 h-8 rounded-xl flex items-center justify-center shadow"
                            style={{
                              background: t.gradient,
                              color: t.accentText,
                            }}
                          >
                            <Award className="w-4 h-4" />
                          </span>
                          {isSelected && (
                            <span
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
                              style={{
                                background: t.gradient,
                                color: t.accentText,
                              }}
                            >
                              Active
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="font-extrabold text-base">
                            {t.name}
                          </div>
                          <div className="text-xs opacity-80 mt-0.5">
                            {t.subtitle}
                          </div>
                        </div>
                        <div
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 w-fit"
                          style={{
                            backgroundColor: t.accentSoft,
                            color: t.accent,
                          }}
                        >
                          <Flame className="w-3 h-3" /> {t.badgeName}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  className="flex items-center justify-between pt-4 border-t"
                  style={{ borderColor: activeTheme.cardBorder }}
                >
                  <button
                    onClick={() => setOnboardingStep(1)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold"
                    style={{ borderColor: activeTheme.cardBorder }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={() => setOnboardingStep(3)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-extrabold shadow-lg"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    Next: Year & Level <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: YEAR GROUP (10-13) + QUALIFICATION LEVEL (O LEVEL / IGCSE, AS LEVEL, A LEVEL) */}
            {onboardingStep === 3 && (
              <div className="space-y-6">
                <div className="text-center max-w-2xl mx-auto">
                  <h1 className="text-2xl sm:text-3xl font-extrabold">
                    Select Your Year Group & Qualification Level
                  </h1>
                  <p
                    className="text-sm mt-1"
                    style={{ color: activeTheme.textSecondary }}
                  >
                    Pick your Year (10–13) and your main Qualification Level
                    below. On the next screen, you can also customize O Level,
                    AS Level, or A Level individually per subject!
                  </p>
                </div>

                {/* Part A: Year 10, 11, 12, 13 */}
                <div className="space-y-2 max-w-3xl mx-auto">
                  <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                    1. Current School Year
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                    {[
                      { yr: '10', desc: 'First Exam Year' },
                      { yr: '11', desc: 'Upper Exam Year' },
                      { yr: '12', desc: 'Sixth Form Year 1' },
                      { yr: '13', desc: 'Sixth Form Year 2' },
                    ].map((item) => {
                      const active = yearGroup === item.yr;
                      return (
                        <button
                          key={item.yr}
                          onClick={() => {
                            setYearGroup(item.yr);
                            if (
                              (item.yr === '10' || item.yr === '11') &&
                              defaultLevel !== 'olevel'
                            ) {
                              applyDefaultLevelToAllSelected('olevel');
                            } else if (
                              item.yr === '12' &&
                              defaultLevel === 'olevel'
                            ) {
                              applyDefaultLevelToAllSelected('as');
                            } else if (
                              item.yr === '13' &&
                              defaultLevel === 'olevel'
                            ) {
                              applyDefaultLevelToAllSelected('alevel');
                            }
                          }}
                          className="p-4 rounded-2xl border-2 text-center transition-all hover:scale-[1.02]"
                          style={{
                            backgroundColor: active
                              ? activeTheme.accentSoft
                              : activeTheme.sidebarBg,
                            borderColor: active
                              ? activeTheme.accent
                              : activeTheme.cardBorder,
                          }}
                        >
                          <div
                            className="text-2xl sm:text-3xl font-black"
                            style={{
                              color: active
                                ? activeTheme.accent
                                : activeTheme.textPrimary,
                            }}
                          >
                            Year {item.yr}
                          </div>
                          <div
                            className="text-[11px] mt-1"
                            style={{ color: activeTheme.textSecondary }}
                          >
                            {item.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Part B: Qualification Level (O Level / IGCSE, AS Level, A Level) */}
                <div className="space-y-2 max-w-3xl mx-auto pt-1">
                  <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                    2. Primary Qualification Level (Editable Per Subject Next)
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3.5">
                    {[
                      {
                        id: 'olevel',
                        title: 'O Level / IGCSE',
                        sub: 'Core & Extended Syllabus (Years 10–12)',
                      },
                      {
                        id: 'as',
                        title: 'AS Level',
                        sub: 'First Half of A-Level (Year 12 / 13)',
                      },
                      {
                        id: 'alevel',
                        title: 'A Level (Full A2)',
                        sub: 'Complete Advanced Level (Year 13)',
                      },
                    ].map((lvl) => {
                      const active = defaultLevel === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          onClick={() => applyDefaultLevelToAllSelected(lvl.id)}
                          className="p-4 rounded-2xl border-2 text-left transition-all hover:scale-[1.02]"
                          style={{
                            backgroundColor: active
                              ? activeTheme.accentSoft
                              : activeTheme.sidebarBg,
                            borderColor: active
                              ? activeTheme.accent
                              : activeTheme.cardBorder,
                          }}
                        >
                          <div
                            className="text-base sm:text-lg font-extrabold"
                            style={{
                              color: active
                                ? activeTheme.accent
                                : activeTheme.textPrimary,
                            }}
                          >
                            {lvl.title}
                          </div>
                          <div
                            className="text-xs mt-1"
                            style={{ color: activeTheme.textSecondary }}
                          >
                            {lvl.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-4 border-t"
                  style={{ borderColor: activeTheme.cardBorder }}
                >
                  <button
                    onClick={() => setOnboardingStep(2)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold"
                    style={{ borderColor: activeTheme.cardBorder }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={() => setOnboardingStep(4)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-extrabold shadow-lg"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    Next: Choose Mixed Subjects{' '}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: MIXED CAMBRIDGE/EDEXCEL + MIXED O-LEVEL/AS/A-LEVEL SUBJECT SELECTION */}
            {onboardingStep === 4 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      Select Subjects, Boards & Levels
                    </h1>
                    <p
                      className="text-sm"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Taking mixed boards or levels (e.g., an O-Level retake
                      alongside AS Levels)? Toggle{' '}
                      <strong>Cambridge/Edexcel</strong> and{' '}
                      <strong>O-Level/AS/A-Level</strong> on any subject card!
                    </p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold"
                    style={{
                      backgroundColor: activeTheme.accentSoft,
                      color: activeTheme.accent,
                    }}
                  >
                    {selectedSubjectIds.length} Selected
                  </span>
                </div>

                {/* Search Bar for 27 Subjects including Travel & Tourism */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60" />
                  <input
                    type="text"
                    value={subjectSearchQuery}
                    onChange={(e) => setSubjectSearchQuery(e.target.value)}
                    placeholder="Search subjects (e.g., Travel & Tourism, Maths, Biology, Business, ICT, Psychology...)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none"
                    style={{
                      backgroundColor: activeTheme.sidebarBg,
                      borderColor: activeTheme.cardBorder,
                      color: activeTheme.textPrimary,
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[360px] overflow-y-auto pr-1">
                  {filteredOnboardingSubjects.map((subj) => {
                    const checked = selectedSubjectIds.includes(subj.id);
                    const assignedBoard =
                      subjectBoards[subj.id] || subj.defaultBoard;
                    const assignedLevel =
                      subjectLevels[subj.id] || defaultLevel;
                    const code =
                      assignedBoard === 'cambridge'
                        ? subj.cambridgeCode
                        : subj.edexcelCode;

                    return (
                      <div
                        key={subj.id}
                        className="p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2"
                        style={{
                          backgroundColor: checked
                            ? activeTheme.accentSoft
                            : activeTheme.sidebarBg,
                          borderColor: checked
                            ? activeTheme.accent
                            : activeTheme.cardBorder,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleSubjectChoice(subj)}
                          className="w-full flex items-start justify-between gap-2 text-left"
                        >
                          <div className="min-w-0">
                            <div className="font-extrabold text-sm truncate">
                              {subj.name}
                            </div>
                            <div className="text-[11px] font-mono opacity-75 mt-0.5">
                              {subj.category} • {code}
                            </div>
                          </div>
                          <div
                            className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                            style={{
                              background: checked
                                ? activeTheme.gradient
                                : 'transparent',
                              border: checked
                                ? 'none'
                                : `1.5px solid ${activeTheme.cardBorder}`,
                              color: activeTheme.accentText,
                            }}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </div>
                        </button>

                        {/* Row 1: Per-Subject Board Toggle (Cambridge vs Edexcel) */}
                        <div
                          className="grid grid-cols-2 p-0.5 rounded-lg border text-[11px] font-bold"
                          style={{
                            backgroundColor: activeTheme.cardBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              if (!checked) toggleSubjectChoice(subj);
                              setIndividualSubjectBoard(subj.id, 'cambridge');
                            }}
                            className="py-1 rounded-md transition-all"
                            style={{
                              background:
                                assignedBoard === 'cambridge'
                                  ? activeTheme.gradient
                                  : 'transparent',
                              color:
                                assignedBoard === 'cambridge'
                                  ? activeTheme.accentText
                                  : activeTheme.textSecondary,
                            }}
                          >
                            Cambridge
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (!checked) toggleSubjectChoice(subj);
                              setIndividualSubjectBoard(subj.id, 'edexcel');
                            }}
                            className="py-1 rounded-md transition-all"
                            style={{
                              background:
                                assignedBoard === 'edexcel'
                                  ? activeTheme.gradient
                                  : 'transparent',
                              color:
                                assignedBoard === 'edexcel'
                                  ? activeTheme.accentText
                                  : activeTheme.textSecondary,
                            }}
                          >
                            Edexcel
                          </button>
                        </div>

                        {/* Row 2: Per-Subject Qualification Level Toggle (O-Level | AS | A-Level) */}
                        <div
                          className="grid grid-cols-3 p-0.5 rounded-lg border text-[10px] font-extrabold"
                          style={{
                            backgroundColor: activeTheme.cardBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          {QUALIFICATION_LEVELS.map((lvl) => (
                            <button
                              key={lvl.id}
                              type="button"
                              onClick={() => {
                                if (!checked) toggleSubjectChoice(subj);
                                setIndividualSubjectLevel(subj.id, lvl.id);
                              }}
                              className="py-1 rounded-md transition-all"
                              style={{
                                background:
                                  assignedLevel === lvl.id
                                    ? activeTheme.gradient
                                    : 'transparent',
                                color:
                                  assignedLevel === lvl.id
                                    ? activeTheme.accentText
                                    : activeTheme.textSecondary,
                              }}
                            >
                              {lvl.badge}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="flex items-center justify-between pt-4 border-t"
                  style={{ borderColor: activeTheme.cardBorder }}
                >
                  <button
                    onClick={() => setOnboardingStep(3)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold"
                    style={{ borderColor: activeTheme.cardBorder }}
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={completeOnboarding}
                    className="flex items-center gap-2 px-7 py-3 rounded-2xl text-sm sm:text-base font-extrabold shadow-xl transition-transform hover:scale-105"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Launch My Revision Hub</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // ==========================================================================
  // MAIN STUDENT HUB (AFTER ONBOARDING)
  // ==========================================================================
  return (
    <div
      className="min-h-screen w-full relative overflow-x-hidden flex flex-col transition-colors duration-300"
      style={{
        backgroundColor: activeTheme.bgMain,
        color: activeTheme.textPrimary,
      }}
    >
      <ThemePatternOverlay
        patternType={activeTheme.patternType}
        accent={activeTheme.accent}
      />

      {/* =====================================================================
          TOP HEADER BAR (BRAND + CRASH STUDY GUIDES TAB + TOP-CORNER BADGES)
         ===================================================================== */}
      <header
        className="sticky top-0 z-30 w-full border-b px-4 sm:px-6 py-3 flex items-center justify-between gap-3 backdrop-blur-md"
        style={{
          backgroundColor: activeTheme.sidebarBg,
          borderColor: activeTheme.cardBorder,
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-xl border"
            style={{ borderColor: activeTheme.cardBorder }}
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-lg tracking-tight leading-none">
                APEX REVISION
              </div>
              <div className="text-[11px] opacity-75 mt-0.5">
                Year {yearGroup} • O-Level / AS / A-Level Hub
              </div>
            </div>
          </div>

          {/* TOP-BAR TAB: LAST-MINUTE CRASH STUDY GUIDES (WHEN TIME BEFORE EXAM IS SHORT) */}
          <button
            onClick={() => {
              setActiveNav('crash-guides');
              setMobileSidebarOpen(false);
            }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-extrabold transition-all hover:scale-[1.02] shadow-sm ml-2"
            style={{
              background:
                activeNav === 'crash-guides'
                  ? activeTheme.gradient
                  : activeTheme.accentSoft,
              borderColor: activeTheme.accent,
              color:
                activeNav === 'crash-guides'
                  ? activeTheme.accentText
                  : activeTheme.accent,
            }}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Crash Study Guides (Low Time)</span>
          </button>
        </div>

        {/* TOP-CORNER EARNED BADGES BAR & STREAK DISPLAY */}
        <div className="flex items-center gap-2 sm:gap-3 relative">
          <div className="hidden xl:block">
            <ThemeStreakBadge
              theme={activeTheme}
              completedCount={totalStreakChapters}
              compact
            />
          </div>

          {/* Top-Corner Earned Badges Trigger & Mini Trophy Strip */}
          <button
            onClick={() => setShowBadgesPopover(!showBadgesPopover)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-2xl border shadow-sm transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.accent,
            }}
            title="View all badges earned from finishing tasks"
          >
            <Trophy
              className="w-4 h-4 shrink-0"
              style={{ color: activeTheme.accent }}
            />
            <div className="flex items-center -space-x-1">
              {ACHIEVEMENT_CATALOG.map((badge) => {
                const IconComp = badge.icon;
                const earned = unlockedBadges.includes(badge.id);
                return (
                  <span
                    key={badge.id}
                    className="w-6 h-6 rounded-full flex items-center justify-center border text-[10px]"
                    style={{
                      background: earned
                        ? activeTheme.gradient
                        : activeTheme.sidebarBg,
                      borderColor: activeTheme.cardBg,
                      color: earned
                        ? activeTheme.accentText
                        : activeTheme.textSecondary,
                      opacity: earned ? 1 : 0.4,
                    }}
                  >
                    <IconComp className="w-3 h-3" />
                  </span>
                );
              })}
            </div>
            <span
              className="text-xs font-extrabold"
              style={{ color: activeTheme.accent }}
            >
              {unlockedBadges.length}/{ACHIEVEMENT_CATALOG.length} Badges
            </span>
          </button>

          {/* Popover showing Earned Badges details */}
          {showBadgesPopover && (
            <div
              className="absolute right-0 top-12 w-80 sm:w-96 rounded-3xl border shadow-2xl p-4 z-50 space-y-3"
              style={{
                backgroundColor: activeTheme.cardBg,
                borderColor: activeTheme.accent,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="font-extrabold text-sm flex items-center gap-1.5">
                  <Trophy
                    className="w-4 h-4"
                    style={{ color: activeTheme.accent }}
                  />
                  <span>My Earned Task Badges</span>
                </div>
                <button
                  onClick={() => setShowBadgesPopover(false)}
                  className="p-1 rounded-lg opacity-70 hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                {ACHIEVEMENT_CATALOG.map((badge) => {
                  const IconComp = badge.icon;
                  const earned = unlockedBadges.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className="p-2.5 rounded-2xl border flex items-center gap-3"
                      style={{
                        backgroundColor: earned
                          ? activeTheme.accentSoft
                          : activeTheme.sidebarBg,
                        borderColor: earned
                          ? activeTheme.accent
                          : activeTheme.cardBorder,
                        opacity: earned ? 1 : 0.6,
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: earned
                            ? activeTheme.gradient
                            : activeTheme.cardBg,
                          color: earned
                            ? activeTheme.accentText
                            : activeTheme.textSecondary,
                        }}
                      >
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold flex items-center justify-between">
                          <span className="truncate">{badge.title}</span>
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-full font-bold ml-1"
                            style={{
                              background: earned
                                ? activeTheme.gradient
                                : activeTheme.cardBg,
                              color: earned
                                ? activeTheme.accentText
                                : activeTheme.textSecondary,
                            }}
                          >
                            {earned ? 'EARNED' : 'LOCKED'}
                          </span>
                        </div>
                        <div className="text-[11px] opacity-80 mt-0.5">
                          {badge.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            onClick={() => {
              setOnboardingStep(2);
              setOnboardingComplete(false);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all hover:opacity-90"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.cardBorder,
            }}
          >
            <SlidersHorizontal
              className="w-3.5 h-3.5"
              style={{ color: activeTheme.accent }}
            />
            <span className="hidden md:inline">Theme & Subjects</span>
          </button>
        </div>
      </header>

      {/* =====================================================================
          BODY LAYOUT: AUTOMATIC LEFT SUBJECT SIDEBAR + SPECIAL STUDIOS + MAIN AREA
         ===================================================================== */}
      <div className="relative z-10 flex-1 flex">
        {/* LEFT SIDEBAR */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-30 w-72 shrink-0 border-r p-4 flex flex-col justify-between transition-transform duration-200 ${
            mobileSidebarOpen
              ? 'translate-x-0'
              : '-translate-x-full lg:translate-x-0'
          }`}
          style={{
            backgroundColor: activeTheme.sidebarBg,
            borderColor: activeTheme.cardBorder,
          }}
        >
          <div className="space-y-5 overflow-y-auto pt-12 lg:pt-0">
            {/* Mobile Close */}
            <div
              className="flex lg:hidden items-center justify-between pb-2 border-b"
              style={{ borderColor: activeTheme.cardBorder }}
            >
              <span className="font-extrabold text-sm">Navigation</span>
              <button onClick={() => setMobileSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Automatic Subject Tabs (Each showing its own Board + O-Level / AS / A-Level tag) */}
            <div>
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
                  My Year {yearGroup} Subjects ({mySubjects.length})
                </span>
                <button
                  onClick={() => {
                    setOnboardingStep(4);
                    setOnboardingComplete(false);
                  }}
                  className="text-[11px] font-bold underline"
                  style={{ color: activeTheme.accent }}
                >
                  + Edit
                </button>
              </div>

              <div className="space-y-1.5">
                {mySubjects.map((subj) => {
                  const isActive = activeNav === subj.id;
                  const boardShort = subj.board === 'cambridge' ? 'CIE' : 'EDX';
                  const lvlShort =
                    QUALIFICATION_LEVELS.find((l) => l.id === subj.level)
                      ?.badge || 'O-Level';
                  return (
                    <button
                      key={subj.id}
                      onClick={() => {
                        setActiveNav(subj.id);
                        setMobileSidebarOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm transition-all"
                      style={{
                        background: isActive
                          ? activeTheme.gradient
                          : 'transparent',
                        color: isActive
                          ? activeTheme.accentText
                          : activeTheme.textPrimary,
                        fontWeight: isActive ? 800 : 600,
                      }}
                    >
                      <span className="truncate pr-2">{subj.name}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          className="text-[9px] font-extrabold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: isActive
                              ? 'rgba(0,0,0,0.18)'
                              : activeTheme.accentSoft,
                            color: isActive
                              ? activeTheme.accentText
                              : activeTheme.accent,
                          }}
                        >
                          {lvlShort}
                        </span>
                        <span
                          className="text-[9px] font-extrabold px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: isActive
                              ? 'rgba(0,0,0,0.18)'
                              : activeTheme.cardBg,
                            color: isActive
                              ? activeTheme.accentText
                              : activeTheme.textSecondary,
                          }}
                        >
                          {boardShort}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special Exam & Content Studios */}
            <div
              className="pt-3 border-t space-y-2.5"
              style={{ borderColor: activeTheme.cardBorder }}
            >
              <div className="px-2 text-[11px] font-extrabold uppercase tracking-wider opacity-70">
                Exam & Custom Studios
              </div>

              {/* CRASH STUDY GUIDES */}
              <button
                onClick={() => {
                  setActiveNav('crash-guides');
                  setMobileSidebarOpen(false);
                }}
                className="w-full p-3.5 rounded-2xl border-2 text-left transition-all flex items-center gap-3"
                style={{
                  backgroundColor:
                    activeNav === 'crash-guides'
                      ? activeTheme.accentSoft
                      : activeTheme.cardBg,
                  borderColor:
                    activeNav === 'crash-guides'
                      ? activeTheme.accent
                      : activeTheme.cardBorder,
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">
                    Crash Study Guides
                  </div>
                  <div className="text-[11px] opacity-75 mt-0.5">
                    Little Time Before Exam Plan
                  </div>
                </div>
              </button>

              {/* TAB: ANSWER MASTERY (ALL MARKERS LOWEST TO HIGHEST) */}
              <button
                onClick={() => {
                  setActiveNav('answer-mastery');
                  setMobileSidebarOpen(false);
                }}
                className="w-full p-3.5 rounded-2xl border-2 text-left transition-all flex items-center gap-3"
                style={{
                  backgroundColor:
                    activeNav === 'answer-mastery'
                      ? activeTheme.accentSoft
                      : activeTheme.cardBg,
                  borderColor:
                    activeNav === 'answer-mastery'
                      ? activeTheme.accent
                      : activeTheme.cardBorder,
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">
                    Answer Mastery (1–12+ Marks)
                  </div>
                  <div className="text-[11px] opacity-75 mt-0.5">
                    Lowest to Highest Marker Guide
                  </div>
                </div>
              </button>

              {/* TAB: PROVIDE CONTENT OF YOUR OWN */}
              <button
                onClick={() => {
                  setActiveNav('upload-studio');
                  setMobileSidebarOpen(false);
                }}
                className="w-full p-3.5 rounded-2xl border-2 text-left transition-all flex items-center gap-3"
                style={{
                  backgroundColor:
                    activeNav === 'upload-studio'
                      ? activeTheme.accentSoft
                      : activeTheme.cardBg,
                  borderColor:
                    activeNav === 'upload-studio'
                      ? activeTheme.accent
                      : activeTheme.cardBorder,
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: activeTheme.gradient,
                    color: activeTheme.accentText,
                  }}
                >
                  <Upload className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-extrabold leading-tight">
                    Provide Content of Your Own
                  </div>
                  <div className="text-[11px] opacity-75 mt-0.5">
                    Upload PPTs/Papers → Videos & PDF
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Active Aesthetic Card at Bottom of Sidebar */}
          <div
            className="mt-4 p-3.5 rounded-2xl border text-xs space-y-1.5"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.cardBorder,
            }}
          >
            <div className="font-extrabold flex items-center justify-between">
              <span>{activeTheme.name}</span>
              <span style={{ color: activeTheme.accent }}>● Active</span>
            </div>
            <p className="opacity-75 text-[11px]">{activeTheme.subtitle}</p>
          </div>
        </aside>

        {/* ===================================================================
            MAIN WORKSPACE CONTENT
           =================================================================== */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-28 space-y-6">
          {/* =================================================================
              VIEW 0: TOP-BAR TAB — LAST-MINUTE CRASH STUDY GUIDES
             ================================================================= */}
          {activeNav === 'crash-guides' ? (
            <div className="space-y-6">
              {/* Hero & Controls */}
              <div
                className="p-6 rounded-3xl border shadow-lg space-y-5"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold mb-2"
                      style={{
                        backgroundColor: activeTheme.accentSoft,
                        color: activeTheme.accent,
                      }}
                    >
                      <Clock className="w-3.5 h-3.5" /> Emergency Exam Survival
                      Mode
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      How to Study When You Have Very Little Time Left
                    </h1>
                    <p
                      className="text-sm mt-1 max-w-2xl"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Short on time before your exam? Pick how much time you
                      have left, select ANY subject (including Travel & Tourism,
                      Sciences, Maths, Business, ICT, etc.) and your
                      qualification level—we’ll build a high-yield battle plan
                      focused on the 20% of topics that score 80% of marks.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      unlockBadge('crash-strategist');
                      downloadGeneratedPdf({
                        title: activeCrashGuide.title,
                        keyDefinitions: activeCrashGuide.plan.blocks.map(
                          (b) => ({
                            term: `${b.time} — ${b.task}`,
                            def: b.detail,
                          })
                        ),
                        examTips: [
                          ...activeCrashGuide.traps,
                          ...activeCrashGuide.corePillars,
                        ],
                        practiceQuestions: [
                          {
                            q: activeCrashGuide.rapidDrill,
                            ms: 'Use exact specification terminology, causal chains (Point -> Because -> Therefore), and apply directly to the question context.',
                          },
                        ],
                      });
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-md shrink-0"
                    style={{
                      background: activeTheme.gradient,
                      color: activeTheme.accentText,
                    }}
                  >
                    <Printer className="w-4 h-4" />
                    <span>Download Crash Guide PDF</span>
                  </button>
                </div>

                {/* Timeframe Selector Pills */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      id: '24h',
                      title: '24 Hours Left',
                      sub: 'Emergency Triage',
                    },
                    {
                      id: '3d',
                      title: '3 Days Left',
                      sub: 'High-Yield Sprint',
                    },
                    { id: '7d', title: '7 Days Left', sub: 'Past-Paper Blitz' },
                    {
                      id: '14d',
                      title: '2 Weeks Left',
                      sub: 'Top-Grade Polish',
                    },
                  ].map((tf) => {
                    const active = crashTimeframe === tf.id;
                    return (
                      <button
                        key={tf.id}
                        onClick={() => setCrashTimeframe(tf.id)}
                        className="p-3.5 rounded-2xl border-2 text-left transition-all"
                        style={{
                          backgroundColor: active
                            ? activeTheme.accentSoft
                            : activeTheme.sidebarBg,
                          borderColor: active
                            ? activeTheme.accent
                            : activeTheme.cardBorder,
                        }}
                      >
                        <div
                          className="text-base sm:text-lg font-black"
                          style={{
                            color: active
                              ? activeTheme.accent
                              : activeTheme.textPrimary,
                          }}
                        >
                          {tf.title}
                        </div>
                        <div className="text-xs opacity-75">{tf.sub}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Subject, Board & Qualification Level Selector for Crash Guide */}
                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="text-[11px] font-extrabold uppercase opacity-75 block mb-1">
                      Target Subject (All 27 Subjects)
                    </label>
                    <select
                      value={crashSubjectId}
                      onChange={(e) => {
                        const id = e.target.value;
                        const found = ALL_SUBJECTS.find((s) => s.id === id);
                        setCrashSubjectId(id);
                        if (found) {
                          setCrashBoardOverride(
                            subjectBoards[id] || found.defaultBoard
                          );
                          setCrashLevelOverride(
                            subjectLevels[id] || defaultLevel
                          );
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                        color: activeTheme.textPrimary,
                      }}
                    >
                      {ALL_SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.cambridgeCode})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold uppercase opacity-75 block mb-1">
                      Qualification Level
                    </label>
                    <select
                      value={crashLevelOverride}
                      onChange={(e) => setCrashLevelOverride(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                        color: activeTheme.textPrimary,
                      }}
                    >
                      {QUALIFICATION_LEVELS.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.short}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-extrabold uppercase opacity-75 block mb-1">
                      Exam Board
                    </label>
                    <select
                      value={crashBoardOverride}
                      onChange={(e) => setCrashBoardOverride(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                        color: activeTheme.textPrimary,
                      }}
                    >
                      <option value="cambridge">Cambridge</option>
                      <option value="edexcel">Pearson Edexcel</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Generated Crash Plan Layout */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left 7 Cols: Actionable Hour-by-Hour / Day-by-Day Checklist */}
                <div
                  className="lg:col-span-7 p-6 rounded-3xl border space-y-4"
                  style={{
                    backgroundColor: activeTheme.cardBg,
                    borderColor: activeTheme.cardBorder,
                  }}
                >
                  <div>
                    <div
                      className="text-xs font-extrabold uppercase"
                      style={{ color: activeTheme.accent }}
                    >
                      {activeCrashGuide.title}
                    </div>
                    <h2 className="text-xl font-extrabold mt-0.5">
                      {activeCrashGuide.plan.motto}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {activeCrashGuide.plan.blocks.map((block, idx) => {
                      const stepKey = `${crashSubjectId}-${crashTimeframe}-${idx}`;
                      const done = !!checkedCrashSteps[stepKey];
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setCheckedCrashSteps((prev) => ({
                              ...prev,
                              [stepKey]: !done,
                            }));
                            if (!done) unlockBadge('crash-strategist');
                          }}
                          className="p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5"
                          style={{
                            backgroundColor: done
                              ? activeTheme.accentSoft
                              : activeTheme.sidebarBg,
                            borderColor: done
                              ? activeTheme.accent
                              : activeTheme.cardBorder,
                          }}
                        >
                          {done ? (
                            <CheckCircle2
                              className="w-5 h-5 shrink-0 mt-0.5"
                              style={{ color: activeTheme.accent }}
                            />
                          ) : (
                            <Circle className="w-5 h-5 shrink-0 mt-0.5 opacity-45" />
                          )}
                          <div>
                            <span
                              className="inline-block px-2 py-0.5 rounded text-[11px] font-black mb-1"
                              style={{
                                background: activeTheme.gradient,
                                color: activeTheme.accentText,
                              }}
                            >
                              {block.time}
                            </span>
                            <div className="font-extrabold text-sm sm:text-base">
                              {block.task}
                            </div>
                            <p className="text-xs sm:text-sm opacity-85 mt-1 leading-relaxed">
                              {block.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right 5 Cols: 80/20 High-Yield Topics + Examiner Traps + Rapid Drill */}
                <div className="lg:col-span-5 space-y-5">
                  <div
                    className="p-6 rounded-3xl border space-y-3"
                    style={{
                      backgroundColor: activeTheme.cardBg,
                      borderColor: activeTheme.cardBorder,
                    }}
                  >
                    <div className="flex items-center gap-2 font-extrabold text-base">
                      <BookMarked
                        className="w-5 h-5"
                        style={{ color: activeTheme.accent }}
                      />
                      <span>The 4 High-Yield Exam Pillars</span>
                    </div>
                    <div className="space-y-2">
                      {activeCrashGuide.corePillars.map((pillar, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl border text-xs sm:text-sm leading-relaxed"
                          style={{
                            backgroundColor: activeTheme.sidebarBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          <strong style={{ color: activeTheme.accent }}>
                            #{i + 1}:
                          </strong>{' '}
                          {pillar}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="p-6 rounded-3xl border space-y-3"
                    style={{
                      backgroundColor: activeTheme.cardBg,
                      borderColor: activeTheme.accent,
                    }}
                  >
                    <div
                      className="flex items-center gap-2 font-extrabold text-base"
                      style={{ color: activeTheme.accent }}
                    >
                      <AlertTriangle className="w-5 h-5" />
                      <span>Examiner Traps to Avoid</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm">
                      {activeCrashGuide.traps.map((t, i) => (
                        <li key={i} className="leading-relaxed opacity-90">
                          • {t}
                        </li>
                      ))}
                    </ul>

                    <div
                      className="p-3.5 rounded-2xl border mt-3 space-y-2"
                      style={{
                        backgroundColor: activeTheme.accentSoft,
                        borderColor: activeTheme.accent,
                      }}
                    >
                      <div
                        className="text-[11px] font-extrabold uppercase"
                        style={{ color: activeTheme.accent }}
                      >
                        60-Second Active Recall Drill
                      </div>
                      <p className="text-xs sm:text-sm font-bold">
                        {activeCrashGuide.rapidDrill}
                      </p>
                      <button
                        onClick={() => {
                          setAiSubjectScope(crashSubjectId);
                          setAiLevelScope(crashLevelOverride);
                          setAiOpen(true);
                          handleSendAiMessage(
                            `Give me the model answer and mark scheme for this drill: ${activeCrashGuide.rapidDrill}`
                          );
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-extrabold"
                        style={{
                          background: activeTheme.gradient,
                          color: activeTheme.accentText,
                        }}
                      >
                        Ask AI Tutor to Check My Drill
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : activeNav === 'answer-mastery' ? (
            /* =================================================================
             VIEW A: ANSWER MASTERY (LOWEST TO HIGHEST MARKER BLUEPRINT)
             ================================================================= */
            <div className="space-y-6">
              {/* Header & Subject Selector */}
              <div
                className="p-6 rounded-3xl border shadow-lg space-y-4"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold mb-2"
                      style={{
                        backgroundColor: activeTheme.accentSoft,
                        color: activeTheme.accent,
                      }}
                    >
                      <Target className="w-3.5 h-3.5" /> Examiner Mark-Scheme
                      Blueprint
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      How to Answer Every Question: Lowest to Highest Marks
                    </h1>
                    <p
                      className="text-sm mt-1"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Pick one of your subjects below to master the exact
                      mark-scheme formula from 1-mark definitions up to 12-mark
                      evaluation essays, then practice with real Past Paper
                      questions or your own uploaded class content.
                    </p>
                  </div>
                </div>

                {/* Subject Switcher Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {mySubjects.map((s) => {
                    const active = s.id === masterySubject.id;
                    const lvlShort =
                      QUALIFICATION_LEVELS.find((l) => l.id === s.level)
                        ?.badge || 'O-Level';
                    return (
                      <button
                        key={s.id}
                        onClick={() => {
                          setMasterySubjectId(s.id);
                          setGradingResult(null);
                          setStudentPracticeAnswer('');
                        }}
                        className="px-4 py-2 rounded-xl border text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2"
                        style={{
                          background: active
                            ? activeTheme.gradient
                            : activeTheme.sidebarBg,
                          borderColor: active
                            ? activeTheme.accent
                            : activeTheme.cardBorder,
                          color: active
                            ? activeTheme.accentText
                            : activeTheme.textPrimary,
                        }}
                      >
                        <span>{s.name}</span>
                        <span className="text-[10px] opacity-80">
                          ({s.board === 'cambridge' ? 'CIE' : 'EDX'} •{' '}
                          {lvlShort})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lowest-to-Highest Mark Tier Ladder */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {masteryBlueprint.tiers.map((tier, idx) => {
                  const selected = tier.id === selectedTierObj.id;
                  return (
                    <button
                      key={tier.id}
                      onClick={() => {
                        setActiveTierId(tier.id);
                        setGradingResult(null);
                        setStudentPracticeAnswer('');
                      }}
                      className="p-4 rounded-2xl border-2 text-left transition-all"
                      style={{
                        backgroundColor: selected
                          ? activeTheme.accentSoft
                          : activeTheme.cardBg,
                        borderColor: selected
                          ? activeTheme.accent
                          : activeTheme.cardBorder,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="text-xs font-black uppercase px-2 py-0.5 rounded-md"
                          style={{
                            background: selected
                              ? activeTheme.gradient
                              : activeTheme.sidebarBg,
                            color: selected
                              ? activeTheme.accentText
                              : activeTheme.accent,
                          }}
                        >
                          Level {idx + 1} • {tier.marksLabel}
                        </span>
                      </div>
                      <div className="font-extrabold text-sm mt-1.5">
                        {tier.tierTitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Blueprint Guide + Interactive Practice Arena */}
              <div className="grid lg:grid-cols-12 gap-6">
                {/* Left 6 Columns: How to Answer Formula & Model Answer */}
                <div
                  className="lg:col-span-6 p-6 rounded-3xl border space-y-5"
                  style={{
                    backgroundColor: activeTheme.cardBg,
                    borderColor: activeTheme.cardBorder,
                  }}
                >
                  <div>
                    <div
                      className="text-xs font-extrabold uppercase"
                      style={{ color: activeTheme.accent }}
                    >
                      {masteryBlueprint.boardLabel}{' '}
                      {masteryBlueprint.levelObj.short} {masterySubject.name} •{' '}
                      {selectedTierObj.marksLabel}
                    </div>
                    <h2 className="text-xl font-extrabold mt-0.5">
                      {selectedTierObj.tierTitle}
                    </h2>
                  </div>

                  {/* Command Words */}
                  <div>
                    <div className="text-xs font-bold opacity-75 mb-1.5">
                      Common Command Words:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTierObj.commandWords.map((cw) => (
                        <span
                          key={cw}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold border"
                          style={{
                            backgroundColor: activeTheme.sidebarBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          {cw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Step-by-Step Formula */}
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase opacity-75">
                      Step-by-Step Full-Marks Formula:
                    </div>
                    {selectedTierObj.formulaSteps.map((step, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                        }}
                      >
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black shrink-0 mt-0.5"
                          style={{
                            background: activeTheme.gradient,
                            color: activeTheme.accentText,
                          }}
                        >
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  {/* Worked Model Example */}
                  <div
                    className="p-4 rounded-2xl border space-y-2"
                    style={{
                      backgroundColor: activeTheme.accentSoft,
                      borderColor: activeTheme.accent,
                    }}
                  >
                    <div
                      className="text-xs font-extrabold uppercase"
                      style={{ color: activeTheme.accent }}
                    >
                      Worked Full-Marks Example
                    </div>
                    <div className="text-xs sm:text-sm font-bold">
                      Q: {selectedTierObj.modelExample.question}
                    </div>
                    <div
                      className="text-xs whitespace-pre-line opacity-90 pt-1 border-t"
                      style={{ borderColor: activeTheme.cardBorder }}
                    >
                      {selectedTierObj.modelExample.answer}
                    </div>
                  </div>
                </div>

                {/* Right 6 Columns: Practice Question from Past Papers OR Uploaded Content */}
                <div
                  className="lg:col-span-6 p-6 rounded-3xl border space-y-4 flex flex-col justify-between"
                  style={{
                    backgroundColor: activeTheme.cardBg,
                    borderColor: activeTheme.cardBorder,
                  }}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-xs font-extrabold uppercase"
                        style={{ color: activeTheme.accent }}
                      >
                        Practice Question Source:
                      </span>

                      <div
                        className="inline-flex p-1 rounded-xl border text-xs font-bold"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                        }}
                      >
                        <button
                          onClick={() => {
                            setQuestionSource('past-paper');
                            setGradingResult(null);
                          }}
                          className="px-3 py-1 rounded-lg transition-all"
                          style={{
                            background:
                              questionSource === 'past-paper'
                                ? activeTheme.gradient
                                : 'transparent',
                            color:
                              questionSource === 'past-paper'
                                ? activeTheme.accentText
                                : activeTheme.textSecondary,
                          }}
                        >
                          Past Papers
                        </button>
                        <button
                          onClick={() => {
                            setQuestionSource('uploaded-content');
                            setGradingResult(null);
                          }}
                          className="px-3 py-1 rounded-lg transition-all"
                          style={{
                            background:
                              questionSource === 'uploaded-content'
                                ? activeTheme.gradient
                                : 'transparent',
                            color:
                              questionSource === 'uploaded-content'
                                ? activeTheme.accentText
                                : activeTheme.textSecondary,
                          }}
                        >
                          My Uploaded Content
                        </button>
                      </div>
                    </div>

                    {questionSource === 'uploaded-content' &&
                      !uploadedRawText.trim() && (
                        <div
                          className="p-3 rounded-xl border text-xs flex items-center justify-between gap-2"
                          style={{
                            backgroundColor: activeTheme.sidebarBg,
                            borderColor: activeTheme.accent,
                          }}
                        >
                          <span>
                            You haven’t uploaded class notes/PPTs yet—showing a
                            sample prompt, or upload yours now!
                          </span>
                          <button
                            onClick={() => setActiveNav('upload-studio')}
                            className="px-2.5 py-1 rounded-lg font-extrabold shrink-0"
                            style={{
                              background: activeTheme.gradient,
                              color: activeTheme.accentText,
                            }}
                          >
                            Upload
                          </button>
                        </div>
                      )}

                    {/* Question Box */}
                    <div
                      className="p-4 rounded-2xl border space-y-2"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                      }}
                    >
                      <div className="text-[11px] font-mono opacity-75">
                        {activePracticeQuestion.sourceLabel}
                      </div>
                      <div className="font-bold text-sm sm:text-base leading-relaxed">
                        {activePracticeQuestion.question}
                      </div>
                    </div>

                    {/* Student Answer Input */}
                    <div>
                      <label className="text-xs font-bold opacity-80 block mb-1.5">
                        Write Your Exam Answer Below (
                        {activePracticeQuestion.maxMarks} Marks):
                      </label>
                      <textarea
                        rows={5}
                        value={studentPracticeAnswer}
                        onChange={(e) =>
                          setStudentPracticeAnswer(e.target.value)
                        }
                        placeholder="Apply the step-by-step formula on the left (e.g., Point -> Because -> Therefore, plus However... for evaluation)..."
                        className="w-full p-3.5 rounded-2xl border text-xs sm:text-sm focus:outline-none"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                          color: activeTheme.textPrimary,
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={handleGradePracticeAnswer}
                      className="w-full py-3 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.01]"
                      style={{
                        background: activeTheme.gradient,
                        color: activeTheme.accentText,
                      }}
                    >
                      <Brain className="w-4 h-4" />
                      <span>Grade My Answer Against Official Mark Scheme</span>
                    </button>

                    {gradingResult && (
                      <div
                        className="p-4 rounded-2xl border space-y-2"
                        style={{
                          backgroundColor: activeTheme.accentSoft,
                          borderColor: activeTheme.accent,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="font-extrabold text-sm"
                            style={{ color: activeTheme.accent }}
                          >
                            Examiner Score: {gradingResult.awarded} /{' '}
                            {gradingResult.maxMarks} Marks
                          </span>
                          {gradingResult.awarded / gradingResult.maxMarks >=
                            0.7 && (
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                              + Badge Progress!
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm">
                          {gradingResult.feedback}
                        </p>
                        <div
                          className="text-[11px] opacity-85 pt-1 border-t"
                          style={{ borderColor: activeTheme.cardBorder }}
                        >
                          <strong>Official Mark Scheme Criteria:</strong>
                          <ul className="list-disc pl-4 mt-1 space-y-0.5">
                            {activePracticeQuestion.markScheme.map((ms, i) => (
                              <li key={i}>{ms}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : activeNav === 'upload-studio' ? (
            /* =================================================================
             VIEW B: "PROVIDE CONTENT OF YOUR OWN" STUDIO
             ================================================================= */
            <div className="space-y-6">
              <div
                className="p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold mb-2"
                      style={{
                        backgroundColor: activeTheme.accentSoft,
                        color: activeTheme.accent,
                      }}
                    >
                      <Wand2 className="w-3.5 h-3.5" /> Personal Class Content
                      Studio
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold">
                      Provide Content of Your Own
                    </h1>
                    <p
                      className="text-sm mt-1 max-w-2xl"
                      style={{ color: activeTheme.textSecondary }}
                    >
                      Upload PowerPoint slides (`.pptx`), class worksheets
                      (`.pdf`, `.txt`), or paste your teacher’s notes. We’ll
                      match tailored revision videos and generate a printable
                      **PDF Study Guide**.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left: Upload PPT / Class Paper */}
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider opacity-75 block mb-1.5">
                        1. Select Subject for This Material
                      </label>
                      <select
                        value={customContentSubjectId}
                        onChange={(e) =>
                          setCustomContentSubjectId(e.target.value)
                        }
                        className="w-full px-4 py-2.5 rounded-xl border text-sm font-semibold"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                          color: activeTheme.textPrimary,
                        }}
                      >
                        {mySubjects.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name} (
                            {s.board === 'cambridge' ? 'Cambridge' : 'Edexcel'}{' '}
                            •{' '}
                            {
                              QUALIFICATION_LEVELS.find((l) => l.id === s.level)
                                ?.short
                            }
                            )
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider opacity-75 block mb-1.5">
                        2. Upload PowerPoint (.ppt/.pptx) or Class Paper
                        (.pdf/.doc/.txt)
                      </label>
                      <label
                        className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed cursor-pointer transition-all hover:opacity-90 text-center"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.accent,
                        }}
                      >
                        <Upload
                          className="w-8 h-8 mb-2"
                          style={{ color: activeTheme.accent }}
                        />
                        <span className="font-bold text-sm">
                          {uploadedFileName
                            ? `Selected: ${uploadedFileName}`
                            : 'Click to Upload Class Slides or Worksheet'}
                        </span>
                        <span className="text-xs opacity-70 mt-1">
                          Supports .pptx, .ppt, .pdf, .docx, .txt
                        </span>
                        <input
                          type="file"
                          accept=".ppt,.pptx,.pdf,.doc,.docx,.txt"
                          onChange={handleClassFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Right: Paste Notes / Questions */}
                  <div className="flex flex-col justify-between space-y-4">
                    <div className="flex-1 flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-wider opacity-75 block mb-1.5">
                        3. Or Paste Your Class Notes / Questions Directly
                      </label>
                      <textarea
                        rows={6}
                        value={uploadedRawText}
                        onChange={(e) => setUploadedRawText(e.target.value)}
                        placeholder="Paste bullet points from your teacher's PowerPoint, definitions, or homework questions here..."
                        className="w-full flex-1 p-3.5 rounded-2xl border text-sm focus:outline-none"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                          color: activeTheme.textPrimary,
                        }}
                      />
                    </div>

                    <button
                      onClick={handleGenerateFromOwnContent}
                      disabled={isGeneratingPack}
                      className="w-full py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.01]"
                      style={{
                        background: activeTheme.gradient,
                        color: activeTheme.accentText,
                      }}
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>
                        {isGeneratingPack
                          ? 'Analyzing Content & Building PDF...'
                          : 'Generate Related Videos & Custom PDF'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Generated Videos + Downloadable PDF Results */}
              {generatedStudioPack && (
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Matched Videos */}
                  <div
                    className="p-6 rounded-3xl border space-y-4"
                    style={{
                      backgroundColor: activeTheme.cardBg,
                      borderColor: activeTheme.cardBorder,
                    }}
                  >
                    <div className="flex items-center gap-2 font-extrabold text-lg">
                      <Video
                        className="w-5 h-5"
                        style={{ color: activeTheme.accent }}
                      />
                      <span>Videos Matched to Your Class Content</span>
                    </div>
                    <div className="space-y-3">
                      {generatedStudioPack.matchedVideos.map((vid, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl border flex items-center justify-between gap-3"
                          style={{
                            backgroundColor: activeTheme.sidebarBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          <div>
                            <span
                              className="text-[11px] font-extrabold px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: activeTheme.accentSoft,
                                color: activeTheme.accent,
                              }}
                            >
                              {vid.matchScore}
                            </span>
                            <div className="font-bold text-sm mt-1">
                              {vid.title}
                            </div>
                            <div className="text-xs opacity-70 mt-0.5">
                              Duration: {vid.duration}
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              openVideoPlayer(
                                {
                                  title: vid.title,
                                  duration: vid.duration,
                                  instructor: 'Custom Content Studio',
                                  summary: `Tailored video lesson generated from "${generatedStudioPack.sourceName}". Covers key exam questions, worked step-by-step solutions, and mark-scheme checkpoints.`,
                                },
                                generatedStudioPack.title,
                                'Custom',
                                `Year ${yearGroup}`
                              )
                            }
                            className="p-3 rounded-xl shrink-0"
                            style={{
                              background: activeTheme.gradient,
                              color: activeTheme.accentText,
                            }}
                          >
                            <Play className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Generated Custom PDF Preview & Download */}
                  <div
                    className="p-6 rounded-3xl border space-y-4 flex flex-col justify-between"
                    style={{
                      backgroundColor: activeTheme.cardBg,
                      borderColor: activeTheme.cardBorder,
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-extrabold text-lg">
                          <FileText
                            className="w-5 h-5"
                            style={{ color: activeTheme.accent }}
                          />
                          <span>Generated Revision PDF</span>
                        </div>
                        <button
                          onClick={() =>
                            downloadGeneratedPdf(generatedStudioPack.pdfSummary)
                          }
                          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold shadow"
                          style={{
                            background: activeTheme.gradient,
                            color: activeTheme.accentText,
                          }}
                        >
                          <Printer className="w-4 h-4" />
                          <span>Save / Print PDF</span>
                        </button>
                      </div>

                      <div
                        className="p-4 rounded-2xl border space-y-3 text-xs sm:text-sm"
                        style={{
                          backgroundColor: activeTheme.sidebarBg,
                          borderColor: activeTheme.cardBorder,
                        }}
                      >
                        <div className="font-extrabold text-base">
                          {generatedStudioPack.pdfSummary.heading}
                        </div>
                        <div className="space-y-2">
                          {generatedStudioPack.pdfSummary.keyDefinitions.map(
                            (item, i) => (
                              <div
                                key={i}
                                className="p-2.5 rounded-xl border"
                                style={{ borderColor: activeTheme.cardBorder }}
                              >
                                <span
                                  className="font-extrabold"
                                  style={{ color: activeTheme.accent }}
                                >
                                  {item.term}:{' '}
                                </span>
                                <span>{item.def}</span>
                              </div>
                            )
                          )}
                        </div>
                        <div className="pt-1">
                          <div className="font-bold mb-1">
                            Custom Practice Questions Included:
                          </div>
                          {generatedStudioPack.pdfSummary.practiceQuestions.map(
                            (pq, i) => (
                              <div key={i} className="text-xs opacity-85 mb-1">
                                {pq.q}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* =================================================================
             VIEW C: SUBJECT WORKSPACE (CHAPTER STREAKS, VIDEOS & 2018-2026 PAPERS)
             ================================================================= */
            <>
              {/* Subject Hero Banner (With Per-Subject Board & Level Switchers!) */}
              <div
                className="p-6 rounded-3xl border shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-5"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                }}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="px-3 py-0.5 rounded-full text-xs font-extrabold"
                      style={{
                        backgroundColor: activeTheme.accentSoft,
                        color: activeTheme.accent,
                      }}
                    >
                      Year {yearGroup}
                    </span>

                    {/* Per-Subject O-Level / AS / A-Level Switcher */}
                    <div
                      className="inline-flex p-0.5 rounded-full border text-xs font-extrabold"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                      }}
                    >
                      {QUALIFICATION_LEVELS.map((lvl) => (
                        <button
                          key={lvl.id}
                          onClick={() =>
                            setIndividualSubjectLevel(currentSubject.id, lvl.id)
                          }
                          className="px-2.5 py-0.5 rounded-full transition-all"
                          style={{
                            background:
                              currentSubject.level === lvl.id
                                ? activeTheme.gradient
                                : 'transparent',
                            color:
                              currentSubject.level === lvl.id
                                ? activeTheme.accentText
                                : activeTheme.textSecondary,
                          }}
                        >
                          {lvl.short}
                        </button>
                      ))}
                    </div>

                    {/* Per-Subject Cambridge / Edexcel Switcher */}
                    <div
                      className="inline-flex p-0.5 rounded-full border text-xs font-extrabold"
                      style={{
                        backgroundColor: activeTheme.sidebarBg,
                        borderColor: activeTheme.cardBorder,
                      }}
                    >
                      <button
                        onClick={() =>
                          setIndividualSubjectBoard(
                            currentSubject.id,
                            'cambridge'
                          )
                        }
                        className="px-2.5 py-0.5 rounded-full transition-all"
                        style={{
                          background:
                            currentSubject.board === 'cambridge'
                              ? activeTheme.gradient
                              : 'transparent',
                          color:
                            currentSubject.board === 'cambridge'
                              ? activeTheme.accentText
                              : activeTheme.textSecondary,
                        }}
                      >
                        Cambridge
                      </button>
                      <button
                        onClick={() =>
                          setIndividualSubjectBoard(
                            currentSubject.id,
                            'edexcel'
                          )
                        }
                        className="px-2.5 py-0.5 rounded-full transition-all"
                        style={{
                          background:
                            currentSubject.board === 'edexcel'
                              ? activeTheme.gradient
                              : 'transparent',
                          color:
                            currentSubject.board === 'edexcel'
                              ? activeTheme.accentText
                              : activeTheme.textSecondary,
                        }}
                      >
                        Edexcel
                      </button>
                    </div>

                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border"
                      style={{ borderColor: activeTheme.cardBorder }}
                    >
                      {workspace.code}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {currentSubject.name}
                  </h1>
                </div>

                {/* Theme Streak Badge */}
                <div className="flex flex-col items-start md:items-end gap-1.5">
                  <ThemeStreakBadge
                    theme={activeTheme}
                    completedCount={totalStreakChapters}
                  />
                  <span className="text-[11px] opacity-75">
                    Tick off chapters below to level up your{' '}
                    {activeTheme.badgeName}
                  </span>
                </div>
              </div>

              {/* Subject Inner Tabs: Chapters & Streak | Videos | Past Papers (2018 - Today) */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  {
                    id: 'chapters',
                    label: 'Syllabus Chapters & Streak',
                    icon: BookOpen,
                  },
                  { id: 'videos', label: 'Videos Hub', icon: Video },
                  {
                    id: 'papers',
                    label: 'Past Papers (2018 – 2026)',
                    icon: FileText,
                  },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = subjectSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSubjectSubTab(tab.id)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all"
                      style={{
                        background: active
                          ? activeTheme.gradient
                          : activeTheme.cardBg,
                        borderColor: active
                          ? activeTheme.accent
                          : activeTheme.cardBorder,
                        color: active
                          ? activeTheme.accentText
                          : activeTheme.textPrimary,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* SUB-TAB 1: CHAPTERS & THEME STREAK BADGES */}
              {subjectSubTab === 'chapters' && (
                <div className="grid gap-3">
                  {workspace.chapters.map((chapterTitle, idx) => {
                    const isDone =
                      !!completedChapters[`${currentSubject.id}-${idx}`];
                    return (
                      <div
                        key={idx}
                        onClick={() =>
                          toggleChapterComplete(currentSubject.id, idx)
                        }
                        className="p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 hover:scale-[1.005]"
                        style={{
                          backgroundColor: isDone
                            ? activeTheme.accentSoft
                            : activeTheme.cardBg,
                          borderColor: isDone
                            ? activeTheme.accent
                            : activeTheme.cardBorder,
                        }}
                      >
                        <div className="flex items-center gap-3.5">
                          {isDone ? (
                            <CheckCircle2
                              className="w-6 h-6 shrink-0"
                              style={{ color: activeTheme.accent }}
                            />
                          ) : (
                            <Circle className="w-6 h-6 shrink-0 opacity-45" />
                          )}
                          <div>
                            <div className="font-bold text-sm sm:text-base">
                              {chapterTitle}
                            </div>
                            <div className="text-xs opacity-75 mt-0.5">
                              {isDone
                                ? `Completed! +1 ${activeTheme.badgeName} Streak`
                                : 'Click to mark chapter complete & earn streak badge'}
                            </div>
                          </div>
                        </div>

                        {isDone && (
                          <span
                            className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold shrink-0"
                            style={{
                              background: activeTheme.gradient,
                              color: activeTheme.accentText,
                            }}
                          >
                            <Award className="w-3.5 h-3.5" /> Earned
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* SUB-TAB 2: VIDEOS HUB */}
              {subjectSubTab === 'videos' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {workspace.videos.map((vid) => (
                    <div
                      key={vid.id}
                      className="p-5 rounded-3xl border flex flex-col justify-between gap-4"
                      style={{
                        backgroundColor: activeTheme.cardBg,
                        borderColor: activeTheme.cardBorder,
                      }}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs opacity-75">
                          <span>{vid.instructor}</span>
                          <span className="font-mono font-bold">
                            {vid.duration}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-base sm:text-lg leading-snug">
                          {vid.title}
                        </h3>
                        <p className="text-xs sm:text-sm opacity-80">
                          {vid.summary}
                        </p>
                      </div>

                      <div
                        className="flex items-center justify-between pt-2 border-t"
                        style={{ borderColor: activeTheme.cardBorder }}
                      >
                        <span className="text-xs opacity-70">{vid.views}</span>
                        <button
                          onClick={() =>
                            openVideoPlayer(
                              vid,
                              currentSubject.name,
                              workspace.boardName,
                              workspace.levelLabel
                            )
                          }
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold shadow transition-transform hover:scale-105"
                          style={{
                            background: activeTheme.gradient,
                            color: activeTheme.accentText,
                          }}
                        >
                          <Play className="w-3.5 h-3.5" /> Watch Lesson
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SUB-TAB 3: PAST PAPERS FROM 2018 TILL TODAY (2026) */}
              {subjectSubTab === 'papers' && (
                <div className="space-y-4">
                  {/* Year Filter Bar (2018 -> 2026) */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase opacity-75 mr-1">
                      Filter Year:
                    </span>
                    {['ALL', ...PAST_PAPER_YEARS].map((yr) => {
                      const active = paperYearFilter === yr;
                      return (
                        <button
                          key={yr}
                          onClick={() => setPaperYearFilter(yr)}
                          className="px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all"
                          style={{
                            background: active
                              ? activeTheme.gradient
                              : activeTheme.cardBg,
                            borderColor: active
                              ? activeTheme.accent
                              : activeTheme.cardBorder,
                            color: active
                              ? activeTheme.accentText
                              : activeTheme.textPrimary,
                          }}
                        >
                          {yr === 'ALL' ? 'All (2018–2026)' : yr}
                        </button>
                      );
                    })}
                  </div>

                  {/* Filtered Papers List */}
                  <div className="grid gap-3">
                    {workspace.pastPapers
                      .filter(
                        (p) =>
                          paperYearFilter === 'ALL' ||
                          p.year === paperYearFilter
                      )
                      .map((paper) => (
                        <div
                          key={paper.id}
                          className="p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          style={{
                            backgroundColor: activeTheme.cardBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="px-2.5 py-0.5 rounded-md text-xs font-extrabold"
                                style={{
                                  backgroundColor: activeTheme.accentSoft,
                                  color: activeTheme.accent,
                                }}
                              >
                                {paper.year} • {paper.session}
                              </span>
                              <span className="text-xs opacity-75">
                                {paper.duration} • {paper.marks}
                              </span>
                            </div>
                            <div className="font-extrabold text-sm sm:text-base">
                              {paper.paperName}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() =>
                                openPastPaperViewer(paper, 'paper')
                              }
                              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-transform hover:scale-105"
                              style={{ borderColor: activeTheme.cardBorder }}
                            >
                              <Eye className="w-3.5 h-3.5" /> Open Question
                              Paper
                            </button>
                            <button
                              onClick={() => openPastPaperViewer(paper, 'ms')}
                              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold shadow transition-transform hover:scale-105"
                              style={{
                                background: activeTheme.gradient,
                                color: activeTheme.accentText,
                              }}
                            >
                              <Download className="w-3.5 h-3.5" /> Open Mark
                              Scheme
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* =====================================================================
          INTERACTIVE VIDEO LESSON PLAYER & FULL PAST PAPER / MARK SCHEME VIEWER
         ===================================================================== */}
      {previewModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div
            className="w-full max-w-4xl max-h-[90vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.accent,
              color: activeTheme.textPrimary,
            }}
          >
            {/* Modal Header */}
            <div
              className="px-5 py-4 border-b flex items-start justify-between gap-3 shrink-0"
              style={{
                backgroundColor: activeTheme.sidebarBg,
                borderColor: activeTheme.cardBorder,
              }}
            >
              <div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold mb-1"
                  style={{
                    backgroundColor: activeTheme.accentSoft,
                    color: activeTheme.accent,
                  }}
                >
                  {previewModal.type === 'video'
                    ? previewModal.badge
                    : `${previewModal.year} • ${previewModal.session} • ${previewModal.duration} • ${previewModal.marks}`}
                </span>
                <h3 className="text-base sm:text-xl font-extrabold leading-snug">
                  {previewModal.title}
                </h3>
              </div>
              <button
                onClick={() => {
                  setVideoPlaying(false);
                  setPreviewModal(null);
                }}
                className="p-2 rounded-xl border shrink-0 hover:opacity-80"
                style={{ borderColor: activeTheme.cardBorder }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* MODAL BODY: EITHER INTERACTIVE VIDEO LESSON OR FULL PAST PAPER */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
              {previewModal.type === 'video' ? (
                <>
                  {/* Interactive Lesson Stage / Animated Whiteboard */}
                  <div
                    className="rounded-3xl border-2 p-6 sm:p-8 space-y-5 relative overflow-hidden"
                    style={{
                      backgroundColor: activeTheme.sidebarBg,
                      borderColor: activeTheme.accent,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
                      <span
                        className="px-3 py-1 rounded-full flex items-center gap-1.5"
                        style={{
                          background: activeTheme.gradient,
                          color: activeTheme.accentText,
                        }}
                      >
                        <Video className="w-3.5 h-3.5" />
                        {videoPlaying ? 'NOW PLAYING LESSON' : 'PAUSED'} • Slide{' '}
                        {activeSlideIndex + 1} of {previewModal.slides.length}
                      </span>
                      <span className="font-mono opacity-80">
                        Instructor: {previewModal.instructor}
                      </span>
                    </div>

                    {/* Current Slide Content */}
                    <div className="space-y-3 py-2">
                      <h4
                        className="text-lg sm:text-2xl font-black"
                        style={{ color: activeTheme.accent }}
                      >
                        {previewModal.slides[activeSlideIndex]?.heading}
                      </h4>
                      <ul className="space-y-2.5 text-xs sm:text-base">
                        {previewModal.slides[activeSlideIndex]?.bullets.map(
                          (b, i) => (
                            <li
                              key={i}
                              className="p-3 rounded-2xl border flex items-start gap-2.5"
                              style={{
                                backgroundColor: activeTheme.cardBg,
                                borderColor: activeTheme.cardBorder,
                              }}
                            >
                              <CheckCircle2
                                className="w-4 h-4 shrink-0 mt-1"
                                style={{ color: activeTheme.accent }}
                              />
                              <span>{b}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    {/* Interactive Scrubber & Play/Pause Controls */}
                    <div className="space-y-2 pt-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={videoProgress}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setVideoProgress(val);
                          if (val < 25) setActiveSlideIndex(0);
                          else if (val < 50) setActiveSlideIndex(1);
                          else if (val < 75) setActiveSlideIndex(2);
                          else setActiveSlideIndex(3);
                        }}
                        className="w-full cursor-pointer accent-current"
                        style={{ color: activeTheme.accent }}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (videoProgress >= 100) setVideoProgress(0);
                              setVideoPlaying(!videoPlaying);
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow"
                            style={{
                              background: activeTheme.gradient,
                              color: activeTheme.accentText,
                            }}
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>
                              {videoPlaying ? 'Pause Lesson' : 'Play Lesson'}
                            </span>
                          </button>
                          <span className="text-xs font-mono opacity-80">
                            {videoProgress}% Complete
                          </span>
                        </div>

                        {/* Chapter Jump Buttons */}
                        <div className="flex flex-wrap gap-1.5">
                          {previewModal.slides.map((sl, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setActiveSlideIndex(idx);
                                setVideoProgress(idx * 25 + 5);
                              }}
                              className="px-2.5 py-1 rounded-lg border text-[11px] font-bold"
                              style={{
                                backgroundColor:
                                  activeSlideIndex === idx
                                    ? activeTheme.accentSoft
                                    : activeTheme.cardBg,
                                borderColor:
                                  activeSlideIndex === idx
                                    ? activeTheme.accent
                                    : activeTheme.cardBorder,
                                color:
                                  activeSlideIndex === idx
                                    ? activeTheme.accent
                                    : activeTheme.textPrimary,
                              }}
                            >
                              {sl.time} • Part {idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lesson Summary & Ask AI */}
                  <div
                    className="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm"
                    style={{
                      backgroundColor: activeTheme.sidebarBg,
                      borderColor: activeTheme.cardBorder,
                    }}
                  >
                    <p className="opacity-90">{previewModal.summary}</p>
                    <button
                      onClick={() => {
                        const title = previewModal.title;
                        setVideoPlaying(false);
                        setPreviewModal(null);
                        setAiOpen(true);
                        handleSendAiMessage(
                          `Give me practice exam questions and key notes on: ${title}`
                        );
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-extrabold shrink-0"
                      style={{
                        background: activeTheme.gradient,
                        color: activeTheme.accentText,
                      }}
                    >
                      Quiz Me on This Video
                    </button>
                  </div>
                </>
              ) : (
                /* FULL INTERACTIVE PAST PAPER & MARK SCHEME VIEWER */
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm opacity-85">
                      Attempt each exam question below and toggle the official
                      Mark Scheme anytime, or print/download the full exam paper
                      as a PDF.
                    </p>
                    <button
                      onClick={() =>
                        downloadGeneratedPdf({
                          title: `${previewModal.title} (${previewModal.year} ${previewModal.session})`,
                          keyDefinitions: [
                            {
                              term: 'EXAMINATION DETAILS',
                              def: `${previewModal.duration} • Total: ${previewModal.marks} • Official Past Paper & Mark Scheme`,
                            },
                          ],
                          examTips: [
                            'Read command words carefully (Define, Explain, Analyse, Evaluate).',
                            'Show all working and use exact syllabus terminology.',
                          ],
                          practiceQuestions: previewModal.questions.map(
                            (q) => ({
                              q: `${q.qNum}: ${q.prompt}`,
                              ms: q.markScheme.join(' | '),
                            })
                          ),
                        })
                      }
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold shadow shrink-0"
                      style={{
                        background: activeTheme.gradient,
                        color: activeTheme.accentText,
                      }}
                    >
                      <Printer className="w-4 h-4" />
                      <span>Download / Print Full Paper PDF</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {previewModal.questions.map((item, idx) => {
                      const qKey = `${previewModal.paperId}-${idx}`;
                      const isMsOpen =
                        previewModal.initialTab === 'ms' ||
                        !!revealedPaperQuestions[qKey];
                      return (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl border space-y-3"
                          style={{
                            backgroundColor: activeTheme.sidebarBg,
                            borderColor: activeTheme.cardBorder,
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="px-2.5 py-0.5 rounded-lg text-xs font-black"
                              style={{
                                backgroundColor: activeTheme.accentSoft,
                                color: activeTheme.accent,
                              }}
                            >
                              {item.qNum} • [{item.marks} Marks]
                            </span>
                            <button
                              onClick={() =>
                                setRevealedPaperQuestions((prev) => ({
                                  ...prev,
                                  [qKey]: !isMsOpen,
                                }))
                              }
                              className="px-3 py-1 rounded-lg border text-xs font-extrabold"
                              style={{
                                borderColor: activeTheme.accent,
                                color: activeTheme.accent,
                              }}
                            >
                              {isMsOpen
                                ? 'Hide Mark Scheme'
                                : 'Show Mark Scheme'}
                            </button>
                          </div>

                          <div className="font-bold text-sm sm:text-base leading-relaxed">
                            {item.prompt}
                          </div>

                          <textarea
                            rows={3}
                            value={paperUserAnswers[qKey] || ''}
                            onChange={(e) =>
                              setPaperUserAnswers((prev) => ({
                                ...prev,
                                [qKey]: e.target.value,
                              }))
                            }
                            placeholder="Write your exam answer here before checking the mark scheme..."
                            className="w-full p-3 rounded-xl border text-xs sm:text-sm focus:outline-none"
                            style={{
                              backgroundColor: activeTheme.cardBg,
                              borderColor: activeTheme.cardBorder,
                              color: activeTheme.textPrimary,
                            }}
                          />

                          {isMsOpen && (
                            <div
                              className="p-3.5 rounded-xl border space-y-1.5 text-xs sm:text-sm"
                              style={{
                                backgroundColor: activeTheme.accentSoft,
                                borderColor: activeTheme.accent,
                              }}
                            >
                              <div
                                className="font-extrabold uppercase text-xs"
                                style={{ color: activeTheme.accent }}
                              >
                                Official Mark Scheme:
                              </div>
                              <ul className="list-disc pl-4 space-y-1">
                                {item.markScheme.map((msLine, mIdx) => (
                                  <li key={mIdx}>{msLine}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div
              className="px-5 py-3 border-t flex justify-end shrink-0"
              style={{
                backgroundColor: activeTheme.sidebarBg,
                borderColor: activeTheme.cardBorder,
              }}
            >
              <button
                onClick={() => {
                  setVideoPlaying(false);
                  setPreviewModal(null);
                }}
                className="px-5 py-2 rounded-xl text-xs font-extrabold"
                style={{
                  background: activeTheme.gradient,
                  color: activeTheme.accentText,
                }}
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          ALWAYS-ON FLOATING AI ASSISTANT IN BOTTOM-RIGHT CORNER
          (KNOWS EVERY SUBJECT & LEVEL — EVEN IF NOT IN STUDENT'S SIDEBAR)
         ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
        {aiOpen && (
          <div
            className="mb-3 w-[350px] sm:w-[410px] h-[510px] rounded-3xl border shadow-2xl flex flex-col overflow-hidden"
            style={{
              backgroundColor: activeTheme.cardBg,
              borderColor: activeTheme.accent,
              color: activeTheme.textPrimary,
            }}
          >
            {/* AI Header */}
            <div
              className="px-4 py-3 flex items-center justify-between"
              style={{
                background: activeTheme.gradient,
                color: activeTheme.accentText,
              }}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5" />
                <div>
                  <div className="font-extrabold text-sm leading-none">
                    All-Subject Genius AI Tutor
                  </div>
                  <div className="text-[11px] opacity-85 mt-0.5">
                    Knows ALL 27+ Subjects • O-Level, AS & A-Level
                  </div>
                </div>
              </div>
              <button
                onClick={() => setAiOpen(false)}
                className="p-1.5 rounded-lg bg-black/15 hover:bg-black/25"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Any-Subject & Any-Level Selector Bar inside AI Assistant */}
            <div
              className="px-3 py-2 border-b grid grid-cols-2 gap-1.5"
              style={{
                backgroundColor: activeTheme.sidebarBg,
                borderColor: activeTheme.cardBorder,
              }}
            >
              <select
                value={aiSubjectScope}
                onChange={(e) => setAiSubjectScope(e.target.value)}
                className="px-2 py-1 rounded-lg border text-[11px] font-bold truncate"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                  color: activeTheme.textPrimary,
                }}
                title="Pick ANY subject (even unselected ones)"
              >
                <option value="auto">Subject: Auto-Detect / Current</option>
                {ALL_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={aiLevelScope}
                onChange={(e) => setAiLevelScope(e.target.value)}
                className="px-2 py-1 rounded-lg border text-[11px] font-bold"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                  color: activeTheme.textPrimary,
                }}
                title="Select Qualification Level"
              >
                <option value="auto">
                  Level: Auto (
                  {
                    QUALIFICATION_LEVELS.find((l) => l.id === defaultLevel)
                      ?.badge
                  }
                  )
                </option>
                {QUALIFICATION_LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.short}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Prompt Pills */}
            <div
              className="px-3 py-2 border-b flex gap-1.5 overflow-x-auto text-[11px] font-bold"
              style={{
                backgroundColor: activeTheme.sidebarBg,
                borderColor: activeTheme.cardBorder,
              }}
            >
              <button
                onClick={() =>
                  handleSendAiMessage(
                    'Explain the Tourism Multiplier Effect & Leakage in Travel & Tourism (6 marks)'
                  )
                }
                className="px-2.5 py-1 rounded-full whitespace-nowrap border"
                style={{
                  borderColor: activeTheme.accent,
                  color: activeTheme.accent,
                }}
              >
                Travel & Tourism 6-Marker
              </button>
              <button
                onClick={() =>
                  handleSendAiMessage(
                    'Quiz me on a hard past paper question and mark my answer'
                  )
                }
                className="px-2.5 py-1 rounded-full whitespace-nowrap border"
                style={{
                  borderColor: activeTheme.accent,
                  color: activeTheme.accent,
                }}
              >
                Quiz & Grade Me
              </button>
              <button
                onClick={() =>
                  handleSendAiMessage(
                    'Teach me how to structure a 12-mark top-band evaluation essay'
                  )
                }
                className="px-2.5 py-1 rounded-full whitespace-nowrap border"
                style={{
                  borderColor: activeTheme.accent,
                  color: activeTheme.accent,
                }}
              >
                12-Mark Essay Formula
              </button>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs sm:text-sm">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className="max-w-[85%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line leading-relaxed"
                    style={
                      msg.role === 'user'
                        ? {
                            background: activeTheme.gradient,
                            color: activeTheme.accentText,
                            fontWeight: 600,
                          }
                        : {
                            backgroundColor: activeTheme.sidebarBg,
                            border: `1px solid ${activeTheme.cardBorder}`,
                          }
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="text-xs opacity-70 italic px-2">
                  All-Subject AI Examiner is thinking...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAiMessage();
              }}
              className="p-2.5 border-t flex items-center gap-2"
              style={{
                backgroundColor: activeTheme.sidebarBg,
                borderColor: activeTheme.cardBorder,
              }}
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask about ANY subject (Travel & Tourism, Maths, Bio, ICT...)"
                className="flex-1 px-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none"
                style={{
                  backgroundColor: activeTheme.cardBg,
                  borderColor: activeTheme.cardBorder,
                  color: activeTheme.textPrimary,
                }}
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl shrink-0 shadow-sm"
                style={{
                  background: activeTheme.gradient,
                  color: activeTheme.accentText,
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Persistent Floating AI Trigger Button */}
        <button
          onClick={() => setAiOpen(!aiOpen)}
          className="flex items-center gap-2.5 px-4 py-3.5 rounded-full shadow-2xl font-extrabold text-sm transition-transform hover:scale-105"
          style={{
            background: activeTheme.gradient,
            color: activeTheme.accentText,
          }}
        >
          <MessageSquare className="w-5 h-5" />
          <span>{aiOpen ? 'Hide AI Tutor' : 'All-Subject AI Helper'}</span>
        </button>
      </div>
    </div>
  );
}
