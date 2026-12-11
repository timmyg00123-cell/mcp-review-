import type { GuidedChapterBlock } from '../../types/guidedLesson';
import type { ModuleIntro } from '../../types/classLesson';

const HF_RATE_VS_INOTROPY_BLOCKS: GuidedChapterBlock[] = [
  {
    type: 'contrast-check',
    id: 'autonomic-ivabradine-tradeoff-matrix',
    title: 'Tradeoff Matrix: β₁-Agonists vs. β-Blockers vs. If Blocker (Ivabradine)',
    mode: 'tradeoff-matrix',
    questionOrPrompt:
      'Compare the chemical scaffolds, hemodynamic tradeoffs (HR vs. contractility), and clinical survival outcomes across these three heart failure classes.',
    items: [
      {
        id: 'matrix-dobutamine',
        title: 'Dopamine / Dobutamine',
        subtitle: 'Catechol-ethylamines (β₁-Agonists)',
        smiles: 'CC(CCc1ccc(O)cc1)NCCc2ccc(O)c(O)c2',
        highlightSmarts: 'c1ccc(O)c(O)c1',
        highlightColor: '#d97706',
        verdictLabel: '↑ HR & ↑ Contractility (IV Acute Only)',
        rationale:
          'Ortho-diphenol catechol ring binds β₁-adrenoceptors to boost cAMP/inotropy for acute cardiogenic shock, but rapid COMT methylation precludes oral use and chronic stimulation worsens mortality.',
        attributes: [
          { label: 'Scaffold', value: 'Catechol-ethylamine' },
          { label: 'HR / Contractility', value: '↑ HR, ↑ Contractility' },
          { label: 'Setting', value: 'IV acute decompensation' },
        ],
      },
      {
        id: 'matrix-beta-blockers',
        title: 'Metoprolol / Carvedilol',
        subtitle: 'Aryl-oxypropanolamines (β-Blockers)',
        smiles: 'COC1=CC=CC=C1OCCNCC(COC2=CC=CC3=C2C4=CC=CC=C4N3)O',
        highlightSmarts: 'OCC(O)CN',
        highlightColor: '#2563eb',
        verdictLabel: '↓ HR & ↓ Contractility (↑ Long-Term Survival)',
        rationale:
          'Aryl-oxypropanolamine linker blocks cardiac β₁ receptors (plus α₁ vasodilation & carbazole antioxidant protection for Carvedilol), reversing remodeling and improving long-term HFrEF survival.',
        attributes: [
          { label: 'Scaffold', value: 'Aryl-oxypropanolamine' },
          { label: 'HR / Contractility', value: '↓ HR, ↓ Contractility (acute)' },
          { label: 'Survival', value: '↑ Long-term HFrEF survival' },
        ],
      },
      {
        id: 'matrix-ivabradine',
        title: 'Ivabradine',
        subtitle: 'Benzoazepin-2-one (Selective SA-Node If Blocker)',
        smiles:
          'COc1cc2c(cc1OC)C(CN(C)CCCN1CCc3cc(OC)c(OC)cc3C(=O)C1)C2',
        highlightSmarts: 'O=C1CNCCc2ccccc21',
        highlightColor: '#16a34a',
        verdictLabel: '↓ HR WITHOUT ↓ Contractility',
        rationale:
          'Blocks open HCN4 pacemaker channels in the SA node from the intracellular face, lowering heart rate and myocardial O₂ demand without depressing ventricular contractility or blood pressure.',
        attributes: [
          { label: 'Scaffold', value: 'Benzoazepin-2-one + Benzocyclobutane' },
          { label: 'HR / Contractility', value: '↓ HR, NO ↓ Contractility' },
          { label: 'Indication', value: 'Sinus rhythm HFrEF with HR ≥70 bpm' },
        ],
      },
    ],
    revealTakeaway:
      'Unlike β-blockers that reduce both heart rate and acute contractility, Ivabradine selectively slows SA-node firing (↓ HR) while preserving inotropy.',
  },
  {
    type: 'comparison-table',
    id: 'autonomic-if-blockade-pkpd-comparison',
    title: 'Autonomic & If Blockade PK/PD Comparison: Metoprolol vs. Carvedilol vs. Ivabradine',
    caption:
      'Compare receptor/channel selectivity, lipophilicity, CYP metabolism, and hemodynamic profiles across chronic HFrEF rate-controlling agents.',
    columns: [
      { key: 'target', label: 'Primary Target', emphasis: 'exam' },
      { key: 'logp', label: 'LogP / Lipophilicity' },
      { key: 'oralF', label: 'Oral F (%)' },
      { key: 'tHalf', label: 'T1/2 (hrs)' },
      { key: 'cyp', label: 'Primary Metabolism / CYP' },
      { key: 'hemodynamics', label: 'Hemodynamic Distinction', emphasis: 'exam' },
    ],
    rows: [
      {
        id: 'row-metoprolol',
        drugName: 'Metoprolol',
        tradeName: 'Toprol-XL',
        isPrototype: true,
        cells: {
          target: {
            value: 'β₁-Selective Antagonist',
            tone: 'exam',
            structureReason:
              'Para-methoxyethyl substituent on the aryloxypropanolamine ring confers steric/electronic β₁-receptor selectivity at clinical doses.',
          },
          logp: {
            value: '~1.88 (Moderate)',
            tone: 'neutral',
          },
          oralF: {
            value: '~40–50%',
            tone: 'neutral',
          },
          tHalf: {
            value: '3–7 (IR/ER)',
            tone: 'neutral',
          },
          cyp: {
            value: 'CYP2D6 hepatic',
            tone: 'neutral',
          },
          hemodynamics: {
            value: '↓ HR & contractility without α₁ vasodilation',
            tone: 'neutral',
          },
        },
      },
      {
        id: 'row-carvedilol',
        drugName: 'Carvedilol',
        tradeName: 'Coreg',
        cells: {
          target: {
            value: 'Non-selective β₁/β₂ + α₁ Blocker',
            tone: 'exam',
            structureReason:
              'Bulky carbazole core plus methoxyphenoxyethyl N-substituent confers α₁-adrenergic blockade and antioxidant ROS scavenging.',
          },
          logp: {
            value: '~4.19 (High)',
            tone: 'warning',
          },
          oralF: {
            value: '~25–35% (high first-pass)',
            tone: 'neutral',
          },
          tHalf: {
            value: '7–10',
            tone: 'neutral',
          },
          cyp: {
            value: 'CYP2D6 / CYP2C9 + glucuronidation',
            tone: 'neutral',
          },
          hemodynamics: {
            value: '↓ Afterload (α₁) + ↓ HR/remodeling (β)',
            tone: 'positive',
          },
        },
      },
      {
        id: 'row-ivabradine',
        drugName: 'Ivabradine',
        tradeName: 'Corlanor',
        cells: {
          target: {
            value: 'SA-Node If (HCN4) Channel Blocker',
            tone: 'exam',
            structureReason:
              'Benzocyclobutane + protonated tertiary amine + methoxy-benzoazepinone block the intracellular pore of open HCN4 pacemaker channels.',
          },
          logp: {
            value: '~3.17',
            tone: 'neutral',
          },
          oralF: {
            value: '~40%',
            tone: 'neutral',
          },
          tHalf: {
            value: '~6 (effective)',
            tone: 'neutral',
          },
          cyp: {
            value: 'CYP3A4 (active N-demethylated metabolite)',
            tone: 'warning',
            structureReason:
              'CYP3A4 N-demethylation of the tertiary amine forms equipotent S-18982, creating major DDIs with strong CYP3A4 inhibitors.',
          },
          hemodynamics: {
            value: 'Pure ↓ HR — zero effect on contractility or BP',
            tone: 'positive',
            structureReason:
              'Selective HCN4 blockade slows SA-node diastolic depolarization while sparing myocardial β-receptors and vascular tone.',
          },
        },
      },
    ],
    takeaway:
      'Metoprolol (para-substituted β₁-selective) and Carvedilol (bulky carbazole β₁/β₂/α₁ blocker) reduce both HR and acute contractility while improving survival, whereas Ivabradine selectively blocks SA-node HCN4 channels for pure HR reduction via CYP3A4 metabolism.',
  },
];

