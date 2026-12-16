import type { ClassLesson } from '../../../types/classLesson';

const NOREPINEPHRINE = 'NCC(O)c1ccc(O)c(O)c1';
const EPINEPHRINE = 'CNCC(O)c1ccc(O)c(O)c1';
const ISOPROTERENOL = 'CC(C)NCC(O)c1ccc(O)c(O)c1';
const DOPAMINE = 'NCCc1ccc(O)c(O)c1';
const DOBUTAMINE = 'CC(CCc1ccc(O)cc1)NCCc2ccc(O)c(O)c2';

export const CATECHOLAMINE_INOTROPES_LESSON: ClassLesson = {
  classId: 'catecholamine_inotropes',
  title: 'Catecholamines (Inotropes & Pressors)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'β₁-adrenoceptors in the myocardium (with α₁ and D₁ in reserve, depending on the agent and the dose).',
    intendedEffect:
      'Agonize β₁ → Gs → adenylyl cyclase → cAMP → PKA phosphorylates L-type Ca²⁺ channels and phospholamban → more Ca²⁺ per beat → the ventricle contracts harder and faster. α₁ agonism adds vasoconstriction; D₁ adds renal vasodilation.',
    problemSolved:
      'Acute low output: cardiogenic shock, decompensated HF, post-cardiotomy stunning. These are IV rescue drugs bought at a price — more cAMP means more O₂ demand, arrhythmia and, with chronic use, worse survival.',
  },
  prototype: {
    drugKey: 'norepinephrine',
    name: 'Norepinephrine (the endogenous template)',
    smiles: NOREPINEPHRINE,
    cid: 439260,
    pharmacophoreSummary:
      'Three features and nothing else: a catechol (3,4-dihydroxyphenyl) ring, a benzylic (β) hydroxyl with (R) configuration, and a basic amine two carbons from the ring. Every drug in this class is this skeleton with the nitrogen decorated differently.',
  },
  pieces: [
    {
      id: 'amine',
      label: 'Basic amine, two carbons from the ring',
      roleType: 'PD',
      smarts: '[NX3;H2][CX4;!R]',
      question:
        'β₁ has a buried aspartate that every adrenergic agonist and antagonist must reach. Click the group on norepinephrine that carries a positive charge at pH 7.4 to meet it.',
      hint: 'Only one nitrogen is present. Click it.',
      wrongClickNote:
        'That is the basic amine: the group that carries the positive charge for the TM3 aspartate.',
      explanation:
        'Protonated at physiological pH, the ammonium forms a salt bridge with the conserved TM3 aspartate — the anchor point of the whole adrenergic pharmacophore.',
      whyItMustBeThere:
        'Acylate the nitrogen (an amide, pKa crushed) and binding is gone, because the charge is gone. The same nitrogen is also the MAO handle: a primary or secondary amine is oxidatively deaminated, which is one reason these drugs are given by infusion and not by mouth.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The conserved TM3 aspartate of the β-adrenoceptor (Asp113 in β₂, Asp138 in β₁).',
        theory:
          'A charge-reinforced salt bridge, the strongest single interaction in the complex, and almost fully populated: at amine pKa ≈ 8.6 the Henderson–Hasselbalch ratio at pH 7.4 is about 16:1 protonated. Burying a charge costs desolvation energy, so the receptor pays for it with the aspartate plus an aromatic cage.',
        keyNumber: 'pKa ≈ 8.6 → ~94% protonated at pH 7.4.',
        breaksIf: 'The nitrogen is acylated, quaternized into a bulky permanently charged group, or removed.',
      },
    },
    {
      id: 'beta-oh',
      label: 'Benzylic (β) hydroxyl, (R)-configured',
      roleType: 'PD',
      smarts: '[OX2H][CX4;!R]',
      question:
        'One hydroxyl in norepinephrine is NOT on the ring. It sits on a carbon that is a stereocentre, and losing it costs roughly a hundred-fold potency. Click it.',
      hint: 'Follow the two-carbon chain from the nitrogen to the ring; the OH is on the carbon next to the ring.',
      wrongClickNote:
        'That is the benzylic β-hydroxyl, the chiral hydrogen-bond donor that locks the side-chain conformation.',
      explanation:
        'The β-OH hydrogen bonds to the TM7 asparagine beside the TM3 aspartate that holds the amine (Asn312 in β₂, Asn363 in β₁ — 2.84 Å from Asn312 with adrenaline bound, PDB 4LDO) and fixes the side-chain conformation. Only the (R)-enantiomer presents it correctly, which is why the natural transmitter is (R)-(−)-norepinephrine.',
      whyItMustBeThere:
        'Dopamine is this molecule minus the β-OH: it is a far weaker β₁ agonist and needs dopamine β-hydroxylase to become norepinephrine. The stereochemistry matters as much as the group — the (S)-enantiomer is roughly two orders of magnitude weaker.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Asn312 in TM7 of the β₂-adrenoceptor (Asn363 in β₁), measured with adrenaline bound (PDB 4LDO); the TM3 aspartate takes the amine.',
        theory:
          'A single, short, directional H-bond. It is worth so much because it also acts as a conformational clamp: it locks the ethylamine chain in the extended rotamer that places the ammonium on the aspartate and the ring in the aromatic slot. Lose it and the entropy cost of finding that rotamer is paid by the ligand.',
        keyNumber: 'Removing the β-OH (dopamine) costs roughly 100-fold β₁ potency.',
        breaksIf: 'The OH is oxidized to a ketone, etherified, or the centre is inverted to (S).',
      },
    },
    {
      id: 'catechol-oh',
      label: '3,4-Dihydroxy pair (the catechol hydroxyls)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'Two more hydroxyls sit next to each other on the ring. They decide full agonist efficacy — and they are also the reason this drug cannot be swallowed. Click them.',
      hint: 'Adjacent (ortho) hydroxyls on the aromatic ring: positions 3 and 4.',
      wrongClickNote:
        'Those are the 3,4-catechol hydroxyls: serine hydrogen-bond donors, and the COMT methylation site.',
      explanation:
        'The meta- and para-OH donate hydrogen bonds to two serines on TM5, and the meta-OH also reaches the TM6 asparagine (Asn293 in β₂, Asn344 in β₁) at 3.21 Å with adrenaline bound (PDB 4LDO). That pair is what converts simple binding into full receptor activation, so partial loss of either OH gives a weaker agonist.',
      whyItMustBeThere:
        'The catechol is also the COMT substrate: 3-O-methylation inactivates the drug within minutes, which is exactly why catecholamines are IV infusions with 1–2 minute half-lives. Move the hydroxyls to the 3,5-positions (resorcinol, as in terbutaline) and COMT no longer recognizes them — that is how oral β-agonists were made.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'Ser203 and Ser207 in TM5 of the β₂-adrenoceptor (Ser228 and Ser232 in β₁) — the two serines the catechol actually reaches. The third member of the conserved cluster, Ser204 (β₂) / Ser229 (β₁), makes no ligand contact in any measured complex (4LDO, 6MXT, 2RH1, 3D4S, 7BU6, 7BTS, 7BVQ).',
        theory:
          'Two moderate H-bonds, donated not accepted: phenol pKa ≈ 9.5–10, so both are neutral at pH 7.4 and act as donors. They are strong enough to shift the receptor toward the active state, which is why full agonists keep both and antagonists discard them.',
        keyNumber: 'Phenol pKa ≈ 9.5–10 → essentially 100% un-ionized (donor-capable) at pH 7.4.',
        breaksIf: 'Either OH is methylated (COMT), or the pair is moved apart (3,5-resorcinol) so only one serine is reached.',
      },
    },
    {
      id: 'aryl-ring',
      label: 'Aromatic ring (the hydrophobic platform)',
      roleType: 'PD',
      smarts: 'c1ccccc1',
      question:
        'What is left is the flat ring itself. Click it and ask why a flat ring, rather than a flexible chain, carries the two hydroxyls.',
      hint: 'The six-membered aromatic ring, ignoring its hydroxyls.',
      wrongClickNote:
        'That is the aromatic ring itself, the flat platform that stacks in the receptor\u2019s phenylalanine cage.',
      explanation:
        'The ring sits in an aromatic cage of phenylalanines in TM6, giving π-stacking and hydrophobic contact, and it fixes the two catechol OHs at the exact spacing the serines expect.',
      whyItMustBeThere:
        'A flexible chain could reach the serines but would pay a large entropic cost and could not stack. The ring is both the scaffold that sets geometry and a binding element in its own right.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'The phenylalanine cluster of TM6 that forms the aromatic cage of the β-receptor orthosteric site.',
        theory:
          'Face-to-face/edge-to-face aromatic contact worth a few kJ/mol each, plus a large hydrophobic (desolvation) gain. Planarity is the requirement: saturate the ring to cyclohexane and both the stacking and the OH geometry are lost.',
        breaksIf: 'The ring is saturated, or bulky ortho substituents twist it out of the cage.',
      },
    },
  ],
  relatives: [
    {
      drugKey: 'epinephrine',
      name: 'Epinephrine',
      smiles: EPINEPHRINE,
      changedSmarts: '[CH3][NX3;H1]',
      whatChanged: 'A single N-methyl on the amine.',
      whatItBuys:
        'One methyl is enough to add β₂ affinity on top of β₁ and α₁ — so epinephrine gives inotropy plus bronchodilation, and at high dose vasoconstriction. It is the anaphylaxis and arrest drug rather than a titrated HF inotrope.',
    },
    {
      drugKey: 'isoproterenol',
      name: 'Isoproterenol',
      smiles: ISOPROTERENOL,
      changedSmarts: '[NX3;H1][CX4H]([CH3])[CH3]',
      whatChanged: 'N-isopropyl instead of N-H.',
      whatItBuys:
        'Bulk on the nitrogen abolishes α activity and leaves a pure, non-selective β agonist (β₁ + β₂): strong chronotropy with vasodilation and falling blood pressure. This is the SAR rule the whole adrenergic field rests on — N-bulk trades α for β.',
    },
    {
      drugKey: 'dopamine',
      name: 'Dopamine',
      smiles: DOPAMINE,
      whatChanged: 'No β-hydroxyl at all; the simplest catecholamine.',
      whatItBuys:
        'Dose-dependent targets rather than one target: D₁ (renal/mesenteric vasodilation) at low rates, β₁ at intermediate, α₁ vasoconstriction at high. The missing β-OH is also why it is a weak β₁ agonist and is converted in vivo to norepinephrine.',
    },
    {
      drugKey: 'dobutamine',
      name: 'Dobutamine',
      smiles: DOBUTAMINE,
      changedSmarts: '[NX3;H1]([CX4])[CX4]',
      whatChanged: 'A bulky N-(4-hydroxyphenyl)butyl arm replaces N-H; no β-hydroxyl.',
      whatItBuys:
        'The large N-substituent buys relative β₁ selectivity, so you get inotropy with less tachycardia and less vasoconstriction than dopamine. It is given as the racemate: the (+)-isomer is the β₁ agonist and an α₁ antagonist, while the (−)-isomer is an α₁ agonist, and the two partly cancel at the vessel.',
    },
  ],
  transferCheck: {
    drugKey: 'dobutamine',
    name: 'Dobutamine',
    smiles: DOBUTAMINE,
    prompt:
      'Dobutamine is the inotrope you will actually hang on a pump. Click the part that makes it a β₁ agonist in the first place — and that also makes it IV-only.',
    answerSmarts: 'c1cc(O)c(O)cc1',
    explanation:
      'The catechol ring with its 3,4-dihydroxy pair. Dobutamine keeps the catechol (so it activates β₁ and is destroyed by COMT within minutes) but trades the β-OH for a bulky N-aralkyl arm that buys β₁ selectivity. Note the second ring is a single para-phenol — part of the N-substituent, not a catechol.',
    hint: 'Dobutamine has two aromatic rings. Only one bears two neighbouring hydroxyls.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED against PubChem (PUG-View Dissociation Constants, norepinephrine CID 439260): pKa 8.58 (conjugate acid) and a literature set pKa1 8.64, pKa2 9.70, consistent with the amine near 8.6 and the catechol phenol at 9.5-10. At pH 7.4 the protonated fraction is 1/(1+10^(7.4-8.6)) = 94%, as stated. Earlier note retained: Norepinephrine amine pKa ≈ 8.6 and catechol phenol pKa ≈ 9.5–10 are literature-typical values, not re-measured; the ~94% protonated figure follows from the 8.6 value.',
    'The "roughly 100-fold" cost of deleting the β-OH and the "~2 orders of magnitude" (S)-enantiomer penalty are order-of-magnitude teaching figures.',
    'Dobutamine isomer pharmacology ((+) β₁ agonist/α₁ antagonist, (−) α₁ agonist) is carried over from the module structure notes.',
    'Dopamine’s dose-dependent receptor sequence (D₁ → β₁ → α₁) is conventional clinical teaching; no infusion-rate breakpoints are asserted.',
  ],
};
