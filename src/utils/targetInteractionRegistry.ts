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

const DHP_CCB_RULES: TargetInteractionRule[] = [
  {
    keywords: ['1,4-dihydropyridine', 'dihydropyridine'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'Cav1.2 (N1-H donor)',
      mechanismSummary:
        'Unsubstituted N1-H on the 1,4-dihydropyridine boat core donates an essential hydrogen bond inside the L-type Ca²⁺ channel (Cav1.2) transmembrane pore.',
      examTrap:
        'N1-methylation or aromatization to a pyridine abolishes Cav1.2 channel blockade (inactive metabolite dehydronifedipine).',
    },
  },
  {
    keywords: ['chlorophenyl', 'dichlorophenyl', 'nitrophenyl', 'benzofurazan'],
    interaction: {
      type: 'steric-mimic',
      partnerLabel: 'Orthogonal C4-aryl lock',
      mechanismSummary:
        'Ortho-substituted C4-aryl ring locks perpendicular to the 1,4-DHP boat plane, maximizing Cav1.2 voltage-dependent affinity.',
    },
  },
  {
    keywords: ['aminoethoxymethyl', 'ester'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'Cav1.2 phosphate/Glu',
      ionizationState: 'Protonated 1°/3° amine or lipophilic ester',
      mechanismSummary:
        'C2/C3/C5 side chains tune vascular selectivity, membrane residency (amlodipine t½ ~35–50 h), or ultra-short esterase clearance (clevidipine).',
    },
  },
];

const QUINAZOLINE_ALPHA1_RULES: TargetInteractionRule[] = [
  {
    keywords: ['quinazoline', '4-amino'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'α1-AR Asp106 / TM3',
      ionizationState: 'Protonated N1 (pKa ≈ 7.0)',
      mechanismSummary:
        '4-Amino-6,7-dimethoxyquinazoline mimics norepinephrine’s catechol/amine pharmacophore to competitively block vascular α1-adrenoceptors.',
    },
  },
];

const ALPHA2_AGONIST_RULES: TargetInteractionRule[] = [
  {
    keywords: ['2,6-dichlorophenyl'],
    interaction: {
      type: 'steric-mimic',
      partnerLabel: 'Orthogonal α2-AR lock',
      mechanismSummary:
        'Ortho-2,6-dichlorines twist the phenyl ring perpendicular to the imidazoline/guanidine plane, locking the bioactive conformation for central α2A-adrenoceptors.',
    },
  },
  {
    keywords: ['imidazoline', 'acylguanidine', 'guanidine'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'α2-AR Asp113 (CNS)',
      ionizationState: 'Protonated base (pKa ≈ 7–8)',
      mechanismSummary:
        'Partially unionized at pH 7.4 for BBB penetration, then protonates in the CNS to form an ionic salt bridge with α2-AR Asp113 and reduce sympathetic outflow.',
    },
  },
];

const FIBRATE_PPAR_RULES: TargetInteractionRule[] = [
  {
    keywords: ['carboxylic acid', 'isobutyric', 'prodrug'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'PPARα Tyr464 / His440',
      ionizationState: 'Anionic -COO⁻ (active form)',
      mechanismSummary:
        'Fibric acid carboxylate forms the canonical H-bond network with PPARα AF-2 helix (Tyr464), activating LPL transcription and ApoA-I/II synthesis.',
      examTrap:
        'Fenofibrate is an isopropyl ester prodrug cleaved by esterases to active fenofibric acid; gemfibrozil is already an active free acid.',
    },
  },
];

const STATIN_ACTIVE_RULES: TargetInteractionRule[] = [
  {
    keywords: ['dihydroxyheptanoate', 'dihydroxyheptanoic', 'dihydroxyhept-6-enoic', 'heptanoate', 'hept-6-enoate', 'statin'],
    interaction: {
      type: 'hydrogen-bond',
      partnerLabel: 'HMG-CoA Reductase',
      ionizationState: 'Active dihydroxy acid',
      mechanismSummary:
        'Open 3,5-dihydroxyheptanoate chain mimics the tetrahedral mevaldehyde intermediate of HMG-CoA, forming tight H-bonds and salt bridges with Glu559/Asp767/Lys735.',
      examTrap:
        'Atorvastatin, rosuvastatin, pitavastatin, fluvastatin, and pravastatin are administered in their active open hydroxy-acid form, whereas simvastatin and lovastatin are inactive lactone prodrugs.',
    },
  },
];

const ACE_PRODRUG_RULES: TargetInteractionRule[] = [
  {
    keywords: ['ethyl ester', 'ester prodrug', 'phosphinic acid'],
    interaction: {
      type: 'coordination',
      partnerLabel: 'ACE Zn²⁺ (after CES1)',
      ionizationState: 'Prodrug → active diacid',
      mechanismSummary:
        'Lipophilic ester masks the polar Zn²⁺-binding carboxylate/phosphinate for oral absorption, then hepatic CES1 cleaves it to the active diacid that coordinates ACE Zn²⁺.',
      examTrap:
        'Captopril and lisinopril are active as administered; all other "-pril" ACE inhibitors (enalapril, ramipril, quinapril, benazepril, fosinopril) are ester prodrugs.',
    },
  },
];

