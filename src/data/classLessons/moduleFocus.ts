import type { ModuleClassFocus } from '../../types/classLesson';

/** moduleId -> classId -> focus layer. Only where a module teaches a class from a different angle. */
export type ModuleFocusRegistry = Record<string, Record<string, ModuleClassFocus>>;

export const MODULE_CLASS_FOCUS: ModuleFocusRegistry = {};
