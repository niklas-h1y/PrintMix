# PrintMix — Detailed Product & Visual Design Specification

> Status: Design proposal  
> Scope: Shared desktop application shell plus Writer, Sheets, and Slides workspaces  
> Related plan: [plan.md](./plan.md)

This document defines the intended user experience, visual language, interaction patterns, and workspace-specific design decisions for PrintMix. It is a design reference for implementation, not permission to change application code before the implementation plan is approved.

---

## 1. Product design direction

### 1.1 Product idea

PrintMix should feel like a friendly, capable desktop productivity suite made for teachers. It combines three familiar kinds of work:

- **Writer** for page-based documents and classroom materials.
- **Sheets** for structured data, calculations, lists, and gradebooks.
- **Slides** for lessons, presentations, and visual quizzes.

The product should borrow familiar interaction patterns from established office software without copying their branding or exact interface. Teachers should recognize the purpose of each workspace immediately.

### 1.2 Design goals

1. **Clarity over decoration.** The interface should help teachers focus on their material, not on the software.
2. **Familiarity.** Toolbars, menus, selection behavior, keyboard shortcuts, and file operations should follow common office-app conventions.
3. **Low-friction teaching workflows.** Creating a test, making versions, and printing should be straightforward.
4. **Consistency.** Shared controls should look and behave the same in all three workspaces.
5. **Workspace identity.** Writer, Sheets, and Slides should each have the controls and visual structure appropriate to their document type.
6. **Print accuracy.** The editing view must never mislead the teacher about what will appear on paper.
7. **Accessibility.** The app must remain usable with keyboard navigation, screen readers, zoom, and high-contrast settings.
8. **Trust.** Saving, exporting, mixing, and printing should communicate what is happening and protect the teacher's original work.

### 1.3 Personality

PrintMix should feel:

- Professional, but not corporate or intimidating.
- Friendly, but not childish.
- Calm and focused, not visually noisy.
- Modern and polished, without relying on trendy effects.
- Suitable for everyday classroom use and long editing sessions.

Avoid excessive gradients, glass effects, oversized rounded cards, decorative illustrations inside editing surfaces, and animations that slow down work.

---

## 2. Visual identity

### 2.1 Brand concept

The PrintMix identity can use a simple paper/document motif combined with a small set of offset sheets or shuffled layers. This communicates both document creation and multiple versions.

The logo should:
- Work at small desktop-title-bar and taskbar sizes.
- Remain recognizable in monochrome.
- Avoid resembling Microsoft Office, Google Workspace, or another existing product logo.
- Have a horizontal wordmark and a compact app icon.

### 2.2 Color system

Use a restrained neutral interface with one shared brand accent and distinct workspace accents.

Suggested starting palette (exact values should be validated in implementation and contrast testing):

| Token | Suggested value | Purpose |
| --- | --- | --- |
| App background | `#F5F6F8` | Main window background |
| Surface | `#FFFFFF` | Panels, toolbars, dialogs |
| Subtle surface | `#F0F2F5` | Hover areas, secondary panels |
| Primary text | `#20242B` | Main readable content |
| Secondary text | `#626B78` | Labels and helper text |
| Border | `#DDE1E7` | Separators and control outlines |
| Brand accent | `#425CC7` | Primary actions and shared selection |
| Success | `#237A50` | Saved/complete feedback |
| Warning | `#A76512` | Caution and unsaved/export warnings |
| Danger | `#B93838` | Destructive actions and errors |

Workspace accents:

| Workspace | Accent | Intended association |
| --- | --- | --- |
| Writer | Blue | Writing and documents |
| Sheets | Green/teal | Data and calculations |
| Slides | Warm orange | Presentations and visual communication |

Workspace colors are identifiers, not full-page background colors. Use them sparingly for the workspace icon, active navigation, small highlights, and contextual actions. Keep body text and editing surfaces neutral.

### 2.3 Theme support

- Launch with a polished light theme.
- Provide a dark theme for the application chrome and panels.
- The document canvas should have a separate page/slide/cell appearance that remains readable in either theme.
- Respect operating-system appearance when the user selects “System”.
- Do not automatically recolor user-authored document content when changing application theme.
- Persist the user's theme preference.

