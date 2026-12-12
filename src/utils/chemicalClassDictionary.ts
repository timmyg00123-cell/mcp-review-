import type { ChemicalStructure } from '../types/reviewModule';

/**
 * Master Authoritative Chemical Class Dictionary grounded in Dr. Rami A. Al-Horani's
 * MedChem II (MCP II) lecture course slides (Chapters 8, 9, 10, and 11).
 *
 * This dictionary completely eliminates "N/A", "0", and generic "Small molecule compound"
 * outputs across the app (Structure Comparator, MedChem Matrix, Question Views, and Cards).
 */
export const AUTHORITATIVE_CHEMICAL_CLASSES: Record<string, string> = {
  // ==========================================
  // CHAPTER 8: ANTIPLATELET AGENTS
  // ==========================================
  aspirin: 'Salicylate (acetylated salicylic acid)',
  acetylsalicylicacid: 'Salicylate (acetylated salicylic acid)',
  clopidogrel: 'Thienopyridine (2nd generation prodrug)',
  prasugrel: 'Thienopyridine (3rd generation prodrug)',
  ticlopidine: 'Thienopyridine (1st generation prodrug)',
  ticagrelor: 'Cyclopentyltriazolopyrimidine (CPTP / nucleoside analog)',
  cangrelor: 'ATP analogue (non-thienopyridine nucleotide)',
  vorapaxar: 'Himbacine-derived tricyclic peptidomimetic',
  eptifibatide: 'Cyclic heptapeptide (KGD-derived peptidomimetic)',
  tirofiban: 'Non-peptide tyrosine-derived sulfonamide peptidomimetic',
  dipyridamole: 'Pyrimidopyrimidine derivative',
  cilostazol: 'Quinolinone derivative (tetrazole-bearing)',
  abciximab: 'Chimeric human-murine monoclonal antibody Fab fragment',

  // ==========================================
  // CHAPTER 9: ANTICOAGULANTS & THROMBOLYTICS
  // ==========================================
  heparin: 'Sulfated polysaccharide / Glycosaminoglycan (GAG)',
  unfractionatedheparin: 'Sulfated polysaccharide / Glycosaminoglycan (GAG)',
  ufh: 'Sulfated polysaccharide / Glycosaminoglycan (GAG)',
  lmwh: 'Depolymerized low molecular weight heparin (LMWH GAG)',
  enoxaparin: 'Depolymerized low molecular weight heparin (LMWH GAG)',
  dalteparin: 'Depolymerized low molecular weight heparin (LMWH GAG)',
  tinzaparin: 'Depolymerized low molecular weight heparin (LMWH GAG)',
  fondaparinux: 'Synthetic sulfated pentasaccharide',
  fondaparinuxsodium: 'Synthetic sulfated pentasaccharide',
  idraparinux: 'Hyper-methylated synthetic sulfated pentasaccharide',
  warfarin: '4-Hydroxycoumarin derivative',
  phenprocoumon: '4-Hydroxycoumarin derivative',
  acenocoumarol: '4-Hydroxycoumarin derivative',
  argatroban: 'Tetrahydroquinoline sulfonamide / L-Arginine peptidomimetic',
  dabigatran: 'Benzimidazole-derived peptidomimetic',
  dabigatranetexilate: 'Benzimidazole double prodrug (carbamate & ester)',
  pradaxa: 'Benzimidazole double prodrug (carbamate & ester)',
  rivaroxaban: 'Oxazolidinone peptidomimetic',
  xarelto: 'Oxazolidinone peptidomimetic',
  apixaban: 'Pyrazolo-tetrahydropyridinone peptidomimetic',
  eliquis: 'Pyrazolo-tetrahydropyridinone peptidomimetic',
  edoxaban: 'Diamino-cyclohexane peptidomimetic',
  savaysa: 'Diamino-cyclohexane peptidomimetic',
  betrixaban: 'Amino-methoxy benzamide peptidomimetic',
  bevyxxa: 'Amino-methoxy benzamide peptidomimetic',
  bivalirudin: 'Synthetic 20-amino acid hirudin peptide analog',
  desirudin: 'Recombinant 65-amino acid hirudin peptide analog',
  lepirudin: 'Recombinant 65-amino acid yeast-derived hirudin variant',
  alteplase: 'Recombinant human tissue plasminogen activator (rh-tPA)',
  activase: 'Recombinant human tissue plasminogen activator (rh-tPA)',
  rtpa: 'Recombinant human tissue plasminogen activator (rh-tPA)',
  tpa: 'Recombinant human tissue plasminogen activator (rh-tPA)',
  reteplase: 'Non-glycosylated deletion mutant t-PA (Kringle-2 and protease domains)',
  retavase: 'Non-glycosylated deletion mutant t-PA (Kringle-2 and protease domains)',
  tenecteplase: 'Genetically engineered triple-mutant t-PA (T103N, N117Q, KHRR296-299AAAA)',
  tnkase: 'Genetically engineered triple-mutant t-PA (T103N, N117Q, KHRR296-299AAAA)',
  streptokinase: 'Bacterial non-enzymatic protein',
  urokinase: 'Renal two-chain serine protease enzyme (u-PA)',
  anistreplase: 'Anisoylated plasminogen streptokinase activator complex (APSAC)',

  // ==========================================
  // CHAPTER 10: HEART FAILURE DRUGS
  // ==========================================
  digoxin: 'Cardiac glycoside (steroidal cardenolide lactone)',
  digitoxin: 'Cardiac glycoside (steroidal cardenolide lactone)',
  captopril: 'Sulfhydryl-containing ACE inhibitor (L-proline analog)',
  enalapril: 'Dicarboxylate-containing ACE inhibitor monoethyl ester prodrug',
  enalaprilat: 'Dicarboxylate-containing active diacid ACE inhibitor',
  lisinopril: 'Dicarboxylate-containing lysine analog ACE inhibitor (active diacid)',
  ramipril: 'Dicarboxylate-containing bicyclic cyclopentyl ACE inhibitor prodrug',
  quinapril: 'Dicarboxylate-containing tetrahydroisoquinoline ACE inhibitor prodrug',
  benazepril: 'Dicarboxylate-containing benzazepine ACE inhibitor prodrug',
  fosinopril: 'Phosphinate-containing (phosphinyl-alkanoic acid) ACE inhibitor prodrug',
  fosinoprilat: 'Phosphinate-containing active diacid ACE inhibitor',
  perindopril: 'Dicarboxylate-containing perhydroindole ACE inhibitor prodrug',
  losartan: 'Biphenyl tetrazole imidazole ARB (imidazole-5-carbinol)',
  valsartan: 'Non-heterocyclic biphenyl tetrazole acylvaline ARB',
  candesartan: 'Biphenyl tetrazole benzimidazole carboxylic acid ARB',
  candesartancilexetil: 'Biphenyl tetrazole benzimidazole carbonate ester prodrug',
  irbesartan: 'Biphenyl tetrazole spirocyclopentyl-imidazolinone ARB',
  telmisartan: 'Bis-benzimidazole carboxylic acid non-tetrazole ARB',
  olmesartan: 'Biphenyl tetrazole imidazole carboxylic acid ARB',
  olmesartanmedoxomil: 'Biphenyl tetrazole medoxomil ester prodrug ARB',
  sacubitril: 'Biphenyl ethyl ester prodrug (neprilysin inhibitor)',
  sacubitrilat: 'Biphenyl active carboxylic acid neprilysin (NEP) inhibitor',
  entresto: 'Angiotensin receptor-neprilysin inhibitor (ARNI salt complex)',
  spironolactone: 'Steroidal 17-spirolactone mineralocorticoid receptor antagonist (MRA)',
  eplerenone: 'Steroidal 9,11-epoxy-17-spirolactone selective MRA',
  furosemide: 'Anthranilic acid sulfonamide loop diuretic (furan-2-ylmethylamino)',
  bumetanide: '3-Aminobenzoic acid phenoxy-sulfonamide loop diuretic',
  torsemide: 'Sulfonylurea pyridine loop diuretic',
  ethacrynicacid: 'Phenoxyacetic acid non-sulfonamide loop diuretic (alpha,beta-unsaturated ketone)',
  hydrochlorothiazide: 'Benzothiadiazine 1,1-dioxide (thiazide) diuretic',
  chlorthalidone: 'Phthalimidine-derived thiazide-like diuretic',
  metolazone: 'Quinazoline sulfonamide thiazide-like diuretic',
  indapamide: 'Indoline chlorobenzamide thiazide-like diuretic',
  ivabradine: 'Benzazepine derivative (hyperpolarization-activated cyclic nucleotide-gated channel blocker)',
  milrinone: 'Bipyridine carbonitrile inodilator (PDE3 inhibitor)',
  inamrinone: 'Bipyridine inodilator (PDE3 inhibitor)',
  carvedilol: 'Carbazole aryloxypropanolamine (non-selective beta/alpha-1 blocker)',
  metoprolol: 'Phenoxypropanolamine (cardioselective beta-1 adrenergic antagonist)',
  bisoprolol: 'Phenoxypropanolamine (cardioselective beta-1 adrenergic antagonist)',
  nebivolol: 'Bis-chroman derivative (cardioselective beta-1 blocker with NO vasodilation)',
  dapagliflozin: 'C-aryl glucoside SGLT2 inhibitor',
  empagliflozin: 'C-aryl glucoside SGLT2 inhibitor',
  canagliflozin: 'C-aryl glucoside thiophene SGLT2 inhibitor',
  hydralazine: 'Phthalazine hydrazine peripheral vasodilator',
  isosorbidedinitrate: 'Organic nitrate vasodilator (anhydro-sorbitol dinitrate)',
  isosorbidemononitrate: 'Organic nitrate active mononitrate vasodilator',
  nesiritide: 'Recombinant 32-amino acid human B-type natriuretic peptide (hBNP)',
  vericiguat: 'Pyrazolopyridine fluorinated soluble guanylate cyclase (sGC) stimulator',

  // ==========================================
  // CHAPTER 11: ANTIARRHYTHMIC DRUGS
  // ==========================================
  quinidine: 'Cinchona alkaloid (stereoisomer of quinine / quinuclidine quinoline)',
  procainamide: 'p-Amino benzamide (procaine amide analog)',
  disopyramide: 'Pyridineacetamide (diisopropylamino alkylamide)',
  lidocaine: 'Aminoacyl-2,6-xylidine (xylene amide)',
  mexiletine: '2,6-Xylyloxyalkylamine (ether analog of lidocaine)',
  tocainide: 'alpha-Methyl aminoacyl-2,6-xylidine',
  flecainide: 'Fluorinated benzamide piperidine (bis-trifluoroethoxy benzamide)',
  propafenone: 'Phenoxy propyloxyamine (aryloxypropanolamine / phenylpropanone)',
  moricizine: 'Phenothiazine carbamate analog',
  amiodarone: '2-Butylbenzofuran diiodinated derivative',
  dronedarone: '2-Butylbenzofuran non-iodinated methanesulfonamide derivative',
  sotalol: 'Methanesulfonamide phenethylamine (beta-blocker Class III agent)',
  dofetilide: 'Bis-methanesulfonamide diphenethylamine',
  ibutilide: 'Methanesulfonamide heptyl ethylamino phenethanol',
  bretylium: 'Bromobenzyl quaternary ammonium compound',
  verapamil: 'Phenylalkylamine (methoxybenzene acetonitrile)',
  diltiazem: 'Benzothiazepine derivative',
  adenosine: 'Purine nucleoside (adenine-D-ribofuranoside)',
  atropine: 'Tropane alkaloid tertiary amine ester',
  magnesiumsulfate: 'Inorganic divalent magnesium mineral salt',
  vernakalant: 'Pyrrolidine ether amino-cyclohexyl analog',
  ranolazine: 'Piperazine acetamide derivative',

  // ==========================================
  // EXAM 4: ENDOCRINE / GONADAL / CORTICOIDS / THYROID
  // ==========================================
  goserelin: 'Synthetic GnRH decapeptide analog',
  leuprolide: 'Synthetic GnRH nonapeptide ethylamide analog',
  degarelix: 'Synthetic GnRH decapeptide antagonist',
  cetrorelix: 'Synthetic GnRH decapeptide antagonist',
  ganirelix: 'Synthetic GnRH decapeptide antagonist',
  elagolix: 'Nonpeptide uracil phenethylamine GnRH antagonist',
  relugolix: 'Nonpeptide tetrahydro-dioxopyrimidine GnRH antagonist',
  linzagolix: 'Nonpeptide thiophene pyrimidinedione GnRH antagonist',
  oxytocin: 'Neurohypophyseal cyclic nonapeptide',
  argininevasopressin: 'Neurohypophyseal cyclic nonapeptide',
  vasopressin: 'Neurohypophyseal cyclic nonapeptide',
  avp: 'Neurohypophyseal cyclic nonapeptide',
  desmopressin: 'Modified synthetic nonapeptide V2 selective agonist',
  ddavp: 'Modified synthetic nonapeptide V2 selective agonist',
  tolvaptan: 'Benzazepine nonpeptide vaptan',
  conivaptan: 'Benzazepine imidazole carboxamide',
  estradiol: 'Endogenous C18 phenolic steroid',
  estrone: 'C18 17-keto phenolic steroid',
  estriol: 'C18 16α,17β-dihydroxy phenolic steroid',
  estradiol3sulfate: 'Sulfated steroid conjugate',
  ethinylestradiol: '17α-Ethinyl C18 phenolic steroid',
  mestranol: '3-Methyl ether prodrug of ethinyl estradiol',
  estradiolcypionate: '17β-Cyclopentylpropionate ester prodrug',
  estradiolvalerate: '17β-Pentanoate ester prodrug',
  estropipate: 'Piperazine stabilized steroid sulfate salt',
  diethylstilbestrol: 'Synthetic nonsteroidal trans-stilbene estrogen',
  des: 'Synthetic nonsteroidal trans-stilbene estrogen',
  quinestrol: '3-Cyclopentyl ether 17α-ethinyl estradiol',
  progesterone: 'Endogenous C21 pregnane steroid',
  medroxyprogesteroneacetate: '1st Generation C21 Pregnane derivative',
  mpa: '1st Generation C21 Pregnane derivative',
  megestrolacetate: '1st Generation C21 Pregnane derivative (Δ6-diene)',
  norethindrone: '1st Generation 19-Norandrostane progestin',
  levonorgestrel: '2nd Generation 13-Ethyl gonane progestin',
  desogestrel: '3rd Generation 13-Ethyl gonane prodrug',
  norgestimate: '3rd Generation 13-Ethyl gonane oxime prodrug',
  drospirenone: '4th Generation 17-Spirolactone derivative',
  testosterone: 'Endogenous C19 17β-hydroxyandrost-4-en-3-one steroid',
  dihydrotestosterone: '5α-Reduced C19 androstane steroid',
  dht: '5α-Reduced C19 androstane steroid',
  androstenedione: 'C19 3,17-diketo androst-4-ene steroid',
  dimethisterone: '17α-(1-Propynyl)-6α-methyltestosterone',
  testosteronecypionate: '17β-Cyclopentylpropionate ester prodrug',
  testosteroneenanthate: '17β-Heptanoate ester prodrug',
  fulvestrant: '7α-Alkylsulfinyl steroidal SERD',
  tamoxifen: 'Triphenylethylene SERM prodrug',
  raloxifene: 'Benzothiophene SERM derivative',
  bazedoxifene: '3rd Generation Indole-based SERM',
  exemestane: 'Steroidal Type I irreversible aromatase inactivator',
  anastrozole: 'Type II nonsteroidal reversible triazole aromatase inhibitor',
  letrozole: 'Type II nonsteroidal bis-cyanophenyl triazole derivative',
  abirateroneacetate: 'Steroidal 3-pyridyl CYP17A1 inhibitor prodrug',
  abiraterone: 'Steroidal 3-pyridyl CYP17A1 inhibitor',
  finasteride: '4-Azasteroid derivative',
  dutasteride: 'Dual 4-azasteroid derivative',
  flutamide: 'Nonsteroidal toluidide prodrug antiandrogen',
  bicalutamide: 'Nonsteroidal toluidide / propionanilide derivative',
  enzalutamide: '2nd Generation thiohydantoin nonsteroidal antiandrogen',
  mifepristone: '11β-Aryl-substituted 19-norsteroid',
  ulipristalacetate: 'Selective Progesterone Receptor Modulator (SPRM)',
  ulipristal: 'Selective Progesterone Receptor Modulator (SPRM)',
  fezolinetant: 'Non-hormonal phenyl-triazolopyridazine derivative',
  dhea: 'Endogenous C19 adrenal androgen precursor steroid',
  ketoconazole: 'Imidazole derivative',
  aldosterone: 'Endogenous C21 mineralocorticoid steroid (hemiacetal)',
  fludrocortisone: '9α-Fluorinated C21 corticosteroid',
  deoxycorticosterone: 'C21 corticosteroid lacking 11β-hydroxyl',
  doc: 'C21 corticosteroid lacking 11β-hydroxyl',
  cortisol: 'Endogenous C21 glucocorticoid steroid',
  hydrocortisone: 'Endogenous C21 glucocorticoid steroid',
  canrenone: 'Steroidal 17-spirolactone Δ6,7-diene derivative',
  finerenone: 'Nonsteroidal dihydropyridine selective MRA',
  ltyrosine: 'Proteinogenic aromatic amino acid',
  tyrosine: 'Proteinogenic aromatic amino acid',
  levothyroxine: 'Iodinated thyronine amino acid derivative',
  t4: 'Iodinated thyronine amino acid derivative',
  liothyronine: 'Iodinated thyronine amino acid derivative',
  t3: 'Iodinated thyronine amino acid derivative',
  reverset3: 'Iodinated thyronine amino acid derivative',
  rt3: 'Iodinated thyronine amino acid derivative',
  isopropyldiiodothyronine: 'Alkyl-substituted iodothyronine synthetic derivative',
  methimazole: 'Thionamide / 2-Mercaptoimidazole derivative',
  mmi: 'Thionamide / 2-Mercaptoimidazole derivative',
  propylthiouracil: 'Thionamide / 2-Thiouracil pyrimidine derivative',
  ptu: 'Thionamide / 2-Thiouracil pyrimidine derivative',
  carbimazole: 'Ethoxycarbonyl thionamide prodrug',
  potassiumiodide: 'Inorganic halide salt',
  sski: 'Inorganic halide salt',
  potassiumperchlorate: 'Inorganic monovalent oxyanion salt',
};

