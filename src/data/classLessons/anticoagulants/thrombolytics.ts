import type { ClassLesson } from '../../../types/classLesson';

// The five thrombolytics are recombinant or purified PROTEINS. This lesson is
// deliberately structure-free: no SMILES, no SMARTS, no clickable canvas — the
// pieces teach the domain architecture through reveal-only steps, so nothing is
// ever presented as a small-molecule structure of a protein. See
// docs/superpowers/specs/2026-12-10-guided-learning-class-lessons-design.md §8.2.
// Numbering facts verified against UniProt on 2026-12-13:
//   P00750 CHAIN 36..562 — mature t-PA is 527 residues.
//   P00747 SITE 580..581 "Cleavage; by plasminogen activators PLAU and PLAT" —
//     Arg580-Val581 in precursor numbering, i.e. Arg561-Val562 in the mature-
//     plasminogen numbering this lesson quotes.
export const THROMBOLYTICS_LESSON: ClassLesson = {
  classId: 'thrombolytics',
  title: 'Thrombolytics (Plasminogen Activators)',
  status: 'authored',
  reviewStatus: 'draft',
  structureFree: true,
  goal: {
    target:
      'Fibrin-bound plasminogen on the surface of an established thrombus — a zymogen awaiting one cleavage.',
    intendedEffect:
      'Convert fibrin-bound plasminogen to plasmin, which then digests the fibrin mesh of the clot from within. The clinical problem is minutes: reopen the artery before downstream tissue dies.',
    problemSolved:
      'Occlusive thrombus in acute myocardial infarction, ischaemic stroke (within the therapeutic window) and massive pulmonary embolism — where anticoagulation only stops growth and something must actively dissolve what is already there.',
  },
  prototype: {
    drugKey: 'alteplase',
    name: 'Alteplase (rh-tPA)',
    smiles: '',
    pharmacophoreSummary:
      'A 527-residue recombinant protein — mature human tissue plasminogen activator (UniProt P00750, chain 36-562): a finger domain, an EGF-like domain, two kringles and a trypsin-like protease domain. No structure is drawn for this class: the drug and its target are both proteins.',
  },
  pieces: [
    {
      id: 'fibrin-binding',
      label: 'The finger and kringle-2 domains (the clot anchors)',
      roleType: 'PD',
      smarts: '',
      question:
        'Alteplase is not a general anticoagulant — it works on the clot, not on the circulation. Which part of the protein delivers that selectivity? Commit to an answer, then reveal.',
      hint: 'Two of the five domains exist to grip one surface: the clot.',
      wrongClickNote:
        'The finger and kringle-2 domains are the clot anchors; everything else in the protein acts wherever they land it.',
      explanation:
        'The finger domain binds fibrin fast, and kringle-2 is a lysine-binding module that grips the lysine residues fibrin exposes — the same lysines plasminogen itself uses. Together they concentrate the activator on the clot surface, so plasmin is generated where it is needed instead of everywhere.',
      whyItMustBeThere:
        'This is the fibrin specificity of the whole class. Delete the anchors and the protease still cuts plasminogen — but in the circulation, digesting fibrinogen as well as clot. Reteplase, which ships without the finger domain, pays exactly that price: lower fibrin affinity, deeper clot penetration, and more systemic fibrinogen breakdown.',
    },
    {
      id: 'catalytic-domain',
      label: 'The trypsin-like protease domain (the cleaver)',
      roleType: 'PD',
      smarts: '',
      question:
        'Binding decides where the drug works — which domain decides what it does? Name it, and name the bond it cuts, before revealing.',
      hint: 'Every serine protease family has the same three residues doing the same job.',
      wrongClickNote:
        'The protease domain is the business end; the four other domains only aim it.',
      explanation:
        'The catalytic domain carries the Ser-His-Asp charge-relay triad of a trypsin-like serine protease and cleaves plasminogen between Arg561 and Val562 (mature-plasminogen numbering; Arg580-Val581 in UniProt P00747 precursor numbering). One cut converts the zymogen to plasmin, and plasmin — not the drug — dissolves the fibrin.',
      whyItMustBeThere:
        'Cleavage is the therapeutic act, so anything that inhibits the cleaver inhibits the drug. PAI-1 docks onto this domain and neutralises the activator; tenecteplase replaces the basic 296-299 patch that PAI-1 grips with four alanines, which is where its ~80-fold PAI-1 resistance comes from.',
    },
    {
      id: 'clearance-handles',
      label: 'The EGF domain and glycans (the liver handles)',
      roleType: 'PK',
      smarts: '',
      question:
        'Alteplase must run as a continuous infusion rather than a bolus. Which parts of the protein impose that, and what reads them?',
      hint: 'The liver recognises a growth-factor-like domain and the sugar chains, and clears what it recognises.',
      wrongClickNote:
        'The EGF-like domain and the N-linked glycans are the clearance handles; the protease is what they are carrying.',
      explanation:
        'Hepatic receptors read the EGF-like domain and the carbohydrate chains and clear t-PA within minutes — an initial half-life of roughly 3-5 minutes, too short to bolus. Reteplase, made unglycosylated in E. coli with no EGF domain, survives about 14-18 minutes; tenecteplase re-engineers two glycosylation sites to stretch the half-life to 20-24 minutes.',
      whyItMustBeThere:
        'The half-life sets the regimen, and the regimen is the clinical difference between the members of this class: a continuous infusion (alteplase), a double bolus 30 minutes apart (reteplase) or one weight-based bolus given over about five seconds (tenecteplase). In the ambulance, that last one is the whole point of the engineering.',
    },
  ],
  relatives: [
    {
      drugKey: 'reteplase',
      name: 'Reteplase (the deletion mutant)',
      smiles: '',
      whatChanged:
        'A shorter recombinant protein: finger, EGF and kringle-1 deleted, leaving kringle-2 and the protease, expressed unglycosylated in E. coli.',
      whatItBuys:
        'A 14-18 minute half-life and convenient double-bolus dosing. The cost is lower fibrin affinity: it penetrates clots more deeply but activates circulating plasminogen more readily than alteplase, so fibrinogen falls further.',
    },
    {
      drugKey: 'tenecteplase',
      name: 'Tenecteplase (the point-mutation variant)',
      smiles: '',
      whatChanged:
        'Alteplase with three engineered changes: T103N adds a glycosylation site, N117Q removes a high-mannose one, and the Lys-His-Arg-Arg 296-299 patch becomes four alanines.',
      whatItBuys:
        'A 20-24 minute initial-phase half-life, roughly 80-fold resistance to PAI-1 and about 15-fold higher fibrin specificity — enough for a single weight-based IV bolus over about five seconds, with less systemic fibrinogen depletion.',
    },
    {
      drugKey: 'streptokinase',
      name: 'Streptokinase (the bacterial one)',
      smiles: '',
      whatChanged:
        'Not a human enzyme at all: a 47 kDa protein from group C streptococci with no proteolytic activity of its own.',
      whatItBuys:
        'The cheapest of the class, by a mechanism no other member shares: it binds plasminogen 1:1 and twists the zymogen into an active conformation, which then activates further plasminogen. It is non-fibrin-specific and highly antigenic — neutralising antibodies make readministration within 6-12 months ineffective and allergic, so it is a single-course drug.',
    },
    {
      drugKey: 'urokinase',
      name: 'Urokinase (the direct human enzyme)',
      smiles: '',
      whatChanged:
        'A human two-chain serine protease (uPA) isolated from renal cells or urine — the plasminogen activator the body itself uses to clear fibrin deposits.',
      whatItBuys:
        'Direct cleavage of plasminogen with no cofactor complex, and being a human protein it is non-antigenic and can be readministered freely. It is not fibrin-specific, digesting circulating fibrinogen along with clot, which is the price of the simplicity.',
    },
  ],
  transferCheck: {
    drugKey: 'streptokinase',
    name: 'Streptokinase vs urokinase — readministration',
    smiles: '',
    prompt:
      'Streptokinase should not be readministered after a previous course, because antibodies appear within days and persist for years; urokinase can be given again. Explain why, in terms of what each protein is. Commit to your answer, then reveal.',
    answerSmarts: '',
    explanation:
      'Because streptokinase is bacterial and urokinase is human. A group C streptococcal protein is a foreign antigen: the first course raises neutralising antibodies, from about four days onward and persisting for years in many patients, that can blunt its effect and carry allergic risk, so repeat courses are not recommended. Urokinase is a human enzyme — the immune system has no reason to respond to it, so repeat dosing is safe. The lesson is that with protein drugs, the origin of the sequence is a pharmacokinetic property.',
    hint: 'One of these proteins your immune system has never seen before.',
  },
  flaggedClaims: [
    'Checked 2026-12-15: UniProt P00750 annotates chain 36-562 (527 residues) with Fibronectin type-I 39-81, EGF-like 82-120, Kringle 1 127-208, Kringle 2 215-296 and Peptidase S1 311-561, which confirms the finger-EGF-kringle-kringle-protease composition. The role assigned to each domain remains the standard description from the module content.',
    'Checked 2026-12-16: VERIFIED against UniProt P00747: SITE 580-581 \'Cleavage; by plasminogen activators PLAU and PLAT\'; residues 580 and 581 are Arg and Val; the signal peptide is residues 1-19 (chain starts at 20), so mature numbering is Arg561-Val562 and the lesson\'s mature/precursor statement is right; plasmin heavy chain is 97-580 and light chain 581-810. Earlier note retained: The plasminogen cleavage is verified from UniProt P00747 (SITE 580..581, "cleavage; by plasminogen activators PLAU and PLAT"), quoted in mature-plasminogen numbering with the precursor number stated; the older Arg560-Val561 convention seen in some course material is one lower and is not used here.',
    'Checked 2026-12-15 against Clin Pharmacokinet 2002;41:1229 (PMID 12452736): tenecteplase half-life 22 min versus 3.5 min for alteplase (initial disposition phase), ~80-fold PAI-1 resistance, ~15-fold fibrin specificity. The current TNKase label gives a biphasic profile with a terminal half-life of 90-130 min, so the lesson\u2019s half-lives are initial-phase values. Reteplase 14-18 min, the dosing regimens and the single-bolus rationale are carried over from the existing module content and were not re-checked against labels or publications.',
    'The hepatic clearance account — mannose/galactose-type receptors reading the EGF-like domain and the glycans — is the standard mechanism description from the module content; the receptor identities were not independently verified.',
    'Checked 2026-12-15: antistreptokinase antibodies rise from about 4 days after a first dose and persist for at least 4 years in up to 50% of patients, and readministration is not recommended from 4 days after a first dose (Drug Saf 1995;13:76, PMID 7576266). The lesson therefore no longer quotes a 6-12 month window. That urokinase can be repeated freely was not checked.',
    'This lesson teaches no structure on purpose (structureFree): every member is a protein. Should a future worker add a depiction, it must be an honestly labelled fragment or model, never a small molecule presented as the drug — the stand-in tripeptides removed in c73f631 were exactly that.',
  ],
  alsoSee: ['direct_thrombin_inhibitors', 'factor_xa_inhibitors'],
};
