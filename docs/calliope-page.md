# Calliope writing room

Updated 2026-12-10. ENERGY 2 / RHYTHM 3 / MOTION 1.

## Direction

Keep the literary identity: warm paper, forest-green controls, terracotta
emphasis, Lora headings, and Inter labels. The headline remains “Stay with the
words.” The centerpiece is a page visitors can actually edit, without VS Code
chrome, a video, or a Reading/Markdown mode switch.

The author requested an animated, interactive simulation of Calliope's inline
editing. Use the README recording as a behavior reference, not as the demo.
The browser example demonstrates a focused subset: headings, emphasis, inline
code, quotes and tasks. It is labeled a demo, not the installed extension.

## Editor behavior

- CodeMirror owns text input, selection, composition, paste, line wrapping and
  undo/redo. Markdown stays the document of record. Decorations style the text
  and hide markers; no rendered HTML replaces the source.
- Markers hide away from the caret, use a muted hint on the current line, and
  become fully visible within the formatted span or a selection. Muted hints
  use the existing accessible text color rather than low-opacity text.
- Native task checkboxes update `[ ]` / `[x]` in the document. Keyboard focus
  stays on a task when its completed styling changes.
- A short introductory animation types a bold phrase and moves to another line.
  It begins once when the example enters view. It never focuses the editor or
  scrolls the page. Pointer, keyboard, focus or a document edit takes over.
- Pause/resume preserves pending characters. Replay is disabled after a visitor
  edits; Reset example restores the sample with a fresh undo history. Edits are held
  only in page memory and are neither stored nor transmitted.
- Reduced motion disables the automatic tour and hides its replay control.
  Leaving the browser tab stops the tour. Static formatted HTML stays available
  without JavaScript; unavailable editing controls remain hidden.
- One Liquid Glass control remains: the primary install link. Do not modify the
  installed component source. Its fallbacks remain the library's responsibility.

## Implementation and dependencies

`assets/js/calliope-markdown.ts` derives presentation from the Markdown syntax
tree. `assets/js/calliope-editor.ts` mounts the editor, applies decorations and
runs the introduction. `assets/js/calliope.tsx` also mounts the glass install link.
The page's assets load only on Calliope. No runtime CDN or font requests are used.

CodeMirror view, state, commands, language and Markdown packages are exact-pinned
in package.json and package-lock.json. They replace a bespoke contenteditable
implementation, which would need its own selection, undo and IME handling.
Dependabot's weekly npm updates cover these packages. License notices accompany
the compiled distribution in `static/licenses/calliope-editor.txt`.

Local Lora/Inter fonts and their OFL licenses, source URLs and hashes remain in
`static/fonts/calliope/`. Theme downloads, existing section anchors, the D2-rendered
writing-loop diagram and experimental Mermaid notice remain unchanged. Published
recording URLs from the previous iteration remain available but are not embedded.

## Verification

Use the pinned `just build`. `npm run check` runs strict TypeScript, installed
Liquid Glass integrity checks and the Markdown presentation tests. Tests cover
marker states, selection, literal fenced code, task source and incomplete edits.

Browser checks must cover real typing, replacement/paste, undo, checkbox keyboard
use, focus/blur, empty documents, source-like text, mobile wrapping, both themes,
200% zoom and no JavaScript. Check the automatic tour, pause/resume, replay,
interaction takeover and reduced motion. Do not substitute a screenshot for
interaction checks. Record results and any browser limits in the PR.

## Social preview

`assets/social/calliope-writing-room-v2.html` remains the editable 1200×630 export
source for the illustrated manuscript card. Its existing PNG and metadata remain
unchanged by the interactive-demo correction.

## Sources

- Product behavior: https://github.com/gAmUssA/calliope-md#readme
- Editing engine: https://codemirror.net/docs/
- Component integration: https://liquidglass.onemorethink.dev/docs/ai

## PRD task illustration

The reading-list specification uses native labeled checkboxes. Completing a task
animates a line across its text; wrapped text keeps a line on each text fragment.
Unchecking reverses the stroke. The source disclosure updates `[ ]` / `[x]` to
match the current state. Without JavaScript it is labeled as starting source,
while the native controls and CSS completion state remain functional.

On the task list's first appearance, a short introduction completes the first
two tasks and leaves the last for the visitor. Pointer, keyboard or focus input
cancels pending steps. Reduced motion skips the introduction and transitions;
backgrounding the tab cancels pending steps. No animation repeats automatically.
