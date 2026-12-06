import type { GuidedModuleLesson } from '../../types/guidedLesson';

export const HEART_FAILURE_GUIDED_LESSON: GuidedModuleLesson = {
  moduleId: 'heart_failure_mcp2',
  title: 'Heart Failure Pharmacotherapy & Medicinal Chemistry',
  subtitle:
    'From hemodynamic neurohormonal cascade to cardiac glycosides, PDE3 inodilators, HCN funny-current blockade, and ARNI supramolecular design',
  authorNote:
    'Flagship 5-chapter guided curriculum integrating pathophysiology, structure-activity relationships (SAR), prodrug bioactivation, and clinical pharmacokinetics.',
  cascadeIntro: {
    clinicalProblem: 'Systolic (HFrEF) vs. Diastolic (HFpEF) Heart Failure',
    pathophysiologySummary:
      'Low cardiac output triggers compensatory SNS and RAAS activation, causing tachycardia, vasoconstriction, Na⁺/fluid retention, and adverse cardiac remodeling.',
    stages: [
      {
        id: 'low-output',
        stepNumber: 1,
        title: 'Reduced Cardiac Output & Elevated Filling Pressures',
        description:
          'Impaired ventricular ejection (HFrEF) or relaxation (HFpEF) lowers stroke volume and renal perfusion while backing up venous pressure into pulmonary and systemic beds.',
        consequences: [
          'Pulmonary & peripheral venous congestion (edema, dyspnea)',
          'Reduced renal perfusion triggering baroreceptor & macula densa reflexes',
          'Acute decompensated low-output states requiring short-term inotropic or vasodilatory rescue',
        ],
        targetChapterIds: [
          'hf-ch1-vasodilators-vericiguat',
          'hf-ch2-cardiac-glycosides-digoxin',
          'hf-ch3-pde3-milrinone',
        ],
      },
      {
        id: 'sns-raas-compensation',
        stepNumber: 2,
        title: 'Compensatory SNS & RAAS Hyperactivation',
        description:
          'Baroreceptor unloading drives norepinephrine surge (β₁-mediated tachycardia and increased myocardial O₂ demand) alongside renin-angiotensin-aldosterone activation (arteriolar vasoconstriction and Na⁺/water retention).',
        consequences: [
          'Elevated heart rate shortens diastolic filling time and worsens ischemia',
          'Angiotensin II-mediated afterload surge further depresses stroke volume',
          'Catecholamine toxicity and β₁-receptor downregulation',
        ],
        targetChapterIds: [
          'hf-ch4-autonomic-ivabradine',
          'hf-ch5-raas-entresto',
        ],
      },
      {
        id: 'chronic-overload-remodeling',
        stepNumber: 3,
        title: 'Chronic Volume Overload & Ventricular Remodeling',
        description:
          'Sustained Angiotensin II, aldosterone, and sympathetic signaling promote myocyte hypertrophy, interstitial fibrosis, and progressive chamber dilation—accelerating mortality unless interrupted by guideline-directed medical therapy.',
        consequences: [
          'Maladaptive ventricular fibrosis and eccentric hypertrophy',
          'Natriuretic peptide (ANP/BNP) depletion via neprilysin degradation',
          'Arrhythmogenic substrate and progressive pump failure',
        ],
        targetChapterIds: [
          'hf-ch1-vasodilators-vericiguat',
          'hf-ch4-autonomic-ivabradine',
          'hf-ch5-raas-entresto',
        ],
      },
    ],
  },
  chapters: [
    // =========================================================================
    // CHAPTER 1: Diuretics & Vasodilators — Vericiguat
    // =========================================================================
    {
      id: 'hf-ch1-vasodilators-vericiguat',
      title: 'Diuretics & Vasodilators: sGC Stimulation with Vericiguat',
      drugClassLabel: 'Soluble Guanylate Cyclase (sGC) Stimulator',
      learningGoal:
        'Map the heme-independent sGC-stimulating pharmacophore of Vericiguat against its N-glucuronidation metabolic handle and embryo-fetal safety profile.',
      depthMode: 'concise-single-drug',
      addressedStageIds: ['low-output', 'chronic-overload-remodeling'],
      cascadeAnchorNote:
        'Restores NO-sGC-cGMP signaling to promote vasodilation and blunt maladaptive remodeling when endothelial nitric oxide bioavailability is impaired.',
      prototypeDrugIds: [],
      moaMechanismSummary:
        'Vericiguat directly stimulates soluble guanylate cyclase (sGC) independently of and synergistically with endogenous nitric oxide (NO), elevating intracellular cGMP to relax vascular smooth muscle and improve myocardial compliance.',
      clinicalTakeaways: [
        'Pyrazolo[3,4-b]pyridine core + 2-aminopyrimidine pharmacophore drives heme-independent sGC stimulation and cGMP generation.',
        'Methylcarbamate moiety is the primary site of UGT1A9/UGT1A1-mediated N-glucuronidation (minimal CYP450 drug-drug interactions).',
        'Boxed Warning: Contraindicated in pregnancy due to embryo-fetal toxicity; avoid co-administration with PDE5 inhibitors or long-acting nitrates (hypotension risk).',
      ],
      blocks: [
        {
          type: 'moiety-role',
          id: 'vericiguat-moiety-map',
          title: 'Vericiguat: sGC Pharmacophore vs. N-Glucuronidation Handle',
          drugName: 'Vericiguat (Verquvo)',
          smiles: 'COC(=O)NC1=C(N=C(N=C1N)C2=NN(C3=C2C=C(C=N3)F)CC4=CC=CC=C4F)N',
          cid: 71667028,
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
                'Hydrogen-bonding donor/acceptor array that mediates heme-independent stimulation of sGC, boosting cGMP synthesis even under oxidative stress.',
              clinicalImpact:
                'Directly restores cGMP-dependent vasodilation and reduces hospitalization in worsening HFrEF.',
              whyItMatters:
                'Directly stimulates oxidized/heme-free sGC in failing myocardium where nitric oxide bioavailability is depleted.',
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
    },

    // =========================================================================
    // CHAPTER 2: Cardiac Glycosides — Digoxin
    // =========================================================================
    {
      id: 'hf-ch2-cardiac-glycosides-digoxin',
      title: 'Cardiac Glycosides: Digoxin SAR, Stereochemistry & K⁺ Competition',
      drugClassLabel: 'Cardiac O-Glycoside / Na⁺/K⁺-ATPase Inhibitor',
      learningGoal:
        'Distinguish the PK-governing glycone from the PD-governing cis/trans/cis aglycone, test C17 lactone and K⁺ competition rules, and spot why common steroids lack inotropic activity.',
      depthMode: 'full-sar',
      addressedStageIds: ['low-output'],
      cascadeAnchorNote:
        'Inhibits myocardial Na⁺/K⁺-ATPase to raise intracellular Na⁺, slow NCX Ca²⁺ extrusion, and boost sarcoplasmic reticulum Ca²⁺ for positive inotropy without worsening mortality.',
      prototypeDrugIds: ['digoxin'],
      moaMechanismSummary:
        'Digoxin reversibly binds the extracellular α-subunit of cardiac Na⁺/K⁺-ATPase, competing with K⁺. Elevated intracellular Na⁺ suppresses the Na⁺/Ca²⁺ exchanger (NCX), increasing sarcoplasmic Ca²⁺ stores and myocardial contractility.',
      clinicalTakeaways: [
        'Aglycone = PD (Na⁺/K⁺-ATPase inhibition); 3-sugar tridigitoxose glycone = PK (2-compartment Vd ~450 L, ~60-80% renal unchanged, t1/2 36-48 h).',
        'U-shaped cis/trans/cis (A/B cis, B/C trans, C/D cis) steroid fusion, C14 β-OH, and conjugated C17 α,β-unsaturated lactone (or nitrile isostere) are mandatory for inotropy.',
        'Hypokalemia potentiates digoxin toxicity (less K⁺ competes at the pump); hyperkalemia displaces digoxin and reduces efficacy.',
      ],
      blocks: [
        {
          type: 'moiety-role',
          id: 'digoxin-moiety-map',
          title: 'Digoxin: Glycone (PK) vs. U-Shaped Aglycone & C17 Lactone (PD)',
          drugName: 'Digoxin (Lanoxin)',
          smiles:
            'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8=CC(=O)OC8)O)C)C)C)C)O)O)O',
          cid: 2724385,
          moieties: [
            {
              id: 'digoxin-glycone-pk',
              label: '3-Sugar Tridigitoxose Glycone (C3 β-O-Glycoside)',
              roleType: 'PK',
              colorHex: '#d97706',
              smarts: 'OC1CC(O)C(OC2CC(O)C(OC3CC(O)C(O)C(C)O3)C(C)O2)C(C)O1',
              summary:
                'Three D-digitoxose sugars linked via β-glycosidic bonds; not strictly required for pump binding but govern tissue distribution and slow dissociation.',
              clinicalImpact:
                'Drives 2-compartment kinetics (Vd ~450 L, slow blood-to-myocardium equilibration) and ~80% unchanged renal elimination (t1/2 36-48 h).',
              whyItMatters:
                'Controls tissue distribution and renal clearance; loss of the sugars (aglycone alone) causes rapid elimination and brief, unusable inotropy.',
              exampleDrugs: ['Digoxin', 'Digitoxin'],
            },
            {
              id: 'digoxin-aglycone-pd',
              label: 'cis/trans/cis U-Shaped Steroid Aglycone + C14 β-OH',
              roleType: 'PD',
              colorHex: '#16a34a',
              smarts: '[C;R]([OH])([C;R])[C;R]',
              summary:
                'A/B cis, B/C trans, and C/D cis junctions (enforced by C14 β-OH) bend the steroid into a rigid U-shape complementary to the Na⁺/K⁺-ATPase pocket.',
              clinicalImpact:
                'Essential for target recognition; planar trans/trans/trans steroids (glucocorticoids, cholesterol) cannot bind the pump.',
              whyItMatters:
                'The bent cis/trans/cis ring junction creates the exact 3D U-shape needed to wedge into the extracellular Na+/K+-ATPase α-subunit.',
              exampleDrugs: ['Digoxin', 'Digitoxin', 'Ouabain'],
            },
            {
              id: 'digoxin-lactone-pd',
              label: 'C17 α,β-Unsaturated 5-Membered Lactone (Butyrolactone)',
              roleType: 'PD',
              colorHex: '#2563eb',
              smarts: 'C1=CC(=O)OC1',
              summary:
                'Planar conjugated carbonyl system providing essential H-bond acceptor and Michael-like dipole geometry inside the α-subunit cleft.',
              clinicalImpact:
                'Gut flora (Eggerthella lenta) can reduce this double bond to inactive dihydrodigoxin in ~10% of patients.',
              whyItMatters:
                'The conjugated C=C-C=O dipole is mandatory for pump inhibition; saturation by gut bacteria abolishes positive inotropy.',
              exampleDrugs: ['Digoxin', 'Digitoxin', 'Ouabain'],
            },
          ],
        },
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8=CC(=O)OC8)O)C)C)C)C)O)O)O',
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8CCC(=O)O8)O)C)C)C)C)O)O)O',
              highlightSmarts: 'C1CCC(=O)O1',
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C=CC#N)O)C)C)C)C)O)O)O',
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8=COC(=O)C=C8)O)C)C)C)C)O)O)O',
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8=CC(=O)OC8)O)C)C)C)C)O)O)O',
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
                'CC1C(C(C(C(O1)OC2C(OC(CC2O)OC3C(OC(CC3O)OC4CCC5(C(C4)CCC6C5CCC7(C6(CCC7C8=CC(=O)OC8)O)C)C)C)C)O)O)O',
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
    },

    // =========================================================================
    // CHAPTER 3: PDE3 Inhibitors — Milrinone
    // =========================================================================
    {
      id: 'hf-ch3-pde3-milrinone',
      title: 'PDE3 Inhibitors: Milrinone Inodilator SAR & Lactate Salt PK',
      drugClassLabel: 'Phosphodiesterase-3 (PDE3) Inhibitor / Inodilator',
      learningGoal:
        'Identify the cAMP-mimetic bipyridine/pyridone/nitrile pharmacophore of Milrinone and contrast free-base insolubility against the IV lactate salt and renal clearance.',
      depthMode: 'full-sar',
      addressedStageIds: ['low-output'],
      cascadeAnchorNote:
        'Provides rapid IV inotropic + vasodilatory support ("inodilator") in acute decompensated heart failure by preventing cAMP breakdown in myocardium and vascular smooth muscle.',
      prototypeDrugIds: ['milrinone'],
      moaMechanismSummary:
        'Milrinone competitively inhibits phosphodiesterase-3 (PDE3), raising intracellular cAMP in cardiac myocytes (positive inotropy via PKA/Ca²⁺ influx) and vascular smooth muscle (vasodilation, lowering preload and afterload).',
      clinicalTakeaways: [
        '2-Pyridone lactam H-bond motif and C5-nitrile mimic the adenine/phosphate geometry of cAMP inside the PDE3 catalytic site.',
        'Weakly basic pyridine N (pKa ~5.25) and low lipophilicity (cLogP -0.03) make the free base poorly soluble; IV formulation requires the lactate salt.',
        'Eliminated ~80-85% unchanged in urine (acute HF t1/2 ~2 h): dose-adjust in renal dysfunction, NOT hepatic dysfunction.',
      ],
      blocks: [
        {
          type: 'moiety-role',
          id: 'milrinone-moiety-map',
          title: 'Milrinone: cAMP-Mimetic Bipyridine Core vs. Pyridine Salt Handle',
          drugName: 'Milrinone (Primacor)',
          smiles: 'CC1=C(C(=O)NC=C1C#N)C2=CC=NC=C2',
          cid: 4197,
          preserveCounterion: false,
          moieties: [
            {
              id: 'milrinone-bipyridine-core',
              label: 'Bipyridine Heteroaromatic Core',
              roleType: 'CORE',
              colorHex: '#2563eb',
              smarts: 'n1ccc(cc1)-c2ccc[nH]c2=O',
              summary:
                'Planar biaryl scaffold bridging the 4-pyridyl and 2-pyridone rings to mimic the purine base of cAMP.',
              clinicalImpact:
                'Provides rigid π-stacking inside the PDE3 catalytic pocket.',
              whyItMatters:
                'Planar biaryl geometry mimics the purine ring of cAMP to anchor competitive PDE3 inhibition.',
              exampleDrugs: ['Milrinone', 'Inamrinone'],
            },
            {
              id: 'milrinone-pyridone-pd',
              label: '2-Pyridone Lactam H-Bond Motif',
              roleType: 'PD',
              colorHex: '#16a34a',
              smarts: 'O=c1[nH]cccc1',
              summary:
                'Bidirectional H-bond donor/acceptor lactam mimicking the Watson-Crick edge of cAMP.',
              clinicalImpact:
                'Anchors Milrinone in the PDE3 active site for competitive cAMP blockade.',
              whyItMatters:
                'Donates and accepts hydrogen bonds at the PDE3 invariant glutamine, directly competing with endogenous cAMP.',
              exampleDrugs: ['Milrinone', 'Inamrinone'],
            },
            {
              id: 'milrinone-nitrile-pd',
              label: 'C5-Carbonitrile (-C#N)',
              roleType: 'PD',
              colorHex: '#0891b2',
              smarts: 'C#N',
              summary:
                'Electron-withdrawing polar nitrile substituent engaging key pocket residues and boosting PDE3 selectivity over PDE4.',
              clinicalImpact:
                'Confers high inodilator potency without needing a bulky lipophilic tail.',
              whyItMatters:
                'Swapping inamrinone’s amino group for a C5-carbonitrile boosts PDE3 potency ~10–30x and eliminates thrombocytopenia risk.',
              exampleDrugs: ['Milrinone'],
            },
            {
              id: 'milrinone-pyridine-pk',
              label: 'Basic Pyridine Nitrogen (pKa ~5.25, cLogP -0.03)',
              roleType: 'PK',
              colorHex: '#d97706',
              smarts: 'c1ccncc1',
              summary:
                'Weakly basic pyridine nitrogen enables salt formation with lactic acid for IV delivery while keeping polarity high (cLogP -0.03).',
              clinicalImpact:
                'Drives ~80-85% unchanged renal excretion (t1/2 ~2 h); requires renal—not hepatic—dose adjustment.',
              whyItMatters:
                'Weakly basic pyridine allows IV lactate salt formulation while keeping cLogP near 0 for rapid renal clearance.',
              exampleDrugs: ['Milrinone', 'Inamrinone'],
            },
          ],
        },
        {
          type: 'perturbation-lab',
          id: 'milrinone-salt-renal-lab',
          title: 'Free Base vs. Lactate Salt & Renal Clearance',
          prompt:
            'Compare Milrinone free base against its IV lactate salt formulation to see how counterion pairing solves aqueous solubility without altering hepatic/renal clearance.',
          baselineStateId: 'milrinone-free-base',
          states: [
            {
              id: 'milrinone-free-base',
              label: '1. Milrinone Free Base',
              badge: 'Poor Aqueous Solubility',
              category: 'salt-form',
              smiles: 'CC1=C(C(=O)NC=C1C#N)C2=CC=NC=C2',
              highlightSmarts: 'c1ccncc1',
              highlightColor: '#d97706',
              preserveCounterion: false,
              metrics: [
                { label: 'cLogP / pKa', value: 'cLogP -0.03 | pKa 5.25', tone: 'neutral' },
                { label: 'Aqueous Solubility', value: 'Poor (crystalline)', tone: 'negative' },
                { label: 'IV Utility', value: 'Unsuitable for bolus/infusion', tone: 'warning' },
              ],
              explanation:
                'Despite low lipophilicity (cLogP -0.03), strong crystal lattice packing and weak basicity (pKa ~5.25) limit neutral free-base water solubility for concentrated IV acute HF resuscitation.',
            },
            {
              id: 'milrinone-lactate-salt',
              label: '2. Milrinone Lactate Salt (IV)',
              badge: 'IV-Ready Aqueous Solubility',
              category: 'salt-form',
              smiles: 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2.CC(C(=O)O)O',
              highlightSmarts: 'CC(C(=O)O)O',
              highlightColor: '#16a34a',
              preserveCounterion: true,
              metrics: [
                { label: 'IV Solubility', value: 'High (IV-ready)', tone: 'positive' },
                { label: 'Acute HF t1/2', value: '~2 h (fast onset)', tone: 'positive' },
                { label: 'Elimination', value: '80-85% unchanged renal', tone: 'warning' },
              ],
              explanation:
                'Formulation as the lactate salt yields an IV-ready aqueous solution for acute decompensated HF (t1/2 ~2 h). Because ~80-85% is excreted unchanged in urine, adjust dose in renal dysfunction—NOT hepatic dysfunction.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // CHAPTER 4: Autonomic & HCN Channel Modulators — Ivabradine
    // =========================================================================
    {
      id: 'hf-ch4-autonomic-ivabradine',
      title: 'Autonomic & Funny Current (If) Blockade: Catecholamines, β-Blockers & Ivabradine',
      drugClassLabel: 'β₁-Agonists vs. β-Blockers vs. Selective HCN/If Blocker',
      learningGoal:
        'Contrast acute β₁-agonists, chronic mortality-reducing β-blockers, and selective SA-node If blockade (Ivabradine), and map Ivabradine’s active N-demethylation vs. inactive O-demethylation.',
      depthMode: 'contrast-pair',
      addressedStageIds: ['sns-raas-compensation', 'chronic-overload-remodeling'],
      cascadeAnchorNote:
        'Interrupts sympathetic tachycardia and catecholamine toxicity; Ivabradine selectively slows SA-node diastolic depolarization without depressing ventricular contractility.',
      prototypeDrugIds: ['dobutamine', 'metoprolol', 'carvedilol', 'ivabradine'],
      moaMechanismSummary:
        'Dobutamine stimulates β₁ receptors (acute inotropy); Metoprolol/Carvedilol block β₁ (and α₁/ROS for Carvedilol) to improve chronic survival; Ivabradine enters open HCN4 channels from the intracellular side to selectively block SA-node funny current (If).',
      clinicalTakeaways: [
        'Dopamine/Dobutamine (catechol-ethylamines) raise HR and contractility for acute IV rescue but increase chronic mortality and are degraded by COMT.',
        'Metoprolol and Carvedilol (aryl-oxypropanolamines) lower HR and acutely reduce contractility, yet reverse remodeling and improve long-term HFrEF survival.',
        'Ivabradine (benzoazepin-2-one + benzocyclobutane) selectively lowers HR WITHOUT reducing contractility; CYP3A4 N-demethylation yields an active metabolite, whereas O-demethylation inactivates it.',
      ],
      blocks: [
        {
          type: 'contrast-check',
          id: 'autonomic-ivabradine-tradeoff-matrix',
          title: 'Tradeoff Matrix: β₁-Agonists vs. β-Blockers vs. If Blocker (Ivabradine)',
          mode: 'tradeoff-matrix',
          questionOrPrompt:
            'Compare the chemical scaffolds, hemodynamic tradeoffs (HR vs. contractility), and clinical survival outcomes across these three heart failure classes.',
          items: [
            {
              id: 'matrix-dobutamine',
              title: 'Dopamine / Dobutamine',
              subtitle: 'Catechol-ethylamines (β₁-Agonists)',
              smiles: 'CC(CCc1ccc(O)cc1)NCCc2ccc(O)c(O)c2',
              highlightSmarts: 'c1ccc(O)c(O)c1',
              highlightColor: '#d97706',
              verdictLabel: '↑ HR & ↑ Contractility (IV Acute Only)',
              rationale:
                'Ortho-diphenol catechol ring binds β₁-adrenoceptors to boost cAMP/inotropy for acute cardiogenic shock, but rapid COMT methylation precludes oral use and chronic stimulation worsens mortality.',
              attributes: [
                { label: 'Scaffold', value: 'Catechol-ethylamine' },
                { label: 'HR / Contractility', value: '↑ HR, ↑ Contractility' },
                { label: 'Setting', value: 'IV acute decompensation' },
              ],
            },
            {
              id: 'matrix-beta-blockers',
              title: 'Metoprolol / Carvedilol',
              subtitle: 'Aryl-oxypropanolamines (β-Blockers)',
              smiles: 'COC1=CC=CC=C1OCCNCC(COC2=CC=CC3=C2C4=CC=CC=C4N3)O',
              highlightSmarts: 'OCC(O)CN',
              highlightColor: '#2563eb',
              verdictLabel: '↓ HR & ↓ Contractility (↑ Long-Term Survival)',
              rationale:
                'Aryl-oxypropanolamine linker blocks cardiac β₁ receptors (plus α₁ vasodilation & carbazole antioxidant protection for Carvedilol), reversing remodeling and improving long-term HFrEF survival.',
              attributes: [
                { label: 'Scaffold', value: 'Aryl-oxypropanolamine' },
                { label: 'HR / Contractility', value: '↓ HR, ↓ Contractility (acute)' },
                { label: 'Survival', value: '↑ Long-term HFrEF survival' },
              ],
            },
            {
              id: 'matrix-ivabradine',
              title: 'Ivabradine',
              subtitle: 'Benzoazepin-2-one (Selective SA-Node If Blocker)',
              smiles:
                'COc1cc2c(cc1OC)C(CN(C)CCCN1CCc3cc(OC)c(OC)cc3C(=O)C1)C2',
              highlightSmarts: 'O=C1CNCCc2ccccc21',
              highlightColor: '#16a34a',
              verdictLabel: '↓ HR WITHOUT ↓ Contractility',
              rationale:
                'Blocks open HCN4 pacemaker channels in the SA node from the intracellular face, lowering heart rate and myocardial O₂ demand without depressing ventricular contractility or blood pressure.',
              attributes: [
                { label: 'Scaffold', value: 'Benzoazepin-2-one + Benzocyclobutane' },
                { label: 'HR / Contractility', value: '↓ HR, NO ↓ Contractility' },
                { label: 'Indication', value: 'Sinus rhythm HFrEF with HR ≥70 bpm' },
              ],
            },
          ],
          revealTakeaway:
            'Unlike β-blockers that reduce both heart rate and acute contractility, Ivabradine selectively slows SA-node firing (↓ HR) while preserving inotropy.',
        },
        {
          type: 'moiety-role',
          id: 'ivabradine-moiety-map',
          title: 'Ivabradine: Benzocyclobutane, Tertiary Amine & Methoxy-Benzoazepinone',
          drugName: 'Ivabradine (Corlanor)',
          smiles:
            'COc1cc2c(cc1OC)C(CN(C)CCCN1CCc3cc(OC)c(OC)cc3C(=O)C1)C2',
          cid: 132999,
          moieties: [
            {
              id: 'ivabradine-benzocyclobutane',
              label: 'Dimethoxy-Benzocyclobutane Core',
              roleType: 'CORE',
              colorHex: '#2563eb',
              smarts: 'c1cccc2c1CC2',
              summary:
                'Strained bicyclic benzocyclobutane scaffold positioning the molecule inside the intracellular HCN4 channel pore.',
              clinicalImpact:
                'Essential steric anchor for open-state use-dependent If blockade.',
              whyItMatters:
                'Fits deep inside the intracellular HCN4 channel pore during hyperpolarization for selective heart-rate reduction without negative inotropy.',
              exampleDrugs: ['Ivabradine'],
            },
            {
              id: 'ivabradine-tertiary-amine',
              label: 'Protonated Tertiary Amine Linker (-N(CH₃)-)',
              roleType: 'PD',
              colorHex: '#16a34a',
              smarts: 'CCCN(C)C',
              summary:
                'Basic tertiary amine (protonated at physiological pH) required for electrostatic HCN4 pore blockade; CYP3A4 N-demethylation produces the equipotent active metabolite (S-18982).',
              clinicalImpact:
                'N-demethylation extends effective clinical half-life from ~2 h (parent) to ~11 h.',
              whyItMatters:
                'Protonated amine provides the cationic pore-blocking interaction, while CYP3A4 N-demethylation yields an equipotent active metabolite.',
              exampleDrugs: ['Ivabradine', 'S-18982 (Active Metabolite)'],
            },
            {
              id: 'ivabradine-benzoazepinone-pk',
              label: 'Dimethoxy-Benzoazepin-2-one Ring',
              roleType: 'PK',
              colorHex: '#d97706',
              smarts: 'O=C1CNCCc2ccccc21',
              summary:
                'Lactam-containing 7-membered benzoazepinone bearing aryl methoxy substituents; CYP3A4 O-demethylation generates inactive metabolites.',
              clinicalImpact:
                'Extensive CYP3A4 metabolism creates strong contraindications with potent CYP3A4 inhibitors (e.g., azoles, ritonavir, diltiazem).',
              whyItMatters:
                '7-Membered lactam orientates the dimethoxyaryl ring in HCN4, but its methoxy groups are major CYP3A4 O-demethylation liabilities.',
              exampleDrugs: ['Ivabradine', 'Zatebradine'],
            },
          ],
        },
        {
          type: 'comparison-table',
          id: 'autonomic-if-blockade-pkpd-comparison',
          title: 'Autonomic & If Blockade PK/PD Comparison: Metoprolol vs. Carvedilol vs. Ivabradine',
          caption:
            'Compare receptor/channel selectivity, lipophilicity, CYP metabolism, and hemodynamic profiles across chronic HFrEF rate-controlling agents.',
          columns: [
            { key: 'target', label: 'Primary Target', emphasis: 'exam' },
            { key: 'logp', label: 'LogP / Lipophilicity' },
            { key: 'oralF', label: 'Oral F (%)' },
            { key: 'tHalf', label: 'T1/2 (hrs)' },
            { key: 'cyp', label: 'Primary Metabolism / CYP' },
            { key: 'hemodynamics', label: 'Hemodynamic Distinction', emphasis: 'exam' },
          ],
          rows: [
            {
              id: 'row-metoprolol',
              drugName: 'Metoprolol',
              tradeName: 'Toprol-XL',
              isPrototype: true,
              cells: {
                target: {
                  value: 'β₁-Selective Antagonist',
                  tone: 'exam',
                  structureReason:
                    'Para-methoxyethyl substituent on the aryloxypropanolamine ring confers steric/electronic β₁-receptor selectivity at clinical doses.',
                },
                logp: {
                  value: '~1.88 (Moderate)',
                  tone: 'neutral',
                },
                oralF: {
                  value: '~40–50%',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '3–7 (IR/ER)',
                  tone: 'neutral',
                },
                cyp: {
                  value: 'CYP2D6 hepatic',
                  tone: 'neutral',
                },
                hemodynamics: {
                  value: '↓ HR & contractility without α₁ vasodilation',
                  tone: 'neutral',
                },
              },
            },
            {
              id: 'row-carvedilol',
              drugName: 'Carvedilol',
              tradeName: 'Coreg',
              cells: {
                target: {
                  value: 'Non-selective β₁/β₂ + α₁ Blocker',
                  tone: 'exam',
                  structureReason:
                    'Bulky carbazole core plus methoxyphenoxyethyl N-substituent confers α₁-adrenergic blockade and antioxidant ROS scavenging.',
                },
                logp: {
                  value: '~4.19 (High)',
                  tone: 'warning',
                },
                oralF: {
                  value: '~25–35% (high first-pass)',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '7–10',
                  tone: 'neutral',
                },
                cyp: {
                  value: 'CYP2D6 / CYP2C9 + glucuronidation',
                  tone: 'neutral',
                },
                hemodynamics: {
                  value: '↓ Afterload (α₁) + ↓ HR/remodeling (β)',
                  tone: 'positive',
                },
              },
            },
            {
              id: 'row-ivabradine',
              drugName: 'Ivabradine',
              tradeName: 'Corlanor',
              cells: {
                target: {
                  value: 'SA-Node If (HCN4) Channel Blocker',
                  tone: 'exam',
                  structureReason:
                    'Benzocyclobutane + protonated tertiary amine + methoxy-benzoazepinone block the intracellular pore of open HCN4 pacemaker channels.',
                },
                logp: {
                  value: '~3.17',
                  tone: 'neutral',
                },
                oralF: {
                  value: '~40%',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '~6 (effective)',
                  tone: 'neutral',
                },
                cyp: {
                  value: 'CYP3A4 (active N-demethylated metabolite)',
                  tone: 'warning',
                  structureReason:
                    'CYP3A4 N-demethylation of the tertiary amine forms equipotent S-18982, creating major DDIs with strong CYP3A4 inhibitors.',
                },
                hemodynamics: {
                  value: 'Pure ↓ HR — zero effect on contractility or BP',
                  tone: 'positive',
                  structureReason:
                    'Selective HCN4 blockade slows SA-node diastolic depolarization while sparing myocardial β-receptors and vascular tone.',
                },
              },
            },
          ],
          takeaway:
            'Metoprolol (para-substituted β₁-selective) and Carvedilol (bulky carbazole β₁/β₂/α₁ blocker) reduce both HR and acute contractility while improving survival, whereas Ivabradine selectively blocks SA-node HCN4 channels for pure HR reduction via CYP3A4 metabolism.',
        },
      ],
    },

    // =========================================================================
    // CHAPTER 5: RAAS Modifiers & Entresto (Sacubitril / Valsartan)
    // =========================================================================
    {
      id: 'hf-ch5-raas-entresto',
      title: 'RAAS Modifiers & Entresto (Sacubitril / Valsartan) Supramolecular Complex',
      drugClassLabel: 'ACEi vs. ARB vs. ARNI (6:6:18 Na⁺ Supramolecular Co-Crystal)',
      learningGoal:
        'Contrast ACEi, ARB, and ARNI mechanisms, trace Sacubitril ethyl ester prodrug activation to Sacubitrilat (LBQ657), and explain why pairing Valsartan (not an ACEi) with neprilysin inhibition prevents angioedema.',
      depthMode: 'contrast-pair',
      addressedStageIds: ['sns-raas-compensation', 'chronic-overload-remodeling'],
      cascadeAnchorNote:
        'Simultaneously blocks AT1-mediated vasoconstriction/remodeling while inhibiting neprilysin to preserve vasodilatory, natriuretic ANP/BNP peptides.',
      prototypeDrugIds: ['captopril', 'losartan', 'valsartan', 'sacubitril'],
      moaMechanismSummary:
        'Entresto combines Valsartan (reversible AT1 receptor blocker) with Sacubitril (ethyl ester prodrug cleaved by CES1 to Sacubitrilat/LBQ657, a neprilysin zinc-metalloprotease inhibitor) in a 6:6:18 Na⁺ supramolecular co-crystal.',
      clinicalTakeaways: [
        'ACE inhibitors (Captopril) block Ang I → Ang II AND block bradykinin breakdown (causing cough/angioedema); ARBs (Losartan) block AT1 without raising bradykinin.',
        'Sacubitril is an oral ethyl ester prodrug hydrolyzed by carboxylesterases (CES1) to active di-acid Sacubitrilat (LBQ657), which coordinates catalytic Zn²⁺ in neprilysin.',
        'Combining an ACEi with a neprilysin inhibitor causes life-threatening bradykinin/angioedema accumulation; pairing Valsartan (ARB) with Sacubitril in a 6:6:18 Na⁺ co-crystal avoids dual bradykinin blockade.',
      ],
      blocks: [
        {
          type: 'contrast-check',
          id: 'raas-arni-tradeoff-matrix',
          title: 'Tradeoff Matrix: ACEi (Captopril) vs. ARB (Losartan) vs. ARNI (Entresto)',
          mode: 'tradeoff-matrix',
          questionOrPrompt:
            'Compare the catalytic zinc-binding and AT1-blocking architectures across ACE inhibitors, ARBs, and the Sacubitril/Valsartan ARNI complex.',
          items: [
            {
              id: 'matrix-captopril',
              title: 'Captopril',
              subtitle: 'ACE Inhibitor Prototype (Sulfhydryl Class)',
              smiles: 'CC(CS)C(=O)N1CCCC1C(=O)O',
              highlightSmarts: '[SH]',
              highlightColor: '#d97706',
              verdictLabel: 'Blocks Ang II + Raises Bradykinin (Cough/Angioedema)',
              rationale:
                'Free thiol (-SH) chelates ACE catalytic Zn²⁺, blocking Ang I → Ang II conversion and bradykinin degradation. Causes rash, dysgeusia, dry cough, and angioedema risk.',
              attributes: [
                { label: 'Target', value: 'ACE (Zn²⁺ metalloprotease)' },
                { label: 'Bradykinin', value: 'Accumulates (cough / angioedema)' },
                { label: 'Neprilysin Pairing', value: 'CONTRAINDICATED (36 h washout)' },
              ],
            },
            {
              id: 'matrix-losartan',
              title: 'Losartan',
              subtitle: 'ARB Prototype (Biphenyl Tetrazole Imidazole)',
              smiles: 'CCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)Cl)CO',
              highlightSmarts: 'c1nnnn1',
              highlightColor: '#2563eb',
              verdictLabel: 'Blocks AT1 Only (No Bradykinin Accumulation)',
              rationale:
                'Acidic biphenyl tetrazole mimics Ang II C-terminus to block AT1 receptors without inhibiting ACE, sparing bradykinin metabolism.',
              attributes: [
                { label: 'Target', value: 'AT1 GPCR' },
                { label: 'Bioactivation', value: 'CYP2C9 → EXP-3174 acid (10-40×)' },
                { label: 'Bradykinin', value: 'Unchanged (low cough risk)' },
              ],
            },
            {
              id: 'matrix-entresto',
              title: 'Sacubitril / Valsartan (Entresto)',
              subtitle: 'ARNI Supramolecular 6:6:18 Na⁺ Co-Crystal',
              smiles:
                'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)O',
              highlightSmarts: 'c1nnnn1',
              highlightColor: '#16a34a',
              verdictLabel: 'Dual AT1 + Neprilysin Block (Superior HFrEF Survival)',
              rationale:
                '6:6:18 Na⁺ co-crystal pairs AT1 blockade (Valsartan) with neprilysin inhibition (Sacubitrilat) to elevate ANP/BNP while allowing ACE to still clear bradykinin.',
              attributes: [
                { label: 'Stoichiometry', value: '6 Sacubitril : 6 Valsartan : 18 Na⁺' },
                { label: 'Peptides Elevated', value: 'ANP & BNP (natriuresis/vasodilation)' },
                { label: 'Safety Rule', value: '36 h washout from ACEi required' },
              ],
            },
          ],
          revealTakeaway:
            'ACE still degrades bradykinin when Valsartan is paired with Sacubitril, preventing the severe angioedema seen when ACE inhibitors are combined with neprilysin inhibitors.',
        },
        {
          type: 'perturbation-lab',
          id: 'sacubitril-entresto-activation-lab',
          title: 'Sacubitril Ester Prodrug Activation & Entresto Complex',
          prompt:
            'Step from the oral Sacubitril ethyl ester prodrug to active Sacubitrilat (LBQ657) and the Valsartan Na⁺ supramolecular co-crystal.',
          baselineStateId: 'sacubitril-prodrug',
          states: [
            {
              id: 'sacubitril-prodrug',
              label: '1. Sacubitril (Ethyl Ester Prodrug)',
              badge: 'PRODRUG',
              category: 'structural',
              smiles:
                'CCOC(=O)C(C)CC1=CC=C(C=C1)C2=CC=CC=C2CC(C(=O)O)NC(=O)CCCC(=O)O',
              highlightSmarts: 'CCOC(=O)',
              highlightColor: '#d97706',
              metrics: [
                { label: 'Drug State', value: 'Oral Ethyl Ester Prodrug', tone: 'warning' },
                { label: 'Activation', value: 'Hepatic CES1 esterases', tone: 'neutral' },
                { label: 'Direct NEP Affinity', value: 'Low (masked Zn²⁺ binder)', tone: 'neutral' },
              ],
              explanation:
                'Masking one carboxylate as an ethyl ester improves oral membrane permeability. After absorption, hepatic carboxylesterases (CES1) cleave the ester to release active LBQ657.',
            },
            {
              id: 'sacubitrilat-active',
              label: '2. Sacubitrilat / LBQ657 (Active Di-Acid)',
              badge: 'Active NEP Inhibitor',
              category: 'structural',
              smiles:
                'CC(CC1=CC=C(C=C1)C2=CC=CC=C2CC(C(=O)O)NC(=O)CCCC(=O)O)C(=O)O',
              highlightSmarts: 'CC(C(=O)O)C',
              highlightColor: '#16a34a',
              metrics: [
                { label: 'Target', value: 'Neprilysin catalytic Zn²⁺', tone: 'positive' },
                { label: 'Effect', value: 'Preserves ANP / BNP', tone: 'positive' },
                { label: 'Half-Life', value: '~11.5 hours', tone: 'neutral' },
              ],
              explanation:
                'Ester hydrolysis exposes the free carboxylate of Sacubitrilat (LBQ657), enabling potent Zn²⁺ coordination in neprilysin and preserving vasodilatory natriuretic peptides (ANP/BNP).',
            },
            {
              id: 'valsartan-na-cryst',
              label: '3. Valsartan + Na⁺ Co-Crystal (Entresto 6:6:18 Na⁺)',
              badge: 'Supramolecular Salt',
              category: 'salt-form',
              smiles:
                'CCCCC(=O)N(CC1=CC=C(C=C1)C2=CC=CC=C2C3=NNN=N3)C(C(C)C)C(=O)[O-].[Na+]',
              highlightSmarts: 'C(=O)[O-]',
              highlightColor: '#2563eb',
              preserveCounterion: true,
              metrics: [
                { label: 'Co-Crystal Ratio', value: '6 Sacubitril : 6 Valsartan : 18 Na⁺', tone: 'positive' },
                { label: 'Valsartan Bioavailability', value: 'Higher than Diovan alone', tone: 'positive' },
                { label: 'Angioedema Mitigation', value: 'ACE remains active', tone: 'positive' },
              ],
              explanation:
                'Entresto crystallizes 6 sacubitril, 6 valsartan, and 18 Na⁺ ions (plus water) into a single supramolecular salt complex, synchronizing oral absorption and preventing bradykinin-mediated angioedema caused by dual ACEi + neprilysin blockade.',
            },
          ],
        },
        {
          type: 'comparison-table',
          id: 'raas-entresto-pkpd-comparison',
          title: 'RAAS & ARNI PK/PD Comparison: Captopril vs. Losartan vs. Sacubitril/Valsartan',
          caption:
            'Compare prodrug activation strategies, half-lives, elimination routes, and key SAR safety distinctions across ACEi, ARB, and ARNI therapy.',
          columns: [
            { key: 'activation', label: 'Prodrug / Activation', emphasis: 'exam' },
            { key: 'oralF', label: 'Oral F (%)' },
            { key: 'tHalf', label: 'T1/2 (hrs)' },
            { key: 'elimination', label: 'Primary Elimination' },
            { key: 'sarAdvantage', label: 'Key SAR / Clinical Advantage', emphasis: 'exam' },
          ],
          rows: [
            {
              id: 'row-captopril',
              drugName: 'Captopril',
              tradeName: 'Capoten',
              cells: {
                activation: {
                  value: 'Active drug (NOT a prodrug)',
                  tone: 'exam',
                  structureReason:
                    'Free Zn²⁺-chelating thiol (-SH) binds ACE directly without requiring hepatic ester hydrolysis.',
                },
                oralF: {
                  value: '~60–75% (↓ with food)',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '~2',
                  tone: 'neutral',
                },
                elimination: {
                  value: 'Renal (unchanged + disulfide dimers)',
                  tone: 'neutral',
                },
                sarAdvantage: {
                  value: 'Free -SH binds Zn²⁺ directly, but causes rash/dysgeusia',
                  tone: 'warning',
                  structureReason:
                    'Reactive sulfhydryl (-SH) group undergoes mixed-disulfide reactions linked to skin rash, dysgeusia, and proteinuria.',
                },
              },
            },
            {
              id: 'row-losartan',
              drugName: 'Losartan',
              tradeName: 'Cozaar',
              cells: {
                activation: {
                  value: 'Active + Active Carboxylic Acid Metabolite (EXP3174)',
                  tone: 'exam',
                  structureReason:
                    'CYP2C9 oxidizes the imidazole C5-CH₂OH alcohol to C5-COOH (EXP3174), yielding a 10–40× more potent insurmountable AT₁ antagonist.',
                },
                oralF: {
                  value: '~33%',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '2 (parent) / 6–9 (EXP3174)',
                  tone: 'warning',
                },
                elimination: {
                  value: 'Hepatic (CYP2C9) + Biliary/Renal',
                  tone: 'neutral',
                },
                sarAdvantage: {
                  value: 'Biphenyl tetrazole mimics COOH without ↑ bradykinin cough',
                  tone: 'positive',
                },
              },
            },
            {
              id: 'row-entresto',
              drugName: 'Sacubitril / Valsartan',
              tradeName: 'Entresto',
              isPrototype: true,
              cells: {
                activation: {
                  value: 'Sacubitril ethyl ester → LBQ657 (Active) + Valsartan (Active)',
                  tone: 'exam',
                  structureReason:
                    'Ethyl ester masks Sacubitril carboxylate for oral absorption, then esterases (CES1) cleave it to the active Zn²⁺-binding NEP inhibitor LBQ657.',
                },
                oralF: {
                  value: '≥60% (Sacubitril) / ~23% (Valsartan ↑ in co-crystal)',
                  tone: 'neutral',
                },
                tHalf: {
                  value: '~11.5 (LBQ657) / ~9.9 (Valsartan)',
                  tone: 'neutral',
                },
                elimination: {
                  value: 'Renal (LBQ657) + Biliary (Valsartan)',
                  tone: 'neutral',
                },
                sarAdvantage: {
                  value: 'Dual NEP + AT₁ blockade; requires 36-h ACEi washout',
                  tone: 'exam',
                  structureReason:
                    'Overlapping neprilysin inhibition with an ACE inhibitor blocks both bradykinin-degrading pathways, risking severe angioedema.',
                },
              },
            },
          ],
          takeaway:
            'Captopril is an active thiol ACEi (short t1/2, rash/dysgeusia, bradykinin cough), Losartan relies on CYP2C9 oxidation to EXP3174 for potent AT₁ blockade, and Entresto pairs ester-prodrug Sacubitril (→ LBQ657) with Valsartan in a supramolecular co-crystal requiring a 36-hour ACEi washout.',
        },
      ],
    },
  ],
};