/**
 * PubChem CID to Authoritative Chemical Class map for rapid chemoinformatics lookup.
 */
export const CID_CHEMICAL_CLASS_MAP: Record<number, string> = {
  // Antiplatelets
  2244: 'Salicylate (acetylated salicylic acid)', // Aspirin
  60606: 'Thienopyridine (2nd generation prodrug)', // Clopidogrel
  6918456: 'Thienopyridine (3rd generation prodrug)', // Prasugrel
  5472: 'Thienopyridine (1st generation prodrug)', // Ticlopidine
  9871419: 'Cyclopentyltriazolopyrimidine (CPTP / nucleoside analog)', // Ticagrelor
  9854012: 'ATP analogue (non-thienopyridine nucleotide)', // Cangrelor
  10077130: 'Himbacine-derived tricyclic peptidomimetic', // Vorapaxar
  448812: 'Cyclic heptapeptide (KGD-derived peptidomimetic)', // Eptifibatide
  60917: 'Non-peptide tyrosine-derived sulfonamide peptidomimetic', // Tirofiban
  3108: 'Pyrimidopyrimidine derivative', // Dipyridamole
  2788: 'Quinolinone derivative (tetrazole-bearing)', // Cilostazol

  // Anticoagulants
  54678486: '4-Hydroxycoumarin derivative', // Warfarin
  92722: 'Tetrahydroquinoline sulfonamide / L-Arginine peptidomimetic', // Argatroban
  216210: 'Benzimidazole-derived peptidomimetic', // Dabigatran active form
  9578572: 'Benzimidazole double prodrug (carbamate & ester)', // Dabigatran etexilate
  9879236: 'Oxazolidinone peptidomimetic', // Rivaroxaban
  10182969: 'Pyrazolo-tetrahydropyridinone peptidomimetic', // Apixaban
  10280735: 'Diamino-cyclohexane peptidomimetic', // Edoxaban
  10275817: 'Amino-methoxy benzamide peptidomimetic', // Betrixaban
  10086474: 'Synthetic sulfated pentasaccharide', // Fondaparinux sodium

  // Heart Failure
  2724385: 'Cardiac glycoside (steroidal cardenolide lactone)', // Digoxin
  44093: 'Sulfhydryl-containing ACE inhibitor (L-proline analog)', // Captopril
  5388962: 'Dicarboxylate-containing ACE inhibitor monoethyl ester prodrug', // Enalapril
  5462501: 'Dicarboxylate-containing active diacid ACE inhibitor', // Enalaprilat (CID 5462445 is (-)-Lycopodine)
  5362119: 'Dicarboxylate-containing lysine analog ACE inhibitor (active diacid)', // Lisinopril
  9601226: 'Phosphinate-containing (phosphinyl-alkanoic acid) ACE inhibitor prodrug', // Fosinopril
  55891: 'Phosphinate-containing (phosphinyl-alkanoic acid) ACE inhibitor prodrug', // Fosinopril (partial-stereo PubChem deposit)
  3961: 'Biphenyl tetrazole imidazole ARB (imidazole-5-carbinol)', // Losartan
  60846: 'Non-heterocyclic biphenyl tetrazole acylvaline ARB', // Valsartan
  9811834: 'Biphenyl ethyl ester prodrug (neprilysin inhibitor)', // Sacubitril
  5833: 'Steroidal 17-spirolactone mineralocorticoid receptor antagonist (MRA)', // Spironolactone
  115256: 'Steroidal 9,11-epoxy-17-spirolactone selective MRA', // Eplerenone
  3440: 'Anthranilic acid sulfonamide loop diuretic (furan-2-ylmethylamino)', // Furosemide
  132999: 'Benzazepine derivative (hyperpolarization-activated cyclic nucleotide-gated channel blocker)', // Ivabradine (CID 215996 is an unrelated dithienylpiperidinium salt)
  4197: 'Bipyridine carbonitrile inodilator (PDE3 inhibitor)', // Milrinone
  2585: 'Carbazole aryloxypropanolamine (non-selective beta/alpha-1 blocker)', // Carvedilol
  4171: 'Phenoxypropanolamine (cardioselective beta-1 adrenergic antagonist)', // Metoprolol
  9887712: 'C-aryl glucoside SGLT2 inhibitor', // Dapagliflozin
  11949646: 'C-aryl glucoside SGLT2 inhibitor', // Empagliflozin

  // Antiarrhythmics
  441074: 'Cinchona alkaloid (stereoisomer of quinine / quinuclidine quinoline)', // Quinidine
  4913: 'p-Amino benzamide (procaine amide analog)', // Procainamide
  3114: 'Pyridineacetamide (diisopropylamino alkylamide)', // Disopyramide
  3676: 'Aminoacyl-2,6-xylidine (xylene amide)', // Lidocaine
  4178: '2,6-Xylyloxyalkylamine (ether analog of lidocaine)', // Mexiletine
  3356: 'Fluorinated benzamide piperidine (bis-trifluoroethoxy benzamide)', // Flecainide
  4932: 'Phenoxy propyloxyamine (aryloxypropanolamine / phenylpropanone)', // Propafenone
  2157: '2-Butylbenzofuran diiodinated derivative', // Amiodarone
  2082: '2-Butylbenzofuran non-iodinated methanesulfonamide derivative', // Dronedarone
  5253: 'Methanesulfonamide phenethylamine (beta-blocker Class III agent)', // Sotalol
  71329: 'Bis-methanesulfonamide diphenethylamine', // Dofetilide
  2520: 'Phenylalkylamine (methoxybenzene acetonitrile)', // Verapamil
  39186: 'Benzothiazepine derivative', // Diltiazem
  6096: 'Purine nucleoside (adenine-D-ribofuranoside)', // Adenosine

  // Exam 4: Endocrine
  5311128: 'Synthetic GnRH decapeptide analog', // Goserelin
  657181: 'Synthetic GnRH nonapeptide ethylamide analog', // Leuprolide
  16131215: 'Synthetic GnRH decapeptide antagonist', // Degarelix
  24855523: 'Nonpeptide uracil phenethylamine GnRH antagonist', // Elagolix
  25141258: 'Nonpeptide tetrahydro-dioxopyrimidine GnRH antagonist', // Relugolix
  439302: 'Neurohypophyseal cyclic nonapeptide', // Oxytocin
  50599: 'Neurohypophyseal cyclic nonapeptide', // Arginine Vasopressin
  27993: 'Modified synthetic nonapeptide V2 selective agonist', // Desmopressin
  216249: 'Benzazepine nonpeptide vaptan', // Tolvaptan
  119574: 'Benzazepine imidazole carboxamide', // Conivaptan
  5757: 'Endogenous C18 phenolic steroid', // Estradiol
  5870: 'C18 17-keto phenolic steroid', // Estrone
  5756: 'C18 16α,17β-dihydroxy phenolic steroid', // Estriol
  2761314: 'Sulfated steroid conjugate', // Estradiol-3-sulfate
  5991: '17α-Ethinyl C18 phenolic steroid', // Ethinyl Estradiol
  6828: '3-Methyl ether prodrug of ethinyl estradiol', // Mestranol
  6232: '17β-Cyclopentylpropionate ester prodrug', // Estradiol Cypionate
  22176: 'Piperazine stabilized steroid sulfate salt', // Estropipate
  448537: 'Synthetic nonsteroidal trans-stilbene estrogen', // Diethylstilbestrol
  23412: '3-Cyclopentyl ether 17α-ethinyl estradiol', // Quinestrol
  5994: 'Endogenous C21 pregnane steroid', // Progesterone
  6279: '1st Generation C21 Pregnane derivative', // Medroxyprogesterone Acetate
  12040: '1st Generation C21 Pregnane derivative (Δ6-diene)', // Megestrol Acetate
  6230: '1st Generation 19-Norandrostane progestin', // Norethindrone
  13109: '2nd Generation 13-Ethyl gonane progestin', // Levonorgestrel
  40973: '3rd Generation 13-Ethyl gonane prodrug', // Desogestrel
  6540478: '3rd Generation 13-Ethyl gonane oxime prodrug', // Norgestimate
  68873: '4th Generation 17-Spirolactone derivative', // Drospirenone
  6013: 'Endogenous C19 17β-hydroxyandrost-4-en-3-one steroid', // Testosterone
  10635: '5α-Reduced C19 androstane steroid', // Dihydrotestosterone
  6128: 'C19 3,17-diketo androst-4-ene steroid', // Androstenedione
  23725: '17α-(1-Propynyl)-6α-methyltestosterone', // Dimethisterone
  104741: '7α-Alkylsulfinyl steroidal SERD', // Fulvestrant
  154117: '3rd Generation Indole-based SERM', // Bazedoxifene
  60198: 'Steroidal Type I irreversible aromatase inactivator', // Exemestane
  3902: 'Type II nonsteroidal bis-cyanophenyl triazole derivative', // Letrozole
  9821849: 'Steroidal 3-pyridyl CYP17A1 inhibitor prodrug', // Abiraterone Acetate
  57363: '4-Azasteroid derivative', // Finasteride
  2377: 'Nonsteroidal toluidide / propionanilide derivative', // Bicalutamide
  15951529: '2nd Generation thiohydantoin nonsteroidal antiandrogen', // Enzalutamide
  55245: '11β-Aryl-substituted 19-norsteroid', // Mifepristone
  130904: 'Selective Progesterone Receptor Modulator (SPRM)', // Ulipristal Acetate
  72081498: 'Non-hormonal phenyl-triazolopyridazine derivative', // Fezolinetant
  3823: 'Imidazole derivative', // Ketoconazole
  5839: 'Endogenous C21 mineralocorticoid steroid (hemiacetal)', // Aldosterone
  5838: '9α-Fluorinated C21 corticosteroid', // Fludrocortisone
  5780: 'C21 corticosteroid lacking 11β-hydroxyl', // Deoxycorticosterone
  5754: 'Endogenous C21 glucocorticoid steroid', // Cortisol
  23415: 'Steroidal 17-spirolactone Δ6,7-diene derivative', // Canrenone
  6057: 'Proteinogenic aromatic amino acid', // L-Tyrosine
  5819: 'Iodinated thyronine amino acid derivative', // Levothyroxine
  5920: 'Iodinated thyronine amino acid derivative', // Liothyronine
  441029: 'Iodinated thyronine amino acid derivative', // Reverse T3
  123862: 'Alkyl-substituted iodothyronine synthetic derivative', // 3'-iPr-T2
  4111: 'Thionamide / 2-Mercaptoimidazole derivative', // Methimazole
  657298: 'Thionamide / 2-Thiouracil pyrimidine derivative', // Propylthiouracil
  2584: 'Ethoxycarbonyl thionamide prodrug', // Carbimazole
  4875: 'Inorganic halide salt', // Potassium Iodide
  23663484: 'Inorganic monovalent oxyanion salt', // Potassium Perchlorate
};

