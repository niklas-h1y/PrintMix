# PrintMix — Product and Implementation Plan

## 1. Vision

Build **PrintMix**, a desktop-first teacher productivity suite inspired by the familiar application choices in Microsoft Office. When a teacher opens PrintMix, they first choose which kind of document they want to work on:

1. **PrintMix Writer** — a Word-style document editor for tests, worksheets, handouts, and answer keys.
2. **PrintMix Sheets** — an Excel-style spreadsheet editor for grade sheets, class lists, tables, calculations, and data.
3. **PrintMix Slides** — a PowerPoint-style presentation editor for lessons, classroom presentations, and slide-based quizzes.

The goal is one coherent teacher tool with three focused workspaces, not three unrelated apps. Each workspace should feel appropriate to its document type while sharing files, templates, settings, and a consistent PrintMix experience.

The repository is a fork of `CasualOffice/slides`, a React + TypeScript + Vite workspace built around a slide/presentation editor (Univer Slides). It is not currently a Word or Excel suite. The existing slide editor may be a useful starting point for Slides, but Writer and Sheets need to be evaluated as separate editing experiences.

## 2. Product principles

- **Choose the application first:** the home screen asks the teacher whether to create a document, spreadsheet, or presentation before opening an editor.
- **Three real workspaces:** Writer, Sheets, and Slides should each provide the core editing behavior users expect from that document type. Do not present one slide editor with three superficial themes.
- **Shared foundation:** use a common app shell, file/recent-document handling, templates, settings, export/print services, and design language wherever practical.
- **Inspect before replacing:** audit the existing editor, Univer packages, persistence, export/print paths, and tests before choosing what to reuse.
- **Teacher-first workflows:** make it quick to prepare classroom materials, create variants, print, and share/export.
- **Preserve source documents:** generating mixes creates separate outputs and never silently changes the teacher's original.
- **Reproducible randomization:** save each generated version's seed and settings so it can be previewed and printed again exactly.
- **Build incrementally:** deliver a working workspace and shared foundation in stages rather than attempting a complete Office clone in one rewrite.

## 3. Application selection and navigation

### Home screen

On launch, show a clear application picker with three large choices:

- **Writer — Documents:** create a test, worksheet, handout, or other page-based document.
- **Sheets — Spreadsheets:** create a spreadsheet, gradebook, class list, or table.
- **Slides — Presentations:** create a lesson, presentation, or slide-based quiz.

Also provide:
- Recent files, with each file clearly labeled by type.
- New document buttons and starter templates for each workspace.
- Open/import existing file actions where supported.
- A consistent route back to the PrintMix home screen from every editor.

### Shared application shell

- Shared top-level navigation, menus, preferences, help, and document status.
- Shared file/recent-document model and local storage strategy.
- Shared template gallery and reusable teacher assets where appropriate.
- Shared export/print entry point, with workspace-specific options.
- Consistent keyboard shortcuts where they do not conflict with expected editor conventions.
- Clear file-type indicators and safe handling when opening a file in the wrong workspace.

## 4. Workspace requirements

### A. PrintMix Writer — Word-style documents

Writer is the primary workspace for tests and worksheets.

**Editing**
- Page-based documents with page size, margins, orientation, headers, footers, and page breaks.
- Rich text: headings, paragraphs, lists, emphasis, alignment, and basic typography.
- Tables, images, text blocks, and page layout controls.
- Test/worksheet blocks and supported task types:
  - Free-text and short-answer questions
  - Multiple choice and multiple select
  - True/false
  - Fill-in-the-blank
  - Matching/pairing tasks
  - Ordered lists / sequencing
  - Calculation and teacher-authored tasks
- Points per question/sub-question and automatic totals.
- Student fields such as name, class, date, and optional course information.
- Save, reopen, duplicate, rename, and organize documents.

**Mixing**
- Randomize question order, answer-option order, eligible lists, and matching-task sides independently.
- Keep linked prompts, sub-questions, answer spaces, and other related content together.
- Allow fixed-order questions and sections.
- Generate a chosen number of numbered versions from one source document.
- Show a preview of every generated version before printing.
- Generate a matching answer key for each mix.

### B. PrintMix Sheets — Excel-style spreadsheets

Sheets is a grid-based workspace for teacher data and calculations.

