import type { ChemicalStructure } from '../types/reviewModule';
import type { ClassLesson, ClassTransferCheck, PharmacophorePiece } from '../types/classLesson';
import { CLASS_META, resolveAlsoSee, resolveDrugKey } from '../data/classLessons/drugClassMap';
import { normalizeDrugKey } from '../data/classLessons/drugKey';
import { mapCategoryToRoleType } from './guidedLessonFallback';
import { getPharmacophoresForStructure, hasCuratedPharmacophores } from './pharmacophoreData';
import { getCorrectedSmarts, isBiologicOrMacromolecule } from './smartsDictionary';
import { findTargetInteraction } from './targetInteractionRegistry';
import { findPrototypeContrast } from './prototypeContrastRegistry';
import { pieceAtomSet, unclickablePieceIds, type RDKitModule } from './classLessonValidation';

export const PIECE_ROLE_RANK: Record<PharmacophorePiece['roleType'], number> = {
  PD: 0,
  PK: 1,
  TOXICITY: 2,
  PRODRUG: 2,
  CORE: 3,
};

/** Stable sort into PD -> PK -> TOXICITY/PRODRUG -> CORE. */
export function sortPiecesByRole(pieces: PharmacophorePiece[]): PharmacophorePiece[] {
  return [...pieces].sort((a, b) => (PIECE_ROLE_RANK[a.roleType] ?? 3) - (PIECE_ROLE_RANK[b.roleType] ?? 3));
}

/** Mapped drug key when the drug is in DRUG_CLASS_MAP, else the normalized generic/display name. */
export function structureDrugKey(struct: ChemicalStructure): string {
  return resolveDrugKey(struct) ?? normalizeDrugKey(struct.genericName || struct.name || struct.id || '');
}

function effectiveSmiles(struct: ChemicalStructure): string {
  return (struct.smiles || struct.canonical_smiles || struct.canonicalSmiles || '').trim();
}

/** SMILES usable for atom-level pieces: biologics/macromolecules have none. */
function pieceSmiles(struct: ChemicalStructure): string {
  return isBiologicOrMacromolecule(struct) ? '' : effectiveSmiles(struct);
}

function namesOf(struct: ChemicalStructure): Set<string> {
  return new Set(
    [structureDrugKey(struct), struct.name, struct.genericName]
      .filter((n): n is string => Boolean(n))
      .map((n) => normalizeDrugKey(n)),
  );
}

function pickPrototype(structures: ChemicalStructure[]): ChemicalStructure | undefined {
  const withSmiles = structures.filter((s) => pieceSmiles(s));
  for (const s of structures) {
    const entry = findPrototypeContrast(s);
    if (!entry) continue;
    const protoKey = normalizeDrugKey(entry.prototypeName);
    const match = withSmiles.find((c) => namesOf(c).has(protoKey));
    if (match) return match;
  }
  return withSmiles[0] ?? structures[0];
}

function resolvePieceSmarts(struct: ChemicalStructure, ph: { name?: string; smarts?: string }, curated: boolean, smiles: string): string {
  const own = (ph.smarts || '').trim();
  if (curated && own) return own;
  const dict = getCorrectedSmarts(ph.name || '', '');
  if (dict) return dict;
  if (own && own !== '[*;R]' && own !== smiles) return own;
  return '';
}

function buildPieces(proto: ChemicalStructure, smiles: string): PharmacophorePiece[] {
  if (!smiles) return [];
  const curated = hasCuratedPharmacophores(proto);
  const name = proto.name;
  const seenIds = new Set<string>();
  const seenSmarts = new Set<string>();
  const pieces: PharmacophorePiece[] = [];

  getPharmacophoresForStructure(proto).forEach((ph, idx) => {
    const smarts = resolvePieceSmarts(proto, ph, curated, smiles);
    if (!smarts || seenSmarts.has(smarts)) return;
    seenSmarts.add(smarts);

    let id = ph.id || `piece_${idx + 1}`;
    while (seenIds.has(id)) id = `${id}_${idx + 1}`;
    seenIds.add(id);

    const label = ph.name || `Moiety ${idx + 1}`;
    const explanation = ph.purpose || ph.description || 'Key functional group of this class.';
    const piece: PharmacophorePiece = {
      id,
      label,
      roleType: mapCategoryToRoleType(ph.category, ph.name, ph.purpose),
      smarts,
      question: `Click the part of ${name} responsible for: ${label}.`,
      hint: `Look for the ${label}.`,
      wrongClickNote: `That belongs to a different piece. Look for the ${label}.`,
      explanation,
      whyItMustBeThere: ph.casual_sar_explanation || explanation,
    };

    const ti = findTargetInteraction(proto, label);
    if (ti?.examTrap) {
      piece.bindingTheory = {
        interactionType: ti.type,
        partner: ti.partnerLabel,
        theory: ti.mechanismSummary,
        breaksIf: ti.examTrap,
      };
    }
    pieces.push(piece);
  });

  return sortPiecesByRole(pieces);
}