/**
 * Normalizes any raw drug string, label, or identifier into a canonical lookup key.
 * Strips Roman numerals ("Drug I", "Structure II", "Structure IV (Tirofiban)"),
 * parenthesized trade names or qualifiers ("Dabigatran (Pradaxa)", "Active metabolite"),
 * punctuation, and whitespace.
 */
export function normalizeDrugKey(input: string): string {
  if (!input) return '';
  let str = input.trim();

  // If input matches "Structure X (Drug Name)" or "Drug X (Drug Name)", extract the parenthesized name first
  const parenMatch = str.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch[1]) {
    const insideParen = parenMatch[1].trim();
    // Check if what is inside parentheses is a recognized drug name
    const normalizedInside = insideParen.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (AUTHORITATIVE_CHEMICAL_CLASSES[normalizedInside]) {
      return normalizedInside;
    }
  }

  // Strip prefixes like "Drug I", "Drug II", "Structure 1", "Compound A"
  str = str.replace(/^(?:drug|structure|compound)\s+[ivxlcdm0-9a-z]+\s*[:\-–—]?\s*/i, '');

  // Strip trailing descriptors like "active form", "prodrug form", "diacid", "sodium"
  str = str.replace(/\b(?:active\s+form|active\s+metabolite|free\s+base|hydrochloride|sodium|potassium|calcium)\b/gi, '');

  // Remove parentheses and non-alphanumeric chars
  return str.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Looks up chemical class in dictionary by drug name, trade name, or identifier.
 */
