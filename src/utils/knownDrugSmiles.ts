/**
 * Authoritative Curated SMILES Database for Common Medicinal Chemistry & Pharmacology Compounds.
 * Serves as a deterministic offline fallback when PubChem API is rate-limited (429) or offline,
 * and ensures canonicalSmiles is NEVER saved as undefined in Dexie IndexedDB.
 */
export const KNOWN_DRUG_SMILES: Record<string, string> = {
  // Statins (HMG-CoA Reductase Inhibitors)
  atorvastatin: 'CC(C)C1=C(C(=C(N1CCC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)C3=CC=CC=C3)C(=O)NC4=CC=CC=C4',
  rosuvastatin: 'CC(C)C1=NC(=NC(=C1C=CC(CC(CC(=O)O)O)O)C2=CC=C(C=C2)F)N(C)S(=O)(=O)C',
  simvastatin: 'CCC(C)(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC3CC(CC(=O)O3)O)C',
  pravastatin: 'CCC(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC(CC(CC(=O)O)O)O)O',
  lovastatin: 'CCC(C)C(=O)OC1CC(C=C2C1C(C(C=C2)C)CCC3CC(CC(=O)O3)O)C',
  fluvastatin: 'CC(C)N1C2=CC=CC=C2C(=C1C=CC(CC(CC(=O)O)O)O)C3=CC=C(C=C3)F',
  pitavastatin: 'C1CC1C2=NC3=CC=CC=C3C(=C2C=CC(CC(CC(=O)O)O)O)C4=CC=C(C=C4)F',
  cerivastatin: 'CC(C)C1=C(C(=C(C(=N1)C(C)C)COC)C2=CC=C(C=C2)F)/C=C/[C@H](C[C@H](CC(=O)O)O)O',

  // Antiplatelet Agents
  aspirin: 'CC(=O)OC1=CC=CC=C1C(=O)O',
  acetylsalicylic_acid: 'CC(=O)OC1=CC=CC=C1C(=O)O',
  clopidogrel: 'COC(=O)C(C1=CC=CC=C1Cl)N2CCC3=C(C2)C=CS3',
  prasugrel: 'CC(=O)OC1=CC2=C(S1)CCN(C2)C(C(=O)C3CC3)C4=CC=CC=C4F',
  ticagrelor: 'CCCSC1=NC(=C2C(=N1)N(N=N2)[C@@H]3C[C@@H]([C@H]([C@H]3O)O)OCCO)N[C@@H]4C[C@H]4C5=CC(=C(C=C5)F)F',
  cangrelor: 'CSCCNC1=C2C(=NC(=N1)SCCC(F)(F)F)N(C=N2)[C@H]3[C@@H]([C@@H]([C@H](O3)COP(=O)(O)OP(=O)(O)C(P(=O)(O)O)(Cl)Cl)O)O',
  tirofiban: 'CCCCS(=O)(=O)NC(CC1=CC=C(C=C1)OCCCCC2CCNCC2)C(=O)O',
  eptifibatide: 'C1CC2C(=O)NC(CSSCCC(=O)NC(C(=O)NCC(=O)NC(C(=O)NC(C(=O)N2C1)CC3=CNC4=CC=CC=C43)CC(=O)O)CCCCN=C(N)N)C(=O)N',
  vorapaxar: 'CCOC(=O)NC1CCC2C(C1)CC3C(C2C=CC4=NC=C(C=C4)C5=CC(=CC=C5)F)C(OC3=O)C',
  dipyridamole: 'C1CCN(CC1)C2=NC(=NC3=C2N=C(N=C3N4CCCCC4)N(CCO)CCO)N(CCO)CCO',
  cilostazol: 'C1CCC(CC1)N2C(=NN=N2)CCCCCOC3=CC4=C(C=C3)CCC(=O)N4',

  // Anticoagulants
  warfarin: 'CC(=O)CC(C1=CC=CC=C1)C2=C(C3=CC=CC=C3OC2=O)O',
  dabigatran: 'CN1C2=C(C=C(C=C2)C(=O)N(CCC(=O)O)C3=CC=CC=N3)N=C1CNC4=CC=C(C=C4)C(=N)N',
  dabigatran_etexilate: 'CCCCCCOC(=O)NC(=N)C1=CC=C(C=C1)NCC2=NC3=C(N2C)C=CC(=C3)C(=O)N(CCC(=O)OCC)C4=CC=CC=N4',
  rivaroxaban: 'C1COCC(=O)N1C2=CC=C(C=C2)N3CC(OC3=O)CNC(=O)C4=CC=C(S4)Cl',
  apixaban: 'COC1=CC=C(C=C1)N2C3=C(CCN(C3=O)C4=CC=C(C=C4)N5CCCCC5=O)C(=N2)C(=O)N',
  edoxaban: 'CN1CCC2=C(C1)SC(=N2)C(=O)N[C@@H]3CC[C@H](C[C@H]3NC(=O)C(=O)NC4=NC=C(C=C4)Cl)C(=O)N(C)C',
  betrixaban: 'CN(C)C(=N)C1=CC=C(C=C1)C(=O)NC2=C(C=C(C=C2)OC)C(=O)NC3=NC=C(C=C3)Cl',

  // Lipid-Lowering & Other Cardiovascular Agents
  ezetimibe: 'C1=CC(=CC=C1[C@@H]2[C@H](C(=O)N2C3=CC=C(C=C3)F)CC[C@@H](C4=CC=C(C=C4)F)O)O',
  lomitapide: 'C1CN(CCC1NC(=O)C2=CC=CC=C2C3=CC=C(C=C3)C(F)(F)F)CCCCC4(C5=CC=CC=C5C6=CC=CC=C64)C(=O)NCC(F)(F)F',
  niacin: 'C1=CC(=CN=C1)C(=O)O',
  fenofibrate: 'CC(C)OC(=O)C(C)(C)OC1=CC=C(C=C1)C(=O)C2=CC=C(C=C2)Cl',
  fenofibric_acid: 'CC(C)(C(=O)O)OC1=CC=C(C=C1)C(=O)C2=CC=C(C=C2)Cl',
  gemfibrozil: 'CC1=CC(=C(C=C1)C)OCCCC(C)(C)C(=O)O',
  icosapent_ethyl: 'CCCCC/C=C\\C/C=C\\C/C=C\\C/C=C\\C/C=C\\CCCC(=O)OCC',
  bempedoic_acid: 'CC(C)(CCCCCC(CCCCCC(C)(C)C(=O)O)O)C(=O)O',

  // Active Metabolites
  clopidogrel_active_metabolite: 'COC(=O)[C@H](C1=CC=CC=C1Cl)N2CCC(C(=CC(=O)O)C2)S',
  prasugrel_active_metabolite: 'C1CC1C(=O)C(C2=CC=CC=C2F)N3CCC(C(=CC(=O)O)C3)S',
  ticagrelor_active_metabolite: 'CCCSC1=NC(=C2C(=N1)N(N=N2)[C@@H]3C[C@@H]([C@H]([C@H]3O)O)O)N[C@@H]4C[C@H]4C5=CC(=C(C=C5)F)F',

  // Respiratory Prototypes (Phase 1)
  epinephrine: 'CNC[C@H](O)c1ccc(O)c(O)c1',
  albuterol: 'CC(C)(C)NCC(C1=CC(=C(C=C1)O)CO)O',
  atropine: 'CN1C2CCC1CC(C2)OC(=O)C(CO)C3=CC=CC=C3',
  hydrocortisone: 'CC12CCC(=O)C=C1CCC3C2C(CC4(C3CCC4(C(=O)CO)O)C)O',

  // Cardiovascular & Renal Prototypes (Phase 2)
  captopril: 'C[C@H](CS)C(=O)N1CCC[C@H]1C(=O)O',
  losartan: 'CCCCC1=NC(=C(N1CC2=CC=C(C=C2)C3=CC=CC=C3C4=NNN=N4)CO)Cl',
  propranolol: 'CC(C)NCC(O)COc1cccc2ccccc12',
  furosemide: 'NS(=O)(=O)c1cc(C(=O)O)c(NCc2ccco2)cc1Cl',
  nifedipine: 'CC1=C(C(C(=C(N1)C)C(=O)OC)C2=CC=CC=C2[N+](=O)[O-])C(=O)OC',
  arginine_vasopressin: 'C1CC(N(C1)C(=O)C2CSSCC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)NC(C(=O)N2)CC(=O)N)CCC(=O)N)CC3=CC=CC=C3)CC4=CC=C(C=C4)O)N)C(=O)NC(CCCN=C(N)N)C(=O)NCC(=O)N',
  hydrochlorothiazide: 'NS(=O)(=O)C1=CC2=C(NCNS2(=O)=O)C=C1Cl',

  // Endocrine & Reproductive Prototypes (Exam 4)
  spironolactone: 'CC(=O)S[C@@H]1CC2=CC(=O)CC[C@@]2([C@@H]3[C@@H]1[C@@H]4CC[C@]5([C@]4(CC3)C)CCC(=O)O5)C',
  estradiol: 'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=C3C=CC(=C4)O',
  testosterone: 'C[C@]12CC[C@@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=CC(=O)CC[C@]34C',
  levothyroxine: 'N[C@@H](CC1=CC(=C(C(=C1)I)OC2=CC(=C(C(=C2)I)O)I)I)C(=O)O',
  methimazole: 'CN1C=CN=C1S',
};

