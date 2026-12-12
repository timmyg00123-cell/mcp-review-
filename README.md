# Medicinal Chemistry & Pharmacology Review Platform

A study app for medicinal chemistry and pharmacology courses. It presents
review decks and structure flashcards, a practice lab, and Guided Learn:
step-by-step class lessons that teach each drug class by asking you to click
the part of the prototype structure that does each job, then checking a
transfer drug. Chemical structures are drawn in the browser with RDKit
(WASM); guided progress is saved in `localStorage`.

## Quick start

```bash
npm install
npm run dev
```

`npm run dev` starts `server.ts` (Express + Vite dev middleware) on
[http://localhost:3000](http://localhost:3000).

## Commands

| Command               | What it does                                                                 |
| --------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`         | Start the dev server on port 3000                                            |
| `npm test`            | Run the guided-learning and deck test suites (`test:guided` + `test:decks`) |
| `npm run test:all`    | Census: run every `tests/*.test.ts` file and tabulate pass/fail              |
| `npm run build`       | Production build with Vite                                                   |
| `npm run report:guided` | Print authored vs auto-generated guided coverage per module                |
| `npx tsc --noEmit`    | Type-check the whole repo (must report 0 errors)                             |

Tests are plain `tsx` scripts using `node:assert` — there is no test
framework.

## Guided Learn content

Authored class lessons live in `src/data/classLessons/`, one file per drug
class (the Heart Failure classes are in `src/data/classLessons/heartFailure/`).
Each exports a `ClassLesson` (type: `src/types/classLesson.ts`) with a goal,
a prototype drug, and ordered pharmacophore pieces (PD → PK →
TOXICITY/PRODRUG → CORE), plus relatives and, where written, a transfer
check.

To add a class lesson:

1. Add a file exporting a `ClassLesson` under `src/data/classLessons/`
   (following the existing Heart Failure lessons), with `classId`, goal,
   prototype SMILES, and pieces whose SMARTS match the prototype structure.
2. Import it and register it in `CLASS_LESSONS_BY_ID` in
   `src/data/classLessons/index.ts`.
3. Run `npm run test:guided` (lesson validation runs there) and
   `npm run report:guided` to confirm coverage picked it up.

Classes with no authored lesson are not empty: a basic lesson is generated
from the module's structure data at runtime (`src/utils/classLessonGenerator.ts`).