### 2.4 Typography

Use a clean, highly legible system sans-serif for the application interface. Prefer platform-native fonts where possible, with sensible fallbacks.

Suggested hierarchy:
- Window/workspace title: 20–24 px, semibold.
- Main panel heading: 16–18 px, semibold.
- Toolbar and navigation labels: 13–14 px.
- Body and controls: 13–15 px.
- Helper text and metadata: 11–12 px.
- Document content: controlled by document formatting, not forced to match UI typography.

Do not use tiny text for important actions. Support OS text scaling and browser/Electron zoom.

### 2.5 Shape, spacing, and elevation

- Use a consistent 4 px spacing base.
- Most controls should be compact and rectangular with modest 4–8 px corner radii.
- Use stronger rounding only for chips, avatars, and small status indicators.
- Prefer borders and subtle surface differences over heavy shadows.
- Reserve modal dialogs for focused tasks that require a decision.
- Avoid nesting many cards inside other cards.

---

## 3. Shared application shell

### 3.1 First-launch / home screen

The first screen should make the three application choices unmistakable.

Layout:
- Top area: PrintMix logo and product name.
- Main heading: “What would you like to create?”
- Three large workspace tiles in a horizontal row on wide windows and a vertical stack on narrow windows.
- Each tile contains a simple original icon/illustration, workspace name, one-sentence explanation, and a “Create” action.
- Below: recent files, with type icon, filename, last modified date, and optional location.
- Secondary actions: Open file, Browse templates, Settings.

Workspace tile content:
- **Writer:** “Create tests, worksheets, and documents.”
- **Sheets:** “Work with tables, grades, lists, and calculations.”
- **Slides:** “Build lessons and presentations.”

Do not make the user choose a template before they have chosen the application. The order is application first, then blank file or template.

### 3.2 Recent files

Recent-file rows should show:
- File-type icon and workspace label.
- Filename as the primary text.
- Last opened/modified information.
- Optional pinned state.
- Context menu for Rename, Show in folder, Remove from recent, and Delete (with confirmation).

Removing a file from recents must not delete the actual file. Deleting a file must be a separate, clearly destructive action.

### 3.3 Workspace navigation

Every workspace should provide:
- A consistent top application menu.
- A workspace-specific toolbar/ribbon.
- A central editing area.
- Optional side panels that can be shown/hidden.
- A bottom status bar where appropriate.
- A visible route back to PrintMix Home.

The home navigation should not accidentally close an unsaved document. If there are unsaved changes, show a save/discard/cancel decision.

### 3.4 Top-level menus

Use familiar menu groups:
- File
- Edit
- View
- Insert
- Format
- Tools
- Help

Menus may differ by workspace. Do not show disabled menu entries that have no planned implementation; hide unavailable commands or clearly label them as unavailable in a development build.

### 3.5 Save state

Show a compact document status near the filename:
- “Saving…” while a save is in progress.
- “Saved” after confirmed persistence.
- “Unsaved changes” when local edits have not been committed.
- A clear error state if saving fails, with Retry.

Never display “Saved” optimistically before the storage layer confirms success. If offline/local-first behavior is used, distinguish “Saved on this device” from cloud synchronization if cloud sync is introduced later.

---

## 4. Writer design — Word-style documents

### 4.1 Workspace layout

Writer should use a page-centric layout.

Recommended desktop structure:
- Top: title/file menu and document status.
- Ribbon/toolbar: Home, Insert, Layout, Review, and Test tabs.
- Left optional panel: document outline or page thumbnails.
- Center: neutral gray work surface with white paper pages.
- Right optional panel: formatting, page setup, or question properties.
- Bottom: page number, word count where useful, zoom, and view controls.

The paper itself should look like a real printed page. The canvas background should visually separate the page from the application chrome.

### 4.2 Writer toolbar

**Home**
- Font family and size.
- Bold, italic, underline, strikethrough.
- Text color and highlight.
- Paragraph alignment.
- Bullets and numbering.
- Indentation and line spacing.
- Styles for title, heading, subtitle, and normal text.

**Insert**
- Page break.
- Table.
- Image.
- Text box or callout.
- Header/footer.
- Page number.
- Question/task block.

