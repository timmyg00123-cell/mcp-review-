import type { ClassLesson } from '../../../types/classLesson';

// Connectivity SMILES from PubChem. RDKit canonicalises perchlorate with a
// formally +3 chlorine and four equivalent [O-] oxygens.
const POTASSIUM_PERCHLORATE = '[O-]Cl(=O)(=O)=O.[K+]';
const POTASSIUM_IODIDE = '[K+].[I-]';
const SODIUM_IODIDE = '[Na+].[I-]';

export const INORGANIC_ANTITHYROID_AGENTS_LESSON: ClassLesson = {
  classId: 'inorganic_antithyroid_agents',
  title: 'Inorganic Antithyroid Agents (Iodide & Perchlorate)',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target:
      'The sodium–iodide symporter (NIS, UniProt Q92911) in the basolateral membrane of the thyroid follicular cell — the pump that concentrates iodide from blood against a steep gradient, carrying two sodium ions in for every iodide. It is the only route iodine has into the gland.',
    intendedEffect:
      'For perchlorate, occupy the anion site so iodide cannot be taken up, and the gland is cut off from its raw material. For iodide itself in pharmacological doses, the effect is different and partly paradoxical: a large load transiently shuts down organification (the Wolff–Chaikoff effect) and, more usefully, blocks the release of stored hormone within hours.',
    problemSolved:
      'Three distinct jobs from two simple ions. Iodide gives the fastest control available in thyroid storm, because it stops release rather than synthesis; it shrinks and devascularises the gland before thyroidectomy; and given early it saturates the gland after a radioiodine release, so radioactive iodine is not taken up. Perchlorate is now mainly used to discharge iodide diagnostically and in amiodarone-induced thyrotoxicosis.',
  },
  prototype: {
    drugKey: 'potassiumperchlorate',
    name: 'Potassium perchlorate',
    smiles: POTASSIUM_PERCHLORATE,
    cid: 516900,
    pharmacophoreSummary:
      'A tetrahedral oxyanion and a counterion, and that is the entire molecule. There is no scaffold, no side chain and nothing to optimise. What makes it a drug is that a chlorine surrounded by four oxygens happens to be about the size and charge of an iodide ion — the pharmacophore is an ionic radius.',
  },
  pieces: [
    {
      id: 'perchlorate-anion',
      label: 'The perchlorate anion (an iodide impersonator)',
      roleType: 'PD',
      smarts: '[O-][Cl+3]([O-])([O-])[O-]',
      question:
        'This drug blocks a pump built to recognise one specific ion. Click the part of it that the pump mistakes for that ion — a chlorine with four oxygens around it.',
      hint: 'Everything except the lone potassium. The four oxygens are equivalent, so they belong to one group, not four.',
      wrongClickNote:
        'That is the perchlorate anion, the tetrahedral ion NIS accepts in place of iodide.',
      explanation:
        'Perchlorate is a single negative charge spread over a compact tetrahedron roughly the size of iodide, so the anion site accepts it. In a NIS structure solved with perrhenate — the isostructural heavy-atom stand-in for perchlorate — the oxyanion hydrogen-bonds Gln72 at 2.52 Å and Gln94 at 2.81 Å, with a third contact to Gln72 at 2.84 Å.',
      whyItMustBeThere:
        'The measurement explains the pharmacology, and it is not what you would guess. In the structure with plain iodide bound, those same glutamines sit 4.07 Å and 4.26 Å away — too far to hydrogen-bond. The oxyanion therefore binds the site BETTER than the substrate does, because its oxygens reach partners a bare halide cannot. Perchlorate is not a weak competitor scraping into iodide’s site; it is a better fit, which is why it blocks uptake at low concentration.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'Gln72 and Gln94 in the NIS anion-binding site, with Met68, Met90 and Trp255 lining it (PDB 7UUZ numbering).',
        theory:
          'A transporter recognises its substrate by size, charge and desolvation cost rather than by a lock-and-key shape, so anything matching that ionic profile competes. An oxyanion of the right radius is the classic case: it matches the halide on charge and size while adding hydrogen-bond acceptors the halide does not have, so affinity can exceed the natural substrate’s. Thiocyanate and pertechnetate block the same site for the same reason.',
        keyNumber:
          'Perrhenate O to Gln72 NE2 2.52 Å and Gln94 NE2 2.81 Å (PDB 7UUZ); bare iodide to the same two atoms 4.07 Å and 4.26 Å (PDB 7UV0).',
        breaksIf:
          'The tetrahedral geometry or the single charge is changed — a doubly charged oxyanion such as sulfate is not accepted, and neither is anything much larger or smaller than iodide.',
      },
    },
    {
      id: 'potassium-counterion',
      label: 'The potassium ion (the part that does nothing)',
      roleType: 'CORE',
      smarts: '[K+]',
      question:
        'Click the remaining ion, and then ask the question that matters about any salt: does the counterion do anything at all?',
      hint: 'The single positively charged metal, not attached to anything.',
      wrongClickNote: 'That is the potassium counterion.',
      explanation:
        'It dissociates completely in water and plays no pharmacological part. Potassium perchlorate and sodium perchlorate are the same drug; the cation is there to make a solid you can weigh and put in a capsule.',
      whyItMustBeThere:
        'Pharmacologically it need not. It is worth one deliberate step because salt names mislead students constantly: potassium iodide and sodium iodide are also one drug, and the iodide is the whole of it. The one place a counterion earns attention is dose arithmetic — a prescription is written in milligrams of salt while the active species is the anion, so the two numbers are never the same.',
    },
  ],
  relatives: [
    {
      drugKey: 'potassiumiodide',
      name: 'Potassium iodide (the substrate used as a drug)',
      smiles: POTASSIUM_IODIDE,
      changedSmarts: '[I-]',
      whatChanged:
        'The oxyanion is replaced by the very ion the pump exists to carry. Nothing is blocked; the transporter is given a flood of exactly what it wants.',
      whatItBuys:
        'A completely different pharmacology from the same target. A large iodide load transiently halts organification — the Wolff–Chaikoff effect, from which a normal gland escapes within days — and, more usefully, inhibits the release of stored hormone within hours, which no thionamide can do. In the structure with iodide bound, the ion sits in the same site as perrhenate but 4.07 Å and 4.26 Å from Gln72 and Gln94, making no hydrogen bond of its own.',
    },
    {
      drugKey: 'sodiumiodide',
      name: 'Sodium iodide (and the radioactive version)',
      smiles: SODIUM_IODIDE,
      changedSmarts: '[I-]',
      whatChanged:
        'Only the counterion differs from potassium iodide, so as a drug it is the same thing. What matters is which isotope of iodine the anion happens to be.',
      whatItBuys:
        'The clearest demonstration in pharmacology that the body identifies a substrate chemically and not physically. NIS cannot distinguish ¹³¹I from ¹²⁷I, so the gland concentrates the radioisotope just as eagerly — which turns the transporter into a delivery system that ablates the tissue expressing it. The same indifference is why stable iodide protects after a nuclear release: saturate the pump with the harmless isotope and the harmful one is not taken up.',
    },
  ],
  transferCheck: {
    drugKey: 'potassiumiodide',
    name: 'Potassium iodide',
    smiles: POTASSIUM_IODIDE,
    prompt:
      'Perchlorate blocks the pump and iodide is carried by it, yet both are used to treat hyperthyroidism. Click the ion that is doing the work here.',
    answerSmarts: '[I-]',
    explanation:
      'The iodide, not the potassium. The same transporter, the same site, two opposite relationships to it: perchlorate occupies the site and stops uptake, while iodide is taken up and acts afterwards, inside the follicle, by blocking organification and — the clinically decisive part — by blocking hormone release within hours. Perchlorate deals with the raw material; iodide deals with the stored product. That is why iodide works in thyroid storm and a thionamide does not.',
    hint: 'One of the two ions is a halide. The other is a group 1 metal that dissociates and does nothing.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED (entry facts). RCSB 7UUZ: cryo-EM 3.2 A, rat (Rattus norvegicus) sodium/iodide symporter with perrhenate (REO) and sodium; 7UV0: cryo-EM 3.1 A with iodide (IOD) and sodium. Species is rat, as the lesson states. Earlier note retained: The structural evidence for perchlorate is PERRHENATE (ReO₄⁻) in PDB 7UUZ, not perchlorate itself. Perrhenate is the isostructural, heavier surrogate used precisely because it mimics perchlorate’s tetrahedral geometry and single charge; no perchlorate-bound NIS structure was located. The iodide comparison is PDB 7UV0. Both are NIS structures from the same series, so the comparison is between two depositions rather than within one.',
    'Checked 2026-12-16: VERIFIED by recomputation: in 7UUZ perrhenate oxygens are 2.52 and 2.84 A from Gln72 NE2 and 2.81 A from Gln94 NE2; in 7UV0 iodide is 4.07 A from Gln72 NE2 and 4.26 A from Gln94 NE2. The state-of-the-cycle caveat is not excluded. Earlier note retained: The inference that perchlorate binds the site BETTER than iodide rests on comparing hydrogen-bond distances across those two structures (2.52/2.81 Å for perrhenate oxygens versus 4.07/4.26 Å for bare iodide to the same glutamine nitrogens). This is a structural argument, not an affinity measurement, and the two depositions may represent different states of the transport cycle — which would be an alternative explanation for the difference and is NOT excluded here.',
    'Checked 2026-12-15: 7UUZ and 7UV0 are RAT sodium-iodide symporter structures (Rattus norvegicus, UniProt Q63008), not human. The five named residues sit at the same positions with the same amino acids in human NIS (UniProt Q92911: Met68, Gln72, Met90, Gln94, Trp255), so the author numbers carry over directly. The numbers are the author numbering of the two entries, taken from contacts measured in those coordinates.',
    'Checked 2026-12-16: VERIFIED for the measurement. 7UV0 re-measured: the iodide is 5.26 A and 7.43 A from the two modelled sodium ions. The 2 Na+ : 1 I- stoichiometry itself was not checked. Earlier note retained: The 2 Na⁺ : 1 I⁻ stoichiometry of NIS is standard and was not verified here; in 7UV0 the modelled sodium ions sit 5.26 Å and 7.43 Å from the iodide, so they are not directly coordinating it in that structure.',
    'The Wolff-Chaikoff effect, escape from it within days, and iodide’s inhibition of hormone RELEASE within hours are standard teaching repeated here without a cited source. The release mechanism in particular is poorly characterised.',
    'That thiocyanate and pertechnetate block the same site for the same reason is stated by analogy; no structure of either was examined.',
    'Clinical uses (thyroid storm, preoperative gland shrinkage, radioiodine blockade, the perchlorate discharge test, amiodarone-induced thyrotoxicosis) come from the existing module data and were not re-verified against guidelines.',
    'This lesson has only two pieces because the drug genuinely has only two parts; the four perchlorate oxygens are treated as one group because resonance makes them equivalent, which RDKit confirms by canonicalising them as four identical [O-] atoms.',
  ],
  alsoSee: ['thyroid_hormones', 'thionamides'],
};