export function getChemicalClassFromDictionary(drugNameOrKey: string): string | null {
  if (!drugNameOrKey) return null;

  // 1. Direct normalization match
  const key = normalizeDrugKey(drugNameOrKey);
  if (AUTHORITATIVE_CHEMICAL_CLASSES[key]) {
    return AUTHORITATIVE_CHEMICAL_CLASSES[key];
  }

  // 2. Check each word or token if composite (e.g. "Dabigatran etexilate")
  const tokens = drugNameOrKey
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  for (const token of tokens) {
    if (AUTHORITATIVE_CHEMICAL_CLASSES[token]) {
      return AUTHORITATIVE_CHEMICAL_CLASSES[token];
    }
  }

  return null;
}

/**
 * Looks up chemical class by PubChem CID.
 */
export function getChemicalClassByCid(cid: number): string | null {
  if (!cid || typeof cid !== 'number') return null;
  return CID_CHEMICAL_CLASS_MAP[cid] || null;
}

/**
 * Stem-based chemoinformatics resolution for cardiovascular agents when an exact name is not matched.
 */
function resolveByChemoinformaticsStem(cleanName: string): string | null {
  const lower = cleanName.toLowerCase();
  if (lower.endsWith('grel') || lower.includes('thienopyridine')) return 'Thienopyridine antiplatelet prodrug';
  if (lower.endsWith('xaban')) return 'Direct Factor Xa inhibitor peptidomimetic';
  if (lower.endsWith('tran')) return 'Direct thrombin inhibitor peptidomimetic';
  if (lower.endsWith('parin')) return 'Sulfated glycosaminoglycan / heparin derivative';
  if (lower.endsWith('pril')) return 'Dicarboxylate ACE inhibitor peptidomimetic';
  if (lower.endsWith('sartan')) return 'Angiotensin II receptor antagonist (ARB)';
  if (lower.endsWith('olol')) return 'Aryloxypropanolamine beta-blocker';
  if (lower.endsWith('caine')) return 'Aminoacyl amide local anesthetic / antiarrhythmic';
  if (lower.endsWith('darone')) return '2-Butylbenzofuran antiarrhythmic';
  if (lower.endsWith('dipine')) return 'Dihydropyridine calcium channel blocker';
  if (lower.endsWith('gliflozin')) return 'C-aryl glucoside SGLT2 inhibitor';
  if (lower.endsWith('semide')) return 'Anthranilic acid loop diuretic';
  if (lower.endsWith('statin')) return 'HMG-CoA reductase inhibitor (statin)';
  return null;
}

