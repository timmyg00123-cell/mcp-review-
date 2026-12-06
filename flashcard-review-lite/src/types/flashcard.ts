export type TherapeuticCategory =
  | 'Cardiovascular & RAAS'
  | 'Diuretics & Electrolytes'
  | 'Gout & Musculoskeletal'
  | 'Antilipemics & Metabolic'
  | 'Antithrombotics'
  | 'Respiratory'
  | 'Dermatologics'
  | 'Vitamins & Analgesics';

export interface CuratedDrugMonograph {
  id: string;
  genericName: string;
  brandNames: string[];
  therapeuticCategory: TherapeuticCategory;
  pharmacologicSubclass: string;
  mechanismOfAction: string;
  commonIndications: string[];
  boxedWarning?: string;
  contraindications: string[];
  keyInteractions: string[];
  clinicalPearls: string[];
  commonAdverseEffects: string[];
  dosageForms: string[];
}

export interface FlashcardSessionStats {
  totalCards: number;
  masteredCount: number;
  againCount: number;
  currentStreak: number;
}
