import type {
  ReviewModule,
  ReviewPage,
  ReviewSection,
  ChemicalStructure,
  AntiplateletQuestion,
  MatchingTarget,
  SubStatement,
  RankingItem,
} from '../types/reviewModule';
import { FINAL_EXAM_STRUCTURES, getFinalExamStructure } from './finalExamStructures';

export interface FinalExamSlideMeta {
  slideNumber: number;
  sourceExamId: 'exam_1' | 'exam_2' | 'exam_3' | 'exam_4' | 'all';
  category: string;
  hasPrototype: boolean;
  prototypeNames: string[];
  pdfPrompts: string[];
}

export const FINAL_EXAM_SLIDE_METADATA: FinalExamSlideMeta[] = [
  {
    slideNumber: 1,
    sourceExamId: 'all',
    category: 'Course Blueprint & Prototype Index',
    hasPrototype: true,
    prototypeNames: [
      'Hydrocortisone',
      'Chlorothiazide',
      'Furosemide',
      'Acetazolamide',
      'Mannitol',
      'Propranolol',
      'Clonidine',
      'Nifedipine',
      'Captopril',
      'Losartan',
      'Quinidine',
      'Digoxin',
    ],
    pdfPrompts: [
      'Prototypes & Chemical Structures — MCP II Fall 2026 cumulative blueprint across Exams 1–4',
    ],
  },
  {
    slideNumber: 2,
    sourceExamId: 'exam_1',
    category: 'Respiratory Drugs',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify corticosteroids I–VI and match formulation/prodrug design (active 17-monoester, diester prodrug, carbothioate soft steroid, water-soluble C21 phosphate salt, cyclic acetal lung-activated prodrug, 21-chloro superpotent topical).',
    ],
  },
  {
    slideNumber: 3,
    sourceExamId: 'exam_1',
    category: 'Respiratory Drugs',
    hasPrototype: true,
    prototypeNames: ['Hydrocortisone'],
    pdfPrompts: [
      'Hydrocortisone (Prototype) glucocorticoid pharmacophore & 11beta-HSD2 renal inactivation.',
      'Lung activation of Beclomethasone dipropionate -> 17-BMP; liver 11beta-HSD1 activation of Prednisone -> Prednisolone; blood/hepatic CYP3A4 inactivation of Fluticasone propionate.',
    ],
  },
  {
    slideNumber: 4,
    sourceExamId: 'exam_1',
    category: 'Respiratory Drugs',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Compare Drug A vs Drug B: Theophylline vs Roflumilast (5 statements).',
      'Compare Drug A vs Drug B: Tiotropium vs Pirbuterol (5 statements).',
      'Compare Drug A vs Drug B: Beclomethasone dipropionate vs Hydrocortisone sodium succinate (10 statements).',
    ],
  },
  {
    slideNumber: 5,
    sourceExamId: 'exam_2',
    category: 'Diuretics',
    hasPrototype: true,
    prototypeNames: ['Chlorothiazide'],
    pdfPrompts: [
      'Identify I (Chlorothiazide Prototype), II (Metolazone), III (Indapamide) and thiazide vs thiazide-like SAR.',
    ],
  },
  {
    slideNumber: 6,
    sourceExamId: 'exam_2',
    category: 'Diuretics',
    hasPrototype: true,
    prototypeNames: ['Furosemide'],
    pdfPrompts: [
      'Identify I (Triamterene), II (Furosemide Prototype), III (Polythiazide); compare acid/base nature, nephron site, and potency.',
    ],
  },
  {
    slideNumber: 7,
    sourceExamId: 'exam_2',
    category: 'Diuretics',
    hasPrototype: true,
    prototypeNames: ['Acetazolamide', 'Mannitol'],
    pdfPrompts: [
      'Compare and contrast Acetazolamide (Prototype) vs Mannitol (Prototype) across 5 pharmacological & chemical bullets.',
    ],
  },
  {
    slideNumber: 8,
    sourceExamId: 'exam_2',
    category: 'Diuretics',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify I (Aldosterone), II (Spironolactone), III (Triamterene), IV (Ethacrynic acid); sulfa-allergy safe loop vs K+-sparing agents vs endogenous agonist.',
    ],
  },
  {
    slideNumber: 9,
    sourceExamId: 'exam_2',
    category: 'Sympatholytics',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify I (Ranolazine lookalike trap), II (Norepinephrine), III (Atenolol acid metabolite), IV (Acebutolol) and evaluate aryloxypropanolamine SAR.',
    ],
  },
  {
    slideNumber: 10,
    sourceExamId: 'exam_2',
    category: 'Sympatholytics',
    hasPrototype: true,
    prototypeNames: ['Propranolol'],
    pdfPrompts: [
      'Identify I (Propranolol Prototype), II (Celiprolol), III (Esmolol), IV (Pindolol); compare cardioselectivity, ISA, RBC esterase soft drug, and lipophilicity.',
    ],
  },
  {
    slideNumber: 11,
    sourceExamId: 'exam_2',
    category: 'Vasodilators & CCBs',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Compare I (Minoxidil) vs II (Hydralazine): SULT1A1 sulfonation bioactivation vs NAT2 acetylation inactivation & DILE.',
    ],
  },
  {
    slideNumber: 12,
    sourceExamId: 'exam_2',
    category: 'Vasodilators & CCBs',
    hasPrototype: true,
    prototypeNames: ['Nifedipine'],
    pdfPrompts: [
      'Consider Nifedipine (Prototype): 1,4-dihydropyridine SAR (N1-H, boat conformation, ortho-NO2 perpendicular locking, C3/C5 diesters).',
    ],
  },
  {
    slideNumber: 13,
    sourceExamId: 'exam_2',
    category: 'Vasodilators & CCBs',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify I (Isosorbide dinitrate), II (Hydralazine), III (Clevidipine), IV (Riociguat); compare NO/sGC/cGMP vs remote double-ester soft DHP.',
    ],
  },
  {
    slideNumber: 14,
    sourceExamId: 'exam_2',
    category: 'RAAS Modifiers',
    hasPrototype: true,
    prototypeNames: ['Captopril'],
    pdfPrompts: [
      'Identify I (Benazepril), II (Lisinopril), III (Captopril Prototype), IV (Fosinopril); compare Zn2+-binding domains and prodrug vs active di-zwitterion.',
    ],
  },
  {
    slideNumber: 15,
    sourceExamId: 'exam_2',
    category: 'RAAS Modifiers',
    hasPrototype: true,
    prototypeNames: ['Losartan'],
    pdfPrompts: [
      'Identify I (Losartan Prototype), II (Candesartan cilexetil), III (Irbesartan), IV (Eprosartan); compare CYP2C9 -> EXP3174, GIT prodrug, and non-biphenyl/non-tetrazole ARB.',
    ],
  },
  {
    slideNumber: 16,
    sourceExamId: 'exam_2',
    category: 'Antihyperlipidemics',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify I (Atorvastatin), II (Colesevelam), III (Ezetimibe), IV (Fenofibrate); match chemical class, target, organ site, and pregnancy safety.',
    ],
  },
  {
    slideNumber: 17,
    sourceExamId: 'exam_3',
    category: 'Antiplatelets',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Consider I (Aspirin), II (Ticlopidine), III (Tirofiban): 5-bullet Consider... battery covering class, prodrug status, reversibility, route, and toxicities.',
    ],
  },
  {
    slideNumber: 18,
    sourceExamId: 'exam_3',
    category: 'Antiplatelets',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Compare and contrast I (Ticagrelor) vs II (Cangrelor): 3-bullet Compare and contrast... (nucleoside vs nucleotide, allosteric vs competitive, active vs inactive metabolite).',
    ],
  },
  {
    slideNumber: 19,
    sourceExamId: 'exam_3',
    category: 'Anticoagulants',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Heparin DEFGH pentasaccharide (critical Unit F 3-O-sulfate) + 4 UFH questions (sequence/linkages, electrostatic ATIII binding, 18-saccharide rule, pregnancy/protamine).',
    ],
  },
  {
    slideNumber: 20,
    sourceExamId: 'exam_3',
    category: 'Anticoagulants',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'LMWH fractionation effects (5 questions) and Fondaparinux properties & reversal (3 questions).',
    ],
  },
  {
    slideNumber: 21,
    sourceExamId: 'exam_3',
    category: 'Anticoagulants',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Warfarin: 4-hydroxycoumarin sodium salt, VKORC1 inhibition, stereoselective R/S-warfarin CYP metabolism, and Vitamin K1/PCC reversal.',
    ],
  },
  {
    slideNumber: 22,
    sourceExamId: 'exam_3',
    category: 'Anticoagulants',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Compare and contrast I (Dabigatran active form) vs II (Rivaroxaban) across 3 bullets (target/conformation, double prodrug vs (5S) chiral active drug, renal vs hepatic clearance).',
    ],
  },
  {
    slideNumber: 23,
    sourceExamId: 'exam_3',
    category: 'Antiarrhythmics',
    hasPrototype: true,
    prototypeNames: ['Quinidine'],
    pdfPrompts: [
      'Quinidine (Prototype, Class IA): 6-question card covering class, electrophysiology, pKa basicity ranking, CYP3A4/CYP2D6, autonomic effects, and cinchonism.',
    ],
  },
  {
    slideNumber: 24,
    sourceExamId: 'exam_3',
    category: 'Antiarrhythmics',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Consider I (Propafenone), II (Lidocaine), III (Disopyramide): rank cardiac Na+ channel affinity (I > III > II) and match Class IA/IB/IC hallmarks.',
    ],
  },
  {
    slideNumber: 25,
    sourceExamId: 'exam_3',
    category: 'Antiarrhythmics',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Amiodarone 4-bullet Consider... card (multi-channel Class III, lipophilicity/t1/2 ~58 days, iodine/pulmonary/corneal toxicities, Dronedarone SAR comparison).',
    ],
  },
  {
    slideNumber: 26,
    sourceExamId: 'exam_3',
    category: 'Heart Failure',
    hasPrototype: true,
    prototypeNames: ['Digoxin'],
    pdfPrompts: [
      'Digoxin (Prototype) 4-question card: Na+/K+-ATPase MOA, aglycone (PD) vs glycone (PK) SAR, renal elimination & Eggerthella lenta gut inactivation, hypokalemia toxicity.',
    ],
  },
  {
    slideNumber: 27,
    sourceExamId: 'exam_3',
    category: 'Heart Failure',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify I (Metoprolol) vs II (Dopamine): structural & mechanistic contrast (aryloxypropanolamine β1-blocker vs catecholethylamine D1/β1/α1 agonist lacking β-OH).',
    ],
  },
  {
    slideNumber: 28,
    sourceExamId: 'exam_3',
    category: 'Heart Failure',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Consider I (Metoprolol) vs II (Dopamine): verbatim 8-statement True/False battery.',
    ],
  },
  {
    slideNumber: 29,
    sourceExamId: 'exam_3',
    category: 'Heart Failure',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Compare and contrast I (Ivabradine) vs II (Milrinone) across 4 bullets (benzazepinone If blocker vs bipyridine PDE3 inodilator, chronotropy vs inotropy, PO vs IV, CYP3A4 vs renal).',
    ],
  },
  {
    slideNumber: 30,
    sourceExamId: 'exam_2',
    category: 'Sympatholytics',
    hasPrototype: true,
    prototypeNames: ['Clonidine'],
    pdfPrompts: [
      'Central alpha-2 agonists: Clonidine (Prototype) ortho-dichlorine pKa/steric twist & Methyldopa LAT1 transport + central two-step bioactivation.',
    ],
  },
  {
    slideNumber: 31,
    sourceExamId: 'exam_3',
    category: 'Antiplatelets',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Consider Clopidogrel: 5-bullet Consider... battery (thienopyridine class, two-step CYP2C19 thiol bioactivation, 85% CES1 ester inactivation, CYP2C19 boxed warning, (S)-stereochemistry).',
    ],
  },
  {
    slideNumber: 32,
    sourceExamId: 'exam_2',
    category: 'RAAS Modifiers',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify RAAS matrix structures I (Valsartan), II (Losartan), III (Lisinopril), IV (Captopril), V (Fosinopril), VI (Olmesartan medoxomil).',
    ],
  },
  {
    slideNumber: 33,
    sourceExamId: 'exam_2',
    category: 'RAAS Modifiers',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify each of the following... 8-item RAAS checklist over structures I–VI (Valsartan, Losartan, Lisinopril, Captopril, Fosinopril, Olmesartan medoxomil).',
    ],
  },
  {
    slideNumber: 34,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify corticosteroids & MRAs A (Hydrocortisone), B (Spironolactone), C (Eplerenone), D (Aldosterone), E (Fludrocortisone).',
    ],
  },
  {
    slideNumber: 35,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Thyroid hormone biosynthesis follicular cell pathway diagram: identify callout steps a (NIS symporter), b (Pendrin), c (TPO), d (Thyroglobulin coupling & colloid storage), e (Endosome / Lysosomal proteolysis), f (MCT8 export), g (TBG / TTR / Albumin plasma binding) and drug targets.',
    ],
  },
  {
    slideNumber: 36,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify & rank Estrogens A–D (Estradiol-3-sulfate, Estriol, Estrone, 17beta-Estradiol) and Androgens/Progestins A–D (Dimethisterone, Testosterone, DHT, Androstenedione).',
    ],
  },
  {
    slideNumber: 37,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify Progestins & Steroid Precursor A–F (6alpha-Methylnorethindrone, Dimethisterone, Pregnenolone, Drospirenone, Norgestimate, Medroxyprogesterone acetate).',
    ],
  },
  {
    slideNumber: 38,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      'Identify mixed 4-steroid set I–IV (Ethinyl estradiol, 6alpha-Methylnorethindrone, Progesterone, Flugestone).',
    ],
  },
  {
    slideNumber: 39,
    sourceExamId: 'exam_4',
    category: 'Endocrine Structures',
    hasPrototype: false,
    prototypeNames: [],
    pdfPrompts: [
      "Identify & rank Thyroid Hormones & 3'-substituted thyronine SAR series A–E (Levothyroxine T4, Liothyronine T3, 3'-Nitro, 3'-Methyl, 3'-Ethyl).",
    ],
  },
];

function st(id: string, document_label: string, slideNumber: number): ChemicalStructure {
  return getFinalExamStructure(id, {
    document_label,
    sourcePageNumber: slideNumber,
  });
}

function slideRef(slideNumber: number): string {
  return `Prototypes & Chemical Structures — MCP II Fall 2026, Slide ${slideNumber}`;
}

function mcq(params: {
  id: number;
  slideNumber: number;
  label?: string;
  title: string;
  category: string;
  questionStem: string;
  options: string[];
  correctIndex: number;
  optionExplanations: string[];
  explanation: string;
  highYieldPearl: string;
  structuresDisplayed?: ChemicalStructure[];
}): AntiplateletQuestion {
  return {
    id: params.id,
    questionNumberLabel: params.label ?? `Slide ${params.slideNumber}`,
    title: params.title,
    category: params.category,
    type: 'multiple-choice',
    questionStem: params.questionStem,
    prompt: params.questionStem,
    options: params.options,
    correctIndex: params.correctIndex,
    correctAnswer: params.options[params.correctIndex],
    optionExplanations: params.optionExplanations,
    overallExplanation: params.explanation,
    explanation: params.explanation,
    highYieldPearl: params.highYieldPearl,
    sourceReference: slideRef(params.slideNumber),
    sourcePageNumber: params.slideNumber,
    ...(params.structuresDisplayed ? { structuresDisplayed: params.structuresDisplayed } : {}),
  };
}

function tfQ(params: {
  id: number;
  slideNumber: number;
  label?: string;
  title: string;
  category: string;
  questionStem: string;
  items: Array<{
    id: string;
    statement: string;
    isCorrect: boolean;
    rationale: string;
    keyPharmacophore?: string;
  }>;
  explanation: string;
  highYieldPearl: string;
  structuresDisplayed?: ChemicalStructure[];
  diagramUrl?: string;
  diagramAlt?: string;
}): AntiplateletQuestion {
  const subStatements: SubStatement[] = params.items.map((item) => ({
    id: item.id,
    statement: item.statement,
    text: item.statement,
    isCorrect: item.isCorrect,
    rationale: item.rationale,
    explanation: item.rationale,
    ...(item.keyPharmacophore ? { keyPharmacophore: item.keyPharmacophore } : {}),
  }));
  return {
    id: params.id,
    questionNumberLabel: params.label ?? `Slide ${params.slideNumber}`,
    title: params.title,
    category: params.category,
    type: 'sub-statements',
    questionStem: params.questionStem,
    prompt: params.questionStem,
    subStatements,
    overallExplanation: params.explanation,
    explanation: params.explanation,
    highYieldPearl: params.highYieldPearl,
    sourceReference: slideRef(params.slideNumber),
    sourcePageNumber: params.slideNumber,
    ...(params.structuresDisplayed ? { structuresDisplayed: params.structuresDisplayed } : {}),
    ...(params.diagramUrl ? { diagramUrl: params.diagramUrl } : {}),
    ...(params.diagramAlt ? { diagramAlt: params.diagramAlt } : {}),
  };
}

function matchQ(params: {
  id: number;
  slideNumber: number;
  label?: string;
  title: string;
  category: string;
  questionStem: string;
  targets: Array<{
    id: string;
    label: string;
    acceptedId: string;
    rationale: string;
    target?: string;
  }>;
  structuresDisplayed: ChemicalStructure[];
  explanation: string;
  highYieldPearl: string;
  diagramUrl?: string;
  diagramAlt?: string;
}): AntiplateletQuestion {
  const matchingTargets: MatchingTarget[] = params.targets.map((t) => ({
    id: t.id,
    label: t.label,
    acceptedStructureIds: [t.acceptedId],
    rationale: t.rationale,
    ...(t.target ? { target: t.target } : {}),
  }));
  return {
    id: params.id,
    questionNumberLabel: params.label ?? `Slide ${params.slideNumber}`,
    title: params.title,
    category: params.category,
    type: 'matching',
    questionStem: params.questionStem,
    prompt: params.questionStem,
    matchingTargets,
    structuresDisplayed: params.structuresDisplayed,
    overallExplanation: params.explanation,
    explanation: params.explanation,
    highYieldPearl: params.highYieldPearl,
    sourceReference: slideRef(params.slideNumber),
    sourcePageNumber: params.slideNumber,
    ...(params.diagramUrl ? { diagramUrl: params.diagramUrl } : {}),
    ...(params.diagramAlt ? { diagramAlt: params.diagramAlt } : {}),
  };
}

function rankQ(params: {
  id: number;
  slideNumber: number;
  label?: string;
  title: string;
  category: string;
  questionStem: string;
  rankingPrompt: string;
  rankingLabels: { top: string; bottom: string };
  items: RankingItem[];
  structuresDisplayed: ChemicalStructure[];
  explanation: string;
  highYieldPearl: string;
}): AntiplateletQuestion {
  return {
    id: params.id,
    questionNumberLabel: params.label ?? `Slide ${params.slideNumber}`,
    title: params.title,
    category: params.category,
    type: 'ranking',
    questionStem: params.questionStem,
    prompt: params.questionStem,
    rankingPrompt: params.rankingPrompt,
    rankingLabels: params.rankingLabels,
    rankingItems: params.items,
    structuresDisplayed: params.structuresDisplayed,
    overallExplanation: params.explanation,
    explanation: params.explanation,
    highYieldPearl: params.highYieldPearl,
    sourceReference: slideRef(params.slideNumber),
    sourcePageNumber: params.slideNumber,
  };
}

function makePage(
  pageNumber: number,
  title: string,
  subtitle: string,
  sections: ReviewSection[]
): ReviewPage {
  return {
    pageNumber,
    pageTitle: `Slide ${pageNumber}: ${title}`,
    title,
    subtitle,
    sections,
  };
}

