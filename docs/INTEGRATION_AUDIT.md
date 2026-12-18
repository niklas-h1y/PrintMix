# PrintMix — Editor Integration Audit

**Status:** Repository discovery completed; integration design proposed  
**Audited:** 18 December 2026  
**Scope:** PrintMix fork of CasualOffice Slides, plus the current CasualOffice Docs and Sheets editor foundations

## Executive summary

PrintMix does not need to invent three editor engines. The current repository already contains the Slides application, while the CasualOffice project family publishes separate Docs and Sheets editors with embeddable SDK surfaces.

The recommended direction is to keep the three editor engines purpose-built and put a PrintMix-owned application shell, file registry, teacher workflow layer, Mix engine, and desktop host around them.

Do not merge the editor implementations into one giant React component or force the Writer/Sheets document models into slide primitives.

## Repositories inspected

| Workspace | Source | Current implementation |
| --- | --- | --- |
| Slides | [CasualOffice/slides](https://github.com/CasualOffice/slides) (forked by PrintMix) | React 18, TypeScript, Vite, Univer Slides 0.24 fork, custom PPTX import/export |
| Writer | [CasualOffice/docs](https://github.com/CasualOffice/docs) | React 18-compatible SDK, ProseMirror document model, paginated layout painter, DOCX round-trip |
| Sheets | [CasualOffice/sheets](https://github.com/CasualOffice/sheets) | React 18, TypeScript, Vite, Univer 0.25 fork, XLSX import/export, embeddable SDK |

The Docs repository's editor subtree is based on the MIT-licensed eigenpal/docx-editor. The CasualOffice Docs repository and SDK identify Apache-2.0 licensing while preserving the original editor's MIT terms and attribution. Sheets and Slides identify Apache-2.0. Preserve all upstream LICENSE, NOTICE, and attribution files when code is incorporated or redistributed. Re-check the exact license files and notices at the commit actually vendored before release.

## What is reusable

### Slides — existing PrintMix foundation

The current apps/web/src/App.tsx is the Slides application controller. UniverSlide.tsx creates and configures a Univer instance, registers render/UI/docs/drawing/slides plugins, and creates a slide unit from an ISlideData snapshot.

Existing useful systems include:
- PPTX import/export in apps/web/src/pptx/, with heavy work moved to a Web Worker.
- IndexedDB recent-file storage and autosave/recovery.
- Slide editing, themes, notes, presentation mode, page setup, and selection/command helpers.
- Playwright and Vitest test infrastructure in the parent project.

The current welcome screen is Slides-specific. It must become a PrintMix application chooser or be replaced by a parent PrintMix home screen.

### Writer — embeddable Docs SDK

The Docs package exports DocxEditor, CasualEditor, and related APIs from @casualoffice/docs. Its SDK usage documentation describes:
- documentBuffer / parsed document input.
- onReady, onChange, onSave, onError, and dirty-state events.
- An imperative handle with getContent, setContent, import, export, undo, redo, focus, and command execution.
- Feature flags to hide selected chrome and controls.
- A React peer dependency accepting React 18 or 19.
- A required stylesheet import.
- A paginated ProseMirror editor with DOCX import/export and PDF/print workflow.

This is a strong Writer engine candidate. Teacher-specific question blocks, answer metadata, mix controls, and PrintMix file persistence should be host-owned extensions/adapters rather than edits to the upstream editor core unless a genuine engine gap requires a patch.

### Sheets — embeddable Sheets SDK

The Sheets repository exports CasualSheets from its SDK. Its current SDK contract includes:
- initialData, onReady, onChange, onSave, onExit, onError, and dirty-state callbacks.
- An imperative API for workbook snapshots, XLSX import/export, selection, and command dispatch.
- documentMode, feature flags, appearance/theme settings, and optional Office chrome.
- A chrome='none' mode for a host-provided shell.
- Univer 0.25 peer dependencies and React 18-compatible peer dependencies.

This is a strong Sheets engine candidate. Gradebook templates, teacher-focused row operations, print setup, and safe row randomization should live in PrintMix adapters and workflows.

## Integration risks

### 1. Univer version mismatch — blocking architectural concern

- PrintMix Slides currently pins the local univer-revamp workspace to the Slides 0.24 line.
- Casual Sheets currently expects the Univer 0.25 line and its own fork state.
- The two versions must not accidentally resolve as duplicate runtime packages inside one Univer application instance. Univer service tokens, plugin registrations, and DI containers are version-sensitive.

**Decision:** keep each editor's Univer runtime isolated during the first integration. Do not combine Slides and Sheets plugin graphs in one shared Univer instance. An iframe/independent renderer boundary is the safest initial integration seam. A future unified 0.25 upgrade can be evaluated separately with full regression testing.

### 2. React and CSS compatibility

All three editors are React-based and the Docs/Sheets SDKs support React 18. However, each editor has substantial CSS, global styles, keyboard handling, and popup layers. Start with independent workspace bundles and explicit host/editor contracts. Avoid importing all editor CSS into the PrintMix home bundle.

### 3. Editor chrome and common shell

Docs and Sheets expose SDK APIs to configure or suppress portions of their chrome; Sheets explicitly supports chrome='none'. The existing Slides app is currently a complete app shell rather than a small embeddable SDK.

**Decision:** PrintMix owns the home screen, workspace navigation, file registry, settings, and teacher workflows. Initially preserve each editor's functional native editing chrome where removing it would duplicate substantial editor work. Align branding and shell incrementally; do not strip editor chrome until equivalent controls exist in PrintMix.

### 4. File formats and canonical content

Keep native workspace formats as the source of truth:
- Writer: DOCX bytes / Docs document model.
- Sheets: XLSX bytes / Univer workbook snapshot.
- Slides: PPTX bytes / Univer slide snapshot.

Use a PrintMix file record to track identity, workspace kind, filename, format, timestamps, and storage location. Do not invent a single shared content schema for three unrelated document models. Use adapters for import/export and Mix operations.

### 5. Electron and native capabilities

The editor apps are browser-rendered React applications. This makes them candidates for Electron renderer hosting, but native file dialogs, filesystem access, printing, and window lifecycle should be provided by a narrow typed preload/main-process bridge. Do not expose unrestricted Node APIs to editor code. The upstream family has Tauri-specific bridges in some paths; those are not automatically an Electron integration and must be disabled or adapted.

### 6. Build tooling and dependency management

- Slides uses pnpm 10, Vite 5, React 18, and a workspace containing the Univer fork and design system submodules.
- Docs uses Bun workspaces and builds its SDK with tsup; the editor package has a React 18/19 peer contract and a large dependency surface.
- Sheets uses pnpm 10, Vite 5, a workspace SDK, and a Univer 0.25 fork.

Avoid copying all three root manifests into one workspace unchanged. First prove an isolated editor build and package boundary, then consolidate build orchestration only where versions and peer dependencies are compatible.

## Proposed PrintMix architecture

### Parent application

PrintMix owns:
- Application picker (Writer / Sheets / Slides).
- Recent files and typed file registry.
- Shared preferences, themes, templates index, and navigation.
- PrintMix Mix configuration, seeded randomization, preview and batch management.
- Unified native open/save/print/PDF workflows.
- Electron main process and safe preload API.

### Workspace runtimes

Each editor is loaded as a separately built workspace runtime with a documented message/API contract.

Initial boundary:
- Writer runtime: Casual Docs SDK.
- Sheets runtime: Casual Sheets SDK.
- Slides runtime: existing PrintMix Slides application.

Prefer iframe isolation for the first prototype because it prevents accidental React/CSS/Univer package collisions and permits independent engine versions. Use a typed, versioned postMessage contract for host commands and editor events. The exact delivery mechanism (same-origin iframe, packaged local route, or separate Electron renderer) must be validated in a small technical spike before committing to broad file-system changes.

The host contract should cover ready/error, open/load, getSnapshot/setSnapshot, dirtyChange/change, save/export, print/exportPdf, optional selectionChange, and dispose. Do not pass executable code through messages. Validate message origin, source window, protocol version, workspace identity, and payload shape.

### Shared Mix service

The Mix service is independent of editor UI and uses typed workspace adapters:
- Writer adapter: reorder eligible question/task blocks and answer options while preserving prompt/answer relationships.
- Sheets adapter: shuffle selected complete records/rows with explicit header/formula protections.
- Slides adapter: reorder eligible slide groups and answer choices while preserving fixed slides.

Use a seeded PRNG and Fisher–Yates shuffle. Save source identity, seed, mix number, rules, and generated output identity. The editor must never silently mutate the original source during batch generation.

## Implementation sequence

1. **Baseline and repository health:** run the existing Slides install/typecheck/unit/e2e/build commands from a real checkout and record results.
2. **Runtime isolation spike:** mount a minimal Docs SDK and Sheets SDK in separate isolated workspace frames inside a PrintMix shell. Prove load/change/save/export and keyboard/focus behavior.
3. **PrintMix application picker:** replace the Slides-only launch experience with Writer, Sheets, Slides choices and typed recent-file placeholders, while preserving a direct route to the current Slides editor.
4. **Workspace adapters:** define typed host contracts and file adapters; integrate one editor at a time.
5. **Teacher workflows:** add question/task metadata and Mix capabilities in Writer first, then Sheets and Slides.
6. **Electron:** add a safe main/preload bridge after renderer workflows and file contracts are stable.
7. **Regression and packaging:** test native formats, PDF/print, large files, keyboard navigation, app switching, autosave recovery, and packaged builds.

## Validation checklist before broad integration

- [ ] Clone and build the exact PrintMix commit.
- [ ] Record all submodule SHAs and confirm they are available in CI.
- [ ] Run Slides typecheck, unit tests, e2e tests, and production build.
- [ ] Build Docs SDK and run its typecheck/unit/smoke tests.
- [ ] Build Sheets SDK and run its typecheck/unit/e2e checks.
- [ ] Confirm package licenses and attribution for the exact commits selected.
- [ ] Prototype iframe isolation with React 18 and Univer 0.24/0.25 loaded separately.
- [ ] Test Ctrl/Cmd+S, undo/redo, file import/export, clipboard, focus, and print in each workspace.
- [ ] Test Electron packaged file URL / custom protocol loading before choosing the final iframe URL strategy.

## Current limitations of this audit

This audit is based on repository source and documentation fetched from GitHub. It is not a local build. No dependency installation, typecheck, test suite, Electron packaging, or runtime integration has been executed in this environment. The exact Docs and Sheets commits should be pinned before code is copied or vendored.