**Layout**
- Page size.
- Portrait/landscape.
- Margins.
- Columns if supported.
- Page background/border if supported.

**Review**
- Comments and proofreading tools only when implemented.
- Do not imply full tracked-changes support unless it exists.

**Test**
- Insert question.
- Set points.
- Configure answer.
- Configure randomization.
- Preview answer key.
- Generate mixes.

### 4.3 Question block design

Questions should be structured blocks, not merely decorative text. Each question block should have:
- A question number generated from the current document order.
- Prompt content.
- Optional media or table content.
- Point value.
- Optional answer space.
- Optional teacher-only answer metadata.
- Randomization settings.
- A block handle/menu for move, duplicate, delete, and convert type.

Editing controls should appear contextually when a question is selected. Avoid displaying every configuration field all the time.

### 4.4 Question types

Use consistent visual patterns:
- Short answer: prompt plus a configurable answer line/space.
- Long answer: prompt plus a configurable response area.
- Multiple choice: prompt plus labeled options; correct answer stored separately from student view.
- Multiple select: prompt plus checkbox-style options.
- True/false: prompt plus two response choices.
- Fill-in-the-blank: inline blanks with consistent print dimensions.
- Matching: two aligned columns with clear writing/connection space.
- Ordering: a list with student response numbers or movable items in authoring mode.
- Calculation: prompt, optional formula/context, and answer/work area.

Teacher-only answer information must never accidentally appear on the student sheet.

### 4.5 Page layout and print fidelity

- Use a true page-size representation (for example A4 and Letter).
- Provide margins and page-break indicators.
- Keep question blocks together across pages when possible.
- Avoid splitting a prompt from its answer choices or answer area.
- Show page boundaries clearly in print-layout view.
- Provide a separate print preview that reflects actual output, not merely a scaled editor canvas.
- Support headers, footers, and page numbers.

### 4.6 Writer side panels

Possible panels:
- Navigation/outline.
- Styles.
- Page setup.
- Selected question settings.
- Answer key.
- Mix settings.

Only one or two panels should be open by default. Allow panels to collapse to maximize page space.

---

## 5. Sheets design — Excel-style spreadsheets

### 5.1 Workspace layout

Sheets should be grid-first, dense, and efficient.

Recommended structure:
- Top: filename and save state.
- Ribbon/toolbar: Home, Insert, Data, Formulas, View, and Page Layout.
- Formula bar below the toolbar, with name box for cell/range reference.
- Central spreadsheet grid with row/column headers.
- Sheet tabs at the bottom.
- Bottom status area for selection summaries (sum, average, count) and zoom.
- Optional side panel for formatting or chart settings.

Do not wrap the entire grid in a card with large padding. The grid should use the available window area.

### 5.2 Grid behavior

- Clear selected-cell outline and distinct active cell.
- Row/column headers highlight when a range is selected.
- Support drag selection, shift selection, keyboard navigation, and range references.
- Use subtle grid lines; allow the user to toggle them.
- Keep row and column headers visible while scrolling.
- Support resizing rows and columns.
- Make the active cell and selected range distinguishable without relying only on color.

### 5.3 Formula bar

The formula bar should include:
- Name box showing active cell/range.
- Formula input area.
- Clear visual distinction between displayed value and editable formula.
- Formula error feedback that is understandable to non-technical teachers.

Formula editing should support keyboard-first use and not require opening a dialog for every change.

### 5.4 Sheets toolbar

**Home**
- Font, size, bold, italic, underline.
- Fill and text color.
- Borders.
- Alignment and wrapping.
- Number/date formats.
- Merge cells (with clear warnings about data loss where relevant).

**Insert**
- Table.
- Chart.
- Image.
- New sheet.

**Data**
- Sort.
- Filter.
- Remove duplicates where supported.
- Data validation if supported.
- Randomize selected rows/ranges (with a preview and protection rules).

**Formulas**
- Function picker and formula help.
- Common functions such as SUM, AVERAGE, MIN, MAX, COUNT, and IF.

**View**
- Freeze panes.
- Gridlines.
- Zoom.
- Formula display if supported.