/**
 * Normalizes query string and retrieves known SMILES string if matched.
 */
export function getKnownDrugSmiles(rawNameOrId?: string): string | undefined {
  if (!rawNameOrId) return undefined;
  const clean = rawNameOrId
    .toLowerCase()
    .replace(/\[.*?\]\s*/g, '')
    .replace(/^(?:structure|compound|drug)\s+[a-z0-9ivxlcdm]+\s*[-:–]?\s*/i, '')
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/^_+|_+$/g, '');

  if (KNOWN_DRUG_SMILES[clean]) {
    return KNOWN_DRUG_SMILES[clean];
  }

  // Partial match check on token boundaries for salt names (e.g. rosuvastatin_calcium -> rosuvastatin,
  // dabigatran_etexilate_mesylate -> dabigatran_etexilate before dabigatran) without matching prefixes
  // like norepinephrine -> epinephrine or levalbuterol -> albuterol.
  const sortedEntries = Object.entries(KNOWN_DRUG_SMILES).sort((a, b) => b[0].length - a[0].length);
  for (const [key, smiles] of sortedEntries) {
    const boundaryPattern = new RegExp(`(?:^|_)${key}(?:$|_)`);
    if (boundaryPattern.test(clean)) {
      return smiles;
    }
  }

  return undefined;
}