**Editing**
- Rows, columns, cells, multiple sheets/tabs, cell selection, and range operations.
- Cell formatting: number/date formats, font, fill, borders, alignment, and column/row sizing.
- Basic formulas and common functions (for example SUM, AVERAGE, MIN, MAX, COUNT, and IF).
- Sorting, filtering, find/replace, copy/paste, and fill operations.
- Tables for class lists, marks, attendance, and other classroom data.
- Basic charts if supported by the selected spreadsheet engine.
- Import/export common spreadsheet formats where licensing and technical feasibility permit.

**Mixing and teacher use**
- Randomize selected rows or ranges while keeping entire records together.
- Shuffle question banks or student/group lists without breaking row relationships.
- Optionally generate randomized practice sheets from a question/data table.
- Protect header rows, formula columns, and explicitly fixed ranges from randomization.
- Never randomize formula/reference data silently; show a preview and explain what will move.
- Provide print-area, page orientation, scaling, repeated header rows, and multi-page print preview.

### C. PrintMix Slides — PowerPoint-style presentations

Slides is the presentation workspace and the part most closely aligned with the repository's current foundation.

**Editing**
- Create, reorder, duplicate, and delete slides.
- Text, images, shapes, tables, and common slide layouts.
- Themes, backgrounds, alignment, positioning, and presentation-wide styling.
- Speaker notes if supported by the editor foundation.
- Slideshow/presentation mode.
- Import/export presentation formats where technically and legally feasible.

**Mixing and teacher use**
- Randomize selected question slides or groups of slides for quiz variants.
- Shuffle answer choices within supported quiz slides.
- Keep title, instruction, recap, and other fixed slides in place.
- Optionally generate multiple quiz/presentation variants with visible mix labels.
- Print handouts and slide notes using presentation print settings.

## 5. Shared Mix engine

Build randomization as a reusable service, not separate ad-hoc implementations inside each editor.

- Use a seeded pseudo-random number generator and a tested Fisher–Yates shuffle.
- Each generated version has a visible mix number, seed, workspace type, and transformation metadata.
- Allow randomization settings at document, section, range, slide-group, or task level as appropriate.
- Respect explicit constraints and preserve relationships between content.
- Generate distinct arrangements where possible; detect collisions and retry within a safe limit.
- If the requested number of unique variants is not possible, explain the limitation rather than silently duplicating versions.
- The same seed and source content must reproduce the same generated version.
- Keep source documents unchanged and store generated variants separately.
- Provide preview, regenerate, and reprint controls.

### Mix behavior by workspace

| Workspace | Examples of randomizable content | Examples of protected content |
| --- | --- | --- |
| Writer | Questions, answer options, eligible lists, matching columns | Instructions, linked sub-questions, fixed-order sections |
| Sheets | Whole selected rows, question-bank rows, selected ranges | Header rows, formula columns, fixed ranges |
| Slides | Selected question slides, answer options, slide groups | Title/instruction slides, fixed-order groups |

## 6. Printing, export, and files

### Unified print workflow

When the teacher presses **Print**, open a print setup flow that:
1. Asks how many papers/versions to generate (where mixing applies).
2. Shows workspace-appropriate mix settings.
3. Generates the requested versions and assigns mix numbers.
4. Shows a preview/summary so the teacher can inspect the batch.
5. Lets the teacher choose what to print/export.

Output choices may include:
- Student copies / worksheets
- Teacher answer keys (where applicable)
- Spreadsheet print ranges
- Slides, handouts, or notes

Each generated copy must be clearly labeled and correctly separated. Do not accidentally print the same current editor view repeatedly when the teacher requested different mixes.

### Export and file compatibility

- Establish a shared internal file/document registry that records workspace type and schema version.
- Use workspace-specific native formats and interchange formats where feasible.
- Evaluate DOCX for Writer, XLSX for Sheets, and PPTX for Slides; also provide PDF output for stable printing.
- Do not promise full Microsoft Office round-trip fidelity until tested.
- Warn before unsupported features are discarded during import/export.
- Keep autosave/recovery and backups in scope, with clear local-first behavior.

## 7. Desktop application

Package PrintMix with Electron after the shared web application foundation and core workflows are understood.

- Electron main process, renderer, and a narrow typed preload API.
- Context isolation enabled; no unrestricted Node access in renderer code.
- Native open/save dialogs, printer selection, print settings, and PDF save workflow.
- App menus and window lifecycle.
- Development scripts and production packaging for the agreed operating systems.
- Keep the architecture open to a browser build if it remains useful, but prioritize the requested desktop experience.

## 8. Repository audit — first engineering phase

