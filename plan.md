# PrintMix — Implementation Plan

## 1. Goal

Turn this repository into **PrintMix**, a desktop-first teacher tool for creating printable tests and worksheets, generating multiple randomized versions (mixes), and printing them reliably.

The current repository is a fork of `CasualOffice/slides`. It is a React + TypeScript + Vite workspace built around a slide/presentation editor (Univer Slides), not a Word-style document editor. This plan therefore treats the existing editor as reusable infrastructure to evaluate, not as a ready-made document editor.

## 2. Guiding decisions

- **Inspect before replacing:** map the current app, workspace packages, Univer integration, persistence, export/print paths, and tests before deciding what can be reused.
- **Preserve the fork's history and useful components:** avoid a wholesale rewrite unless the audit demonstrates it is necessary.
- **Build a worksheet-first experience:** prioritize page-based tests and worksheets over presentation slides. Reuse existing editing capabilities only where they fit.
- **Generate all versions from one source document:** each printed copy is a reproducible version with a visible mix number and a matching answer key.
- **Keep randomization deterministic once generated:** use a stored seed/configuration so a teacher can preview, reprint, and troubleshoot the exact same mix.
- **Do not silently mutate the original:** mixing creates generated copies; the teacher's source worksheet remains unchanged.

## 3. Product scope

### Core authoring
- Create and edit tests and worksheets with titles, instructions, sections, questions, text, images, tables, and page breaks.
- Support common question/task types:
  - Free-text and short-answer questions
  - Multiple choice and multiple select
  - True/false
  - Fill-in-the-blank
  - Matching/pairing tasks
  - Ordered lists / sequencing
  - Calculation and other teacher-authored tasks
- Assign points per question or sub-question; show totals.
- Add teacher/student fields such as name, class, date, and optional course information.
- Save, reopen, duplicate, rename, and organize documents.

### Mixing and randomization
- Add a **Mix** concept and a visible mix number to every generated paper.
- Let teachers choose how many papers/versions to generate and which elements may be randomized.
- Randomize question order, answer-option order, eligible task lists, matching-task sides, and other explicitly supported groups independently.
- Respect constraints: keep linked prompts and sub-questions together; preserve fixed-order tasks; avoid shuffling content where order is meaningful.
- Use a proper Fisher–Yates shuffle driven by a per-mix seeded random generator rather than scattering calls to `Math.random()` throughout the UI.
- Generate distinct versions where possible; detect collisions and retry within a safe limit. Explain when the requested number of unique mixes cannot be guaranteed.
- Store each version's seed, mix number, and transformation metadata so it can be previewed and regenerated exactly.

### Answer keys and grading
- Allow teachers to mark correct answers where the question type supports it.
- Generate an answer key for each mix, with question references matching that mix's ordering.
- Support separate student papers and teacher answer-key output.
- Keep point totals and grading information consistent across all mixes.

### Printing and export
- Add a print workflow that asks how many papers/versions to generate.
- Show a preview/summary of generated mix numbers before printing.
- Offer print options for student sheets, answer keys, or both.
- Provide browser/system print output with print-specific page styling and page-break control.
- Evaluate PDF export as a reliable fallback and for saving/archiving generated batches.
- Ensure each paper is a separate, correctly labeled version; avoid printing the same randomized state repeatedly by accident.

### Desktop app
- Package the application with Electron after the web app architecture and print flow are understood.
- Add native window lifecycle, application menu, file/open-save integration where appropriate, and printer/PDF workflow.
- Configure development and production scripts, app icons, packaging, and builds for the agreed target operating systems.
- Keep the renderer isolated: use a narrow, typed preload API and Electron context isolation; do not expose unrestricted Node APIs to the renderer.

## 4. Repository audit (first engineering phase)

Before implementation:
1. Map the monorepo, app entry points, shared packages, and current build/test commands.
2. Trace the existing editor model and determine whether its document structures can represent page-based worksheets.
3. Inspect current persistence/import/export features and identify what can be reused.
4. Inspect existing print/PDF capabilities and test coverage.
5. Check the submodules (`collab`, `design-book`, and `univer-revamp`) and their role in the runtime.
6. Record dependencies, licensing implications, and Electron compatibility.
7. Produce a short reuse-vs-replace recommendation before major architectural changes.

**Decision gate:** if the slide model cannot support stable page layout, print pagination, and worksheet semantics without fighting the framework, introduce a dedicated document/worksheet model and editor rather than forcing Word-like behavior into slide primitives.

## 5. Proposed implementation phases

### Phase 0 — Baseline and architecture
- Install dependencies and run existing typecheck, unit tests, e2e tests, and build.
- Document the app structure and current editor/data model.
- Identify reusable UI, storage, export, and collaboration pieces.
- Decide whether to adapt the current editor or introduce a worksheet editor.
- Record baseline results and known failures.

