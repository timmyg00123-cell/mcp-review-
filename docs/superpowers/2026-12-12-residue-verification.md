# Heart Failure residue claims — verification against UniProt + PDB
Checked 2026-12-12. Sources: UniProt REST (canonical sequence + BINDING/ACT_SITE
features), PDBe SIFTS numbering mappings, and contact distances computed directly
from deposited PDB coordinates. No textbook used.

Verdict: 9 of 12 confirmed, 1 wrong, 2 need rewording. Plus the beta1 mapping,
which the lessons left open, is now settled.

## CONFIRMED (9)

beta2 adrenoceptor — UniProt P07550
- Asp113 (TM3). UniProt BINDING for (R)-adrenaline, (S)-carazolol AND (S)-timolol.
  Confirmed for both agonist and antagonist, so it holds for betaBlockers.ts:46
  and catecholamineInotropes.ts:46 alike.
- Asn293 (TM6). UniProt BINDING for (R)-adrenaline and (S)-timolol.

ACE — UniProt P12821; PDB 1O86 (lisinopril co-crystal), contacts computed
- Lys511  2.93 A  NZ -> lisinopril O4 (carboxylate)
- His513  3.06 A  CE1 -> lisinopril O1
- Tyr520  2.56 A  OH -> lisinopril O4   (tightest contact in the set)

Neprilysin — UniProt P08473; PDB 5JMY (sacubitrilat co-crystal), contacts computed
- Arg102  bidentate, NH1 3.19 / NH2 3.05 A -> sacubitrilat O28.
  The lesson's phrase "a bidentate salt bridge" is exactly right.
- Asn542  2.88 A  OD1 -> sacubitrilat amide N15. Exactly the backbone-recognition
  H-bond the lesson describes.
- Arg717  bidentate, NH1 2.81 / NH2 2.93 A -> sacubitrilat O20.

AT1 receptor — UniProt P30556
- Lys199  UniProt BINDING, ligand angiotensin II
- Arg167  UniProt BINDING, ligand angiotensin II

## WRONG (1)

ACE Arg522 — aceInhibitors.ts:114
Claimed as part of "the Lys511/Arg522/Tyr520 cluster" holding the C-terminal
carboxylate. In 1O86 Arg522 is 5.11 A from the nearest lisinopril atom (NH1 to
C21) — too far for any direct interaction. What it actually does is coordinate
chloride ion Cl704: NE 3.08 A, NH2 3.55 A. ACE is a chloride-activated enzyme and
Arg522 is one of its chloride ligands, which is probably how the two roles got
conflated.
The residue that actually completes the carboxylate cluster is Tyr523
(OH -> lisinopril O3, 2.77 A).
Suggested fix: "the Lys511/Tyr520/Tyr523 cluster".

## NEEDS REWORDING (2)

beta2 Ser204/Ser207 — catecholamineInotropes.ts:92
Both positions are genuinely serines, and TM5 reads
Ala200 Ile201 Ala202 Ser203 Ser204 Ile205 Val206 Ser207 Phe208.
But UniProt annotates only Ser203 as a structural contact (from the carazolol
structure); neither 204 nor 207 carries a BINDING feature. The TM5 serine cluster
is a cluster of three, and which pair gets cited varies by source.
Suggested fix: "the TM5 serine cluster (Ser203/Ser204/Ser207 in beta2 numbering)".

AT1 His256 — arbs.ts:50
There is a histidine at 256, but UniProt's angiotensin II contact set is
15, 17, 167, 182, 183, 184, 199 — His256 is not in it. The claim is not refuted,
it is simply unsupported by the annotation.
Suggested fix: drop His256, or mark it as mutagenesis-derived rather than structural.

## THE beta1 MAPPING, NOW SETTLED

catecholamineInotropes.ts:46 says "the equivalent Asp in beta1" without naming it,
and flags 8 and 13 record beta1 numbering as unconfirmed. It is now confirmed two
independent ways — UniProt annotation and sequence alignment, which agree:

  beta2 Asp113  ->  beta1 Asp138   UniProt P08588 BINDING, (R)-adrenaline and
                                   (R)-noradrenaline. Alignment WTSIDVLCV /
                                   WTSVDVLCV, 8 of 9 identical.
  beta2 Asn293  ->  beta1 Asn344   UniProt P08588 BINDING, same two ligands.
  beta2 Ser203/204/207 -> beta1 Ser228/Ser229/Ser232  (alignment 10/11; not
                                   UniProt-annotated in beta1.)

Flags 8 and 13 can be closed, and the lessons can name the beta1 residues outright.

## NUMBERING FRAMES (worth recording for Phase 3)

ACE: the lessons use tACE numbering, which is the author numbering of PDB 1O86 and
the convention of the lisinopril literature. UniProt P12821 C-domain = tACE + 605
(e.g. Glu384 -> Glu989 = UniProt ACT_SITE 989; His513 -> His1118 = ACT_SITE 1118).
TRAP: an offset of +7 also appears to fit every residue, because ACE's N- and
C-domains are internally homologous and the same local sequences occur twice. The
+7 hits land on the N-domain. Any future check must disambiguate by annotation,
not by sequence match alone.

NEP: the lessons use mature-protein numbering = PDB author numbering.
UniProt P08473 = that + 1, because the initiator Met is removed (UniProt CHAIN is
2..750). Confirmed by SIFTS for 1DMT (author 54-749 -> UniProt 55-750) and by
UniProt BINDING 103 being the Arg the literature calls Arg102.

beta2, AT1: lesson numbering matches UniProt directly, no offset.

## OPTIONAL ENRICHMENT

