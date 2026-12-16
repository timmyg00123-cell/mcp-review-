import type { ClassLesson } from '../../../types/classLesson';

const VERICIGUAT = 'COC(=O)NC1=C(N=C(N=C1N)C2=NN(C3=C2C=C(C=N3)F)CC4=CC=CC=C4F)N';
const RIOCIGUAT = 'CN(C1=C(N=C(N=C1N)C2=NN(C3=C2C=CC=N3)CC4=CC=CC=C4F)N)C(=O)OC';
const CINACIGUAT =
  'C1=CC=C(C=C1)CCC2=CC=C(C=C2)COC3=CC=CC=C3CCN(CCCCC(=O)O)CC4=CC=C(C=C4)C(=O)O';

export const SGC_STIMULATORS_LESSON: ClassLesson = {
  classId: 'sgc_stimulators',
  title: 'sGC Stimulators',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'Soluble guanylate cyclase (sGC) — bound at the regulatory site, not at the heme and not at the catalytic site.',
    intendedEffect:
      'Stimulate sGC so it makes cGMP both on its own and synergistically with whatever nitric oxide is still available → PKG activation → vascular smooth muscle relaxation, lower afterload and preload, and less fibrotic/hypertrophic signalling in the myocardium.',
    problemSolved:
      'In heart failure the endothelium is sick: NO production falls, so the enzyme sits idle even though it is still intact. A stimulator restarts the NO–sGC–cGMP axis at the enzyme, after the point where the pathway broke, and it does so without the tolerance that limits nitrates. It is heme-dependent: the β₁ heme must still be present and reduced (Fe²⁺), which is why enzyme already damaged by oxidative stress is the activators’ problem and not the stimulators’.',
  },
  prototype: {
    drugKey: 'vericiguat',
    name: 'Vericiguat',
    smiles: VERICIGUAT,
    cid: 54674461,
    pharmacophoreSummary:
      'A 4,6-diaminopyrimidine hydrogen-bond array bolted to a pyrazolo[3,4-b]pyridine, with a 2-fluorobenzyl arm filling a lipophilic channel, one ring fluorine blocking oxidation, and a methyl carbamate as the metabolic handle.',
  },
  pieces: [
    {
      id: 'diaminopyrimidine',
      label: 'Diaminopyrimidine hydrogen-bond array',
      roleType: 'PD',
      smarts: '[NX3;H2]-[#6]1:[#7]:[#6]:[#7]:[#6]:[#6]:1',
      question:
        'The regulatory pocket of sGC is read by hydrogen bonds, not by a metal. Click the ring that does the reading — the one carrying the densest cluster of hydrogen-bond donors and acceptors in the molecule.',
      hint: 'A single (not fused) six-membered ring with two nitrogens in it; of the four groups hanging off it, two are the smallest in the molecule.',
      wrongClickNote:
        'That is the diaminopyrimidine, the hydrogen-bond array that stimulates sGC.',
      explanation:
        'The amino groups donate and the ring nitrogens accept, giving a dense, pre-organized hydrogen-bond pattern that matches the sGC regulatory (α/β-interface) site. Reading that site, and not the heme, is why the molecule can drive cGMP output with no NO present at all — provided the heme is still there and reduced.',
      whyItMustBeThere:
        'It is the pharmacophore of the whole stimulator class — riociguat carries the same array. Remove or acylate the amines and NO-independent stimulation is lost; the molecule then has nothing to grip the regulatory site with.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The sGC regulatory pocket at the α₁/β₁ interface (the site where the pyrazolopyridine stimulators bind), distinct from the β₁ heme.',
        theory:
          'Four or more hydrogen bonds from a rigid aromatic framework: pre-organization is the point, because nothing has to rotate into place, so the entropic cost is tiny. The amines are neutral at pH 7.4 (aryl amines, pKa well below 7), so these are neutral H-bonds rather than salt bridges — which is why the molecule is uncharged, orally absorbed and highly protein-bound.',
        breaksIf: 'Either –NH₂ is acylated or alkylated away, or the ring nitrogens are replaced by CH.',
      },
    },
    {
      id: 'pyrazolopyridine',
      label: 'Pyrazolo[3,4-b]pyridine core',
      roleType: 'PD',
      smarts: 'c1cnc2[nX3]ncc2c1',
      question:
        'Click the flat fused bicyclic heteroaromatic that the rest of the molecule is built on — the part that holds the hydrogen-bonding ring and the benzyl arm at a fixed angle to each other.',
      hint: 'Two fused aromatic rings containing three nitrogens between them.',
      wrongClickNote:
        'That is the pyrazolo[3,4-b]pyridine core that holds the two business ends at a fixed angle.',
      explanation:
        'The bicyclic core is both scaffold and binding element: it stacks against aromatic residues in the pocket and fixes the dihedral between the diaminopyrimidine and the fluorobenzyl arm, so both engage simultaneously.',
      whyItMustBeThere:
        'It is the shared skeleton of riociguat and vericiguat. Break the ring fusion and the two business ends can no longer be presented together; the stacking contribution disappears as well.',
      bindingTheory: {
        interactionType: 'pi-stacking',
        partner: 'Aromatic residues lining the sGC stimulator pocket adjacent to the H-bond array.',
        theory:
          'Face-to-face aromatic stacking plus hydrophobic burial, worth a few kJ/mol per contact but, as always with fused heteroaromatics, mostly valuable as rigidity. Electron-poor rings (three nitrogens here) stack especially well against electron-rich side chains.',
        breaksIf: 'The system is reduced/saturated or twisted out of plane by bulky substitution at the fusion bond.',
      },
    },
    {
      id: 'fluorobenzyl',
      label: '2-Fluorobenzyl arm',
      roleType: 'PD',
      smarts: '[F]c1ccccc1[CH2]',
      question:
        'One arm is a plain aromatic ring on a one-carbon tether, carrying a single fluorine. Click it, and ask what a lipophilic arm is for in a pocket already full of hydrogen bonds.',
      hint: 'A benzene ring attached through a CH₂ to a ring nitrogen; it carries one fluorine.',
      wrongClickNote:
        'That is the 2-fluorobenzyl arm that fills a lipophilic side channel of the stimulator site.',
      explanation:
        'The benzyl group fills a lipophilic channel of the stimulator site; the ortho-fluorine tunes the ring\u2019s electronics and conformation and blocks that position against oxidative metabolism.',
      whyItMustBeThere:
        'The CH₂ tether is the only flexible bond in the molecule and it lets the ring find the channel; shorten it (direct aryl–N bond) or remove the ring and affinity drops. Fluorine, being nearly the size of hydrogen, adds the benefit without a steric penalty.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner: 'The lipophilic side channel of the sGC stimulator pocket.',
        theory:
          'Desolvation-driven burial of an aromatic ring, with the C–F dipole contributing weak polar contacts. Fluorine\u2019s real value here is physicochemical: it withdraws electron density (lowering oxidative lability) and slightly raises lipophilicity for almost no added volume.',
        breaksIf: 'The benzyl is removed, the tether is rigidified, or the ring is made polar so it cannot be buried.',
      },
    },
    {
      id: 'fluorines',
      label: 'The two fluorines (metabolic blocking)',
      roleType: 'PK',
      // Plain '[F]': two matches, and both the canvas and `pieceAtomSet` now take
      // the union of every match, so the piece is both fluorines. (It was written
      // as the two-component query '[F].[F]' while `pieceAtomSet` kept only the
      // first match; that workaround would also have under-covered any analogue
      // carrying a third fluorine.)
      smarts: '[F]',
      question:
        'Riociguat is dosed three times a day; vericiguat is dosed once. Click the two single atoms that protect this molecule from oxidation — one of them is the difference.',
      hint: 'Two identical halogen atoms, one on each ring system.',
      wrongClickNote:
        'Those are the two fluorines: metabolic blocking, not binding.',
      explanation:
        'Fluorine on an aromatic ring deactivates it toward CYP-mediated hydroxylation at that position. Riociguat already carries the benzyl fluorine; the one vericiguat adds is on the pyrazolopyridine, and that extra ring fluorine is one of the changes credited with its much longer effective half-life (about 30 h in HFrEF patients).',
      whyItMustBeThere:
        'This is the classic metabolic-blocking use of fluorine: same size as hydrogen, no steric cost, big change in oxidative stability. It also moves clearance away from CYP1A1 (riociguat, inducible by smoking) toward UGT glucuronidation, which matters in polypharmacy.',
    },
    {
      id: 'carbamate',
      label: 'Methyl carbamate (the glucuronidation handle)',
      roleType: 'PK',
      smarts: '[CH3][OX2][CX3](=O)[NX3]',
      question:
        'Vericiguat is notable for having very few CYP drug interactions. Click the group that carries its main route of elimination instead.',
      hint: 'A C=O flanked by an –O–CH₃ on one side and a nitrogen on the other.',
      wrongClickNote:
        'That is the methyl carbamate, the UGT1A9/1A1 glucuronidation handle.',
      explanation:
        'The carbamate is the principal site of UGT1A9/UGT1A1 N-glucuronidation, so clearance is conjugative rather than oxidative — few CYP interactions, and little dependence on CYP genotype.',
      whyItMustBeThere:
        'It is a deliberate PK choice: a carbamate is more hydrolytically stable than a plain ester yet still offers a conjugation site, giving predictable once-daily kinetics. Note the drug\u2019s hard limits are not metabolic — vericiguat is contraindicated in pregnancy (embryo-fetal toxicity) and alongside another sGC stimulator such as riociguat; PDE5 inhibitors are not recommended.',
    },
  ],
  relatives: [
    {
      drugKey: 'riociguat',
      name: 'Riociguat',
      smiles: RIOCIGUAT,
      changedSmarts: '[CH3][NX3]([CX3]=O)',
      whatChanged:
        'Same diaminopyrimidine/pyrazolopyridine pharmacophore, but with an N-methyl carbamate and no ring fluorine on the pyridine.',
      whatItBuys:
        'The first-in-class stimulator, approved for pulmonary hypertension (PAH and CTEPH) rather than heart failure. It is cleared largely by CYP1A1/3A4, which makes it smoking-sensitive and interaction-prone, and it needs three-times-daily dosing. Vericiguat is essentially riociguat re-engineered for once-daily HFrEF use.',
    },
    {
      drugKey: 'cinaciguat',
      name: 'Cinaciguat (sGC activator, discontinued)',
      smiles: CINACIGUAT,
      changedSmarts: '[CX3](=O)[OX2H]',
      whatChanged:
        'Not a stimulator at all: a dicarboxylic acid that inserts into the empty heme pocket of oxidized/heme-free sGC.',
      whatItBuys:
        'The mechanistic contrast that defines the vocabulary. Activators substitute for the missing heme and work only on the damaged enzyme; stimulators bind the regulatory site and amplify whatever NO signal remains. Cinaciguat\u2019s development stopped over hypotension — the activator mechanism has no ceiling.',
    },
    {
      drugKey: 'nitroglycerin',
      name: 'Organic nitrates (for contrast only)',
      smiles: 'C(C(CO[N+](=O)[O-])O[N+](=O)[O-])O[N+](=O)[O-]',
      whatChanged: 'A different point of attack: NO donors that feed the pathway upstream of sGC.',
      whatItBuys:
        'Like the stimulators they need sGC’s reduced heme, but on top of that they need bioactivation (ALDH2) and they work only by supplying more NO — so they develop tolerance and fade exactly where NO handling is worst. The contrast is the argument for driving the enzyme itself instead of feeding it more NO.',
    },
  ],
  transferCheck: {
    drugKey: 'riociguat',
    name: 'Riociguat',
    smiles: RIOCIGUAT,
    prompt:
      'Riociguat is vericiguat\u2019s older sibling. Click the part that stimulates sGC.',
    answerSmarts: '[NX3;H2]-[#6]1:[#7]:[#6]:[#7]:[#6]:[#6]:1',
    explanation:
      'The same diaminopyrimidine array. Riociguat differs only in PK-relevant decoration — an N-methyl carbamate and no pyridine fluorine — which changes dosing frequency and CYP dependence, not the mechanism.',
    hint: 'Ignore the carbamate and the benzyl arm. Of the remaining rings, pick the single six-membered one — it carries four substituents, two of which are the smallest in the molecule.',
  },
  flaggedClaims: [
    'The stimulator binding site is described as "the regulatory pocket at the α₁/β₁ interface, distinct from the β₁ heme"; no residue-level contacts are asserted.',
    'Checked 2026-12-15 against the FDA label: vericiguat half-life is 30 hours in heart-failure patients; riociguat terminal half-life is about 12 hours in patients and 7 hours in healthy subjects, and it is dosed three times a day.',
    'The attribution of vericiguat\u2019s longer half-life specifically to the ring fluorine blocking aromatic hydroxylation is a structure-activity inference from the existing curated lesson, not a cited metabolic study.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). VERQUVO (2026): vericiguat is primarily glucuronidated by UGT1A9 and to a lesser extent UGT1A1 to an inactive N-glucuronide; CYP metabolism is a minor pathway (<5%): VERIFIED. ADEMPAS (2026): riociguat is mainly cleared by CYP1A1, CYP3A4, CYP3A5 and CYP2J2, so \'CYP1A1 for riociguat\' is true but incomplete. Earlier note retained: UGT1A9/UGT1A1 as the principal conjugating enzymes, and CYP1A1 for riociguat, come from the existing curated content.',
    'Aryl-amine pKa "well below 7" is a general statement, not a measured value for vericiguat.',
    'Checked 2026-12-16: PARTIAL. VERQUVO FDA label (openFDA, 2026): no clinically significant differences in seated blood pressure when 10 mg vericiguat was used with short-acting nitrates (nitroglycerin spray) or long-acting isosorbide mononitrate in coronary disease patients, and in heart failure patients short-acting nitrates were well tolerated with limited experience of long-acting nitrates. The contraindication list and the PDE5 wording were not re-read. Earlier note retained: Nitrate co-administration: vericiguat’s label does not contraindicate organic nitrates (they were allowed in VICTORIA); only other sGC stimulators and pregnancy are contraindications, and PDE5 inhibitors are "not recommended". No nitrate claim is made in the lesson text.',
    'Checked 2026-12-16: VERIFIED: PubChem CID 54674461 is vericiguat (C19H16F2N8O2); CID 71667028 resolves to an opioid carbamate ([(7S,7aR,12bS)-7-hydroxy-3-methyl-... benzofuro-isoquinolinyl] ester), as the note says. Earlier note retained: The ported vericiguat moiety block carried cid 71667028, which PubChem resolves to an unrelated opioid carbamate; it has been corrected to 54674461 (vericiguat).',
    'Checked 2026-12-16: VERIFIED that all 4 distinct SMILES strings in this lesson contain no @, / or \\ stereo marks, i.e. are stored flat as the note says. Earlier note retained: Cinaciguat SMILES is written flat and was assembled from its published structure; the discontinuation reason (hypotension) is literature summary.',
  ],
  extraBlocks: [
    {
      type: 'moiety-role',
      id: 'vericiguat-moiety-map',
      title: 'Vericiguat: sGC Pharmacophore vs. N-Glucuronidation Handle',
      drugName: 'Vericiguat (Verquvo)',
      smiles: 'COC(=O)NC1=C(N=C(N=C1N)C2=NN(C3=C2C=C(C=N3)F)CC4=CC=CC=C4F)N',
      cid: 54674461,
      moieties: [
        {
          id: 'vericiguat-core',
          label: 'Pyrazolo[3,4-b]pyridine Core & Fluorobenzyl Anchor',
          roleType: 'CORE',
          colorHex: '#2563eb',
          smarts: 'c1cnc2c(c1)cnn2',
          summary:
            'Rigid bicyclic heteroaromatic scaffold bearing 5-fluoro and 1-(2-fluorobenzyl) substituents that occupies the sGC regulatory pocket.',
          clinicalImpact:
            'Maintains optimal dipole geometry and metabolic stability (fluorine blocks aromatic hydroxylation).',
          whyItMatters:
            'Adding the 5-fluoro on the pyrazolopyridine blocks CYP aromatic hydroxylation, extending t1/2 from ~6–12 h (riociguat) to ~30 h for once-daily HFrEF dosing.',
          exampleDrugs: ['Vericiguat', 'Riociguat'],
        },
        {
          id: 'vericiguat-pd-pyrimidine',
          label: '4,6-Diaminopyrimidine Pharmacophore',
          roleType: 'PD',
          colorHex: '#16a34a',
          smarts: 'Nc1ncnc(N)c1',
          summary:
            'Hydrogen-bonding donor/acceptor array that mediates NO-independent stimulation of heme-containing sGC, boosting cGMP synthesis when endogenous NO is scarce.',
          clinicalImpact:
            'Directly restores cGMP-dependent vasodilation and reduces hospitalization in worsening HFrEF.',
          whyItMatters:
            'Directly stimulates reduced-heme sGC in failing myocardium where nitric oxide bioavailability is depleted, and sensitizes it to the NO that is left (the heme-free enzyme is the activators’ target, not a stimulator’s).',
          exampleDrugs: ['Vericiguat', 'Riociguat'],
        },
        {
          id: 'vericiguat-pk-carbamate',
          label: 'Methylcarbamate Moiety',
          roleType: 'PK',
          colorHex: '#d97706',
          smarts: 'COC(=O)N',
          summary:
            'Polar carbamate handle serving as the primary site for UGT-catalyzed N-glucuronidation.',
          clinicalImpact:
            'Yields predictable renal/fecal clearance (~30 h t1/2) with minimal CYP interactions, but carries a boxed warning for embryo-fetal toxicity (teratogenicity).',
          whyItMatters:
            'Shifting clearance from CYP1A1 (riociguat, smoking-sensitive) to UGT N-glucuronidation avoids major CYP drug-drug interactions in polypharmacy HFrEF patients.',
          exampleDrugs: ['Vericiguat', 'Riociguat'],
        },
      ],
    },
  ],
};