**Exit criteria:** documented architecture decision and a working baseline (or a clear list of pre-existing failures).

### Phase 1 — Worksheet document model
- Define a versioned document schema for pages, sections, blocks, question types, points, answer data, and layout.
- Add validation and safe serialization/migrations.
- Implement local create/open/save and autosave if compatible with the current architecture.
- Add basic page layout and print CSS/export foundations.

**Exit criteria:** a worksheet can be created, saved, reopened, and rendered consistently.

### Phase 2 — Teacher authoring experience
- Build the worksheet editor and question/task insertion flows.
- Implement editing for text, instructions, images, tables, page breaks, and supported task types.
- Add points, student fields, and document settings.
- Add undo/redo and keyboard/accessibility behavior appropriate to the chosen editor foundation.

**Exit criteria:** a teacher can create and edit a complete basic test without editing raw data.

### Phase 3 — Mix engine
- Implement seeded random generation and Fisher–Yates shuffle as isolated, unit-tested logic.
- Add per-question/task randomization settings and group constraints.
- Generate numbered versions, detect duplicate arrangements, and retain seeds/metadata.
- Ensure answer references and scoring remain correct after every transformation.

**Exit criteria:** the same seed reproduces the same mix; different mixes vary where allowed; protected ordering and answer mappings remain correct.

### Phase 4 — Preview, answer keys, and print batches
- Add batch setup (number of papers and mix generation settings).
- Preview each generated mix and its number.
- Generate matching answer keys.
- Add student-only, key-only, and combined output choices.
- Implement print layout, page numbering, page breaks, and PDF output.
- Test multi-paper batches for missing, repeated, clipped, or mismatched pages.

**Exit criteria:** a teacher can generate a batch, inspect it, and print/export every mix with a correct corresponding key.

### Phase 5 — Electron desktop packaging
- Add Electron main and preload processes.
- Configure secure IPC, context isolation, and navigation/window policies.
- Integrate native printing and PDF/file save dialogs.
- Add development scripts and production packaging for target platforms.

**Exit criteria:** the packaged desktop app launches, saves/opens documents, and prints or exports a multi-mix batch.

### Phase 6 — Polish and release readiness
- Add templates and reusable question banks if the core workflow is stable.
- Improve accessibility, localization, error handling, and onboarding.
- Add automated regression tests for document migrations, randomization, answer keys, pagination, and Electron workflows.
- Document installation, development, backups, and release process.

**Exit criteria:** repeatable builds and tests, documented workflows, and no known critical data-loss or print-integrity issues.

## 6. Testing strategy

- **Unit tests:** seeded PRNG, Fisher–Yates shuffle, constraints, uniqueness/collision handling, answer mapping, scoring, schema validation, and migrations.
- **Component/integration tests:** editing tasks, saving/reopening, batch generation, mix preview, and answer-key generation.
- **Print regression tests:** page count, headers/footers, page breaks, mix labels, and answer-key alignment across representative documents.
- **End-to-end tests:** create a worksheet, generate multiple mixes, preview, export/print, and reopen the source document.
- **Electron tests:** secure preload boundary, file operations, native print/PDF flow, and packaged startup.

## 7. Non-goals for the first usable release

- Real-time multi-user collaboration unless the audit shows it is essential and can be retained safely.
- A full general-purpose Microsoft Word clone.
- Automatic AI generation or grading of questions.
- Complex school administration, gradebook, or student account management.

## 8. Key risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Slide-oriented editor does not fit paginated worksheets | Make the reuse-vs-replace decision during Phase 0; do not force page semantics into slides. |
| Randomization breaks question/answer alignment | Model relationships explicitly and test answer mapping after every transformation. |
| Two mixes accidentally look identical | Compare normalized arrangements, retry safely, and report limits honestly. |
| Printed output differs across platforms | Use controlled print styles, PDF regression tests, and Electron print testing. |
| Electron increases maintenance/security burden | Add it after the web workflow works; use context isolation and a minimal preload API. |
| Existing fork/submodules complicate builds | Establish a clean baseline and document submodule setup before changing dependencies. |

## 9. Acceptance criteria for the first complete release

- A teacher can create, edit, save, and reopen a worksheet/test.
- The teacher can request a chosen number of papers.
- Every generated paper has a visible mix number.
- Enabled randomization is applied independently and respects protected groups/order.
- A generated mix can be reproduced from its stored seed.
- Student papers and answer keys correspond exactly for every mix.
- The teacher can preview the batch and print or export it.
- The Electron desktop build can launch and complete the same workflow.
- Automated tests cover the randomization and answer-alignment logic.

## 10. Change-control rule

This file is the planning checkpoint. **No application code, dependencies, configuration, submodules, or existing files should be changed until the plan is reviewed and approved.** After approval, implement in small phases, run the relevant checks after each phase, and update this plan when scope or architecture decisions change.