export const FINAL_EXAM_PAGES: ReviewPage[] = [
  // =========================================================================
  // SLIDE 1: Course Blueprint & Prototype Index (10 High-Yield Prototype MCQs)
  // =========================================================================
  makePage(
    1,
    'Course Blueprint & Prototype Index',
    'High-yield prototype recognition across Exams 1–4 (Slides 1–39)',
    [
      {
        id: 'final_slide_1',
        sectionTitle: 'Prototype Master Index (Exams 1–4)',
        headerNote:
          'Master the 12 core prototype drugs across Respiratory, Diuretics, Sympatholytics, Vasodilators, RAAS, Antiarrhythmics, and Heart Failure.',
        local_structures: [],
        questions: [
          mcq({
            id: 9001,
            slideNumber: 1,
            label: 'Blueprint Q1',
            title: 'Endogenous Glucocorticoid Prototype (Exam 1)',
            category: 'Prototype Recognition',
            questionStem:
              'Which compound serves as the endogenous glucocorticoid prototype against which synthetic anti-inflammatory potency and salt-retaining activity are benchmarked (1x reference)?',
            options: [
              'Fluticasone propionate',
              'Hydrocortisone (Cortisol)',
              'Ciclesonide',
              'Clobetasol propionate',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Fluticasone propionate is a synthetic 17beta-carbothioate soft steroid.',
              'Correct: Hydrocortisone (endogenous cortisol) is the 1x reference glucocorticoid prototype on Slide 3.',
              'Incorrect: Ciclesonide is a synthetic lung-activated cyclic acetal prodrug.',
              'Incorrect: Clobetasol propionate is a superpotent 21-chloro topical steroid.',
            ],
            explanation:
              'Hydrocortisone (cortisol) is the natural glucocorticoid prototype (1x anti-inflammatory, 1x mineralocorticoid) and is inactivated by renal 11beta-HSD2 to cortisone.',
            highYieldPearl: 'Hydrocortisone = Endogenous Glucocorticoid Prototype (Slide 3).',
          }),
          mcq({
            id: 9002,
            slideNumber: 1,
            label: 'Blueprint Q2',
            title: 'Thiazide Diuretic Prototype (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which benzothiadiazine-1,1-dioxide is the 1957 prototype thiazide diuretic featuring an unsaturated 3,4-double bond and an essential 7-sulfonamide?',
            options: [
              'Indapamide',
              'Polythiazide',
              'Chlorothiazide',
              'Metolazone',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Indapamide is a thiazide-like indoline chlorobenzamide.',
              'Incorrect: Polythiazide is a saturated 3,4-dihydro congener (~1000x potency).',
              'Correct: Chlorothiazide is the first-in-class benzothiadiazine-1,1-dioxide prototype (1x potency).',
              'Incorrect: Metolazone is a thiazide-like quinazolinone congener.',
            ],
            explanation:
              'Chlorothiazide is the prototype thiazide diuretic acting at the DCT Na+/Cl- cotransporter (NCC); saturating the 3,4-double bond boosts potency ~10-fold.',
            highYieldPearl: 'Chlorothiazide = Thiazide Diuretic Prototype (Slide 5).',
          }),
          mcq({
            id: 9003,
            slideNumber: 1,
            label: 'Blueprint Q3',
            title: 'High-Ceiling Loop Diuretic Prototype (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which amphoteric 5-sulfamoylanthranilic acid derivative is the prototype high-ceiling loop diuretic acting on TAL NKCC2?',
            options: [
              'Polythiazide',
              'Ethacrynic acid',
              'Triamterene',
              'Furosemide',
            ],
            correctIndex: 3,
            optionExplanations: [
              'Incorrect: Polythiazide is a thiazide diuretic.',
              'Incorrect: Ethacrynic acid is a non-sulfa phenoxyacetic acid Michael acceptor.',
              'Incorrect: Triamterene is a basic pteridine ENaC blocker.',
              'Correct: Furosemide is the prototype sulfamoyl anthranilic acid loop diuretic (Lasix = lasts 6 hours).',
            ],
            explanation:
              'Furosemide combines a C1 carboxylic acid (pKa 3.9), C2 furfurylamino group, C4 chloro, and C5 sulfonamide to produce rapid active OAT secretion and ~20–25% fractional Na+ excretion.',
            highYieldPearl: 'Furosemide = Loop Diuretic Prototype (Slide 6).',
          }),
          mcq({
            id: 9004,
            slideNumber: 1,
            label: 'Blueprint Q4',
            title: 'PCT & Osmotic Diuretic Prototypes (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which pair represents the respective prototypes of carbonic anhydrase inhibitor diuretics and colligative osmotic diuretics?',
            options: [
              'Acetazolamide and Mannitol',
              'Furosemide and Spironolactone',
              'Metolazone and Indapamide',
              'Chlorothiazide and Triamterene',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Acetazolamide is the thiadiazole sulfonamide CA inhibitor prototype, and Mannitol is the neutral hexitol osmotic diuretic prototype.',
              'Incorrect: Furosemide is a loop diuretic; Spironolactone is an MRA.',
              'Incorrect: Both are thiazide-like NCC inhibitors.',
              'Incorrect: Chlorothiazide is a thiazide; Triamterene is an ENaC blocker.',
            ],
            explanation:
              'Slide 7 directly contrasts Acetazolamide (thiadiazole sulfonamide, weak acid, PCT carbonic anhydrase inhibitor) with Mannitol (neutral aliphatic hexitol, IV osmotic diuretic).',
            highYieldPearl: 'Slide 7 Dual Prototypes: Acetazolamide (CA) & Mannitol (Osmotic).',
          }),
          mcq({
            id: 9005,
            slideNumber: 1,
            label: 'Blueprint Q5',
            title: 'Beta-Adrenergic Blocker Prototype (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which highly lipophilic naphthyloxy aryloxypropanolamine is the nonselective beta-blocker prototype exhibiting membrane-stabilizing activity and CNS penetration?',
            options: [
              'Celiprolol',
              'Propranolol',
              'Pindolol',
              'Esmolol',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Celiprolol is a vasodilatory beta-1 blocker with beta-2 partial agonism.',
              'Correct: Propranolol is the prototype nonselective beta-1/beta-2 antagonist.',
              'Incorrect: Pindolol is an indole nonselective blocker with strong ISA.',
              'Incorrect: Esmolol is an ultrashort para-methyl ester beta-1 blocker.',
            ],
            explanation:
              'Propranolol is the classic aryloxypropanolamine prototype; its bicyclic naphthalene ring confers high lipophilicity (BBB entry) and quinidine-like Na+ channel membrane-stabilizing activity.',
            highYieldPearl: 'Propranolol = Beta-Blocker Prototype (Slide 10).',
          }),
          mcq({
            id: 9006,
            slideNumber: 1,
            label: 'Blueprint Q6',
            title: 'Centrally Acting Alpha-2 Agonist Prototype (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which 2-aminoimidazoline derivative with two ortho-chlorines is the centrally acting alpha-2 agonist prototype?',
            options: [
              'Methyldopa',
              'Hydralazine',
              'Clonidine',
              'Minoxidil',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Methyldopa is an amino acid prodrug transported via LAT1.',
              'Incorrect: Hydralazine is a direct arterial vasodilator inactivated by NAT2.',
              'Correct: Clonidine is the prototype direct central alpha-2 agonist (2,6-dichlorophenyl-2-aminoimidazoline).',
              'Incorrect: Minoxidil is a peripheral K_ATP channel opener prodrug.',
            ],
            explanation:
              'Clonidine uses its two ortho-chlorines to lower guanidine pKa (~13.5 -> 8.0) and enforce a perpendicular ring geometry for central alpha-2A receptor activation.',
            highYieldPearl: 'Clonidine = Central Alpha-2 Agonist Prototype (Slide 30).',
          }),
          mcq({
            id: 9007,
            slideNumber: 1,
            label: 'Blueprint Q7',
            title: '1,4-Dihydropyridine CCB Prototype (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which symmetrical dimethyl ester bearing a 2-nitrophenyl group is the prototype 1,4-dihydropyridine L-type calcium channel blocker?',
            options: [
              'Isosorbide dinitrate',
              'Riociguat',
              'Nifedipine',
              'Clevidipine',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Isosorbide dinitrate is an ALDH2-activated organic nitrate.',
              'Incorrect: Riociguat is a pyrazolopyridine sGC stimulator.',
              'Correct: Nifedipine is the prototype 1,4-DHP calcium channel blocker.',
              'Incorrect: Clevidipine is an ultrashort IV butyryloxymethyl double-ester soft DHP.',
            ],
            explanation:
              'Nifedipine establishes the 1,4-DHP SAR: mandatory unsubstituted N1-H, puckered boat ring, orthogonal 4-aryl substituent (-NO2), and mandatory C3/C5 diesters.',
            highYieldPearl: 'Nifedipine = 1,4-DHP Calcium Channel Blocker Prototype (Slide 12).',
          }),
          mcq({
            id: 9008,
            slideNumber: 1,
            label: 'Blueprint Q8',
            title: 'ACE Inhibitor & ARB Prototypes (Exam 2)',
            category: 'Prototype Recognition',
            questionStem:
              'Which pair correctly identifies the sulfhydryl ACE inhibitor prototype and the biphenylmethyl imidazole ARB prototype?',
            options: [
              'Captopril and Losartan',
              'Benazepril and Eprosartan',
              'Lisinopril and Valsartan',
              'Fosinopril and Candesartan cilexetil',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Captopril (Slide 14) is the sulfhydryl ACEI prototype; Losartan (Slide 15) is the imidazole biphenyltetrazole ARB prototype.',
              'Incorrect: Benazepril is a benzazepine ACEI; Eprosartan is a non-biphenyl ARB.',
              'Incorrect: Lisinopril is the lysine di-zwitterion ACEI; Valsartan is an acyclic L-valine ARB.',
              'Incorrect: Both are prodrug congeners rather than prototypes.',
            ],
            explanation:
              'Captopril (active sulfhydryl L-proline peptidomimetic) and Losartan (oxidized by CYP2C9 to insurmountable EXP3174) are the foundational RAAS prototypes.',
            highYieldPearl: 'Captopril = ACEI Prototype (Slide 14); Losartan = ARB Prototype (Slide 15).',
          }),
          mcq({
            id: 9009,
            slideNumber: 1,
            label: 'Blueprint Q9',
            title: 'Class IA Antiarrhythmic Prototype (Exam 3)',
            category: 'Prototype Recognition',
            questionStem:
              'Which Cinchona quinoline alkaloid diastereomer with 4 chiral centers is the Class IA antiarrhythmic prototype associated with cinchonism?',
            options: [
              'Propafenone',
              'Quinidine',
              'Lidocaine',
              'Amiodarone',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Propafenone is a Class IC phenoxypropanolamine.',
              'Correct: Quinidine is the Class IA antiarrhythmic prototype (Nav1.5 + IKr blocker).',
              'Incorrect: Lidocaine is a Class IB xylene amide.',
              'Incorrect: Amiodarone is a Class III diiodinated benzofuran.',
            ],
            explanation:
              'Quinidine blocks both Nav1.5 (slowing Phase 0) and IKr (prolonging APD/QT -> TdP), inhibits CYP2D6, and causes cinchonism.',
            highYieldPearl: 'Quinidine = Class IA Antiarrhythmic Prototype (Slide 23).',
          }),
          mcq({
            id: 9010,
            slideNumber: 1,
            label: 'Blueprint Q10',
            title: 'Cardiac Glycoside Prototype (Exam 3)',
            category: 'Prototype Recognition',
            questionStem:
              'Which U-shaped cis/trans/cis cardiotonic steroid bearing a C17-beta unsaturated lactone and trisaccharide glycone is the positive inotropic heart failure prototype?',
            options: [
              'Ivabradine',
              'Dopamine',
              'Digoxin',
              'Milrinone',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Ivabradine is a benzazepinone If channel blocker.',
              'Incorrect: Dopamine is an endogenous catecholethylamine.',
              'Correct: Digoxin is the cardiac glycoside prototype inhibiting myocardial Na+/K+-ATPase.',
              'Incorrect: Milrinone is a bipyridine PDE3 inhibitor.',
            ],
            explanation:
              'Digoxin pairs an aglycone (PD Na+/K+-ATPase binding) with a tridigitoxose glycone (PK half-life 36–48h) and is cleared ~60–80% renally unchanged.',
            highYieldPearl: 'Digoxin = Cardiac Glycoside Heart Failure Prototype (Slide 26).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 2 (Exam 1): Respiratory Drugs I — Corticosteroids I–VI
  // =========================================================================
  makePage(
    2,
    'Respiratory Drugs I: Corticosteroid Structures I–VI',
    'Formulation chemistry, ester/acetal prodrugs, soft steroids & parenteral salts',
    [
      {
        id: 'final_slide_2',
        sectionTitle: 'Corticosteroids I–VI Identification & Formulation Design',
        block_instructions:
          'Examine Respiratory Corticosteroids I–VI to match each structure to its formulation strategy, prodrug status, and SAR hallmark.',
        local_structures: [
          st('betamethasone_17_propionate', 'I', 2),
          st('beclomethasone_dipropionate', 'II', 2),
          st('fluticasone_propionate', 'III', 2),
          st('hydrocortisone_sodium_phosphate', 'IV', 2),
          st('ciclesonide', 'V', 2),
          st('clobetasol_propionate', 'VI', 2),
        ],
        questions: [
          matchQ({
            id: 9011,
            slideNumber: 2,
            label: 'Slide 2 · Q1',
            title: 'Match Corticosteroids I–VI to Formulation & Prodrug Class',
            category: 'Respiratory Drugs',
            questionStem:
              'Match each corticosteroid structure (I–VI) to its distinguishing functional group and formulation property:',
            structuresDisplayed: [
              st('betamethasone_17_propionate', 'I', 2),
              st('beclomethasone_dipropionate', 'II', 2),
              st('fluticasone_propionate', 'III', 2),
              st('hydrocortisone_sodium_phosphate', 'IV', 2),
              st('ciclesonide', 'V', 2),
              st('clobetasol_propionate', 'VI', 2),
            ],
            targets: [
              {
                id: 'a',
                label: 'C21-isobutyrate & 16,17-cyclic acetal inhaled prodrug activated locally in lung',
                acceptedId: 'ciclesonide',
                rationale:
                  'Structure V (Ciclesonide) is cleaved by pulmonary carboxylesterases in the airways to active des-ciclesonide.',
              },
              {
                id: 'b',
                label: '17beta-Carbothioate fluoromethyl soft steroid inactivated rapidly by CYP3A4',
                acceptedId: 'fluticasone_propionate',
                rationale:
                  'Structure III (Fluticasone propionate) uses a 17beta-S-CH2F carbothioate ester for rapid first-pass hepatic inactivation (<1% oral bioavailability).',
              },
              {
                id: 'c',
                label: 'Super-potent 21-chloro 17-propionate topical corticosteroid (lacks 21-OH)',
                acceptedId: 'clobetasol_propionate',
                rationale:
                  'Structure VI (Clobetasol propionate) replaces the C21-OH with chlorine on a 9alpha-F/16beta-Me scaffold, producing super-high potency.',
              },
              {
                id: 'd',
                label: 'Active 17alpha-propionate monoester with free 21-OH, 9alpha-F, and 16beta-methyl',
                acceptedId: 'betamethasone_17_propionate',
                rationale:
                  'Structure I (Betamethasone 17-propionate) is the active 17-monoester retaining a free C21-OH after 21-deacylation.',
              },
              {
                id: 'e',
                label: '9alpha-Chloro 17alpha,21-dipropionate lipophilic inhaled diester prodrug',
                acceptedId: 'beclomethasone_dipropionate',
                rationale:
                  'Structure II (Beclomethasone dipropionate) is hydrolyzed by lung esterases at C21 to active 17-BMP (25x GR affinity).',
              },
              {
                id: 'f',
                label: 'Water-soluble C21 sodium phosphate ester salt for emergency IV bolus injection',
                acceptedId: 'hydrocortisone_sodium_phosphate',
                rationale:
                  'Structure IV (Hydrocortisone sodium phosphate) carries a dianionic C21 phosphate salt conferring high water solubility for IV use.',
              },
            ],
            explanation:
              'I = Betamethasone 17-propionate; II = Beclomethasone dipropionate; III = Fluticasone propionate; IV = Hydrocortisone sodium phosphate; V = Ciclesonide; VI = Clobetasol propionate.',
            highYieldPearl:
              'C21-Cl = Clobetasol (VI); C21-Phosphate = IV Hydrocortisone Na phosphate; 17beta-S-CH2F = III Fluticasone soft steroid; 16,17-acetal + C21-isobutyrate = V Ciclesonide.',
          }),
          mcq({
            id: 9012,
            slideNumber: 2,
            label: 'Slide 2 · Q2',
            title: 'Structural Distinction: Structure I vs Structure VI vs Structure IV',
            category: 'Respiratory Drugs',
            questionStem:
              'Which structure among I–VI is specifically water-soluble for IV emergency use, and which structural feature distinguishes VI from I?',
            options: [
              'Structure V is water-soluble for IV use; Structure VI contains a C21-succinate salt',
              'Structure II is water-soluble for IV use; Structure VI has a 17beta-carbothioate ester',
              'Structure III is water-soluble for IV use; Structure VI lacks 9alpha-fluorination',
              'Structure IV (C21 sodium phosphate ester) is water-soluble for IV use; Structure VI replaces the 21-OH of Structure I with a 21-chloro substituent',
            ],
            correctIndex: 3,
            optionExplanations: [
              'Incorrect: Structure V (Ciclesonide) is a lipophilic inhaled cyclic acetal prodrug.',
              'Incorrect: Structure II (BDP) is a lipophilic inhaled diester.',
              'Incorrect: Structure III (Fluticasone) is a lipophilic soft steroid; Structure VI retains 9alpha-F.',
              'Correct: Structure IV (Hydrocortisone sodium phosphate) is an ionic IV prodrug salt, whereas Structure VI (Clobetasol propionate) swaps the 21-OH of Structure I (Betamethasone 17-propionate) for 21-Cl.',
            ],
            explanation:
              'Comparing I and VI highlights the C21 position: Structure I retains a free C21-OH (Betamethasone 17-propionate), whereas Structure VI replaces C21-OH with C21-Cl (Clobetasol propionate) for maximal topical potency. Structure IV ionizes at C21 phosphate for IV delivery.',
            highYieldPearl:
              'C21 determines route & potency: C21-phosphate/succinate = IV water-soluble; C21-propionate/isobutyrate = lipophilic inhaled; C21-Cl = superpotent topical.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 3 (Exam 1): Respiratory Drugs II — Hydrocortisone & Biotransformations
  // =========================================================================
  makePage(
    3,
    'Respiratory Drugs II: Hydrocortisone Prototype & Biotransformations',
    'Lung esterase activation, hepatic 11beta-HSD1 reduction & CYP3A4 soft-steroid inactivation',
    [
      {
        id: 'final_slide_3',
        sectionTitle: 'Hydrocortisone Prototype & Corticosteroid Metabolic Activation/Inactivation',
        block_instructions:
          'Review Hydrocortisone (Prototype) alongside Beclomethasone dipropionate (lung activation), Prednisone (liver 11beta-HSD1 activation), and Fluticasone propionate (blood/hepatic inactivation).',
        local_structures: [
          st('hydrocortisone', 'Prototype', 3),
          st('beclomethasone_dipropionate', 'I', 3),
          st('prednisone', 'II', 3),
          st('fluticasone_propionate', 'III', 3),
        ],
        questions: [
          mcq({
            id: 9013,
            slideNumber: 3,
            label: 'Slide 3 · Q1',
            title: 'Site-Specific Corticosteroid Biotransformations',
            category: 'Respiratory Drugs',
            questionStem:
              'Which statement accurately describes the metabolic activation or inactivation of Structures I, II, and III relative to the Prototype (Hydrocortisone)?',
            options: [
              'I (Beclomethasone dipropionate) is activated in the lung by esterases to 17-BMP (25x GR affinity); II (Prednisone) is reduced in the liver by 11beta-HSD1 to prednisolone; III (Fluticasone propionate) is inactivated by CYP3A4 cleavage of its 17beta-carbothioate ester',
              'All three compounds are active parent drugs requiring zero enzymatic conversion',
              'Hydrocortisone (Prototype) lacks mineralocorticoid activity due to a 16beta-methyl substituent',
              'I is inactivated in the lung; II is activated by renal 11beta-HSD2 oxidation; III is bioactivated in blood to an active acid',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: BDP undergoes lung C21 de-esterification to active 17-BMP; Prednisone (11-keto) undergoes hepatic 11beta-HSD1 reduction to 11beta-OH prednisolone; Fluticasone propionate undergoes rapid CYP3A4 carbothioate hydrolysis to an inactive 17beta-carboxylic acid.',
              'Incorrect: BDP and Prednisone are prodrugs requiring bioactivation.',
              'Incorrect: Hydrocortisone lacks C16 substitution and retains equal (1x) mineralocorticoid and glucocorticoid potency.',
              'Incorrect: All three metabolic directions are reversed.',
            ],
            explanation:
              'Slide 3 illustrates the three signature corticosteroid biotransformations: (1) airway esterase bioactivation of BDP -> 17-BMP; (2) hepatic 11beta-HSD1 reduction of Prednisone (11-keto) -> Prednisolone (11beta-OH); and (3) rapid CYP3A4 soft-drug inactivation of Fluticasone propionate -> inactive 17beta-carboxylic acid.',
            highYieldPearl:
              'Lung activation = BDP -> 17-BMP; Liver 11beta-HSD1 activation = Prednisone -> Prednisolone; Blood/liver soft inactivation = Fluticasone -> 17beta-acid.',
          }),
          tfQ({
            id: 9014,
            slideNumber: 3,
            label: 'Slide 3 · Q2',
            title: 'Hydrocortisone Prototype & Steroid SAR Check',
            category: 'Respiratory Drugs',
            questionStem:
              'Evaluate each statement regarding Hydrocortisone (Prototype) and the respiratory corticosteroid biotransformations:',
            items: [
              {
                id: 'a',
                statement:
                  'Hydrocortisone possesses both glucocorticoid (1x) and mineralocorticoid (1x) activity and is protected from inappropriate renal MR activation by 11beta-HSD2.',
                isCorrect: true,
                rationale:
                  'True: Renal cortical collecting duct 11beta-HSD2 oxidizes hydrocortisone (11beta-OH) to inactive cortisone (11-keto).',
              },
              {
                id: 'b',
                statement:
                  'An 11beta-hydroxyl group (rather than an 11-ketone) is strictly required for direct glucocorticoid receptor binding.',
                isCorrect: true,
                rationale:
                  'True: That is why 11-keto steroids like cortisone and prednisone (II) are inactive prodrugs until reduced by hepatic 11beta-HSD1.',
              },
              {
                id: 'c',
                statement:
                  'Introducing a Delta-1,2 double bond (as in Prednisone/Prednisolone) increases anti-inflammatory potency and slows Ring A metabolic reduction.',
                isCorrect: true,
                rationale:
                  'True: Flattening Ring A via 1-dehydrogenation enhances GR binding and sterically hinders 5alpha/5beta-reductases.',
              },
              {
                id: 'd',
                statement:
                  'Fluticasone propionate (III) produces an active 17beta-carboxylic acid metabolite with prolonged systemic HPA suppression.',
                isCorrect: false,
                rationale:
                  'False: The 17beta-carboxylic acid metabolite of fluticasone is pharmacologically INACTIVE, which is the essence of soft-steroid design.',
              },
            ],
            explanation:
              '11beta-OH is mandatory for GR activity; Delta-1 flattens Ring A for higher potency and longer half-life; soft steroids rapidly yield inactive 17beta-carboxylic acids upon systemic entry.',
            highYieldPearl:
              '11-keto (Prednisone/Cortisone) = inactive prodrug; 11beta-OH (Prednisolone/Hydrocortisone) = active drug.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 4 (Exam 1): Respiratory Drugs III — 3 Paired Drug A vs Drug B
  // =========================================================================
  makePage(
    4,
    'Respiratory Drugs III: Paired Drug A vs Drug B Comparisons',
    'Theophylline/Roflumilast, Tiotropium/Pirbuterol & Beclomethasone Dipropionate/Hydrocortisone Sodium Succinate',
    [
      {
        id: 'final_slide_4_pair1',
        sectionTitle: 'Pair 1: Theophylline (Drug A) vs Roflumilast (Drug B)',
        block_instructions:
          'Compare Drug A (Theophylline) and Drug B (Roflumilast) across chemical class, bronchodilation, asthma vs COPD indication, and CYP1A2 metabolism.',
        local_structures: [
          st('theophylline', 'Drug A', 4),
          st('roflumilast', 'Drug B', 4),
        ],
        questions: [
          tfQ({
            id: 9015,
            slideNumber: 4,
            label: 'Slide 4 · Pair 1',
            title: 'Theophylline (Drug A) vs Roflumilast (Drug B)',
            category: 'Respiratory Drugs',
            questionStem:
              'Evaluate the 5 comparative True/False statements for Drug A (Theophylline) and Drug B (Roflumilast):',
            structuresDisplayed: [
              st('theophylline', 'Drug A', 4),
              st('roflumilast', 'Drug B', 4),
            ],
            items: [
              {
                id: 'a',
                statement: 'Drug A is a methylxanthine whereas Drug B is a dichloropyridine-benzamide derivative.',
                isCorrect: true,
                rationale: 'True: Theophylline is 1,3-dimethylxanthine; Roflumilast is a 3,5-dichloropyridine-4-carboxamide.',
              },
              {
                id: 'b',
                statement: 'The two drugs are bronchodilators.',
                isCorrect: false,
                rationale:
                  'False: Drug A (Theophylline) is a bronchodilator, whereas Drug B (Roflumilast) is a selective PDE4 anti-inflammatory agent with NO bronchodilator activity.',
              },
              {
                id: 'c',
                statement: 'Drug A is an antimuscarinic agent whereas Drug B is a beta-2 agonist.',
                isCorrect: false,
                rationale:
                  'False: Drug A is a nonselective PDE inhibitor / adenosine antagonist; Drug B is a selective PDE4 inhibitor.',
              },
              {
                id: 'd',
                statement: 'The two drugs can be used in the management of asthma.',
                isCorrect: false,
                rationale:
                  'False: Roflumilast (Drug B) is indicated exclusively for severe COPD with chronic bronchitis, NOT asthma.',
              },
              {
                id: 'e',
                statement: 'The two drugs are metabolized by CYP1A2 resulting in more active and long-acting metabolites.',
                isCorrect: false,
                rationale:
                  'False: Theophylline is cleared by CYP1A2 to inactive metabolites (1,3-dimethyluric acid / methylxanthines); only Roflumilast forms an active N-oxide metabolite via CYP3A4/1A2.',
              },
            ],
            explanation:
              'Theophylline is an oral methylxanthine bronchodilator metabolized to inactive products via CYP1A2. Roflumilast is an oral selective PDE4 anti-inflammatory agent (NOT a bronchodilator) used in severe COPD.',
            highYieldPearl: 'Roflumilast = selective PDE4 anti-inflammatory for severe COPD (NOT a bronchodilator).',
          }),
        ],
      },
      {
        id: 'final_slide_4_pair2',
        sectionTitle: 'Pair 2: Tiotropium (Drug A) vs Pirbuterol (Drug B)',
        block_instructions:
          'Compare Drug A (Tiotropium) and Drug B (Pirbuterol) across chemical class, bronchodilator target, clinical use, and hepatic metabolism.',
        local_structures: [
          st('tiotropium', 'Drug A', 4),
          st('pirbuterol', 'Drug B', 4),
        ],
        questions: [
          tfQ({
            id: 9016,
            slideNumber: 4,
            label: 'Slide 4 · Pair 2',
            title: 'Tiotropium (Drug A) vs Pirbuterol (Drug B)',
            category: 'Respiratory Drugs',
            questionStem:
              'Evaluate the 5 comparative True/False statements for Drug A (Tiotropium) and Drug B (Pirbuterol):',
            structuresDisplayed: [
              st('tiotropium', 'Drug A', 4),
              st('pirbuterol', 'Drug B', 4),
            ],
            items: [
              {
                id: 'a',
                statement: 'Drug A is an amino-ester whereas Drug B is a pyridine-ethanolamine (phenylethanolamine bioisostere).',
                isCorrect: true,
                rationale: 'True: Tiotropium is a quaternary scopine dithienylglycolate ester; Pirbuterol is a pyridine-ethanolamine SABA.',
              },
              {
                id: 'b',
                statement: 'Drug A is a bronchodilator whereas Drug B is a glucocorticoid agonist.',
                isCorrect: false,
                rationale: 'False: Both are bronchodilators (M3 LAMA vs beta-2 SABA).',
              },
              {
                id: 'c',
                statement: 'Drug A is an antimuscarinic agent whereas Drug B is a beta-2 agonist.',
                isCorrect: true,
                rationale: 'True: Tiotropium blocks M3 muscarinic receptors; Pirbuterol activates beta-2 adrenoceptors.',
              },
              {
                id: 'd',
                statement: 'The two drugs can be used in the management of asthma and/or COPD.',
                isCorrect: true,
                rationale: 'True: Both bronchodilators treat obstructive airway disease (asthma/COPD).',
              },
              {
                id: 'e',
                statement: 'The two drugs are used via oral inhalation and metabolized extensively by hepatic CYP enzymes.',
                isCorrect: false,
                rationale:
                  'False: Although inhaled, Tiotropium (quaternary cation) is largely excreted unchanged renally with minimal CYP metabolism, and Pirbuterol undergoes sulfate conjugation.',
              },
            ],
            explanation:
              'Tiotropium (quaternary ammonium LAMA, kinetic M3 selectivity, minimal oral absorption) vs Pirbuterol (pyridine bioisostere SABA resisting COMT). Both are inhaled bronchodilators.',
            highYieldPearl: 'Tiotropium = quaternary ammonium LAMA (M3 antagonist); Pirbuterol = COMT-resistant pyridine SABA.',
          }),
        ],
      },
      {
        id: 'final_slide_4_pair3',
        sectionTitle: 'Pair 3: Beclomethasone Dipropionate (Drug A) vs Hydrocortisone Sodium Succinate (Drug B)',
        block_instructions:
          'Compare Drug A (Beclomethasone dipropionate) and Drug B (Hydrocortisone sodium succinate) across steroid class, salt retention, route, duration, and formulation design.',
        local_structures: [
          st('beclomethasone_dipropionate', 'Drug A', 4),
          st('hydrocortisone_sodium_succinate', 'Drug B', 4),
        ],
        questions: [
          tfQ({
            id: 9017,
            slideNumber: 4,
            label: 'Slide 4 · Pair 3',
            title: 'Beclomethasone Dipropionate (Drug A) vs Hydrocortisone Sodium Succinate (Drug B)',
            category: 'Respiratory Drugs',
            questionStem:
              'Evaluate the 10 comparative True/False statements for Drug A (Beclomethasone dipropionate) and Drug B (Hydrocortisone sodium succinate):',
            structuresDisplayed: [
              st('beclomethasone_dipropionate', 'Drug A', 4),
              st('hydrocortisone_sodium_succinate', 'Drug B', 4),
            ],
            items: [
              {
                id: 'a',
                statement: 'Drug A is a glucocorticoid whereas Drug B is a mineralocorticoid.',
                isCorrect: false,
                rationale: 'False: Both are glucocorticoids (Drug B is a water-soluble ester salt of cortisol).',
              },
              {
                id: 'b',
                statement: 'The two drugs are adrenocorticoids.',
                isCorrect: true,
                rationale: 'True: Both belong to the adrenocorticosteroid class.',
              },
              {
                id: 'c',
                statement: 'The two drugs are glucocorticoid receptor agonists (hydrocortisone-like).',
                isCorrect: true,
                rationale: 'True: Both bind and activate intracellular GR (Drug A via active 17-BMP; Drug B via free hydrocortisone).',
              },
              {
                id: 'd',
                statement: 'The two drugs are anti-inflammatory.',
                isCorrect: true,
                rationale: 'True: Both suppress NF-kappaB / AP-1 cytokine transcription and induce Annexin A1.',
              },
              {
                id: 'e',
                statement: 'The two drugs exhibit strong salt-retaining properties.',
                isCorrect: false,
                rationale: 'False: Drug A has virtually zero MR activity due to its 16beta-methyl substituent.',
              },
              {
                id: 'f',
                statement: 'Drug A is more active than Drug B.',
                isCorrect: true,
                rationale: 'True: BDP / 17-BMP has far higher GR affinity and topical anti-inflammatory potency than hydrocortisone.',
              },
              {
                id: 'g',
                statement: 'Drug A can be used via inhalation whereas Drug B is used parenterally via IV.',
                isCorrect: true,
                rationale: 'True: Lipophilic diester BDP is inhaled for maintenance; water-soluble hemisuccinate sodium salt is given IV for acute exacerbations.',
              },
              {
                id: 'h',
                statement: 'Drug A has a longer duration of action than Drug B.',
                isCorrect: true,
                rationale: 'True: Inhaled BDP persists 12–24h locally in airway tissues vs 8–12h for IV hydrocortisone.',
              },
              {
                id: 'i',
                statement: 'The two drugs can be used in the management of asthma and/or COPD.',
                isCorrect: true,
                rationale: 'True: Drug A for chronic control; Drug B for emergency status asthmaticus / acute exacerbations.',
              },
              {
                id: 'j',
                statement: 'Drug A is a diester lipophilic prodrug whereas Drug B is a locally acting soft steroid.',
                isCorrect: false,
                rationale: 'False: Drug B is a water-soluble IV prodrug salt, NOT a locally acting soft steroid (Fluticasone is a soft steroid).',
              },
            ],
            explanation:
              'BDP is an inhaled lipophilic diester prodrug (long airway retention, 16beta-Me eliminates MR salt retention). Hydrocortisone sodium succinate is a water-soluble C21 carboxylate salt prodrug for emergency IV injection.',
            highYieldPearl: 'BDP = Inhaled lipophilic diester prodrug; Hydrocortisone Na succinate = IV water-soluble emergency prodrug.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 5 (Exam 2): Diuretics I — Chlorothiazide (Prototype), Metolazone, Indapamide
  // =========================================================================
  makePage(
    5,
    'Diuretics I: Thiazide & Thiazide-Like Diuretics',
    'Chlorothiazide (Prototype), Metolazone & Indapamide SAR',
    [
      {
        id: 'final_slide_5',
        sectionTitle: 'Thiazides & Thiazide-Like Structures I–III',
        block_instructions:
          'Identify Structures I–III and contrast benzothiadiazine vs quinazolinone vs indoline benzamide scaffolds.',
        local_structures: [
          st('chlorothiazide', 'I (Prototype)', 5),
          st('metolazone', 'II', 5),
          st('indapamide', 'III', 5),
        ],
        questions: [
          matchQ({
            id: 9018,
            slideNumber: 5,
            label: 'Slide 5 · Q1',
            title: 'Identify Diuretics I–III (Thiazide & Thiazide-Like)',
            category: 'Diuretics',
            questionStem: 'Match each diuretic structure (I–III) to its chemical scaffold and clinical distinction:',
            structuresDisplayed: [
              st('chlorothiazide', 'I (Prototype)', 5),
              st('metolazone', 'II', 5),
              st('indapamide', 'III', 5),
            ],
            targets: [
              {
                id: 'a',
                label: 'Lipophilic methylindoline chlorobenzamide (lacks thiadiazine ring) with direct vasodilatory Ca2+ blockade',
                acceptedId: 'indapamide',
                rationale: 'Structure III (Indapamide) lacks the benzothiadiazine heterocycle entirely, proving the bicyclic core is non-essential.',
              },
              {
                id: 'b',
                label: 'Prototype benzothiadiazine-1,1-dioxide with unsaturated 3,4-double bond (1x potency)',
                acceptedId: 'chlorothiazide',
                rationale: 'Structure I (Chlorothiazide) is the 1957 prototype thiazide with a 6-Cl, 7-sulfonamide, and 3,4-ene.',
              },
              {
                id: 'c',
                label: 'Quinazolinone thiazide-like diuretic (1-C=O replaces 1-SO2) effective even at low GFR',
                acceptedId: 'metolazone',
                rationale: 'Structure II (Metolazone) is a tetrahydroquinazolin-4-one that maintains efficacy when GFR < 30 mL/min.',
              },
            ],
            explanation:
              'I = Chlorothiazide (Prototype benzothiadiazine); II = Metolazone (quinazolinone); III = Indapamide (indoline chlorobenzamide). All retain the essential unsubstituted sulfonamide and ortho-chloro EWG to block DCT NCC.',
            highYieldPearl: 'Thiazide pharmacophore requires the free sulfonamide + adjacent EWG (-Cl); the benzothiadiazine ring itself is NOT mandatory (Indapamide).',
          }),
          mcq({
            id: 9019,
            slideNumber: 5,
            label: 'Slide 5 · Q2',
            title: 'Mechanism & Site of Action of Structures I–III',
            category: 'Diuretics',
            questionStem:
              'All three drugs (I–III) inhibit which transporter, at which nephron segment, and with what effect on urinary Ca2+ excretion?',
            options: [
              'Block ENaC in the collecting duct, causing hyperkalemia',
              'Inhibit NCC (Na+/Cl- cotransporter) in the early distal convoluted tubule (DCT), decreasing urinary Ca2+ excretion (useful in calcium nephrolithiasis)',
              'Inhibit carbonic anhydrase in the proximal tubule as primary mechanism',
              'Inhibit NKCC2 in the thick ascending limb, increasing urinary Ca2+ excretion',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: ENaC blockade is the mechanism of triamterene/amiloride.',
              'Correct: Thiazides and thiazide-like drugs block DCT NCC (~5–8% filtered Na+), enhancing basolateral Na+/Ca2+ exchange and lowering urinary calcium.',
              'Incorrect: Weak CA inhibition is secondary; primary mechanism is NCC blockade.',
              'Incorrect: Loop diuretics inhibit NKCC2 and promote hypercalciuria.',
            ],
            explanation:
              'Structures I–III share DCT NCC inhibition (~5–8% Na+ excretion) and conserve calcium while wasting K+ and Mg2+.',
            highYieldPearl: 'DCT NCC blockers conserve Ca2+ and risk hypokalemia, hyperuricemia, and hyperglycemia.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 6 (Exam 2): Diuretics II — Triamterene, Furosemide (Prototype), Polythiazide
  // =========================================================================
  makePage(
    6,
    'Diuretics II: Triamterene, Furosemide (Prototype) & Polythiazide',
    'Acid/base classification, nephron targeting, and maximal diuretic efficacy',
    [
      {
        id: 'final_slide_6',
        sectionTitle: 'Cross-Class Diuretics I–III',
        block_instructions:
          'Identify Structures I–III and evaluate acid-base character, transporter selectivity, and potency SAR.',
        local_structures: [
          st('triamterene', 'I', 6),
          st('furosemide', 'II (Prototype)', 6),
          st('polythiazide', 'III', 6),
        ],
        questions: [
          matchQ({
            id: 9020,
            slideNumber: 6,
            label: 'Slide 6 · Q1',
            title: 'Identify Cross-Class Diuretics I–III',
            category: 'Diuretics',
            questionStem: 'Match each diuretic structure (I–III) to its chemical class, acid-base nature, and target:',
            structuresDisplayed: [
              st('triamterene', 'I', 6),
              st('furosemide', 'II (Prototype)', 6),
              st('polythiazide', 'III', 6),
            ],
            targets: [
              {
                id: 'a',
                label: 'Amphoteric 5-sulfamoyl anthranilic acid loop prototype blocking TAL NKCC2 (~20–25% Na+)',
                acceptedId: 'furosemide',
                rationale: 'Structure II (Furosemide) has a C1-COOH (pKa 3.9) and C2-furfurylamino amine, secreted by OATs.',
              },
              {
                id: 'b',
                label: 'Weakly acidic 3,4-dihydrobenzothiadiazine (~1000x Chlorothiazide; N2-Me & C3-CH2SCH2CF3)',
                acceptedId: 'polythiazide',
                rationale: 'Structure III (Polythiazide) maximizes thiazide lipophilicity and potency (~24–36h duration) via 3,4-saturation + C3 haloalkylthio + N2-methyl.',
              },
              {
                id: 'c',
                label: 'Basic 6-phenylpteridine-triamine (pKa 6.2) blocking collecting duct ENaC (K+-sparing)',
                acceptedId: 'triamterene',
                rationale: 'Structure I (Triamterene) is a basic pteridine direct ENaC pore blocker (~2–3% Na+ excretion).',
              },
            ],
            explanation:
              'I = Triamterene (Basic, ENaC, ~2–3% efficacy); II = Furosemide (Acidic/Amphoteric, NKCC2, ~20–25% efficacy); III = Polythiazide (Weakly acidic, NCC, ~5–8% efficacy, ~1000x chlorothiazide).',
            highYieldPearl: 'Efficacy order: Furosemide (II, 20–25%) >> Polythiazide (III, 5–8%) > Triamterene (I, 2–3%).',
          }),
          mcq({
            id: 9021,
            slideNumber: 6,
            label: 'Slide 6 · Q2',
            title: 'Potassium Balance & Rational Combination',
            category: 'Diuretics',
            questionStem:
              'Which structure above can be combined with Structure III to prevent hypokalemia, and which structure carries a severe sulfa cross-reactivity risk?',
            options: [
              'Structure II prevents hypokalemia when combined with III; only I contains a sulfonamide',
              'None of I–III alter serum potassium levels',
              'Structure I prevents hypokalemia when combined with III; both II and III contain aromatic sulfonamide groups',
              'Structure III prevents hypokalemia when combined with II; none contain a sulfonamide',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Furosemide causes severe K+ wasting, and Triamterene lacks a sulfonamide.',
              'Incorrect: I raises K+, while II and III lower K+.',
              'Correct: Triamterene (I) spares K+ by blocking ENaC, offsetting thiazide (III) kaliuresis; Furosemide (II) and Polythiazide (III) are both sulfonamides.',
              'Incorrect: Both II and III waste K+ and carry sulfonamide moieties.',
            ],
            explanation:
              'Potassium-sparing Triamterene (I, non-sulfa basic pteridine) is paired with thiazides (e.g. HCTZ/polythiazide) to prevent hypokalemia, whereas II and III are sulfonamides.',
            highYieldPearl: 'Triamterene (I) = non-sulfa K+-sparing ENaC blocker; Furosemide (II) & Polythiazide (III) = sulfonamides.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 7 (Exam 2): Diuretics III — Acetazolamide vs Mannitol (5-Bullet Compare & Contrast)
  // =========================================================================
  makePage(
    7,
    'Diuretics III: Acetazolamide vs Mannitol (Compare & Contrast)',
    'Both Prototypes — 5-point structural, mechanistic, PK, and sulfa-allergy comparison',
    [
      {
        id: 'final_slide_7',
        sectionTitle: 'Acetazolamide (Prototype) vs Mannitol (Prototype)',
        block_instructions:
          'Compare and contrast Acetazolamide (Prototype) and Mannitol (Prototype) across all 5 high-yield dimensions.',
        local_structures: [
          st('acetazolamide', 'I (Prototype)', 7),
          st('mannitol', 'II (Prototype)', 7),
        ],
        questions: [
          tfQ({
            id: 9022,
            slideNumber: 7,
            label: 'Slide 7 · Q1',
            title: 'Compare & Contrast: Acetazolamide (I) vs Mannitol (II)',
            category: 'Diuretics',
            questionStem:
              'Evaluate the 5-bullet Compare & Contrast battery for Acetazolamide (I, Prototype) and Mannitol (II, Prototype):',
            structuresDisplayed: [
              st('acetazolamide', 'I (Prototype)', 7),
              st('mannitol', 'II (Prototype)', 7),
            ],
            items: [
              {
                id: 'a',
                statement:
                  'Chemical Class & Acid-Base: I is a weakly acidic thiadiazole sulfonamide (pKa ~7.2), whereas II is a neutral acyclic 6-carbon polyalcohol (hexitol).',
                isCorrect: true,
                rationale:
                  'True: Acetazolamide bears an acidic -SO2NH2 activated by the electron-withdrawing 1,3,4-thiadiazole ring; Mannitol has six neutral aliphatic -OH groups.',
              },
              {
                id: 'b',
                statement:
                  'Mechanism of Action: I inhibits carbonic anhydrase (Zn2+-dependent enzyme) in the PCT, whereas II acts colligatively as a non-reabsorbable osmotic solute without binding a specific protein target.',
                isCorrect: true,
                rationale:
                  'True: Acetazolamide coordinates catalytic Zn2+ in CA-II/CA-IV; Mannitol draws water osmotically along water-permeable nephron segments (PCT & descending thin limb).',
              },
              {
                id: 'c',
                statement:
                  'Route & Absorption: Both drugs have high oral bioavailability and are routinely given orally to lower intracranial pressure.',
                isCorrect: false,
                rationale:
                  'False: Acetazolamide is given PO/IV, whereas Mannitol is polar/non-absorbable orally (causes osmotic diarrhea if ingested) and MUST be given IV for ICP/IOP reduction.',
              },
              {
                id: 'd',
                statement:
                  'Sulfa Allergy & Acid-Base Effects: Both drugs carry sulfonamide hypersensitivity risk and induce hyperchloremic metabolic acidosis.',
                isCorrect: false,
                rationale:
                  'False: Only Acetazolamide (I) is a sulfonamide and causes metabolic acidosis (via renal HCO3- wasting); Mannitol (II) lacks sulfur and is safe in sulfa allergy.',
              },
              {
                id: 'e',
                statement:
                  'Clinical Indications: I is used for glaucoma, acute mountain sickness, and metabolic alkalosis; II is used IV for acute cerebral edema (elevated ICP), acute glaucoma, and oliguric renal protection.',
                isCorrect: true,
                rationale:
                  'True: Acetazolamide reduces aqueous humor HCO3- and stimulates ventilation; IV Mannitol acutely draws fluid out of brain parenchyma and eye.',
              },
            ],
            explanation:
              'Acetazolamide (weakly acidic thiadiazole sulfonamide, CA inhibitor, PO/IV, metabolic acidosis, sulfa allergy risk) vs Mannitol (neutral hexitol, IV-only osmotic diuretic, no protein target, safe in sulfa allergy).',
            highYieldPearl:
              'Acetazolamide = Zn2+-binding thiadiazole sulfonamide (PO/IV, metabolic acidosis). Mannitol = Neutral polyol (IV only, osmotic, sulfa-safe).',
          }),
          mcq({
            id: 9023,
            slideNumber: 7,
            label: 'Slide 7 · Q2',
            title: 'Zinc Coordination & Thiadiazole SAR in Acetazolamide',
            category: 'Diuretics',
            questionStem:
              'Why is the 1,3,4-thiadiazole ring critical for the carbonic anhydrase inhibitory potency of Acetazolamide (Prototype)?',
            options: [
              'It undergoes NAT2 acetylation to form an active metabolite',
              'It acts as a non-absorbable osmotic solute in the descending limb',
              'Its electron-withdrawing heterocycle lowers the sulfonamide pKa to ~7.2, allowing ionized -SO2NH- coordination to the catalytic Zn2+ ion in CA',
              'It provides a cationic guanidinium charge to plug ENaC pores',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Acetazolamide is excreted unchanged renally.',
              'Incorrect: That describes Mannitol.',
              'Correct: The electron-withdrawing thiadiazole stabilizes the sulfonamidate anion (-SO2NH-), which chelates Zn2+ inside carbonic anhydrase.',
              'Incorrect: Amiloride has an acylguanidine.',
            ],
            explanation:
              'Deprotonation of the sulfonamide (pKa ~7.2) enables high-affinity coordination to catalytic Zn2+ in carbonic anhydrase.',
            highYieldPearl: 'Acetazolamide pKa ~7.2 -> ionized sulfonamide chelates CA active-site Zn2+.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 8 (Exam 2): Diuretics IV — Aldosterone, Spironolactone, Triamterene, Ethacrynic Acid
  // =========================================================================
  makePage(
    8,
    'Diuretics IV: Aldosterone, MRAs, ENaC Blockers & Ethacrynic Acid',
    'Collecting duct salt-retention vs K+-sparing diuresis and non-sulfa loop diuresis',
    [
      {
        id: 'final_slide_8',
        sectionTitle: 'Collecting Duct & Non-Sulfa Loop Agents I–IV',
        block_instructions:
          'Distinguish the endogenous hormone (I) from the K+-sparing diuretics (II, III) and the non-sulfa loop diuretic (IV).',
        local_structures: [
          st('aldosterone', 'I', 8),
          st('spironolactone', 'II', 8),
          st('triamterene', 'III', 8),
          st('ethacrynic_acid', 'IV', 8),
        ],
        questions: [
          matchQ({
            id: 9024,
            slideNumber: 8,
            label: 'Slide 8 · Q1',
            title: 'Identify Structures I–IV (Collecting Duct vs Non-Sulfa Loop)',
            category: 'Diuretics',
            questionStem: 'Match each structure (I–IV) to its physiological or pharmacological classification:',
            structuresDisplayed: [
              st('aldosterone', 'I', 8),
              st('spironolactone', 'II', 8),
              st('triamterene', 'III', 8),
              st('ethacrynic_acid', 'IV', 8),
            ],
            targets: [
              {
                id: 'a',
                label: 'Steroidal 17-spirolactone MRA prodrug converted to active canrenone (gynecomastia risk)',
                acceptedId: 'spironolactone',
                rationale: 'Structure II (Spironolactone) competitively blocks MR and cross-reacts with AR/PR.',
              },
              {
                id: 'b',
                label: 'Non-sulfa phenoxyacetic acid Michael acceptor loop diuretic (safe in sulfa allergy; highest permanent ototoxicity)',
                acceptedId: 'ethacrynic_acid',
                rationale: 'Structure IV (Ethacrynic acid) lacks a sulfonamide and contains an electrophilic alpha,beta-unsaturated ketone.',
              },
              {
                id: 'c',
                label: 'Endogenous mineralocorticoid agonist (C11–C18 hemiacetal) promoting Na+ retention & K+ loss (NOT a diuretic)',
                acceptedId: 'aldosterone',
                rationale: 'Structure I (Aldosterone) is the natural salt-conserving hormone, not a diuretic.',
              },
              {
                id: 'd',
                label: 'Basic pteridine direct ENaC pore blocker (acts in late DCT/collecting duct)',
                acceptedId: 'triamterene',
                rationale: 'Structure III (Triamterene) blocks luminal ENaC independently of aldosterone.',
              },
            ],
            explanation:
              'I = Aldosterone (agonist, anti-diuretic); II = Spironolactone (steroidal MRA); III = Triamterene (ENaC blocker); IV = Ethacrynic acid (sulfa-free Michael acceptor loop diuretic).',
            highYieldPearl: 'Which of I–IV is NOT a diuretic? I (Aldosterone). Which is safe in sulfa anaphylaxis? IV (Ethacrynic acid) — and II/III lack sulfonamides too, though IV is the loop diuretic choice.',
          }),
          mcq({
            id: 9025,
            slideNumber: 8,
            label: 'Slide 8 · Q2',
            title: 'Electrophilic Mechanism & Toxicity of Structure IV',
            category: 'Diuretics',
            questionStem:
              'Why is Structure IV (Ethacrynic acid) both safe in severe sulfonamide allergy and uniquely associated with irreversible sensorineural hearing loss?',
            options: [
              'It lacks a sulfonamide moiety and contains an alpha,beta-unsaturated ketone Michael acceptor that covalently alkylates inner-ear and NKCC2 sulfhydryl (-SH) groups',
              'It forms insoluble pteridine crystals in the inner ear',
              'It contains a C17-spirolactone that stimulates cochlear androgen receptors',
              'It chelates Zn2+ in cochlear carbonic anhydrase',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: The phenoxyacetic acid core avoids sulfa cross-reactivity, while the 2-methylenebutyryl Michael acceptor covalently modifies cysteines in inner-ear hair cells.',
              'Incorrect: Rare triamterene nephrolithiasis occurs in kidneys, not cochlea.',
              'Incorrect: That relates to Spironolactone endocrine side effects.',
              'Incorrect: That describes sulfonamide CA inhibitors.',
            ],
            explanation:
              'Ethacrynic acid is the sole loop diuretic without a sulfonamide group, but its electrophilic enone makes it the most ototoxic loop diuretic.',
            highYieldPearl: 'Ethacrynic acid = NO sulfonamide (safe in sulfa allergy) + Michael acceptor enone (highest permanent ototoxicity).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 9 (Exam 2): Sympatholytics I — Ranolazine Trap, Norepinephrine, Atenolol Acid, Acebutolol
  // =========================================================================
  makePage(
    9,
    'Sympatholytics I: Beta-Blocker Lookalikes & SAR Differentiation',
    'Ranolazine lookalike trap, Norepinephrine, Atenolol acid analog & Acebutolol',
    [
      {
        id: 'final_slide_9',
        sectionTitle: 'Sympatholytic Lookalikes & Analog SAR (I–IV)',
        block_instructions:
          'Differentiate the true beta-blocker (IV) from the antianginal tertiary amine lookalike (I), endogenous catecholamine agonist (II), and inactive carboxylic acid hydrolysis analog (III).',
        local_structures: [
          st('ranolazine', 'I', 9),
          st('norepinephrine', 'II', 9),
          st('atenolol_acid', 'III', 9),
          st('acebutolol', 'IV', 9),
        ],
        questions: [
          matchQ({
            id: 9026,
            slideNumber: 9,
            label: 'Slide 9 · Q1',
            title: 'Identify Structures I–IV (Lookalike Trap vs Catecholamine vs Acid vs Beta-1 ISA)',
            category: 'Sympatholytics',
            questionStem: 'Match each structure (I–IV) to its true pharmacological identity and SAR explanation:',
            structuresDisplayed: [
              st('ranolazine', 'I', 9),
              st('norepinephrine', 'II', 9),
              st('atenolol_acid', 'III', 9),
              st('acebutolol', 'IV', 9),
            ],
            targets: [
              {
                id: 'a',
                label: 'Hydrophilic para-phenylacetic acid analog/metabolite of atenolol (zwitterion with abolished beta1 affinity)',
                acceptedId: 'atenolol_acid',
                rationale: 'Structure III (Atenolol acid) replaces the neutral para-acetamide (-CH2CONH2) with an anionic -CH2COOH, losing receptor potency.',
              },
              {
                id: 'b',
                label: 'Cardioselective beta-1 blocker with ISA (para-butyramide + ortho-acetyl; active metabolite diacetolol)',
                acceptedId: 'acebutolol',
                rationale: 'Structure IV (Acebutolol) is the only active clinical beta-1 antagonist on this slide.',
              },
              {
                id: 'c',
                label: 'Lookalike trap: aryloxypropanolamine fragment with cyclic 3° piperazine amine — late INa antianginal (NOT a beta-blocker)',
                acceptedId: 'ranolazine',
                rationale: 'Structure I (Ranolazine) lacks the 2° amine N-H required for beta-receptor binding and instead inhibits cardiac late INa.',
              },
              {
                id: 'd',
                label: 'Endogenous primary catecholethylamine (lacks N-alkyl bulk -> alpha1/alpha2/beta1 agonist, negligible beta2)',
                acceptedId: 'norepinephrine',
                rationale: 'Structure II (Norepinephrine) is a primary arylethanolamine vasopressor, NOT a beta-blocker.',
              },
            ],
            explanation:
              'I = Ranolazine (late INa antianginal trap); II = Norepinephrine (endogenous agonist); III = Atenolol acid (inactive carboxylic acid hydrolysis analog); IV = Acebutolol (active cardioselective beta-1 blocker with ISA).',
            highYieldPearl:
              'Only IV (Acebutolol) is an active beta-blocker here: I (Ranolazine) is a 3° piperazine late INa blocker, II (NE) is an agonist, III (Atenolol acid) loses beta-1 affinity.',
          }),
          mcq({
            id: 9027,
            slideNumber: 9,
            label: 'Slide 9 · Q2',
            title: 'Why Structure I & Structure III Fail as Beta-Blockers',
            category: 'Sympatholytics',
            questionStem:
              'Which structural feature disqualifies Structure I (Ranolazine) from beta-blockade, and why does Structure III lose activity relative to parent atenolol?',
            options: [
              'Structure I lacks an oxygen linker; Structure III has a naphthalene ring',
              'Structure I has a cyclic tertiary piperazine amine (no 2° N-isopropyl/t-butyl amine); Structure III ionizes to an anionic para-carboxylate (-CH2COO-) instead of neutral -CH2CONH2',
              'Structure I is a primary catecholamine; Structure III contains an active butyramide',
              'Both I and III act as irreversible beta-1 blockers',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Ranolazine retains an aryloxypropanolamine-like linker; Atenolol acid has a single benzene ring.',
              'Correct: Beta-blockers require a secondary amine (typically N-isopropyl or N-tert-butyl) and tolerate neutral H-bonding para groups (like atenolol amide), not an ionized phenylacetic acid.',
              'Incorrect: Structure II is the primary catecholamine and Structure IV has the para-butyramide.',
              'Incorrect: Neither is a beta-blocker.',
            ],
            explanation:
              'Ranolazine’s cyclic tertiary amine destroys beta-adrenoceptor antagonism (Dr. Al-Horani: "Ranolazine: beta-blocker?? NO!"). Hydrolysis of atenolol’s neutral acetamide to a negatively charged carboxylate eliminates beta-1 affinity.',
            highYieldPearl: 'Beta-blockers require a 2° amine (isopropyl/t-butyl); para-COOH abolishes beta-1 affinity.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 10 (Exam 2): Sympatholytics II — Propranolol (Prototype), Celiprolol, Esmolol, Pindolol
  // =========================================================================
  makePage(
    10,
    'Sympatholytics II: Beta-Blocker SAR & Subtype Profiles',
    'Propranolol (Prototype), Celiprolol, Esmolol & Pindolol',
    [
      {
        id: 'final_slide_10',
        sectionTitle: 'Beta-Blockers I–IV',
        block_instructions:
          'Analyze Structures I–IV for beta-1 selectivity, beta-2 partial agonism/ISA, soft-drug RBC esterase hydrolysis, and lipophilicity.',
        local_structures: [
          st('propranolol', 'I (Prototype)', 10),
          st('celiprolol', 'II', 10),
          st('esmolol', 'III', 10),
          st('pindolol', 'IV', 10),
        ],
        questions: [
          matchQ({
            id: 9028,
            slideNumber: 10,
            label: 'Slide 10 · Q1',
            title: 'Identify Beta-Blockers I–IV',
            category: 'Sympatholytics',
            questionStem: 'Match each beta-blocker structure (I–IV) to its signature medicinal chemistry and PK/PD profile:',
            structuresDisplayed: [
              st('propranolol', 'I (Prototype)', 10),
              st('celiprolol', 'II', 10),
              st('esmolol', 'III', 10),
              st('pindolol', 'IV', 10),
            ],
            targets: [
              {
                id: 'a',
                label: 'Cardioselective beta-1 blocker (para-diethylurea) with vasodilatory/bronchodilatory beta-2 partial agonism & tert-butylamine',
                acceptedId: 'celiprolol',
                rationale: 'Structure II (Celiprolol) combines beta-1 blockade with beta-2 partial agonist vasodilation and low CNS entry.',
              },
              {
                id: 'b',
                label: 'Nonselective indole beta-blocker with prominent intrinsic sympathomimetic activity (ISA) minimizing bradycardia',
                acceptedId: 'pindolol',
                rationale: 'Structure IV (Pindolol) has an indole ring conferring partial agonist ISA and mild MSA.',
              },
              {
                id: 'c',
                label: 'Nonselective naphthalene prototype with high lipophilicity (BBB entry) and membrane-stabilizing activity',
                acceptedId: 'propranolol',
                rationale: 'Structure I (Propranolol) crosses the BBB (used in anxiety/migraine; causes vivid dreams) and blocks fast Na+ channels.',
              },
              {
                id: 'd',
                label: 'Ultrashort IV beta-1 soft drug (para-methyl ester cleaved by RBC esterases, t1/2 ~9 min)',
                acceptedId: 'esmolol',
                rationale: 'Structure III (Esmolol) is designed for rapid ER/ICU IV titration via erythrocyte esterase inactivation.',
              },
            ],
            explanation:
              'I = Propranolol (Prototype); II = Celiprolol (beta-1 antagonist + beta-2 partial agonist); III = Esmolol (RBC esterase ultrashort IV); IV = Pindolol (indole ISA).',
            highYieldPearl:
              'Para-substituents (II Celiprolol, III Esmolol) confer beta-1 cardioselectivity; active enantiomer for all aryloxypropanolamines is (2S).',
          }),
          mcq({
            id: 9029,
            slideNumber: 10,
            label: 'Slide 10 · Q2',
            title: 'Active Stereochemistry & ICU Emergency Beta-Blocker',
            category: 'Sympatholytics',
            questionStem:
              'Which stereochemical configuration is active across aryloxypropanolamines I–IV, and which agent is preferred for acute IV rate/BP control in the ER?',
            options: [
              'Racemic mixture only; Structure II (Celiprolol)',
              '(2S)-enantiomer; Structure IV (Pindolol)',
              '(2S)-enantiomer (superimposes on (1R)-epinephrine); Structure III (Esmolol, t1/2 ~9 min via RBC esterases)',
              '(2R)-enantiomer; Structure I (Propranolol)',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Only the (2S)-eutomer drives high-affinity beta-blockade.',
              'Incorrect: Pindolol is an oral ISA agent, not an ultrashort IV soft drug.',
              'Correct: Due to CIP priority of the phenoxymethyl ether oxygen, active aryloxypropanolamines have the (2S) configuration; Esmolol (III) is rapidly cleared by RBC cytosolic esterases.',
              'Incorrect: (2R) is ~50–100x less active.',
            ],
            explanation:
              '(2S)-aryloxypropanolamines align identically in 3D space with (1R)-arylethanolamines. Esmolol’s para-methyl ester is cleaved by erythrocyte esterases to an inactive carboxylic acid.',
            highYieldPearl: 'Active aryloxypropanolamine stereochemistry = (2S); Ultrashort ER/ICU soft drug = Esmolol (III).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 11 (Exam 2): Vasodilators I — Minoxidil vs Hydralazine
  // =========================================================================
  makePage(
    11,
    'Vasodilators I: Minoxidil vs Hydralazine',
    'SULT1A1 sulfonation bioactivation vs NAT2 acetylation inactivation',
    [
      {
        id: 'final_slide_11',
        sectionTitle: 'Direct Arterial Vasodilators I & II',
        block_instructions:
          'Compare Structure I (Minoxidil) and Structure II (Hydralazine) across chemical class, Phase II metabolism, mechanism, and adverse reactions.',
        local_structures: [
          st('minoxidil', 'I', 11),
          st('hydralazine', 'II', 11),
        ],
        questions: [
          tfQ({
            id: 9030,
            slideNumber: 11,
            label: 'Slide 11 · Q1',
            title: 'Minoxidil (I) vs Hydralazine (II) Statements',
            category: 'Vasodilators & CCBs',
            questionStem:
              'Consider Drug I (Minoxidil) and Drug II (Hydralazine) and evaluate whether each statement is True or False:',
            structuresDisplayed: [
              st('minoxidil', 'I', 11),
              st('hydralazine', 'II', 11),
            ],
            items: [
              {
                id: 'a',
                statement: 'Drug I is an N-oxide pyrimidinediamine whereas Drug II is an arylhydrazine (hydrazinophthalazine).',
                isCorrect: true,
                rationale: 'True: Minoxidil is 2,4-diamino-6-piperidinopyrimidine 3-oxide; Hydralazine is 1-hydrazinophthalazine.',
              },
              {
                id: 'b',
                statement: 'Drug I is a prodrug bioactivated by hepatic SULT1A1 sulfonation to minoxidil-O-sulfate, whereas Drug II is inactivated by NAT2 acetylation.',
                isCorrect: true,
                rationale: 'True: Minoxidil sulfate opens K_ATP channels; Hydralazine is N-acetylated by polymorphic NAT2 to inactive triazolophthalazine.',
              },
              {
                id: 'c',
                statement: 'Both drugs share the exact same mechanism of action (opening ATP-sensitive K+ channels).',
                isCorrect: false,
                rationale: 'False: Minoxidil sulfate opens K_ATP channels; Hydralazine acts via NO/cGMP and hyperpolarization/Ca2+ inhibition independently of K_ATP opening.',
              },
              {
                id: 'd',
                statement: 'Slow acetylators taking Drug II are at elevated risk of Drug-Induced Lupus Erythematosus (DILE).',
                isCorrect: true,
                rationale: 'True: Slow NAT2 acetylators accumulate hydralazine and develop anti-histone-positive DILE.',
              },
              {
                id: 'e',
                statement: 'Both drugs cause reflex bradycardia and require loop diuretics to prevent severe hypokalemia.',
                isCorrect: false,
                rationale: 'False: Both arterial vasodilators cause reflex TACHYCARDIA and salt/water retention (co-administered with beta-blockers + loop diuretics).',
              },
            ],
            explanation:
              'Minoxidil (I) is sulfated by SULT1A1 to active minoxidil-O-sulfate (K_ATP opener; causes hypertrichosis). Hydralazine (II) is inactivated by NAT2 acetylation (slow acetylators -> DILE; safe in pregnancy HTN).',
            highYieldPearl: 'Minoxidil = bioactivated by sulfonation (SULT1A1); Hydralazine = inactivated by acetylation (NAT2 -> DILE).',
          }),
          mcq({
            id: 9031,
            slideNumber: 11,
            label: 'Slide 11 · Q2',
            title: 'Active vs Inactive Phase II Metabolites of I and II',
            category: 'Vasodilators & CCBs',
            questionStem:
              'Which pair correctly matches the active metabolite of Drug I (Minoxidil) and the inactive metabolite of Drug II (Hydralazine)?',
            options: [
              'Both drugs act solely as unchanged parent molecules',
              'Drug I active metabolite: N-Acetylminoxidil; Drug II inactive metabolite: Hydralazine-O-sulfate',
              'Drug I active metabolite: Minoxidil glucuronide; Drug II inactive metabolite: Phthalic acid',
              'Drug I active metabolite: Minoxidil-O-sulfate; Drug II inactive metabolite: N-Acetylhydralazine (3-methyl-s-triazolo[3,4-a]phthalazine)',
            ],
            correctIndex: 3,
            optionExplanations: [
              'Incorrect: Minoxidil is an obligate prodrug.',
              'Incorrect: The Phase II reactions are reversed.',
              'Incorrect: Glucuronidation inactivates minoxidil.',
              'Correct: SULT1A1 sulfonates minoxidil’s N-oxide oxygen to active minoxidil-O-sulfate; NAT2 acetylates hydralazine, which cyclizes to inactive methyltriazolophthalazine.',
            ],
            explanation:
              'Phase II conjugation activates Minoxidil (sulfonation) but inactivates Hydralazine (acetylation).',
            highYieldPearl: 'Minoxidil-O-sulfate = active K_ATP opener; N-acetylhydralazine = inactive NAT2 product.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 12 (Exam 2): Vasodilators II — Nifedipine (Prototype) 1,4-DHP SAR
  // =========================================================================
  makePage(
    12,
    'Vasodilators II: Nifedipine (Prototype) 1,4-DHP SAR',
    'Essential pharmacophores of 1,4-dihydropyridine calcium channel blockers',
    [
      {
        id: 'final_slide_12',
        sectionTitle: 'Nifedipine (Prototype) SAR',
        block_instructions:
          'Analyze Nifedipine (Prototype) across N1-H H-bond donor, puckered 1,4-DHP boat conformation, ortho-NO2 steric/electronic effect, and C3/C5 diester requirements.',
        local_structures: [st('nifedipine', 'Prototype', 12)],
        questions: [
          mcq({
            id: 9032,
            slideNumber: 12,
            label: 'Slide 12 · Q1',
            title: 'Role of the Ortho-Nitro Group in Nifedipine',
            category: 'Vasodilators & CCBs',
            questionStem:
              'What dual role does the ortho-nitro (-NO2) substituent on the 4-phenyl ring play in Nifedipine (Prototype)?',
            options: [
              'Electronic (electron-withdrawing) and steric: it clashes with C3/C5 methyl esters to lock the 4-phenyl ring perpendicular to the 1,4-DHP boat ring',
              'Prodrug moiety cleaved by ALDH2 to release nitric oxide',
              'Irreversible covalent cross-linker inside Cav1.2',
              'Purely hydrophilic to enable immediate IV bolus formulation',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: An ortho or meta substituent (-NO2 or -Cl) sterically locks the 4-phenyl ring orthogonal to the puckered 1,4-DHP ring — essential for Cav1.2 binding.',
              'Incorrect: 1,4-DHPs do not release NO.',
              'Incorrect: 1,4-DHPs are reversible allosteric channel modulators.',
              'Incorrect: It does not render nifedipine water-soluble for IV bolus.',
            ],
            explanation:
              'Ortho/meta substitution prevents free rotation of the 4-phenyl ring, locking the perpendicular bioactive conformation needed for Cav1.2 blockade.',
            highYieldPearl: 'Ortho/meta-NO2 or -Cl locks the 4-phenyl ring perpendicular to the 1,4-DHP boat ring.',
          }),
          tfQ({
            id: 9033,
            slideNumber: 12,
            label: 'Slide 12 · Q2',
            title: 'Nifedipine 1,4-DHP Essential SAR Checklist',
            category: 'Vasodilators & CCBs',
            questionStem: 'Evaluate each 1,4-dihydropyridine SAR rule based on Nifedipine (Prototype):',
            structuresDisplayed: [st('nifedipine', 'Prototype', 12)],
            items: [
              {
                id: 'a',
                statement: 'An unsubstituted N1-H on the dihydropyridine ring is strictly mandatory as a hydrogen-bond donor.',
                isCorrect: true,
                rationale: 'True: N1-methylation abolishes CCB activity.',
              },
              {
                id: 'b',
                statement: 'CYP3A4 oxidation of the 1,4-DHP ring to an aromatic planar pyridine (dehydronifedipine) enhances activity.',
                isCorrect: false,
                rationale: 'False: Aromatization flattens the puckered boat ring and completely destroys CCB activity.',
              },
              {
                id: 'c',
                statement: 'Hydrolysis of a C3 or C5 ester to a free carboxylic acid (-COOH) destroys calcium channel blocking activity.',
                isCorrect: true,
                rationale: 'True: Both C3 and C5 must be esterified (-COOR); free acids are ionized and inactive.',
              },
              {
                id: 'd',
                statement: 'Removing the ortho-NO2 group (leaving an unsubstituted 4-phenyl ring) preserves full vasodilatory potency.',
                isCorrect: false,
                rationale: 'False: Unsubstituted phenyl lacks the steric clash required to maintain orthogonal ring orientation.',
              },
            ],
            explanation:
              '1,4-DHP SAR: (1) unsubstituted N1-H; (2) non-aromatic puckered 1,4-DHP boat; (3) ortho/meta EWG on 4-phenyl; (4) esterified C3 & C5 carboxylates.',
            highYieldPearl: 'Mandatory 1,4-DHP features: N1-H, puckered boat ring, ortho/meta-substituted 4-phenyl, C3/C5 esters.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 13 (Exam 2): Vasodilators III — Isosorbide dinitrate, Hydralazine, Clevidipine, Riociguat
  // =========================================================================
  makePage(
    13,
    'Vasodilators III: Nitrates, Hydralazine, Clevidipine & Riociguat',
    'NO donors, NAT2 arylhydrazine, soft double-ester DHP & sGC stimulator',
    [
      {
        id: 'final_slide_13',
        sectionTitle: 'Diverse Vasodilators I–IV',
        block_instructions:
          'Match Structures I–IV to their enzymatic bioactivation/clearance pathways, soft-drug ester chemistry, and contraindicated combinations.',
        local_structures: [
          st('isosorbide_dinitrate', 'I', 13),
          st('hydralazine', 'II', 13),
          st('clevidipine', 'III', 13),
          st('riociguat', 'IV', 13),
        ],
        questions: [
          matchQ({
            id: 9034,
            slideNumber: 13,
            label: 'Slide 13 · Q1',
            title: 'Identify Vasodilators I–IV',
            category: 'Vasodilators & CCBs',
            questionStem: 'Match each vasodilator (I–IV) to its mechanism and metabolic hallmark:',
            structuresDisplayed: [
              st('isosorbide_dinitrate', 'I', 13),
              st('hydralazine', 'II', 13),
              st('clevidipine', 'III', 13),
              st('riociguat', 'IV', 13),
            ],
            targets: [
              {
                id: 'a',
                label: 'IV 1,4-DHP soft drug with remote butyryloxymethyl double ester cleared by blood esterases (t1/2 ~1–2 min)',
                acceptedId: 'clevidipine',
                rationale: 'Structure III (Clevidipine) acts independently of hepatic or renal function during acute perioperative BP control.',
              },
              {
                id: 'b',
                label: 'Pyrazolopyridine direct sGC stimulator for PAH/CTEPH (contraindicated with nitrates or PDE5i; REMS teratogen)',
                acceptedId: 'riociguat',
                rationale: 'Structure IV (Riociguat) directly stimulates sGC and sensitizes it to endogenous NO.',
              },
              {
                id: 'c',
                label: 'Organic nitrate prodrug bioactivated by mitochondrial ALDH2 to release NO (nitrate tolerance risk)',
                acceptedId: 'isosorbide_dinitrate',
                rationale: 'Structure I (Isosorbide dinitrate) releases nitric oxide via ALDH2 denitration to elevate cGMP.',
              },
              {
                id: 'd',
                label: 'Arylhydrazine arterial vasodilator inactivated by NAT2 acetylation (DILE in slow acetylators)',
                acceptedId: 'hydralazine',
                rationale: 'Structure II (Hydralazine) is paired with I (ISDN) in BiDil for HFrEF.',
              },
            ],
            explanation:
              'I = Isosorbide dinitrate; II = Hydralazine; III = Clevidipine; IV = Riociguat.',
            highYieldPearl:
              'Never combine IV (Riociguat) with nitrates (I) or PDE5 inhibitors due to synergistic cGMP accumulation and life-threatening hypotension.',
          }),
          mcq({
            id: 9035,
            slideNumber: 13,
            label: 'Slide 13 · Q2',
            title: 'Organ-Independent Clearance & Remote Double Ester Design',
            category: 'Vasodilators & CCBs',
            questionStem:
              'Which structure (I–IV) is safe to titrate IV during surgery regardless of severe hepatic AND renal failure, and why?',
            options: [
              'Structure II (Hydralazine), because NAT2 is an erythrocyte enzyme',
              'Structure III (Clevidipine), because its butyryloxymethyl remote double ester is instantaneously hydrolyzed by ubiquitous blood/tissue esterases',
              'Structure IV (Riociguat), because it is not metabolized by CYPs',
              'Structure I (Isosorbide dinitrate), because it is excreted unchanged in urine',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: NAT2 is hepatic.',
              'Correct: Clevidipine’s acyloxyalkyl double ester releases an unstable hydroxymethyl intermediate -> formaldehyde + inactive carboxylic acid in 1–2 min via blood esterases.',
              'Incorrect: Riociguat undergoes hepatic CYP metabolism.',
              'Incorrect: ISDN undergoes hepatic denitration and ALDH2 bioactivation.',
            ],
            explanation:
              'Clevidipine demonstrates the remote/double ester soft-drug strategy for organ-independent ultra-short IV clearance.',
            highYieldPearl: 'Clevidipine (III) = remote butyryloxymethyl double ester -> blood esterases -> organ-independent t1/2 ~1–2 min.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 14 (Exam 2): RAAS I — Benazepril, Lisinopril, Captopril (Prototype), Fosinopril
  // =========================================================================
  makePage(
    14,
    'RAAS I: ACE Inhibitors (Zinc-Binding Domains & Prodrugs)',
    'Benazepril, Lisinopril, Captopril (Prototype) & Fosinopril',
    [
      {
        id: 'final_slide_14',
        sectionTitle: 'ACE Inhibitors I–IV',
        block_instructions:
          'Classify I–IV by their catalytic Zn2+-binding group (-SH, -COO-, -PO2-) and active vs ester prodrug status.',
        local_structures: [
          st('benazepril', 'I', 14),
          st('lisinopril', 'II', 14),
          st('captopril', 'III (Prototype)', 14),
          st('fosinopril', 'IV', 14),
        ],
        questions: [
          matchQ({
            id: 9036,
            slideNumber: 14,
            label: 'Slide 14 · Q1',
            title: 'Identify ACE Inhibitors I–IV',
            category: 'RAAS Modifiers',
            questionStem: 'Match each ACE inhibitor (I–IV) to its Zn2+-binding domain and PK/prodrug hallmark:',
            structuresDisplayed: [
              st('benazepril', 'I', 14),
              st('lisinopril', 'II', 14),
              st('captopril', 'III (Prototype)', 14),
              st('fosinopril', 'IV', 14),
            ],
            targets: [
              {
                id: 'a',
                label: 'Active lysine dicarboxylate di-zwitterion (NOT a prodrug; 100% renal clearance; preferred in liver failure)',
                acceptedId: 'lisinopril',
                rationale: 'Structure II (Lisinopril) pairs its lysine epsilon-NH3+ with two carboxylates to form an orally absorbed di-zwitterion.',
              },
              {
                id: 'b',
                label: 'Phosphinate (-PO2-) acyloxyalkyl ester prodrug with dual hepatic/renal elimination',
                acceptedId: 'fosinopril',
                rationale: 'Structure IV (Fosinopril) has compensatory biliary + renal clearance, avoiding dose adjustment in mild/moderate CKD.',
              },
              {
                id: 'c',
                label: 'Benzazepine dicarboxylate ethyl ester prodrug (hepatic CES1 -> benazeprilat)',
                acceptedId: 'benazepril',
                rationale: 'Structure I (Benazepril) is a bicyclic benzazepine ester prodrug.',
              },
              {
                id: 'd',
                label: 'Active sulfhydryl (-SH) prototype with shortest duration (<2h) causing dysgeusia & skin rash',
                acceptedId: 'captopril',
                rationale: 'Structure III (Captopril) uses a free thiol to bind Zn2+ and forms mixed disulfides.',
              },
            ],
            explanation:
              'Active drugs: II (Lisinopril), III (Captopril). Ester prodrugs: I (Benazepril), IV (Fosinopril). Zn2+ classes: III (-SH), I & II (-COO-), IV (-PO2-).',
            highYieldPearl: 'Active oral ACEIs without ester masking = Captopril (-SH) and Lisinopril (lysine di-zwitterion).',
          }),
          mcq({
            id: 9037,
            slideNumber: 14,
            label: 'Slide 14 · Q2',
            title: 'Hepatic Impairment vs Renal Impairment Selection Among I–IV',
            category: 'RAAS Modifiers',
            questionStem:
              'Which agent among I–IV requires NO hepatic bioactivation (safest in severe liver failure), and which avoids accumulation in isolated renal impairment via dual clearance?',
            options: [
              'Structure I needs no hepatic bioactivation; Structure II has dual elimination',
              'All four require hepatic CES1 activation before inhibiting ACE',
              'Structure II (Lisinopril) needs no hepatic bioactivation; Structure IV (Fosinopril) has dual hepatic/renal elimination',
              'Structure IV needs no hepatic bioactivation; Structure III has dual elimination',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Benazepril (I) is an ethyl ester prodrug requiring hepatic esterase cleavage.',
              'Incorrect: Captopril and Lisinopril are active parent drugs.',
              'Correct: Lisinopril (II) and Captopril (III) are active drugs needing no hepatic activation (Lisinopril is 100% renally cleared); Fosinoprilat (from IV) undergoes ~50% biliary / ~50% renal clearance.',
              'Incorrect: Fosinopril (IV) is a prodrug; Captopril (III) is predominantly renal.',
            ],
            explanation:
              'Lisinopril bypasses liver metabolism completely (100% renal); Fosinopril has balanced hepatobiliary and renal elimination after bioactivation.',
            highYieldPearl: 'Liver dysfunction: favor Lisinopril/Captopril (active). Renal dysfunction: Fosinopril (dual clearance).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 15 (Exam 2): RAAS II — Losartan (Prototype), Candesartan cilexetil, Irbesartan, Eprosartan
  // =========================================================================
  makePage(
    15,
    'RAAS II: Angiotensin II Receptor Blockers (ARBs)',
    'Losartan (Prototype), Candesartan cilexetil, Irbesartan & Eprosartan SAR',
    [
      {
        id: 'final_slide_15',
        sectionTitle: 'AT1 Receptor Antagonists I–IV',
        block_instructions:
          'Differentiate ARB scaffolds, CYP2C9 bioactivation to EXP3174, GIT cilexetil prodrug cleavage, and non-biphenyl/non-tetrazole design.',
        local_structures: [
          st('losartan', 'I (Prototype)', 15),
          st('candesartan_cilexetil', 'II', 15),
          st('irbesartan', 'III', 15),
          st('eprosartan', 'IV', 15),
        ],
        questions: [
          matchQ({
            id: 9038,
            slideNumber: 15,
            label: 'Slide 15 · Q1',
            title: 'Identify ARBs I–IV',
            category: 'RAAS Modifiers',
            questionStem: 'Match each ARB structure (I–IV) to its scaffold and metabolic hallmark:',
            structuresDisplayed: [
              st('losartan', 'I (Prototype)', 15),
              st('candesartan_cilexetil', 'II', 15),
              st('irbesartan', 'III', 15),
              st('eprosartan', 'IV', 15),
            ],
            targets: [
              {
                id: 'a',
                label: 'Active spirocyclopentane imidazolone biphenyltetrazole lacking a Phe-like C-terminal carboxylate',
                acceptedId: 'irbesartan',
                rationale: 'Structure III (Irbesartan) is an active drug featuring a lipophilic spirocyclopentyl group.',
              },
              {
                id: 'b',
                label: 'Non-biphenyl, non-tetrazole thienyl-acrylic dicarboxylic acid active ARB (~90% biliary unchanged)',
                acceptedId: 'eprosartan',
                rationale: 'Structure IV (Eprosartan) replaces the classic biphenyl-tetrazole with dual carboxylic acids.',
              },
              {
                id: 'c',
                label: 'Active prototype (5-CH2OH imidazole) oxidized by CYP2C9/3A4 to 10–40x insurmountable acid EXP3174',
                acceptedId: 'losartan',
                rationale: 'Structure I (Losartan) forms EXP3174 which makes extra ionic interactions with Lys199/Arg167.',
              },
              {
                id: 'd',
                label: 'GIT-activated carbonate ester prodrug (cilexetil) whose C2-ethoxy undergoes minor hepatic O-de-ethylation',
                acceptedId: 'candesartan_cilexetil',
                rationale: 'Structure II (Candesartan cilexetil) is cleaved completely in the gut wall during absorption.',
              },
            ],
            explanation:
              'I = Losartan (Prototype, CYP2C9 -> EXP3174); II = Candesartan cilexetil (GIT prodrug); III = Irbesartan (spirocyclopentane active); IV = Eprosartan (non-biphenyl, non-tetrazole dicarboxylic acid).',
            highYieldPearl: 'All ARBs are contraindicated in pregnancy (fetal renal toxicity) and spare bradykinin (no ACEI cough).',
          }),
          mcq({
            id: 9039,
            slideNumber: 15,
            label: 'Slide 15 · Q2',
            title: 'Non-Biphenyl Scaffold & Prodrug Divergence',
            category: 'RAAS Modifiers',
            questionStem:
              'Which structure among I–IV lacks the biphenyl-tetrazole pharmacophore, and which is an inactive prodrug cleaved in the GI tract?',
            options: [
              'Structure II lacks biphenyl-tetrazole; Structure IV is cleaved in the GIT',
              'Structure III lacks biphenyl-tetrazole; Structure I is cleaved in the GIT',
              'Structure IV (Eprosartan) lacks biphenyl-tetrazole; Structure II (Candesartan cilexetil) is cleaved in the GIT',
              'Structure I lacks biphenyl-tetrazole; Structure III is a GIT prodrug',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Candesartan cilexetil retains the biphenyltetrazole.',
              'Incorrect: Irbesartan retains the biphenyltetrazole.',
              'Correct: Eprosartan uses a p-carboxybenzyl + thienylacrylic acid instead of biphenyltetrazole; Candesartan cilexetil is hydrolyzed by GI mucosal esterases.',
              'Incorrect: Losartan has a biphenyltetrazole and is active (oxidized in liver to EXP3174).',
            ],
            explanation:
              'Eprosartan is the distinctive non-biphenyl, non-tetrazole ARB; Candesartan cilexetil uses a cilexetil carbonate ester cleaved in the gut wall.',
            highYieldPearl: 'Eprosartan = Non-biphenyl, non-tetrazole ARB; Candesartan cilexetil = GIT carbonate ester prodrug.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 16 (Exam 2): Antihyperlipidemics I — Atorvastatin, Colesevelam, Ezetimibe, Fenofibrate
  // =========================================================================
  makePage(
    16,
    'Antihyperlipidemics I: Statin, BAS, NPC1L1 & Fibrate',
    'Atorvastatin sodium, Colesevelam, Ezetimibe & Fenofibrate',
    [
      {
        id: 'final_slide_16',
        sectionTitle: 'Lipid-Lowering Structures I–IV',
        block_instructions:
          'Match I–IV to their chemical class, primary organ site of action, pregnancy safety, and metabolic fate.',
        local_structures: [
          st('atorvastatin', 'I', 16),
          st('colesevelam', 'II', 16),
          st('ezetimibe', 'III', 16),
          st('fenofibrate', 'IV', 16),
        ],
        questions: [
          matchQ({
            id: 9040,
            slideNumber: 16,
            label: 'Slide 16 · Q1',
            title: 'Identify Antihyperlipidemics I–IV',
            category: 'Antihyperlipidemics',
            questionStem: 'Match each lipid-lowering drug (I–IV) to its chemical class, target, and primary site of action:',
            structuresDisplayed: [
              st('atorvastatin', 'I', 16),
              st('colesevelam', 'II', 16),
              st('ezetimibe', 'III', 16),
              st('fenofibrate', 'IV', 16),
            ],
            targets: [
              {
                id: 'a',
                label: 'Non-absorbed quaternary ammonium polyallylamine polymer binding intestinal bile acids (safest in pregnancy)',
                acceptedId: 'colesevelam',
                rationale: 'Structure II (Colesevelam) stays 100% inside the GI lumen, conferring Category B pregnancy safety.',
              },
              {
                id: 'b',
                label: 'Isobutyrate isopropyl ester prodrug activating PPAR-alpha (Phase II glucuronidation only)',
                acceptedId: 'fenofibrate',
                rationale: 'Structure IV (Fenofibrate) is hydrolyzed to fenofibric acid (~20h t1/2), lowering VLDL/triglycerides via LPL induction.',
              },
              {
                id: 'c',
                label: '7-Substituted 3,5-dihydroxyheptanoic acid inhibiting hepatic HMG-CoA reductase (hepatocytes)',
                acceptedId: 'atorvastatin',
                rationale: 'Structure I (Atorvastatin) mimics the HMG-CoA tetrahedral transition state in hepatocytes to upregulate LDL-R.',
              },
              {
                id: 'd',
                label: 'Trisubstituted beta-lactam blocking enterocyte NPC1L1 cholesterol absorption (active phenolic glucuronide)',
                acceptedId: 'ezetimibe',
                rationale: 'Structure III (Ezetimibe) selectively blocks cholesterol (not TG) absorption and recirculates as an active O-glucuronide.',
              },
            ],
            explanation:
              'I = Atorvastatin (hepatocytes); II = Colesevelam (GI lumen, pregnancy safe); III = Ezetimibe (enterocytes, active glucuronide); IV = Fenofibrate (prodrug, PPAR-alpha, Phase II only).',
            highYieldPearl: 'Safest lipid drug in pregnancy = II (Colesevelam, non-absorbed); Statins (I) are strictly contraindicated in pregnancy.',
          }),
          tfQ({
            id: 9041,
            slideNumber: 16,
            label: 'Slide 16 · Q2',
            title: 'Site of Action, Metabolism & Ezetimibe/Fibrate SAR',
            category: 'Antihyperlipidemics',
            questionStem: 'Evaluate each statement regarding lipid-lowering agents I–IV:',
            structuresDisplayed: [
              st('atorvastatin', 'I', 16),
              st('colesevelam', 'II', 16),
              st('ezetimibe', 'III', 16),
              st('fenofibrate', 'IV', 16),
            ],
            items: [
              {
                id: 'a',
                statement: 'Structure I (Atorvastatin) is administered in the active dihydroxyacid form (unlike lactone prodrugs simvastatin/lovastatin).',
                isCorrect: true,
                rationale: 'True: Atorvastatin and rosuvastatin contain open 3,5-dihydroxyheptanoic acid pharmacophores directly.',
              },
              {
                id: 'b',
                statement: 'Structure II (Colesevelam) can reduce absorption of co-administered warfarin, levothyroxine, and fat-soluble vitamins.',
                isCorrect: true,
                rationale: 'True: Cationic resins bind anionic co-drugs in the gut; separate dosing (1h before or 4–6h after).',
              },
              {
                id: 'c',
                statement: 'Structure III (Ezetimibe) uses two para-fluorine substituents for metabolic stability and phenolic O-glucuronidation produces an active metabolite.',
                isCorrect: true,
                rationale: 'True: Para-fluorines block CYP oxidation while phenolic glucuronidation boosts enterocyte NPC1L1 residency.',
              },
              {
                id: 'd',
                statement: 'Structure IV (Fenofibrate) acts purely in the intestinal lumen without systemic absorption.',
                isCorrect: false,
                rationale: 'False: Fenofibrate is absorbed orally, hydrolyzed to fenofibric acid, and activates nuclear PPAR-alpha systemically.',
              },
            ],
            explanation:
              'Atorvastatin = active open acid; Colesevelam = non-absorbed GI polymer; Ezetimibe = p-fluoro stability + active phenolic glucuronide; Fenofibrate = systemic PPAR-alpha ester prodrug.',
            highYieldPearl: 'Ezetimibe phenolic-OH glucuronide = ACTIVE; benzylic-OH ketone oxidation = INACTIVE.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 17 (Exam 3): Antiplatelets I — Aspirin, Ticlopidine, Tirofiban (5-Bullet Consider...)
  // =========================================================================
  makePage(
    17,
    'Antiplatelets I: Aspirin, Ticlopidine & Tirofiban',
    '5-bullet Consider... battery covering class, prodrug, reversibility, route & toxicity',
    [
      {
        id: 'final_slide_17',
        sectionTitle: 'Antiplatelets I–III',
        block_instructions:
          'Consider chemical structures I (Aspirin), II (Ticlopidine), and III (Tirofiban) across all 5 Consider... review criteria.',
        local_structures: [
          st('aspirin', 'I', 17),
          st('ticlopidine', 'II', 17),
          st('tirofiban', 'III', 17),
        ],
        questions: [
          matchQ({
            id: 9042,
            slideNumber: 17,
            label: 'Slide 17 · Q1',
            title: 'Identify Antiplatelets I–III',
            category: 'Antiplatelets',
            questionStem: 'Match each antiplatelet (I–III) to its chemical class, target, and reversibility:',
            structuresDisplayed: [
              st('aspirin', 'I', 17),
              st('ticlopidine', 'II', 17),
              st('tirofiban', 'III', 17),
            ],
            targets: [
              {
                id: 'a',
                label: 'Achiral 1st-gen thienopyridine oral prodrug covalently blocking P2Y12 (neutropenia, aplastic anemia, TTP)',
                acceptedId: 'ticlopidine',
                rationale: 'Structure II (Ticlopidine) forms cytotoxic pyridinium metabolites from its unsubstituted tetrahydropyridine ring.',
              },
              {
                id: 'b',
                label: 'Non-peptide N-sulfonyl tyrosine RGD peptidomimetic; active IV reversible GPIIb/IIIa antagonist',
                acceptedId: 'tirofiban',
                rationale: 'Structure III (Tirofiban) mimics Arg (basic piperidine) and Asp (carboxylate) to reversibly block fibrinogen binding.',
              },
              {
                id: 'c',
                label: 'Salicylic acid acetyl ester; active oral drug irreversibly acetylating COX-1 Ser529',
                acceptedId: 'aspirin',
                rationale: 'Structure I (Aspirin) blocks TXA2 synthesis for the platelet lifespan (7–10 days).',
              },
            ],
            explanation:
              'I = Aspirin (active, irreversible, oral); II = Ticlopidine (prodrug, irreversible, oral, most toxic); III = Tirofiban (active, reversible, IV).',
            highYieldPearl: 'Antiplatelets target arterial "white" thrombi; bleeding is the universal class risk.',
          }),
          tfQ({
            id: 9043,
            slideNumber: 17,
            label: 'Slide 17 · Q2',
            title: '5-Bullet Consider... Evaluation (I, II, III)',
            category: 'Antiplatelets',
            questionStem: 'Evaluate each statement from the 5-bullet Consider... checklist on Structures I–III:',
            structuresDisplayed: [
              st('aspirin', 'I', 17),
              st('ticlopidine', 'II', 17),
              st('tirofiban', 'III', 17),
            ],
            items: [
              {
                id: 'a',
                statement: 'Structures I and III are active drugs as administered, whereas Structure II is a hepatic CYP-activated prodrug.',
                isCorrect: true,
                rationale: 'True: Aspirin and Tirofiban act directly; Ticlopidine requires two-step CYP bioactivation to an active thiol.',
              },
              {
                id: 'b',
                statement: 'Structures I and II act irreversibly (duration 5–10 days), whereas Structure III is a reversible antagonist (4–8h recovery).',
                isCorrect: true,
                rationale: 'True: Aspirin acetylates Ser529 and Ticlopidine forms a disulfide bond on P2Y12; Tirofiban dissociates reversibly.',
              },
              {
                id: 'c',
                statement: 'All three agents are administered orally for outpatient chronic maintenance therapy.',
                isCorrect: false,
                rationale: 'False: Tirofiban (III) is an amphoteric RGD peptidomimetic given strictly by IV infusion in ACS/PCI.',
              },
              {
                id: 'd',
                statement: 'Structure II is the most toxic thienopyridine because alternative CYP oxidation produces electrophilic pyridinium metabolites.',
                isCorrect: true,
                rationale: 'True: Causes severe neutropenia (~2.4%), agranulocytosis, aplastic anemia, and TTP.',
              },
              {
                id: 'e',
                statement: 'Structure III is an amphoteric RGD mimetic bearing a basic piperidine, carboxylic acid, and n-butyl sulfonamide.',
                isCorrect: true,
                rationale: 'True: Basic piperidine mimics Arg; carboxylate mimics Asp; n-butyl sulfonamide boosts affinity.',
              },
            ],
            explanation:
              'Aspirin = active, irreversible, oral COX-1; Ticlopidine = prodrug, irreversible, oral P2Y12, hematologic toxicity; Tirofiban = active, reversible, IV GPIIb/IIIa.',
            highYieldPearl: 'Only Tirofiban (III) is reversible and IV here; only Ticlopidine (II) is a prodrug.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 18 (Exam 3): Antiplatelets II — Ticagrelor vs Cangrelor (3-Bullet Compare & Contrast)
  // =========================================================================
  makePage(
    18,
    'Antiplatelets II: Ticagrelor vs Cangrelor',
    '3-bullet Compare and contrast... (Nucleoside vs Nucleotide P2Y12 Antagonists)',
    [
      {
        id: 'final_slide_18',
        sectionTitle: 'Direct-Acting Reversible P2Y12 Antagonists',
        block_instructions:
          'Compare and contrast Structure I (Ticagrelor) and Structure II (Cangrelor) across chemical class, binding site/reversibility, route, and metabolism.',
        local_structures: [
          st('ticagrelor', 'I', 18),
          st('cangrelor', 'II', 18),
        ],
        questions: [
          tfQ({
            id: 9044,
            slideNumber: 18,
            label: 'Slide 18 · Q1',
            title: 'Compare & Contrast: Ticagrelor (I) vs Cangrelor (II)',
            category: 'Antiplatelets',
            questionStem: 'Evaluate the comparative statements for Drug I (Ticagrelor) vs Drug II (Cangrelor):',
            structuresDisplayed: [
              st('ticagrelor', 'I', 18),
              st('cangrelor', 'II', 18),
            ],
            items: [
              {
                id: 'a',
                statement: 'Drug I is a nucleoside-like cyclopentyltriazolopyrimidine (oral), whereas Drug II is a nucleotide-like bisphosphonate ATP analog (IV only).',
                isCorrect: true,
                rationale: 'True: Ticagrelor lacks phosphate groups allowing oral absorption; Cangrelor has a polyanionic dichloromethylene bisphosphonate requiring IV infusion.',
              },
              {
                id: 'b',
                statement: 'Both drugs are direct-acting, reversible P2Y12 antagonists (neither is a prodrug).',
                isCorrect: true,
                rationale: 'True: Neither requires metabolic bioactivation, avoiding CYP2C19 polymorphism resistance.',
              },
              {
                id: 'c',
                statement: 'Drug I is an allosteric/noncompetitive antagonist, whereas Drug II is a competitive antagonist at the orthosteric ADP site.',
                isCorrect: true,
                rationale: 'True: Ticagrelor binds an allosteric pocket; Cangrelor directly competes with endogenous ADP.',
              },
              {
                id: 'd',
                statement: 'Drug I is metabolized by CYP3A4 O-de-ethylation to an INACTIVE metabolite, whereas Drug II is dephosphorylated to an ACTIVE metabolite.',
                isCorrect: false,
                rationale: 'False (inverted): Ticagrelor yields an equipotent ACTIVE metabolite (AR-C124910XX); Cangrelor is rapidly dephosphorylated to an INACTIVE metabolite (t1/2 ~3–6 min).',
              },
              {
                id: 'e',
                statement: 'Drug I causes ENT-1-mediated dyspnea and persists ~3 days post-stop, whereas Drug II recovers platelet function within ~1 hour.',
                isCorrect: true,
                rationale: 'True: Ticagrelor inhibits adenosine reuptake via ENT-1; Cangrelor is ideal for surgical bridging.',
              },
            ],
            explanation:
              'Ticagrelor (I) = nucleoside-like, oral, allosteric/reversible, CYP3A4 -> active metabolite (~3 days offset, dyspnea). Cangrelor (II) = nucleotide-like (-CCl2-), IV only, competitive/reversible, dephosphorylated -> inactive metabolite (~3–6 min t1/2, ~1h offset).',
            highYieldPearl: 'Ticagrelor CYP3A4 metabolite = ACTIVE; Cangrelor dephosphorylation = INACTIVE.',
          }),
          mcq({
            id: 9045,
            slideNumber: 18,
            label: 'Slide 18 · Q2',
            title: 'Chemical Role of the Dichloromethylene Bridge in Cangrelor',
            category: 'Antiplatelets',
            questionStem:
              'Why does Cangrelor (II) incorporate a dichloromethylene (-CCl2-) bridge between its beta and gamma phosphorus atoms?',
            options: [
              'To replace the labile anhydride oxygen with a non-hydrolyzable bioisostere that resists rapid blood ectonucleotidase cleavage during IV infusion',
              'To convert Cangrelor into a prodrug activated by CYP2C19',
              'To enable covalent disulfide bonding with Cys17 of P2Y12',
              'To confer high oral bioavailability across enterocytes',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: The -CCl2- bisphosphonate resists instant hydrolysis, giving a controlled 3–6 min half-life during continuous IV infusion.',
              'Incorrect: Cangrelor is directly active.',
              'Incorrect: Cangrelor is reversible and non-covalent.',
              'Incorrect: Polyanionic phosphonate charges prevent oral absorption.',
            ],
            explanation:
              'Replacing the pyrophosphate P–O–P oxygen with P–CCl2–P prevents premature ectonucleotidase cleavage and converts the nucleotide into a potent competitive antagonist.',
            highYieldPearl: 'Cangrelor -CCl2- bridge = ectonucleotidase-resistant reversible competitive P2Y12 blockade.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 19 (Exam 3): Anticoagulants I — Heparin DEFGH Pentasaccharide & 4 UFH Questions
  // =========================================================================
  makePage(
    19,
    'Anticoagulants I: Heparin DEFGH Pentasaccharide & UFH',
    'Essential Unit F 3-O-sulfate, glycosidic linkages, 18-saccharide rule & UFH PK',
    [
      {
        id: 'final_slide_19',
        sectionTitle: 'UFH DEFGH Pentasaccharide Core',
        block_instructions:
          'Analyze the conserved D-E-F-G-H ATIII-binding pentasaccharide sequence of Unfractionated Heparin (noting the strictly essential 3-O-sulfate on Unit F) and answer the 4 UFH questions.',
        local_structures: [st('heparin_pentasaccharide', 'I', 19)],
        questions: [
          mcq({
            id: 9046,
            slideNumber: 19,
            label: 'Slide 19 · Q1',
            title: 'UFH Monosaccharide Sequence, Linkages & Critical Unit F 3-O-Sulfate',
            category: 'Anticoagulants',
            questionStem:
              'Which statement accurately describes the high-affinity D–E–F–G–H pentasaccharide domain of UFH?',
            options: [
              'D = Iduronic acid, E = Glucose, F = Galactose lacking 3-O-sulfate',
              'D = Glucosamine, E = Glucuronic acid (alpha(1-4) D->E, beta(1-4) E->F), F = Glucosamine carrying the strictly essential 3-O-sulfate, G = Iduronic acid, H = Glucosamine',
              'D–E linkage is beta(1-4) and E–F linkage is alpha(1-4)',
              'The pentasaccharide binds ATIII via hydrophobic stacking without sulfates',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Wrong sugar sequence and missing 3-O-sulfate.',
              'Correct: D(GlcN)-alpha(1-4)-E(GlcA)-beta(1-4)-F(GlcN-3-OS)-G(IdoA)-H(GlcN); the 3-O-sulfate on central Unit F is strictly essential for ATIII recognition.',
              'Incorrect: D–E is alpha(1-4) and E–F is beta(1-4).',
              'Incorrect: Binding is overwhelmingly electrostatic/ionic with Arg/Lys on ATIII.',
            ],
            explanation:
              'UFH binds cationic Arg/Lys residues on ATIII via polyanionic sulfates/carboxylates across DEFGH, with the Unit F 3-O-sulfate indispensable for the allosteric conformational switch.',
            highYieldPearl: 'DEFGH = GlcN–GlcA–GlcN(3-O-SO3)–IdoA–GlcN; D–E alpha(1-4), E–F beta(1-4); Unit F 3-O-sulfate is mandatory.',
          }),
          mcq({
            id: 9047,
            slideNumber: 19,
            label: 'Slide 19 · Q2',
            title: '18-Saccharide Threshold Rule',
            category: 'Anticoagulants',
            questionStem:
              'What is the anticoagulant activity of (1) a 30-saccharide heparin chain LACKING DEFGH, (2) a 10-saccharide chain HAVING DEFGH, and (3) a 50-saccharide chain HAVING DEFGH?',
            options: [
              '(1) Inhibits Factor Xa only; (2) Inactive; (3) Inhibits Thrombin only',
              'All three inhibit both Factor Xa and Thrombin equally',
              '(1) Inactive; (2) Inhibits Factor Xa only; (3) Inhibits both Factor Xa and Thrombin (IIa)',
              '(1) Inhibits Thrombin only; (2) Inhibits both Xa and IIa; (3) Inactive',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Lacking DEFGH renders any length inactive.',
              'Incorrect: Chain length and DEFGH presence dictate selectivity.',
              'Correct: Without DEFGH -> zero ATIII activation. 5–17 saccharides with DEFGH -> allosteric Xa inhibition only. >=18 saccharides with DEFGH -> bridges ATIII + IIa to inhibit both Xa and IIa.',
              'Incorrect: Violates both the DEFGH requirement and 18-saccharide bridging rule.',
            ],
            explanation:
              'Factor Xa inhibition needs only allosteric ATIII activation (>=5 units with DEFGH); thrombin inhibition requires a ternary bridge (>=18 units with DEFGH).',
            highYieldPearl: 'No DEFGH = Inactive; 5–17mer + DEFGH = anti-Xa only; >=18mer + DEFGH = anti-Xa + anti-IIa (1:1 in UFH).',
          }),
          tfQ({
            id: 9048,
            slideNumber: 19,
            label: 'Slide 19 · Q3 & Q4',
            title: 'UFH Physicochemical Properties, Safety in Pregnancy & Reversal',
            category: 'Anticoagulants',
            questionStem: 'Evaluate these True/False UFH properties (Slide 19 questions 3–4):',
            structuresDisplayed: [st('heparin_pentasaccharide', 'I', 19)],
            items: [
              {
                id: 'a',
                statement: 'UFH is a heterogeneous polydisperse sulfated GAG (~15 kDa) administered parenterally (IV/SC) with immediate IV onset.',
                isCorrect: true,
                rationale: 'True: Polyanionic size and charge preclude oral absorption; IV onset is immediate.',
              },
              {
                id: 'b',
                statement: 'UFH does NOT cross the placenta and is safe in pregnancy.',
                isCorrect: true,
                rationale: 'True: High MW and negative charge block placental transfer (unlike teratogenic warfarin).',
              },
              {
                id: 'c',
                statement: 'UFH is cleared predominantly unchanged by renal glomerular filtration and requires avoidance in CKD.',
                isCorrect: false,
                rationale: 'False: UFH is cleared rapidly via saturable reticuloendothelial/endothelial uptake & desulfation, making it preferred over LMWH in severe renal failure.',
              },
              {
                id: 'd',
                statement: 'UFH anticoagulation is rapidly neutralized by basic protamine sulfate, and UFH carries HIT & osteoporosis risks.',
                isCorrect: true,
                rationale: 'True: Positively charged protamine ion-pairs with polyanionic UFH; PF4 binding causes HIT.',
              },
            ],
            explanation:
              'UFH: heterogeneous ~15 kDa polyanion, parenteral, safe in pregnancy, non-renal RES clearance (safe in CKD), reversed 100% by protamine, causes HIT/osteoporosis.',
            highYieldPearl: 'UFH = Safe in pregnancy & CKD; 100% reversed by basic protamine sulfate.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 20 (Exam 3): Anticoagulants II — LMWH Fractionation & Fondaparinux
  // =========================================================================
  makePage(
    20,
    'Anticoagulants II: LMWH Fractionation & Fondaparinux',
    '5 LMWH fractionation principles & 3 Fondaparinux core questions',
    [
      {
        id: 'final_slide_20',
        sectionTitle: 'LMWH & Synthetic Pentasaccharide Fondaparinux',
        block_instructions:
          'Analyze chemical/enzymatic fractionation of UFH into LMWHs (5 questions) and synthetic homogeneous Fondaparinux (3 questions).',
        local_structures: [st('fondaparinux', 'I', 20)],
        questions: [
          tfQ({
            id: 9049,
            slideNumber: 20,
            label: 'Slide 20 · LMWH (Q1–Q5)',
            title: 'LMWH Fractionation Effects (5 Core Questions)',
            category: 'Anticoagulants',
            questionStem: 'Evaluate the 5 consequences of fractionating UFH into Low Molecular Weight Heparins (LMWHs):',
            structuresDisplayed: [st('fondaparinux', 'I', 20)],
            items: [
              {
                id: 'a',
                statement: 'Fractionation yields shorter chains (mean ~4.5 kDa) with lower sulfate density and reduced non-specific protein binding.',
                isCorrect: true,
                rationale: 'True: Yields predictable SC bioavailability (~90%) and weight-based dosing without routine aPTT monitoring.',
              },
              {
                id: 'b',
                statement: 'Because most LMWH fragments are <18 saccharides, they exhibit selective Factor Xa over Thrombin inhibition (anti-Xa:anti-IIa ~2:1 to 4:1).',
                isCorrect: true,
                rationale: 'True: Shorter chains activate ATIII for Xa without bridging thrombin.',
              },
              {
                id: 'c',
                statement: 'LMWHs confer oral bioavailability and cross the blood-brain barrier and placenta.',
                isCorrect: false,
                rationale: 'False: LMWHs remain highly charged polyanions given SC; they are NOT oral and do NOT cross the placenta (safe in pregnancy).',
              },
              {
                id: 'd',
                statement: 'LMWHs carry reduced risk of HIT and osteoporosis compared with UFH.',
                isCorrect: true,
                rationale: 'True: Shorter chains bind PF4 and osteoblasts much less avidly.',
              },
              {
                id: 'e',
                statement: 'LMWHs are cleared predominantly by the kidneys (adjust in CKD) and are only partially (~60–75%) reversed by protamine.',
                isCorrect: true,
                rationale: 'True: Loss of RES clearance shifts elimination to renal filtration; protamine neutralizes anti-IIa but only partially reverses anti-Xa.',
              },
            ],
            explanation:
              'LMWHs (~4.5 kDa): SC only, predictable response, anti-Xa > anti-IIa (2–4:1), lower HIT/osteoporosis, safe in pregnancy, renal clearance, partial (~60–75%) protamine reversal.',
            highYieldPearl: 'LMWH vs UFH: shorter chains -> predictable PK, anti-Xa > anti-IIa, renal clearance, partial protamine reversal.',
          }),
          tfQ({
            id: 9050,
            slideNumber: 20,
            label: 'Slide 20 · Fondaparinux (Q1–Q3)',
            title: 'Fondaparinux (3 Core Questions)',
            category: 'Anticoagulants',
            questionStem: 'Evaluate the 3 core statements regarding synthetic Fondaparinux (Structure I):',
            structuresDisplayed: [st('fondaparinux', 'I', 20)],
            items: [
              {
                id: 'a',
                statement: 'Fondaparinux is the only homogeneous, chemically synthesized polysaccharide anticoagulant (exact 5-mer DEFGH mimic with O-methyl cap).',
                isCorrect: true,
                rationale: 'True: Eliminates animal sourcing and batch heterogeneity; predictable SC response.',
              },
              {
                id: 'b',
                statement: 'It activates ATIII allosterically to inhibit Factor Xa ONLY (zero direct anti-IIa activity) with virtually zero HIT or osteoporosis risk.',
                isCorrect: true,
                rationale: 'True: Too short (5 sugars) to bridge thrombin or bind PF4.',
              },
              {
                id: 'c',
                statement: 'Fondaparinux is cleared via the reticuloendothelial system and can be completely reversed by protamine sulfate.',
                isCorrect: false,
                rationale: 'False: Fondaparinux is cleared renally unchanged (contraindicated if CrCl < 30 mL/min) and CANNOT be reversed by protamine.',
              },
            ],
            explanation:
              'Fondaparinux = synthetic homogeneous 5-mer -> selective anti-Xa via ATIII, zero HIT, renal elimination (contraindicated in severe CKD), NOT reversed by protamine.',
            highYieldPearl: 'Fondaparinux = NO HIT, NO thrombin inhibition, NO protamine reversal, contraindicated in CrCl < 30 mL/min.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 21 (Exam 3): Anticoagulants III — R/S-Warfarin Metabolism Pathways
  // =========================================================================
  makePage(
    21,
    'Anticoagulants III: Warfarin & Stereoselective CYP Metabolism',
    '4-Hydroxycoumarin sodium salt, VKORC1 inhibition & R/S-Warfarin pathways',
    [
      {
        id: 'final_slide_21',
        sectionTitle: 'Warfarin Structure, Pharmacogenomics & R/S Metabolism',
        block_instructions:
          'Analyze Warfarin (racemic 4-hydroxycoumarin sodium salt) across stereoselective R- vs S-enantiomer metabolism, CYP2C9/VKORC1 genetics, and Vitamin K1 reversal.',
        local_structures: [st('warfarin', 'I', 21)],
        questions: [
          mcq({
            id: 9051,
            slideNumber: 21,
            label: 'Slide 21 · Q1',
            title: 'R-Warfarin vs S-Warfarin Potency & CYP Metabolism Pathways',
            category: 'Anticoagulants',
            questionStem:
              'Which statement accurately contrasts the stereoselective potency and hepatic metabolism of (S)-Warfarin versus (R)-Warfarin?',
            options: [
              'Warfarin acts directly on thrombin and its bleeding is reversed by protamine sulfate',
              '(R)-Warfarin is 5x more potent and cleared exclusively by CYP2C9',
              'Both enantiomers have identical potency and are excreted 90% unchanged in urine',
              '(S)-Warfarin is 3–5x more potent and metabolized primarily via CYP2C9 (7-hydroxylation), whereas (R)-Warfarin is cleared via CYP1A2/CYP3A4 and side-chain ketone reduction',
            ],
            correctIndex: 3,
            optionExplanations: [
              'Incorrect: Warfarin indirectly inhibits VKORC1 and is reversed by Vitamin K1 / 4-factor PCC (NOT protamine).',
              'Incorrect: (S) is the more potent eutomer cleared by CYP2C9.',
              'Incorrect: <2% is excreted unchanged; extensive CYP metabolism governs clearance.',
              'Correct: (S)-Warfarin drives ~70% of anticoagulant effect (CYP2C9 6-/7-OH); (R)-Warfarin undergoes CYP1A2/3A4 oxidation and aldo-keto reductase reduction.',
            ],
            explanation:
              'Racemic warfarin sodium (~100% oral F, ~99% albumin bound) shows stereoselective PK/PD: (S)-warfarin is 3–5x more potent and metabolized by CYP2C9 (*2/*3 poor metabolizers bleed easily), while (R)-warfarin uses CYP1A2/CYP3A4.',
            highYieldPearl: '(S)-Warfarin = 3–5x more potent, CYP2C9; (R)-Warfarin = CYP1A2/CYP3A4; Genetics = CYP2C9 + VKORC1.',
          }),
          tfQ({
            id: 9052,
            slideNumber: 21,
            label: 'Slide 21 · Q2',
            title: 'Warfarin Chemistry, Delayed Onset & Reversal',
            category: 'Anticoagulants',
            questionStem: 'Evaluate each statement regarding Warfarin (Structure I):',
            structuresDisplayed: [st('warfarin', 'I', 21)],
            items: [
              {
                id: 'a',
                statement: 'Warfarin is a 4-hydroxycoumarin derivative formulated as an oral sodium salt with ~100% bioavailability.',
                isCorrect: true,
                rationale: 'True: Deprotonation of the acidic enolic 4-OH (pKa ~5.0) yields crystalline warfarin sodium.',
              },
              {
                id: 'b',
                statement: 'Compared with heparin, warfarin exhibits a delayed onset (24–72h) because preformed Factors II, VII, IX, and X must clear from plasma.',
                isCorrect: true,
                rationale: 'True: Blocking VKORC1 prevents gamma-carboxylation of newly synthesized vitamin K-dependent factors.',
              },
              {
                id: 'c',
                statement: 'Warfarin is safe during pregnancy because it cannot cross the placenta.',
                isCorrect: false,
                rationale: 'False: Warfarin is a small lipophilic molecule that crosses the placenta and causes fetal warfarin syndrome (teratogenic).',
              },
              {
                id: 'd',
                statement: 'Warfarin-associated hemorrhage is reversed by Vitamin K1 (phytonadione) or 4-factor PCC, NOT protamine.',
                isCorrect: true,
                rationale: 'True: Vitamin K1 bypasses VKORC1 via alternative quinone reductases; PCC replaces factors immediately.',
              },
            ],
            explanation:
              'Warfarin inhibits VKORC1 indirectly -> delayed onset, teratogenic in pregnancy, polymorphic CYP2C9/VKORC1 sensitivity, reversed by Vitamin K1/PCC.',
            highYieldPearl: 'Warfarin = ~100% oral F, ~99% PPB, crosses placenta (teratogen), reversed by Vitamin K1 / PCC.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 22 (Exam 3): Anticoagulants IV — Dabigatran vs Rivaroxaban (3-Bullet Compare & Contrast)
  // =========================================================================
  makePage(
    22,
    'Anticoagulants IV: Dabigatran vs Rivaroxaban',
    '3-bullet Compare and contrast... (Direct Thrombin vs Direct Factor Xa Inhibitors)',
    [
      {
        id: 'final_slide_22',
        sectionTitle: 'DOAC Head-to-Head: Dabigatran (I) vs Rivaroxaban (II)',
        block_instructions:
          'Compare and contrast Structure I (Dabigatran active form) and Structure II (Rivaroxaban) across target/conformation, prodrug/stereochemistry, and elimination routes.',
        local_structures: [
          st('dabigatran', 'I', 22),
          st('rivaroxaban', 'II', 22),
        ],
        questions: [
          tfQ({
            id: 9053,
            slideNumber: 22,
            label: 'Slide 22 · Q1',
            title: 'Compare & Contrast: Dabigatran (I) vs Rivaroxaban (II)',
            category: 'Anticoagulants',
            questionStem: 'Evaluate the comparative statements for Drug I (Dabigatran) and Drug II (Rivaroxaban):',
            structuresDisplayed: [
              st('dabigatran', 'I', 22),
              st('rivaroxaban', 'II', 22),
            ],
            items: [
              {
                id: 'a',
                statement: 'Both drugs are reversible, competitive, active-site small-molecule peptidomimetic DOACs.',
                isCorrect: true,
                rationale: 'True: Neither is a polysaccharide or irreversible inhibitor.',
              },
              {
                id: 'b',
                statement: 'Drug I directly inhibits Factor IIa (thrombin) via a basic benzamidine–Asp189 salt bridge, whereas Drug II directly inhibits Factor Xa in an L-shaped conformation.',
                isCorrect: true,
                rationale: 'True: L-shaped S1–S4 spanning conformation is a hallmark of Factor Xa inhibitors like Rivaroxaban.',
              },
              {
                id: 'c',
                statement: 'Drug I is administered orally as an active drug, whereas Drug II is administered as an oral double prodrug.',
                isCorrect: false,
                rationale: 'False (inverted): Dabigatran is amphoteric/polar and requires the double prodrug dabigatran etexilate for oral dosing; Rivaroxaban is active directly.',
              },
              {
                id: 'd',
                statement: 'Drug II activity is stereochemistry-dependent ((5S)-oxazolidinone eutomer), whereas Drug I is achiral.',
                isCorrect: true,
                rationale: 'True: Rivaroxaban requires the (5S)-oxazolidinone center; Dabigatran is achiral.',
              },
              {
                id: 'e',
                statement: 'Drug I is ~80% excreted unchanged renally (caution in CKD), whereas Drug II undergoes extensive (~66%) hepatic CYP metabolism (avoid in severe hepatic impairment).',
                isCorrect: true,
                rationale: 'True: Renal failure elevates Dabigatran; Child-Pugh B/C hepatic impairment contraindicates Rivaroxaban.',
              },
            ],
            explanation:
              'Dabigatran = benzimidazole DTI, amphoteric, double prodrug (etexilate), ~80% renal unchanged. Rivaroxaban = (5S)-oxazolidinone Factor Xa inhibitor, L-shaped, active parent, ~66% hepatic CYP metabolism.',
            highYieldPearl: 'Dabigatran = IIa, double prodrug, 80% renal. Rivaroxaban = Xa, L-shaped (5S) active drug, hepatic CYP.',
          }),
          mcq({
            id: 9054,
            slideNumber: 22,
            label: 'Slide 22 · Q2',
            title: 'Dabigatran Salt Bridge vs Rivaroxaban S1/S4 Fit',
            category: 'Anticoagulants',
            questionStem:
              'Which pharmacophore in Dabigatran (I) interacts with Asp189 in thrombin’s S1 pocket, and why is active dabigatran formulated as dabigatran etexilate?',
            options: [
              'Basic positively charged benzamidine (amidino) forms an ionic salt bridge with Asp189; ester + hexyl carbamate masking hides both ionic charges for oral absorption',
              'Chlorothiophene binds Asp189; S-oxidation activates it in the liver',
              'Guanidine binds Factor Xa S4; phosphorylation enables oral absorption',
              'Acidic carboxylate binds Asp189; amide hydrolysis activates it in blood',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Asp189 is anionic and binds the cationic amidine; dabigatran etexilate masks both the -COOH (ethyl ester) and amidine (hexyl carbamate) to allow GI absorption.',
              'Incorrect: Chlorothiophene is Rivaroxaban’s S1 substituent.',
              'Incorrect: Argatroban has guanidine; Dabigatran has amidine.',
              'Incorrect: Anionic carboxylate would repel Asp189.',
            ],
            explanation:
              'Dabigatran etexilate is a classic double prodrug cleaved by esterases to unmask both the carboxylate and benzamidine.',
            highYieldPearl: 'Dabigatran etexilate = ethyl ester + hexyl carbamate double prodrug -> active zwitterion dabigatran.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 23 (Exam 3): Antiarrhythmics I — Quinidine (Prototype) 6 Questions
  // =========================================================================
  makePage(
    23,
    'Antiarrhythmics I: Quinidine (Prototype)',
    'Class IA quinoline alkaloid — 6-question comprehensive SAR & clinical profile',
    [
      {
        id: 'final_slide_23',
        sectionTitle: 'Quinidine (Prototype, Class IA)',
        block_instructions:
          'Master all 6 high-yield Quinidine questions: chemical/mechanistic class, electrophysiology, pKa basicity, CYP3A4/CYP2D6, autonomic effects, and cinchonism.',
        local_structures: [st('quinidine', 'Prototype', 23)],
        questions: [
          mcq({
            id: 9055,
            slideNumber: 23,
            label: 'Slide 23 · Q1–Q2',
            title: 'Chemical Class, Vaughan-Williams Subclass & Action Potential',
            category: 'Antiarrhythmics',
            questionStem:
              'How is Quinidine (Prototype) classified chemically and electrophysiologically, and how does it alter the cardiac action potential?',
            options: [
              'Benzofuran; Class III agent with zero Na+ channel blockade',
              'Cinchona quinoline alkaloid (dextrorotatory diastereomer of quinine); Class IA agent blocking Nav1.5 (moderately depresses Phase 0) and IKr (prolongs APD/QT -> TdP)',
              'Phenylalkylamine; Class IV AV nodal L-type Ca2+ channel blocker',
              'Xylene amide; Class IB agent shortening APD without QT prolongation',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Describes Amiodarone.',
              'Correct: Quinidine is a Class IA Cinchona alkaloid blocking both fast Na+ (Phase 0) and IKr K+ channels (Phase 3 repolarization -> TdP treated with IV MgSO4).',
              'Incorrect: Describes Verapamil.',
              'Incorrect: Describes Lidocaine.',
            ],
            explanation:
              'Class IA agents moderately depress Phase 0 upstroke while blocking IKr to prolong APD and effective refractory period, creating TdP risk.',
            highYieldPearl: 'Quinidine = Class IA Cinchona quinoline alkaloid -> slows Phase 0 & prolongs APD/QT (treat TdP with IV MgSO4).',
          }),
          mcq({
            id: 9056,
            slideNumber: 23,
            label: 'Slide 23 · Q3–Q4',
            title: 'Quinidine Acid-Base Basicity & Hepatic CYP Profile',
            category: 'Antiarrhythmics',
            questionStem:
              'Which nitrogen atom in Quinidine is dramatically more basic (protonated at pH 7.4), and what are its key CYP450 substrate/inhibitor interactions?',
            options: [
              'Aromatic quinoline nitrogen (pKa ~10) >> quinuclidine amine; excreted 100% unchanged',
              'Quinidine is neutral and induces CYP2C9',
              'Aliphatic quinuclidine tertiary amine (pKa ~8.8) >> aromatic quinoline nitrogen (pKa ~4.2); metabolized by CYP3A4 to active 3-hydroxyquinidine and is a strong CYP2D6 inhibitor',
              'Both nitrogens are strongly acidic; metabolized by NAT2 acetylation',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Aromatic sp2 quinoline N has weak basicity (~4.2).',
              'Incorrect: Quinidine inhibits CYP2D6 (blocking codeine -> morphine bioactivation).',
              'Correct: The sp3 quinuclidine bridgehead amine is strongly basic (protonated cationic at pH 7.4 for Na+ channel pore block); CYP3A4 forms active 3-OH-quinidine while Quinidine potently inhibits CYP2D6.',
              'Incorrect: Quinidine is a dibasic alkaloid.',
            ],
            explanation:
              'Quinidine has 4 chiral centers, a protonated quinuclidine amine (pKa 8.8), active CYP3A4 metabolite 3-hydroxyquinidine, and strong CYP2D6 inhibition.',
            highYieldPearl: 'Quinuclidine N (pKa 8.8) >> Quinoline N (pKa 4.2); CYP3A4 substrate (active 3-OH) + potent CYP2D6 inhibitor.',
          }),
          tfQ({
            id: 9057,
            slideNumber: 23,
            label: 'Slide 23 · Q5–Q6',
            title: 'Quinidine Autonomic Effects & Cinchonism Toxicity',
            category: 'Antiarrhythmics',
            questionStem: 'Evaluate the remaining Quinidine clinical statements (questions 5–6):',
            structuresDisplayed: [st('quinidine', 'Prototype', 23)],
            items: [
              {
                id: 'a',
                statement: 'Quinidine exerts antimuscarinic (vagolytic) activity that can paradoxically accelerate AV nodal conduction (requiring AV nodal blockade in AFib) plus alpha-1 blockade causing hypotension.',
                isCorrect: true,
                rationale: 'True: Vagolytic acceleration of AV conduction can trigger 1:1 ventricular response in atrial flutter/fibrillation.',
              },
              {
                id: 'b',
                statement: 'Quinidine is associated with "cinchonism" (tinnitus, headache, blurred vision, GI distress, psychosis) and immune thrombocytopenia.',
                isCorrect: true,
                rationale: 'True: Classic dose-limiting toxicity of Cinchona alkaloids.',
              },
              {
                id: 'c',
                statement: 'Quinidine decreases serum digoxin concentrations by stimulating renal excretion.',
                isCorrect: false,
                rationale: 'False: Quinidine inhibits P-glycoprotein and doubles serum digoxin levels, precipitating digoxin toxicity.',
              },
            ],
            explanation:
              'Quinidine causes vagolytic AV acceleration, alpha-1 hypotension, P-gp inhibition (increases digoxin), cinchonism, and TdP.',
            highYieldPearl: 'Quinidine toxicities: Cinchonism, TdP (IKr block), alpha-1 hypotension, vagolytic AV surge, P-gp -> ↑ Digoxin.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 24 (Exam 3): Antiarrhythmics II — Propafenone, Lidocaine, Disopyramide Ranking
  // =========================================================================
  makePage(
    24,
    'Antiarrhythmics II: Class IA, IB & IC Sodium Channel Affinity',
    'Propafenone (I), Lidocaine (II), Disopyramide (III) — Na+ channel affinity ranking I > III > II',
    [
      {
        id: 'final_slide_24',
        sectionTitle: 'Class I Antiarrhythmics I–III',
        block_instructions:
          'Rank Structures I–III by cardiac Nav1.5 sodium channel affinity / Phase 0 depression (I > III > II) and identify their distinct chemical classes and adverse effects.',
        local_structures: [
          st('propafenone', 'I', 24),
          st('lidocaine', 'II', 24),
          st('disopyramide', 'III', 24),
        ],
        questions: [
          rankQ({
            id: 9058,
            slideNumber: 24,
            label: 'Slide 24 · Q1',
            title: 'Rank Cardiac Na+ Channel Affinity / Phase 0 Depression',
            category: 'Antiarrhythmics',
            questionStem:
              'Rank Structures I, II, and III in DECREASING order of cardiac Na+ channel affinity / Phase 0 depression (Strongest to Weakest):',
            rankingPrompt: 'Order from Rank 1 (Strongest Na+ blockade) to Rank 3 (Weakest):',
            rankingLabels: {
              top: 'Rank 1: Strongest Na+ Blockade',
              bottom: 'Rank 3: Weakest Na+ Blockade',
            },
            items: [
              {
                id: 'lidocaine',
                label: 'Structure II (2,6-Xylidide glycine amide scaffold)',
                correctRank: 3,
                rationale: 'Rank 3 (Weakest, Class IB — Lidocaine): dissociates rapidly (<1s), targeting ischemic depolarized tissue and shortening APD.',
              },
              {
                id: 'propafenone',
                label: 'Structure I (Phenoxypropanolamine aryl ketone scaffold)',
                correctRank: 1,
                rationale: 'Rank 1 (Strongest, Class IC — Propafenone): binds most tightly and dissociates slowest (>10s) from Nav1.5, markedly slowing Phase 0.',
              },
              {
                id: 'disopyramide',
                label: 'Structure III (Pyridine diisopropylamide scaffold)',
                correctRank: 2,
                rationale: 'Rank 2 (Intermediate, Class IA — Disopyramide): exhibits intermediate dissociation kinetics (1–10s) plus IKr/APD prolongation.',
              },
            ],
            structuresDisplayed: [
              st('propafenone', 'I', 24),
              st('lidocaine', 'II', 24),
              st('disopyramide', 'III', 24),
            ],
            explanation:
              'Cardiac Na+ channel affinity & Phase 0 depression follow Class IC > Class IA > Class IB: Structure I (Propafenone) > Structure III (Disopyramide) > Structure II (Lidocaine).',
            highYieldPearl: 'Class I Na+ Affinity Ranking: I Propafenone (IC) > III Disopyramide (IA) > II Lidocaine (IB).',
          }),
          matchQ({
            id: 9059,
            slideNumber: 24,
            label: 'Slide 24 · Q2',
            title: 'Match Class I Agents I–III to Chemical Class & Side Effects',
            category: 'Antiarrhythmics',
            questionStem: 'Match Structures I–III to their chemical class, APD effect, and signature toxicity/PK:',
            structuresDisplayed: [
              st('propafenone', 'I', 24),
              st('lidocaine', 'II', 24),
              st('disopyramide', 'III', 24),
            ],
            targets: [
              {
                id: 'a',
                label: 'Amino butamide (Class IA): prolongs APD/QT (TdP); strong anticholinergic side effects & negative inotropy',
                acceptedId: 'disopyramide',
                rationale: 'Structure III (Disopyramide) causes urinary retention, dry mouth, blurred vision, and worsens glaucoma/HF.',
              },
              {
                id: 'b',
                label: 'Phenoxypropanolamine (Class IC): no APD change; CYP2D6 polymorphism & beta-blocking bronchospasm/bradycardia',
                acceptedId: 'propafenone',
                rationale: 'Structure I (Propafenone) shares the aryloxypropanolamine backbone of beta-blockers and depends on CYP2D6.',
              },
              {
                id: 'c',
                label: 'Xylene amide (Class IB): shortens APD; IV only for acute ventricular arrhythmias (ortho-methyl shield)',
                acceptedId: 'lidocaine',
                rationale: 'Structure II (Lidocaine) suffers high hepatic first-pass clearance (active MEGX metabolite) and is restricted to IV.',
              },
            ],
            explanation:
              'I = Propafenone (Class IC, beta-blocker-like); II = Lidocaine (Class IB, IV xylene amide); III = Disopyramide (Class IA, strong anticholinergic).',
            highYieldPearl: 'Propafenone = beta-blockade + CYP2D6; Lidocaine = IV acute VT; Disopyramide = atropine-like anticholinergic.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 25 (Exam 3): Antiarrhythmics III — Amiodarone (4-Bullet Consider...)
  // =========================================================================
  makePage(
    25,
    'Antiarrhythmics III: Amiodarone (Consider...)',
    '4-bullet Consider... battery & Dronedarone iodine-free SAR',
    [
      {
        id: 'final_slide_25',
        sectionTitle: 'Amiodarone Class III Profile',
        block_instructions:
          'Analyze Amiodarone across its 4 Consider... dimensions: multi-channel pharmacology, extreme lipophilicity/PK, iodine-related/organ toxicities, and Dronedarone modification.',
        local_structures: [st('amiodarone', 'I', 25)],
        questions: [
          tfQ({
            id: 9060,
            slideNumber: 25,
            label: 'Slide 25 · Q1',
            title: 'Amiodarone 4-Bullet Consider... Check',
            category: 'Antiarrhythmics',
            questionStem: 'Evaluate the 4-bullet Consider... statements on Amiodarone (Structure I):',
            structuresDisplayed: [st('amiodarone', 'I', 25)],
            items: [
              {
                id: 'a',
                statement: 'Chemically it is a diiodinated 2-butylbenzofuran Class III agent that predominantly blocks IKr K+ channels alongside Class I (Na+), Class II (beta), and Class IV (Ca2+) blockade.',
                isCorrect: true,
                rationale: 'True: Multi-channel blockade prolongs APD/ERP across all cardiac tissues while maintaining remarkably low TdP risk.',
              },
              {
                id: 'b',
                statement: 'Due to extreme lipophilicity (cLogP ~7.5) and tissue sequestration, it has an ultra-long terminal half-life (25–100 days; ~58 days) and forms active N-desethylamiodarone via CYP3A4.',
                isCorrect: true,
                rationale: 'True: Slow redistribution from adipose and muscle creates weeks-to-months elimination persistence.',
              },
              {
                id: 'c',
                statement: 'Its twin iodine atoms contribute to both hypothyroidism (Wolff-Chaikoff) and hyperthyroidism (Jod-Basedow), alongside pulmonary fibrosis, corneal microdeposits, blue-gray skin, and hepatotoxicity.',
                isCorrect: true,
                rationale: 'True: Contains ~37% iodine by weight; requires baseline/periodic PFTs, LFTs, and TFTs.',
              },
              {
                id: 'd',
                statement: 'Replacing the twin iodines with a polar methanesulfonamide group (as in Dronedarone) increases thyroid toxicity and lengthens half-life to 90 days.',
                isCorrect: false,
                rationale: 'False: Removing iodines and adding the methanesulfonamide in Dronedarone ELIMINATES thyroid toxicity and reduces cLogP (~4.0) and half-life (~24–30 hours).',
              },
            ],
            explanation:
              'Amiodarone = multi-channel Class III benzofuran, cLogP ~7.5, t1/2 ~58 days, active N-desethylamiodarone, iodine-mediated thyroid + pulmonary/hepatic/corneal/skin toxicity. Dronedarone removes iodines and adds -NHSO2Me to slash t1/2 to ~24h.',
            highYieldPearl: 'Amiodarone (twin iodines, t1/2 ~58d) -> Dronedarone (no iodines + methanesulfonamide, t1/2 ~24h, contraindicated in symptomatic HF).',
          }),
          mcq({
            id: 9061,
            slideNumber: 25,
            label: 'Slide 25 · Q2',
            title: 'Amiodarone Low TdP Incidence & Dronedarone SAR',
            category: 'Antiarrhythmics',
            questionStem:
              'Despite markedly prolonging the QT interval, why does Amiodarone rarely precipitate Torsades de Pointes (TdP), and how does Dronedarone modify its structure?',
            options: [
              'Amiodarone is excreted unchanged in urine within 2 hours',
              'Amiodarone only blocks beta-1 receptors; Dronedarone removes the benzofuran ring',
              'Amiodarone concurrently blocks inward L-type Ca2+ and late Na+ currents preventing early afterdepolarizations; Dronedarone deletes both iodines and adds a C5-methanesulfonamide to lower lipophilicity',
              'Amiodarone fails to enter cardiac myocytes; Dronedarone adds two bromine atoms',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Amiodarone is hepatically/biliary cleared with a ~58-day half-life.',
              'Incorrect: Dronedarone retains the 2-butylbenzofuran core.',
              'Correct: Balanced multi-channel blockade suppresses EADs despite QT prolongation; Dronedarone removes iodine (no thyroid toxicity) and adds polar -NHSO2Me (shorter t1/2).',
              'Incorrect: Amiodarone concentrates heavily in myocardium; Dronedarone is unhalogenated.',
            ],
            explanation:
              'Dronedarone preserves the benzofuran multi-channel scaffold while eliminating iodine toxicity and excessive adipose accumulation.',
            highYieldPearl: 'Amiodarone prolongs QT with low TdP due to balanced Ca2+/late INa blockade.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 26 (Exam 3): Heart Failure I — Digoxin (Prototype) 4 Questions
  // =========================================================================
  makePage(
    26,
    'Heart Failure I: Digoxin (Prototype)',
    'Cardiotonic glycoside — 4-question SAR (Aglycone PD vs Glycone PK), MOA & elimination',
    [
      {
        id: 'final_slide_26',
        sectionTitle: 'Digoxin (Prototype)',
        block_instructions:
          'Analyze Digoxin (Prototype) across Na+/K+-ATPase mechanism, Aglycone vs Glycone SAR, renal/gut-flora PK, and narrow therapeutic index.',
        local_structures: [st('digoxin', 'Prototype', 26)],
        questions: [
          mcq({
            id: 9062,
            slideNumber: 26,
            label: 'Slide 26 · Q1–Q2',
            title: 'Digoxin MOA & Aglycone (PD) vs Glycone (PK) SAR',
            category: 'Heart Failure',
            questionStem:
              'Which statement accurately separates the pharmacodynamic and pharmacokinetic domains of Digoxin (Prototype)?',
            options: [
              'The aglycone (U-shaped cis/trans/cis steroid + C14-beta-OH + C17-beta unsaturated lactone) binds Na+/K+-ATPase (PD), whereas the trisaccharide glycone slows dissociation and governs distribution/t1/2 ~36–48h (PK)',
              'Digoxin activates Na+/K+-ATPase to lower intracellular Ca2+ transients',
              'The trisaccharide glycone directly inhibits Na+/K+-ATPase (PD), whereas the steroid core merely improves water solubility (PK)',
              'A planar trans/trans/trans glucocorticoid ring junction is required for positive inotropy',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Aglycone = PD (U-shaped cis/trans/cis + C14-beta-OH + C17-beta unsaturated butyrolactone); Glycone = PK (3 digitoxose sugars).',
              'Incorrect: Digoxin INHIBITS Na+/K+-ATPase, raising intracellular Na+, decreasing NCX Ca2+ extrusion, and increasing SR Ca2+ release.',
              'Incorrect: Reverses PD and PK roles.',
              'Incorrect: Planar trans/trans/trans glucocorticoids lack positive inotropic cardenolide activity.',
            ],
            explanation:
              'Aglycone = PD target engagement; Glycone = PK distribution/dissociation/half-life. Inhibition of Na+/K+-ATPase raises intracellular Ca2+ (+inotropy) and increases vagal tone (-chronotropy/AV slowing).',
            highYieldPearl: 'Digoxin SAR: Aglycone = PD (cis/trans/cis + C14-OH + C17 unsaturated lactone); Glycone = PK (36–48h t1/2).',
          }),
          tfQ({
            id: 9063,
            slideNumber: 26,
            label: 'Slide 26 · Q3–Q4',
            title: 'Digoxin Renal Clearance, Gut Flora & Toxicity Check',
            category: 'Heart Failure',
            questionStem: 'Evaluate the pharmacokinetic and clinical toxicity statements for Digoxin (Questions 3–4):',
            structuresDisplayed: [st('digoxin', 'Prototype', 26)],
            items: [
              {
                id: 'a',
                statement: 'Digoxin is eliminated 60–80% unchanged by the kidneys (via filtration and P-gp); dose must be reduced in renal dysfunction and with P-gp inhibitors (amiodarone, verapamil, quinidine).',
                isCorrect: true,
                rationale: 'True: Renal elimination predominates; P-gp inhibitors spike plasma digoxin.',
              },
              {
                id: 'b',
                statement: 'Enterohepatic recirculation and slow two-compartment tissue distribution contribute to its 36–48h half-life.',
                isCorrect: true,
                rationale: 'True: Serum levels must be drawn >=6–8h post-dose after tissue distribution equilibrates.',
              },
              {
                id: 'c',
                statement: 'Gut anaerobe Eggerthella lenta can reduce the C17 unsaturated lactone to inactive dihydrodigoxin in ~10% of patients.',
                isCorrect: true,
                rationale: 'True: Broad-spectrum macrolide/tetracycline antibiotics kill E. lenta and precipitate sudden digoxin toxicity.',
              },
              {
                id: 'd',
                statement: 'Hyperkalemia competitively potentiates digoxin binding to Na+/K+-ATPase and triggers yellow-green halos (xanthopsia).',
                isCorrect: false,
                rationale: 'False: HYPOKALEMIA (e.g. from loop/thiazide diuretics) reduces K+ competition at Na+/K+-ATPase and precipitates digoxin toxicity; overdose itself can cause hyperkalemia.',
              },
            ],
            explanation:
              'Digoxin: 60–80% renal unchanged (P-gp substrate), E. lenta lactone reduction, hypokalemia precipitates toxicity, reversed by Digoxin Immune Fab.',
            highYieldPearl: 'Hypokalemia precipitates digoxin toxicity; E. lenta inactivates C17 lactone; Digibind reverses overdose.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 27 (Exam 3): Heart Failure II — Metoprolol (I) vs Dopamine (II)
  // =========================================================================
  makePage(
    27,
    'Heart Failure II: Metoprolol vs Dopamine (SAR & Inotropy)',
    'Aryloxypropanolamine cardioselective beta-1 blocker vs Catecholethylamine agonist',
    [
      {
        id: 'final_slide_27',
        sectionTitle: 'Adrenergic Heart Failure Modulators I & II',
        block_instructions:
          'Compare Structure I (Metoprolol) and Structure II (Dopamine) across scaffold, receptor action, COMT susceptibility, and acute vs chronic HF roles.',
        local_structures: [
          st('metoprolol', 'I', 27),
          st('dopamine', 'II', 27),
        ],
        questions: [
          matchQ({
            id: 9064,
            slideNumber: 27,
            label: 'Slide 27 · Q1',
            title: 'Identify Heart Failure Drugs I & II',
            category: 'Heart Failure',
            questionStem: 'Match Structures I and II to their chemical and hemodynamic profiles:',
            structuresDisplayed: [
              st('metoprolol', 'I', 27),
              st('dopamine', 'II', 27),
            ],
            targets: [
              {
                id: 'a',
                label: 'IV catecholethylamine lacking beta-OH; dose-dependent D1/beta-1/alpha-1 agonist for acute shock resuscitation (COMT/MAO substrate)',
                acceptedId: 'dopamine',
                rationale: 'Structure II (Dopamine) increases contractility acutely via beta-1 and vasoconstricts via alpha-1 at higher infusion rates.',
              },
              {
                id: 'b',
                label: 'Oral aryloxypropanolamine cardioselective beta-1 antagonist improving chronic HFrEF survival (negative inotrope/chronotrope)',
                acceptedId: 'metoprolol',
                rationale: 'Structure I (Metoprolol succinate) prevents chronic catecholamine toxicity and improves mortality in HFrEF.',
              },
            ],
            explanation:
              'I = Metoprolol (chronic oral HFrEF survival benefit; lacks catechol ring); II = Dopamine (acute IV shock positive inotrope/vasopressor; degraded by COMT/MAO).',
            highYieldPearl: 'Metoprolol (I) = oral chronic HFrEF survival; Dopamine (II) = IV acute hemodynamic support.',
          }),
          mcq({
            id: 9065,
            slideNumber: 27,
            label: 'Slide 27 · Q2',
            title: 'Metabolic Reason Dopamine Lacks Oral Bioavailability',
            category: 'Heart Failure',
            questionStem:
              'Why is Structure I (Metoprolol) orally bioavailable while Structure II (Dopamine) must be administered by continuous IV infusion?',
            options: [
              'Structure I is a quaternary ammonium salt; Structure II is a steroid lactone',
              'Structure II possesses an ortho-dihydroxy catechol ring and primary amine rapidly destroyed by GI/hepatic COMT and MAO; Structure I lacks a catechol ring',
              'Structure II is inactivated by RBC esterases within 1 minute',
              'Structure I is transported across enterocytes via LAT1',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Neither is quaternary or a steroid.',
              'Correct: COMT strictly targets ortho-dihydroxybenzene (catechol) rings and MAO oxidizes the unsubstituted primary ethylamine of Dopamine.',
              'Incorrect: RBC esterases cleave esmolol/clevidipine.',
              'Incorrect: LAT1 transports amino acids like methyldopa.',
            ],
            explanation:
              'Replacing the catechol diol with para-substituted phenoxypropanolamine protects Metoprolol from COMT and permits oral therapy.',
            highYieldPearl: 'Catechol ring = rapid COMT + MAO first-pass destruction (IV only for Dopamine).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 28 (Exam 3): Heart Failure III — Verbatim 8-Statement T/F (Metoprolol vs Dopamine)
  // =========================================================================
  makePage(
    28,
    'Heart Failure III: Metoprolol vs Dopamine (8-Statement Battery)',
    'Complete 8-statement True/False comparative assessment',
    [
      {
        id: 'final_slide_28',
        sectionTitle: 'Metoprolol (I) vs Dopamine (II) — 8-Statement True/False Battery',
        block_instructions:
          'Carefully evaluate all 8 statements comparing Drug I (Metoprolol) and Drug II (Dopamine).',
        local_structures: [
          st('metoprolol', 'I', 28),
          st('dopamine', 'II', 28),
        ],
        questions: [
          tfQ({
            id: 9066,
            slideNumber: 28,
            label: 'Slide 28 · Q1',
            title: 'Metoprolol (I) vs Dopamine (II) 8-Statement True/False Battery',
            category: 'Heart Failure',
            questionStem: 'Consider Drug I (Metoprolol) and Drug II (Dopamine) and state whether each of the 8 statements is True or False:',
            structuresDisplayed: [
              st('metoprolol', 'I', 28),
              st('dopamine', 'II', 28),
            ],
            items: [
              {
                id: 'a',
                statement: 'Chemically, Drug I is an aryloxypropanolamine whereas Drug II is a catecholethylamine.',
                isCorrect: true,
                rationale: 'True: Metoprolol contains the -OCH2CH(OH)CH2NH- linker; Dopamine is 3,4-dihydroxyphenylethylamine.',
              },
              {
                id: 'b',
                statement: 'Mechanistically, Drug I is a selective beta-1 antagonist whereas Drug II is a dose-dependent D1, beta-1, and alpha-1 agonist.',
                isCorrect: true,
                rationale: 'True: Metoprolol blocks beta-1; Dopamine stimulates D1 (low), beta-1 (mid), and alpha-1 (high dose).',
              },
              {
                id: 'c',
                statement: 'Both molecules are positive inotropic agents.',
                isCorrect: false,
                rationale: 'False: Metoprolol (I) is a negative inotrope; only Dopamine (II) increases contractility.',
              },
              {
                id: 'd',
                statement: 'Drug I is orally active whereas Drug II is administered parenterally (IV infusion) due to rapid COMT and MAO metabolism.',
                isCorrect: true,
                rationale: 'True: Dopamine has negligible oral bioavailability and a ~2 min IV half-life.',
              },
              {
                id: 'e',
                statement: 'Drug I is used chronically to improve survival in HFrEF, whereas Drug II is restricted to acute hemodynamic support in shock.',
                isCorrect: true,
                rationale: 'True: Metoprolol succinate reduces HFrEF mortality; Dopamine supports acute hypotension/cardiogenic shock.',
              },
              {
                id: 'f',
                statement: 'Both drugs are rapidly inactivated by Catechol-O-Methyltransferase (COMT).',
                isCorrect: false,
                rationale: 'False: Only Dopamine (II) has a catechol ring required for COMT; Metoprolol lacks a catechol and is metabolized by CYP2D6.',
              },
              {
                id: 'g',
                statement: 'Drug II possesses a chiral beta-hydroxyl group, whereas Drug I is achiral.',
                isCorrect: false,
                rationale: 'False (inverted): Dopamine LACKS a beta-OH group (achiral); Metoprolol possesses a chiral C2-OH in its propanolamine chain!',
              },
              {
                id: 'h',
                statement: 'Drug I is contraindicated for initiation during acute decompensated pulmonary edema, while Drug II extravasation is treated locally with phentolamine.',
                isCorrect: true,
                rationale: 'True: Beta-blockers worsen acute decompensated pump failure; alpha-blocker phentolamine reverses dopamine-induced alpha-1 ischemic necrosis.',
              },
            ],
            explanation:
              'True: a, b, d, e, h. False: c (Metoprolol is negative inotrope), f (only Dopamine is COMT substrate), g (Dopamine lacks beta-OH and is achiral; Metoprolol is chiral).',
            highYieldPearl: 'Dopamine lacks the benzylic beta-OH of NE/Epi and is achiral; Metoprolol lacks the catechol ring (immune to COMT).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 29 (Exam 3): Heart Failure IV — Ivabradine vs Milrinone (4-Bullet Compare & Contrast)
  // =========================================================================
  makePage(
    29,
    'Heart Failure IV: Ivabradine vs Milrinone',
    '4-bullet Compare and contrast... (If Pacemaker Blocker vs PDE3 Inodilator)',
    [
      {
        id: 'final_slide_29',
        sectionTitle: 'Ivabradine (I) vs Milrinone (II)',
        block_instructions:
          'Compare and contrast Structure I (Ivabradine) and Structure II (Milrinone) across all 4 Compare and contrast... bullets.',
        local_structures: [
          st('ivabradine', 'I', 29),
          st('milrinone', 'II', 29),
        ],
        questions: [
          tfQ({
            id: 9067,
            slideNumber: 29,
            label: 'Slide 29 · Q1',
            title: 'Compare & Contrast: Ivabradine (I) vs Milrinone (II)',
            category: 'Heart Failure',
            questionStem: 'Evaluate the 4-bullet Compare & Contrast battery for Drug I (Ivabradine) and Drug II (Milrinone):',
            structuresDisplayed: [
              st('ivabradine', 'I', 29),
              st('milrinone', 'II', 29),
            ],
            items: [
              {
                id: 'a',
                statement: 'Chemical Class & Target: Drug I is a benzazepinone blocking SA-nodal HCN (If "funny") channels, whereas Drug II is a bipyridine/pyridone inhibiting PDE3.',
                isCorrect: true,
                rationale: 'True: Ivabradine selectively blocks hyperpolarization-activated cyclic nucleotide-gated If channels; Milrinone inhibits intracellular PDE3.',
              },
              {
                id: 'b',
                statement: 'Hemodynamic Effect: Drug I purely slows heart rate (negative chronotrope with zero negative inotropy or BP drop), whereas Drug II is an inodilator (positive inotrope + vasodilator).',
                isCorrect: true,
                rationale: 'True: Ivabradine reduces SA nodal slope of Phase 4 depolarization; Milrinone elevates cAMP in myocardium and vascular smooth muscle.',
              },
              {
                id: 'c',
                statement: 'Route & Clinical Role: Drug I is used orally in chronic HFrEF (sinus rhythm HR >=70 bpm), whereas Drug II is used IV (lactate salt) for acute decompensated HF.',
                isCorrect: true,
                rationale: 'True: Chronic oral Milrinone increases mortality; acute IV infusion supports low-output decompensation.',
              },
              {
                id: 'd',
                statement: 'Elimination & Active Metabolite: Both drugs are excreted >80% unchanged by the kidneys with zero CYP metabolism.',
                isCorrect: false,
                rationale: 'False: Milrinone (II) is ~80–85% excreted renally unchanged, whereas Ivabradine (I) undergoes extensive hepatic CYP3A4 metabolism to an active N-demethylated metabolite (S-18982).',
              },
            ],
            explanation:
              'Ivabradine (I) = oral benzazepinone If channel blocker, pure HR slowing, CYP3A4 -> active N-demethyl metabolite. Milrinone (II) = IV bipyridine PDE3 inodilator, ~80–85% renal unchanged.',
            highYieldPearl: 'Ivabradine = pure negative chronotrope (If blocker, CYP3A4); Milrinone = IV PDE3 inodilator (~80–85% renal).',
          }),
          mcq({
            id: 9068,
            slideNumber: 29,
            label: 'Slide 29 · Q2',
            title: 'Electrophysiological & Visual Side Effect of Ivabradine',
            category: 'Heart Failure',
            questionStem:
              'Why is Ivabradine (I) restricted to patients in normal sinus rhythm, and what unique visual symptom occurs due to retinal Ih channel blockade?',
            options: [
              'Ivabradine blocks AV nodal L-type Ca2+ channels causing optic neuritis',
              'Ivabradine releases retinal nitric oxide causing corneal microdeposits',
              'If channels reside in the SA node (ineffective in atrial fibrillation); cross-blockade of retinal Ih channels causes luminous visual phenomena (phosphenes)',
              'If channels reside in ventricular Purkinje fibers; triggers xanthopsia (yellow halos)',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: L-type Ca2+ channel blockers are Class IV.',
              'Incorrect: Corneal microdeposits are caused by amiodarone.',
              'Correct: SA-nodal pacing requires sinus rhythm; homologous retinal Ih channels mediate transient brightness/phosphenes.',
              'Incorrect: Xanthopsia is digoxin toxicity.',
            ],
            explanation:
              'Ivabradine blocks cardiac SA-nodal If (requiring sinus rhythm) and retinal Ih (causing transient phosphenes).',
            highYieldPearl: 'Ivabradine = sinus rhythm HR >=70 bpm only; retinal Ih blockade -> phosphenes (luminous flashes).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 30 (Exam 2): Sympatholytics III — Clonidine (Prototype) & Methyldopa
  // =========================================================================
  makePage(
    30,
    'Sympatholytics III: Central Alpha-2 Agonists (Clonidine & Methyldopa)',
    'Ortho-dichlorine pKa/steric twist in Clonidine vs LAT1 central bioactivation of Methyldopa',
    [
      {
        id: 'final_slide_30',
        sectionTitle: 'Central Alpha-2 Agonists I & II',
        block_instructions:
          'Compare Clonidine (Prototype) and Methyldopa across BBB entry, central bioactivation, and hypertensive pregnancy safety.',
        local_structures: [
          st('clonidine', 'I (Prototype)', 30),
          st('methyldopa', 'II', 30),
        ],
        questions: [
          matchQ({
            id: 9069,
            slideNumber: 30,
            label: 'Slide 30 · Q1',
            title: 'Identify Central Alpha-2 Agonists I & II',
            category: 'Sympatholytics',
            questionStem: 'Match Structures I and II to their BBB entry strategy and central pharmacology:',
            structuresDisplayed: [
              st('clonidine', 'I (Prototype)', 30),
              st('methyldopa', 'II', 30),
            ],
            targets: [
              {
                id: 'a',
                label: 'Amino acid prodrug actively transported via LAT1 across BBB and converted in two enzymatic steps to (1R,2S)-alpha-methylnorepinephrine',
                acceptedId: 'methyldopa',
                rationale: 'Structure II (Methyldopa) has slow onset (2–4h) and is a first-line pregnancy-safe antihypertensive.',
              },
              {
                id: 'b',
                label: 'Direct 2-aminoimidazoline alpha-2 agonist prototype; ortho-chlorines drop pKa to ~8.0 & lock perpendicular twist for passive BBB entry',
                acceptedId: 'clonidine',
                rationale: 'Structure I (Clonidine) acts directly in the medulla and causes rebound hypertension if abruptly stopped.',
              },
            ],
            explanation:
              'I = Clonidine (direct alpha-2 agonist, passive BBB diffusion); II = Methyldopa (prodrug, active LAT1 transport, false neurotransmitter).',
            highYieldPearl: 'Clonidine = 2-aminoimidazoline direct alpha-2 agonist (rebound HTN); Methyldopa = LAT1 prodrug (pregnancy safe).',
          }),
          mcq({
            id: 9070,
            slideNumber: 30,
            label: 'Slide 30 · Q2',
            title: 'Threefold Purpose of Clonidine’s Ortho-Chlorines & Methyldopa Enzymes',
            category: 'Sympatholytics',
            questionStem:
              'How do the two ortho-chlorines in Clonidine enable central action, and which two enzymes bioactivate Methyldopa inside central adrenergic neurons?',
            options: [
              'Neither drug crosses the blood-brain barrier',
              'Clonidine ortho-Cl: raise pKa to 14 and flatten rings coplanar; Methyldopa: COMT + MAO',
              'Clonidine ortho-Cl: serve as covalent leaving groups; Methyldopa: SULT1A1 + NAT2',
              'Clonidine ortho-Cl: add lipophilicity, lower guanidine pKa (13.5 -> 8.0) for ~20% unionized BBB transit, and enforce perpendicular conformation; Methyldopa: Aromatic L-amino acid decarboxylase + Dopamine beta-hydroxylase',
            ],
            correctIndex: 3,
            optionExplanations: [
              'Incorrect: Both are centrally acting antihypertensives.',
              'Incorrect: COMT and MAO degrade rather than bioactivate methyldopa.',
              'Incorrect: Neither acts via covalent binding or Phase II conjugation for activation.',
              'Correct: Clonidine’s 2,6-dichlorines drop pKa to ~8.0 and force orthogonal ring geometry; Methyldopa undergoes decarboxylation -> alpha-methyldopamine -> beta-hydroxylation -> (1R,2S)-alpha-methylnorepinephrine.',
            ],
            explanation:
              'Both agents lower sympathetic outflow from the brainstem: Clonidine directly via passive BBB penetration, Methyldopa via LAT1 + 2-step neuronal bioactivation.',
            highYieldPearl: 'Methyldopa pathway: Methyldopa -> [DOPA decarboxylase] -> alpha-methyldopamine -> [DBH] -> (1R,2S)-alpha-methylnorepinephrine.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 31 (Exam 3): Antiplatelets III — Clopidogrel (5-Bullet Consider...)
  // =========================================================================
  makePage(
    31,
    'Antiplatelets III: Clopidogrel (Consider...)',
    '5-bullet Consider... battery (CYP2C19, CES1 85% inactivation, active thiol & (S)-stereochemistry)',
    [
      {
        id: 'final_slide_31',
        sectionTitle: 'Clopidogrel Structural & Metabolic Mastery',
        block_instructions:
          'Consider Clopidogrel across all 5 Consider... review items: class, two-step CYP2C19 bioactivation, 85% CES1 ester inactivation, boxed warning, and stereochemistry.',
        local_structures: [st('clopidogrel', 'I', 31)],
        questions: [
          tfQ({
            id: 9071,
            slideNumber: 31,
            label: 'Slide 31 · Q1',
            title: 'Clopidogrel 5-Bullet Consider... Check',
            category: 'Antiplatelets',
            questionStem: 'Evaluate the 5-bullet Consider... statements on Clopidogrel (Structure I):',
            structuresDisplayed: [st('clopidogrel', 'I', 31)],
            items: [
              {
                id: 'a',
                statement: 'Chemically it is a 2nd-generation thienopyridine prodrug requiring two hepatic CYP oxidation steps (yielding 2-oxo-clopidogrel then an opened thiolactone bearing a free -SH thiol).',
                isCorrect: true,
                rationale: 'True: The free -SH covalently modifies Cys17/Cys270 of the P2Y12 receptor.',
              },
              {
                id: 'b',
                statement: 'Approximately 85% of an oral dose is inactivated by hepatic carboxylesterase-1 (CES1) hydrolysis of its methyl ester to an inactive carboxylic acid.',
                isCorrect: true,
                rationale: 'True: Competing CES1 ester hydrolysis leaves only ~15% for CYP2C19 bioactivation and shortens parent half-life.',
              },
              {
                id: 'c',
                statement: 'Because both hepatic activation steps rely heavily on CYP2C19, Clopidogrel carries an FDA Boxed Warning in CYP2C19 poor metabolizers (*2/*3 alleles) and interacts with omeprazole.',
                isCorrect: true,
                rationale: 'True: Reduced active thiol increases stent thrombosis and MI risk in poor metabolizers.',
              },
              {
                id: 'd',
                statement: 'Antiplatelet activity resides exclusively in the (S)-enantiomer; the (R)-enantiomer is inactive at P2Y12 and neurotoxic at high doses.',
                isCorrect: true,
                rationale: 'True: Clopidogrel bisulfate is marketed purely as the (S)-enantiomer.',
              },
              {
                id: 'e',
                statement: 'Its antiplatelet effect reverses within 4 hours of stopping therapy because P2Y12 binding is non-covalent.',
                isCorrect: false,
                rationale: 'False: Disulfide bonding to P2Y12 is irreversible; platelet aggregation recovery takes 5–10 days.',
              },
            ],
            explanation:
              'Clopidogrel: (S)-enantiomer thienopyridine prodrug -> 85% lost to CES1 ester hydrolysis; 15% undergoes 2-step CYP2C19 oxidation to active free thiol -> irreversible P2Y12 disulfide bond (5–10 day duration).',
            highYieldPearl: 'Clopidogrel = 85% CES1 ester inactivation + 15% 2-step CYP2C19 activation -> active (S)-thiol.',
          }),
          mcq({
            id: 9072,
            slideNumber: 31,
            label: 'Slide 31 · Q2',
            title: 'Active Metabolite Functional Group & Prasugrel Comparison',
            category: 'Antiplatelets',
            questionStem:
              'Which structural motif defines the active metabolite of Clopidogrel, and why does Prasugrel have a much faster onset (~30 min vs 2h–2d)?',
            options: [
              'Opened thiolactone with a free -SH thiol; Prasugrel already bears a C2 acetoxy oxygen (gut esterase cleavage leaves only 1 hepatic CYP step)',
              'Pyridinium cation; Prasugrel is administered intravenously',
              '2-Oxo-thiolactone; Prasugrel depends exclusively on CYP2C19',
              'Methyl ester carboxylic acid; Prasugrel skips hepatic metabolism completely',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Active clopidogrel requires thiolactone ring opening to expose -SH; Prasugrel bypasses the first CYP2C19 step because C2 is pre-oxygenated.',
              'Incorrect: Pyridinium causes ticlopidine toxicity; Prasugrel is oral.',
              'Incorrect: 2-oxo-clopidogrel is an intermediate; Prasugrel uses CYP3A4/2B6.',
              'Incorrect: Carboxylic acid is the 85% inactive CES1 metabolite; Prasugrel still needs 1 CYP step.',
            ],
            explanation:
              'Pre-oxygenation at C2 lets Prasugrel use intestinal esterases + 1 CYP step (30 min onset), whereas Clopidogrel requires 2 CYP2C19 steps.',
            highYieldPearl: 'Active thienopyridine metabolite MUST contain a free -SH thiol (disulfide bond with P2Y12 Cys).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 32 (Exam 2): RAAS III — 6-Structure Matrix Identification (Valsartan..Olmesartan medoxomil)
  // =========================================================================
  makePage(
    32,
    'RAAS III: 6-Structure RAAS Matrix Identification',
    'Valsartan, Losartan, Lisinopril, Captopril, Fosinopril & Olmesartan medoxomil',
    [
      {
        id: 'final_slide_32',
        sectionTitle: 'RAAS Matrix Structures I–VI',
        block_instructions:
          'Identify all six RAAS modifiers (I–VI) and partition them into ACE inhibitors versus ARBs.',
        local_structures: [
          st('valsartan', 'I', 32),
          st('losartan', 'II', 32),
          st('lisinopril', 'III', 32),
          st('captopril', 'IV', 32),
          st('fosinopril', 'V', 32),
          st('olmesartan_medoxomil', 'VI', 32),
        ],
        questions: [
          matchQ({
            id: 9073,
            slideNumber: 32,
            label: 'Slide 32 · Q1',
            title: 'Identify RAAS Matrix Structures I–VI',
            category: 'RAAS Modifiers',
            questionStem: 'Match each RAAS structure (I–VI) to its exact chemical identity and hallmark:',
            structuresDisplayed: [
              st('valsartan', 'I', 32),
              st('losartan', 'II', 32),
              st('lisinopril', 'III', 32),
              st('captopril', 'IV', 32),
              st('fosinopril', 'V', 32),
              st('olmesartan_medoxomil', 'VI', 32),
            ],
            targets: [
              {
                id: 'a',
                label: 'Phosphinate (-PO2-) acyloxyalkyl ester prodrug ACE inhibitor with dual hepatic/renal elimination',
                acceptedId: 'fosinopril',
                rationale: 'Structure V (Fosinopril) avoids renal dose adjustment via compensatory biliary excretion.',
              },
              {
                id: 'b',
                label: 'Active lysine dicarboxylate ACE inhibitor forming an orally absorbed di-zwitterion',
                acceptedId: 'lisinopril',
                rationale: 'Structure III (Lisinopril) requires no ester prodrug and is excreted 100% unchanged in urine.',
              },
              {
                id: 'c',
                label: 'Medoxomil carbonate ester prodrug ARB activated in GIT and eliminated unchanged without hepatic CYP metabolism',
                acceptedId: 'olmesartan_medoxomil',
                rationale: 'Structure VI (Olmesartan medoxomil) is cleaved in the GI wall and excreted unchanged (sprue-like enteropathy warning).',
              },
              {
                id: 'd',
                label: 'Non-heterocyclic L-valine biphenyltetrazole ARB (active; combined with sacubitril in Entresto)',
                acceptedId: 'valsartan',
                rationale: 'Structure I (Valsartan) lacks a central imidazole ring and is cleared ~83% unchanged in bile.',
              },
              {
                id: 'e',
                label: 'Prototype 5-hydroxymethyl imidazole ARB bioactivated by CYP2C9/3A4 to EXP3174',
                acceptedId: 'losartan',
                rationale: 'Structure II (Losartan) forms 10–40x more potent carboxylic acid EXP3174.',
              },
              {
                id: 'f',
                label: 'Active sulfhydryl (-SH) L-proline ACE inhibitor causing metallic taste and skin rash',
                acceptedId: 'captopril',
                rationale: 'Structure IV (Captopril) has the shortest duration (<2h) due to thiol oxidation.',
              },
            ],
            explanation:
              'ARBs: I (Valsartan), II (Losartan), VI (Olmesartan medoxomil). ACEIs: III (Lisinopril), IV (Captopril), V (Fosinopril).',
            highYieldPearl: 'Matrix split: I, II, VI = ARBs (block AT1, no cough); III, IV, V = ACEIs (block ACE, cough/angioedema risk).',
          }),
          mcq({
            id: 9074,
            slideNumber: 32,
            label: 'Slide 32 · Q2',
            title: 'ACE Inhibitors vs ARBs & Entresto Combination',
            category: 'RAAS Modifiers',
            questionStem:
              'Which structures (I–VI) are ACE inhibitors, which are ARBs, and which ARB is co-formulated with sacubitril (Entresto)?',
            options: [
              'ACEIs: III, IV; ARBs: I, II, V, VI; Entresto uses Structure VI (Olmesartan)',
              'ACEIs: III, IV, V; ARBs: I, II, VI; Entresto uses Structure I (Valsartan)',
              'All six structures inhibit ACE directly',
              'ACEIs: I, II, VI; ARBs: III, IV, V; Entresto uses Structure II (Losartan)',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: Fosinopril (V) is an ACEI.',
              'Correct: III (Lisinopril), IV (Captopril), V (Fosinopril) inhibit ACE; I (Valsartan), II (Losartan), VI (Olmesartan medoxomil) block AT1; Valsartan pairs with sacubitril (requires 36h washout from ACEIs).',
              'Incorrect: Only III, IV, and V are ACEIs.',
              'Incorrect: Swaps ACEIs and ARBs.',
            ],
            explanation:
              'Never combine ACEIs (III, IV, V) with neprilysin inhibitor sacubitril due to dual bradykinin accumulation and life-threatening angioedema; Valsartan (I) is used instead.',
            highYieldPearl: 'ACEIs = III, IV, V (36h washout before Entresto); ARBs = I, II, VI.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 33 (Exam 2): RAAS IV — 8-Item "Identify each of the following..." Checklist
  // =========================================================================
  makePage(
    33,
    'RAAS IV: 8-Item "Identify Each of the Following..." Checklist',
    'Complete 8-item comparative audit across RAAS Matrix Structures I–VI',
    [
      {
        id: 'final_slide_33',
        sectionTitle: '8-Item RAAS Differential Checklist (Structures I–VI)',
        block_instructions:
          'Using RAAS Matrix Structures I (Valsartan), II (Losartan), III (Lisinopril), IV (Captopril), V (Fosinopril), and VI (Olmesartan medoxomil), evaluate the 8-item "Identify each of the following..." checklist.',
        local_structures: [
          st('valsartan', 'I', 33),
          st('losartan', 'II', 33),
          st('lisinopril', 'III', 33),
          st('captopril', 'IV', 33),
          st('fosinopril', 'V', 33),
          st('olmesartan_medoxomil', 'VI', 33),
        ],
        questions: [
          tfQ({
            id: 9075,
            slideNumber: 33,
            label: 'Slide 33 · Q1 (Items 1–8)',
            title: 'Identify Each of the Following... (8-Item RAAS Checklist)',
            category: 'RAAS Modifiers',
            questionStem:
              'Verify each of the 8 "Identify each of the following..." assignments across Structures I (Valsartan), II (Losartan), III (Lisinopril), IV (Captopril), V (Fosinopril), and VI (Olmesartan medoxomil):',
            structuresDisplayed: [
              st('valsartan', 'I', 33),
              st('losartan', 'II', 33),
              st('lisinopril', 'III', 33),
              st('captopril', 'IV', 33),
              st('fosinopril', 'V', 33),
              st('olmesartan_medoxomil', 'VI', 33),
            ],
            items: [
              {
                id: 'a',
                statement: 'Item 1 — ACE inhibitors vs ARBs: Structures III, IV, and V are ACE inhibitors; Structures I, II, and VI are AT1 receptor antagonists (ARBs).',
                isCorrect: true,
                rationale: 'True: III/IV/V mimic dipeptides to chelate ACE Zn2+; I/II/VI block AT1.',
              },
              {
                id: 'b',
                statement: 'Item 2 — Sulfhydryl Zn2+-binder: Structure IV (Captopril) uses a thiol (-SH), causing metallic taste, skin rash, and shortest duration (<2h).',
                isCorrect: true,
                rationale: 'True: Mixed disulfide formation triggers dysgeusia/rash and rapid clearance.',
              },
              {
                id: 'c',
                statement: 'Item 3 — Phosphinate prodrug: Structure V (Fosinopril) uses a phosphinate Zn-binding group and exhibits dual hepatic/renal elimination.',
                isCorrect: true,
                rationale: 'True: Compensatory hepatobiliary clearance avoids CKD dose adjustment.',
              },
              {
                id: 'd',
                statement: 'Item 4 — Di-zwitterion non-prodrug: Structure III (Lisinopril) contains a lysine side chain allowing oral absorption as an active drug.',
                isCorrect: true,
                rationale: 'True: Net-neutral di-zwitterion absorbs via PEPT1 without ester masking.',
              },
              {
                id: 'e',
                statement: 'Item 5 — Ester prodrugs: Structures V (Fosinopril) and VI (Olmesartan medoxomil) are the two ester prodrugs in this 6-drug set.',
                isCorrect: true,
                rationale: 'True: I, II, III, and IV are administered as active parent drugs (though II forms a more potent metabolite).',
              },
              {
                id: 'f',
                statement: 'Item 6 — Hepatic bioactivation to more potent metabolite: Structure II (Losartan) is oxidized by CYP2C9/3A4 to insurmountable 10–40x EXP3174.',
                isCorrect: true,
                rationale: 'True: 5-CH2OH -> 5-COOH creates additional ionic contacts with Lys199/Arg167.',
              },
              {
                id: 'g',
                statement: 'Item 7 — GIT-activated & eliminated unchanged without CYP metabolism: Structure VI (Olmesartan medoxomil) is cleaved in the GI wall and cleared without significant hepatic CYP metabolism.',
                isCorrect: true,
                rationale: 'True: Contrasts with Candesartan cilexetil (which undergoes hepatic O-de-ethylation).',
              },
              {
                id: 'h',
                statement: 'Item 8 — All six drugs cause dry cough and angioedema equally via bradykinin accumulation.',
                isCorrect: false,
                rationale: 'False: Only ACE inhibitors (III, IV, V) inhibit kininase II / bradykinin breakdown; ARBs (I, II, VI) do not elevate bradykinin.',
              },
            ],
            explanation:
              'Complete 8-item key: ACEIs = III, IV, V; ARBs = I, II, VI; -SH rash/short = IV; Phosphinate dual-clearance = V; Di-zwitterion = III; Prodrugs = V & VI; CYP2C9 -> EXP3174 = II; GIT-activated no-CYP = VI.',
            highYieldPearl: 'Only V (Fosinopril) and VI (Olmesartan medoxomil) are prodrugs in the 6-structure matrix.',
          }),
          mcq({
            id: 9076,
            slideNumber: 33,
            label: 'Slide 33 · Q2',
            title: 'GIT-Activated Prodrug Eliminated Without Hepatic CYPs',
            category: 'RAAS Modifiers',
            questionStem:
              'Which structure (I–VI) is activated in the GIT during absorption and subsequently eliminated largely unchanged without significant hepatic CYP metabolism?',
            options: [
              'Structure II (Losartan)',
              'Structure III (Lisinopril)',
              'Structure VI (Olmesartan medoxomil)',
              'Structure V (Fosinopril)',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Losartan is an active drug oxidized hepatically by CYP2C9/3A4 to EXP3174.',
              'Incorrect: Lisinopril is NOT a prodrug.',
              'Correct: Olmesartan medoxomil is cleaved completely by gut-wall esterases to active olmesartan and cleared unchanged (~40% renal, ~60% biliary).',
              'Incorrect: Fosinopril is activated hepatically to fosinoprilat.',
            ],
            explanation:
              'Olmesartan medoxomil (VI) uniquely combines GI-wall medoxomil ester cleavage with absence of downstream hepatic CYP metabolism.',
            highYieldPearl: 'VI (Olmesartan medoxomil) = GI esterase activation -> no CYP metabolism (sprue-like enteropathy warning).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 34 (Exam 4): Endocrine I — Corticosteroids & MRAs A–E
  // =========================================================================
  makePage(
    34,
    'Endocrine I: Corticosteroids & MRAs (A–E)',
    'Hydrocortisone, Spironolactone, Eplerenone, Aldosterone & Fludrocortisone',
    [
      {
        id: 'final_slide_34',
        sectionTitle: 'Adrenocorticosteroids & MR Antagonists A–E',
        block_instructions:
          'Identify steroids A–E and compare mineralocorticoid agonist potency, 11beta-HSD2 protection, 9alpha-fluorination, and MRA selectivity.',
        local_structures: [
          st('hydrocortisone', 'A', 34),
          st('spironolactone', 'B', 34),
          st('eplerenone', 'C', 34),
          st('aldosterone', 'D', 34),
          st('fludrocortisone', 'E', 34),
        ],
        questions: [
          matchQ({
            id: 9077,
            slideNumber: 34,
            label: 'Slide 34 · Q1',
            title: 'Identify Corticosteroids & MRAs A–E',
            category: 'Endocrine Structures',
            questionStem: 'Match each steroid structure (A–E) to its identity and mineralocorticoid/glucocorticoid profile:',
            structuresDisplayed: [
              st('hydrocortisone', 'A', 34),
              st('spironolactone', 'B', 34),
              st('eplerenone', 'C', 34),
              st('aldosterone', 'D', 34),
              st('fludrocortisone', 'E', 34),
            ],
            targets: [
              {
                id: 'a',
                label: 'Selective 9,11alpha-epoxy 17-spirolactone MRA (>1000x MR selectivity, zero gynecomastia)',
                acceptedId: 'eplerenone',
                rationale: 'Structure C (Eplerenone) introduces the 9,11-epoxide to sterically exclude androgen/progesterone receptors.',
              },
              {
                id: 'b',
                label: 'Synthetic 9alpha-fluorohydrocortisone with potent salt-retaining mineralocorticoid activity (~300–800x cortisol)',
                acceptedId: 'fludrocortisone',
                rationale: 'Structure E (Fludrocortisone) demonstrates how 9alpha-fluorination inductively amplifies 11beta-OH acidity and MR potency.',
              },
              {
                id: 'c',
                label: 'Endogenous glucocorticoid (cortisol) inactivated in renal collecting duct by 11beta-HSD2',
                acceptedId: 'hydrocortisone',
                rationale: 'Structure A (Hydrocortisone) causes apparent mineralocorticoid excess only if licorice inhibits 11beta-HSD2.',
              },
              {
                id: 'd',
                label: 'Non-selective 17-spirolactone MRA with 7alpha-thioacetyl group (converted to canrenone; causes gynecomastia)',
                acceptedId: 'spironolactone',
                rationale: 'Structure B (Spironolactone) blocks AR and activates PR, causing gynecomastia and menstrual irregularity.',
              },
              {
                id: 'e',
                label: 'Endogenous master mineralocorticoid with C18-aldehyde / C11–C18 hemiacetal protecting 11beta-OH from 11beta-HSD2',
                acceptedId: 'aldosterone',
                rationale: 'Structure D (Aldosterone) is ~3000x more potent at MR in vivo than cortisol.',
              },
            ],
            explanation:
              'A = Hydrocortisone; B = Spironolactone (non-selective MRA); C = Eplerenone (selective 9,11-epoxy MRA); D = Aldosterone (C18 hemiacetal MR agonist); E = Fludrocortisone (9alpha-fluoro agonist).',
            highYieldPearl: 'MRA Selectivity: B (Spironolactone, gynecomastia) vs C (Eplerenone, 9,11-epoxide = no gynecomastia).',
          }),
          mcq({
            id: 9078,
            slideNumber: 34,
            label: 'Slide 34 · Q2',
            title: '11beta-HSD2 Enzymatic Protection & 9alpha-Fluoro SAR',
            category: 'Endocrine Structures',
            questionStem:
              'Why does Aldosterone (D) selectively activate renal MR despite 1000-fold higher circulating Cortisol (A), and why does Fludrocortisone (E) exert strong mineralocorticoid effects?',
            options: [
              'Eplerenone activates 11beta-HSD1 in renal collecting ducts',
              'Fludrocortisone inhibits 11beta-HSD2 completely; Spironolactone is an MR agonist',
              'Renal 11beta-HSD2 oxidizes A to inactive cortisone while D’s C11–C18 hemiacetal resists oxidation; E’s 9alpha-F withdraws electrons to boost 11beta-OH H-bond acidity',
              'Cortisol cannot bind MR even in vitro; Aldosterone has a 9,11-epoxide',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Eplerenone is a selective MR antagonist.',
              'Incorrect: Fludrocortisone is a direct 9alpha-F agonist; Spironolactone is an antagonist.',
              'Correct: 11beta-HSD2 shields MR from cortisol (inhibited by glycyrrhizic acid in black licorice); 9alpha-F amplifies both GR and MR binding.',
              'Incorrect: Cortisol binds MR with equal affinity to aldosterone in vitro.',
            ],
            explanation:
              'Renal 11beta-HSD2 converts cortisol (11beta-OH) to cortisone (11-keto); aldosterone’s C11–C18 hemiacetal shields C11 from 11beta-HSD2.',
            highYieldPearl: 'Black licorice inhibits 11beta-HSD2 -> Cortisol (A) floods MR -> Apparent Mineralocorticoid Excess (HTN + hypokalemia).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 35 (Exam 4): Endocrine II — Thyroid Biosynthesis Diagram (a–g)
  // =========================================================================
  makePage(
    35,
    'Endocrine II: Thyroid Hormone Biosynthesis Pathway (a–g)',
    'Thyroid follicular cell steps a–g & antithyroid pharmacological targets',
    [
      {
        id: 'final_slide_35',
        sectionTitle: 'Thyroid Follicular Cell Biosynthesis Pathway',
        block_instructions:
          'Refer to the thyroid follicular cell biosynthesis pathway diagram and evaluate steps a–g alongside their biochemical events and drug inhibition points.',
        local_structures: [
          st('levothyroxine', 'I', 35),
          st('liothyronine', 'II', 35),
        ],
        questions: [
          tfQ({
            id: 9079,
            slideNumber: 35,
            label: 'Slide 35 · Q1',
            title: 'Thyroid Biosynthesis Pathway Steps (a–g)',
            category: 'Endocrine Structures',
            questionStem:
              'Referring to the thyroid follicular cell diagram below (callout badges a through g), evaluate each statement on iodide transport, TPO/Tg processing, proteolysis, MCT8 export, and plasma protein binding:',
            diagramUrl: '/diagrams/exam4/q21_thyroid_biosynthesis.svg',
            diagramAlt:
              'Thyroid Follicular Cell Biosynthesis Diagram showing callouts a (NIS), b (Pendrin), c (TPO), d (Thyroglobulin), e (Endosome/Lysosomal proteolysis), f (MCT8), and g (TBG/TTR/Albumin)',
            items: [
              {
                id: 'a',
                statement:
                  'Step a: Basolateral NIS (Sodium-Iodide Symporter) actively cotransports 2 Na+ + I- into the follicular cell and is competitively inhibited by perchlorate (ClO4-) and thiocyanate.',
                isCorrect: true,
                rationale: 'True: Badge (a) marks the basolateral NIS Symporter powered by the Na+/K+-ATPase gradient, blocked by ClO4- and SCN-.',
                keyPharmacophore: 'NIS Symporter (Step a)',
              },
              {
                id: 'b',
                statement:
                  'Step b: Apical Pendrin (Cl-/I- exchanger) mediates iodide efflux from the follicular cytoplasm across the apical membrane into the colloid lumen.',
                isCorrect: true,
                rationale: 'True: Badge (b) marks apical Pendrin driving I- efflux into the follicular colloid; mutations cause Pendred syndrome.',
                keyPharmacophore: 'Pendrin (Step b)',
              },
              {
                id: 'c',
                statement:
                  'Step c: Methimazole and PTU inhibit basolateral NIS uptake at Step a rather than Thyroid Peroxidase (TPO; I- -> I+ / H2O2) at Step c.',
                isCorrect: false,
                rationale: 'False: Badge (c) marks Thyroid Peroxidase (TPO; I- -> I+ / H2O2). Thionamides (MMI and PTU) directly inhibit TPO, NOT NIS.',
                keyPharmacophore: 'TPO (Step c)',
              },
              {
                id: 'd',
                statement:
                  'Step d: Thyroglobulin (Tg) in the colloid serves as the glycoprotein scaffold for iodotyrosine organification, MIT + DIT coupling into T4 (Structure I) and T3 (Structure II), and colloid matrix storage.',
                isCorrect: true,
                rationale: 'True: Badge (d) highlights Thyroglobulin (Tg) in the colloid lumen hosting MIT + DIT coupling and colloid matrix storage.',
                keyPharmacophore: 'Thyroglobulin (Step d)',
              },
              {
                id: 'e',
                statement:
                  'Step e: Endosome endocytosis followed by Lysosomal proteolysis cleaves T4 and T3 from Tg, a secretion step acutely inhibited by high-dose iodide (SSKI / Lugol solution).',
                isCorrect: true,
                rationale: 'True: Badge (e) marks Endosome resorption and Lysosomal proteolysis liberating free T4/T3; high-dose iodide rapidly halts release at this step.',
                keyPharmacophore: 'Endosome / Lysosomal Proteolysis (Step e)',
              },
              {
                id: 'f',
                statement:
                  'Step f: Basolateral MCT8 transporter mediates export of T4 and T3 out of the thyroid follicular cell into capillary blood.',
                isCorrect: true,
                rationale: 'True: Badge (f) marks the basolateral MCT8 transporter exporting synthesized T4 and T3 into systemic circulation.',
                keyPharmacophore: 'MCT8 Transporter (Step f)',
              },
              {
                id: 'g',
                statement:
                  'Step g: Over 99% of circulating T4/T3 travels unbound in plasma because TBG, TTR, and Albumin exhibit negligible hormone binding capacity.',
                isCorrect: false,
                rationale: 'False: Badge (g) depicts plasma TBG, TTR, and Albumin binding >99.7% of circulating thyroid hormone as a buffered reservoir.',
                keyPharmacophore: 'TBG / TTR / Albumin (Step g)',
              },
            ],
            explanation:
              'SVG Callouts a–g: (a) Basolateral NIS [Perchlorate]; (b) Apical Pendrin (Cl-/I-); (c) TPO oxidation (I- -> I+ / H2O2) [MMI/PTU]; (d) Thyroglobulin (MIT + DIT coupling & colloid storage); (e) Endosome & Lysosomal proteolysis [High-dose iodide / SSKI]; (f) Basolateral MCT8 export; (g) Plasma TBG / TTR / Albumin (>99.7% bound buffer).',
            highYieldPearl: 'Diagram targets: Step a = NIS (Perchlorate); Step c = TPO (MMI/PTU); Step e = Lysosomal proteolysis (High-dose Iodide / SSKI).',
          }),
          mcq({
            id: 9080,
            slideNumber: 35,
            label: 'Slide 35 · Q2',
            title: 'Pharmacological Intervention Nodes in Thyroid Biosynthesis',
            category: 'Endocrine Structures',
            questionStem:
              'Which pairing correctly matches thyroid biosynthesis diagram callouts (a, c, e, f, g) with their inhibitors or transporters?',
            options: [
              'Step a: Potassium perchlorate (NIS); Step c: Methimazole & PTU (TPO); Step e: High-dose iodide / SSKI (Endosome/Lysosomal proteolysis); Step f: Basolateral MCT8 export; Step g: Plasma TBG/TTR/Albumin buffer',
              'Methimazole selectively blocks peripheral 5\'-deiodinase without inhibiting TPO at Step c',
              'Step a: Methimazole (NIS); Step c: Perchlorate (TPO); Step e: Levothyroxine infusion',
              'Step b: PTU (Pendrin); Step d: Radioactive 131-I (TBG); Step f: Propranolol blocks MCT8',
            ],
            correctIndex: 0,
            optionExplanations: [
              'Correct: Perchlorate inhibits NIS (a); Thionamides inhibit TPO (c); High-dose iodide acutely suppresses endosomal/lysosomal proteolysis & release (e); MCT8 exports T4/T3 (f); TBG/TTR/Albumin buffer >99.7% in blood (g).',
              'Incorrect: PTU (not MMI) inhibits peripheral 5\'-deiodinase D1; both MMI and PTU inhibit TPO at Step c.',
              'Incorrect: Swaps perchlorate and methimazole across Steps a and c.',
              'Incorrect: PTU inhibits TPO (c) and peripheral D1, not Pendrin (b); propranolol blocks beta receptors and peripheral D1, not MCT8 (f).',
            ],
            explanation:
              'In thyroid storm: administer PTU first (blocks TPO at Step c AND peripheral T4->T3 conversion via D1) ~1h BEFORE high-dose iodide (SSKI, blocks Step e lysosomal proteolysis/release), alongside propranolol.',
            highYieldPearl: 'Thyroid storm sequence: PTU first (Step c TPO + peripheral D1), then wait ~1h before SSKI iodide (Step e proteolysis/release).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 36 (Exam 4): Endocrine III — Estrogens (A–D) & Androgens/Progestins (A–D)
  // =========================================================================
  makePage(
    36,
    'Endocrine III: Estrogens (A–D) & Androgens (A–D)',
    'Potency hierarchies & SAR of natural/conjugated estrogens and androgens',
    [
      {
        id: 'final_slide_36_estrogens',
        sectionTitle: 'Section 1: Estrogens A–D',
        block_instructions:
          'Identify Estrogens A–D and rank them in decreasing order of estrogen receptor binding affinity / potency.',
        local_structures: [
          st('estradiol_3_sulfate', 'A', 36),
          st('estriol', 'B', 36),
          st('estrone', 'C', 36),
          st('estradiol', 'D', 36),
        ],
        questions: [
          matchQ({
            id: 9081,
            slideNumber: 36,
            label: 'Slide 36 · Estrogens Match',
            title: 'Identify Estrogens A–D',
            category: 'Endocrine Structures',
            questionStem: 'Match Estrogens A–D to their exact chemical names and ER affinity profiles:',
            structuresDisplayed: [
              st('estradiol_3_sulfate', 'A', 36),
              st('estriol', 'B', 36),
              st('estrone', 'C', 36),
              st('estradiol', 'D', 36),
            ],
            targets: [
              {
                id: 'a',
                label: '17-Ketone (E1): oxidized metabolite with ~10–15% affinity of estradiol',
                acceptedId: 'estrone',
                rationale: 'Structure C (Estrone) lacks the 17beta-OH H-bond donor.',
              },
              {
                id: 'b',
                label: '17beta-Estradiol (E2): most potent natural estrogen (3-OH + 17beta-OH)',
                acceptedId: 'estradiol',
                rationale: 'Structure D (17beta-Estradiol) gives optimal dual H-bonding in the ER pocket.',
              },
              {
                id: 'c',
                label: '3-Sulfate ester conjugate (0% intrinsic ER binding until cleaved by steroid sulfatase)',
                acceptedId: 'estradiol_3_sulfate',
                rationale: 'Structure A (Estradiol-3-sulfate) masks the mandatory phenolic 3-OH.',
              },
              {
                id: 'd',
                label: '16alpha,17beta-Triol (E3): weak short-acting estrogen (~1–5% affinity)',
                acceptedId: 'estriol',
                rationale: 'Structure B (Estriol) introduces a polar 16alpha-OH accelerating clearance.',
              },
            ],
            explanation: 'A = Estradiol-3-sulfate; B = Estriol (E3); C = Estrone (E1); D = 17beta-Estradiol (E2).',
            highYieldPearl: 'Free phenolic 3-OH and 17beta-OH maximize ER binding affinity.',
          }),
          rankQ({
            id: 9082,
            slideNumber: 36,
            label: 'Slide 36 · Estrogens Rank',
            title: 'Rank Estrogens A–D by Decreasing ER Potency',
            category: 'Endocrine Structures',
            questionStem: 'Rank Structures A–D from MOST potent ER agonist (Rank 1) to LEAST potent (Rank 4):',
            rankingPrompt: 'Order from Rank 1 (Most Potent ER Agonist) to Rank 4 (Least Potent):',
            rankingLabels: { top: 'Rank 1: Most Potent ER Agonist', bottom: 'Rank 4: Least Potent' },
            items: [
              {
                id: 'estrone',
                label: 'Structure C (Phenolic 3-OH, 17-ketone)',
                correctRank: 2,
                rationale: 'Rank 2 (Estrone / E1): ~10–15% potency; 17-carbonyl weakens binding ~10-fold compared with 17beta-OH.',
              },
              {
                id: 'estradiol_3_sulfate',
                label: 'Structure A (3-Sulfate ester conjugate, 17beta-OH)',
                correctRank: 4,
                rationale: 'Rank 4 (Estradiol-3-sulfate): inactive until desulfated because anionic 3-sulfate blocks ER H-bonding.',
              },
              {
                id: 'estradiol',
                label: 'Structure D (Phenolic 3-OH, 17beta-OH)',
                correctRank: 1,
                rationale: 'Rank 1 (17beta-Estradiol / E2): 100% reference potency with optimal phenolic 3-OH + 17beta-OH ER engagement.',
              },
              {
                id: 'estriol',
                label: 'Structure B (Phenolic 3-OH, 16alpha,17beta-diol)',
                correctRank: 3,
                rationale: 'Rank 3 (Estriol / E3): ~1–5% potency; 16alpha-hydroxylation reduces ER residence time.',
              },
            ],
            structuresDisplayed: [
              st('estradiol_3_sulfate', 'A', 36),
              st('estriol', 'B', 36),
              st('estrone', 'C', 36),
              st('estradiol', 'D', 36),
            ],
            explanation: 'Estrogen potency order: D (E2) > C (E1) > B (E3) > A (Estradiol-3-sulfate).',
            highYieldPearl: 'Estrogens: E2 (D) > E1 (C) > E3 (B) >> E2-3-sulfate (A).',
          }),
        ],
      },
      {
        id: 'final_slide_36_androgens',
        sectionTitle: 'Section 2: Androgens & Progestin SAR A–D',
        block_instructions:
          'Identify Androgens/Progestins A–D and rank them in increasing order of androgenic potency.',
        local_structures: [
          st('dimethisterone', 'A', 36),
          st('testosterone', 'B', 36),
          st('dihydrotestosterone', 'C', 36),
          st('androstenedione', 'D', 36),
        ],
        questions: [
          matchQ({
            id: 9083,
            slideNumber: 36,
            label: 'Slide 36 · Androgens Match',
            title: 'Identify Androgens & Progestin SAR A–D',
            category: 'Endocrine Structures',
            questionStem: 'Match Structures A–D to their chemical identity and androgen receptor activity:',
            structuresDisplayed: [
              st('dimethisterone', 'A', 36),
              st('testosterone', 'B', 36),
              st('dihydrotestosterone', 'C', 36),
              st('androstenedione', 'D', 36),
            ],
            targets: [
              {
                id: 'a',
                label: 'Endogenous Delta-4-3-keto 17beta-OH androgen (substrate for 5alpha-reductase & aromatase)',
                acceptedId: 'testosterone',
                rationale: 'Structure B (Testosterone) is the primary circulating male hormone.',
              },
              {
                id: 'b',
                label: '3,17-Diketo prohormone (~10% potency of testosterone due to 17-ketone)',
                acceptedId: 'androstenedione',
                rationale: 'Structure D (Androstenedione) requires 17beta-HSD reduction to become fully potent.',
              },
              {
                id: 'c',
                label: '17alpha-(1-Propynyl)-6alpha-methyltestosterone: bulky propynyl abolishes AR activity (acts as progestin)',
                acceptedId: 'dimethisterone',
                rationale: 'Structure A (Dimethisterone) creates steric clash in AR, making it the least androgenic.',
              },
              {
                id: 'd',
                label: '5alpha-Reduced trans A/B androgen (most potent natural androgen; non-aromatizable)',
                acceptedId: 'dihydrotestosterone',
                rationale: 'Structure C (DHT) binds AR 2–3x tighter and dissociates 10x slower than testosterone.',
              },
            ],
            explanation: 'A = Dimethisterone; B = Testosterone; C = Dihydrotestosterone (DHT); D = Androstenedione.',
            highYieldPearl: 'DHT (C) has a rigid trans A/B junction and cannot be aromatized to estrogen.',
          }),
          rankQ({
            id: 9084,
            slideNumber: 36,
            label: 'Slide 36 · Androgens Rank',
            title: 'Rank Androgenic Potency (Least to Most Potent)',
            category: 'Endocrine Structures',
            questionStem: 'Rank Structures A–D in INCREASING order of androgenic potency (Least Potent to Most Potent):',
            rankingPrompt: 'Order from Rank 1 (Least Androgenic) to Rank 4 (Most Androgenic):',
            rankingLabels: { top: 'Rank 1: Least Androgenic', bottom: 'Rank 4: Most Androgenic' },
            items: [
              {
                id: 'testosterone',
                label: 'Structure B (Delta-4-3-ketone, 17beta-OH)',
                correctRank: 3,
                rationale: 'Rank 3 (Testosterone): primary circulating Delta-4 androgen benchmark (Ki ~1 nM).',
              },
              {
                id: 'dimethisterone',
                label: 'Structure A (6alpha-Methyl, 17alpha-propynyl sterol)',
                correctRank: 1,
                rationale: 'Rank 1 (Dimethisterone — least androgenic): bulky 17alpha-propynyl causes AR steric clash, acting as a progestin instead.',
              },
              {
                id: 'dihydrotestosterone',
                label: 'Structure C (5alpha-Reduced trans A/B, 17beta-OH)',
                correctRank: 4,
                rationale: 'Rank 4 (5alpha-DHT — most potent): planar trans A/B ring fusion confers 2–3x higher AR affinity than testosterone.',
              },
              {
                id: 'androstenedione',
                label: 'Structure D (Delta-4-3,17-diketone)',
                correctRank: 2,
                rationale: 'Rank 2 (Androstenedione): 17-ketone weak androgen precursor (~10% of testosterone potency).',
              },
            ],
            structuresDisplayed: [
              st('dimethisterone', 'A', 36),
              st('testosterone', 'B', 36),
              st('dihydrotestosterone', 'C', 36),
              st('androstenedione', 'D', 36),
            ],
            explanation: 'Increasing androgenic potency: A (Dimethisterone) < D (Androstenedione) < B (Testosterone) < C (DHT).',
            highYieldPearl: 'Androgen order: Dimethisterone (A) < Androstenedione (D) < Testosterone (B) < DHT (C).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 37 (Exam 4): Endocrine IV — Progestins & Pregnenolone (A–F)
  // =========================================================================
  makePage(
    37,
    'Endocrine IV: Progestins & Steroid Precursor (A–F)',
    '19-Nor, 17alpha-propynyl, Delta-5 precursor, spirolactone, oxime & pregnane progestins',
    [
      {
        id: 'final_slide_37',
        sectionTitle: 'Progestins & Steroidogenesis Precursor A–F',
        block_instructions:
          'Identify Structures A–F and distinguish 19-nor progestins, C21 pregnanes, Delta-5 precursor, 3rd-gen oxime prodrug, and 4th-gen spirolactone.',
        local_structures: [
          st('methyl_6alpha_norethindrone', 'A', 37),
          st('dimethisterone', 'B', 37),
          st('pregnenolone', 'C', 37),
          st('drospirenone', 'D', 37),
          st('norgestimate', 'E', 37),
          st('medroxyprogesterone_acetate', 'F', 37),
        ],
        questions: [
          matchQ({
            id: 9085,
            slideNumber: 37,
            label: 'Slide 37 · Q1',
            title: 'Identify Steroids A–F',
            category: 'Endocrine Structures',
            questionStem: 'Match each steroid structure (A–F) to its exact chemical/pharmacological identity:',
            structuresDisplayed: [
              st('methyl_6alpha_norethindrone', 'A', 37),
              st('dimethisterone', 'B', 37),
              st('pregnenolone', 'C', 37),
              st('drospirenone', 'D', 37),
              st('norgestimate', 'E', 37),
              st('medroxyprogesterone_acetate', 'F', 37),
            ],
            targets: [
              {
                id: 'a',
                label: '3rd-Gen 13beta-ethyl gonane C3-oxime (=N-OH) & 17-acetate prodrug (low androgenicity)',
                acceptedId: 'norgestimate',
                rationale: 'Structure E (Norgestimate) is bioactivated to norelgestromin and levonorgestrel (approved for acne).',
              },
              {
                id: 'b',
                label: 'Endogenous C21 Delta-5-3beta-hydroxysteroid universal precursor (cholesterol -> P450scc)',
                acceptedId: 'pregnenolone',
                rationale: 'Structure C (Pregnenolone) has a 3beta-OH and B-ring C5–C6 alkene converted by 3beta-HSD.',
              },
              {
                id: 'c',
                label: '1st-Gen C21 pregnane with 6alpha-methyl & 17alpha-acetoxy (Depo-Provera)',
                acceptedId: 'medroxyprogesterone_acetate',
                rationale: 'Structure F (Medroxyprogesterone acetate) protects both Ring A and the C20-ketone against reduction.',
              },
              {
                id: 'd',
                label: '6alpha-Methyl-19-nor-17alpha-ethynyl progestin (lacks C19 angular methyl)',
                acceptedId: 'methyl_6alpha_norethindrone',
                rationale: 'Structure A (6alpha-Methylnorethindrone) blocks C6 hydroxylation and 17beta-HSD oxidation.',
              },
              {
                id: 'e',
                label: '6alpha-Methyl-17alpha-(1-propynyl) C19-retaining progestin',
                acceptedId: 'dimethisterone',
                rationale: 'Structure B (Dimethisterone) retains C19 methyl and bears a bulky 17alpha-propynyl (-C≡C-CH3).',
              },
              {
                id: 'f',
                label: '4th-Gen spironolactone-derived progestin with 17-spirolactone & two cyclopropyl rings (anti-MR + anti-AR)',
                acceptedId: 'drospirenone',
                rationale: 'Structure D (Drospirenone) prevents bloating/acne but carries hyperkalemia caution.',
              },
            ],
            explanation:
              'A = 6alpha-Methylnorethindrone; B = Dimethisterone; C = Pregnenolone; D = Drospirenone; E = Norgestimate; F = Medroxyprogesterone acetate.',
            highYieldPearl:
              'Recognize structural signatures: C3-oxime = Norgestimate (E); 17-spirolactone + cyclopropyls = Drospirenone (D); Delta-5-3beta-ol = Pregnenolone (C).',
          }),
          mcq({
            id: 9086,
            slideNumber: 37,
            label: 'Slide 37 · Q2',
            title: 'Key Structural Distinctions Across A–F',
            category: 'Endocrine Structures',
            questionStem:
              'Which compound (A–F) is the universal mitochondrial steroidogenesis precursor rather than a contraceptive progestin, and which is derived from spironolactone?',
            options: [
              'Precursor: F (Medroxyprogesterone acetate); Spironolactone analog: E (Norgestimate)',
              'Precursor: C (Pregnenolone, Delta-5-3beta-ol); Spironolactone analog: D (Drospirenone)',
              'Precursor: A (6alpha-Methylnorethindrone); Spironolactone analog: B (Dimethisterone)',
              'Precursor: D (Drospirenone); Spironolactone analog: C (Pregnenolone)',
            ],
            correctIndex: 1,
            optionExplanations: [
              'Incorrect: F is a C21 pregnane progestin; E is a 3rd-gen gonane oxime prodrug.',
              'Correct: Pregnenolone (C) is formed from cholesterol by CYP11A1; Drospirenone (D) retains the 17-spirolactone core of spironolactone.',
              'Incorrect: A is a 19-nor progestin; B is a propynyl progestin.',
              'Incorrect: Reverses C and D.',
            ],
            explanation:
              'Pregnenolone (C) initiates all adrenal/gonadal steroid biosynthesis; Drospirenone (D) confers anti-aldosterone & anti-androgenic actions.',
            highYieldPearl: 'Drospirenone (D) = anti-MR + anti-AR (monitor K+ with ACEi/ARB); Norgestimate (E) = 3-oxime prodrug.',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 38 (Exam 4): Endocrine V — Mixed 4-Steroid Identification Set
  // =========================================================================
  makePage(
    38,
    'Endocrine V: Mixed 4-Steroid Identification Set',
    'Ethinyl estradiol, 6alpha-Methylnorethindrone, Progesterone & Flugestone',
    [
      {
        id: 'final_slide_38',
        sectionTitle: 'Mixed Steroid Identification Set I–IV',
        block_instructions:
          'Differentiate the aromatic A-ring estrogen (I), 19-nor progestin (II), natural C21 pregnane (III), and 9alpha-fluoro-11beta-OH progestin (IV).',
        local_structures: [
          st('ethinyl_estradiol', 'I', 38),
          st('methyl_6alpha_norethindrone', 'II', 38),
          st('progesterone', 'III', 38),
          st('flugestone', 'IV', 38),
        ],
        questions: [
          matchQ({
            id: 9087,
            slideNumber: 38,
            label: 'Slide 38 · Q1',
            title: 'Identify Mixed Steroids I–IV',
            category: 'Endocrine Structures',
            questionStem: 'Match each steroid structure (I–IV) to its exact chemical and pharmacological identity:',
            structuresDisplayed: [
              st('ethinyl_estradiol', 'I', 38),
              st('methyl_6alpha_norethindrone', 'II', 38),
              st('progesterone', 'III', 38),
              st('flugestone', 'IV', 38),
            ],
            targets: [
              {
                id: 'a',
                label: '19-Nor Delta-4-3-ketone + 6alpha-methyl + 17alpha-ethinyl synthetic progestin',
                acceptedId: 'methyl_6alpha_norethindrone',
                rationale: 'Structure II (6alpha-Methylnorethindrone) lacks C19 methyl and is not aromatized to an estrogen.',
              },
              {
                id: 'b',
                label: '9alpha-Fluoro-11beta,17alpha-dihydroxypregn-4-ene-3,20-dione halogenated progestin (lacks C21-OH)',
                acceptedId: 'flugestone',
                rationale: 'Structure IV (Flugestone) has 9alpha-F and 11beta-OH like fludrocortisone, but omits C21-OH, shifting activity to PR.',
              },
              {
                id: 'c',
                label: 'Aromatic A-ring (3-OH) + 17alpha-ethinyl oral estrogen (blocks 17beta-HSD oxidation)',
                acceptedId: 'ethinyl_estradiol',
                rationale: 'Structure I (Ethinyl estradiol) is the standard oral estrogen component of combined contraceptives.',
              },
              {
                id: 'd',
                label: 'Endogenous C21 pregn-4-ene-3,20-dione (poor oral bioavailability due to rapid hepatic reduction unless micronized)',
                acceptedId: 'progesterone',
                rationale: 'Structure III (Progesterone) retains C18 and C19 methyls and C20 ketone without halogen/alkyl shielding.',
              },
            ],
            explanation:
              'I = Ethinyl estradiol; II = 6alpha-Methylnorethindrone; III = Progesterone; IV = Flugestone.',
            highYieldPearl:
              'Look at Ring A + C9/C17/C21: Aromatic 3-OH = Ethinyl estradiol (I); Delta-4 19-nor = II; Unsubstituted C21 = Progesterone (III); 9alpha-F/11beta-OH without C21-OH = Flugestone (IV).',
          }),
          mcq({
            id: 9088,
            slideNumber: 38,
            label: 'Slide 38 · Q2',
            title: 'Ring A & C17/C21 SAR Discrimination Across I–IV',
            category: 'Endocrine Structures',
            questionStem:
              'Why is Structure I (Ethinyl estradiol) orally active unlike natural estradiol, and why does Structure IV (Flugestone) act as a progestin rather than a mineralocorticoid?',
            options: [
              'Structure I lacks an aromatic A-ring; Structure IV is a 19-nor steroid',
              'Structure III has higher oral bioavailability than Structure I due to 6alpha-methylation',
              'Structure I’s 17alpha-ethinyl sterically blocks 17beta-HSD oxidation; Structure IV lacks the C21-hydroxyl group required for potent mineralocorticoid/glucocorticoid action',
              'Structure I has a 3-methyl ether prodrug; Structure IV contains a C17-spirolactone ring',
            ],
            correctIndex: 2,
            optionExplanations: [
              'Incorrect: Ethinyl estradiol has an aromatic A-ring; Flugestone retains C19.',
              'Incorrect: Progesterone (III) has very poor oral bioavailability unless micronized.',
              'Correct: 17alpha-ethinyl blocks 17beta-HSD oxidation (I); absence of C21-OH on the 9alpha-F/11beta-OH pregnane shifts activity toward PR (IV).',
              'Incorrect: Mestranol is the 3-methyl ether; Drospirenone has a 17-spirolactone.',
            ],
            explanation:
              'Small functional group switches determine receptor class and oral PK across steroids I–IV.',
            highYieldPearl: '17alpha-Ethinyl = oral protection against 17beta-HSD; C21-OH absence in 9alpha-F pregnane = progestin shift (Flugestone).',
          }),
        ],
      },
    ]
  ),

  // =========================================================================
  // SLIDE 39 (Exam 4): Endocrine VI — Thyroid Hormones & 3'-Substituted SAR Series (A–E)
  // =========================================================================
  makePage(
    39,
    'Endocrine VI: Thyroid Hormones & 3\'-Substituted Thyronine SAR (A–E)',
    'Levothyroxine (T4), Liothyronine (T3), 3\'-Nitro, 3\'-Methyl & 3\'-Ethyl Analogs',
    [
      {
        id: 'final_slide_39',
        sectionTitle: 'Thyroid Hormones & 3\'-Outer-Ring SAR Series A–E',
        block_instructions:
          'Identify thyronines A–E and evaluate how outer-ring 3\'-substituents (-I, -NO2, -CH3, -CH2CH3) and 5\'-iodine govern Thyroid Hormone Receptor (TR) potency.',
        local_structures: [
          st('levothyroxine', 'A', 39),
          st('liothyronine', 'B', 39),
          st('nitro_3p_diiodothyronine', 'C', 39),
          st('methyl_3p_diiodothyronine', 'D', 39),
          st('ethyl_3p_diiodothyronine', 'E', 39),
        ],
        questions: [
          matchQ({
            id: 9089,
            slideNumber: 39,
            label: 'Slide 39 · Q1',
            title: 'Identify Thyroid Hormones & 3\'-Substituted Analogs A–E',
            category: 'Endocrine Structures',
            questionStem: 'Match each thyronine structure (A–E) to its exact substituent pattern and potency profile:',
            structuresDisplayed: [
              st('levothyroxine', 'A', 39),
              st('liothyronine', 'B', 39),
              st('nitro_3p_diiodothyronine', 'C', 39),
              st('methyl_3p_diiodothyronine', 'D', 39),
              st('ethyl_3p_diiodothyronine', 'E', 39),
            ],
            targets: [
              {
                id: 'a',
                label: '3\'-Methyl-3,5-diiodo-L-thyronine: halogen-free 3\'-alkyl analog proving lipophilic alkyls retain TR agonism',
                acceptedId: 'methyl_3p_diiodothyronine',
                rationale: 'Structure D shows 3\'-methyl out-performs polar 3\'-nitro in the hydrophobic TR pocket.',
              },
              {
                id: 'b',
                label: '3\'-Ethyl-3,5-diiodo-L-thyronine: larger lipophilic 3\'-ethyl group increases potency over 3\'-methyl and 3\'-nitro',
                acceptedId: 'ethyl_3p_diiodothyronine',
                rationale: 'Structure E confirms progressive hydrophobic pocket filling: 3\'-iPr > 3\'-Et > 3\'-Me >> 3\'-NO2.',
              },
              {
                id: 'c',
                label: 'Liothyronine (T3; 3,5,3\'-triiodo): active natural hormone (~10–15x higher TR affinity than T4; ~1-day t1/2)',
                acceptedId: 'liothyronine',
                rationale: 'Structure B (T3) lacks the bulky 5\'-iodine, maximizing receptor binding.',
              },
              {
                id: 'd',
                label: 'Levothyroxine (T4; 3,5,3\',5\'-tetraiodo): circulating prohormone (~7-day t1/2; 5\'-iodine lowers TR affinity)',
                acceptedId: 'levothyroxine',
                rationale: 'Structure A (T4) requires outer-ring 5\'-deiodination (D1/D2) to generate active T3.',
              },
              {
                id: 'e',
                label: '3\'-Nitro-3,5-diiodo-L-thyronine: polar electron-withdrawing 3\'-NO2 sharply reduces TR agonist potency',
                acceptedId: 'nitro_3p_diiodothyronine',
                rationale: 'Structure C demonstrates that the 3\'-TR subpocket prefers lipophilic bulk rather than polar EWGs.',
              },
            ],
            explanation:
              'A = Levothyroxine (T4); B = Liothyronine (T3); C = 3\'-Nitro analog; D = 3\'-Methyl analog; E = 3\'-Ethyl analog.',
            highYieldPearl: '3\'-Pocket SAR: Lipophilic alkyls (3\'-Et > 3\'-Me) replace iodine well, whereas polar 3\'-NO2 cripples activity.',
          }),
          rankQ({
            id: 9090,
            slideNumber: 39,
            label: 'Slide 39 · Q2',
            title: 'Rank 3\'-Substituted Analogs (C–E) & Natural Hormones (A–B) by TR Potency',
            category: 'Endocrine Structures',
            questionStem:
              'Rank Structures A–E from MOST potent TR agonist (Rank 1) to LEAST potent (Rank 5):',
            rankingPrompt: 'Order from Rank 1 (Most Potent TR Agonist) to Rank 5 (Least Potent):',
            rankingLabels: { top: 'Rank 1: Most Potent TR Agonist', bottom: 'Rank 5: Least Potent' },
            items: [
              {
                id: 'methyl_3p_diiodothyronine',
                label: 'Structure D (3,5-Diiodo-3\'-methyl thyronine)',
                correctRank: 3,
                rationale: 'Rank 3 (3\'-Methyl analog): moderate lipophilic TR agonism, weaker than 3\'-ethyl due to smaller hydrophobic bulk.',
              },
              {
                id: 'levothyroxine',
                label: 'Structure A (3,5,3\',5\'-Tetraiodo thyronine)',
                correctRank: 4,
                rationale: 'Rank 4 (Levothyroxine / T4): natural prohormone (~10–15% direct TR affinity of T3 due to 5\'-iodine steric hindrance).',
              },
              {
                id: 'liothyronine',
                label: 'Structure B (3,5,3\'-Triiodo thyronine)',
                correctRank: 1,
                rationale: 'Rank 1 (Liothyronine / T3): ~4x T4 potency; unmatched 3\'-iodo hydrophobic fit without 5\'-steric clash.',
              },
              {
                id: 'nitro_3p_diiodothyronine',
                label: 'Structure C (3,5-Diiodo-3\'-nitro thyronine)',
                correctRank: 5,
                rationale: 'Rank 5 (3\'-Nitro analog — least potent): polar electron-withdrawing nitro group clashes with the hydrophobic 3\'-pocket.',
              },
              {
                id: 'ethyl_3p_diiodothyronine',
                label: 'Structure E (3,5-Diiodo-3\'-ethyl thyronine)',
                correctRank: 2,
                rationale: 'Rank 2 (3\'-Ethyl analog): lipophilic ethyl fills the hydrophobic 3\'-pocket more effectively than 3\'-methyl and outranks T4.',
              },
            ],
            structuresDisplayed: [
              st('levothyroxine', 'A', 39),
              st('liothyronine', 'B', 39),
              st('nitro_3p_diiodothyronine', 'C', 39),
              st('methyl_3p_diiodothyronine', 'D', 39),
              st('ethyl_3p_diiodothyronine', 'E', 39),
            ],
            explanation:
              'Thyroid SAR rules: (1) Inner-ring 3,5-diiodo groups lock the two phenyl rings perpendicular (~120° ether twist); (2) Outer-ring 3\'-position requires lipophilic steric bulk (T3 ~ 3\'-Et > 3\'-Me >> 3\'-NO2); (3) Outer-ring 5\'-iodine (T4) sterically reduces receptor affinity until removed by D1/D2.',
            highYieldPearl:
              '3,5-diiodo locks perpendicular diphenyl ether twist; outer-ring 3\'-pocket favors lipophilic bulk (Et > Me >> NO2); 5\'-I makes T4 a prohormone.',
          }),
        ],
      },
    ]
  ),
];

export function getDefaultFinalExamModule(): ReviewModule {
  return {
    id: 'final_exam_mcp2',
    title: 'Final Exam: Prototypes & Chemical Structures (39 Slides)',
    subtitle:
      'Complete 39-slide cumulative review covering Respiratory, Diuretics, Sympatholytics, Vasodilators, RAAS, Lipids, Antiplatelets, Anticoagulants, Antiarrhythmics, Heart Failure & Endocrine',
    course: 'Medicinal Chemistry (MCP II)',
    semester: 'Fall 2026',
    code: 'Final',
    examId: 'final_exam',
    examTitle: 'Final Exam: Cumulative Prototypes & Structures',
    isBuiltIn: true,
    version: '1.0.0',
    createdAt: '2026-12-05',
    sarSummaryCard: {
      title: 'Cumulative Final Exam Blueprint (Slides 1–39)',
      subtitle: '12 Core Prototypes & 98 Verified Structures across Exams 1–4',
      pearls: [
        'Exam 1 (Slides 2–4): Hydrocortisone prototype, lung/liver activation (BDP -> 17-BMP; Prednisone -> Prednisolone), blood inactivation (Fluticasone), and 3 paired respiratory Drug A vs B comparisons.',
        'Exam 2 (Slides 5–16, 30, 32–33): Prototypes Chlorothiazide, Furosemide, Acetazolamide, Mannitol, Propranolol, Clonidine, Nifedipine, Captopril, Losartan + 6-structure RAAS matrix.',
        'Exam 3 (Slides 17–29, 31): Antiplatelets (Clopidogrel CYP2C19/CES1, Ticagrelor vs Cangrelor), Anticoagulants (DEFGH Unit F 3-O-sulfate, 18-mer rule, R/S-Warfarin, Dabigatran vs Rivaroxaban), Antiarrhythmics (Quinidine, I > III > II, Amiodarone), HF (Digoxin, Metoprolol vs Dopamine, Ivabradine vs Milrinone).',
        'Exam 4 (Slides 34–39): Corticosteroids/MRAs A–E, Thyroid biosynthesis diagram a–g, Estrogen & Androgen potency rankings, Progestins A–F, Mixed Steroids I–IV, and 3\'-thyronine SAR A–E.',
      ],
    },
    chemicalStructures: Object.values(FINAL_EXAM_STRUCTURES).map((s) =>
      getFinalExamStructure(s.id)
    ),
    pages: FINAL_EXAM_PAGES,
  };
}