const NON_SULFONAMIDE_BB_RULES: TargetInteractionRule[] = [
  {
    keywords: ['oxypropanolamine', 'propanolamine', 'isopropylamine', 'tert-butylamino', 'ethanolamine', 'secondary amine'],
    interaction: {
      type: 'ionic',
      partnerLabel: 'β-AR Asp113 / Asn312',
      ionizationState: 'Protonated 2° amine',
      mechanismSummary:
        'Aryloxypropanolamine/ethanolamine chain forms the canonical salt bridge with Asp113 and H-bond with Asn312 to competitively antagonize β-adrenoceptors.',
    },
  },
];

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
    drugKeys: ['hydrochlorothiazide', 'hctz', 'chlorthalidone', 'chlorothiazide', 'trichlormethiazide', 'polythiazide', 'metolazone', 'indapamide'],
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
    drugKeys: ['spironolactone', 'eplerenone', 'canrenone'],
    rules: MR_ANTAGONIST_RULES,
  },
  {
    drugKeys: ['amiloride', 'triamterene'],
    rules: [
      {
        keywords: ['acylguanidine', 'guanidinocarbonyl', 'guanidine', 'guanidino', 'pteridine', 'basic primary amino'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'ENaC pore selectivity filter',
          ionizationState: 'Protonated cation',
          mechanismSummary:
            'Positively charged guanidinium / aminopteridine plugs the outer mouth of the collecting-duct ENaC Na⁺ channel pore.',
        },
      },
    ],
  },
  {
    drugKeys: ['torsemide'],
    rules: [
      {
        keywords: ['sulfonylurea', 'pyridine'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'NKCC2 / OAT1',
          ionizationState: 'Acidic sulfonylurea (pKa ≈ 5.9)',
          mechanismSummary:
            'Acidic pyridyl-sulfonylurea bioisostere replaces furosemide’s carboxylic acid + sulfonamide for consistent ~80% oral bioavailability and NKCC2 blockade.',
        },
      },
    ],
  },
  {
    drugKeys: ['ethacrynic acid'],
    rules: [
      {
        keywords: ['michael acceptor', 'unsaturated ketone'],
        interaction: {
          type: 'covalent',
          partnerLabel: 'NKCC2 Cys thiols',
          mechanismSummary:
            'α,β-Unsaturated ketone acts as a Michael acceptor that covalently alkylates sulfhydryl (-SH) groups in NKCC2—effective in severe sulfonamide allergy, but carries high ototoxicity risk.',
        },
      },
      {
        keywords: ['phenoxyacetic', 'carboxymethyl'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'OAT1/3 secretion',
          ionizationState: 'Ionized -COO⁻',
          mechanismSummary:
            'Phenoxyacetic acid carboxylate enables OAT-mediated proximal tubular secretion into the loop of Henle lumen.',
        },
      },
    ],
  },
  {
    drugKeys: ['diazoxide'],
    rules: [
      {
        keywords: ['lacks 7-sulfonamide', 'benzothiadiazine'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'SUR1/SUR2B K_ATP opener',
          mechanismSummary:
            'Retains the benzothiadiazine-1,1-dioxide ring WITHOUT the C7 sulfonamide—eliminating diuretic activity while opening vascular K_ATP (vasodilation) and pancreatic β-cell K_ATP (suppressing insulin).',
        },
      },
    ],
  },
  {
    drugKeys: ['mannitol'],
    rules: [
      {
        keywords: ['hydroxyl', 'hexitol'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Osmotic lumen water retention',
          mechanismSummary:
            'Freely filtered at the glomerulus and non-reabsorbable, pulling water into the tubular lumen by osmotic pressure.',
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
    drugKeys: ['losartan', 'valsartan', 'exp3174', 'irbesartan', 'candesartan', 'candesartan cilexetil', 'olmesartan', 'olmesartan medoxomil', 'telmisartan', 'eprosartan'],
    rules: [
      ...ARB_TETRAZOLE_RULES,
      {
        keywords: ['carboxylic acid', 'carboxybenzyl', 'biphenyl-2-carboxylic'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'AT1 Arg167 / Lys199',
          ionizationState: 'Anionic -COO⁻',
          mechanismSummary:
            'Carboxylate bioisostere/anchor forms an ionic salt bridge with AT1 basic residues (telmisartan and eprosartan lack a tetrazole and rely purely on -COOH).',
        },
      },
    ],
  },
  {
    drugKeys: ['enalapril', 'ramipril', 'quinapril', 'benazepril', 'fosinopril'],
    rules: ACE_PRODRUG_RULES,
  },
  {
    drugKeys: ['aliskiren'],
    rules: [
      {
        keywords: ['hydroxyethylene'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Renin Asp32 / Asp215',
          mechanismSummary:
            'Non-cleavable hydroxyethylene transition-state isostere forms tight H-bonds with Renin’s catalytic aspartic acid dyad (Asp32/Asp215), blocking Angiotensinogen → Ang I.',
        },
      },
    ],
  },
  {
    drugKeys: ['propranolol', 'carvedilol', 'labetalol', 'pindolol', 'nadolol', 'nebivolol', 'acebutolol', 'celiprolol'],
    rules: NON_SULFONAMIDE_BB_RULES,
  },
  {
    drugKeys: ['clonidine', 'guanfacine'],
    rules: ALPHA2_AGONIST_RULES,
  },
  {
    drugKeys: ['methyldopa', 'alpha-methylnorepinephrine'],
    rules: [
      {
        keywords: ['alpha-methyl', 'catechol', 'ethanolamine'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'CNS α2-AR (via DDC)',
          mechanismSummary:
            'Methyldopa is decarboxylated in the CNS to α-methylnorepinephrine; its α-methyl group blocks MAO degradation so it acts as a long-lived central α2 agonist.',
        },
      },
    ],
  },
  {
    drugKeys: ['prazosin', 'terazosin', 'doxazosin', 'tamsulosin'],
    rules: QUINAZOLINE_ALPHA1_RULES,
  },
  {
    drugKeys: ['reserpine', 'guanethidine'],
    rules: [
      {
        keywords: ['yohimbane', 'guanidino', 'azacyclooctane'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'VMAT2 / NE vesicle',
          mechanismSummary:
            'Irreversibly blocks vesicular monoamine transporter (VMAT2, reserpine) or displaces vesicular norepinephrine (guanethidine) to deplete sympathetic nerve terminals.',
        },
      },
    ],
  },
  {
    drugKeys: ['nifedipine', 'nicardipine', 'amlodipine', 'clevidipine', 'felodipine', 'nimodipine', 'isradipine'],
    rules: DHP_CCB_RULES,
  },
  {
    drugKeys: ['verapamil', 'diltiazem'],
    rules: [
      {
        keywords: ['tertiary amine', 'dimethylamino', 'benzothiazepin'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'Cav1.2 (cardiac + nodal)',
          ionizationState: 'Protonated 3° amine',
          mechanismSummary:
            'Non-dihydropyridine Ca²⁺ channel blocker binding distinct allosteric sites on Cav1.2 to slow SA/AV nodal conduction as well as vasodilate.',
        },
      },
    ],
  },
  {
    drugKeys: ['nitroglycerin', 'isosorbide dinitrate', 'sodium nitroprusside'],
    rules: [
      {
        keywords: ['nitrate ester', 'nitrosyl'],
        interaction: {
          type: 'covalent',
          partnerLabel: 'sGC Heme Fe²⁺ (NO donor)',
          mechanismSummary:
            'Releases nitric oxide (via mitochondrial ALDH2 for organic nitrates or spontaneously for nitroprusside) to activate soluble guanylate cyclase (↑ cGMP → venodilation).',
        },
      },
    ],
  },
  {
    drugKeys: ['hydralazine', 'minoxidil', 'minoxidil sulfate', 'riociguat', 'ranolazine'],
    rules: [
      {
        keywords: ['2,4-diaminopyrimidine', 'n-oxide'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'SUR2B K_ATP channel',
          mechanismSummary:
            'Sulfotransferase (SULT1A1) converts minoxidil N-oxide to minoxidil sulfate, which opens vascular smooth muscle K_ATP channels to cause potent arteriolar dilation.',
        },
      },
      {
        keywords: ['pyrazolopyridine', 'hydrazine'],
        interaction: {
          type: 'pi-stacking',
          partnerLabel: 'sGC / Arteriole SM',
          mechanismSummary:
            'Directly stimulates sGC (riociguat) or relaxes arteriolar smooth muscle (hydralazine, metabolized via NAT2 acetylation).',
        },
      },
    ],
  },
  {
    drugKeys: ['clopidogrel', 'prasugrel', 'ticlopidine'],
    rules: P2Y12_COVALENT_RULES,
  },
  {
    drugKeys: ['ticagrelor', 'cangrelor'],
    rules: [
      {
        keywords: ['triazolopyrimidine', 'adenine', 'diphosphonate'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'P2Y12 (reversible)',
          mechanismSummary:
            'Direct-acting, reversible ATP-analog antagonist that binds P2Y12 without hepatic CYP bioactivation.',
        },
      },
    ],
  },
  {
    drugKeys: ['tirofiban', 'eptifibatide'],
    rules: [
      {
        keywords: ['piperidine', 'homo-arginine', 'guanidinium'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'GPIIb/IIIa αIIb Asp224',
          ionizationState: 'Protonated cation',
          mechanismSummary:
            'Mimics the basic Arginine guanidinium of fibrinogen’s RGD sequence to form a salt bridge with Asp224 of the αIIb integrin subunit.',
        },
      },
      {
        keywords: ['carboxylic acid', 'aspartate carboxylate'],
        interaction: {
          type: 'coordination',
          partnerLabel: 'GPIIb/IIIa β3 MIDAS',
          ionizationState: 'Anionic -COO⁻',
          mechanismSummary:
            'Coordinates the divalent Mg²⁺/Ca²⁺ cation in the β3 MIDAS pocket, completing the RGD-mimetic blockade of platelet aggregation.',
        },
      },
    ],
  },
  {
    drugKeys: ['aspirin', 'acetylsalicylic acid'],
    rules: [
      {
        keywords: ['acetyl ester'],
        interaction: {
          type: 'covalent',
          partnerLabel: 'COX-1 Ser530 (acetylation)',
          mechanismSummary:
            'Irreversibly transfers its acetyl group to Ser530 in the COX-1 active-site channel, blocking arachidonic acid access and TXA2 synthesis for the platelet’s lifespan.',
        },
      },
      {
        keywords: ['carboxylic acid'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'COX-1 Arg120',
          ionizationState: 'Anionic -COO⁻',
          mechanismSummary:
            'Forms an electrostatic salt bridge with Arg120 at the mouth of the COX channel to position the acetyl ester near Ser530.',
        },
      },
    ],
  },
  {
    drugKeys: ['argatroban', 'dabigatran etexilate'],
    rules: [
      {
        keywords: ['guanidino', 'benzimidazole', 'carbamate', 'ethyl ester'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'Thrombin S1 Asp189',
          mechanismSummary:
            'Engages thrombin’s S1 Asp189 specificity pocket (directly via argatroban’s guanidinium or after double-ester bioactivation of dabigatran etexilate).',
        },
      },
    ],
  },
  {
    drugKeys: ['heparin', 'fondaparinux'],
    rules: [
      {
        keywords: ['3-o-sulfate', 'pentasaccharide', 'sulfamido'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'ATIII Lys/Arg (3-O-sulfate)',
          ionizationState: 'Polyanionic sulfate',
          mechanismSummary:
            'Unique DEFGH pentasaccharide (especially Unit F 3-O-sulfate) binds basic Lys/Arg residues on Antithrombin III, inducing a conformational shift that accelerates Factor Xa inhibition ~1000x.',
          examTrap:
            'Fondaparinux (pentasaccharide only) inhibits Factor Xa selectively, whereas unfractionated heparin (>=18 saccharides) is long enough to bridge ATIII to Thrombin (IIa).',
        },
      },
    ],
  },
  {
    drugKeys: ['propafenone', 'lidocaine', 'procainamide', 'disopyramide', 'flecainide', 'mexiletine', 'quinidine'],
    rules: [
      {
        keywords: ['amine', 'propylamino', 'diethylamino', 'diisopropylamino', 'piperidine', 'quinuclidine'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'Nav1.5 inner pore',
          ionizationState: 'Protonated cation (use-dependent)',
          mechanismSummary:
            'Cationic amine enters open/inactivated cardiac Nav1.5 channels from the intracellular side (modulated-receptor hypothesis) to slow Phase 0 depolarization.',
        },
      },
    ],
  },
  {
    drugKeys: ['sotalol', 'amiodarone', 'dronedarone'],
    rules: [
      {
        keywords: ['methanesulfonamido', 'amine', 'diethylaminoethoxy', 'dibutylaminoethoxy'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'hERG / IKr K⁺ channel',
          mechanismSummary:
            'Blocks cardiac delayed-rectifier IKr (hERG) K⁺ channels to prolong Phase 3 repolarization and Effective Refractory Period (Class III).',
        },
      },
    ],
  },
  {
    drugKeys: ['rivaroxaban', 'apixaban'],
    rules: FACTOR_XA_PI_STACKING_RULES,
  },
  {
    drugKeys: [
      'epinephrine', 'adrenaline', 'norepinephrine', 'isoproterenol', 'dobutamine',
      'albuterol', 'salbutamol', 'levalbuterol', 'pirbuterol', 'salmeterol',
      'formoterol', 'indacaterol', 'olodaterol', 'vilanterol',
    ],
    rules: [
      ...BETA2_AGONIST_RULES,
      {
        keywords: ['3-hydroxymethyl', 'formamido', 'carbostyril', 'benzoxazin', 'quinolin', 'resorcinol'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'β2-AR Ser203/204 (COMT-resistant)',
          mechanismSummary:
            'Replaces the catechol 3-OH with a COMT-resistant H-bond donor (-CH2OH, formanilide, or carbostyril), preserving β2 activation while preventing COMT methylation.',
        },
      },
    ],
  },
  {
    drugKeys: ['ipratropium', 'tiotropium', 'aclidinium', 'umeclidinium', 'glycopyrrolate'],
    rules: M3_QUATERNARY_RULES,
  },
  {
    drugKeys: [
      'fluticasone propionate', 'fluticasone furoate', 'budesonide', 'beclomethasone dipropionate',
      'mometasone furoate', 'ciclesonide', 'triamcinolone acetonide', 'cortisol', 'hydrocortisone',
      'cortisone', 'prednisone', 'prednisolone', 'dexamethasone', 'fludrocortisone',
    ],
    rules: [
      {
        keywords: ['17alpha', '17-ketone', '11beta-hydroxyl', '11-ketone', 'delta-4-3-ketone', 'c21-hydroxyl', 'furoate', 'propionate', 'acetonide'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Glucocorticoid Receptor (GR)',
          mechanismSummary:
            '11β-OH, Δ4-3-ketone, and lipophilic 17α/16α esters/acetals engage the GR ligand-binding pocket to transrepress NF-κB/AP-1 airway & systemic inflammation (11-ketones like cortisone/prednisone require hepatic 11β-HSD1 activation).',
        },
      },
    ],
  },
  {
    drugKeys: ['aldosterone', '11-deoxycorticosterone'],
    rules: [
      {
        keywords: ['18-aldehyde', 'delta-4-3-ketone', '21-hydroxyl'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Mineralocorticoid Receptor (MR)',
          mechanismSummary:
            '18-Aldehyde forms an internal hemiacetal with 11β-OH and drives ~3000x MR selectivity over cortisol-protected 11β-HSD2 renal tubules.',
        },
      },
    ],
  },
  {
    drugKeys: ['finerenone'],
    rules: [
      {
        keywords: ['1,4-dihydronaphthyridine', 'carboxamide'],
        interaction: {
          type: 'steric-mimic',
          partnerLabel: 'MR Helix-12 (nonsteroidal)',
          mechanismSummary:
            'Bulky nonsteroidal dihydronaphthyridine prevents MR Helix-12 agonistic folding with balanced heart/kidney distribution and lower hyperkalemia risk.',
        },
      },
    ],
  },
  {
    drugKeys: ['theophylline', 'roflumilast', 'ensifentrine', 'zileuton', 'montelukast', 'cromolyn'],
    rules: [
      {
        keywords: ['xanthine', 'benzofuran', 'dichloropyridyl', 'carboxamide'],
        interaction: {
          type: 'pi-stacking',
          partnerLabel: 'PDE4 / PDE3 / Adenosine R',
          mechanismSummary:
            'Planar xanthine or PDE4 inhibitor core competitively occupies the cAMP catalytic pocket to elevate intracellular cAMP and relax airway smooth muscle.',
        },
      },
      {
        keywords: ['hydroxyurea', 'tetrazole', 'cyclopropyl', 'quinolone', 'carboxylic acid'],
        interaction: {
          type: 'coordination',
          partnerLabel: '5-LOX Fe²⁺ / CysLT1 R',
          mechanismSummary:
            'Chelates the non-heme Fe²⁺ cofactor of 5-lipoxygenase (zileuton) or blocks the CysLT1 leukotriene receptor (montelukast).',
        },
      },
    ],
  },
  {
    drugKeys: ['goserelin', 'leuprolide', 'degarelix', 'elagolix', 'relugolix'],
    rules: [
      {
        keywords: ['d-leu6', 'd-ser', 'uracil', '2nal'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Pituitary GnRH Receptor',
          mechanismSummary:
            'D-amino acid substitutions resist pituitary endopeptidases (goserelin/leuprolide cause downregulation after initial flare), while nonpeptide uracils (elagolix/relugolix) directly antagonize GnRHR without flare.',
        },
      },
    ],
  },
  {
    drugKeys: ['oxytocin', 'arginine vasopressin', 'desmopressin', 'terlipressin', 'tolvaptan', 'conivaptan'],
    rules: [
      {
        keywords: ['8-d-arginine', 'arg8', 'ile3', 'benzazepinone', 'benzazepine', 'disulfide'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'V2 / V1a / OTR GPCR',
          mechanismSummary:
            'Pos8 basic residue (D-Arg8 in desmopressin gives V2 selectivity and aminopeptidase resistance) or nonpeptide benzazepine (tolvaptan/conivaptan) selectively modulates renal V2 AQP2 trafficking.',
        },
      },
    ],
  },
  {
    drugKeys: ['estradiol', 'estrone', 'ethinyl estradiol', 'clomiphene', 'fulvestrant', 'anastrozole', 'letrozole', 'exemestane'],
    rules: [
      {
        keywords: ['3-oh', 'phenolic', '17-ketone', '17beta-hydroxyl'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'ERα Glu353 / Arg394 / His524',
          mechanismSummary:
            'Phenolic A-ring 3-OH forms a high-affinity H-bond network with Glu353/Arg394, while 17β-OH engages His524 to stabilize the ERα agonist conformation.',
        },
      },
      {
        keywords: ['triazole', '6-methylidene'],
        interaction: {
          type: 'coordination',
          partnerLabel: 'Aromatase (CYP19) Heme Fe²⁺',
          mechanismSummary:
            'Triazole nitrogen coordinates the heme iron of CYP19 aromatase (anastrozole/letrozole), or 6-methylidene covalently inactivates aromatase (exemestane), blocking estrogen biosynthesis.',
        },
      },
    ],
  },
  {
    drugKeys: ['testosterone', 'finasteride', 'dutasteride', 'flutamide', 'bicalutamide', 'enzalutamide', 'progesterone', 'medroxyprogesterone', 'mifepristone'],
    rules: [
      {
        keywords: ['4-azasteroid', '3-ketone', 'cyano', 'trifluoromethyl', 'dimethylaminophenyl'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'AR / PR / 5α-Reductase',
          mechanismSummary:
            '4-Azasteroid lactam mimics the testosterone transition state in 5α-reductase (finasteride/dutasteride); nonsteroidal nitrophenyl/cyanophenyl rings competitively antagonize AR (bicalutamide/enzalutamide); 11β-dimethylaminophenyl antagonizes PR (mifepristone).',
        },
      },
    ],
  },
  {
    drugKeys: ['methimazole', 'propylthiouracil', 'carbimazole', 'reverse t3'],
    rules: [
      {
        keywords: ['thiourea', 'thione', 'thiouracil', '2-mercaptoimidazole', 'inner ring'],
        interaction: {
          type: 'covalent',
          partnerLabel: 'TPO Heme / 5\'-Deiodinase',
          mechanismSummary:
            'Thiourea/thione (S=C-N) blocks Thyroid Peroxidase (TPO)-catalyzed iodide organification and iodotyrosine coupling; PTU additionally inhibits peripheral 5\'-deiodinase (T4 → T3).',
        },
      },
    ],
  },
  {
    drugKeys: ['isosorbide'],
    rules: [
      {
        keywords: ['hydroxyl', 'tetrahydrofuran', 'diether'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Osmotic lumen water retention',
          mechanismSummary:
            'Non-metabolized bicyclic hexitol diether acts as an oral osmotic diuretic by retaining water in the renal tubular lumen.',
        },
      },
    ],
  },
  {
    drugKeys: ['atorvastatin', 'rosuvastatin', 'pravastatin', 'fluvastatin', 'pitavastatin'],
    rules: STATIN_ACTIVE_RULES,
  },
  {
    drugKeys: ['gemfibrozil', 'fenofibrate', 'fenofibric acid'],
    rules: FIBRATE_PPAR_RULES,
  },
  {
    drugKeys: ['ezetimibe'],
    rules: [
      {
        keywords: ['beta-lactam', '2-azetidinone'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'NPC1L1 sterol transporter',
          mechanismSummary:
            'Rigid 2-azetidinone (β-lactam) core and phenolic glucuronide bind NPC1L1 on the intestinal brush border to block dietary and biliary cholesterol absorption.',
        },
      },
    ],
  },
  {
    drugKeys: ['colesevelam', 'cholestyramine'],
    rules: [
      {
        keywords: ['quaternary ammonium', 'trimethylbenzylammonium', 'polyallylamine'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'Intestinal bile acids (-COO⁻)',
          ionizationState: 'Permanent +1 polycation',
          mechanismSummary:
            'Non-absorbable cationic resin exchanges Cl⁻ for negatively charged bile acids in the GI lumen, forcing hepatic CYP7A1 conversion of cholesterol into new bile acids.',
        },
      },
    ],
  },
  {
    drugKeys: ['lomitapide', 'niacin', 'bempedoic acid'],
    rules: [
      {
        keywords: ['dicarboxylic acid', '3-carboxylic acid', 'fluorene-9-carboxamide'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'ACL / HCAR2 / MTP',
          mechanismSummary:
            'Engages hepatocyte ATP-citrate lyase (bempedoic acid-CoA), adipocyte HCAR2/GPR109A (niacin), or microsomal triglyceride transfer protein (lomitapide).',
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
  {
    drugKeys: ['vericiguat'],
    rules: [
      {
        keywords: ['pyrazolopyridine', 'fluorobenzyl', 'pyrimidine', 'carbamate'],
        interaction: {
          type: 'pi-stacking',
          partnerLabel: 'sGC Heme-Pocket',
          mechanismSummary:
            'Directly binds the NO-independent allosteric pocket of soluble guanylate cyclase (sGC), stabilizing the reduced Fe²⁺ heme state and amplifying cGMP synthesis.',
        },
      },
    ],
  },
  {
    drugKeys: ['digoxin'],
    rules: [
      {
        keywords: ['lactone', 'unsaturated', 'butenolide'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'Na⁺/K⁺-ATPase α-subunit',
          mechanismSummary:
            'C17β unsaturated γ-lactone ring inserts into the extracellular K⁺-binding pocket of Na⁺/K⁺-ATPase, inhibiting Na⁺ extrusion and raising intracellular Ca²⁺ via NCX.',
        },
      },
    ],
  },
  {
    drugKeys: ['milrinone'],
    rules: [
      {
        keywords: ['pyridone', 'bipyridine', 'nitrile', 'cyano'],
        interaction: {
          type: 'hydrogen-bond',
          partnerLabel: 'PDE3 Catalytic Site',
          mechanismSummary:
            'Bipyridine-pyridone core mimics cAMP’s adenine/purine ring inside the PDE3 catalytic pocket, competitively blocking cAMP hydrolysis (↑ inotropy + ↑ vasodilation).',
        },
      },
    ],
  },
  {
    drugKeys: ['ivabradine'],
    rules: [
      {
        keywords: ['amine', 'tertiary', 'benzocyclobutane', 'benzoazepinone'],
        interaction: {
          type: 'ionic',
          partnerLabel: 'HCN4 If Pore (SA Node)',
          ionizationState: 'Protonated 3° amine',
          mechanismSummary:
            'Enters the open HCN4 funny-current channel from the intracellular side to selectively block Na⁺/K⁺ influx in SA-node pacemaker cells, slowing HR without reducing contractility.',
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

const COMPACT_TARGET_PATTERNS: Array<[RegExp, string]> = [
  [/glycoprotein\s*iib\/iiia|αiibβ3/i, 'GP IIb/IIIa'],
  [/\bp2y12\b/i, 'P2Y12'],
  [/cyclooxygenase-1|\bcox-1\b/i, 'COX-1'],
  [/\bthrombin\b|\bfactor\s*iia\b/i, 'Thrombin (IIa)'],
  [/\bfactor\s*xa\b/i, 'Factor Xa'],
  [/\bvkorc1\b|vitamin k epoxide/i, 'VKORC1'],
  [/\bplasminogen\b/i, 'Plasminogen'],
  [/na\+\/k\+-atpase/i, 'Na+/K+-ATPase'],
  [/\bnav1\.5\b/i, 'Nav1.5'],
  [/\bcav1\.2\b|l-type.*calcium/i, 'Cav1.2'],
  [/\bkv11\.1\b|\bherg\b/i, 'Kv11.1/hERG'],
  [/\bk_atp\b|atp-sensitive.*potassium/i, 'K_ATP'],
  [/\bnkcc2\b/i, 'NKCC2'],
  [/\bncc\b|na\+\/cl-\s*symporter/i, 'NCC'],
  [/\benac\b/i, 'ENaC'],
  [/carbonic anhydrase|\bca-ii\b/i, 'CA-II/IV'],
  [/\bace\b|angiotensin-converting enzyme/i, 'ACE'],
  [/\bat1\b|angiotensin ii type 1/i, 'AT1R'],
  [/\bneprilysin\b/i, 'Neprilysin'],
  [/\brenin\b/i, 'Renin'],
  [/\bhmg-coa\b/i, 'HMG-CoA Reductase'],
  [/\bppar-?alpha\b|\bpparα\b/i, 'PPARα'],
  [/\bnpc1l1\b/i, 'NPC1L1'],
  [/\bmtp\b|microsomal triglyceride/i, 'MTP'],
  [/\bhca2\b|\bgpr109a\b/i, 'HCA2'],
  [/atp citrate lyase|\bacl\b/i, 'ACL'],
  [/soluble guanyly?l? cyclase|\bsgc\b/i, 'sGC'],
  [/\bpde3\b|phosphodiesterase-3/i, 'PDE3'],
  [/\bpde4\b|phosphodiesterase-4/i, 'PDE4'],
  [/5-lipoxygenase|\b5-lox\b/i, '5-LOX'],
  [/\bcyslt1\b/i, 'CysLT1'],
  [/\bmuscarinic\b.*\bm3\b|\bm3\s+(?:muscarinic|receptor)/i, 'M3-R'],
  [/\bmuscarinic\b/i, 'mAChR'],
  [/glucocorticoid receptor|\bgr\b/i, 'GR'],
  [/mineralocorticoid receptor|\bmr\b/i, 'MR'],
  [/estrogen receptor|\berα/i, 'ERα/β'],
  [/progesterone receptor|\bpr-a\b/i, 'PR'],
  [/androgen receptor|\bar\b/i, 'AR'],
  [/\baromatase\b|\bcyp19a1\b/i, 'Aromatase'],
  [/5α-reductase/i, '5α-Reductase'],
  [/\bcyp17a1\b/i, 'CYP17A1'],
  [/thyroid peroxidase|\btpo\b/i, 'TPO'],
  [/thyroid hormone receptor|\btrα\b/i, 'TRα/β'],
  [/vasopressin v2|\bv2 receptor\b/i, 'V2-R'],
  [/vasopressin v1a|\bv1a receptor\b/i, 'V1a-R'],
  [/\boxtr\b|oxytocin receptor/i, 'OXTR'],
  [/\bgnrh\b/i, 'GnRH-R'],
  [/\bnk3\b|neurokinin 3/i, 'NK3-R'],
  [/alpha-2a?\s*adrenerg|\balpha-2\b/i, 'α2-AR'],
  [/alpha-1a?\s*adrenerg|\balpha-1\b/i, 'α1-AR'],
  [/beta-1.*beta-2|beta-1,\s*beta-2/i, 'β1/β2-AR'],
  [/beta-1\s*adrenerg|\bbeta-1\b/i, 'β1-AR'],
  [/beta-2\s*adrenerg|\bbeta-2\b/i, 'β2-AR'],
];

const MAX_PARTNER_LABEL_LENGTH = 26;

function clampPartnerLabel(label: string): string {
  const trimmed = label.trim().replace(/\s+/g, ' ');
  if (trimmed.length <= MAX_PARTNER_LABEL_LENGTH) return trimmed;
  const sliced = trimmed.slice(0, MAX_PARTNER_LABEL_LENGTH);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace >= 10 ? sliced.slice(0, lastSpace) : sliced).trim();
}

function extractCompactTarget(structure: ChemicalStructure): {
  shortTarget: string;
  fullTarget: string;
} {
  const candidates = [
    structure.target,
    structure.target_receptor,
    structure.pharmacologicalClass,
  ]
    .map((v) => v?.trim())
    .filter((v): v is string => Boolean(v && !/^none\b/i.test(v)));

  const fullTarget = candidates[0] || 'Target receptor';
  const combined = candidates.join(' | ');

  for (const [pattern, shortName] of COMPACT_TARGET_PATTERNS) {
    if (pattern.test(combined)) {
      return { shortTarget: shortName, fullTarget };
    }
  }

  const cleaned = fullTarget
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\bReceptors?\b/gi, 'R')
    .replace(/\bAdrenergic\b/gi, 'AR')
    .replace(/\bChannel\b/gi, 'Ch')
    .replace(/\bTransporter\b/gi, 'Transp')
    .replace(/\bSymporter\b/gi, 'Symp')
    .replace(/\b(?:Voltage-gated|Intracellular|Nuclear|Central)\s+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const shortTarget =
    cleaned.length <= 15
      ? cleaned
      : cleaned.slice(0, 15).replace(/\s+\S*$/, '').trim() || cleaned.slice(0, 15);

  return { shortTarget: shortTarget || 'Target', fullTarget };
}

function buildTargetPartnerLabel(shortTarget: string, suffix: string): string {
  const full = `${shortTarget} ${suffix}`;
  if (full.length <= MAX_PARTNER_LABEL_LENGTH) return full;
  const maxTargetLen = MAX_PARTNER_LABEL_LENGTH - suffix.length - 1;
  if (maxTargetLen >= 4) {
    return `${shortTarget.slice(0, maxTargetLen).trim()} ${suffix}`;
  }
  return clampPartnerLabel(full);
}

const FALLBACK_BOUNDARY_EXCLUDED = new Set(['ester', 'core', 'scaffold', 'ring', 'tail', 'furan']);

function labelMatchesAnyKeyword(normalizedLabel: string, keywords: string[]): boolean {
  for (const kw of keywords) {
    if (FALLBACK_BOUNDARY_EXCLUDED.has(kw)) {
      const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(kw)}s?(?:$|[^a-z0-9])`);
      if (pattern.test(normalizedLabel)) return true;
    } else if (matchesKeywordAsSubstring(normalizedLabel, kw)) {
      return true;
    }
  }
  return false;
}

const PRODRUG_ESTER_KEYWORDS = ['ester', 'prodrug', 'acetoxy', 'cilexetil', 'medoxomil'];
const HALIDE_BLOCK_KEYWORDS = ['fluoro', 'chloro', 'trifluoromethyl'];
const HYDROPHOBIC_ANCHOR_KEYWORDS = [
  'lipophilic',
  'tail',
  'propyl',
  'butyl',
  'isobutyl',
  'phenyl',
  'benzyl',
  'cyclopentyl',
  'fluorene',
  'decalin',
  'indan',
  'naphth',
  ...HALIDE_BLOCK_KEYWORDS,
];
const HETEROAROMATIC_CORE_KEYWORDS = [
  'core',
  'scaffold',
  'ring',
  'pyridine',
  'pyrimidine',
  'indole',
  'quinoline',
  'benzimidazole',
  'thiophene',
  'furan',
  'xanthine',
  'chroman',
  'carbazole',
];
const HBOND_MOIETY_KEYWORDS = [
  'hydroxyl',
  'phenol',
  'amide',
  'urea',
  'carbamate',
  'carbonyl',
  'ketone',
  'alcohol',
];

function findClassOrTargetFallbackInteraction(
  structure: ChemicalStructure,
  normalizedLabel: string
): MoietyTargetInteraction | undefined {
  const { shortTarget, fullTarget } = extractCompactTarget(structure);
  const classNote = structure.pharmacologicalClass?.trim()
    ? ` (${structure.pharmacologicalClass.trim()})`
    : '';

  // (1) Prodrug esters -> CES1 / esterase bioactivation (exclude inorganic/phospho/sulfo esters)
  if (
    labelMatchesAnyKeyword(normalizedLabel, PRODRUG_ESTER_KEYWORDS) &&
    !/\b(?:pyrophosphate|phosphate|phosphonate|sulfate)\s+ester\b/.test(normalizedLabel)
  ) {
    const partnerLabel =
      shortTarget && shortTarget !== 'Target' && `CES1 → ${shortTarget}`.length <= MAX_PARTNER_LABEL_LENGTH
        ? `CES1 → ${shortTarget}`
        : 'CES1 / Esterase';

    return {
      type: 'covalent',
      partnerLabel: clampPartnerLabel(partnerLabel),
      ionizationState: 'Neutral ester → active acid/OH',
      mechanismSummary: `Lipophilic ester masks polar functionality for oral/membrane permeation, then hepatic/plasma CES1 esterases cleave it to unmask the active pharmacophore for ${fullTarget}${classNote}.`,
      examTrap:
        'Ester prodrug activation (or inactivation, as with clopidogrel) depends on CES1/esterase activity; hepatic impairment or esterase competition alters active drug exposure.',
    };
  }

  // (2) Hydrophobic / lipophilic pocket anchors & halide metabolic blocks
  if (labelMatchesAnyKeyword(normalizedLabel, HYDROPHOBIC_ANCHOR_KEYWORDS)) {
    const isHalide = labelMatchesAnyKeyword(normalizedLabel, HALIDE_BLOCK_KEYWORDS);
    return {
      type: 'hydrophobic',
      partnerLabel: buildTargetPartnerLabel(
        shortTarget,
        isHalide ? 'halide pocket' : 'lipo pocket'
      ),
      mechanismSummary: isHalide
        ? `Halogen/trifluoromethyl substituent occupies a hydrophobic halide subpocket in ${fullTarget}${classNote} and blocks CYP-mediated aromatic hydroxylation to extend half-life.`
        : `Nonpolar aliphatic or aryl anchor engages a hydrophobic subpocket of ${fullTarget}${classNote} via van der Waals contacts, boosting affinity and membrane residency.`,
    };
  }

  // (3) Heteroaromatic / planar cores -> π-stacking / pocket orientation
  if (labelMatchesAnyKeyword(normalizedLabel, HETEROAROMATIC_CORE_KEYWORDS)) {
    return {
      type: 'pi-stacking',
      partnerLabel: buildTargetPartnerLabel(shortTarget, 'π-stack'),
      mechanismSummary: `Planar heteroaromatic/ring core orients key pharmacophores in 3D space and forms π–π stacking and dipole contacts with aromatic residues in ${fullTarget}${classNote}.`,
    };
  }

  // (4) H-bond donors / acceptors -> H-bond anchor
  if (labelMatchesAnyKeyword(normalizedLabel, HBOND_MOIETY_KEYWORDS)) {
    return {
      type: 'hydrogen-bond',
      partnerLabel: buildTargetPartnerLabel(shortTarget, 'H-bond'),
      mechanismSummary: `Polar H-bond donor/acceptor group forms directional hydrogen bonds with backbone or polar side-chain residues in ${fullTarget}${classNote} to anchor potency and selectivity.`,
    };
  }

  return undefined;
}

/**
 * Synchronously looks up curated molecular target-binding metadata for a drug moiety
 * without invoking RDKit WASM. Uses longest/most-specific keyword matching, with a
 * class/target-level fallback when no drug-specific rule matches.
 */
export function findTargetInteraction(
  structure: ChemicalStructure,
  moietyLabel: string
): MoietyTargetInteraction | undefined {
  if (!structure || !moietyLabel) return undefined;

  const normalizedLabel = moietyLabel.trim().toLowerCase();
  if (!normalizedLabel) return undefined;

  const compiled = resolveDrugRules(structure);
  if (compiled) {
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
  }

  return findClassOrTargetFallbackInteraction(structure, normalizedLabel);
}
