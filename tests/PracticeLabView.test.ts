import assert from 'node:assert';
import fs from 'node:fs';

console.log('Running PracticeLabView Component Verification Test...\n');

// 1. Verify file exists
const viewPath = 'src/components/PracticeLabView.tsx';
assert.ok(fs.existsSync(viewPath), 'src/components/PracticeLabView.tsx must exist');

const content = fs.readFileSync(viewPath, 'utf-8');

// 2. Verify interface and component exports
assert.ok(content.includes('export interface PracticeLabViewProps'), 'Must export PracticeLabViewProps');
assert.ok(content.includes('export const PracticeLabView') || content.includes('export function PracticeLabView'), 'Must export PracticeLabView component');
assert.ok(content.includes('export type PracticeLabTab'), 'Must export PracticeLabTab type');

// 3. Verify lack of modal dialog / backdrop wrappers
assert.ok(!content.includes('role="dialog"'), 'PracticeLabView must not have role="dialog"');
assert.ok(!content.includes('aria-modal="true"'), 'PracticeLabView must not be aria-modal');
assert.ok(!content.includes('bg-black/60'), 'PracticeLabView must not have modal backdrop dimmer');
assert.ok(!content.includes('Escape'), 'PracticeLabView must not register modal Escape key dismiss listener');

// 4. Verify sub-tabs navigation
assert.ok(content.includes('practice-test'), 'Must support practice-test sub-tab');
assert.ok(content.includes('flashcards'), 'Must support flashcards sub-tab');
assert.ok(content.includes('diagnostics'), 'Must support diagnostics sub-tab');

// 5. Verify child study views integration
assert.ok(content.includes('CumulativePracticeTestView'), 'Must integrate CumulativePracticeTestView');
assert.ok(content.includes('StructureFlashcardDeck'), 'Must integrate StructureFlashcardDeck');
assert.ok(content.includes('StruggleDiagnosticOverview'), 'Must integrate StruggleDiagnosticOverview');

// 6. Verify Top 200 catalog deck integration
assert.ok(content.includes('getTop200Flashcards'), 'Must integrate getTop200Flashcards');

// 7. Verify Final Exam Blind Structure Drill & Cheat-Sheet integration (Task 5)
assert.ok(content.includes('blind-drill'), 'Must support blind-drill sub-tab');
assert.ok(content.includes('FinalExamBlindDrill'), 'Must integrate FinalExamBlindDrill');
assert.ok(content.includes('FinalExamCheatSheetModal'), 'Must integrate FinalExamCheatSheetModal');

const blindDrillPath = 'src/components/FinalExamBlindDrill.tsx';
assert.ok(fs.existsSync(blindDrillPath), 'src/components/FinalExamBlindDrill.tsx must exist');
const blindDrillContent = fs.readFileSync(blindDrillPath, 'utf-8');
assert.ok(blindDrillContent.includes('export const FinalExamBlindDrill'), 'Must export FinalExamBlindDrill');
assert.ok(blindDrillContent.includes('mcp_final_drill_mode'), 'Must persist drill mode in mcp_final_drill_mode');
assert.ok(blindDrillContent.includes('mcp_final_drill_missed_v1'), 'Must persist missed cards in mcp_final_drill_missed_v1');

const appContent = fs.readFileSync('src/App.tsx', 'utf-8');
assert.ok(appContent.includes('FinalExamCheatSheetModal'), 'App.tsx must mount FinalExamCheatSheetModal');
assert.ok(appContent.includes('Cheat-Sheet / Print'), 'App.tsx must expose Cheat-Sheet / Print button');
assert.ok(appContent.includes('final_exam_mcp2'), 'App.tsx must gate Cheat-Sheet launcher on final_exam_mcp2');

console.log('✓ PracticeLabView component contracts verified.\n');