function resolveRDKit(rdkit?: RDKitModule): RDKitModule | undefined {
  if (rdkit) return rdkit;
  const g = globalThis as { RDKit?: RDKitModule };
  return g.RDKit && typeof g.RDKit.get_mol === 'function' ? g.RDKit : undefined;
}

function buildTransferCheck(
  proto: ChemicalStructure,
  structures: ChemicalStructure[],
  pieces: PharmacophorePiece[],
  rdkit?: RDKitModule,
): ClassTransferCheck | undefined {
  const pd = pieces.find((p) => p.roleType === 'PD');
  const rd = resolveRDKit(rdkit);
  if (!pd || !rd) return undefined;
  for (const s of structures) {
    if (s === proto) continue;
    const smiles = pieceSmiles(s);
    if (!smiles) continue;
    const atoms = pieceAtomSet(rd, smiles, pd.smarts);
    if (!atoms || atoms.length === 0) continue;
    return {
      drugKey: structureDrugKey(s),
      name: s.name,
      smiles,
      prompt: `Find the ${pd.label} in ${s.name}.`,
      answerSmarts: pd.smarts,
      explanation: `${s.name} keeps the ${pd.label} from ${proto.name}. ${pd.explanation}`,
      hint: `Look for the ${pd.label}.`,
    };
  }
  return undefined;
}

function classTitle(classId: string, structures: ChemicalStructure[]): string {
  const meta = CLASS_META[classId]?.title;
  if (meta) return meta;
  const raw = structures.find((s) => s.pharmacologicalClass?.trim())?.pharmacologicalClass ?? '';
  const stripped = raw.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return stripped || raw.trim() || 'General Class';
}

/**
 * Basic lesson built from existing structure data for classes without an authored lesson.
 * Always `status: 'generated'`. Pass `rdkit` (or have `globalThis.RDKit` loaded) to get a
 * transfer check; without RDKit no transfer check is emitted.
 */
export function generateClassLesson(
  classId: string,
  structures: ChemicalStructure[],
  rdkit?: RDKitModule,
): ClassLesson {
  const proto = pickPrototype(structures);
  const smiles = proto ? pieceSmiles(proto) : '';
  let pieces = proto ? buildPieces(proto, smiles) : [];
  // A piece no click can select (every atom claimed by a smaller piece) is dropped
  // rather than shipped as a step nobody can complete. Without RDKit nothing can be
  // checked, so generation is unchanged there.
  const chemistry = resolveRDKit(rdkit);
  if (chemistry && smiles && pieces.length) {
    const dead = new Set(unclickablePieceIds(chemistry, smiles, pieces));
    if (dead.size) pieces = sortPiecesByRole(pieces.filter((p) => !dead.has(p.id)));
  }
  const title = classTitle(classId, structures);

  const alsoSee = [
    ...new Set(structures.flatMap((s) => resolveAlsoSee(s)).filter((id) => id !== classId)),
  ];

  const lesson: ClassLesson = {
    classId,
    title,
    status: 'generated',
    goal: {
      target: proto?.target || proto?.target_receptor || '',
      intendedEffect: proto?.moa_summary || proto?.moa || proto?.pharmacologicalClass || '',
      problemSolved: (proto?.clinicalIndications ?? []).slice(0, 3).join('; ') || proto?.therapeuticCategory || '',
    },
    prototype: {
      drugKey: proto ? structureDrugKey(proto) : '',
      name: proto?.name ?? title,
      smiles,
      ...(proto?.cid ? { cid: proto.cid } : {}),
      pharmacophoreSummary: pieces.length
        ? pieces.map((p) => p.label).join(' + ')
        : proto?.chemicalClass || '',
    },
    pieces,
    relatives: structures
      .filter((s) => s !== proto)
      .map((s) => {
        const entry = findPrototypeContrast(s);
        return {
          drugKey: structureDrugKey(s),
          name: s.name,
          smiles: pieceSmiles(s),
          whatChanged: entry?.summaryDifference || s.sarNotes || '',
          whatItBuys: entry?.rationaleDerivative || '',
        };
      }),
  };

  const transferCheck = proto ? buildTransferCheck(proto, structures, pieces, rdkit) : undefined;
  if (transferCheck) lesson.transferCheck = transferCheck;
  if (alsoSee.length) lesson.alsoSee = alsoSee;
  return lesson;
}
