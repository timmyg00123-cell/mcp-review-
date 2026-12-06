import { MedChemMatrixRow } from '../../components/MedChemMatrix';
import { EXAM4_STRUCTURES } from './exam4Structures';

export const EXAM4_MATRIX_ROWS: MedChemMatrixRow[] = EXAM4_STRUCTURES.map((s) => {
  const isProdrug = s.drug_state?.toLowerCase().includes('prodrug');
  const bioactivation = s.pkPdHighlights?.bioactivation;

  return {
    id: s.id,
    drug: s.name,
    chemicalClass: s.chemicalClass,
    pharmacologicalTarget: s.target,
    drugState: s.drug_state || 'Active Drug',
    reversibility: s.reversibility || 'Reversible',
    route: s.route || 'Oral',
    onset: s.pkPdHighlights?.onset || 'Rapid',
    duration: s.pkPdHighlights?.duration || '24 hours',
    locationOfMetabolism: isProdrug
      ? `Prodrug. ${bioactivation || 'Bioactivated to active form.'}`
      : `Active drug. ${s.pkPdHighlights?.elimination || 'Hepatic metabolism.'}`,
    bioactivationPathway: bioactivation,
    eliminationHalfLife: s.pkPdHighlights?.halfLife || '—',
    keySarPearl: s.sarNotes || s.unique_differentiator || 'Key pharmacophoric interaction with target site.',
    majorToxicityOrLimitation: s.majorToxicityOrLimitation || 'None specified.',
    cid: s.cid || 0,
    structure: s,
    structuralDifferences: s.unique_differentiator,
    pkPdProfile: `t½: ${s.pkPdHighlights?.halfLife || '—'} | Elimination: ${s.pkPdHighlights?.elimination || 'Hepatic/Renal'}`,
    clinicalUseCases: s.clinicalIndications?.join(', '),
  };
});