NEP Arg110 also makes a bidentate contact to sacubitrilat (NH1 2.96 / NH2 2.92 A
to O27) — the other carboxylate oxygen. The lesson names only Arg102, so the
carboxylate currently looks singly held when it is actually clamped by two
arginines.

## CAVEAT

Phosphoramidon (PDB 1DMT) gives a different contact set from sacubitrilat: there
Arg102 makes no polar contact at all and Arg717 carries the bidentate interaction.
The lesson is about sacubitrilat, so 5JMY is the right structure and the lesson is
correct. Recording this because checking the wrong co-crystal would make a correct
lesson look wrong.

## WHAT CHANGED IN THE LESSONS

- aceInhibitors.ts:114   Arg522 -> Tyr523 in the carboxylate cluster; "human ACE
                         numbering" -> "tACE numbering"; His513 named alongside.
- arbs.ts:50             His256 dropped; now "the Arg167/Lys199 region".
- betaBlockers.ts:46     beta1 equivalents named: Asp138, Asn344.
- catecholamineInotropes.ts:46,69,92
                         beta1 equivalents named; TM5 "serine pair" -> "serine
                         cluster" with all three serines in both receptors.
- pharmacophoreData.ts:704
                         Lisinopril's proline carboxylate no longer said to salt
                         bridge Arg522. Verified separately against PDB 1UZF
                         (captopril-tACE): Arg522 is 6.85 A from captopril, while
                         Lys511 (2.73 A) and Tyr520 (2.66 A) hold the carboxylate.
                         Same picture as lisinopril in 1O86.

Flags 8, 13, 20, 27 and 35 are closed by this record and removed from
flaggedClaims. Heart Failure flagged count: 60 -> 55.

## 2026-12-13 CORRECTION (Phase 3, Task 2) — the β2/β1 asparagines were swapped

The record above transcribed UniProt faithfully but assigned it to the wrong ligand
atom. UniProt says Asn293 (β2) BINDS (R)-adrenaline — it does not say through which
atom. Measuring the deposited coordinates settles it, agonists and antagonists, both
subtypes (mmCIF from RCSB, ligand atoms assigned by bond distances, numbering frames
established from struct_ref_seq plus sequence identity):

  β2 + adrenaline 4LDO:  β-OH to Asp113 OD1 2.80 Å and Asn312 ND2 2.84 Å;
                         catechol meta-OH to Asn293 ND2 3.21 Å and Ser203 OG 3.25 Å;
                         catechol para-OH to Ser207 OG 3.53 Å; Ser204: no atom < 4 Å.
  β2 + salmeterol 6MXT: β-OH to Asp113 OD1 2.36 Å and Asn312 ND2 3.31 Å;
                         hydroxymethyl O to Ser203 2.76 Å; phenol O to Ser207 3.01 Å
                         and Ser203 3.09 Å; Ser204: no atom < 4 Å.
  β2 + carazolol 2RH1:   β-OH to Asp113 OD1 2.61 Å and Asn312 ND2 2.77 Å;
                         carbazole NH to Ser203 OG 3.32 Å; Asn293: no polar contact.
  β2 + timolol 3D4S:     β-OH to Asn312 ND2 2.51 Å (and Asp113 OD1 3.18 Å);
                         morpholine ether O to Asn293 ND2 2.88 Å.
  β1 + noradrenaline 7BU6: β-OH to Asp138 OD1 2.72 Å and Asn363 ND2 3.52 Å;
                         catechol meta-OH to Asn344 ND2 2.99 Å and Ser228 OG 2.91 Å;
                         para-OH to Ser232 OG 3.05 Å; Ser229: no atom < 4 Å.
  β1 + adrenaline 7BTS:  β-OH to Asp138 2.96 Å and Asn363 ND2 3.22 Å;
                         meta-OH to Asn344 ND2 2.77 Å, Ser228 2.91 Å;
                         para-OH to Ser232 3.03 Å; Ser229: no atom < 4 Å.
  β1 + carazolol 7BVQ:   β-OH to Asp138 2.54 Å and Asn363 ND2 2.95 Å (copy A)
                         / 2.39 Å and 2.95 Å (copy B); carbazole NH to Ser228 2.84 Å.

So: the β-hydroxyl's asparagine is the TM7 one — Asn312 (β2) / Asn363 (β1) — together
with the TM3 aspartate; the TM6 asparagine, Asn293 (β2) / Asn344 (β1), is the partner
of the catechol META-hydroxyl (or, for timolol, of a morpholine ether oxygen); and
the middle TM5 serine, Ser204 (β2) / Ser229 (β1), contacts nothing in any of the seven
complexes. The β1 numbering above is UniProt P08588; all four β1/β2-agonist structures
number the receptor with a +1000 author offset (established by sequence identity, not
assumed), while 2RH1/3D4S use the receptor's own numbers with the lysozyme at 1002+ —
do not read "1113" in 2RH1 as Asp113.

Lesson changes: catecholamineInotropes and betaBlockers now give the β-OH to
Asn312/Asn363 and the catechol meta-OH to Asn293/Asn344, and name only the contacted
serines (Ser203/Ser207; Ser228/Ser232); beta2Agonists states the phenol/hydroxymethyl
assignment (settled from bond distances: the oxygen on the aromatic carbon is the
phenol) and drops its two unresolved flags. The guard is section 11 of
tests/classLessonsAuthored.test.ts. The 2026-12-12 claim "beta2 Asn293 -> beta1
Asn344" was a correct alignment but of the wrong contact; the β1 equivalent of β2
Asn312 is Asn363 (confirmed by alignment and by measurement in 7BU6/7BTS/7BVQ).

