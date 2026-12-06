import type { ChemicalStructure } from '../types/reviewModule';
import type { MoietyTargetInteraction } from '../types/guidedLesson';

interface TargetInteractionRule {
  keywords: string[];
  interaction: MoietyTargetInteraction;
}

interface DrugTargetInteractionEntry {
  drugKeys: string[];
  rules: TargetInteractionRule[];
}

const THIAZIDE_TARGET_RULES: TargetInteractionRule[] = [
  {
    keywords: ['6-chloro', 'chloro'],
    interaction: {
      type: 'steric-mimic',
      partnerLabel: 'Cl⁻ pocket (NCC)',
      mechanismSummary:
        'Physically wedges into the Cl⁻-binding pocket inside the Na⁺/Cl⁻ cotransporter (NCC) translocation pore, sterically blocking Cl⁻ entry and halting Na⁺/Cl⁻ reabsorption.',
      examTrap:
        "HCTZ does NOT bind to a free Cl⁻ ion—its 6-chloro substituent takes Cl⁻'s physical seat inside NCC.",
    },
  },
  {
    keywords: ['7-sulfonamide', 'sulfonamide'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'Asn148 / Asn226 / Asn358',
      ionizationState: 'Neutral -SO₂NH₂ (pKa ≈ 9.2)',
      mechanismSummary:
        'Remains neutral and protonated at physiological pH to anchor HCTZ midway through the NCC membrane pore via polar hydrogen bonds with conserved asparagine residues.',
      examTrap:
        "Sulfur is already in a -SO₂- state with no H to lose. Unlike Carbonic Anhydrase Inhibitors (where -SO₂NH₂ deprotonates to -SO₂NH⁻ to coordinate Zn²⁺), NCC has no metal cofactor so HCTZ's C7 sulfonamide stays neutral.",
    },
  },
  {
    keywords: ['benzothiadiazine', 'ring -nh-', 'ring nh', 'core'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'OAT1/3 secretion',
      ionizationState: 'Ring N2 pKa ≈ 7.9',
      mechanismSummary:
        'Ring N2 (-NH-) is partially ionized at physiological pH, enabling Organic Anion Transporter (OAT) secretion into the proximal tubule lumen so HCTZ can reach NCC at the DCT.',
    },
  },
];

const LOOP_DIURETIC_RULES: TargetInteractionRule[] = [
  {
    keywords: ['carboxylic acid', 'carboxylate'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'NKCC2 / OAT1',
      ionizationState: 'Ionized -COO⁻ (pKa ≈ 3.9)',
      mechanismSummary:
        'Anionic carboxylate enables OAT-mediated proximal tubular secretion and electrostatic/Cl⁻-site engagement at NKCC2 in the thick ascending limb.',
    },
  },
  {
    keywords: ['sulfonamide'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'NKCC2 pore H-bond',
      ionizationState: 'Neutral -SO₂NH₂',
      mechanismSummary: 'Forms stabilizing hydrogen bonds inside the NKCC2 translocation pathway.',
    },
  },
];

const MR_ANTAGONIST_RULES: TargetInteractionRule[] = [
  {
    keywords: ['spirolactone', 'lactone'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'MR Asn770 / Gln776',
      mechanismSummary:
        '17α-Spirolactone ring prevents the Mineralocorticoid Receptor (MR) helix-12 agonistic fold, locking MR in an antagonist conformation.',
    },
  },
];

const ACE_ZINC_INTERACTION: MoietyTargetInteraction = {
  type: 'coordination',
  partnerLabel: 'Catalytic Zn²⁺ (ACE)',
  ionizationState: 'Anionic Zn²⁺ ligand',
  mechanismSummary:
    "Directly coordinates the catalytic Zn²⁺ ion at the ACE active site (S1/S1'/S2' cleft), mimicking the tetrahedral transition state of peptide cleavage.",
};

const ARB_TETRAZOLE_RULES: TargetInteractionRule[] = [
  {
    keywords: ['tetrazole'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'AT1 Arg167 / Lys199',
      ionizationState: 'Anionic tetrazolate (pKa ≈ 4.9)',
      mechanismSummary:
        'Planar acidic bioisostere of -COOH that forms a high-affinity salt bridge with AT1 receptor basic residues while improving oral bioavailability.',
    },
  },
];

const P2Y12_COVALENT_RULES: TargetInteractionRule[] = [
  {
    keywords: ['thienopyridine', 'thiophene', 'thiol'],
    interaction: {
      type: 'covalent',
      partnerLabel: 'P2Y12 Cys97 (disulfide)',
      mechanismSummary:
        'CYP-generated active metabolite exposes a free thiol (-SH) that forms an irreversible covalent disulfide bond with Cys97 of the platelet P2Y12 receptor.',
    },
  },
];

