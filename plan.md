# PrintMix — Product and Implementation Plan

## 1. Vision

Build **PrintMix**, a single presentation-based editor specialized for creating classroom tests, worksheets, quizzes and teaching materials. The existing PowerPoint-style slide editor is the foundation. Spreadsheet-like capabilities should be integrated directly into the slide experience where they make authoring faster; PrintMix is not a separate Writer/Sheets/Slides application chooser.

The product combines:
- A familiar slide canvas and presentation workflow.
- Editable tables and structured values directly on slides.
- One-click teacher tools for checkboxes, student labels, answer spaces, lists and points.
- A PrintMix Values system for formulas, reusable/manual values and randomized exercise data.
- Print-friendly output and reusable test templates.

The goal is not to clone all of Microsoft Office. Prioritize a reliable teacher workflow that is usable in the browser/PWA.

## 2. Product principles

- **One application:** users open PrintMix and work in one editor. Do not send them to separate Writer, Sheets or Slides workspaces.
- **Presentation-first:** retain the current Univer Slides editor, PPTX import/export and slide workflow.
- **Teacher-first authoring:** common test components should be insertable in one action rather than assembled from dozens of shapes.
- **Structured when useful:** tables and question components should retain editable structure rather than being flattened into images.
- **Values in stages:** begin with manual values and visible random-value insertion; add a proper formula/value engine after the editing primitives are stable.
- **Print is a core workflow:** optimize page/slide layouts, answer spaces, points and PDF/print output for classroom use.
- **Local-first PWA:** browser installation and offline behavior are primary; do not make APK/Electron a release dependency.
- **Preserve source documents:** generating randomized variants creates separate outputs and never silently mutates the teacher's original.

## 3. Core editor experience

Keep the existing slide editor and its core tools:
- Slides, text, images, shapes, themes, backgrounds, speaker notes and presentation mode.
- PPTX import/export and existing local autosave/recovery.
- A single consistent PrintMix home screen for new, open and recent presentations.

Add a dedicated **Test Tools** toolbar group:
- Checkboxes / multiple-choice option blocks.
- Student labels (name, class, date).
- Answer lines and response areas.
- Numbered/bulleted lists.
- Points fields.
- MixValues: insert randomized practice values/questions with a repeatable configuration planned for the next iteration.

These inserted items should be native editable slide elements and remain compatible with existing selection, movement and export behavior wherever the current engine permits.

## 4. Tables and spreadsheet-like editing

Tables belong directly inside the slide editor, not in a separate spreadsheet application.

Implementation sequence:
1. Validate Univer Slides 0.24's native table support and PPTX round-trip behavior.
2. If native table elements are not available, implement a PrintMix table component using editable cell/shape primitives with row/column operations and explicit serialization.
3. Add manual cell values and basic formatting.
4. Add formulas and recalculation only after the table model is stable.

Do not claim full Excel compatibility. Focus on the subset teachers need for question grids, marks tables, answer matrices and data-driven slides.

## 5. PrintMix Values roadmap

Values is a PrintMix-specific system, not a second application.

- **Manual values:** user-entered values stored in table cells or named fields.
- **MixValues:** randomized values inserted into exercise templates; support configurable ranges and reproducible seeds.
- **Special Values (later):** formulas/functions such as SUM, AVERAGE, comparisons, point totals and grading conversions.
- **Bindings (later):** connect a value to multiple slide elements so one edit updates all occurrences.

Keep the value engine separate from rendering. Use a typed expression model and deterministic evaluation; never execute arbitrary code from user-entered formulas.

## 6. Implementation milestones

1. **One-app experience:** replace the workspace chooser with a single PrintMix entry point.
2. **Teacher quick tools:** insert editable checkboxes, labels, answer lines, lists, points and an initial MixValues exercise block.
3. **Tables on slides:** prove native table behavior, then implement the smallest reliable editable table workflow.
4. **Manual values:** editable cell/value data and stable serialization.
5. **Special Values:** safe formula parser/evaluator, dependencies and recalculation.
6. **Print and variants:** print preview, PDF output and reproducible test variants.

## 7. PWA-first delivery

- Treat the installed browser PWA as the primary product.
- Preserve browser-compatible file open/export and local autosave.
- Clearly distinguish app-shell offline caching from full offline editor capability.
- Keep Electron and APK packaging out of the critical path.

## 8. Current technical foundation and constraints

The repository is a React 18 + TypeScript + Vite application using Univer Slides 0.24. Existing systems include slide editing, PPTX import/export, recent files, IndexedDB autosave/recovery, presentation mode, themes and print pathways.

The existing editor is a presentation engine, not a spreadsheet grid. Tables and formula behavior must be validated or implemented as a PrintMix-owned structured layer. Avoid bringing in a second Univer runtime or an independent Sheets workspace into this product.
