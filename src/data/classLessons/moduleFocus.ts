import type { ModuleClassFocus } from '../../types/classLesson';

/** moduleId -> classId -> focus layer. Only where a module teaches a class from a different angle. */
export type ModuleFocusRegistry = Record<string, Record<string, ModuleClassFocus>>;

/**
 * The one worked example of the focus layer (user decision, 2026-12-13): beta_blockers
 * taught from three genuinely different angles in the three modules that carry it.
 *
 * The notes reuse facts already written and flagged in the shared lesson
 * (src/data/classLessons/heartFailure/betaBlockers.ts) or already established in the
 * module data - esmolol's ~9-minute half-life, metoprolol succinate as the HFrEF-proven
 * product, carvedilol's added alpha-1 blockade - so no new clinical claim is made here.
 * The piece reordering layers (pieceOrder, pieceOverrides, extraPieces,
 * transferCheckOverride) exist and are validated, but nothing in this example genuinely
 * needs them: the banner is the part that earns its keep, and forcing a reorder to
 * demonstrate the machinery would be invented pedagogy.
 */
export const MODULE_CLASS_FOCUS: ModuleFocusRegistry = {
  heart_failure_mcp2: {
    beta_blockers: {
      focusNote:
        'In heart failure the same blockade that lowers blood pressure keeps a failing ventricle alive: what matters here are the roster members with HFrEF mortality evidence - metoprolol, as the extended-release succinate, and carvedilol, whose added alpha-1 blockade lowers afterload at the start of therapy. Neither is an acute drug: start low, titrate slowly, because in decompensation these same molecules depress contractility.',
    },
  },
  antiarrhythmics_mcp2: {
    beta_blockers: {
      focusNote:
        'As antiarrhythmics (Vaughan Williams class II) the beta-blockers slow AV-node conduction and control rate - the use case is conduction, not contractility. Esmolol, with its ~9-minute half-life, is the titratable choice in an unstable patient, and sotalol sits in this roster for its class III action as much as its class II one - it is written up in the class III lesson, and the two should be read together.',
    },
  },
  antihypertensives_2_mcp2: {
    beta_blockers: {
      focusNote:
        'As antihypertensives the question shifts from mortality trials to everyday tolerability: the beta-1-selective members (metoprolol, atenolol, nebivolol, acebutolol, celiprolol) spare the airways, and labetalol adds alpha-1 blockade for hypertensive urgencies. The HFrEF evidence is taught in the Heart Failure module - here the beta-blocker is one of several ways to lower sympathetic tone on a vessel.',
    },
  },
};