const FACTOR_XA_PI_STACKING_RULES: TargetInteractionRule[] = [
  {
    keywords: ['chlorothiophene', 'methoxyphenyl', 'lactam'],
    interaction: {
      type: 'pi-stacking',
      partnerLabel: 'Factor Xa S1 / S4 pockets',
      mechanismSummary:
        'Locks into the Factor Xa S1/S4 aromatic cage via π-stacking and halogen-π interactions without requiring an antithrombin cofactor.',
    },
  },
];

const BETA2_AGONIST_RULES: TargetInteractionRule[] = [
  {
    keywords: ['tert-butylamino', 'methylamino', 'tert-butyl', 'amine'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'β2-AR Asp113',
      ionizationState: "Protonated R-NH₂⁺-R'",
      mechanismSummary:
        'Protonated amine forms the essential ionic salt bridge with conserved Asp113 in transmembrane helix 3 of the β2-adrenoceptor.',
    },
  },
  {
    keywords: ['catechol', 'saligenin'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'β2-AR Ser203/204/207',
      mechanismSummary:
        'Donates/accepts hydrogen bonds with TM5 serine residues (Ser203, Ser204, Ser207) to trigger Gs-coupled receptor activation.',
    },
  },
];

const M3_QUATERNARY_RULES: TargetInteractionRule[] = [
  {
    keywords: ['quaternary ammonium', 'quaternary'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'M3 Asp147',
      ionizationState: 'Permanent +1 cation',
      mechanismSummary:
        'Permanently charged quaternary nitrogen anchors to Asp147 in the M3 muscarinic pocket while preventing blood-brain barrier penetration.',
    },
  },
];