**Page Layout**
- Print area.
- Paper size.
- Orientation.
- Margins.
- Scaling.
- Repeat header rows.

### 5.5 Safe randomization in Sheets

Randomization must operate on entire records/rows when the teacher selects row data, not independently shuffle individual cells and destroy relationships.

Before applying a shuffle:
- Show the affected range.
- Identify protected header rows and formula columns.
- Explain whether formulas move with their rows or whether references will be adjusted.
- Offer Preview and Cancel.
- Preserve the original sheet or provide undo.
- Never silently include cells outside the selected range.

### 5.6 Spreadsheet printing

Print preview should show:
- Page boundaries and page count.
- Selected print area.
- Scaling behavior.
- Repeated header rows.
- Orientation and margins.
- Whether content is being shrunk to fit.

Warn if the selected print range will produce unreadably small text.

---

## 6. Slides design — PowerPoint-style presentations

### 6.1 Workspace layout

Slides should use a familiar presentation-editor structure:
- Top: filename, save state, and presentation controls.
- Ribbon/toolbar: Home, Insert, Design, Transitions, and View.
- Left: vertical slide thumbnails with reorder controls.
- Center: selected slide on a neutral canvas.
- Right: format/selection properties.
- Bottom: slide number, notes/view controls, and zoom.

The central slide should preserve its aspect ratio and remain visually distinct from the surrounding workspace.

### 6.2 Slide editing

- Drag to reposition and resize objects.
- Provide alignment guides and snap behavior.
- Support multi-select and grouping where available.
- Use selection handles that remain visible at different zoom levels.
- Keep text editing direct and predictable.
- Provide slide duplication and layout selection.
- Make theme changes previewable before applying to the full deck.

### 6.3 Slides toolbar

**Home**
- Text formatting, alignment, arrange, and object selection.

**Insert**
- Text box, image, shape, table, and supported media.

**Design**
- Themes, backgrounds, slide size, and layout.

**Transitions**
- Only show controls for supported transition features.

**View**
- Guides, grid, zoom, notes, and slide sorter.

### 6.4 Presentation mode

- Full-screen presentation with clear next/previous navigation.
- Escape returns to editing.
- Keyboard controls should follow common presentation conventions.
- Prevent accidental editor commands while presenting.
- Keep presenter notes separate from audience-visible slide content.

### 6.5 Quiz slides and mixing

- Provide optional quiz/question slide templates.
- Allow answer choices to be randomized where the slide structure supports it.
- Allow selected question slides to be shuffled as a group.
- Keep title, section intro, instruction, and closing slides fixed unless the teacher explicitly changes that setting.
- Make mix identity visible in the generated presentation and exported handout where enabled.

---

## 7. Shared Mix and print experience

### 7.1 Mix setup entry point

Use one consistent **Generate mixes** action in every workspace that supports mixing. In Writer, it should be prominent in the Test tab. In Sheets and Slides, it can live in the relevant Data or Tools area.

The action opens a dedicated setup dialog or side panel. Do not start randomization immediately on button click.

### 7.2 Mix setup dialog

The dialog should contain:
- Number of versions/papers.
- Mix number format or starting number.
- Randomization categories available in the current workspace.
- Protected content/ranges/groups.
- Whether to create an answer key (Writer).
- A clear statement that the source document will not be modified.
- Generate and Cancel actions.

Use plain teacher-friendly language. Avoid exposing technical seed values in the main workflow; put reproducibility details in an advanced/details area.

### 7.3 Generated batch preview

After generation, show a batch overview:
- Mix number.
- Preview thumbnail or page/slide summary.
- Warnings, such as a duplicate arrangement or a fixed section.
- Student output and corresponding answer key status.
- Reorder/remove controls only if they do not break mix identity.

Selecting a version should open a read-only preview. Editing a generated version should require an explicit “Make editable copy” action so the source and generated batch remain understandable.

### 7.4 Print setup

The Print action should open a print setup experience with:
- Output selection: student copies, answer keys, or both (as applicable).
- Number of copies/versions.
- Page range or selected sheets/slides.
- Paper size and orientation.
- Margins and scaling.
- Duplex setting if available from the system printer.
- Printer selection through the operating system where possible.
- PDF export as an alternative.