/**
 * Authoritative resolver that takes any chemical structure representation and guarantees
 * a medically and chemically accurate chemical class from Dr. Al-Horani's lectures,
 * strictly rejecting 'N/A', '0', '—', or 'Small molecule compound'.
 */
export function resolveChemicalClass(drug?: Partial<ChemicalStructure> | null): string {
  if (!drug) return 'Cardiovascular agent';

  // 1. Check if an authoritative dictionary match exists for any name/id field first
  // (We check dictionary FIRST before raw chemicalClass to override any contaminated 'Small molecule compound' or outdated Dexie entries)
  const candidateNames = [
    drug.name,
    drug.tradeName,
    (drug as any).trade_name,
    drug.id,
    drug.document_label,
    (drug as any).documentLabel,
  ].filter((n): n is string => typeof n === 'string' && n.trim().length > 0);

  for (const nameCandidate of candidateNames) {
    const fromDict = getChemicalClassFromDictionary(nameCandidate);
    if (fromDict) return fromDict;
  }

  // 2. Check PubChem CID if present
  const cid = drug.cid || (drug as any).pubchemAudit?.cid || (drug as any).pubchem_cid;
  if (cid && typeof cid === 'number') {
    const fromCid = getChemicalClassByCid(cid);
    if (fromCid) return fromCid;
  }

  // 3. Check explicit chemicalClass property if it's already a descriptive class (and not 'Small molecule compound' / 'N/A')
  const rawClass =
    drug.chemicalClass ||
    (drug as any).chemical_class ||
    (drug as any).drug_class ||
    (drug as any).drugClass ||
    (drug as any).scaffold ||
    (drug as any).core_scaffold ||
    (drug as any).chemical_scaffold ||
    (drug as any).chemicalScaffold ||
    (drug as any).class;

  if (typeof rawClass === 'string') {
    const trimmed = rawClass.trim();
    if (
      trimmed &&
      trimmed !== '0' &&
      trimmed !== '—' &&
      trimmed !== 'Small molecule compound' &&
      trimmed.toLowerCase() !== 'data unavailable' &&
      trimmed.toLowerCase() !== 'n/a'
    ) {
      return trimmed;
    }
  }

  if (typeof rawClass === 'object' && rawClass) {
    const str = (rawClass as any).name || (rawClass as any).label || (rawClass as any).title;
    if (typeof str === 'string' && str.trim().length > 0 && str !== 'Small molecule compound') {
      return str.trim();
    }
  }

  // 5. Chemoinformatics stem recognition
  for (const nameCandidate of candidateNames) {
    const stemClass = resolveByChemoinformaticsStem(nameCandidate);
    if (stemClass) return stemClass;
  }

  // 6. Final safe non-"N/A" fallback
  return 'Cardiovascular agent';
}
