// PubChem XLogP (computed XLogP3, not a measured logP) keyed by CID.
// Fetched from PUG REST on 2026-12-14. A CID is listed only where every built-in
// structure carrying it matched PubChem's connectivity SMILES under RDKit.
export const PUBCHEM_XLOGP: Readonly<Record<number, number>> = {
  681: -1, // Dopamine
  938: 0.4, // Nicotinic Acid
  1978: 1.7, // Acebutolol
  1986: -0.3, // Acetazolamide
  2083: 0.3, // Salbutamol
  2153: 0, // Theophylline
  2157: 7.6, // Amiodarone
  2162: 3, // Amlodipine
  2244: 1.2, // Aspirin
  2249: 0.2, // Atenolol
  2375: 2.3, // Bicalutamide
  2471: 2.8, // Bumetanide
  2520: 3.8, // Verapamil
  2540: 7, // Candesartan Cilexetil
  2541: 4.1, // Candesartan
  2585: 4.2, // Carvedilol
  2663: 1.9, // Celiprolol
  2720: -0.2, // Chlorothiazide
  2732: 0.9, // Chlorthalidone
  2803: 1.6, // Clonidine
  3019: 1.2, // Diazoxide
  3114: 3.2, // Disopyramide
  3157: 2.5, // Doxazosin
  3278: 3.8, // Ethacrynic Acid
  3333: 3.9, // Felodipine
  3339: 5.2, // Fenofibrate
  3356: 3.8, // Flecainide
  3410: 1.8, // Formoterol
  3440: 2, // Furosemide
  3463: 3.8, // Gemfibrozil
  3518: 0.5, // Guanethidine
  3519: 2, // Guanfacine
  3637: 0.7, // Hydralazine
  3639: -0.1, // Hydrochlorothiazide
  3676: 2.3, // Lidocaine
  3702: 2.9, // Indapamide
  3749: 4.1, // Irbesartan
  3779: -0.6, // Isoproterenol
  3784: 4.3, // Isradipine
  3823: 4.3, // 1-(4-(4-((2-(2,4-Dichlorophenyl)-2-(1H-imidazol-1-ylmethyl)-1,3-dioxolan-4-yl)methoxy)phenyl)piperazin-1-yl)ethanone
  3869: 3.1, // Labetalol
  3902: 2.7, // Letrozole
  3917: -0.8, // Nordefrin
  3961: 4.3, // Losartan
  4170: 4.1, // Metolazone
  4171: 1.9, // Metoprolol
  4178: 2.1, // Mexiletine
  4197: 0, // Milrinone
  4201: 1.2, // Minoxidil
  4202: 1.8, // Minoxidil sulphate
  4474: 3.8, // Nicardipine
  4485: 2.2, // Nifedipine
  4497: 3.1, // Nimodipine
  4510: 1.6, // Nitroglycerin
  4828: 1.8, // Pindolol
  4845: -0.1, // Pirbuterol
  4870: 2.6, // Polythiazide
  4893: 2, // Prazosin
  4913: 0.9, // Procainamide
  4932: 3.3, // Propafenone
  4946: 3, // Propranolol
  5152: 3.9, // Salmeterol
  5253: 0.2, // Sotalol
  5401: 1.4, // Terazosin
  5472: 3.6, // Ticlopidine
  5546: 1, // Triamterene
  5560: 0.6, // Trichlormethiazide
  5572: 4.5, // Trihexyphenidyl
  5717: 5.5, // Zafirlukast
  5743: 1.9, // Dexamethasone
  5754: 1.6, // Cortisol
  5755: 1.6, // Prednisolone
  5756: 2.5, // Estriol
  5757: 4, // Estradiol
  5770: 4, // Reserpine
  5816: -1.4, // Epinephrine
  5819: 2.4, // Thyroxine
  5833: 2.9, // Spironolactone
  5839: 1.1, // Aldosterone
  5865: 1.5, // Prednisone
  5870: 3.1, // Estrone
  5920: 1.7, // Liothyronine
  5991: 3.7, // Ethinylestradiol
  5994: 3.9, // Progesterone
  6013: 3.3, // Testosterone
  6022: -4.6, // 5'-Adp
  6057: -2.3, // L-Tyrosine
  6128: 2.7, // Androstenedione
  6166: 2.9, // Deoxycorticosterone
  6230: 3, // Norethindrone
  6251: -3.1, // Mannitol
  6279: 4.1, // Medroxyprogesterone Acetate
  6291: 4, // Mestranol
  6436: 2.5, // Triamcinolone Acetonide
  6607: 4.4, // Dimethisterone
  6741: 1.9, // Methylprednisolone
  6883: 1.3, // Isosorbide Dinitrate
  7860: -0.4, // Glyoxal
  8955: 4.2, // Pregnenolone
  9046: 5.3, // Quinestrol
  9305: -0.5, // 3',5'-Diiodo-L-tyrosine
  9403: 7.1, // Estradiol Cypionate
  10635: 3.7, // Dihydrotestosterone
  11683: 3.1, // Megestrol Acetate
  12597: -1.4, // Isosorbide
  13109: 3.3, // Levonorgestrel
  13789: 2.7, // Canrenone
  16231: -0.7, // Amiloride
  16623: 1.8, // Hydrocortisone Succinate
  21700: 3, // Beclomethasone Dipropionate
  31072: 0.7, // Carbimazole
  31378: 1.7, // Fludrocortisone
  32798: 3.8, // Clobetasol Propionate
  36811: 3.4, // Dobutamine
  38853: -1.9, // Methyldopa
  39147: 0.7, // Nadolol
  39186: 3.1, // Diltiazem
  40973: 4.9, // Desogestrel
  41781: 2.7, // Torasemide
  44093: 0.3, // Captopril
  53232: 4.3, // Lovastatin
  54454: 4.7, // Simvastatin
  54687: 1.6, // Pravastatin
  55245: 3.8, // Mifepristone
  56959: 2.7, // Ranolazine
  57363: 3, // Finasteride
  59768: 1.9, // Esmolol
  60198: 3.1, // Exemestane
  60490: 1.6, // Zileuton
  60606: 3.8, // Clopidogrel
  60823: 5, // Atorvastatin
  60846: 4.4, // Valsartan
  60879: 4.5, // 4-[[2-Butyl-5-(2-carboxy-3-thiophen-2-ylprop-1-enyl)-1-imidazolyl]methyl]benzoic acid
  60947: 1.4, // Tirofiban
  62936: -1.5, // Metoprolol Acid
  64929: 3.9, // Fenofibric Acid
  65999: 6.9, // Telmisartan
  66416: 2.1, // 17Beta-estradiol sulfate
  68873: 3.5, // Drospirenone
  71301: 3, // Nebivolol
  72081: -5.8, // Terlipressin
  92722: 1.3, // Argatroban
  93007: 2.6, // Betamethasone 17-propionate
  104741: 9.2, // Fulvestrant
  108185: 5, // Losartan carboxylic acid
  123600: 0.3, // (-)-Salbutamol
  128753: 2.8, // Dehydronifedipine
  129211: 2.7, // Tamsulosin
  130881: 3.8, // Olmesartan Medoxomil
  130904: 3.5, // Ulipristal Acetate
  132999: 2.4, // Ivabradine
  150311: 4, // Ezetimibe
  151171: 5.7, // Conivaptan
  151510: 2.6, // Isopropyl-diiodothyronine
  153994: 4.3, // 3,5-Pyridinedicarboxylic acid, 4-(2,3-dichlorophenyl)-1,4-dihydro-2,6-dimethyl-, 3-methyl 5-((1-oxobutoxy)methyl) ester
  154257: 6.1, // Bazedoxifene
  158781: 3.2, // Olmesartan
  208898: 7.2, // Dronedarone
  216210: 1.7, // Dabigatran
  216237: 4.8, // Tolvaptan
  222786: 1.5, // Cortisone
  254765: 1.8, // (11beta)-9-Fluoro-11,17-dihydroxypregn-4-ene-3,20-dione
  439260: -1.2, // Norepinephrine
  439302: -2.6, // Oxytocin
  439744: -1.1, // 3-Iodo-L-Tyrosine
  441074: 2.9, // Quinidine
  441336: 3.9, // Mometasone Furoate
  441407: 0, // Hydrocortisone Phosphate
  443872: 1.4, // Eplerenone
  444031: 4.6, // Darifenacin
  444036: 4, // Fluticasone Propionate
  446155: 3.5, // Fluvastatin, (3R,5S)-
  446157: 1.6, // Rosuvastatin
  448537: 5.1, // Diethylstilbestrol
  448812: -2.4, // Eptifibatide
  449193: 4.6, // Roflumilast
  644077: -4.8, // Argipressin
  644280: 1.7, // 3',5',3-Triiodothyronine
  657181: 0.7, // Leuprolide
  657298: 0.8, // Propylthiouracil
  2724385: 1.3, // Digoxin
  5281040: 7.7, // Montelukast
  5282448: -14.7, // Heparin Pentasaccharide
  5282452: 3.5, // Pitavastatin
  5311065: -4, // Desmopressin
  5311128: -1.5, // Goserelin
  5362119: -2.9, // Lisinopril
  5362124: 1.3, // Benazepril
  5362129: 1.4, // Ramipril
  5388962: -0.1, // Enalapril
  5462501: -0.7, // Enalaprilat
  5493444: 3.5, // Aliskiren
  6540478: 4.1, // Norgestimate
  6918155: 5.3, // Ciclesonide
  6918456: 3.6, // Prasugrel
  6918554: 3.3, // Indacaterol
  9601226: 6.2, // Fosinopril
  9811834: 3.7, // Sacubitril
  9821849: 5.2, // Abiraterone Acetate
  9853053: 8.6, // Lomitapide
  9854012: -1, // Cangrelor
  9854489: 4.8, // Fluticasone Furoate
  9871419: 2, // Ticagrelor
  9875401: 2.5, // Rivaroxaban
  9934746: 2.7, // N-[2-[6,7-Dihydro-9,10-dimethoxy-4-oxo-2-[(2,4,6-trimethylphenyl)imino]-2H-pyrimido[6,1-a]isoquinolin-3(4H)-yl]ethyl]urea
  10077130: 5.3, // Vorapaxar
  10182969: 2.2, // Apixaban
  10184665: 3.8, // Vilanterol
  10348973: 3.2, // Relugolix
  10472693: 4.8, // Bempedoic Acid
  11250647: 2.6, // Elagolix
  11304743: 1.6, // Riociguat
  11434515: 4.7, // Aclidinium
  11504295: 1.8, // Olodaterol
  15951529: 3.6, // Enzalutamide
  16136245: 3.5, // Degarelix
  25897919: 2.6, // (8S)-Ipratropium
  54678486: 2.7, // Warfarin
  60150535: 2.4, // Finerenone
  117604931: 1.6, // ((8R)-5,6-Dihydro-8-methyl-3-(3-methyl-1,2,4-thiadiazol-5-yl)-1,2,4-triazolo(4,3-a)pyrazin-7(8H)-yl)(4-fluorophenyl)methanone
  135565674: 5.3, // Dabigatran Etexilate
};
