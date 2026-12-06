import type { ReviewModule, ChemicalStructure } from '../types/reviewModule';
import type {
  GuidedModuleLesson,
  CascadeStage,
  GuidedChapter,
  GuidedChapterBlock,
  MoietyRoleBlock,
} from '../types/guidedLesson';

const MOIETY_PALETTE = [
  '#0284c7', // sky-600
  '#16a34a', // green-600
  '#ea580c', // orange-600
  '#9333ea', // purple-600
  '#db2777', // pink-600
  '#0d9488', // teal-600
  '#ca8a04', // yellow-600
  '#dc2626', // red-600
];

function mapCategoryToRoleType(category?: string): 'PD' | 'PK' | 'PRODRUG' | 'TOXICITY' | 'CORE' {
  if (category === 'binding') return 'PD';
  if (category === 'pk' || category === 'stability' || category === 'solubility') return 'PK';
  if (category === 'prodrug') return 'PRODRUG';
  return 'CORE';
}

function extractStructures(module: ReviewModule): ChemicalStructure[] {
  if (Array.isArray(module.structures) && module.structures.length > 0) {
    return module.structures;
  }
  if (Array.isArray(module.chemicalStructures) && module.chemicalStructures.length > 0) {
    return module.chemicalStructures;
  }
  const fromPages: ChemicalStructure[] = [];
  if (Array.isArray(module.pages)) {
    for (const page of module.pages) {
      if (!page?.sections) continue;
      for (const sec of page.sections) {
        if (Array.isArray(sec.structures)) {
          fromPages.push(...sec.structures);
        }
        if (Array.isArray(sec.local_structures)) {
          fromPages.push(...sec.local_structures);
        }
      }
    }
  }
  return fromPages;
}

export function buildFallbackGuidedLesson(module: ReviewModule): GuidedModuleLesson {
  const structures = extractStructures(module);

  // Group structures by pharmacologicalClass || 'General Class'
  const grouped = new Map<string, ChemicalStructure[]>();
  for (const struct of structures) {
    const groupKey = (struct.pharmacologicalClass && struct.pharmacologicalClass.trim()) || 'General Class';
    const existing = grouped.get(groupKey);
    if (existing) {
      existing.push(struct);
    } else {
      grouped.set(groupKey, [struct]);
    }
  }

  const chapters: GuidedChapter[] = [];
  let chapterIndex = 1;

  for (const [groupClass, groupStructures] of grouped.entries()) {
    const structuresWithSmiles = groupStructures.filter(
      (s) => Boolean(s.smiles || s.canonical_smiles || s.canonicalSmiles)
    );

    const blocks: GuidedChapterBlock[] = structuresWithSmiles.map((struct, structIdx) => {
      const smiles = struct.smiles || struct.canonical_smiles || struct.canonicalSmiles || '';
      const moieties = (struct.pharmacophores || []).map((ph, phIdx) => ({
        id: ph.id || `ph_${struct.id || structIdx}_${phIdx}`,
        label: ph.name || `Moiety ${phIdx + 1}`,
        roleType: mapCategoryToRoleType(ph.category),
        colorHex: MOIETY_PALETTE[phIdx % MOIETY_PALETTE.length],
        smarts: ph.smarts,
        summary: ph.purpose || ph.description || 'Key functional moiety',
        clinicalImpact: ph.casual_sar_explanation || ph.purpose || 'Contributes to target activity and pharmacological profile.',
      }));

      const block: MoietyRoleBlock = {
        type: 'moiety-role',
        id: `moiety_role_${struct.id || structIdx}`,
        title: `${struct.name} Pharmacophore Architecture`,
        drugName: struct.name,
        smiles,
        molBlock: struct.pubchemMolBlock,
        cid: struct.cid,
        preserveCounterion: false,
        moieties,
      };

      return block;
    });

    if (blocks.length === 0) continue;

    const chapterId = `chapter_${groupClass.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${chapterIndex}`;
    const prototypeDrugIds = groupStructures.map((s) => s.id).filter(Boolean);
    const moaMechanismSummary =
      groupStructures.find((s) => s.moa_summary || s.moa)?.moa_summary ||
      groupStructures.find((s) => s.moa)?.moa ||
      groupStructures.find((s) => s.sarNotes)?.sarNotes ||
      `Therapeutic agents belonging to the ${groupClass} pharmacological class.`;

    const clinicalTakeaways: string[] = [];
    for (const s of groupStructures) {
      if (s.clinicalIndications && s.clinicalIndications.length > 0) {
        clinicalTakeaways.push(...s.clinicalIndications);
      } else if (s.sarNotes) {
        clinicalTakeaways.push(s.sarNotes);
      }
    }
    if (clinicalTakeaways.length === 0) {
      clinicalTakeaways.push(`Key prototype agents: ${groupStructures.map((s) => s.name).join(', ')}`);
    }

    chapters.push({
      id: chapterId,
      title: `${chapterIndex}. ${groupClass}`,
      drugClassLabel: groupClass,
      learningGoal: `Examine the pharmacophore architecture, structure-activity relationships, and clinical profiles of ${groupClass} agents.`,
      depthMode: groupStructures.length > 1 ? 'full-sar' : 'concise-single-drug',
      addressedStageIds: [`stage_${chapterId}`],
      cascadeAnchorNote: `Targets key pathophysiological pathways managed by ${groupClass}.`,
      prototypeDrugIds,
      moaMechanismSummary,
      clinicalTakeaways: clinicalTakeaways.slice(0, 4),
      blocks,
    });

    chapterIndex++;
  }

  const stages: CascadeStage[] = chapters.length > 0
    ? chapters.map((ch, idx) => ({
        id: `stage_${ch.id}`,
        stepNumber: idx + 1,
        title: ch.drugClassLabel,
        description: ch.cascadeAnchorNote || ch.learningGoal,
        consequences: ch.clinicalTakeaways.length > 0 ? ch.clinicalTakeaways : [`Therapeutic modulation via ${ch.drugClassLabel}`],
        targetChapterIds: [ch.id],
      }))
    : [
        {
          id: 'stage_overview',
          stepNumber: 1,
          title: 'Clinical Overview',
          description: 'Module overview and therapeutic objectives.',
          consequences: ['Pathophysiology assessment', 'Drug target identification'],
          targetChapterIds: [],
        },
      ];

  return {
    moduleId: module.id,
    title: module.title || 'Guided Lesson',
    subtitle: module.subtitle || 'Auto-derived med-chem overview',
    authorNote: 'Auto-derived overview from module structures and review questions.',
    cascadeIntro: {
      clinicalProblem: `${module.title || 'Module'} — Pathophysiology & Therapeutic Objectives`,
      pathophysiologySummary:
        module.subtitle ||
        `Medicinal chemistry overview summarizing key pharmacophores, target interactions, and structure-activity relationships for ${module.title || 'this module'}.`,
      stages,
    },
    chapters,
  };
}
