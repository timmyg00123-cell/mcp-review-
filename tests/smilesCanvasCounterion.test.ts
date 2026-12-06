import assert from 'node:assert';
import { resolveRenderableSmiles } from '../src/components/SmilesCanvas';

const milrinoneLactate = 'CC1=C(C=C(C(=O)N1)C#N)C2=CC=NC=C2.CC(C(=O)O)O';
const stripped = resolveRenderableSmiles(milrinoneLactate, false);
const preserved = resolveRenderableSmiles(milrinoneLactate, true);

assert.strictEqual(stripped.includes('.'), false, 'Default mode should strip disconnected counterion');
assert.strictEqual(preserved, milrinoneLactate, 'preserveCounterion=true should keep full salt SMILES');
console.log('✓ SmilesCanvas preserveCounterion helper verified.');