const TARGET_INTERACTION_REGISTRY: DrugTargetInteractionEntry[] = [
  {
    drugKeys: ['hydrochlorothiazide', 'hctz', 'chlorthalidone'],
    rules: THIAZIDE_TARGET_RULES,
  },
  {
    drugKeys: ['acetazolamide'],
    rules: [
      {
        keywords: ['sulfonamide'],
        interaction: {
          type: 'coordination',
          partnerLabel: 'Catalytic Zn²⁺',
          ionizationState: 'Deprotonated -SO₂NH⁻ (pKa ≈ 7.2)',
          mechanismSummary:
            'Deprotonates to the negatively charged sulfonamidate anion (-SO₂NH⁻) to directly coordinate the positively charged catalytic Zn²⁺ cofactor in Carbonic Anhydrase.',
          examTrap:
            'Contrast with thiazides (HCTZ): CAIs MUST deprotonate at -SO₂NH₂ to bind Zn²⁺, whereas thiazides stay neutral at NCC.',
        },
      },
    ],
  },
  {
    drugKeys: ['furosemide', 'bumetanide'],
    rules: LOOP_DIURETIC_RULES,
  },
  {
    drugKeys: ['spironolactone', 'eplerenone'],
    rules: MR_ANTAGONIST_RULES,
  },
  {
    drugKeys: ['amiloride'],
    rules: [
      {
        keywords: ['acylguanidine', 'guanidinocarbonyl', 'guanidine', 'guanidino'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'ENaC pore selectivity filter',
          ionizationState: 'Protonated cation (pKa ≈ 8.7)',
          mechanismSummary:
            'Positively charged guanidinium plugs the outer mouth of the ENaC Na⁺ channel pore.',
        },
      },
    ],
  },
  {
    drugKeys: ['captopril'],
    rules: [
      {
        keywords: ['thiol', 'sulfhydryl'],
        interaction: ACE_ZINC_INTERACTION,
      },
    ],
  },
  {
    drugKeys: ['enalaprilat', 'lisinopril'],
    rules: [
      {
        keywords: ['zinc-binding', 'zn-binding', 'carboxylate'],
        interaction: ACE_ZINC_INTERACTION,
      },
    ],
  },
  {
    drugKeys: ['losartan', 'valsartan'],
    rules: ARB_TETRAZOLE_RULES,
  },
  {
    drugKeys: ['clopidogrel', 'prasugrel'],
    rules: P2Y12_COVALENT_RULES,
  },
  {
    drugKeys: ['rivaroxaban', 'apixaban'],
    rules: FACTOR_XA_PI_STACKING_RULES,
  },
  {
    drugKeys: ['epinephrine', 'adrenaline', 'albuterol', 'salbutamol'],
    rules: BETA2_AGONIST_RULES,
  },
  {
    drugKeys: ['ipratropium', 'tiotropium'],
    rules: M3_QUATERNARY_RULES,
  },
  {
    drugKeys: ['atorvastatin', 'rosuvastatin', 'pravastatin', 'fluvastatin'],
    rules: [
      {
        keywords: ['dihydroxyheptanoate', 'dihydroxyheptanoic', 'heptanoate', 'hept-6-enoate', 'statin'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'HMG-CoA Reductase',
          ionizationState: 'Active dihydroxy acid',
          mechanismSummary:
            'Open 3,5-dihydroxyheptanoate chain mimics the tetrahedral mevaldehyde intermediate of HMG-CoA, forming tight H-bonds and salt bridges with Glu559/Asp767/Lys735.',
          examTrap:
            'Atorvastatin, rosuvastatin, and pravastatin are administered in their active open hydroxy-acid form, whereas simvastatin and lovastatin are inactive lactone prodrugs.',
        },
      },
    ],
  },
  {
    drugKeys: ['simvastatin', 'lovastatin'],
    rules: [
      {
        keywords: ['lactone', 'prodrug'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'HMG-CoA Reductase (prodrug)',
          ionizationState: 'Closed lactone → dihydroxy acid',
          mechanismSummary:
            'Administered as a lipophilic closed lactone prodrug that must undergo hepatic/plasma esterase hydrolysis to the active 3,5-dihydroxy acid.',
        },
      },
    ],
  },
  {
    drugKeys: ['metoprolol', 'atenolol', 'esmolol'],
    rules: [
      {
        keywords: ['methoxyethyl', 'acetamide', 'para', 'ester'],
        interaction: {
          type: 'hydrophobic',
          partnerLabel: 'β1-selectivity pocket',
          mechanismSummary:
            'Para-position substituent on the aryloxy ring engages β1-specific residues and sterically disfavors β2 binding, yielding cardioselectivity.',
          examTrap:
            'Cardioselective β1-blockers carry a para substituent on the aromatic ring; propranolol lacks a para group (naphthalene core) and is nonselective β1/β2.',
        },
      },
      {
        keywords: ['oxypropanolamine', 'isopropylamine', 'amine', 'hydroxyl'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'β1-AR Asp113 / Asn312',
          ionizationState: 'Protonated secondary amine',
          mechanismSummary:
            'Aryloxypropanolamine side chain forms the canonical ionic salt bridge (Asp113) and H-bond (Asn312) to competitively block endogenous catecholamines.',
        },
      },
    ],
  },
  {
    drugKeys: ['warfarin'],
    rules: [
      {
        keywords: ['4-hydroxycoumarin', 'hydroxycoumarin', 'coumarin'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'VKORC1 active site',
          ionizationState: 'Enolic anion (pKa ≈ 5.0)',
          mechanismSummary:
            '4-Hydroxycoumarin mimics vitamin K epoxide in the VKORC1 pocket, blocking regeneration of reduced vitamin K needed for γ-carboxylation of Factors II, VII, IX, and X.',
        },
      },
    ],
  },
  {
    drugKeys: ['dabigatran'],
    rules: [
      {
        keywords: ['benzamidine', 'amidine', 'guanidin'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'Thrombin S1 Asp189',
          ionizationState: 'Protonated amidinium',
          mechanismSummary:
            'Basic benzamidine mimics the P1 Arginine side chain of fibrinogen, forming a bidentate salt bridge with Asp189 in thrombin\'s S1 pocket.',
        },
      },
    ],
  },
  {
    drugKeys: ['tamoxifen', 'raloxifene'],
    rules: [
      {
        keywords: ['dimethylaminoethoxy', 'piperidine', 'basic side chain', 'side chain'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'ERα Asp351 (Helix-12)',
          ionizationState: 'Protonated 3° amine',
          mechanismSummary:
            'Bulky basic aminoethoxy side chain projects out of the ligand-binding pocket to form a salt bridge with Asp351 and sterically displace Helix-12, preventing coactivator recruitment in breast tissue.',
        },
      },
    ],
  },
  {
    drugKeys: ['levothyroxine', 'liothyronine'],
    rules: [
      {
        keywords: ['outer ring', '3\'-iodo', '3\',5\'-diiodo', 'phenolic'],
        interaction: {
          type: 'hydrophobic',
          partnerLabel: 'TRα/β & 5\'-Deiodinase',
          mechanismSummary:
            'Outer-ring 3\'-iodine (and 4\'-OH) drives high-affinity Thyroid Hormone Receptor (TR) activation; T4 (levothyroxine) is a prohormone requiring outer-ring 5\'-deiodination to active T3.',
          examTrap:
            'Inner-ring 5-deiodination of T4 produces inactive reverse T3 (rT3), whereas outer-ring 5\'-deiodination produces active T3 (liothyronine).',
        },
      },
    ],
  },
];