If the teacher has already generated a batch, printing should use that exact batch by default. Do not silently regenerate it.

### 7.5 Mix labels

- Put a visible “Mix 01”, “Mix 02”, etc. in a consistent configurable location.
- Allow the teacher to choose whether the label appears in the header, footer, or a designated field.
- Do not obscure question content.
- Use the same mix identifier on the matching answer key.
- Use zero-padding consistently within a batch if selected.

### 7.6 Progress and error states

During generation:
- Show a progress indicator if the operation takes noticeable time.
- Explain what is being generated.
- Allow cancellation safely before the batch is finalized.

During printing/export:
- Distinguish “Preparing”, “Sending to printer”, “Exporting PDF”, and “Completed”.
- Surface actionable errors.
- Never report successful printing unless the print subsystem confirms the job was handed off successfully.
- Keep the generated batch available after a printer failure so the teacher can retry.

---

## 8. Dialogs, menus, and interaction standards

### 8.1 Dialog rules

- Use dialogs for focused tasks such as New, Open, Rename, Mix setup, Print setup, and destructive confirmation.
- Keep dialog width appropriate to the task.
- Put the primary action at the lower right.
- Make Cancel easy to find.
- Use explicit labels; do not rely on icon-only controls for critical actions.
- Avoid dialogs inside dialogs.

### 8.2 Destructive actions

Delete, discard, replace, and clear operations require clear wording and an undo/recovery strategy where possible.

Use confirmation only when the action is genuinely destructive. Do not ask for confirmation for routine actions such as adding a page or inserting a table.

### 8.3 Context menus

Context menus should expose relevant actions for the selected object:
- Document: Rename, Duplicate, Export, Show in folder.
- Writer block: Move, Duplicate, Configure, Delete.
- Spreadsheet cell/range: Cut, Copy, Paste, Insert/Delete rows or columns, Format.
- Slide: Duplicate, Delete, Layout, Move.

### 8.4 Keyboard behavior

- Standard shortcuts for Save, Undo, Redo, Copy, Paste, Cut, Find, and Print.
- Workspace-specific shortcuts should follow familiar conventions.
- Shortcuts must not conflict with operating-system behavior.
- Provide a shortcut reference in Help.
- Every major toolbar action should be keyboard reachable.

### 8.5 Notifications

Use small, non-blocking notifications for routine success:
- Saved.
- Copied.
- Export completed.
- Mixes generated.

Use persistent inline messages for errors that require action. Do not use a toast as the only way to communicate data loss or a failed save.

---

## 9. Templates and teacher workflows

### 9.1 Template gallery

After choosing a workspace, the teacher may choose:
- Blank file.
- Built-in template.
- Recently used template.
- Their own saved template.

Templates should be filterable and show a small preview, title, and one-line description.

### 9.2 Initial template categories

Writer:
- Test/exam.
- Weekly worksheet.
- Homework sheet.
- Reading comprehension.
- Quiz.
- Answer key.

Sheets:
- Gradebook.
- Class list.
- Attendance.
- Seating/group list.
- Question bank.
- Assessment tracker.

Slides:
- Lesson presentation.
- Topic introduction.
- Revision quiz.
- Classroom activity.
- Project presentation.

### 9.3 Teacher-focused workflow priorities

The interface should optimize these common flows:
1. Open PrintMix and choose a workspace.
2. Start from blank or a template.
3. Create/edit content.
4. Save without losing work.
5. Generate mixes if needed.
6. Preview the output.
7. Print or export.
8. Reopen the original or generated batch later.

Avoid adding school-management features to the main navigation until the core authoring and printing experience is reliable.

---

## 10. Responsive behavior and window sizes

PrintMix is primarily a desktop application. The layout should still adapt gracefully to smaller windows.

- Wide windows: full ribbon, side panels, and central canvas/grid.
- Medium windows: collapse secondary ribbon groups and allow side panels to hide.
- Narrow windows: use compact toolbars and collapsible panels; preserve core editing access.
- Do not attempt to turn the full spreadsheet grid or slide editor into a phone-first experience in the first release.
- Ensure dialogs remain within the window and can scroll when needed.

---

## 11. Accessibility and localization