Before implementation:
1. Map the monorepo, app entry points, shared packages, and current build/test commands.
2. Trace the existing Univer Slides model and identify what can be retained for PrintMix Slides.
3. Inspect whether Univer or another compatible package in the repository can provide a spreadsheet workspace; verify licensing, maintenance, and integration effort.
4. Evaluate Writer editor foundations that support paginated documents, rich text, tables, and reliable print layout.
5. Inspect current persistence, import/export, collaboration, and print/PDF paths.
6. Check the submodules (`collab`, `design-book`, and `univer-revamp`) and their runtime/build roles.
7. Record dependency, licensing, Electron compatibility, accessibility, and long-term maintenance implications.
8. Propose a shared architecture and a reuse-vs-replace recommendation before major changes.

**Architecture decision gate:** choose editor engines based on each workspace's actual needs. Reuse the current slide engine for Slides if it is sound. Do not force Writer pagination or spreadsheet grid/formula behavior into slide primitives. Prefer well-supported specialized engines connected through a shared PrintMix shell and file model.

## 8A. Findings from the editor integration audit

See [docs/INTEGRATION_AUDIT.md](./docs/INTEGRATION_AUDIT.md) for the repository-level findings and proposed integration boundaries.

The current audit confirms that:
- The existing PrintMix Slides editor is reusable and already has PPTX import/export, IndexedDB recents, autosave/recovery, and presentation controls.
- CasualOffice Docs has an embeddable React SDK for paginated DOCX editing, document import/export, and host-controlled save events.
- CasualOffice Sheets has an embeddable React SDK for workbook snapshots, XLSX import/export, and host-controlled save events.
- The Docs and Sheets foundations support React 18, compatible with the current Slides app's React major version.
- Slides uses a Univer 0.24 fork while Sheets currently expects Univer 0.25. These runtimes must remain isolated unless a deliberate, regression-tested version migration is completed.
- The initial architecture should use a PrintMix-owned parent shell and separately built workspace runtimes, with a typed/versioned host bridge. An iframe boundary is the leading option, pending a technical spike.
- Native editor chrome should remain available initially; only remove or replace it when PrintMix provides equivalent functionality.
- Preserve upstream license and NOTICE files, including the MIT attribution for the DOCX editor subtree.

**Updated phase order:** prove the baseline and runtime-isolation spike first, then implement the PrintMix application picker and integrate one editor at a time. This replaces any assumption that all editor code can be merged directly into the current Vite workspace.

## 9. Implementation phases

### Phase 0 — Baseline and architecture
- Run existing install, typecheck, unit tests, e2e tests, and build.
- Map the current app, data model, packages, submodules, and export/print behavior.
- Evaluate candidate Writer and Sheets editor foundations and confirm what Slides can reuse.
- Define shared app shell, file model, plugin/engine boundaries, and workspace navigation.
- Record licensing and compatibility findings.

**Exit criteria:** working baseline or documented pre-existing failures; approved technical architecture for all three workspaces.

### Phase 1 — Shared PrintMix shell and application picker
- Add the home screen with Writer, Sheets, and Slides choices.
- Add workspace routing and navigation back to home.
- Add shared recent files, file type metadata, settings, and template entry points.
- Establish shared document lifecycle and storage interfaces.

**Exit criteria:** users can choose each workspace and navigate a stable shared shell, even if some workspace editors are initially marked as in development.

### Phase 2 — Slides workspace foundation
- Adapt the existing presentation editor under PrintMix branding.
- Add shared file lifecycle integration and workspace-specific save/export behavior.
- Add teacher-oriented presentation templates and quiz-slide support where feasible.

**Exit criteria:** Slides works as a PrintMix workspace without breaking the existing editor's core behavior.

### Phase 3 — Writer workspace
- Implement the versioned paginated document schema and editor foundation.
- Add text, page layout, tables, images, and teacher question/task blocks.
- Add points, student fields, save/reopen, and print preview.
- Add answer authoring and answer-key data model.

**Exit criteria:** a teacher can create, edit, save, reopen, and print a basic test/worksheet.

### Phase 4 — Sheets workspace
- Integrate or implement the spreadsheet grid engine.
- Add multiple sheets, cell formatting, common formulas, sorting/filtering, and file lifecycle.
- Add print areas, page setup, and PDF/print preview.
- Add safe row/range randomization hooks for the shared Mix engine.

**Exit criteria:** a teacher can create and edit a basic grade sheet/class list and print it correctly.

### Phase 5 — Shared Mix engine
- Implement seeded random generation and Fisher–Yates shuffle with unit tests.
- Define workspace-specific adapters for Writer, Sheets, and Slides.
- Add constraints, uniqueness detection, metadata, and exact regeneration.
- Verify that relationships, formulas, answer mappings, and fixed content remain correct.

