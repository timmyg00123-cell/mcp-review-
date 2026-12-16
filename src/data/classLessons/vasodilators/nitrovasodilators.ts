import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const NITROGLYCERIN = 'C(C(CO[N+](=O)[O-])O[N+](=O)[O-])O[N+](=O)[O-]';
const ISOSORBIDE_DINITRATE = 'C1C(C2C(O1)C(CO2)O[N+](=O)[O-])O[N+](=O)[O-]';
const NITROPRUSSIDE =
  '[C-]#N.[C-]#N.[C-]#N.[C-]#N.[C-]#N.[N-]=O.O.O.[Na+].[Na+].[Fe+4]';
const ISOSORBIDE = 'C1C(C2C(O1)C(CO2)O)O';

export const NITROVASODILATORS_LESSON: ClassLesson = {
  classId: 'nitrovasodilators',
  title: 'Nitrovasodilators (NO Donors)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Soluble guanylate cyclase, reached indirectly. These drugs are not ligands — they are nitric oxide delivery vehicles. Released NO binds the ferrous heme of sGC, which raises cyclic GMP, activates protein kinase G and relaxes smooth muscle. The enzyme is the same one riociguat and vericiguat act on by a different route.',
    intendedEffect:
      'Dilate veins preferentially at low dose, so preload falls and the failing or ischaemic ventricle is unloaded. At higher doses arterioles dilate too, and with them afterload. Epicardial coronary dilatation and redistribution of flow toward the subendocardium add to the anti-anginal effect.',
    problemSolved:
      'Angina — both relief and prophylaxis — acute coronary syndrome, acute pulmonary oedema, and, for nitroprusside, hypertensive emergency and controlled hypotension. Two limits dominate practice: tolerance develops within 24 hours of continuous exposure, and combination with a PDE5 inhibitor causes catastrophic hypotension.',
  },
  prototype: {
    drugKey: 'nitroglycerin',
    name: 'Nitroglycerin (glyceryl trinitrate)',
    smiles: NITROGLYCERIN,
    cid: 4510,
    pharmacophoreSummary:
      'Glycerol with all three hydroxyls esterified to nitric acid. Twelve of its fifteen heavy atoms belong to the three nitrate esters, and those groups are the entire drug — the glycerol is a carrier for them. Note what it is not: there is no C–N bond anywhere, so this is a nitrate ester, not a nitro compound.',
  },
  pieces: [
    {
      id: 'nitrate-esters',
      label: 'The three nitrate esters (the NO cargo)',
      roleType: 'PD',
      smarts: '[OX2][N+](=O)[O-]',
      question:
        'This drug works by falling apart in a controlled way. Click the groups that carry what it delivers — there are three of them.',
      hint: 'Each is an –O–NO₂: an oxygen joining the carbon skeleton to a nitrogen bearing two more oxygens.',
      wrongClickNote: 'Those are the three nitrate ester groups.',
      explanation:
        'Each is an ester of nitric acid, with the nitrogen bound to oxygen rather than to carbon. Mitochondrial aldehyde dehydrogenase 2 reduces them in vascular smooth muscle, liberating nitric oxide — or a closely related nitrosating species — which then activates soluble guanylate cyclase.',
      whyItMustBeThere:
        'They are the drug; the glycerol is packaging. Note the distinction a student should take away: an O–NO₂ nitrate ester releases NO, while a C–NO₂ nitro group, as on nifedipine, does not and is pharmacologically inert in that respect. Same three atoms, different attachment, entirely different chemistry.',
      bindingTheory: {
        interactionType: 'coordination',
        partner:
          'Indirect. Released NO coordinates the ferrous heme iron of soluble guanylate cyclase; the nitrate ester itself is not taught as binding a receptor.',
        theory:
          'A prodrug that releases a gaseous signalling molecule has no binding site of its own, so its pharmacology is set by where and how fast it is bioactivated rather than by affinity. That is why the mechanism of tolerance is metabolic and not receptor-level, and why these drugs cannot be made more selective by medicinal chemistry in the usual way.',
        breaksIf:
          'Aldehyde dehydrogenase 2 is inhibited or saturated — which is the leading explanation for nitrate tolerance, and the reason a daily nitrate-free interval is built into prescribing.',
      },
    },
    {
      id: 'glycerol-backbone',
      label: 'The glycerol backbone (the carrier)',
      roleType: 'CORE',
      smarts: '[CX4H2]',
      question:
        'Click the two CH₂ groups of the three-carbon backbone, and ask what the carrier contributes.',
      hint: 'The two carbons carrying two hydrogens each, at either end of the chain.',
      wrongClickNote: 'Those are the terminal CH₂ groups of the glycerol backbone.',
      explanation:
        'Three carbons holding three nitrate esters, and little else. It is small and lipophilic enough to cross mucous membranes and skin readily, which is why nitroglycerin can be given sublingually, transdermally and as an ointment.',
      whyItMustBeThere:
        'The carrier decides the route and the duration, not the effect. Nitroglycerin is almost entirely destroyed on first pass, so swallowing a tablet is useless and sublingual delivery is mandatory; isosorbide dinitrate, on a bicyclic sugar carrier, survives the liver and works orally. Identical pharmacophore, completely different dosage forms, decided by what the nitrate esters are bolted to.',
    },
  ],
  relatives: [
    {
      drugKey: 'isosorbidedinitrate',
      name: 'Isosorbide dinitrate (the oral one)',
      smiles: ISOSORBIDE_DINITRATE,
      changedSmarts: '[OX2][N+](=O)[O-]',
      whatChanged:
        'The same nitrate esters — two instead of three — on a rigid bicyclic sugar carrier rather than open-chain glycerol.',
      whatItBuys:
        'Oral activity. The bicyclic carrier survives first-pass metabolism well enough for tablets to work, giving prophylaxis rather than rescue. Its 5-mononitrate metabolite is itself an active drug with essentially complete bioavailability, which is why isosorbide mononitrate is now the usual oral nitrate. Same cargo, a carrier chosen for the liver.',
    },
    {
      drugKey: 'nitroprusside',
      name: 'Sodium nitroprusside (NO plus five cyanides)',
      smiles: NITROPRUSSIDE,
      changedSmarts: '[C-]#N',
      whatChanged:
        'Not an organic molecule at all: an iron coordination complex carrying one nitrosyl ligand and five cyanide ligands, with sodium counterions.',
      whatItBuys:
        'Immediate, titratable, arterial and venous dilatation for hypertensive emergency — it releases NO spontaneously, without needing enzymatic bioactivation, so there is no tolerance and no dependence on aldehyde dehydrogenase. The cargo you just clicked is the price: those five cyanides are released too, and accumulate as thiocyanate. Prolonged or high-dose infusion causes cyanide toxicity, which is why it is dose-limited, light-protected and increasingly replaced by clevidipine.',
    },
    {
      drugKey: 'isosorbide',
      name: 'Isosorbide (the carrier without the cargo)',
      smiles: ISOSORBIDE,
      changedSmarts: '[OX2H]',
      whatChanged:
        'Isosorbide dinitrate with the nitrate esters replaced by free hydroxyls — the carrier alone.',
      whatItBuys:
        'A clean negative control, and a warning about names. Isosorbide itself is an osmotic diuretic used in acute glaucoma, with no vasodilator action whatever; nitrate it and you get an antianginal. Three drugs share this bicyclic core — isosorbide, isosorbide dinitrate and isosorbide mononitrate — and confusing them is a genuine prescribing hazard, not merely an exam trap.',
    },
  ],
  transferCheck: {
    drugKey: 'nitroprusside',
    name: 'Sodium nitroprusside',
    smiles: NITROPRUSSIDE,
    prompt:
      'Nitroprusside delivers the same signalling molecule as nitroglycerin but carries something dangerous alongside it. Click the ligands responsible for its toxicity.',
    answerSmarts: '[C-]#N',
    explanation:
      'The five cyanide ligands. Nitroprusside is an iron complex bearing one nitrosyl and five cyanides, and it releases NO spontaneously — no enzymatic bioactivation, hence no tolerance and instant onset. But the complex breaks down fully, so all five cyanides are liberated, detoxified to thiocyanate by the liver and cleared renally. That is why infusions are dose- and duration-limited, why hepatic or renal impairment raises the risk, and why thiocyanate concentrations are checked. One drug, two cargoes: the therapeutic one and the toxic one, released together and inseparably.',
    hint: 'The groups with a carbon triple-bonded to a nitrogen. There are five. Ignore the single N=O.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: human aldehyde dehydrogenase-2, an enzyme that helps release NO from nitroglycerin, has been solved with nitroglycerin (PDB 4FR8), so nitroglycerin does have a PDB component; no structure with nitroprusside was found. The lesson rests on no co-structure and claims no binding site for the drug itself.',
    'The sGC target statement is carried over from the sGC stimulator lesson in this module rather than measured here; the ferrous-heme requirement is standard and is what distinguishes NO donors from the heme-independent activators.',
    'Checked 2026-12-16: PARTIAL. Chen et al., PNAS 2005 (PMID 16103363) report an essential role for mitochondrial aldehyde dehydrogenase in nitroglycerin bioactivation; a 2006 review (PMID 17055381) describes ALDH2 reducing nitroglycerin to nitrite and 1,2-glyceryl dinitrate. Tolerance by ALDH2 inactivation was not read in the abstracts retrieved, so that part is unchecked. Earlier note retained: Mitochondrial ALDH2 as the principal bioactivating enzyme for nitroglycerin, and its saturation or inhibition as the leading explanation for tolerance, is the standard current account but remains debated; no primary source was checked. Whether the species released is free NO or a related nitrosating intermediate is stated as unresolved.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, against FDA labels (openFDA). VERIFIED: isosorbide mononitrate label says it is rapidly and completely absorbed with absolute bioavailability of nearly 100%; nitroglycerin sublingual label gives a clearance of 13.6 L/min that greatly exceeds hepatic blood flow and notes oral ergotamine markedly decreases first-pass metabolism of nitroglycerin. CORRECTED: the isosorbide mononitrate label says the asymmetric dosing gives a daily nitrate-free interval but that the drug-free interval sufficient to avoid tolerance \'has not been completely defined\', so the lesson no longer states an 8 to 12 hour figure. \'Almost entirely destroyed on first pass\' is supported only indirectly (clearance above liver blood flow).',
    'The venous-before-arterial dose selectivity, and coronary flow redistribution toward the subendocardium, are standard teaching stated without cited sources.',
    'Checked 2026-12-16: PARTIAL. The sodium nitroprusside FDA label (openFDA, 2021) boxed warning says that except when used briefly or at low (under 2 mcg/kg/min) rates, nitroprusside gives rise to important quantities of cyanide that can reach toxic, potentially lethal levels, and that sodium thiosulfate increases cyanide processing. Conversion to thiocyanate and renal clearance were not found in the label text retrieved. Earlier note retained: Cyanide release from nitroprusside, hepatic conversion to thiocyanate and renal clearance are standard; no dose thresholds are quoted because none were verified.',
    'PubChem represents nitroprusside as DISCONNECTED fragments — five cyanides, one nitrosyl, an iron, two sodiums and two waters — so the depiction is a scatter of ions rather than a bonded complex. That is PubChem’s connectivity record faithfully, and the lesson uses it deliberately because the pharmacology genuinely is "one NO and five cyanides", but a student should understand the real species is a single octahedral iron complex.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: The structures are drawn flat; isosorbide and its nitrates have defined stereochemistry the SMILES does not carry.',
  ],
  alsoSee: ['sgc_stimulators', 'osmotic_diuretics'],
};
