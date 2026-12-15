import { PUBCHEM_XLOGP } from '../data/pubchemXlogp';
import type { ChemicalStructure } from '../types/reviewModule';

/** The structure's own XLogP if it has one, else PubChem's value for its CID. */
export function resolveXlogp(structure: ChemicalStructure): number | string | undefined {
  const cid = structure.cid ?? structure.pubchemAudit?.cid;
  return (
    structure.logP ??
    structure.pubchemAudit?.xlogp ??
    (cid ? PUBCHEM_XLOGP[Number(cid)] : undefined)
  );
}
