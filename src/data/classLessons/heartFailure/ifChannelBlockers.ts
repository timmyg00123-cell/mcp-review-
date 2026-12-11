import type { ClassLesson } from '../../../types/classLesson';

const IVABRADINE = 'COc1cc2c(cc1OC)C(CN(C)CCCN1CCc3cc(OC)c(OC)cc3C(=O)C1)C2';
const S18982 = 'COc1cc2c(cc1OC)C(CNCCCN1CCc3cc(OC)c(OC)cc3C(=O)C1)C2';
const ZATEBRADINE = 'CN(CCCN1CCC2=CC(=C(C=C2CC1=O)OC)OC)CCC3=CC(=C(C=C3)OC)OC';
const VERAPAMIL = 'CC(C)C(CCCN(C)CCC1=CC(=C(C=C1)OC)OC)(C#N)C2=CC(=C(C=C2)OC)OC';

export const IF_CHANNEL_BLOCKERS_LESSON: ClassLesson = {
  classId: 'if_channel_blockers',
  title: 'If Channel Blockers',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'HCN4 channels in the sinoatrial node — blocked from the inside of the open pore, not from the outside.',
    intendedEffect:
      'Reduce the funny current (If) that drives spontaneous diastolic depolarization → the SA node takes longer to reach threshold → heart rate falls. Nothing else is touched: no effect on contractility, blood pressure, AV conduction or myocardial repolarization.',
    problemSolved:
      'In HFrEF, heart rate itself is harmful — it shortens diastolic filling and coronary perfusion while raising O₂ demand. Ivabradine lowers rate in patients already on a maximally tolerated β-blocker who are still in sinus rhythm at ≥ 70 bpm. Because it works only on pacemaker current, it does not add negative inotropy.',
  },
  prototype: {
    drugKey: 'ivabradine',
    name: 'Ivabradine',
    smiles: IVABRADINE,
    cid: 132999,
    pharmacophoreSummary:
      'A protonated tertiary amine on a three-carbon tether joining two dimethoxy-aryl systems: a benzazepin-2-one on one side and a strained benzocyclobutane on the other. The cation blocks the pore; the two aryl systems hold it there; the four methoxy groups are the metabolic story.',
  },
  pieces: [
    {
      id: 'tertiary-amine',
      label: 'Protonated tertiary amine (the pore blocker)',
      roleType: 'PD',
      smarts: '[NX3]([CH3])([CX4])[CX4]',
      question:
        'Ivabradine reaches HCN4 from inside the cell and plugs the channel only while it is open. Click the centre that carries the positive charge doing the plugging.',
      hint: 'Two nitrogens are present; the one you want carries a methyl and two chains, and is not part of a C=O.',
      wrongClickNote:
        'That nitrogen is the amide nitrogen of the lactam ring — it is not basic and carries no charge. Look for the freely basic nitrogen on the open chain.',
      explanation:
        'Protonated at physiological pH, this ammonium sits in the water-filled inner cavity of the open HCN4 pore and electrostatically obstructs ion flow — an open-channel, use-dependent block, so the faster the node fires, the more drug binds.',
      whyItMustBeThere:
        'The charge is the block. It also explains the kinetics: a permanently charged species cannot cross membranes quickly, so ivabradine must enter the cell before acting (slow onset) and leaves slowly. The same amine is the CYP3A4 N-demethylation site, giving the equipotent metabolite S-18982.',
      bindingTheory: {
        interactionType: 'ionic',
        partner: 'The inner (intracellular) vestibule of the open HCN4 pore, below the selectivity filter.',
        theory:
          'Electrostatic occlusion rather than classic receptor binding: the cation is stabilized by the pore\u2019s negative electrostatic potential and by aromatic residues lining the cavity. Use-dependence follows directly — the cavity is only accessible when the gate is open, so the block accumulates during pacemaker activity and is self-limiting at low heart rates.',
        keyNumber: 'Tertiary amine pKa in the 8–9 range → predominantly protonated at pH 7.4 (value not confirmed).',
        breaksIf: 'The amine is acylated or made non-basic; applied extracellularly the drug is far less effective because it cannot reach the inner vestibule.',
      },
    },
    {
      id: 'benzazepinone',
      label: 'Dimethoxy-benzazepin-2-one (the lactam aryl head)',
      roleType: 'PD',
      smarts: 'O=C1[CX4][NX3][CX4][CX4]c2ccccc21',
      question:
        'The charged nitrogen alone would wash out of the pore in seconds. Click the large fused ring system with an amide built into it that keeps the molecule anchored.',
      hint: 'A seven-membered ring containing a C=O and a nitrogen, fused to a benzene ring.',
      wrongClickNote:
        'That is the small strained bicycle at the other end, not the lactam. Look for the big ring carrying the C=O.',
      explanation:
        'The benzazepinone gives a flat, polarizable aryl surface plus a lactam carbonyl for hydrogen bonding against the pore wall, so the cation is held in place long enough to slow the node at clinical concentrations.',
      whyItMustBeThere:
        'This ring is the reason ivabradine beats a simple quaternary amine: it supplies affinity and residence time. Its two methoxy groups are also the point at which CYP3A4 can attack by O-demethylation, which yields inactive metabolites.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'Aromatic and hydrophobic residues lining the HCN4 inner cavity next to the charge site.',
        theory:
          'Aromatic/hydrophobic burial with one lactam H-bond. The combination of a fixed charge plus a bulky flat aryl is the general design of open-pore blockers (compare verapamil in the L-type channel): the charge finds the field, the aryl pays the affinity.',
        breaksIf: 'The fused ring is cut down to a simple phenyl, or the lactam carbonyl is removed.',
      },
    },
    {
      id: 'methoxy-set',
      label: 'Four aryl methoxy groups (the CYP3A4 handles)',
      roleType: 'PK',
      smarts: '[CH3][OX2]c',
      question:
        'Ivabradine is contraindicated with clarithromycin, azoles, ritonavir and grapefruit juice. Click the groups that are the reason.',
      hint: 'Small –O–CH₃ groups on the aromatic rings; there are four of them.',
      wrongClickNote:
        'That is a binding element. The metabolic handles here are the small methyl ethers on the rings.',
      explanation:
        'CYP3A4 performs two different jobs on this molecule: N-demethylation of the amine gives the active, equipotent metabolite S-18982, while O-demethylation of these aryl methyl ethers gives inactive products. Both routes run through one enzyme.',
      whyItMustBeThere:
        'The methoxy groups are needed for potency, but they put the entire clearance of the drug into CYP3A4\u2019s hands: strong inhibitors raise exposure and cause bradycardia, strong inducers abolish the effect. Effective duration (~11 h) reflects the active metabolite, not the ~2 h parent.',
    },
    {
      id: 'benzocyclobutane',
      label: 'Benzocyclobutane (the strained scaffold)',
      roleType: 'CORE',
      smarts: 'c1ccc2c(c1)CC2',
      question:
        'The last piece is a small, unusual, strained ring fused to a benzene. Click it and ask why a medicinal chemist would accept the synthetic cost of making it.',
      hint: 'A four-membered carbon ring fused to an aromatic ring.',
      wrongClickNote:
        'That ring is bigger than the one you want. Look for the four-membered ring fused to a benzene.',
      explanation:
        'The benzocyclobutane is a rigid, compact, lipophilic cap. Its strain holds the attached CH₂–N arm at a fixed angle, so the cationic nitrogen is presented to the pore in one defined geometry rather than a dozen.',
      whyItMustBeThere:
        'It is the pre-organization device of the molecule and it carries the single stereocentre; the (S)-enantiomer is the drug. Zatebradine, the earlier compound, replaced this cap with a flexible dimethoxyphenethyl chain and was abandoned for visual side effects and poorer selectivity.',
    },
  ],
  relatives: [
    {
      drugKey: 's-18982',
      name: 'S-18982 (N-desmethylivabradine)',
      smiles: S18982,
      changedSmarts: '[NX3;H1]([CX4])[CX4]',
      whatChanged: 'CYP3A4 has removed the N-methyl, leaving a secondary amine.',
      whatItBuys:
        'Roughly equal potency at HCN4, and about half of the clinical effect. It is why the effective half-life (~11 h) is far longer than the parent\u2019s (~2 h) and why dosing is twice daily rather than hourly.',
    },
    {
      drugKey: 'zatebradine',
      name: 'Zatebradine (abandoned)',
      smiles: ZATEBRADINE,
      changedSmarts: '[CH3][OX2]c',
      whatChanged: 'The benzocyclobutane cap is replaced by a flexible 3,4-dimethoxyphenethyl chain.',
      whatItBuys:
        'A cautionary comparison: the same charged amine and benzazepinone still block If, but without the rigid cap selectivity suffers and HCN1-mediated visual disturbances (phosphenes) and other effects dominated. Ivabradine retains a mild, dose-related phosphene liability from the same HCN1 cross-reactivity in the retina.',
    },
    {
      drugKey: 'verapamil',
      name: 'Verapamil (for contrast only)',
      smiles: VERAPAMIL,
      changedSmarts: '[CX2]#[NX1]',
      whatChanged:
        'A different drug class with a strikingly similar plan: tertiary amine, lipophilic chain, dimethoxyaryl groups.',
      whatItBuys:
        'The same architecture aimed at a different channel — verapamil blocks the open L-type Ca²⁺ channel from the intracellular side and therefore does reduce contractility. Side-by-side it shows why selectivity for HCN4, not the blocking mechanism, is what makes ivabradine safe in a failing ventricle.',
    },
  ],
  transferCheck: {
    drugKey: 's-18982',
    name: 'S-18982 (the active metabolite)',
    smiles: S18982,
    prompt:
      'This metabolite is as potent as ivabradine itself. Click the feature that lets it block HCN4.',
    answerSmarts: '[NX3;H1]([CX4])[CX4]',
    explanation:
      'The basic amine — now secondary instead of tertiary. Losing the N-methyl does not remove the charge, so the pore block survives; that is precisely why N-demethylation produces an active rather than an inactive metabolite. O-demethylation of an aryl methoxy would have inactivated it.',
    hint: 'Two nitrogens again. Ignore the one inside the ring next to the C=O.',
  },
  flaggedClaims: [
    'Ivabradine amine pKa is given as "8–9 range (not confirmed)"; no measured value was located.',
    'No residue-level map of the HCN4 inner cavity is asserted — only "inner vestibule below the selectivity filter".',
    'Parent t½ ~2 h with ~11 h effective half-life via S-18982 is taken from the existing module data; the exact ratio of parent to metabolite contribution ("about half") is an estimate.',
    'Phosphenes are attributed to HCN1 in the retina; this is the standard explanation but was not verified here.',
    'The claim that the benzocyclobutane carries the stereocentre and that the (S)-enantiomer is the drug should be confirmed against the label (the prototype SMILES is drawn flat).',
    'Zatebradine\u2019s development was abandoned; the precise reasons quoted (selectivity and visual effects) are literature summary, not a verified regulatory record.',
    'The module\u2019s own stored SMILES for ivabradine (MW ≈ 511.7) does not match PubChem CID 132999 (MW ≈ 468.6); this lesson uses the PubChem structure. The module structure record should be corrected separately.',
  ],
};