function normalizeStructureKey(raw?: string): string {
  if (!raw) return '';
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/^(?:structure|compound|drug)\s+[a-z0-9ivxlcdm]+\s*[-:–]?\s*/i, '')
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledDrugRules {
  sortedMatchers: Array<{
    keyword: string;
    boundaryPattern: RegExp;
    interaction: MoietyTargetInteraction;
  }>;
}

const EXACT_DRUG_MAP = new Map<string, CompiledDrugRules>();
const BOUNDARY_DRUG_ENTRIES: Array<{
  key: string;
  pattern: RegExp;
  compiled: CompiledDrugRules;
}> = [];

for (const entry of TARGET_INTERACTION_REGISTRY) {
  const sortedMatchers = entry.rules
    .flatMap((rule) =>
      rule.keywords.map((kw) => {
        const keyword = kw.toLowerCase();
        return {
          keyword,
          boundaryPattern: new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(keyword)}(?:$|[^a-z0-9])`),
          interaction: rule.interaction,
        };
      })
    )
    .sort((a, b) => b.keyword.length - a.keyword.length);

  const compiled: CompiledDrugRules = { sortedMatchers };

  for (const rawKey of entry.drugKeys) {
    const normKey = normalizeStructureKey(rawKey);
    if (!normKey) continue;
    if (!EXACT_DRUG_MAP.has(normKey)) {
      EXACT_DRUG_MAP.set(normKey, compiled);
    }
    BOUNDARY_DRUG_ENTRIES.push({
      key: normKey,
      pattern: new RegExp(`(?:^|_)${normKey}(?:$|_)`),
      compiled,
    });
  }
}

BOUNDARY_DRUG_ENTRIES.sort((a, b) => b.key.length - a.key.length);

function resolveDrugRules(structure: ChemicalStructure): CompiledDrugRules | undefined {
  const candidates = [structure.id, structure.genericName, structure.name]
    .map(normalizeStructureKey)
    .filter(Boolean);

  if (candidates.length === 0) return undefined;

  for (const candidate of candidates) {
    const exact = EXACT_DRUG_MAP.get(candidate);
    if (exact) return exact;
  }

  for (const candidate of candidates) {
    for (const entry of BOUNDARY_DRUG_ENTRIES) {
      if (entry.pattern.test(candidate)) {
        return entry.compiled;
      }
    }
  }

  return undefined;
}

// Guard short/ambiguous keywords against false substring hits in compound words.
const SUBSTRING_EXCLUSIONS: Record<string, string[]> = {
  chloro: ['hydrochlorothiazide', 'chlorothiazide', 'trichlormethiazide'],
  amine: ['ethanolamine', 'arylethylamine'],
};

function matchesKeywordAsSubstring(normalizedLabel: string, keyword: string): boolean {
  if (!normalizedLabel.includes(keyword)) return false;
  const blockedHosts = SUBSTRING_EXCLUSIONS[keyword];
  if (!blockedHosts) return true;
  const scrubbed = blockedHosts.reduce(
    (text, host) => text.replaceAll(host, ' '),
    normalizedLabel
  );
  return scrubbed.includes(keyword);
}

/**
 * Synchronously looks up curated molecular target-binding metadata for a drug moiety
 * without invoking RDKit WASM. Uses longest/most-specific keyword matching.
 */
export function findTargetInteraction(
  structure: ChemicalStructure,
  moietyLabel: string
): MoietyTargetInteraction | undefined {
  if (!structure || !moietyLabel) return undefined;

  const compiled = resolveDrugRules(structure);
  if (!compiled) return undefined;

  const normalizedLabel = moietyLabel.trim().toLowerCase();
  if (!normalizedLabel) return undefined;

  // Prefer whole-token/boundary matches first (sorted longest-first).
  for (const matcher of compiled.sortedMatchers) {
    if (matcher.boundaryPattern.test(normalizedLabel)) {
      return matcher.interaction;
    }
  }

  // Fallback to compound-word substring matches (e.g., "valerolactam" -> "lactam").
  for (const matcher of compiled.sortedMatchers) {
    if (matchesKeywordAsSubstring(normalizedLabel, matcher.keyword)) {
      return matcher.interaction;
    }
  }

  return undefined;
}
