# PrintMix — Editor Integration Audit

**Status:** Updated product direction and first implementation boundaries  
**Audited:** 18 December 2026

## Product decision

PrintMix is **one application**, built on the existing PowerPoint-style editor. The goal is to specialize that editor for teacher-created tests, quizzes, worksheets and classroom presentations.

Do not build separate Writer, Sheets or Slides applications. Spreadsheet-like tables and values belong directly inside the slide editor.

## Existing foundation

The current app is a React 18 + TypeScript + Vite application using Univer Slides 0.24. It already provides slide editing, text and shapes, PPTX import/export, recent files, IndexedDB autosave/recovery, themes, notes, presentation mode and print-related workflows.

## Product capabilities to add

### Teacher quick tools
- Multiple-choice checkbox blocks.
- Student labels (name, class, date).
- Answer lines and response areas.
- Numbered/bulleted lists.
- Points fields.
- MixValues for randomized practice values.

The first version should insert native editable slide text/shape elements, not raster images.

### Tables directly on slides
Tables are a first-class PrintMix feature inside the presentation UI. Before implementing, verify native table support and PPTX export in the pinned Univer Slides 0.24 fork. If unsupported, use a PrintMix-owned structured table model with editable cell primitives and explicit serialization.

### PrintMix Values
Values are a feature system within the same editor:
1. Manual values first.
2. MixValues with configurable/randomized exercise data.
3. Special Values/formulas and automatic recalculation later.

Use a safe typed expression parser/evaluator; never execute arbitrary code from user-entered formulas.

## Integration constraints

- Keep the existing Univer 0.24 runtime as the only editor runtime for the first release.
- Do not integrate the separate CasualOffice Sheets app or a second Univer runtime into the same editor.
- Preserve PPTX import/export, autosave/recovery and PWA delivery while adding features.
- Distinguish app-shell caching from full offline editor support; do not promise full offline behavior without verification.

## Validation still required

- Verify table data representation and PPTX round-trip on the exact pinned Slides fork.
- Test each inserted teacher element for editability, movement, undo/redo, save/reopen and PPTX export.
- Confirm MixValues seed/reproducibility before presenting generated versions as repeatable.
- Run CI build, unit and browser tests; no local runtime build is claimed by this audit.
