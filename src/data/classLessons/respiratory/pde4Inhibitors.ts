import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ROFLUMILAST = 'C1CC1COC2=C(C=CC(=C2)C(=O)NC3=C(C=NC=C3Cl)Cl)OC(F)F';
const ENSIFENTRINE =
  'CC1=CC(=C(C(=C1)C)N=C2C=C3C4=CC(=C(C=C4CCN3C(=O)N2CCNC(=O)N)OC)OC)C';
const THEOPHYLLINE = 'CN1C2=C(C(=O)N(C1=O)C)NC=N2';

export const PDE4_INHIBITORS_LESSON: ClassLesson = {
  classId: 'pde4_inhibitors',
  title: 'PDE4 Inhibitors',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Phosphodiesterase 4, the cyclic-AMP-specific phosphodiesterase of inflammatory cells — neutrophils, macrophages, T cells. This lesson names no residue; PDE4 has a bimetallic active site with zinc and magnesium and a conserved glutamine that orients the nucleotide.',
    intendedEffect:
      'Raise cyclic AMP inside inflammatory cells by stopping its hydrolysis, which suppresses cytokine release and neutrophil recruitment. This is an anti-inflammatory drug, not a bronchodilator: roflumilast reduces exacerbations and barely changes the FEV₁ acutely.',
    problemSolved:
      'Severe COPD with chronic bronchitis and repeated exacerbations despite inhaled therapy. It is the one oral anti-inflammatory with that indication, and it treats the neutrophilic inflammation that corticosteroids handle poorly — which is precisely the gap in COPD management.',
  },
  prototype: {
    drugKey: 'roflumilast',
    name: 'Roflumilast',
    smiles: ROFLUMILAST,
    cid: 449193,
    pharmacophoreSummary:
      'A catechol diether — cyclopropylmethoxy on one oxygen, difluoromethoxy on the other — joined through a benzamide to a 3,5-dichloropyridin-4-yl group. The dialkoxyphenyl is the PDE4 recognition motif; the dichloropyridine is the part that made it potent.',
  },
  pieces: [
    {
      id: 'catechol-diether',
      label: 'The catechol diether (the PDE4 motif)',
      roleType: 'PD',
      smarts: 'C1CC1[CH2][OX2]c',
      question:
        'Click the cyclopropylmethyl ether — one half of the two adjacent aryl ethers that define this class.',
      hint: 'A three-membered carbon ring joined through a CH₂ to an oxygen on the benzene ring.',
      wrongClickNote: 'That is the cyclopropylmethoxy group of the catechol diether.',
      explanation:
        'Two alkoxy groups on adjacent ring carbons is the shared feature of essentially every PDE4 inhibitor from rolipram onward. The ether oxygens hydrogen-bond the conserved glutamine that normally orients the cyclic nucleotide, and the alkyl groups fill the hydrophobic clamp around it.',
      whyItMustBeThere:
        'It is the recognition element, and it is conserved while everything else varies. Roflumilast, rolipram and cilomilast all carry a dialkoxyphenyl; what distinguishes them is the group on the other side. A catechol diether on a benzamide should make you think PDE4 before you read the name.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'The invariant glutamine of the PDE4 active site and the hydrophobic clamp around it. No residue number is given.',
        theory:
          'Phosphodiesterases read the nucleotide base through one conserved glutamine sandwiched between a hydrophobic clamp, which is why so many inhibitors across the whole PDE family are flat bicyclics or dialkoxyaryls. Compare the PDE3 lesson in this project, which names the same invariant glutamine and the same phenylalanine clamp.',
        breaksIf:
          'Either ether is removed or moved so the two are no longer adjacent, breaking the catechol pattern.',
      },
    },
    {
      id: 'benzamide',
      label: 'The benzamide linkage',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3]=O)c',
      question: 'Click the amide joining the two aromatic rings.',
      hint: 'A C=O with an N–H between the dialkoxyphenyl and the pyridine.',
      wrongClickNote: 'That is the benzamide linkage.',
      explanation:
        'A rigid planar connector holding the dialkoxyphenyl and the dichloropyridine at a fixed dihedral, with a hydrogen-bond donor of its own.',
      whyItMustBeThere:
        'Rolipram, the prototype PDE4 inhibitor, has a pyrrolidinone here instead and is far less potent and much more emetic. Replacing it with an amide to a dichloropyridine is what produced a usable drug — though not an entirely comfortable one, since nausea, diarrhoea, weight loss and psychiatric effects remain and are on-target consequences of PDE4 inhibition in gut and brain.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no residue is named.',
        theory:
          'When the recognition element is fixed by the target family, potency is won by whatever is attached on the other side and by how rigidly it is held. An anilide is the cheapest way to hold two aryl systems at a defined angle.',
        breaksIf: 'The amide is N-methylated or reduced, freeing the rotation.',
      },
    },
    {
      id: 'dichloropyridine',
      label: 'The 3,5-dichloropyridin-4-yl group',
      roleType: 'PD',
      smarts: '[Cl]c1cncc(c1)[Cl]',
      question: 'Click the pyridine ring with a chlorine on each side of its attachment point.',
      hint: 'A six-membered aromatic ring with one nitrogen and two chlorines.',
      wrongClickNote: 'That is the 3,5-dichloropyridin-4-yl group.',
      explanation:
        'The two ortho chlorines force this ring out of plane with the amide and make the pyridine electron-poor. Together those effects raise potency into the sub-nanomolar range — roflumilast is one of the most potent enzyme inhibitors in this project.',
      whyItMustBeThere:
        'It is the potency, and it is also the reason the drug can be taken once daily at 500 micrograms. A sub-nanomolar inhibitor needs a very small dose, which keeps systemic exposure low — the only way to make a PDE4 inhibitor tolerable at all, given that the gastrointestinal and psychiatric effects are the same mechanism acting elsewhere.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A hydrophobic subpocket of the PDE4 active site; not verified from a structure.',
        theory:
          'An ortho-disubstituted aryl held at a fixed angle to a planar linker presents two independent surfaces, the same device the dihydropyridine and clonidine lessons describe. Here it converts a modest inhibitor into a sub-nanomolar one.',
        breaksIf: 'The chlorines are removed, allowing coplanarity and losing orders of magnitude of potency.',
      },
    },
    {
      id: 'difluoromethoxy',
      label: 'The difluoromethoxy group',
      roleType: 'PK',
      smarts: '[F][CX4H1]([F])[OX2]c',
      question:
        'Click the other ether — the one with two fluorines on its carbon.',
      hint: 'An –O–CHF₂ on the benzene ring, adjacent to the cyclopropylmethoxy.',
      wrongClickNote: 'That is the difluoromethoxy group.',
      explanation:
        'A difluoromethyl ether is markedly more resistant to O-dealkylation than a plain methyl ether, so this position is protected from the main metabolic route for aryl ethers.',
      whyItMustBeThere:
        'It is what gives roflumilast its long duration, and it also produces the drug’s active metabolite. Roflumilast N-oxide, formed by CYP3A4 and CYP1A2, has a half-life of about 30 hours against the parent’s 17 and accounts for most of the clinical effect — so the measured pharmacology belongs to the metabolite, not the tablet.',
    },
  ],
  relatives: [
    {
      drugKey: 'ensifentrine',
      name: 'Ensifentrine (dual PDE3 and PDE4)',
      smiles: ENSIFENTRINE,
      changedSmarts: '[CH3][OX2]c',
      whatChanged:
        'A quite different scaffold — an isoquinolinone fused system with a dimethoxyaryl and a urea-bearing side chain — inhibiting PDE3 as well as PDE4.',
      whatItBuys:
        'Both mechanisms in one inhaled molecule: PDE4 inhibition for the anti-inflammatory effect and PDE3 inhibition for bronchodilatation, since PDE3 is the dominant isoform in airway smooth muscle. Note that it keeps a dialkoxyaryl, like every PDE inhibitor in this project. Being inhaled also avoids most of the systemic tolerability problem that constrains oral roflumilast.',
    },
    {
      drugKey: 'theophylline',
      name: 'Theophylline (the unselective ancestor)',
      smiles: THEOPHYLLINE,
      changedSmarts: '[nX3;H1]',
      whatChanged:
        'A purine inhibiting all phosphodiesterases weakly and blocking adenosine receptors as well.',
      whatItBuys:
        'The explanation for why selective PDE4 inhibitors were worth developing. Theophylline has the same cyclic-AMP-raising mechanism buried inside a drug with a narrow therapeutic index and adenosine antagonism it cannot shed. Roflumilast isolates one isoform and one mechanism, trading the arrhythmia and seizure risk for nausea and weight loss — a better bargain, though not a free one.',
    },
  ],
  transferCheck: {
    drugKey: 'ensifentrine',
    name: 'Ensifentrine',
    smiles: ENSIFENTRINE,
    prompt:
      'Ensifentrine shares no ring system with roflumilast but inhibits the same enzyme. Click the feature they have in common.',
    answerSmarts: '[CH3][OX2]c',
    explanation:
      'The two adjacent aryl methyl ethers — the dialkoxyaryl motif. Roflumilast carries a cyclopropylmethoxy and a difluoromethoxy on adjacent carbons; ensifentrine carries two methoxys on adjacent carbons of its fused ring system. That motif is how PDE inhibitors engage the conserved glutamine that normally orients the cyclic nucleotide, and it recurs across the whole family — including the PDE3 inhibitor milrinone elsewhere in this project. Different scaffolds, one recognition element, dictated by the enzyme family rather than by the chemist.',
    hint: 'Two –OCH₃ groups on adjacent carbons of an aromatic ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: PDE4B and PDE4D structures with roflumilast exist (PDB 1XMU, 1XOQ, 3G4L). The earlier statement that a search returned nothing was wrong. None was examined, so no residue number is given and the invariant glutamine and hydrophobic clamp are described from the general PDE literature.',
    'Checked 2026-12-16: PARTIAL. Re-run with RDKit (minimal build) on the PubChem ConnectivitySMILES of the drug fetched today, using a SMARTS written for the stated feature: ensifentrine and roflumilast each match a dialkoxyaryl (1 match each). Not tested against a structure. Earlier note retained: The attribution of PDE4 recognition specifically to the catechol diether is standard medicinal chemistry across the rolipram-to-roflumilast series; it is supported here by the structural observation that ensifentrine also carries a dialkoxyaryl, confirmed by SMARTS, but not by any structure.',
    'Checked 2026-12-15 against the FDA label: median effective half-lives are about 17 hours for roflumilast and 30 hours for its N-oxide, and N-oxidation is by CYP3A4 and CYP1A2. The N-oxide being the predominantly active species was not found in the text retrieved.',
    'Checked 2026-12-15: the roflumilast label gives a 500 mcg once-daily maintenance dose (250 mcg for 4 weeks may reduce discontinuation), the indication to reduce exacerbation risk, and most common adverse reactions of diarrhoea, weight decrease and nausea, with psychiatric events and weight decrease as warnings.',
    'That rolipram was limited by emesis, and that the dichloropyridine raised potency to sub-nanomolar, is standard history of this class, stated without a cited source.',
    'Ensifentrine\u2019s dual PDE3/PDE4 inhibition and the claim that PDE3 is the dominant airway smooth muscle isoform are standard pharmacology, not verified here.',
    'The difluoromethyl ether resisting O-dealkylation is standard medicinal-chemistry reasoning rather than a measured metabolic result.',
    'Checked 2026-12-15: both structures are drawn flat; PubChem lists no stereocentre for ensifentrine (CID 9934746), so the earlier statement that it has one was wrong.',
  ],
  alsoSee: ['methylxanthines', 'pde3_inhibitors'],
};
