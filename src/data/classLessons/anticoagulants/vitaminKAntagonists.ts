import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const WARFARIN = 'CC(=O)CC(C1=CC=CC=C1)C2=C(C3=CC=CC=C3OC2=O)O';
const APIXABAN =
  'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N';
const DABIGATRAN_ETEXILATE =
  'CCCCCCOC(=O)NC(=N)C1=CC=C(C=C1)NCC2=NC3=C(N2C)C=CC(=C3)C(=O)N(CCC(=O)OCC)C4=CC=CC=N4';

export const VITAMIN_K_ANTAGONISTS_LESSON: ClassLesson = {
  classId: 'vitamin_k_antagonists',
  title: 'Vitamin K Antagonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'Vitamin K epoxide reductase complex subunit 1 (VKORC1), the enzyme that regenerates reduced vitamin K. Structures of human VKORC1 with warfarin exist (PDB 6WV3, 6WV4), but this lesson names no residue there. The warfarin complexes it quotes are with serum albumin, which is a pharmacokinetic target rather than a pharmacodynamic one.',
    intendedEffect:
      'Starve the γ-glutamyl carboxylase of its cofactor. Without reduced vitamin K, factors II, VII, IX and X — and proteins C and S — are synthesised without their γ-carboxyglutamate residues, so they cannot bind calcium, cannot assemble on phospholipid membranes, and do not work.',
    problemSolved:
      'The only oral anticoagulant for mechanical heart valves and antiphospholipid syndrome, where the direct oral anticoagulants have failed or are not recommended. Everywhere else it has been displaced, and the reasons are all consequences of its mechanism: a slow onset, a narrow therapeutic index, monitoring by INR, and interactions with diet, drugs and two separate genes.',
  },
  prototype: {
    drugKey: 'warfarin',
    name: 'Warfarin',
    smiles: WARFARIN,
    cid: 54678486,
    pharmacophoreSummary:
      'A 4-hydroxycoumarin with a phenyl and an acetonyl group on carbon 3. The bicyclic coumarin with its enol is the vitamin K mimic; the side chain is what turned a cattle poison into a drug. Note the single stereocentre — it carries more clinical weight than any other atom in the molecule.',
  },
  pieces: [
    {
      id: 'enol-hydroxyl',
      label: 'The 4-hydroxyl (the acidic enol)',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question:
        'Click the hydroxyl attached directly to the ring system — the group that makes this molecule an acid rather than a neutral lactone.',
      hint: 'An –OH on the aromatic ring, not part of the ketone side chain.',
      wrongClickNote: 'That is the 4-hydroxyl, the acidic enol of the coumarin.',
      explanation:
        'Conjugated with the lactone carbonyl, this hydroxyl is a vinylogous acid with a pKa around 5, so warfarin circulates as an anion. That anion is why it is 99 per cent bound to albumin — the warfarin complexes quoted here are with albumin, not with its enzyme.',
      whyItMustBeThere:
        'It is both the pharmacophore and the source of the interaction profile. Essentially all the drug in plasma is protein-bound, so anything that displaces it — or any fall in albumin — raises the free fraction sharply, and with a narrow therapeutic index that matters. It is also the feature that makes 4-hydroxycoumarins resemble the naphthoquinone of vitamin K closely enough to inhibit its reductase.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'VKORC1 — no residue named here, although structures with warfarin exist (PDB 6WV3). The warfarin complexes measured for this lesson are with albumin (for example PDB 8A9Q, R-warfarin with albumin and fatty acids).',
        theory:
          'An acidic enol conjugated into a bicyclic aromatic is a compact mimic of a quinone’s redox-active oxygen pattern, which is the usual explanation for how coumarins inhibit a vitamin K reductase. Here it is taught as a structural analogy; the lesson does not examine the VKORC1 structure.',
        breaksIf: 'The 4-hydroxyl is methylated or removed — anticoagulant activity is lost.',
      },
    },
    {
      id: 'lactone',
      label: 'The coumarin lactone',
      roleType: 'PD',
      smarts: '[#6](=[#8])[#8;R]',
      question: 'Click the lactone — the ester built into the ring.',
      hint: 'A C=O whose oxygen neighbour is part of the ring.',
      wrongClickNote: 'That is the lactone of the coumarin ring system.',
      explanation:
        'It completes the bicyclic coumarin and, by conjugating with the 4-hydroxyl, is what makes that hydroxyl acidic. The lactone and the enol together are the structural unit that mimics vitamin K.',
      whyItMustBeThere:
        'It is the half of the pharmacophore that cannot be varied: every clinically used vitamin K antagonist — warfarin, acenocoumarol, phenprocoumon — is a 4-hydroxycoumarin. The superwarfarin rodenticides such as brodifacoum are the same coumarin with much larger side chains, which is why they cause anticoagulation lasting months and are treated with vitamin K for weeks.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Not asserted — no residue is named.',
        theory:
          'When a whole bicyclic system is conserved across every member of a class while the substituents vary freely, the bicycle is the pharmacophore and the substituents are the pharmacokinetics. That pattern recurs throughout this project, from the quinazoline alpha-blockers to the 4-aminoquinazoline and dihydropyridine classes.',
        breaksIf: 'The lactone is hydrolysed, opening the ring and destroying the conjugation that acidifies the enol.',
      },
    },
    {
      id: 'acetonyl-side-chain',
      label: 'The acetonyl side chain (and the stereocentre)',
      roleType: 'PK',
      smarts: '[CH3][CX3](=O)[CH2]',
      question:
        'Click the ketone side chain. The carbon it hangs from is the single most clinically important atom in this molecule.',
      hint: 'A methyl and a C=O joined to a CH₂, on the carbon bearing the phenyl group.',
      wrongClickNote: 'That is the acetonyl side chain at C3.',
      explanation:
        'The carbon joining this chain, the phenyl and the coumarin is a stereocentre, and warfarin is given as a racemate. The two enantiomers are different drugs: S-warfarin is three to five times the more potent and is cleared by CYP2C9, while R-warfarin is cleared by CYP1A2 and CYP3A4.',
      whyItMustBeThere:
        'It is where almost all of warfarin’s pharmacology beyond the mechanism lives. CYP2C9 variants slow S-warfarin clearance, VKORC1 promoter variants alter target sensitivity, and between them the two genes explain much of the up-to-twenty-fold variation in dose requirement. Interactions are stereoselective too — anything inhibiting CYP2C9, such as metronidazole or fluconazole, hits the active enantiomer specifically and raises the INR much more than a non-selective interaction would.',
    },
    {
      id: 'aromatic-rings',
      label: 'The aromatic rings',
      roleType: 'CORE',
      smarts: 'c1ccccc1',
      question: 'Click the aromatic rings — both the pendant phenyl and the benzo ring of the coumarin.',
      hint: 'Two six-membered all-carbon aromatic rings.',
      wrongClickNote: 'Those are the two aromatic rings.',
      explanation:
        'The benzo ring is part of the coumarin bicycle; the pendant phenyl at C3 is a substituent added when warfarin was developed from dicoumarol, the compound that caused fatal bleeding in cattle eating spoiled sweet clover.',
      whyItMustBeThere:
        'Together they give the lipophilic bulk that makes warfarin orally absorbed and almost completely albumin-bound. The historical point is worth keeping: dicoumarol is two coumarins joined by a methylene, and warfarin is a single coumarin with a phenyl and a ketone — a natural toxin simplified into a drug, and then marketed first as a rodenticide and only afterwards as a medicine.',
    },
  ],
  relatives: [
    {
      drugKey: 'apixaban',
      name: 'Apixaban (what replaced it)',
      smiles: APIXABAN,
      changedSmarts: '[NX3;H2][CX3]=O',
      whatChanged:
        'A direct inhibitor of factor Xa itself, rather than an inhibitor of the enzyme that makes several factors functional.',
      whatItBuys:
        'The removal of nearly every practical problem. Warfarin acts indirectly, so its onset waits for existing carboxylated factors to be cleared — several days, with a transient procoagulant window as protein C falls first. Apixaban works within hours, needs no monitoring, has few dietary interactions and no CYP2C9 dependence. Warfarin survives only where the alternatives failed: mechanical valves and antiphospholipid syndrome.',
    },
    {
      drugKey: 'dabigatranetexilate',
      name: 'Dabigatran etexilate (the reversibility comparison)',
      smiles: DABIGATRAN_ETEXILATE,
      changedSmarts: '[CX3](=O)[OX2][CH2][CH2][CH2]',
      whatChanged: 'A direct thrombin inhibitor given as a double prodrug.',
      whatItBuys:
        'A contrast in how reversal works. Warfarin is reversed by giving back what it blocked — vitamin K, which takes hours because new factors must be synthesised — or immediately with prothrombin complex concentrate, which supplies the factors directly. Dabigatran has a specific antibody antidote. Understanding warfarin’s reversal requires understanding that the drug never touched a clotting factor, only their manufacture.',
    },
  ],
  transferCheck: {
    drugKey: 'warfarin',
    name: 'Warfarin',
    smiles: WARFARIN,
    prompt:
      'Warfarin’s dose varies up to twenty-fold between patients. Click the side chain whose attachment carbon is most responsible.',
    answerSmarts: '[CH3][CX3](=O)[CH2]',
    explanation:
      'The acetonyl group — and specifically the carbon it hangs from, which also carries the phenyl and the coumarin and is therefore a stereocentre. Warfarin is a racemate of two pharmacologically different drugs: S-warfarin is several times more potent and is cleared by CYP2C9, R-warfarin by CYP1A2 and CYP3A4. CYP2C9 variants slow clearance of the active enantiomer and VKORC1 variants change target sensitivity, and together they account for much of the dose variation. A single stereocentre, invisible in this flat drawing, driving the entire pharmacogenetics of the drug.',
    hint: 'A methyl, a carbonyl and a CH₂, attached at the carbon that also bears the benzene ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: human VKOR has been solved with S-warfarin (PDB 6WV3, 6WV4), phenindione (6WV6), chlorophacinone (6WV7) and brodifacoum (6WVH). The earlier statement that no warfarin-bound VKORC1 structure exists was wrong. The lesson still names no VKORC1 residue and measures warfarin only against albumin (8A9Q, 2BXD, 1H9Z).',
    'That 4-hydroxycoumarins inhibit VKORC1 by mimicking the naphthoquinone of vitamin K is a structural analogy offered as such, not a demonstrated binding mode.',
    'Checked 2026-12-16: PARTIAL against the warfarin sodium FDA label (openFDA, 2025) and PubChem. VERIFIED: about 99% of the drug is bound to plasma proteins (the label says plasma proteins; albumin specifically is not stated in the text retrieved); dose depends on CYP2C9 and VKORC1 genotype; PubChem Dissociation Constants for warfarin (CID 54678486) lists 5.0 (and 5.87), supporting a pKa around 5. NOT FOUND in the label text retrieved: the three-to-five-fold greater potency of S-warfarin and the CYP2C9 versus CYP1A2/CYP3A4 enantiomer split; these remain standard-reference statements without a citation here.',
    'Checked 2026-12-15: the "up to twenty-fold" inter-individual dose variability is stated in Medical Genetics Summaries, "Warfarin Therapy and VKORC1 and CYP Genotype" (PMID 28520347), and the FDA warfarin label lists CYP2C9 and VKORC1 genotype as determinants of dose. The share of that variation the two genes explain was not checked, and the lesson no longer quotes a figure for it.',
    'The transient procoagulant window from early protein C depletion, the delayed onset while carboxylated factors clear, and the reversal strategies are standard clinical teaching repeated here without citation.',
    'The dicoumarol and sweet clover history, and the superwarfarin rodenticides having much longer durations, are standard history stated without a source.',
    'Acenocoumarol and phenprocoumon are named as other 4-hydroxycoumarins but are not in this module’s drug list.',
    'Checked 2026-12-16: VERIFIED against PubChem: warfarin CID 54678486 has 1 undefined stereocentre (racemate), as stated. Earlier note retained: Warfarin is drawn FLAT. Its single stereocentre is the subject of the transfer check and of most of the lesson’s clinical content, and it cannot be seen in the depiction — the lesson says so explicitly rather than asking the student to infer it.',
  ],
  alsoSee: ['factor_xa_inhibitors', 'direct_thrombin_inhibitors'],
};