**Exit criteria:** repeatable, constraint-aware mixes work in each workspace that exposes mixing.

### Phase 6 — Batch preview, answer keys, and print/export
- Add unified print setup with paper/version count.
- Generate and preview multiple numbered variants.
- Generate matching Writer answer keys.
- Add workspace-specific print options for spreadsheets and presentations.
- Implement PDF output and print regression tests.

**Exit criteria:** a teacher can generate, inspect, and print/export a multi-mix batch without mix labels, content, formulas, or answer keys becoming misaligned.

### Phase 7 — Electron packaging
- Add secure Electron main/preload integration.
- Integrate native file dialogs and printing/PDF output.
- Add packaging and builds for target operating systems.
- Test startup, file lifecycle, and print workflow in packaged builds.

**Exit criteria:** the desktop app launches and completes core create/edit/save/print flows in all three workspaces.

### Phase 8 — Polish and release readiness
- Add templates, reusable question banks, and teacher-focused onboarding.
- Improve accessibility, localization, recovery, and error handling.
- Add regression tests for all workspace editors, imports/exports, mixes, pagination, and Electron.
- Document development, installation, backups, and releases.

**Exit criteria:** repeatable builds/tests, documented workflows, and no known critical data-loss or print-integrity issues.

## 10. Testing strategy

- **Shared shell:** workspace selection, routing, recent files, file type detection, save/reopen.
- **Writer:** document schema, editing, pagination, question points, answer keys, print layout.
- **Sheets:** cell/range operations, formulas, row integrity, sorting/filtering, print areas.
- **Slides:** slide editing, ordering, themes, quiz slides, presentation export/print.
- **Mix engine:** seeded PRNG, Fisher–Yates shuffle, constraints, collision handling, exact regeneration.
- **Cross-workspace:** batch generation, file compatibility, PDF output, and workspace-specific mix labels.
- **Electron:** preload security, file dialogs, native printing, packaged startup.
- **End-to-end:** choose an app, create a file, edit it, save/reopen, generate variants where supported, preview, and print/export.

## 11. Non-goals for the first complete release

- A feature-for-feature clone of all Microsoft Word, Excel, and PowerPoint capabilities.
- Real-time multi-user collaboration unless the audit shows it is essential and can be retained safely.
- AI question generation or automatic grading.
- Full school administration, gradebook hosting, or student account management.
- Guaranteed perfect round-trip fidelity for every advanced Office file feature.

## 12. Key risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Scope is much larger than a single worksheet editor | Build shared shell and three workspaces in phases; define a useful minimum feature set for each. |
| Current repository only provides a slide-oriented foundation | Reuse it for Slides if appropriate; choose separate Writer and Sheets engines. |
| Different editor engines have inconsistent UX and file models | Use shared navigation, file lifecycle, design system, and export/print services with typed adapters. |
| Office file compatibility is incomplete | Define supported feature subsets and warn about unsupported import/export features. |
| Randomization breaks row, formula, slide, or answer relationships | Use typed workspace adapters and test relationship integrity after transformations. |
| Duplicate mixes are requested | Detect normalized arrangement collisions and explain practical uniqueness limits. |
| Print output varies across platforms | Use controlled print styles, PDF regression tests, and packaged Electron print tests. |
| Electron adds security and maintenance work | Add it after web workflows; use context isolation and minimal typed IPC. |
| Submodules complicate builds | Establish a clean baseline and document setup before changing dependencies. |

## 13. First complete release acceptance criteria

- On launch, the teacher chooses Writer, Sheets, or Slides.
- Each choice opens the correct workspace and supports its core document type.
- The teacher can create, save, reopen, and export files in each workspace.
- Writer supports creating and printing a basic test/worksheet with points and an answer key.
- Sheets supports a basic multi-sheet grid, common formulas, and print setup.
- Slides supports creating and presenting a basic slide deck.
- The print workflow asks for the number of copies/versions when appropriate.
- Mixes have visible numbers, are reproducible from saved seeds, and respect configured constraints.
- Generated answer keys match their corresponding Writer versions.
- The Electron desktop build can complete the core workflows.
- Automated tests cover the shared shell, editor integrations, randomization, and print integrity.

## 14. Change-control rule

This file is the planning checkpoint. **No application code, dependencies, configuration, submodules, or existing files should be changed until the plan is reviewed and approved.** After approval, implement in small phases, run relevant checks after each phase, and update this plan when scope or architecture decisions change.