const HF_RAAS_ARNI_BLOCKS: GuidedChapterBlock[] = [
  {
    type: 'contrast-check',
    id: 'raas-arni-tradeoff-matrix',
    title: 'Tradeoff Matrix: ACEi (Captopril) vs. ARB (Losartan) vs. ARNI (Entresto)',
    mode: 'tradeoff-matrix',
    questionOrPrompt:
      'Compare the catalytic zinc-binding and AT1-blocking architectures across ACE inhibitors, ARBs, and the Sacubitril/Valsartan ARNI complex.',
    items: [
      {
        id: 'matrix-captopril',
        title: 'Captopril',
        subtitle: 'ACE Inhibitor Prototype (Sulfhydryl Class)',
        smiles: 'CC(CS)C(=O)N1CCCC1C(=O)O',
        highlightSmarts: '[SH]',
        highlightColor: '#d97706',
        verdictLabel: 'Blocks Ang II + Raises Bradykinin (Cough/Angioedema)',
        rationale:
          'Free thiol (-SH) chelates ACE catalytic Zn²⁺, blocking Ang I → Ang II conversion and bradykinin degradation. Causes rash, dysgeusia, dry cough, and angioedema risk.',
        attributes: [
          { label: 'Target', value: 'ACE (Zn²⁺ metalloprotease)' },
          { label: 'Bradykinin', value: 'Accumulates (cough / angioedema)' },
          { label: 'Neprilysin Pairing', value: 'CONTRAINDICATED (36 h washout)' },
        ],
      },
      {
        id: 'matrix-losartan',
        title: 'Losartan',
        subtitle: 'ARB Prototype (Biphenyl Tetrazole Imidazole)',
        smiles: 'CCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)Cl)CO',
        highlightSmarts: 'c1nnnn1',
        highlightColor: '#2563eb',
        verdictLabel: 'Blocks AT1 Only (No Bradykinin Accumulation)',
        rationale:
          'Acidic biphenyl tetrazole mimics Ang II C-terminus to block AT1 receptors without inhibiting ACE, sparing bradykinin metabolism.',
        attributes: [
          { label: 'Target', value: 'AT1 GPCR' },
          { label: 'Bioactivation', value: 'CYP2C9 → EXP-3174 acid (10-40×)' },
          { label: 'Bradykinin', value: 'Unchanged (low cough risk)' },
        ],
      },
      {
        id: 'matrix-entresto',
        title: 'Sacubitril / Valsartan (Entresto)',
        subtitle: 'ARNI Supramolecular 6:6:18 Na⁺ Co-Crystal',
        smiles:
          'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O',
        highlightSmarts: 'c1nnnn1',
        highlightColor: '#16a34a',
        verdictLabel: 'Dual AT1 + Neprilysin Block (Superior HFrEF Survival)',
        rationale:
          '6:6:18 Na⁺ co-crystal pairs AT1 blockade (Valsartan) with neprilysin inhibition (Sacubitrilat) to elevate ANP/BNP while allowing ACE to still clear bradykinin.',
        attributes: [
          { label: 'Stoichiometry', value: '6 Sacubitril : 6 Valsartan : 18 Na⁺' },
          { label: 'Peptides Elevated', value: 'ANP & BNP (natriuresis/vasodilation)' },
          { label: 'Safety Rule', value: '36 h washout from ACEi required' },
        ],
      },
    ],
    revealTakeaway:
      'ACE still degrades bradykinin when Valsartan is paired with Sacubitril, preventing the severe angioedema seen when ACE inhibitors are combined with neprilysin inhibitors.',
  },
  {
    type: 'comparison-table',
    id: 'raas-entresto-pkpd-comparison',
    title: 'RAAS & ARNI PK/PD Comparison: Captopril vs. Losartan vs. Sacubitril/Valsartan',
    caption:
      'Compare prodrug activation strategies, half-lives, elimination routes, and key SAR safety distinctions across ACEi, ARB, and ARNI therapy.',
    columns: [
      { key: 'activation', label: 'Prodrug / Activation', emphasis: 'exam' },
      { key: 'oralF', label: 'Oral F (%)' },
      { key: 'tHalf', label: 'T1/2 (hrs)' },
      { key: 'elimination', label: 'Primary Elimination' },
      { key: 'sarAdvantage', label: 'Key SAR / Clinical Advantage', emphasis: 'exam' },
    ],
    rows: [
      {
        id: 'row-captopril',
        drugName: 'Captopril',
        tradeName: 'Capoten',
        cells: {
          activation: {
            value: 'Active drug (NOT a prodrug)',
            tone: 'exam',
            structureReason:
              'Free Zn²⁺-chelating thiol (-SH) binds ACE directly without requiring hepatic ester hydrolysis.',
          },
          oralF: {
            value: '~60–75% (↓ with food)',
            tone: 'neutral',
          },
          tHalf: {
            value: '~2',
            tone: 'neutral',
          },
          elimination: {
            value: 'Renal (unchanged + disulfide dimers)',
            tone: 'neutral',
          },
          sarAdvantage: {
            value: 'Free -SH binds Zn²⁺ directly, but causes rash/dysgeusia',
            tone: 'warning',
            structureReason:
              'Reactive sulfhydryl (-SH) group undergoes mixed-disulfide reactions linked to skin rash, dysgeusia, and proteinuria.',
          },
        },
      },
      {
        id: 'row-losartan',
        drugName: 'Losartan',
        tradeName: 'Cozaar',
        cells: {
          activation: {
            value: 'Active + Active Carboxylic Acid Metabolite (EXP3174)',
            tone: 'exam',
            structureReason:
              'CYP2C9 oxidizes the imidazole C5-CH₂OH alcohol to C5-COOH (EXP3174), yielding a 10–40× more potent insurmountable AT₁ antagonist.',
          },
          oralF: {
            value: '~33%',
            tone: 'neutral',
          },
          tHalf: {
            value: '2 (parent) / 6–9 (EXP3174)',
            tone: 'warning',
          },
          elimination: {
            value: 'Hepatic (CYP2C9) + Biliary/Renal',
            tone: 'neutral',
          },
          sarAdvantage: {
            value: 'Biphenyl tetrazole mimics COOH without ↑ bradykinin cough',
            tone: 'positive',
          },
        },
      },
      {
        id: 'row-entresto',
        drugName: 'Sacubitril / Valsartan',
        tradeName: 'Entresto',
        isPrototype: true,
        cells: {
          activation: {
            value: 'Sacubitril ethyl ester → LBQ657 (Active) + Valsartan (Active)',
            tone: 'exam',
            structureReason:
              'Ethyl ester masks Sacubitril carboxylate for oral absorption, then esterases (CES1) cleave it to the active Zn²⁺-binding NEP inhibitor LBQ657.',
          },
          oralF: {
            value: '≥60% (Sacubitril) / ~23% (Valsartan ↑ in co-crystal)',
            tone: 'neutral',
          },
          tHalf: {
            value: '~11.5 (LBQ657) / ~9.9 (Valsartan)',
            tone: 'neutral',
          },
          elimination: {
            value: 'Renal (LBQ657) + Biliary (Valsartan)',
            tone: 'neutral',
          },
          sarAdvantage: {
            value: 'Dual NEP + AT₁ blockade; requires 36-h ACEi washout',
            tone: 'exam',
            structureReason:
              'Overlapping neprilysin inhibition with an ACE inhibitor blocks both bradykinin-degrading pathways, risking severe angioedema.',
          },
        },
      },
    ],
    takeaway:
      'Captopril is an active thiol ACEi (short t1/2, rash/dysgeusia, bradykinin cough), Losartan relies on CYP2C9 oxidation to EXP3174 for potent AT₁ blockade, and Entresto pairs ester-prodrug Sacubitril (→ LBQ657) with Valsartan in a supramolecular co-crystal requiring a 36-hour ACEi washout.',
  },
];

