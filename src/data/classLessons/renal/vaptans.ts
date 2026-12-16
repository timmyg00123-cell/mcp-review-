import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const TOLVAPTAN = 'CC1=CC=CC=C1C(=O)NC2=CC(=C(C=C2)C(=O)N3CCCC(C4=C3C=CC(=C4)Cl)O)C';
const CONIVAPTAN = 'CC1=NC2=C(N1)CCN(C3=CC=CC=C32)C(=O)C4=CC=C(C=C4)NC(=O)C5=CC=CC=C5C6=CC=CC=C6';

export const VAPTANS_LESSON: ClassLesson = {
  classId: 'vaptans',
  title: 'Vasopressin Receptor Antagonists (Vaptans)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The V2 vasopressin receptor (UniProt P30518) on the basolateral membrane of collecting duct principal cells — the receptor that, when occupied, puts aquaporin-2 into the apical membrane. Blocking it leaves the duct impermeable to water.',
    intendedEffect:
      'Excrete water without excreting solute. Because aquaporin-2 never reaches the membrane, water stays in the lumen while sodium handling is untouched, so the urine is dilute and the plasma sodium rises. This is aquaresis rather than diuresis, and it is the only drug class that does it.',
    problemSolved:
      'Hyponatraemia with too much water rather than too little salt — SIADH, and the dilutional hyponatraemia of heart failure and cirrhosis. Tolvaptan also slows cyst growth in autosomal dominant polycystic kidney disease, a quite separate use that turns on cyclic AMP rather than water. The constraint is correcting sodium too fast, which risks osmotic demyelination, so treatment starts in hospital.',
  },
  prototype: {
    drugKey: 'tolvaptan',
    name: 'Tolvaptan',
    smiles: TOLVAPTAN,
    cid: 216237,
    pharmacophoreSummary:
      'A benzazepine — a seven-membered nitrogen ring fused to benzene — carrying a chlorine and a hydroxyl, with its ring nitrogen acylated by a benzoyl that itself carries a methylbenzamide. Two amides in a row give the molecule its characteristic bent shape. Nothing about it resembles the peptide it displaces.',
  },
  pieces: [
    {
      id: 'benzazepine-nitrogen',
      label: 'The acylated benzazepine nitrogen (the hinge)',
      roleType: 'PD',
      smarts: '[NX3;H0]',
      question:
        'Two nitrogens sit in this molecule. Click the one that carries no hydrogen — the junction between the fused ring system and everything else.',
      hint: 'The nitrogen inside the seven-membered ring, bonded to three carbons and no hydrogen.',
      wrongClickNote: 'That is the acylated benzazepine nitrogen.',
      explanation:
        'Acylating this ring nitrogen locks the amide roughly perpendicular to the benzazepine, which is what gives tolvaptan its bent, L-shaped conformation. In the V2 co-structure the whole assembly occupies the orthosteric pocket, with contacts including a glutamine at 2.85 Å and a lysine at 3.26 Å.',
      whyItMustBeThere:
        'Every vaptan is built this way — a fused azepine or azepinoindole whose ring nitrogen is acylated by an aroyl group. The bend is the pharmacophore: it lets one small molecule fill a pocket evolved for a cyclic nonapeptide, occupying the space the peptide’s ring and tail occupy without reproducing any of its chemistry.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The orthosteric pocket of V2, lined in the co-structure by Gln92, Lys116, Gln119, Met120, Met123, Gln174, Phe178, Tyr205 and Val206.',
        theory:
          'Displacing a peptide with a small molecule rarely means mimicking it. Peptide receptors have large pockets with several subsites, and a rigid bent scaffold that happens to fill two of them can outcompete the natural ligand while sharing none of its functional groups. A hinge locked by acylation is one cheap way to buy that rigidity.',
        keyNumber: 'Gln174 NE2 2.85 Å and Lys116 NZ 3.26 Å to a tolvaptan amide oxygen; Gln92 OE1 3.44 Å to its anilide nitrogen (PDB 9UVY).',
        breaksIf: 'The ring nitrogen is left unacylated, or the seven-membered ring contracted to a six, which flattens the bend.',
      },
    },
    {
      id: 'benzazepine-hydroxyl',
      label: 'The benzazepine hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4]',
      question: 'Click the single hydroxyl, on the saturated part of the seven-membered ring.',
      hint: 'An –OH on a ring carbon, not on an aromatic ring.',
      wrongClickNote: 'That is the benzazepine hydroxyl.',
      explanation:
        'A hydrogen-bond donor and acceptor on an otherwise very lipophilic molecule, and the site at which tolvaptan is oxidised and conjugated. It is also tolvaptan’s only hydroxyl — the rest of the molecule is hydrocarbon, amide and chlorine.',
      whyItMustBeThere:
        'It is the polarity budget of the whole molecule. Tolvaptan is a large, flat, greasy antagonist, and this group is the concession to solubility and to a polar contact in the pocket. It is also the handle for CYP3A4, which matters because tolvaptan is a CYP3A4 substrate with liver-injury warnings (a boxed one on the kidney-disease product), and strong inhibitors raise exposure substantially.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'A polar residue of the V2 pocket; the co-structure places a glutamine oxygen 2.67 Å from a tolvaptan oxygen.',
        theory:
          'A single polar group on a lipophilic antagonist usually does double duty as a binding contact and as the metabolic soft spot, because both the receptor and the oxidising enzyme are looking for the same thing — the one site that is not hydrocarbon.',
        keyNumber: 'A tolvaptan oxygen to a glutamine OE1 at 2.67 Å (PDB 9UVY).',
        breaksIf: 'The hydroxyl is removed or capped, costing a contact and redirecting metabolism elsewhere.',
      },
    },
    {
      id: 'anilide-nh',
      label: 'The anilide N–H',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX3]=O)c',
      question:
        'Click the other nitrogen — the one with a hydrogen, joining the two aromatic halves through a C=O.',
      hint: 'An N–H between a carbonyl and a benzene ring.',
      wrongClickNote: 'That is the anilide N–H linking the two aryl systems.',
      explanation:
        'It contributes a hydrogen-bond donor and, more importantly, holds the 2-methylbenzamide arm at a fixed angle to the rest of the molecule. Its nitrogen lies 3.44 Å from a pocket glutamine in the co-structure.',
      whyItMustBeThere:
        'Together with the acylated ring nitrogen it produces the two-bend geometry the class depends on. Conivaptan uses the same device — an acylated azepinoindole plus an anilide to a biphenyl — so the arrangement, not the particular rings, is what the two drugs share.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Gln92 of V2, 3.44 Å from the anilide nitrogen in the co-structure (PDB 9UVY).',
        theory:
          'An anilide is a rigid, planar, directional linker: conjugation into the ring restricts rotation, so the two halves of a molecule are held at a defined dihedral. For filling a large peptide pocket, controlling that angle matters more than the linker making any contact of its own.',
        breaksIf: 'The amide is N-methylated, losing the donor and freeing the rotation.',
      },
    },
    {
      id: 'aryl-chloride',
      label: 'The aryl chloride',
      roleType: 'PK',
      smarts: '[Cl]c',
      question: 'Click the chlorine on the fused aromatic ring.',
      hint: 'The only halogen in the molecule.',
      wrongClickNote: 'That is the aryl chloride on the benzazepine.',
      explanation:
        'Lipophilic bulk filling a hydrophobic subsite, and a block on metabolism at that ring position. Tolvaptan is highly protein-bound and poorly water-soluble, and this chlorine is part of why.',
      whyItMustBeThere:
        'It buys receptor affinity and costs solubility, and the balance explains the dosing. Tolvaptan is given orally once daily for chronic use; conivaptan, more polar in its own way but still difficult, is intravenous only. The same lipophilicity that makes these molecules good antagonists of a peptide receptor makes them awkward drugs.',
    },
  ],
  relatives: [
    {
      drugKey: 'conivaptan',
      name: 'Conivaptan (the non-selective one)',
      smiles: CONIVAPTAN,
      changedSmarts: 'c1ccccc1-c1ccccc1',
      whatChanged:
        'The benzazepine becomes a benzazepino-imidazole, and the methylbenzamide arm becomes a biphenyl carboxamide — a bigger, flatter, more lipophilic tail.',
      whatItBuys:
        'Blockade of V1a as well as V2, and the consequences of that. V1a antagonism adds vasodilatation, which is unhelpful in cirrhosis where it worsens splanchnic pooling. Conivaptan is also a potent CYP3A4 inhibitor, so it interacts with a great deal, and it is given intravenously for no more than four days. Tolvaptan’s V2 selectivity is the reason it, and not conivaptan, became the long-term drug.',
    },
    {
      drugKey: 'vasopressin',
      name: 'Vasopressin (the ligand being displaced)',
      smiles:
        'C1CC(N(C1)C(=O)C2CSSCC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)N2)CC(=O)N)CCC(=O)N)CC3=CC=CC=C3)CC4=CC=C(C=C4)O)N)C(=O)NC(CCCN=C(N)N)C(=O)NCC(=O)N',
      changedSmarts: '[SX2][SX2]',
      whatChanged:
        'A cyclic nonapeptide closed by a disulfide — forty-six carbons of peptide against tolvaptan’s twenty-six of aryl and amide. There is no structural relationship at all.',
      whatItBuys:
        'The comparison that defines the class. Vasopressin grips V2 through a disulfide-closed ring, a tyrosine phenol and an arginine side chain; tolvaptan reproduces none of that and still outcompetes it, by filling the same pocket with a rigid bent hydrocarbon scaffold. Occupying a site and mimicking a ligand are different achievements, and only the first is needed for antagonism.',
    },
  ],
  transferCheck: {
    drugKey: 'conivaptan',
    name: 'Conivaptan',
    smiles: CONIVAPTAN,
    prompt:
      'Conivaptan shares tolvaptan’s architecture but not its rings. Click the bulky flat group at the end of its arm that accounts for its loss of V2 selectivity.',
    answerSmarts: 'c1ccccc1-c1ccccc1',
    explanation:
      'The biphenyl. Tolvaptan ends its arm in a small 2-methylbenzamide; conivaptan ends in two directly joined benzene rings, a much larger flat lipophilic surface. That extra bulk is tolerated by V1a as well as V2, so the drug blocks both — adding vasodilatation that is unwanted in cirrhosis and making the drug intravenous-only. The general point is that selectivity among closely related receptors is usually lost at the periphery of a molecule rather than at its anchor, which is also where it is most easily regained.',
    hint: 'Two benzene rings joined directly to each other, at the far end from the fused ring system.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 9UVY: cryo-EM 2.98 A, human vasopressin V2 receptor (with an ARK1 fusion) with (R)-tolvaptan (component A1IT8); the 4 quoted values reproduce to 0.01 A. Earlier note retained: Tolvaptan distances are measured from PDB 9UVY, a V2 receptor structure with (R)-tolvaptan bound. IMPORTANT CAVEAT: chain A of that deposition spans residues 35-699, far beyond V2’s 371 residues, so a fusion partner is present and the numbering is not uniform across the chain. Contacts are therefore quoted ONLY for residues in the 90-210 range, which is consistent with genuine V2 numbering (Gln92, Lys116, Gln119, Met120, Met123, Gln174, Phe178, Tyr205, Val206). Close contacts the measurement also returned at residues numbered in the 640-680 range are NOT attributed to the receptor here, because they could not be assigned to V2 rather than to the fusion.',
    'For the same reason, individual tolvaptan atoms are described loosely ("an amide oxygen", "a tolvaptan oxygen") rather than being assigned to specific positions; the ligand carries three oxygens and full assignment was not performed.',
    'Checked 2026-12-16: VERIFIED. PubChem tolvaptan CID 216237 has 1 undefined stereocentre (racemate as marketed); RCSB component A1IT8 in 9UVY is named (R)-Tolvaptan. Earlier note retained: The deposited ligand is (R)-tolvaptan, whereas the drug is used as the racemate; the SMILES in this lesson is flat and carries no stereochemistry.',
    'Checked 2026-12-16: PARTIAL. Conivaptan is described as a dual vasopressin V1a/V2 antagonist in Cardiovasc Drug Rev 2007 (PMID 17919259) and in a 2006 review of vasopressin antagonists (PMID 16794787). Tolvaptan\'s V2 selectivity and the attribution of conivaptan\'s breadth to the biphenyl were not checked. Earlier note retained: V2 selectivity for tolvaptan versus dual V1a/V2 blockade for conivaptan, and the attribution of conivaptan’s breadth to the biphenyl specifically, is standard medicinal-chemistry reasoning and was not verified against binding data.',
    'Checked 2026-12-16: PARTIAL, with a CORRECTION, against FDA labels (openFDA). VERIFIED: SAMSCA label says tolvaptan is metabolised almost exclusively by CYP3A. CORRECTED: the boxed warning for liver injury belongs to JYNARQUE (tolvaptan for ADPKD, with a REMS). SAMSCA\'s boxed warning is initiation in hospital with serum sodium monitoring because over-rapid correction (>12 mEq/L/24 h) can cause osmotic demyelination, and it adds not for use in ADPKD because of hepatotoxicity; SAMSCA also limits use to 30 days to minimise liver injury. The lesson now says liver-injury warnings (boxed on the kidney-disease product). OPEN: conivaptan\'s CYP3A4 inhibition and four-day intravenous limit - searched the openFDA label database for conivaptan hydrochloride and brand VAPRISOL and got no record (HTTP 404), so neither is checked.',
    'The aquaporin-2 trafficking mechanism, the distinction between aquaresis and diuresis, and the osmotic demyelination risk from over-rapid sodium correction are standard teaching stated without cited sources.',
    'Tolvaptan’s separate use in ADPKD is mentioned without asserting its mechanism beyond cyclic AMP involvement.',
  ],
  alsoSee: ['neurohypophyseal_peptides', 'loop_diuretics'],
};
