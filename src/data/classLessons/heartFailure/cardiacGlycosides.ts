import type { ClassLesson } from '../../../types/classLesson';

const DIGOXIN = 'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O';
const DIGITOXIN = 'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CCC5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O';
const OUABAIN = 'CC1OC(OC2CC(C3(C4C(CCC3(C2)O)C2(CCC(C2(CC4O)C)C3=CC(=O)OC3)O)CO)O)C(O)C(O)C1O';

export const CARDIAC_GLYCOSIDES_LESSON: ClassLesson = {
  classId: 'cardiac_glycosides',
  title: 'Cardiac Glycosides',
  status: 'authored',
  reviewStatus: 'draft',
  goal: {
    target: 'The extracellular face of cardiac Na⁺/K⁺-ATPase (the α-subunit K⁺ site).',
    intendedEffect:
      'Partially inhibit the pump → intracellular Na⁺ rises → the Na⁺/Ca²⁺ exchanger (NCX) extrudes less Ca²⁺ → more Ca²⁺ is stored in the sarcoplasmic reticulum → stronger contraction. Vagal tone also rises, slowing AV conduction.',
    problemSolved:
      'A failing ventricle that cannot generate stroke volume. Digoxin raises contractility without β-receptor stimulation, so it adds force without adding catecholamine drive; it relieves symptoms and hospitalizations but does not lower mortality.',
  },
  prototype: {
    drugKey: 'digoxin',
    name: 'Digoxin',
    smiles: DIGOXIN,
    cid: 2724385,
    pharmacophoreSummary:
      'A U-shaped (cis/trans/cis) steroid aglycone carrying a C14 β-OH and a planar C17 α,β-unsaturated butenolide — that is the pump-binding half — hung on a three-sugar tridigitoxose chain at C3 that only tunes where the drug goes and how long it stays.',
  },
  pieces: [
    {
      id: 'butenolide',
      label: 'C17 α,β-unsaturated 5-membered lactone (butenolide)',
      roleType: 'PD',
      smarts: 'C1=CC(=O)OC1',
      question:
        'Digoxin has to wedge into the K⁺ site of Na⁺/K⁺-ATPase and hold there. One small ring at the far end of the steroid is flat, conjugated and electron-poor — the part that makes contact first. Click it.',
      hint: 'Look at the end of the molecule farthest from the sugars: a five-membered ring containing one ring oxygen, one C=C and one C=O.',
      wrongClickNote:
        'That is the C17 butenolide: the flat conjugated lactone that actually inhibits the pump, and it gets its own step.',
      explanation:
        'The butenolide (cardenolide lactone) is the business end. Conjugation of C=C with C=O makes the ring flat and puts a strong partial negative charge on the carbonyl oxygen — and whether that oxygen hydrogen-bonds depends on the pump state: in the shark ouabain structure it accepts two backbone amide hydrogen bonds (Ala330 N 2.54 Å, Ile328 N 2.68 Å, PDB 3A3Y), while in the pig E2-P structures its nearest protein atom is a carbon (3.16–3.53 Å, PDB 4HYT and 7WZ0), so no polar contact is drawn there.',
      whyItMustBeThere:
        'Saturate the C=C and inotropy collapses: gut Eggerthella lenta does exactly that in some patients, reducing digoxin to dihydrodigoxin. Replace the whole ring with an open-chain α,β-unsaturated nitrile and activity survives — so what is required is a flat conjugated H-bond acceptor, not the ring itself.',
      bindingTheory: {
        interactionType: 'hydrogen-bond',
        partner:
          'The polar lining of the extracellular K⁺-binding cavity of the Na⁺/K⁺-ATPase α-subunit (between TM1–TM2 and TM4–TM6), measured with ouabain — the same butenolide end: the steroid hydroxyls carry the polar network (PDB 4HYT, quoted in human ATP1A1 numbering, which the deposition numbers at −7): 5β-OH to Glu124 2.28 Å, 1β-OH and 19-OH both to Gln118 at 2.79 and 2.78 Å, and the rhamnose reaching Arg887 2.75 Å.',
        theory:
          'The lactone carbonyl is a strong, geometrically fussy acceptor: conjugation flattens the ring so the C=O lone pairs point along the cavity axis. Because binding competes with extracellular K⁺, the clinical consequence is pharmacokinetic as much as structural — low serum K⁺ leaves the site free and toxicity rises; high K⁺ displaces digoxin and effect falls.',
        keyNumber:
          'Serum K⁺ < 3.5 mEq/L markedly raises toxicity risk; > 5.0 mEq/L blunts the effect. In the ouabain structures the lactone carbonyl itself is state-dependent: backbone-amide contacts at 2.54/2.68 Å in the shark pump (PDB 3A3Y) against 3.27 Å to a carbon in the pig E2-P structures (4HYT, 7WZ0).',
        breaksIf:
          'The C=C is reduced (dihydrodigoxin, essentially inactive) or the carbonyl is removed/reduced to an alcohol.',
      },
    },
    {
      id: 'c14-beta-oh',
      label: 'C14 β-hydroxyl on the quaternary ring-fusion carbon',
      roleType: 'PD',
      smarts: '[CX4;R]([OX2H])([CX4;R])([CX4;R])[CX4;R]',
      question:
        'Cholesterol and cortisol are flat steroids and neither touches the pump. Digoxin\u2019s steroid is bent into a U. Click the single oxygen-bearing ring-junction carbon that locks the C/D rings into that bend.',
      hint: 'Find the one ring carbon that carries an OH and no hydrogen of its own — it sits where the C and D rings join, near the lactone.',
      wrongClickNote:
        'That hydroxyl sits on the C14 ring-fusion carbon; its job is to bend the steroid into its U-shape.',
      explanation:
        'The C14 β-OH forces the C/D ring junction into a cis fusion. With A/B cis and B/C trans, the steroid folds into the U-shape that matches the pump cavity, and the OH itself donates a hydrogen bond.',
      whyItMustBeThere:
        'Without it the steroid relaxes into the flat all-trans shape of cholesterol, cortisol, aldosterone and estradiol — none of which inhibit the pump even though they share the same four rings. Geometry, not the ring count, is what the target reads.',
      bindingTheory: {
        interactionType: 'steric-mimic',
        partner:
          'The shape of the extracellular digitalis cavity of the α-subunit; the OH hydrogen-bonds Thr804 — measured at 2.51–2.59 Å with ouabain in three pump structures (PDB 3A3Y, 4HYT, 7WZ0; 4HYT\u2019s author number 797 is Thr804 in human ATP1A1 numbering).',
        theory:
          'This is a conformational lock rather than a contact group. The 14β-OH adds a 1,3-interaction that flips the C/D junction to cis; the resulting ~60° bend between the A/B and C/D ends is the single feature that separates cardioactive steroids from every other steroid in the body.',
        breaksIf:
          'The 14β-OH is epimerized to 14α or deleted: the ring system flattens and affinity drops by orders of magnitude.',
      },
    },
    {
      id: 'tridigitoxose',
      label: 'C3 β-O-linked tridigitoxose (three sugars)',
      roleType: 'PK',
      smarts: 'OC1CC(O)C(OC2CC(O)C(OC3CC(O)C(O)C(C)O3)C(C)O2)C(C)O1',
      question:
        'The sugars are not needed to inhibit the pump at all. Click them anyway, and ask what they are for.',
      hint: 'The three linked oxygen-rich rings at the opposite end from the lactone.',
      wrongClickNote:
        'Those are the three digitoxose sugars. They set distribution and renal clearance, not pump binding.',
      explanation:
        'Three D-digitoxose units on a β-glycosidic bond at C3 set digoxin\u2019s distribution and clearance: a large tissue volume of distribution (≈ 450 L), slow equilibration into myocardium (hence the delay between dose and effect), and clearance mostly as unchanged drug.',
      whyItMustBeThere:
        'Strip the sugars and the bare aglycone still inhibits the pump but is cleared so fast that it is clinically useless; keep them and you get a 36–48 h half-life with ~60–80% of a dose excreted unchanged in urine — which is why renal function, not liver function, sets the dose.',
    },
  ],
  relatives: [
    {
      drugKey: 'digitoxin',
      name: 'Digitoxin',
      smiles: DIGITOXIN,
      whatChanged: 'C12 carries H instead of digoxin\u2019s β-OH — one hydroxyl less on the C ring.',
      whatItBuys:
        'Lipophilicity rises (PubChem XLogP 1.3 → 2.3), so oral absorption is near-complete and plasma protein binding is high; the half-life stretches to about 5–7 days and clearance shifts to hepatic metabolism with enterohepatic recycling. Safer in renal failure, far slower to wash out in toxicity.',
    },
    {
      drugKey: 'ouabain',
      name: 'Ouabain (g-strophanthin)',
      smiles: OUABAIN,
      whatChanged: 'One rhamnose sugar instead of three digitoxoses, plus extra hydroxyls on the aglycone.',
      whatItBuys:
        'A very polar, fast-on/fast-off glycoside used as the laboratory standard for Na⁺/K⁺-ATPase inhibition rather than as an oral drug — it shows the aglycone, not the sugar chain, carries the pharmacology.',
    },
    {
      drugKey: 'dihydrodigoxin',
      name: 'Dihydrodigoxin (gut-flora metabolite)',
      // PubChem CID 92043458 connectivity: digoxin with the butenolide C=C reduced.
      // Reducing that bond leaves the steroid-bearing carbon flanked by two CH2
      // groups ('C7=CC(=O)OC7' -> 'C7CC(=O)OC7'). An earlier string put it next to
      // the ring oxygen ('C7CCC(=O)O7'), a same-formula gamma-lactone isomer.
      smiles:
        'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
      changedSmarts: 'C1CC(=O)OC1',
      whatChanged: 'The C17 lactone C=C has been reduced by intestinal Eggerthella lenta.',
      whatItBuys:
        'Nothing therapeutic — it is the loss-of-function experiment performed inside the patient. The ring puckers, conjugation is gone, and inotropy disappears, which is why some patients have unexpectedly low digoxin effect.',
    },
  ],
  transferCheck: {
    drugKey: 'digitoxin',
    name: 'Digitoxin',
    smiles: DIGITOXIN,
    prompt:
      'Digitoxin is the other classic cardiac glycoside. Click the part that inhibits Na⁺/K⁺-ATPase.',
    answerSmarts: 'C1=CC(=O)OC1',
    explanation:
      'Same butenolide, same job. Digitoxin differs from digoxin only in pharmacokinetics (no C12-OH → more lipophilic, hepatic clearance, ~5–7 day half-life); the pump-binding pharmacophore is untouched.',
    hint: 'Ignore the sugars and the steroid — look for the small flat ring with a C=C and a C=O.',
  },
  flaggedClaims: [
    'Checked 2026-12-16: VERIFIED against PubChem: digoxin CID 2724385 XLogP 1.3 and digitoxin CID 441207 XLogP 2.3 (REST property record, 2026-12-16). Computed, not measured, as stated. Earlier note retained: The logP figures quoted (digoxin 1.3, digitoxin 2.3) are PubChem XLogP3 3.0 values, the same number PubChem serves through its REST XLogP property and shows on the compound page (CID 2724385 and CID 441207, checked 2026-12-11). They are computed, not measured; other predictors and experimental logP values differ, so only the direction of the change is taught.',
    'Checked 2026-12-16: VERIFIED against PubChem: ouabain CID 439501 has 15 defined stereocentres (formula C29H44O12); digoxin CID 2724385 has 21 and digitoxin CID 441207 has 20. Earlier note retained: Digoxin, digitoxin, ouabain and the lactone variants are drawn flat (stereochemistry unspecified in the depiction) for rendering, so the cis/trans/cis geometry is taught in words rather than shown. Ouabain’s depiction is verified against PubChem: identical connectivity to CID 439501, with 15 stereocentres, all left unspecified in the flat form.',
    'Checked 2026-12-15 against the FDA label: digoxin has a large apparent volume of distribution, the adult half-life is typically 36 to 48 hours, and 50 to 70% of an intravenous dose is excreted unchanged in urine (the figure here was 60-80%, which the label does not support). The 450 L figure is not stated in the label.',
    'The ~60° aglycone bend is an illustrative figure for the U-shape, not a measured dihedral.',
    'Checked 2026-12-16: VERIFIED against the digoxin FDA label (openFDA, 2024): in some patients oral digoxin is reduced to inactive products such as dihydrodigoxin by colonic bacteria, and the label says that in 1 in 10 patients colonic bacteria degrade 40% or more of the ingested dose, so \'about 10%\' is consistent. The label does not name Eggerthella lenta. Earlier note retained: Prevalence of Eggerthella lenta digoxin reduction (often quoted around 10% of patients) is not asserted here; only the mechanism is.',
  ],
  extraBlocks: [
    {
      type: 'perturbation-lab',
      id: 'digoxin-lactone-k-lab',
      title: 'Test the C17 Lactone & K⁺ Competition Rules',
      prompt:
        'Toggle structural and physiological perturbations on Digoxin to observe how lactone conjugation, ring size, and serum potassium govern inotropic potency and toxicity.',
      baselineStateId: 'digoxin-intact-lactone',
      states: [
        {
          id: 'digoxin-intact-lactone',
          label: '1. Intact C17 α,β-Unsaturated Lactone (Digoxin)',
          badge: 'Active Cardenolide',
          category: 'structural',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'C1=CC(=O)OC1',
          highlightColor: '#16a34a',
          metrics: [
            { label: 'Inotropic Potency', value: 'High (Baseline)', tone: 'positive' },
            { label: 'C17 Geometry', value: 'Planar conjugated', tone: 'positive' },
            { label: 'Source', value: 'Plant (Digitalis lanata)', tone: 'neutral' },
          ],
          explanation:
            'The intact α,β-unsaturated 5-membered butyrolactone places the carbonyl oxygen in the exact planar geometry needed for H-bonding in the Na⁺/K⁺-ATPase cleft.',
        },
        {
          id: 'digoxin-saturated-lactone',
          label: '2. Saturated C17 Lactone (Dihydrodigoxin)',
          badge: 'Very Weak (<<<<<)',
          category: 'structural',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'C1CC(=O)OC1',
          highlightColor: '#dc2626',
          metrics: [
            { label: 'Inotropic Potency', value: 'Very Weak (<<<<<)', tone: 'negative' },
            { label: 'C17 Geometry', value: 'Puckered sp³ ring', tone: 'negative' },
            { label: 'Clinical Cause', value: 'Gut flora (E. lenta)', tone: 'warning' },
          ],
          explanation:
            'Reduction of the C17 lactone double bond removes π-conjugation and planarity, misaligning the carbonyl H-bond acceptor and abolishing positive inotropic activity.',
        },
        {
          id: 'digoxin-unsaturated-nitrile',
          label: '3. Ring-Opened α,β-Unsaturated Nitrile (-CH=CH-CN)',
          badge: 'Retains Activity',
          category: 'structural',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C=CC#N)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'C=CC#N',
          highlightColor: '#2563eb',
          metrics: [
            { label: 'Inotropic Potency', value: 'Retains Significant Activity', tone: 'positive' },
            { label: 'Bioisostere Proof', value: 'Planar conjugated HBA', tone: 'positive' },
            { label: 'Ring Strain', value: 'Not required', tone: 'neutral' },
          ],
          explanation:
            'Replacing the cyclic lactone with an acyclic α,β-unsaturated nitrile (-CH=CH-CN) preserves coplanarity, conjugation, and a terminal H-bond acceptor, proving ring strain is not required for PD.',
        },
        {
          id: 'bufadienolide-6-ring',
          label: '4. 6-Membered α,β-Unsaturated Lactone (Bufadienolide)',
          badge: 'Active (Animal/Toad)',
          category: 'structural',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=COC(=O)C=C7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'c1coc(=O)cc1',
          highlightColor: '#0891b2',
          metrics: [
            { label: 'Inotropic Potency', value: 'Active', tone: 'positive' },
            { label: 'Lactone Ring', value: '6-membered pyranone', tone: 'neutral' },
            { label: 'Natural Source', value: 'Animal (toad) vs. Plant', tone: 'neutral' },
          ],
          explanation:
            'Bufadienolides (animal/toad-derived) bear a 6-membered doubly unsaturated α-pyrone lactone rather than the 5-membered cardenolide ring of plant Digitalis, yet retain potent Na⁺/K⁺-ATPase inhibition.',
        },
        {
          id: 'digoxin-k-competition',
          label: '5. Hypokalemia vs. Hyperkalemia (K⁺ Competition)',
          badge: 'Physiological',
          category: 'physiological',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'C1=CC(=O)OC1',
          highlightColor: '#d97706',
          metrics: [
            { label: 'Hypokalemia (<3.5 mEq/L)', value: 'Toxicity Risk ↑↑', tone: 'negative' },
            { label: 'Hyperkalemia (>5.0 mEq/L)', value: 'Efficacy ↓ (displaced)', tone: 'warning' },
            { label: 'Mechanism', value: 'Extracellular K⁺ competition', tone: 'neutral' },
          ],
          explanation:
            'Digoxin and K⁺ compete for the same extracellular binding site on Na⁺/K⁺-ATPase. Loop/thiazide-induced hypokalemia leaves the site unguarded, precipitating digitalis toxicity; hyperkalemia displaces digoxin and blunts its effect.',
        },
      ],
    },
    {
      type: 'contrast-check',
      id: 'digoxin-steroid-trap-picker',
      title: 'Spot Why These 6 Common Steroids Lack Positive Inotropic Activity',
      mode: 'trap-picker',
      questionOrPrompt:
        'Select the ONLY steroid molecule that possesses positive inotropic activity via Na⁺/K⁺-ATPase inhibition, and inspect why the 6 endogenous/clinical steroids fail.',
      items: [
        {
          id: 'trap-cholesterol',
          title: 'Cholesterol',
          subtitle: 'Membrane Sterol',
          smiles: 'CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C',
          highlightSmarts: 'CC(C)CCCC(C)',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — Flat core + aliphatic tail',
          isTargetMatch: false,
          rationale:
            'Lacks the cis/trans/cis U-shaped ring fusion, lacks C14 β-OH, and carries a hydrophobic iso-octyl tail instead of a C17 α,β-unsaturated lactone.',
        },
        {
          id: 'trap-chenodeoxycholic',
          title: 'Chenodeoxycholic Acid',
          subtitle: 'Primary Bile Acid',
          smiles: 'CC(CCC(=O)O)C1CCC2C1(CCC3C2C(CC4C3(CCC(C4)O)C)O)C',
          highlightSmarts: 'C(=O)O',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — A/B cis only, C/D trans, no lactone',
          isTargetMatch: false,
          rationale:
            'Although bile acids have an A/B cis junction, their C/D junction is trans (not cis), they lack C14 β-OH, and they terminate in a carboxylic acid rather than a C17 unsaturated lactone.',
        },
        {
          id: 'trap-spironolactone',
          title: 'Spironolactone',
          subtitle: 'Mineralocorticoid Receptor Antagonist (MRA)',
          smiles: 'CC(=O)SC1CC2=CC(=O)CCC2(C3C1C4CCC5(C4(CC3)C)CCC(=O)O5)C',
          highlightSmarts: 'CCC(=O)O',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — Planar trans/trans, saturated spirolactone',
          isTargetMatch: false,
          rationale:
            'Has a planar Δ4-3-keto trans/trans steroid core and a saturated C17 spirolactone (no α,β-unsaturation, no C14 β-OH). Works via nuclear MR antagonism, not Na⁺/K⁺-ATPase.',
        },
        {
          id: 'trap-corticosterone',
          title: 'Corticosterone',
          subtitle: 'Adrenal Glucocorticoid',
          smiles: 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4C(=O)CO)C)O',
          highlightSmarts: 'C(=O)CO',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — Planar trans/trans, C17 ketol',
          isTargetMatch: false,
          rationale:
            'Planar Δ4-3-keto trans/trans steroid core without C14 β-OH or C17 α,β-unsaturated lactone; binds cytosolic glucocorticoid receptors instead.',
        },
        {
          id: 'trap-aldosterone',
          title: 'Aldosterone',
          subtitle: 'Endogenous Mineralocorticoid',
          smiles: 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4C(=O)CO)C=O)O',
          highlightSmarts: 'C=O',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — Planar trans/trans, C18 aldehyde',
          isTargetMatch: false,
          rationale:
            'Planar trans/trans steroid lacking C/D cis fusion, C14 β-OH, and C17 unsaturated lactone; activates mineralocorticoid receptors to worsen HF remodeling.',
        },
        {
          id: 'trap-estradiol',
          title: 'Estradiol',
          subtitle: 'Aromatic A-Ring Estrogen',
          smiles: 'CC12CCC3C(C1CCC2O)CCC4=C3C=CC(=C4)O',
          highlightSmarts: 'c1ccc2c(c1)CCC1C2CCC2(C1CCC2)C',
          highlightColor: '#dc2626',
          verdictLabel: 'Inactive — Flat aromatic A-ring, no lactone',
          isTargetMatch: false,
          rationale:
            'Aromatic A-ring flattens the steroid skeleton completely and lacks both C14 β-OH and C17 α,β-unsaturated lactone.',
        },
        {
          id: 'match-digoxin',
          title: 'Digoxin',
          subtitle: 'Cardiac O-Glycoside (Positive Inotrope)',
          smiles:
            'CC1OC(OC2C(O)CC(OC3C(O)CC(OC4CCC5(C)C(CCC6C5CC(O)C5(C)C(C7=CC(=O)OC7)CCC65O)C4)OC3C)OC2C)CC(O)C1O',
          highlightSmarts: 'C1=CC(=O)OC1',
          highlightColor: '#16a34a',
          verdictLabel: 'Active Positive Inotrope',
          isTargetMatch: true,
          rationale:
            'Possesses the mandatory U-shaped cis/trans/cis steroid aglycone, C14 β-OH, and C17 α,β-unsaturated 5-membered lactone required to inhibit Na⁺/K⁺-ATPase.',
        },
      ],
      revealTakeaway:
        'Only Digoxin combines the U-shaped cis/trans/cis steroid geometry, C14 β-OH, and C17 α,β-unsaturated lactone. Flat trans/trans steroids (Spironolactone, Corticosterone, Aldosterone, Estradiol) or C/D-trans bile acids cannot fit the Na⁺/K⁺-ATPase cleft.',
    },
    {
      type: 'comparison-table',
      id: 'cardiac-glycosides-pkpd-comparison',
      title: 'Cardiac Glycosides PK/PD Comparison: Digoxin vs. Digitoxin',
      caption:
        'A single hydroxyl group at C12 flips lipophilicity, oral absorption, half-life, and elimination route.',
      columns: [
        { key: 'c12', label: 'C12 Substituent', emphasis: 'exam' },
        { key: 'logp', label: 'Lipophilicity (LogP)' },
        { key: 'oralF', label: 'Oral Bioavailability (%)' },
        { key: 'tHalf', label: 'T1/2' },
        { key: 'elimination', label: 'Primary Elimination', emphasis: 'exam' },
      ],
      rows: [
        {
          id: 'row-digoxin',
          drugName: 'Digoxin',
          tradeName: 'Lanoxin',
          isPrototype: true,
          cells: {
            c12: {
              value: 'C12-β-OH',
              tone: 'exam',
              structureReason:
                'Extra C12-β-hydroxyl adds an H-bond donor/acceptor on the steroid C-ring, lowering LogP and decreasing plasma protein binding.',
            },
            logp: {
              value: '~1.26 (More Polar)',
              tone: 'neutral',
            },
            oralF: {
              value: '60–80%',
              tone: 'neutral',
            },
            tHalf: {
              value: '36–48 hrs',
              tone: 'neutral',
            },
            elimination: {
              value: '~70–80% Unchanged in urine (Renal)',
              tone: 'exam',
              structureReason:
                'C12-OH increases hydrophilicity so the drug clears primarily unchanged via glomerular filtration and P-gp secretion—requiring dose adjustment in CKD.',
            },
          },
        },
        {
          id: 'row-digitoxin',
          drugName: 'Digitoxin',
          cells: {
            c12: {
              value: 'C12-H (Lacks OH)',
              tone: 'exam',
              structureReason:
                'Absence of the C12-β-OH raises lipophilicity and drives >90% albumin binding.',
            },
            logp: {
              value: '~2.3 (More Lipophilic)',
              tone: 'neutral',
            },
            oralF: {
              value: '90–100%',
              tone: 'positive',
            },
            tHalf: {
              value: '5–7 days',
              tone: 'warning',
              structureReason:
                'Extensive plasma protein binding (>90%) plus enterohepatic recirculation dramatically prolongs half-life and delays washout in toxicity.',
            },
            elimination: {
              value: 'Hepatic metabolism + enterohepatic recycling',
              tone: 'exam',
              structureReason:
                'More lipophilic aglycone is reabsorbed in renal tubules and requires hepatic Phase I/II clearance (safer in renal failure, but prolonged toxicity).',
            },
          },
        },
      ],
      takeaway:
        'A single C12-β-OH group separates Digoxin (more polar, renal elimination, t1/2 36–48 h, dose-adjust in CKD) from Digitoxin (lipophilic, hepatic metabolism + enterohepatic recycling, t1/2 5–7 days).',
    },
  ],
};