- Meet WCAG AA contrast for normal text and interactive controls.
- Never use color as the only way to communicate selected, protected, warning, or error states.
- Provide visible keyboard focus.
- Use semantic labels and accessible names for toolbar controls.
- Support screen-reader announcements for save state, selection, and important generation/print results.
- Ensure zoom does not clip menus or hide essential controls.
- Support localization from the beginning: avoid hard-coded text inside editor logic.
- Format dates, numbers, decimal separators, and page sizes according to locale.
- Make A4 easy to choose and consider Letter for international compatibility.

---

## 12. Motion and feedback

Motion should be subtle and functional:
- Short transitions for opening panels and menus.
- Clear hover, pressed, focus, selected, and disabled states.
- No decorative animations in the document canvas.
- Respect reduced-motion preferences.
- Do not animate large document content when switching workspaces.

Use progress indicators for real work, not fake loading delays.

---

## 13. File and workspace identity

- Every file must have an explicit workspace type: Writer, Sheets, or Slides.
- Use distinct icons and labels in recent files and open dialogs.
- Opening a file should route to its correct workspace.
- If the format is unsupported, explain the issue and offer safe alternatives.
- Do not silently reinterpret a spreadsheet as a document or a presentation as a worksheet.
- Keep internal schemas versioned to support future migrations.
- Prefer local-first file handling for the desktop app; any future cloud sync must communicate sync state clearly.

---

## 14. Design system components

Build a shared component library for:
- Buttons: primary, secondary, subtle, danger, icon-only.
- Inputs: text, number, search, select, checkbox, radio, toggle.
- Menus and context menus.
- Tabs and segmented controls.
- Tooltips.
- Dialogs and popovers.
- Status indicators and notifications.
- File rows and workspace tiles.
- Toolbar groups and separators.
- Side panels and resizable split panes.
- Empty states and error states.

Editor-specific components should live with their workspace and use shared primitives rather than duplicating basic controls.

---

## 15. Visual reference and implementation guidance

The intended reference direction is a clean desktop office suite:

- **Writer reference:** a document editor with a clear formatting ribbon, white paper pages on a neutral canvas, and optional outline/formatting panels.
- **Sheets reference:** a dense spreadsheet grid with row/column headers, formula bar, sheet tabs, and compact formatting tools.
- **Slides reference:** slide thumbnails on the left, a large central slide canvas, and contextual formatting controls on the right.

Use these as layout references, not as assets to copy. Create original PrintMix icons, colors, and component styling.

### Design review checklist

Before considering a workspace visually complete, verify:
- [ ] A first-time teacher can identify the workspace and its purpose immediately.
- [ ] The primary editing area receives the most visual space.
- [ ] Common actions are visible and logically grouped.
- [ ] Toolbars are not overloaded with rarely used actions.
- [ ] Save state is always clear.
- [ ] Selection and focus are visible.
- [ ] The editing canvas matches the actual exported/printed result closely.
- [ ] Mix settings are understandable without technical knowledge.
- [ ] Generated versions and answer keys are easy to distinguish.
- [ ] Light and dark themes remain readable.
- [ ] Keyboard and screen-reader access has been considered.
- [ ] The UI remains usable at smaller desktop window sizes.

---

## 16. Design decisions that require validation

The following should be decided during the repository audit and prototyping phase rather than assumed:

1. Which Writer editor engine best supports page-based editing and print fidelity.
2. Which spreadsheet engine best supports formulas, grid behavior, and file compatibility.
3. Whether the current Univer Slides implementation can be retained with acceptable maintenance cost.
4. Whether all workspaces can share a single document shell without compromising each editor's interaction model.
5. Which import/export formats can be supported reliably in the first release.
6. Whether the print preview should be implemented by the editor engine, a dedicated rendering layer, or both.
7. How local files and recovery/autosave should work across all three editors.

Any change to these decisions should be recorded here and reflected in [plan.md](./plan.md).

---

## 17. Final design rule

**PrintMix should feel like one product with three purpose-built applications.** The shared shell creates consistency; the individual workspaces provide the right tools and interaction model for documents, spreadsheets, and presentations. The teacher should never have to fight one editor to perform a task that naturally belongs in another.
