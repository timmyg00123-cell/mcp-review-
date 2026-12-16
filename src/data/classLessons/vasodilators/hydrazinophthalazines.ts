import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const HYDRALAZINE = 'C1=CC=C2C(=C1)C=NN=C2NN';
const ISOSORBIDE_DINITRATE = 'C1C(C2C(O1)C(CO2)O[N+](=O)[O-])O[N+](=O)[O-]';
const MINOXIDIL = 'C1CCN(CC1)C2=NC(=N)N(C(=C2)N)O';
const PROCAINAMIDE = 'CCN(CC)CCNC(=O)C1=CC=C(C=C1)N';

export const HYDRAZINOPHTHALAZINES_LESSON: ClassLesson = {
  classId: 'hydrazinophthalazines',
  title: 'Hydrazinophthalazine Vasodilators',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Unknown, and this lesson says so rather than inventing one. Hydralazine has been in clinical use since the 1950s and its molecular target has never been established. Candidate mechanisms include interference with inositol trisphosphate-mediated calcium release from the sarcoplasmic reticulum and the opening of potassium channels, neither of them settled.',
    intendedEffect:
      'Relax arteriolar smooth muscle while leaving venous capacitance vessels essentially untouched. Peripheral resistance and afterload fall; preload does not. That selectivity for the arterial side is unusual and is what makes the drug useful in heart failure and dangerous in isolation.',
    problemSolved:
      'Severe hypertension, hypertension in pregnancy where it has the longest track record, and — combined with isosorbide dinitrate — heart failure in patients who cannot take an ACE inhibitor, where that combination reduced mortality in the African-American population studied in A-HeFT. Alone it provokes reflex tachycardia and fluid retention so reliably that it is essentially always given with a beta-blocker and a diuretic.',
  },
  prototype: {
    drugKey: 'hydralazine',
    name: 'Hydralazine',
    smiles: HYDRALAZINE,
    cid: 3637,
    pharmacophoreSummary:
      'A phthalazine — two fused six-membered rings with two adjacent nitrogens — bearing a hydrazine group. Twelve heavy atoms, of which the two linked nitrogens of the hydrazine account for most of the pharmacology and all of the toxicology.',
  },
  pieces: [
    {
      id: 'hydrazine-group',
      label: 'The hydrazine group (and the lupus)',
      roleType: 'PD',
      smarts: '[NX3;H2][NX3;H1]',
      question:
        'Click the two nitrogens bonded directly to each other — the group the drug is named for.',
      hint: 'An –NH–NH₂ hanging off the ring system, two nitrogens joined to each other.',
      wrongClickNote: 'That is the hydrazine group.',
      explanation:
        'A nitrogen–nitrogen single bond is unusual in drugs and chemically reactive: hydrazines are nucleophilic, readily oxidised, and capable of forming covalent adducts and reactive intermediates. It is essential for activity — the phthalazine alone does nothing.',
      whyItMustBeThere:
        'It is required and it is the liability, with no way to separate the two. Hydralazine is N-acetylated at this group, so the rate depends on acetylator genotype; slow acetylators have higher exposure and a higher risk of drug-induced lupus, which is related to dose and duration of therapy. It is the same acetylation pharmacogenetics as procainamide, acting on a different functional group.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'Not established. No target protein has been confirmed for hydralazine, and no co-structure exists; nothing is asserted here.',
        theory:
          'Not every useful drug has a known receptor, and pretending otherwise teaches a false picture of how pharmacology actually works. What can be said is that the hydrazine is necessary, that it is chemically reactive, and that its reactivity accounts for the immunological toxicity whatever the therapeutic mechanism turns out to be.',
        breaksIf:
          'The hydrazine is acetylated — which is exactly what the body does to it, giving inactive acetylhydralazine and making the whole pharmacokinetic profile genotype-dependent.',
      },
    },
    {
      id: 'phthalazine-nitrogens',
      label: 'The phthalazine ring nitrogens',
      roleType: 'PD',
      smarts: '[nX2]',
      question:
        'Click the two nitrogens built into the ring system — adjacent to each other, unlike most fused heterocycles.',
      hint: 'Inside the fused bicycle, next to one another.',
      wrongClickNote: 'Those are the phthalazine ring nitrogens.',
      explanation:
        'Two adjacent ring nitrogens make the system electron-poor and weakly basic, which keeps hydralazine largely neutral at physiological pH and tunes the reactivity of the attached hydrazine.',
      whyItMustBeThere:
        'The ring carries the hydrazine and sets its electronics, and that is nearly all it does. There is no useful SAR series to learn here, because the class contains essentially one drug — which is itself informative: without a known target, nobody could run a structure-based optimisation, so the molecule has stood unchanged for seventy years.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Not established — see the hydrazine piece.',
        theory:
          'An electron-poor fused heterocycle is a common way to modulate the reactivity of a substituent without adding bulk. Here it is doing that job for the hydrazine, which is the only part of the molecule known to be necessary.',
        breaksIf: 'Unknown, since the binding interaction itself is unknown. The honest answer is that nobody can say.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'isosorbidedinitrate',
      name: 'Isosorbide dinitrate (the partner drug)',
      smiles: ISOSORBIDE_DINITRATE,
      changedSmarts: '[OX2][N+](=O)[O-]',
      whatChanged:
        'A completely unrelated molecule — a bicyclic sugar derivative carrying two nitrate esters — with a known mechanism, unlike hydralazine.',
      whatItBuys:
        'The other half of a deliberate pairing. Hydralazine dilates arterioles and not veins; organic nitrates dilate veins and not arterioles. Giving both covers preload and afterload together, which is why the fixed-dose combination exists at all. It is one of the few combinations in cardiology designed around complementary vascular selectivity rather than convenience.',
    },
    {
      drugKey: 'minoxidil',
      name: 'Minoxidil (the other direct arteriolar dilator)',
      smiles: MINOXIDIL,
      changedSmarts: '[OX2H]',
      whatChanged:
        'A pyrimidine N-oxide with a piperidine — again structurally unrelated, but with a known target in the K-ATP channel.',
      whatItBuys:
        'The comparison that shows how little the chemistry predicts. Minoxidil and hydralazine both dilate arterioles selectively, both cause marked reflex tachycardia and sodium retention, and both must be given with a beta-blocker and a loop diuretic — and they share no structural feature whatever. One has a known mechanism and one does not; clinically they behave almost identically.',
    },
    {
      drugKey: 'procainamide',
      name: 'Procainamide (the same toxicity, a different group)',
      smiles: PROCAINAMIDE,
      changedSmarts: '[NX3;H2]c',
      whatChanged:
        'An antiarrhythmic, not a vasodilator — but it carries an aromatic amine that is N-acetylated by the same enzyme that acetylates hydralazine’s hydrazine.',
      whatItBuys:
        'Generalisation of a pharmacogenetic lesson. Hydralazine and procainamide are the two classic causes of drug-induced lupus, and the reason is shared: both present a nitrogen to N-acetyltransferase 2, and slow acetylators accumulate the parent drug. Learn the enzyme rather than the drug, and the pattern predicts the risk in both.',
    },
  ],
  transferCheck: {
    drugKey: 'procainamide',
    name: 'Procainamide',
    smiles: PROCAINAMIDE,
    prompt:
      'Procainamide and hydralazine both cause drug-induced lupus in slow acetylators. Click the group on procainamide that N-acetyltransferase attacks.',
    answerSmarts: '[NX3;H2]c',
    explanation:
      'The aromatic amine on the benzene ring. Hydralazine presents a hydrazine and procainamide an arylamine, and both are substrates for N-acetyltransferase 2 — so in slow acetylators the parent drug accumulates and the lupus risk rises sharply. The two molecules share no scaffold and treat different diseases, yet they share a toxicity because they share an enzyme. That is the general habit worth forming: look at what metabolises a drug, not only at what it binds, because adverse effects frequently track the enzyme rather than the target.',
    hint: 'A nitrogen carrying two hydrogens, attached directly to the aromatic ring. Not the amide nitrogen and not the basic tertiary amine.',
  },
  flaggedClaims: [
    'NO target and NO residue is asserted, because hydralazine’s molecular target is genuinely unknown after seventy years of use. The candidate mechanisms mentioned (interference with IP3-mediated calcium release, potassium channel opening) are offered as unresolved candidates, not as the mechanism, and no co-structure exists for any of them.',
    'That the hydrazine group is essential for activity, and the phthalazine alone inactive, is standard SAR teaching repeated here without a cited source.',
    'Checked 2026-12-15: NAT2 slow-acetylator status predicts higher hydralazine levels and five studies link it to hydralazine-induced lupus (Am J Nephrol 2020, PMID 32927458); risk factors also include high daily dose, therapy beyond three months, HLA-DRw4 and female sex (South Med J 2006, PMID 16466117). The lesson no longer says "far higher" risk or "a substantial minority", and quotes no incidence.',
    'The arteriolar-versus-venous selectivity of hydralazine, and the complementary venous selectivity of the nitrates, is standard pharmacology stated without a cited source; it is the stated rationale for the fixed-dose combination.',
    'Checked 2026-12-16: VERIFIED from the primary abstract, Taylor et al., N Engl J Med 2004 (PMID 15533851): fixed-dose isosorbide dinitrate plus hydralazine added to standard therapy in black patients with advanced heart failure; the trial stopped early because of lower mortality (6.2% vs 10.2%, P=0.02; HR for death 0.57, 43% reduction), with fewer first heart-failure hospitalisations (16.4% vs 22.4%). The abstract says \'blacks\'; the lesson\'s term African-American matches the study population as reported.',
    'Checked 2026-12-16: PARTIAL. The hydralazine FDA label (openFDA, 2025) says hydralazine is subject to polymorphic acetylation, with slow acetylators having higher plasma levels, and warns of a lupus-like syndrome; NAT2 and procainamide are not named in the text retrieved. Earlier note retained: The parallel with procainamide rests on both being NAT2 substrates; the chemistry differs (hydrazine versus arylamine) and the shared enzyme assignment was not verified against primary literature.',
    'Checked 2026-12-16: VERIFIED against PubChem: isosorbide dinitrate CID 6883 has 4 defined stereocentres; hydralazine CID 3637 has 0. Earlier note retained: All four structures are drawn flat. Isosorbide dinitrate has defined stereochemistry the SMILES does not carry; hydralazine has none.',
  ],
  alsoSee: ['nitrovasodilators', 'katp_openers'],
};
