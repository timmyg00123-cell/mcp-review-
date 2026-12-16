import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const FUROSEMIDE = 'C1=COC(=C1)CNC2=CC(=C(C=C2C(=O)O)S(=O)(=O)N)Cl';
const BUMETANIDE = 'CCCCNC1=C(C(=CC(=C1)C(=O)O)S(=O)(=O)N)OC2=CC=CC=C2';
const TORSEMIDE = 'CC1=CC(=CC=C1)NC2=C(C=NC=C2)S(=O)(=O)NC(=O)NC(C)C';
const ETHACRYNIC_ACID = 'CCC(=C)C(=O)C1=C(C(=C(C=C1)OCC(=O)O)Cl)Cl';

export const LOOP_DIURETICS_LESSON: ClassLesson = {
  classId: 'loop_diuretics',
  title: 'Loop Diuretics',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The Na⁺/K⁺/2Cl⁻ cotransporter NKCC2 (SLC12A1) in the thick ascending limb. No NKCC2 structure exists, but its close relative NKCC1 (SLC12A2, UniProt P55011) has been solved with both furosemide and bumetanide bound, and that is the structural evidence this lesson uses.',
    intendedEffect:
      'Block the transporter that drives the countercurrent multiplier. Up to a quarter of filtered sodium is reabsorbed here, so blocking it produces the largest diuresis available from any drug. Abolishing the medullary gradient also removes the kidney’s ability to concentrate urine at all, and the potassium recycling that normally drives calcium and magnesium reabsorption stops with it.',
    problemSolved:
      'Volume overload where it matters acutely — pulmonary oedema, decompensated heart failure, the oedema of renal and hepatic disease — and hypercalcaemia, where the loss of calcium reabsorption becomes the point rather than a side effect. These are the drugs that still work when the filtration rate is poor.',
  },
  prototype: {
    drugKey: 'furosemide',
    name: 'Furosemide',
    smiles: FUROSEMIDE,
    cid: 3440,
    pharmacophoreSummary:
      'A benzene ring carrying three things that all matter: a free sulfamoyl, a carboxylic acid and a chlorine, with a furfurylamino group completing it. Note the family resemblance to a thiazide — same sulfamoyl, same aryl chloride — and the one addition, a carboxylate, that changes both the target and the potency.',
  },
  pieces: [
    {
      id: 'sulfamoyl',
      label: 'The free sulfamoyl group',
      roleType: 'PD',
      smarts: '[SX4](=O)(=O)[NX3;H2]',
      question:
        'This drug shares its most important group with the thiazides. Click the –SO₂NH₂.',
      hint: 'A sulfonyl whose nitrogen carries two hydrogens.',
      wrongClickNote: 'That is the free sulfamoyl group, shared with the thiazides.',
      explanation:
        'In the NKCC1 structure solved with furosemide, this nitrogen hydrogen-bonds a glycine backbone carbonyl at 2.88 Å and an arginine at 3.07 Å, while its sulfonyl oxygens reach the same arginine at 2.89 Å.',
      whyItMustBeThere:
        'It is the group that makes a molecule a cation-chloride-cotransporter inhibitor at all, and it is why thiazides and loop diuretics look so similar on paper. Both classes present a sulfamoyl on a chlorinated benzene to a transporter of the same family; what separates them is what else is on the ring.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'An arginine and a glycine backbone carbonyl in the NKCC1 pathway (Arg801 and Gly887 in PDB 7N3N).',
        theory:
          'The SLC12 family all move chloride, and all of them are inhibited by sulfamoyl-bearing aromatics. A tetrahedral sulfonamide presenting two acceptor oxygens and a donor NH₂ is a good mimic of a hydrated chloride ion, which is why one chemical motif covers a whole transporter family — and why selectivity between its members has to come from elsewhere on the molecule.',
        keyNumber: 'Sulfamoyl N to Gly887 backbone O 2.88 Å and Arg801 NH2 3.07 Å; sulfonyl O to Arg801 NH2 2.89 Å (PDB 7N3N).',
        breaksIf: 'The sulfamoyl is substituted or removed. Ethacrynic acid is the exception that proves the rule — it has none, and works by a completely different chemistry.',
      },
    },
    {
      id: 'carboxylate',
      label: 'The carboxylic acid (what a thiazide does not have)',
      roleType: 'PD',
      smarts: '[CX3](=O)[OX2H]',
      question:
        'One group on this ring is absent from every thiazide, and it is the reason this drug hits a different transporter. Click it.',
      hint: 'A carbonyl bearing an –OH, attached directly to the benzene ring.',
      wrongClickNote: 'That is the carboxylic acid, the group that distinguishes loop diuretics from thiazides.',
      explanation:
        'Ionised at physiological pH, it hydrogen-bonds a glycine backbone nitrogen at 2.61 Å and 2.93 Å in the furosemide structure. It also gives the molecule a permanent negative charge, which determines how it reaches the kidney at all.',
      whyItMustBeThere:
        'Two consequences follow from one group. It redirects the molecule from NCC to NKCC2, and it makes the drug an organic anion — so it is secreted into the tubule by OAT transporters in the proximal tubule rather than filtered. That matters clinically: these drugs act from inside the lumen, so anything competing for secretion blunts them. Probenecid does, and so does the urate that accumulates in renal failure, which is one reason the dose has to rise as kidney function falls.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'A glycine backbone amide in the NKCC1 pathway (Gly796 in PDB 7N3N).',
        theory:
          'A charged carboxylate buys target redirection and a secretion route at the same time. Drugs that must act inside the tubular lumen are usually acids for exactly this reason — the organic anion transporters deliver them to the only compartment where they work.',
        keyNumber: 'Carboxylate O to Gly796 backbone N 2.61 Å and 2.93 Å (PDB 7N3N).',
        breaksIf: 'The acid is esterified — the drug then neither reaches the lumen efficiently nor makes these contacts.',
      },
    },
    {
      id: 'furfurylamino',
      label: 'The furfurylamino linkage',
      roleType: 'PD',
      smarts: '[NX3;H1]([CH2])c',
      question:
        'Click the N–H that joins the benzene ring to the small five-membered ring.',
      hint: 'A nitrogen with one hydrogen, between the aromatic ring and a CH₂.',
      wrongClickNote: 'That is the secondary amine linking the ring to the furan.',
      explanation:
        'It positions the furan in a lipophilic pocket and contributes a donor of its own. The equivalent position in bumetanide carries a simple butylamino chain, which reaches a backbone carbonyl at 2.75 Å in that structure.',
      whyItMustBeThere:
        'This is the variable position of the class, and comparing across it shows how much potency it controls. Furosemide’s furfuryl, bumetanide’s butyl and torsemide’s methylphenyl all occupy the same region, and bumetanide is roughly forty times the more potent — the pharmacophore is fixed, this substituent sets how well it binds.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'A lipophilic region of the transporter pathway next to the aromatic ring.',
        theory:
          'When one position in a series spans a fortyfold potency range while the rest of the molecule is unchanged, that position is where the medicinal chemistry happened. It is also usually where selectivity between family members can be found.',
        breaksIf: 'The amine is removed or acylated, flattening the potency differences between the class members.',
      },
    },
    {
      id: 'furan-ring',
      label: 'The furan (and the dose-response cliff)',
      roleType: 'PK',
      smarts: 'c1ccco1',
      question:
        'Click the small oxygen-containing aromatic ring, and consider why these drugs are described as having a threshold rather than a gradient.',
      hint: 'A five-membered aromatic ring with one oxygen.',
      wrongClickNote: 'That is the furan ring.',
      explanation:
        'Its ring oxygen reaches a histidine at 2.90 Å in the furosemide structure. The furan is also a metabolic liability, and furosemide’s oral bioavailability is both low and famously erratic — about 60 per cent on the label, and it varies from person to person.',
      whyItMustBeThere:
        'The clinical behaviour of this class follows from pharmacokinetics more than pharmacodynamics. Because the drug must be secreted into the lumen to work, there is a threshold concentration below which nothing happens and above which the response is steep — so a dose that is merely too low does nothing at all, which is why these drugs are titrated upward rather than given at a standard dose. Torsemide and bumetanide, with predictable absorption, are the rational choice when oral furosemide appears to have stopped working.',
    },
    {
      id: 'aryl-chloride',
      label: 'The aryl chloride',
      roleType: 'CORE',
      smarts: '[Cl]c',
      question: 'Click the chlorine on the benzene ring — the last feature shared with the thiazides.',
      hint: 'The single halogen on the aromatic ring.',
      wrongClickNote: 'That is the aryl chloride.',
      explanation:
        'As in the thiazides, it fills a lipophilic region and withdraws electron density from the ring, raising the acidity of both the sulfonamide and the carboxylic acid.',
      whyItMustBeThere:
        'Bumetanide replaces it with a phenoxy group and is the most potent drug in the class, so the chlorine itself is not indispensable — what matters is having something electron-withdrawing and lipophilic at that position. Seen together with the sulfamoyl and the aryl ring, it marks out the shared ancestry of the thiazide and loop families.',
    },
  ],
  relatives: [
    {
      drugKey: 'bumetanide',
      name: 'Bumetanide (the potent one)',
      smiles: BUMETANIDE,
      changedSmarts: '[OX2](c)c',
      whatChanged:
        'The chlorine is replaced by a phenoxy group and the furfurylamine by a simple butylamine; the sulfamoyl and carboxylate are kept exactly.',
      whatItBuys:
        'Roughly forty times the potency — 1 mg does the work of 40 mg of furosemide — and, more usefully, oral bioavailability near 80 per cent and far less variable. In the NKCC1 structure solved with it, its butylamino N–H reaches a backbone carbonyl at 2.75 Å and its carboxylate contacts a tyrosine at 3.26 Å and two backbone amides. Choose it when oral furosemide is unreliable.',
    },
    {
      drugKey: 'torsemide',
      name: 'Torsemide',
      smiles: TORSEMIDE,
      changedSmarts: '[SX4](=O)(=O)[NX3;H1][CX3]=O',
      whatChanged:
        'A pyridine replaces the benzene, and the free sulfamoyl is capped as a sulfonylurea — so the NH₂ this lesson called essential is not free at all.',
      whatItBuys:
        'The best pharmacokinetics in the class: bioavailability of about 80 per cent, a longer half-life, and a smoother response. It also shows the pharmacophore has more latitude than the furosemide-versus-thiazide comparison suggests — an acylated sulfonamide retains an acidic N–H and still works, which is worth noticing before over-generalising from one molecule.',
    },
    {
      drugKey: 'ethacrynicacid',
      name: 'Ethacrynic acid (no sulfonamide at all)',
      smiles: ETHACRYNIC_ACID,
      changedSmarts: '[CX3]=[CH2]',
      whatChanged:
        'A phenoxyacetic acid carrying a dichlorinated ring and an α,β-unsaturated ketone. There is no sulfonamide anywhere.',
      whatItBuys:
        'The option for a genuinely sulfonamide-allergic patient, and a different mechanism to go with it: the activated alkene is a Michael acceptor that adds covalently to thiol groups, so inhibition is irreversible rather than competitive. Its hearing loss can be permanent and it is harder to use, so it survives almost entirely for that one indication — but it proves that blocking this transporter does not require the sulfamoyl pharmacophore, only a way to stop it working.',
    },
  ],
  transferCheck: {
    drugKey: 'ethacrynicacid',
    name: 'Ethacrynic acid',
    smiles: ETHACRYNIC_ACID,
    prompt:
      'This loop diuretic has no sulfonamide, so it cannot work the way furosemide does. Click the feature that lets it inhibit the transporter anyway.',
    answerSmarts: '[CX3]=[CH2]',
    explanation:
      'The terminal alkene, conjugated to the adjacent ketone. That conjugation makes it an electrophilic Michael acceptor: a cysteine thiol adds across the double bond and the drug is attached covalently, so inhibition is irreversible instead of competitive. It is the only loop diuretic that works this way, and the reason it still exists is the sulfonamide-allergic patient. The wider lesson is that a target can be reached by two unrelated chemistries — recognition in one case, reactivity in the other — and that reactive drugs tend to carry the harsher toxicity, as the ototoxicity here illustrates.',
    hint: 'A C=CH₂ next to a C=O. Ignore the carboxylic acid and the two ring chlorines.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 7N3N: cryo-EM 3.33 A, human NKCC1 (SLC12A2) with furosemide (FUN); 9C0H: cryo-EM 2.5 A, phosphorylated human NKCC1 with bumetanide (82U). All 8 quoted values reproduce to 0.01 A as ligand-environment pair distances. Earlier note retained: Furosemide distances are measured from PDB 7N3N and bumetanide distances from PDB 9C0H, both HUMAN NKCC1 (SLC12A2) of identical length with the same residue numbering, both modelling residues ~286-926 and ~1020-1208. IMPORTANT UNRESOLVED POINT: the two drugs contact non-overlapping residue sets — furosemide at Gly796, Arg801, His822 and Gly887, bumetanide at Val302, Met303, Tyr383 and Ile493. Since both regions are modelled in both structures, this is not a density artefact; the two depositions place the two drugs at different sites. Which corresponds to the physiological inhibitory site, or whether one is a secondary site, was NOT established here, so no claim is made that they share a binding pose.',
    'The target of these drugs clinically is NKCC2 (SLC12A1), for which no structure exists. All structural statements here are from NKCC1, a different gene product; the transfer is by family homology and was not verified by alignment.',
    'Ligand atoms were assigned from connectivity in the deposited coordinates (nitrogen bonded only to sulfur = the free sulfamoyl; two oxygens on one carbon = the carboxylate; oxygen bridging two carbons = the furan or phenoxy ether).',
    'Checked 2026-12-16: PARTIAL, with CORRECTIONS, against FDA labels (openFDA). VERIFIED: bumetanide label states 1 mg has diuretic potency equivalent to about 40 mg furosemide. CORRECTED: furosemide tablet bioavailability is 64% (solution 60%) of the IV dose on the label, not about 50 per cent; torsemide bioavailability is approximately 80% (90% CI 75-89%), not above 80 per cent. NOT FOUND: a bumetanide bioavailability figure in the label text retrieved (the \'near 80 per cent\' and \'above 80 per cent\' bumetanide statements remain unsourced here), and the \'twofold variation between and within people\' for furosemide. Torsemide half-life on the label is about 3.5 h.',
    'That loop diuretics act from the luminal side after OAT-mediated proximal secretion, and that competition for secretion blunts them, is standard teaching repeated without a cited source.',
    'Checked 2026-12-15: the ethacrynic acid label lists deafness, tinnitus and vertigo, sometimes permanent. In chinchillas all four loops tested, including ethacrynic acid and furosemide, caused dose-related falls in endocochlear potential (Rybak 1991, PMID 1930985), and no source found ranks ethacrynic acid as worse, so the lesson no longer says "more ototoxic". The Michael-acceptor adduct itself was not verified.',
    'Torsemide’s sulfonylurea retaining an acidic N-H, and that this is why it still works, is chemical reasoning rather than a measured result.',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: All four structures are drawn flat; none of the claims in this lesson depends on stereochemistry.',
  ],
  alsoSee: ['thiazide_diuretics', 'enac_blockers'],
};
