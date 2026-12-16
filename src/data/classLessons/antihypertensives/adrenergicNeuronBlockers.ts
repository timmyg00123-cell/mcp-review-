import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem (stereocentres dropped for 2D rendering).
const RESERPINE =
  'COC1C(CC2CN3CCC4=C(C3CC2C1C(=O)OC)NC5=C4C=CC(=C5)OC)OC(=O)C6=CC(=C(C(=C6)OC)OC)OC';
const GUANETHIDINE = 'C1CCCN(CCC1)CCN=C(N)N';
const TETRABENAZINE = 'CC(C)CC1CN2CCC3=CC(=C(C=C3C2CC1=O)OC)OC';

export const ADRENERGIC_NEURON_BLOCKERS_LESSON: ClassLesson = {
  classId: 'adrenergic_neuron_blockers',
  title: 'Adrenergic Neuron Blockers (Catecholamine Depleters)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'VMAT2, the vesicular monoamine transporter (UniProt Q05940), plugged in the central substrate cavity it uses to load noradrenaline, dopamine and serotonin into synaptic vesicles. The target is not a receptor and not a nerve ending — it is the pump on the vesicle membrane.',
    intendedEffect:
      'Transmitter that cannot be packaged never reaches a vesicle, so it stays in the cytoplasm where monoamine oxidase destroys it. Nerve terminals run down over days rather than minutes, and sympathetic tone falls as the stores empty. Recovery needs new vesicles to be made and transported, so the effect outlasts the drug by weeks.',
    problemSolved:
      'Historically, severe hypertension, and reserpine was among the first drugs shown to lower it. It is now almost entirely a research tool and a cautionary tale: depleting monoamines everywhere, brain included, bought blood-pressure control at the cost of sedation and serious depression. The class is in the curriculum for its mechanism, not its prescription.',
  },
  prototype: {
    drugKey: 'reserpine',
    name: 'Reserpine',
    smiles: RESERPINE,
    cid: 5770,
    pharmacophoreSummary:
      'A large, rigid pentacyclic indole alkaloid carrying a methyl ester and a trimethoxybenzoate on one face. Almost all of its surface is hydrocarbon and aryl ether. Measured in the transporter it makes exactly one hydrogen bond — this is a molecule that binds by shape and bulk, not by a polar anchor.',
  },
  pieces: [
    {
      id: 'indole-nh',
      label: 'The indole N–H (the only hydrogen bond in the complex)',
      roleType: 'PD',
      smarts: '[nX3;H1]',
      question:
        'This whole molecule makes a single hydrogen bond to its target. Click the one nitrogen that makes it.',
      hint: 'The nitrogen inside the flat fused aromatic system, the one that still carries a hydrogen.',
      wrongClickNote:
        'That is the indole N–H, the only hydrogen-bond donor reserpine uses at the transporter.',
      explanation:
        'In the VMAT2 structure solved with reserpine bound, this N–H reaches the Tyr433 hydroxyl at 3.37 Å. Searching the whole complex for polar contacts under 3.6 Å returns that one and nothing else.',
      whyItMustBeThere:
        'It is the single directional contact in an otherwise shape-driven interaction, so it sets the orientation of everything else: which face of the pentacyclic plate goes where, and which way the trimethoxybenzoate points. One hydrogen bond cannot carry the affinity, but it can decide the pose.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner: 'The Tyr433 hydroxyl of VMAT2, in the central substrate cavity (PDB 8UCM numbering).',
        theory:
          'When a ligand is large, rigid and mostly greasy, binding energy comes from burying surface rather than from polar pairing, and the few hydrogen bonds present act as the registration marks that pick one orientation out of many. The distinction matters clinically: an interaction built on shape is hard to reverse by competition, because there is no single contact for a rival molecule to outbid.',
        keyNumber: 'Indole N to Tyr433 OH 3.37 Å — the only polar contact under 3.6 Å (PDB 8UCM, 3.14 Å cryo-EM).',
        breaksIf: 'The indole nitrogen is methylated, removing the donor and with it the orientation cue.',
      },
    },
    {
      id: 'trimethoxybenzoate',
      label: 'The trimethoxybenzoate (the wedge)',
      roleType: 'PD',
      smarts: 'c1cc(OC)c(OC)c(OC)c1',
      question:
        'One large aromatic group hangs off the cage on an ester linkage and jams into the deepest part of the cavity. Click the ring that carries three methyl ethers.',
      hint: 'A benzene ring with three –OCH₃ groups on consecutive positions, attached through an ester.',
      wrongClickNote:
        'That is the trimethoxybenzoate, the bulky aromatic group that wedges the transporter open.',
      explanation:
        'It packs against an aromatic and hydrophobic wall — Phe334, Tyr341, Tyr422, Phe429 and Met403 among others — and sits close enough to Asp426 for one of its methyl groups to touch the carboxylate at 3.23 Å, which is a packing contact and not a hydrogen bond.',
      whyItMustBeThere:
        'This is the bulk that makes reserpine effectively irreversible. VMAT2 has to close around a small amine and move it across the membrane; a rigid aromatic ester this size occupies the cavity and prevents the conformational cycle entirely. Remove it and you have an indole alkaloid with modest affinity — the ester is the drug.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'The aromatic and hydrophobic wall of the VMAT2 central cavity — Phe334, Tyr341, Tyr422, Phe429, Met403, with Asp426 packing against a methyl at 3.23 Å (PDB 8UCM).',
        theory:
          'A transporter is inhibited most durably by something it cannot move. Filling the cavity with rigid bulk blocks the occluded state the transport cycle has to pass through, so the block is mechanical rather than competitive — and the slow off-rate that follows is why the pharmacological effect long outlives the plasma concentration.',
        keyNumber: 'Nearest methyl to Asp426 OD1 3.23 Å; no polar contact under 3.6 Å (PDB 8UCM).',
        breaksIf:
          'The ester is hydrolysed to reserpic acid and syringic acid, which is also the molecule’s metabolic fate and gives inactive products.',
      },
    },
    {
      id: 'tertiary-amine',
      label: 'The tertiary amine (the one that does NOT do what you expect)',
      roleType: 'PD',
      smarts: '[NX3]([CX4])([CX4])[CX4]',
      question:
        'Every monoamine this transporter carries is a protonated amine held by an acidic residue. Click reserpine’s basic nitrogen — then read why the obvious answer is wrong.',
      hint: 'The nitrogen joined to three saturated carbons, inside the non-aromatic part of the cage.',
      wrongClickNote:
        'That is the tertiary amine — and it makes no ionic contact at all.',
      explanation:
        'It makes no salt bridge. In the deposited structure the nearest protein atom to this nitrogen is the Tyr341 ring at 4.29 Å, and the nearest polar atom is Asn305 at 4.92 Å. The cavity’s acidic residues sit near carbons, not near this nitrogen: Asp426 at 3.23 Å, Glu312 at 3.69 Å and Asp399 at 4.48 Å are all closest to hydrocarbon.',
      whyItMustBeThere:
        'Mostly it is scaffold. The useful lesson is the negative result: reserpine is not a substrate analogue that outcompetes noradrenaline for the amine-binding site. It is a differently shaped molecule that fills the cavity and stops it working. Expecting the amine to be the pharmacophore, because it is in every substrate, is exactly the kind of inference that measuring the structure corrects.',
      bindingTheory: {
        interactionType: 'hydrophobic',
        partner:
          'No ionic partner. The closest residue is Tyr341 at 4.29 Å, with Asn305 the nearest polar atom at 4.92 Å (PDB 8UCM).',
        theory:
          'The absence of an expected contact is itself information, with one caveat: 8UCM is a 3.14 Å cryo-EM map, and at that resolution a missing hydrogen bond is weaker evidence than a present one, because side-chain rotamers carry real uncertainty. The gap here is 4-5 Å, far beyond what rotamer error could close, so the conclusion holds — but it is a conclusion drawn from one structure.',
        breaksIf:
          'Hard to say, because no ionic contact is being made to lose. Quaternising the nitrogen would add a permanent charge the pocket has no partner for, and would stop the molecule crossing membranes at all.',
      },
    },
    {
      id: 'methyl-ester',
      label: 'The methyl ester (the metabolic soft spot)',
      roleType: 'PK',
      smarts: '[CX3](=O)[OX2][CH3]',
      question:
        'Reserpine’s biological effect lasts weeks, but the molecule itself does not. Click the small ester group that esterases attack.',
      hint: 'A carbonyl joined to an –O–CH₃, on the saturated ring rather than on the aromatic one.',
      wrongClickNote: 'That is the methyl ester, one of the two hydrolysis sites.',
      explanation:
        'Reserpine carries two ester groups and both are hydrolysable; cleavage yields methyl reserpate and, from the other ester, syringic acid, none of which inhibit the transporter.',
      whyItMustBeThere:
        'It is the clearest illustration in the module that a drug’s duration of action and its elimination can be almost unrelated. Reserpine is cleared in days, yet the clinical effect persists for weeks, because what has to recover is not the drug’s absence but the vesicle population it destroyed the function of. Pharmacokinetics predicts the former and says nothing useful about the latter.',
    },
  ],
  relatives: [
    {
      drugKey: 'guanethidine',
      name: 'Guanethidine (same depletion, different route)',
      smiles: GUANETHIDINE,
      changedSmarts: '[NX2]=[CX3]([NX3])[NX3]',
      whatChanged:
        'Nothing is shared. This is a small, permanently charged guanidine on a flexible chain ending in an azocane ring — no indole, no esters, no rigid cage.',
      whatItBuys:
        'The same emptying of noradrenergic terminals by an entirely different mechanism. Guanethidine is a substrate for the neuronal noradrenaline transporter, so it is concentrated inside sympathetic nerve endings, where it displaces noradrenaline from vesicles and blocks transmitter release. Because the guanidinium is charged at every pH it cannot cross the blood-brain barrier, so the depletion stays peripheral — and guanethidine therefore lacks reserpine’s depression, which is the single most useful comparison in this class.',
    },
    {
      drugKey: 'tetrabenazine',
      name: 'Tetrabenazine (the same pocket, used reversibly)',
      smiles: TETRABENAZINE,
      changedSmarts: '[CH3][OX2]c',
      whatChanged:
        'The pentacyclic indole is cut down to a dimethoxy benzoquinolizine — the same fused-ring, dimethoxyaryl idea, far smaller, with the bulky ester replaced by a simple isobutyl group.',
      whatItBuys:
        'A drug that is still in use. Tetrabenazine binds the same central cavity of VMAT2 — a structure of the complex exists alongside the reserpine one — but reversibly, so stores recover in hours rather than weeks and the dose can be titrated. It treats chorea in Huntington’s disease by the controlled version of reserpine’s mechanism, and it carries a depression warning for exactly the same reason.',
    },
  ],
  transferCheck: {
    drugKey: 'guanethidine',
    name: 'Guanethidine',
    smiles: GUANETHIDINE,
    prompt:
      'Guanethidine empties the same nerve terminals as reserpine but never causes depression. Click the group that explains why it cannot.',
    answerSmarts: '[NX2]=[CX3]([NX3])[NX3]',
    explanation:
      'The guanidine. With a pKa well above physiological pH it is protonated essentially all the time, so the molecule is permanently cationic and cannot cross the blood-brain barrier by passive diffusion. That single property splits the class in two: reserpine is uncharged and lipophilic, depletes monoamines centrally as well as peripherally, and causes depression; guanethidine is locked outside the brain and does not. The same charge is also what gets it into nerve endings, since the noradrenaline transporter carries cations.',
    hint: 'One carbon bonded to three nitrogens. Ignore the nitrogen in the large saturated ring.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts and distances). RCSB 8UCM: cryo-EM 3.14 A, titled \'Komagataella pastoris cytochrome c oxidase in complex with human VMAT2 and reserpine\'; ligand component YHR is reserpine; the scaffold is yeast cytochrome c oxidase, so the VMAT2 residue numbers are human. All 7 quoted distances were reproduced from the deposited mmCIF as ligand-to-environment pair distances to within 0.01 A; the atom-name assignment of each distance was not independently re-derived. Earlier note retained: All reserpine distances are measured from PDB 8UCM, a 3.14 Å cryo-EM structure of VMAT2 with reserpine bound, restricted to chain A (the transporter); the deposition also contains a cytochrome c oxidase scaffold in lowercase chains, which was excluded. Ligand atom identities were assigned from bond distances in the deposited coordinates. At this resolution the ABSENCE of a contact is weaker evidence than its presence — the claim that the tertiary amine makes no salt bridge rests on gaps of 4-5 Å, which rotamer uncertainty cannot close, but it comes from a single structure.',
    'Checked 2026-12-16: VERIFIED. In chain A of 8UCM all ten named residues (Tyr433, Phe334, Tyr341, Tyr422, Phe429, Met403, Asn305, Asp426, Glu312, Asp399) have an atom within 4.5 A of reserpine (YHR). The full 4.5 A shell also contains Ala229, Ala337, Ala425, Asn34, Ile308, Ile395, Leu225, Leu228, Leu37, Pro236, Ser338, Thr38, Val232, Val41 and Val421, so the named list is a subset of the shell, not the whole of it. The UniProt Q05940 serotonin-site annotation was not re-read. Earlier note retained: The VMAT2 residues named (Tyr433, Phe334, Tyr341, Tyr422, Phe429, Met403, Asn305, Asp426, Glu312, Asp399) are those within 4.5 Å of the ligand in 8UCM. UniProt Q05940 annotates several of them as serotonin-binding, which was checked; whether reserpine and serotonin occupy the site identically was not.',
    'Checked 2026-12-16: OPEN. PubMed search \'reserpine depletion catecholamine storage vesicles recovery requires new vesicle synthesis\' returned no hits; no kinetic study was located. Earlier note retained: That reserpine’s effect requires new vesicle synthesis to reverse, and therefore outlasts the drug by weeks, is the standard explanation for its long duration and was not verified against a kinetic study here.',
    'Reserpine metabolism to methyl reserpate and syringic acid, and that these are inactive, is literature summary and was not verified.',
    'The guanethidine mechanism (uptake by the noradrenaline transporter, vesicular displacement, block of release) and its exclusion from the brain by permanent charge are standard teaching; no pKa measurement or transport study was checked.',
    'The association of reserpine with clinical depression is historical and its strength has been disputed; the lesson states it as a reason the class fell out of use, not as a quantified risk.',
    'Checked 2026-12-16: PARTIAL. RCSB 8UCL is cryo-EM 3.18 A, \'cytochrome c oxidase in complex with human VMAT2 and tetrabenazine\'; ligand component EBZ is (3S,5R,11bS)-9,10-dimethoxy-3-isobutyl-hexahydro-pyrido[2,1-a]isoquinolin-2-one, the tetrabenazine skeleton, so the statement that 8UCL is a VMAT2 structure with a tetrabenazine-type ligand is VERIFIED. Not done: contacts were not measured, so \'same cavity\' is not tested here, and reversibility remains pharmacological. Earlier note retained: Tetrabenazine is said to bind the same cavity reversibly, on the basis that PDB 8UCL is a VMAT2 structure with a tetrabenazine-type ligand bound; its contacts were not measured here and the reversibility claim is pharmacological, not structural.',
    'Checked 2026-12-16: VERIFIED against PubChem: reserpine CID 5770 has 6 defined stereocentres. Earlier note retained: All three structures are drawn flat. Reserpine has six stereocentres that the SMILES used here does not carry, and its rigid three-dimensional shape is precisely what the lesson argues does the binding — so the 2D structure teaches connectivity only and understates the point.',
  ],
  alsoSee: ['catecholamine_inotropes', 'central_alpha2_agonists'],
};
