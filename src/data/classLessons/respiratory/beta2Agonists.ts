import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem.
const ALBUTEROL = 'CC(C)(C)NCC(C1=CC(=C(C=C1)O)CO)O';
const SALMETEROL = 'C1=CC=C(C=C1)CCCCOCCCCCCNCC(C2=CC(=C(C=C2)O)CO)O';
const FORMOTEROL = 'CC(CC1=CC=C(C=C1)OC)NCC(C2=CC(=C(C=C2)O)NC=O)O';
const INDACATEROL = 'CCC1=C(C=C2CC(CC2=C1)NCC(C3=C4C=CC(=O)NC4=C(C=C3)O)O)CC';

export const BETA2_AGONISTS_LESSON: ClassLesson = {
  classId: 'beta2_agonists',
  title: 'β2-Adrenergic Agonists',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'β2-adrenoceptors on airway smooth muscle (UniProt P07550) — the same receptor the heart failure module treats from the antagonist side. The measured anchors are identical: the TM3 aspartate Asp113 for the amine, and the TM5 serines Ser203 and Ser207 for the aromatic hydroxyls.',
    intendedEffect:
      'Agonise Gs, raise cyclic AMP, activate protein kinase A and relax bronchial smooth muscle. The effect is functional antagonism — it reverses bronchoconstriction whatever caused it, which is why a β2 agonist works in asthma, in anaphylaxis and in COPD alike.',
    problemSolved:
      'Acute bronchospasm, and with the long-acting members, maintenance control. The therapeutic problem of this class was never potency but duration and selectivity: the first agonists lasted minutes and hit β1 as well, and the entire development history is about fixing those two things without touching the pharmacophore.',
  },
  prototype: {
    drugKey: 'albuterol',
    name: 'Albuterol (salbutamol)',
    smiles: ALBUTEROL,
    cid: 2083,
    pharmacophoreSummary:
      'A saligenin — phenol plus hydroxymethyl — carrying the classic β-hydroxy-ethylamine arm with a tert-butyl on the nitrogen. Compare it with adrenaline: the catechol has become a saligenin and the N-methyl a tert-butyl, and each change fixes a specific defect.',
  },
  pieces: [
    {
      id: 'amine',
      label: 'The secondary amine (the TM3 anchor)',
      roleType: 'PD',
      smarts: '[NX3;H1]([CX4])[CX4]',
      question:
        'Click the basic nitrogen — the group every adrenoceptor ligand in this project uses.',
      hint: 'A nitrogen with one hydrogen, between two saturated carbons.',
      wrongClickNote: 'That is the secondary amine, the cation that binds the TM3 aspartate.',
      explanation:
        'In the β2 structure solved with salmeterol bound, this amine nitrogen sits 2.83 Å from Asp113 — the same conserved TM3 aspartate that holds propranolol and adrenaline. The β-hydroxyl beside it reaches the other carboxylate oxygen at 2.36 Å.',
      whyItMustBeThere:
        'It is the invariant of adrenergic pharmacology. The same Asp113 appears in the catecholamine inotrope lesson and the β-blocker lesson, and the difference between an agonist and an antagonist at this receptor is never the amine — it is what the rest of the molecule does once the amine is anchored.',
      bindingTheory: {
        interactionType: 'ionic',
        partner:
          'Asp113 and Asn312 of the β2-adrenoceptor, TM3 and TM7 (PDB 6MXT, where the receptor chain is numbered with a +1000 offset).',
        theory:
          'Aminergic GPCRs all hold their ligand\u2019s cation on one TM3 aspartate, so the amine is a requirement rather than a design choice. What varies is the N-substituent, and that is where selectivity between receptor subtypes is found.',
        keyNumber: 'Amine N to Asp113 OD2 2.83 Å; β-hydroxyl to Asp113 OD1 2.36 Å; Asn312 to the amine 3.21 Å (PDB 6MXT, salmeterol).',
        breaksIf: 'The amine is acylated or quaternised, the latter also preventing the molecule reaching the site.',
      },
    },
    {
      id: 'beta-hydroxyl',
      label: 'The β-hydroxyl',
      roleType: 'PD',
      smarts: '[OX2H][CX4H1]c',
      question: 'Click the hydroxyl on the carbon attached directly to the aromatic ring.',
      hint: 'An –OH on a CH carbon that is bonded to the benzene ring.',
      wrongClickNote: 'That is the β-hydroxyl of the ethanolamine arm.',
      explanation:
        'Measured at 2.36 Å from Asp113 and 3.31 Å from Asn312 in the salmeterol complex; the Asp113 contact is the shortest in that structure. It is also the molecule’s stereocentre, and the (R)-enantiomer carries essentially all the activity.',
      whyItMustBeThere:
        'It is why levalbuterol exists: albuterol is a racemate, and the (S)-enantiomer is not merely inactive but may contribute to adverse effects, so the single (R)-enantiomer was marketed separately. Whether that is clinically worthwhile remains debated, but the structural basis is real and is visible in this contact.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'Asp113 and the TM7 asparagine Asn312 of the β2-adrenoceptor — the same aspartate the amine binds (PDB 6MXT).',
        theory:
          'When two groups on adjacent atoms both contact one carboxylate, their relative configuration is fixed by the geometry of that carboxylate. That is why the β-hydroxyl stereochemistry is non-negotiable across the whole adrenergic field.',
        keyNumber: 'β-hydroxyl O to Asp113 OD1 2.36 Å and Asn312 ND2 3.31 Å (PDB 6MXT).',
        breaksIf: 'The hydroxyl is removed or inverted to the (S)-configuration.',
      },
    },
    {
      id: 'saligenin-hydroxymethyl',
      label: 'The hydroxymethyl (what replaced the catechol)',
      roleType: 'PD',
      smarts: '[OX2H][CH2]c',
      question:
        'Adrenaline has two phenol hydroxyls here; albuterol has one phenol and one of these instead. Click the –CH₂OH.',
      hint: 'A hydroxyl on a CH₂ that is attached to the benzene ring.',
      wrongClickNote: 'That is the hydroxymethyl group of the saligenin.',
      explanation:
        'With the phenol it engages the TM5 serines: in the salmeterol structure the hydroxymethyl oxygen contacts Ser203 at 2.76 Å, and the phenol oxygen contacts Ser207 at 3.01 Å and Ser203 at 3.09 Å — the same serines a catechol would use.',
      whyItMustBeThere:
        'This single substitution is the drug. Catechol-O-methyltransferase requires a catechol — two hydroxyls on adjacent ring carbons — and moving one of them to a hydroxymethyl one position away abolishes the substrate relationship while keeping the hydrogen bonds. Adrenaline lasts minutes; albuterol lasts hours, and this is why.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser203 and Ser207 in TM5 of the β2-adrenoceptor (PDB 6MXT numbering, +1000 offset removed).',
        theory:
          'Replacing a metabolically labile group with an isostere that keeps its hydrogen-bonding pattern but not its substrate geometry is the cleanest kind of medicinal chemistry: affinity is retained and a clearance pathway is deleted. The saligenin is the textbook example.',
        keyNumber: 'Hydroxymethyl O to Ser203 OG 2.76 Å; phenol O to Ser207 OG 3.01 Å and Ser203 OG 3.09 Å (PDB 6MXT).',
        breaksIf: 'The hydroxymethyl is moved back onto the ring as a second phenol, restoring the catechol and COMT susceptibility.',
      },
    },
    {
      id: 'phenol',
      label: 'The phenol',
      roleType: 'PD',
      smarts: '[OX2H]c',
      question: 'Click the hydroxyl attached directly to the aromatic ring.',
      hint: 'The –OH bonded straight to a ring carbon, not through a CH₂.',
      wrongClickNote: 'That is the phenolic hydroxyl.',
      explanation:
        'The second of the two TM5 serine contacts, and the group that remains from adrenaline’s catechol. Formoterol replaces it with a formamide and indacaterol builds it into a quinolinone — both keep a hydrogen-bond donor in the same place.',
      whyItMustBeThere:
        'Across the whole class this position always carries something that can donate a hydrogen bond to the TM5 serines, but it is never a plain catechol. Tracking what each drug puts here — saligenin, formamide, quinolinone — is the most economical way to learn the class.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'Ser203 and Ser207 of the β2-adrenoceptor (PDB 6MXT).',
        theory:
          'A conserved contact that several different functional groups can satisfy is a contact you can redesign around. That is the opposite of the TM3 aspartate, which only an amine satisfies — and it is why the aromatic end varies across the class while the amine end never does.',
        breaksIf: 'The phenol is methylated, losing the donor.',
      },
    },
    {
      id: 'tert-butyl',
      label: 'The N-tert-butyl group (β2 selectivity)',
      roleType: 'PK',
      smarts: '[CH3][CX4]([CH3])([CH3])[NX3]',
      question:
        'Adrenaline has a methyl on this nitrogen and hits β1 as hard as β2. Click what albuterol has instead.',
      hint: 'Three methyls on one carbon, attached to the nitrogen.',
      wrongClickNote: 'That is the N-tert-butyl group.',
      explanation:
        'Bulk on the amine nitrogen is the classic β2-versus-β1 selectivity device: the β2 pocket tolerates a large N-substituent and β1 does not. Isoproterenol’s isopropyl already gives some selectivity, and tert-butyl gives more.',
      whyItMustBeThere:
        'It is the difference between a bronchodilator and a cardiac stimulant. Selectivity is never absolute — high-dose or nebulised albuterol still causes tachycardia, tremor and hypokalaemia through β2 receptors elsewhere — but it is the reason this class is usable at all. Compare the β-blocker lesson, where the same N-substituent position sets β1 selectivity in the opposite direction.',
    },
  ],
  relatives: [
    {
      drugKey: 'salmeterol',
      name: 'Salmeterol (the exosite tail)',
      smiles: SALMETEROL,
      changedSmarts: '[CH2][OX2][CH2]',
      whatChanged:
        'The same saligenin head and amine, with the N-substituent extended into a long phenylbutoxy-hexyl chain.',
      whatItBuys:
        'Twelve hours of action, by anchoring. The long lipophilic tail binds an exosite adjacent to the orthosteric pocket — in the co-structure its ether oxygen contacts the Phe193 backbone at 2.91 Å — so the head group can dissociate and rebind while the molecule stays tethered. The price is slow onset, which is why salmeterol is a maintenance drug and never a reliever, and why it must always be given with an inhaled corticosteroid in asthma.',
    },
    {
      drugKey: 'formoterol',
      name: 'Formoterol (long-acting and fast)',
      smiles: FORMOTEROL,
      changedSmarts: '[NX3;H1][CX3H1]=O',
      whatChanged:
        'A formamide replaces the hydroxymethyl of the saligenin, and the N-substituent is a methoxyphenyl-propan-2-yl.',
      whatItBuys:
        'Both speed and duration — unusual in this class. Formoterol is lipophilic enough to form a depot in the membrane yet retains enough aqueous character to reach the receptor quickly, so it has a rapid onset like albuterol and a twelve-hour duration like salmeterol. It is the one long-acting agonist used as part of a reliever regimen.',
    },
    {
      drugKey: 'indacaterol',
      name: 'Indacaterol (once daily)',
      smiles: INDACATEROL,
      changedSmarts: '[OX2H]c',
      whatChanged:
        'The saligenin is replaced by an 8-hydroxyquinolin-2-one, which builds the hydrogen-bond donors into a rigid bicyclic, with a diethylindanyl N-substituent.',
      whatItBuys:
        'Twenty-four hour action from a single dose. The quinolinone keeps a donor where the phenol was while adding rigidity and lipophilicity, and the bulky indanyl amine substituent extends the residence time further. It shows the aromatic end tolerating wholesale replacement as long as a donor stays in position for the TM5 serines.',
    },
  ],
  transferCheck: {
    drugKey: 'salmeterol',
    name: 'Salmeterol',
    smiles: SALMETEROL,
    prompt:
      'Salmeterol lasts twelve hours and albuterol four to six, with an identical head group. Click the feature that accounts for the difference.',
    answerSmarts: '[CH2][OX2][CH2]',
    explanation:
      'The ether in the long lipophilic tail. The saligenin head, the β-hydroxyl and the amine are identical to albuterol\u2019s and make the same contacts — Asp113 and the TM5 serines. What salmeterol adds is a twenty-atom tail that binds an adjacent exosite; in the co-structure its ether oxygen contacts the Phe193 backbone at 2.91 Å. Tethered there, the head can leave and rebind without the molecule diffusing away. The cost is onset: the same lipophilicity that anchors it slows its arrival, which is why salmeterol can never be a rescue inhaler.',
    hint: 'An oxygen with a CH₂ on each side, in the long chain far from the head group.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts and numbering). RCSB 6MXT: X-ray about 2.96 A, human beta-2 adrenergic receptor T4-lysozyme chimera with nanobody Nb71 and salmeterol (K5Y), ligand chain A only. Numbering frame confirmed in the coordinates: residue 1113 is Asp (the receptor\'s Asp113 plus 1000) while residue 113 is Phe of the lysozyme part, so the +1000 offset stated in the lesson is correct. All 8 quoted distances were reproduced from the deposited mmCIF as ligand-to-environment pair distances to within 0.01 A; the atom-name assignment of each distance was not independently re-derived. Earlier note retained: All distances are measured from PDB 6MXT, the β2-adrenoceptor with SALMETEROL (ligand K5Y) bound — not albuterol, for which no co-structure was used. The two share the saligenin head, β-hydroxyl and amine exactly, so those contacts are taken to transfer; the tail contact is salmeterol’s own.',
    'IMPORTANT NUMBERING NOTE: in 6MXT the receptor chain is numbered with a +1000 offset (Asp1113, Ser1203, Ser1207, Phe1193, Asn1312). The lesson quotes the conventional β2 numbers with the offset removed, which is consistent with UniProt P07550 and with the heart failure lessons in this project — Asp113 and Ser203/Ser207 were independently verified there from P07550 annotations, and this structure confirms them.',
    'The COMT-resistance rationale for the saligenin, and the exosite model for salmeterol\u2019s duration, are standard medicinal-chemistry accounts; the exosite was not independently verified beyond the measured Phe193 backbone contact.',
    'Checked 2026-12-16: PARTIAL against FDA labels (openFDA). Formoterol inhalation solution (2024) is dosed every 12 hours (VERIFIED twelve-hour dosing); levalbuterol\'s label gives (R)-albuterol exposure tables and a 3- to 4-fold AUC difference between the (R)- and (S)-enantiomers of albuterol, consistent with an (R)-enantiomer rationale. Indacaterol: no openFDA record (HTTP 404), so once-daily dosing is unchecked; formoterol\'s speed of onset was not retrieved. Earlier note retained: Durations, the levalbuterol rationale, formoterol’s combined speed and duration, and indacaterol’s once-daily dosing come from the existing module data and were not re-verified against labels.',
    'Checked 2026-12-16: PARTIAL. PubChem albuterol (salbutamol) CID 2083 has 1 undefined stereocentre; that the (R)-configuration carries the activity was not checked against a source. Earlier note retained: All four structures are drawn FLAT. Every drug in this class has at least one stereocentre at the β-carbon, and the lesson states that the (R)-configuration carries the activity — which the depiction cannot show.',
  ],
  alsoSee: ['beta_blockers', 'catecholamine_inotropes'],
};