/** Per-module openings (clinical problem, comparison sections, extra classes), keyed by moduleId. */
export const MODULE_INTROS: Record<string, ModuleIntro> = {
  heart_failure_mcp2: {
    moduleId: 'heart_failure_mcp2',
    clinicalProblem:
      'A ventricle that cannot move enough blood — either because it contracts too weakly (HFrEF) or fills too stiffly (HFpEF). Output falls, venous pressure backs up into lung and limb, and renal perfusion drops. The body answers with the sympathetic nervous system and the renin–angiotensin–aldosterone system: faster heart, tighter vessels, retained salt and water. That rescue works for a day and kills over years — catecholamines drive hypertrophy and arrhythmia, angiotensin II and aldosterone drive fibrosis and remodelling.',
    whyTheseClasses:
      'Three strategies, and the chemistry follows from which one you pick. (1) Add force now: digoxin at the Na⁺/K⁺-ATPase, catecholamines at β₁, milrinone at PDE3 — fast, symptomatic, arrhythmogenic. (2) Take the harmful drive away: β-blockers, ACE inhibitors, ARBs and sacubitril/valsartan — slower, and the only ones that lower mortality. (3) Repair one specific broken signal: ivabradine for a heart rate that stays too fast, vericiguat for an NO–cGMP axis that has failed. Every structure in this module is one of those three answers.',
    extraClassIds: ['sgc_stimulators'],
    comparisonSections: [
      {
        id: 'hf-rate-versus-inotropy',
        afterClassIds: ['catecholamine_inotropes', 'beta_blockers', 'if_channel_blockers'],
        blocks: HF_RATE_VS_INOTROPY_BLOCKS,
      },
      {
        id: 'hf-raas-acei-arb-arni',
        afterClassIds: ['ace_inhibitors', 'arbs', 'neprilysin_inhibitors'],
        blocks: HF_RAAS_ARNI_BLOCKS,
      },
    ],
  },
};
