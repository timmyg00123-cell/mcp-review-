import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ZILEUTON = 'CC(C1=CC2=CC=CC=C2S1)N(C(=O)N)O';
const MONTELUKAST =
  'CC(C)(C1=CC=CC=C1CCC(C2=CC=CC(=C2)C=CC3=NC4=C(C=CC(=C4)Cl)C=C3)SCC5(CC5)CC(=O)O)O';
const ASPIRIN = 'CC(=O)OC1=CC=CC=C1C(=O)O';

export const LIPOXYGENASE_INHIBITORS_LESSON: ClassLesson = {
  classId: 'lipoxygenase_inhibitors',
  title: 'Lipoxygenase Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      '5-lipoxygenase (ALOX5), the non-heme iron enzyme that converts arachidonic acid to 5-HPETE and then to leukotriene A4 — the committed step of the entire leukotriene pathway. The drug chelates the catalytic iron. No zileuton co-structure was located.',
    intendedEffect:
      'Shut off leukotriene synthesis upstream of everything. Blocking 5-LOX removes LTB4, a powerful neutrophil chemoattractant, as well as the cysteinyl leukotrienes C4, D4 and E4 that cause bronchoconstriction, mucus secretion and oedema. A receptor antagonist blocks only the latter.',
    problemSolved:
      'Asthma, including aspirin-exacerbated respiratory disease, where leukotriene overproduction is central. Zileuton is rarely used because it requires frequent dosing (four times daily for the immediate-release tablet) and liver monitoring, but the mechanism is worth knowing because it is the only drug in the module that blocks leukotriene PRODUCTION rather than one of its receptors.',
  },
  prototype: {
    drugKey: 'zileuton',
    name: 'Zileuton',
    smiles: ZILEUTON,
    cid: 60490,
    pharmacophoreSummary:
      'An N-hydroxyurea on a one-carbon linker to a benzothiophene. Eleven of its sixteen heavy atoms are the aromatic system; the pharmacology is almost entirely in the small N-hydroxyurea group, which chelates iron.',
  },
  pieces: [
    {
      id: 'hydroxyurea',
      label: 'The N-hydroxyurea (the iron chelator)',
      roleType: 'PD',
      smarts: '[OX2H][NX3][CX3](=O)[NX3;H2]',
      question:
        'This enzyme needs a non-heme iron to work. Click the group that takes hold of it.',
      hint: 'An N–OH next to a C=O and an –NH₂ — a urea with a hydroxyl on one nitrogen.',
      wrongClickNote: 'That is the N-hydroxyurea, the iron-chelating group.',
      explanation:
        'An N-hydroxyurea presents an N–OH and an adjacent carbonyl oxygen, a bidentate arrangement that chelates the active-site iron and holds it in the ferrous state. 5-LOX catalysis requires the iron to cycle between Fe(II) and Fe(III), so locking it reduced stops the enzyme.',
      whyItMustBeThere:
        'It is the entire mechanism, and the whole reason the drug is awkward. Redox-active iron chelators are inherently promiscuous and inherently prone to hepatic effects — zileuton causes transaminase elevation in a few per cent of patients and needs monitoring. The chemistry that inhibits the enzyme is the chemistry that causes the toxicity, and the two have never been separated in this class.',
      bindingTheory: {
        interactionType: 'coordination',
        partner:
          'The catalytic non-heme iron of 5-lipoxygenase. No residue is named: no zileuton co-structure was located, and the iron-coordinating histidines were not verified here.',
        theory:
          'Inhibiting a metalloenzyme means displacing or immobilising its metal, and the chemistry available for that is narrow — hydroxamates, N-hydroxyureas, catechols, thiols. All of them are reactive or redox-active to some degree, which is why metalloenzyme inhibitors so often carry a tolerability problem that cannot be designed away.',
        breaksIf:
          'The N-hydroxyl is removed, giving a plain urea with no chelating ability and no activity.',
      },
    },
    {
      id: 'benzothiophene',
      label: 'The benzothiophene (the arachidonate mimic)',
      roleType: 'PD',
      smarts: 'c1ccc2sccc2c1',
      question: 'Click the fused aromatic system containing a sulfur.',
      hint: 'Two fused rings, one of them five-membered with a sulfur.',
      wrongClickNote: 'That is the benzothiophene ring system.',
      explanation:
        'A flat lipophilic bicyclic occupying the hydrophobic channel through which arachidonic acid reaches the iron. 5-LOX has a long narrow substrate channel, and anything reaching the metal has to traverse it.',
      whyItMustBeThere:
        'It is the delivery vehicle for the chelator. An N-hydroxyurea alone would chelate iron anywhere in the body; attaching it to a lipophilic bicyclic that fits one particular substrate channel is what makes the molecule an inhibitor of this enzyme rather than a general iron chelator. The selectivity is in the aromatic group, the activity in the small one.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The arachidonic acid substrate channel of 5-lipoxygenase; not verified from a structure.',
        theory:
          'A reactive warhead plus a recognition element is the standard architecture of a targeted covalent or metal-binding inhibitor — the same arrangement as aspirin\u2019s acetyl group plus its carboxylate. Without the recognition element the warhead is a poison; with it, a drug.',
        breaksIf: 'The bicyclic is cut to a single ring, losing the channel fit.',
      },
    },
    {
      id: 'methyl-linker',
      label: 'The methyl-bearing linker',
      roleType: 'CORE',
      smarts: '[CH3][CX4H1]',
      question: 'Click the methyl on the single carbon joining the two halves of the molecule.',
      hint: 'A methyl on the CH that sits between the hydroxyurea and the ring system.',
      wrongClickNote: 'That is the methyl on the linking carbon.',
      explanation:
        'It fixes the distance and angle between the chelator and the aromatic system, and it makes that carbon a stereocentre — zileuton is used as the racemate.',
      whyItMustBeThere:
        'A one-carbon linker is the minimum that lets both halves reach their positions, and the methyl restricts rotation around it. It is a small molecule with little room for optimisation, which is part of why zileuton has never been improved upon within this class — the alternative was to abandon enzyme inhibition and block the receptor instead, which is what montelukast does.',
    },
  ],
  relatives: [
    {
      drugKey: 'montelukast',
      name: 'Montelukast (the receptor alternative)',
      smiles: MONTELUKAST,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'A much larger molecule blocking the CysLT1 receptor rather than inhibiting the synthetic enzyme.',
      whatItBuys:
        'A far easier drug, at the cost of a narrower mechanism. Montelukast is once daily, needs no monitoring and has no iron chemistry — but it blocks only the cysteinyl leukotrienes, leaving LTB4 and its neutrophil chemotaxis untouched. Zileuton removes both. In practice tolerability won, and montelukast is prescribed many thousands of times more often.',
    },
    {
      drugKey: 'aspirin',
      name: 'Aspirin (the reason this pathway matters)',
      smiles: ASPIRIN,
      changedSmarts: '[CH3][CX3](=O)[OX2]c',
      whatChanged:
        'A COX inhibitor acting on the other branch of arachidonic acid metabolism.',
      whatItBuys:
        'The explanation for a specific syndrome. Arachidonic acid is handled by cyclooxygenase and by 5-lipoxygenase; block COX and more substrate is available to 5-LOX. In aspirin-exacerbated respiratory disease that shunt provokes severe bronchospasm, and it is the one setting where a drug acting on leukotriene synthesis or signalling is clearly indicated. Two enzymes competing for one substrate, with a clinical syndrome at the junction.',
    },
  ],
  transferCheck: {
    drugKey: 'montelukast',
    name: 'Montelukast',
    smiles: MONTELUKAST,
    prompt:
      'Montelukast and zileuton both target the leukotriene pathway but at different points. Click montelukast’s acid — then consider what each drug leaves untouched.',
    answerSmarts: '[CX3](=O)[OX2H]',
    explanation:
      'The carboxylic acid, which mimics the acid of the cysteinyl leukotrienes at the CysLT1 receptor. That is the difference between the two drugs: montelukast blocks one receptor, so the cysteinyl leukotrienes cannot signal through it, while LTB4 continues to recruit neutrophils unimpeded. Zileuton blocks 5-lipoxygenase and removes every leukotriene at once, including LTB4 — a broader action bought with iron chelation, four-times-daily dosing and liver monitoring. Upstream enzyme or downstream receptor is a recurring choice, and tolerability usually decides it.',
    hint: 'The –COOH at the end of the chain, past the cyclopropane.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED. RCSB full-text and chemical-component name searches for zileuton (2026-12-16) return nothing; the 5-lipoxygenase structure 3O8Y exists but no entry contains zileuton. Earlier note retained: NO residue is named and NO co-structure was used: a PDB chemical-dictionary search for zileuton returns nothing, and no 5-lipoxygenase complex with the drug was examined. 5-LOX structures exist (for example 3O8Y) but contain no zileuton.',
    'The N-hydroxyurea chelating the catalytic iron and holding it in the ferrous state is the standard mechanism and is consistent with the chemistry, but no spectroscopic or structural evidence was checked.',
    'That the iron chemistry is inseparable from the hepatotoxicity is interpretation offered as such, not a demonstrated causal link.',
    'Checked 2026-12-16: PARTIAL against the zileuton FDA label (openFDA, 2022). VERIFIED: ALT elevation of 3 times the upper limit of normal or more occurred in 3.2% of more than 5,000 patients on immediate-release tablets (a few per cent); hepatic monitoring is required; contraindicated in active liver disease or persistent ALT 3x ULN or higher; immediate-release dosing is 600 mg four times daily. CORRECTED: the extended-release tablet on the current label is two 600 mg tablets TWICE daily, so four-times-daily applies only to the immediate-release form; the lesson now says so.',
    'The description of a long narrow arachidonate substrate channel in 5-LOX is standard but was not verified from a structure here.',
    'The aspirin-exacerbated respiratory disease shunt mechanism — COX inhibition diverting substrate to 5-LOX — is the standard explanation and remains debated in detail; the lesson states it as the usual account.',
    'The claim that LTB4 chemotaxis survives montelukast but not zileuton follows from where each drug acts and is standard teaching.',
    'Checked 2026-12-16: VERIFIED against PubChem: zileuton CID 60490 has 1 undefined stereocentre (racemate); montelukast CID 5281040 has 1 defined stereocentre and 1 double-bond stereo element (the E styryl). Earlier note retained: Zileuton is drawn FLAT and has one stereocentre; it is used as the racemate. Montelukast has a stereocentre too and is a single enantiomer.',
  ],
  alsoSee: ['leukotriene_receptor_antagonists', 'salicylates'],
};
