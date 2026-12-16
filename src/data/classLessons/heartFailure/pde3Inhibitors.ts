import type { ClassLesson } from '../../../types/classLesson';

const MILRINONE = 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2';
const INAMRINONE = 'C1=CN=CC=C1C2=CNC(=O)C(=C2)N';
const ENOXIMONE = 'CC1=C(NC(=O)N1)C(=O)C2=CC=C(C=C2)SC';
const CILOSTAZOL = 'C1CCC(CC1)N2C(=NN=N2)CCCCOC3=CC4=C(C=C3)NC(=O)CC4';

export const PDE3_INHIBITORS_LESSON: ClassLesson = {
  classId: 'pde3_inhibitors',
  title: 'PDE3 Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'Phosphodiesterase-3 — the cAMP-hydrolysing isoenzyme of cardiac myocytes and vascular smooth muscle.',
    intendedEffect:
      'Block cAMP breakdown instead of stimulating its synthesis: cAMP rises → PKA phosphorylates L-type Ca²⁺ channels and phospholamban in the heart (positive inotropy) and lowers Ca²⁺ sensitivity in vessels (vasodilation). Hence "inodilator": more force, less afterload and preload.',
    problemSolved:
      'Acute decompensated HF — and specifically the patient already on a β-blocker, because PDE3 inhibition works downstream of the β₁ receptor and is therefore not blocked by it. The same rise in cAMP brings arrhythmia and hypotension, so use is short-term and monitored.',
  },
  prototype: {
    drugKey: 'milrinone',
    name: 'Milrinone',
    smiles: MILRINONE,
    cid: 4197,
    pharmacophoreSummary:
      'A flat bipyridine that counterfeits cAMP: a 2-pyridone presenting the amide donor/acceptor pair of the purine edge, a strongly electron-withdrawing C5 nitrile, and a second pyridine ring whose weakly basic nitrogen is the formulation handle.',
  },
  pieces: [
    {
      id: 'pyridone',
      label: '2-Pyridone (the cAMP amide mimic)',
      roleType: 'PD',
      smarts: 'O=c1[nX3]ccc(c1)',
      question:
        'Milrinone has to out-compete cAMP in the PDE3 catalytic site, and every PDE grips its substrate through one invariant glutamine. Click the ring that supplies the matching donor/acceptor pair.',
      hint: 'A six-membered aromatic ring carrying both an N–H and a C=O.',
      wrongClickNote:
        'That is the 2-pyridone, the lactam that pairs with the invariant glutamine of the PDE3 pocket.',
      explanation:
        'The lactam offers an N–H to donate and a C=O to accept in the same geometry as the adenine edge of cAMP, so it is read as substrate by the invariant glutamine of the PDE catalytic pocket. This is competitive, reversible inhibition.',
      whyItMustBeThere:
        'Lose the N–H or the C=O and the molecule no longer reads as a purine edge. The 2-pyridone (or a close lactam/imidazolone analogue) is present in every member of the class — amrinone/inamrinone, enoximone, cilostazol.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The invariant glutamine of the PDE catalytic pocket, clamped by a conserved hydrophobic phenylalanine.',
        theory:
          'A bidentate H-bond pair — donate and accept at once — which is why it mimics a nucleotide base so economically. Potency comes from the glutamine pairing plus the Phe clamp sandwiching the flat ring; selectivity between PDE families comes mostly from the orientation that glutamine is locked into in each isoform.',
        breaksIf: 'The lactam is N-alkylated (donor lost), the carbonyl is reduced, or the ring is made non-planar.',
      },
    },
    {
      id: 'nitrile',
      label: 'C5 carbonitrile (–C≡N)',
      roleType: 'PD',
      smarts: '[CX2]#[NX1]',
      question:
        'Milrinone is the second-generation drug: its predecessor amrinone carried an amino group here and was far weaker and caused thrombocytopenia. Click the group that replaced it.',
      hint: 'A linear two-atom group: a carbon triple-bonded to a nitrogen.',
      wrongClickNote:
        'That is the C5 carbonitrile, the electron-withdrawing group that replaced amrinone\u2019s amino.',
      explanation:
        'The nitrile sits at C5, right beside the ring carbonyl. It is small, linear, strongly electron-withdrawing and a weak H-bond acceptor: through the ring it acidifies the lactam N–H (strengthening the glutamine H-bond) and it makes a polar contact of its own, raising PDE3 potency by roughly one to two orders of magnitude over the amino analogue.',
      whyItMustBeThere:
        'It is the step that made the class clinically usable: amrinone\u2019s aromatic amine is also a metabolic/immunological liability (acetylation, thrombocytopenia), and the nitrile has neither problem. Electronics plus a small polar contact, in one two-atom group.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'A polar sub-pocket of the PDE3 catalytic site adjacent to the metal-binding region.',
        theory:
          'A weak acceptor interaction amplified by an electronic effect: from C5 the nitrile withdraws density through the conjugated ring, lowering the lactam N–H pKa and so strengthening the key glutamine hydrogen bond. Much of the potency gain is electronic rather than from direct contact.',
        breaksIf: 'The nitrile is hydrolysed to an amide/acid, or replaced by an electron-donating group such as –NH₂ (that is inamrinone).',
      },
    },
    {
      id: 'pyridine',
      label: 'Weakly basic pyridine ring (the formulation handle)',
      roleType: 'PK',
      smarts: '[cH]1[cH][nX2][cH][cH]c1',
      question:
        'Milrinone is given as a lactate salt in an IV bag, not as the free base. Click the ring whose nitrogen makes that possible.',
      hint: 'The second six-membered ring — the one containing a nitrogen but no C=O and no N–H.',
      wrongClickNote:
        'That is the weakly basic pyridine ring (pKa ≈ 5.3): the lactate-salt handle for IV use.',
      explanation:
        'With a pyridine pKa around 5.3 the nitrogen is only weakly basic — barely protonated at pH 7.4, but basic enough to form a lactate salt, which is how an almost non-lipophilic, poorly soluble free base is delivered as a concentrated infusion.',
      whyItMustBeThere:
        'It completes the planar bipyridine that mimics the purine, and it is the only ionizable handle available. Clinically the consequence of that polarity (cLogP ≈ 0) is that 80–85% of a dose leaves unchanged in urine with a half-life around 2–2.5 h: dose-adjust for renal failure, not hepatic failure.',
    },
  ],
  relatives: [
    {
      drugKey: 'inamrinone',
      name: 'Inamrinone (amrinone)',
      smiles: INAMRINONE,
      changedSmarts: '[NX3;H2]c',
      whatChanged: 'An aromatic amino group where milrinone has the nitrile, and no ring methyl.',
      whatItBuys:
        'The first-generation compound and the reason milrinone exists: much lower PDE3 potency, plus thrombocytopenia and a longer half-life. The electron-donating amine weakens the very H-bond the nitrile strengthens.',
    },
    {
      drugKey: 'enoximone',
      name: 'Enoximone',
      smiles: ENOXIMONE,
      changedSmarts: 'c1[nH]c(=O)[nH]c1',
      whatChanged: 'An imidazolone lactam instead of the pyridone, with an aryl ketone and a thiomethyl.',
      whatItBuys:
        'Shows that the pharmacophore is "a planar lactam that pairs with the invariant glutamine", not the pyridone specifically. It is hepatically metabolized to an active sulfoxide — the opposite PK profile to milrinone\u2019s renal clearance.',
    },
    {
      drugKey: 'cilostazol',
      name: 'Cilostazol',
      smiles: CILOSTAZOL,
      changedSmarts: 'O=C1CCc2ccccc2N1',
      whatChanged: 'A quinolinone lactam joined through a long alkoxy chain to a tetrazole-bearing cyclohexyl group.',
      whatItBuys:
        'The same PDE3 target used for a different purpose: platelet and vascular PDE3 inhibition in peripheral arterial disease. It is also the class warning — PDE3 inhibitors are contraindicated in heart failure for chronic use, because sustained cAMP elevation increases mortality.',
    },
  ],
  transferCheck: {
    drugKey: 'inamrinone',
    name: 'Inamrinone (amrinone)',
    smiles: INAMRINONE,
    prompt:
      'Here is milrinone\u2019s weaker predecessor. Click the part that still lets it inhibit PDE3.',
    answerSmarts: '[#8]=[#6]1:[#7]:[#6]:[#6]:[#6]:[#6]:1',
    explanation:
      'The 2-pyridone. Inamrinone keeps the lactam that pairs with the invariant glutamine — so it works — but its electron-donating –NH₂ replaces milrinone\u2019s electron-withdrawing nitrile, which is why it is far less potent.',
    hint: 'Look for the ring that has both an N–H and a C=O; ignore the plain pyridine and the amine.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 7KWE: X-ray 2.0 A, catalytic domain of human PDE3A (cGMP-inhibited 3\',5\'-cyclic phosphodiesterase A) with DNMDP (X5M); DNMDP is a PDE3A modulator, not a clinical inhibitor from this class, so the generic naming of contact partners is appropriate. Earlier note retained: The PDE3 contact partners are named generically ("the invariant glutamine", "the conserved Phe clamp"). Gln975 in PDE3A is identity-confirmed (UniProt Q14432 position 975 is a glutamine) but the contact itself is unmeasured: no PDE3-drug co-structure exists, and the single milrinone entry in the PDB (1TLM) is milrinone bound to TRANSTHYRETIN, not to PDE3. Checked 2026-12-15: PDE3 structures with other inhibitors do exist (PDE3A with DNMDP, PDB 7KWE; PDE3B with IBMX, 1SOJ), so "no PDE3-drug co-structure" is only true of milrinone itself, which appears with transthyretin (1TLM) and not with PDE3.',
    'Checked 2026-12-16: PARTIAL. PubChem milrinone CID 4197 gives XLogP 0 (consistent with cLogP about 0). No pKa is recorded in PubChem\'s Dissociation Constants section for milrinone (HTTP 404), so pyridine pKa about 5.3 remains the curated-content figure and is unverified. Earlier note retained: Milrinone pyridine pKa ≈ 5.3 and cLogP ≈ 0 come from the existing curated content; RDKit/PubChem give XLogP ≈ 0.0, which is consistent.',
    'The potency gain from amino → nitrile is given as "roughly one to two orders of magnitude"; the existing curated content quoted 10–30×.',
    'Checked 2026-12-16: VERIFIED against the milrinone lactate FDA label (openFDA, 2026): urinary excretion is milrinone 83% and its O-glucuronide 12%; terminal elimination half-life 2.3-2.4 h in heart-failure patients; renal impairment prolongs it and the label gives a dose-adjustment table. The label\'s 83% refers to orally administered milrinone excretion in man; consistent with the 80-85% range.',
    'The claim that the nitrile acidifies the pyridone N–H is a mechanistic inference from its electron-withdrawing character, not a measured pKa shift.',
    'Checked 2026-12-16: OPEN. PubMed search \'enoximone sulfoxide active metabolite piroximone\' returned no hits; the active sulfoxide metabolite of enoximone was not confirmed. Earlier note retained: Enoximone active-sulfoxide metabolism is literature-reported and was not re-checked.',
  ],
  extraBlocks: [
    {
      type: 'perturbation-lab',
      id: 'milrinone-salt-renal-lab',
      title: 'Free Base vs. Lactate Salt & Renal Clearance',
      prompt:
        'Compare Milrinone free base against its IV lactate salt formulation to see how counterion pairing solves aqueous solubility without altering hepatic/renal clearance.',
      baselineStateId: 'milrinone-free-base',
      states: [
        {
          id: 'milrinone-free-base',
          label: '1. Milrinone Free Base',
          badge: 'Poor Aqueous Solubility',
          category: 'salt-form',
          smiles: 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2',
          highlightSmarts: 'c1ccncc1',
          highlightColor: '#d97706',
          preserveCounterion: false,
          metrics: [
            { label: 'cLogP / pKa', value: 'cLogP -0.03 | pKa 5.25', tone: 'neutral' },
            { label: 'Aqueous Solubility', value: 'Poor (crystalline)', tone: 'negative' },
            { label: 'IV Utility', value: 'Unsuitable for bolus/infusion', tone: 'warning' },
          ],
          explanation:
            'Despite low lipophilicity (cLogP -0.03), strong crystal lattice packing and weak basicity (pKa ~5.25) limit neutral free-base water solubility for concentrated IV acute HF resuscitation.',
        },
        {
          id: 'milrinone-lactate-salt',
          label: '2. Milrinone Lactate Salt (IV)',
          badge: 'IV-Ready Aqueous Solubility',
          category: 'salt-form',
          smiles: 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2.CC(C(=O)O)O',
          highlightSmarts: 'CC(C(=O)O)O',
          highlightColor: '#16a34a',
          preserveCounterion: true,
          metrics: [
            { label: 'IV Solubility', value: 'High (IV-ready)', tone: 'positive' },
            { label: 'Acute HF t1/2', value: '~2 h (fast onset)', tone: 'positive' },
            { label: 'Elimination', value: '80-85% unchanged renal', tone: 'warning' },
          ],
          explanation:
            'Formulation as the lactate salt yields an IV-ready aqueous solution for acute decompensated HF (t1/2 ~2 h). Because ~80-85% is excreted unchanged in urine, adjust dose in renal dysfunction—NOT hepatic dysfunction.',
        },
      ],
    },
  ],
};
