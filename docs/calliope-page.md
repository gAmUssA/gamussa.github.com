# Calliope writing room

Updated 2026-12-09. ENERGY 2 / RHYTHM 3 / MOTION 1.

## Direction

Keep the literary identity: warm paper, forest-green controls, terracotta
emphasis, Lora headings, and Inter labels. The headline remains “Stay with the
words.” A centered introduction leads to a wider manuscript, then varied
compositions for callouts, links, diagrams, documents, and installation.

- The manuscript is the main visual, not a screenshot or a running VS Code
  editor. Its caption says so. Reading and Markdown show the same sample.
- Exactly two Liquid Glass surfaces: the primary install link and the example
  selector. Content panels stay plain. Use the installed components through
  their props and classes; do not modify their source.
- Light and dark appearances follow the system until explicitly selected.
  The choice is local to Calliope. The dark page keeps the same hierarchy,
  with warm ink and softer terracotta; the Paper theme download remains light.
- Keep Lora and Inter, now served locally. Latin WOFF2 subsets, OFL licenses,
  versioned source URLs, and SHA-256 hashes live in `static/fonts/calliope/`.
  System fonts are the fallback. No Google Fonts or other third-party browser
  requests are required.
- Keep examples, their source, and installation links in Hugo HTML. Without
  JavaScript, the reading illustration, native disclosures, downloads and links
  remain available; the unavailable controls stay hidden.
- Keyboard behavior comes from Glass Tabs and native elements. Extend selector
  hit areas four pixels above and below its 40px items inside the 48px row.
  The library handles WebGL availability and reduced motion.
- Every section anchor remains stable. Keep VS Code Marketplace, Open VSX,
  GitHub source/documentation/issues, and both Paper theme downloads.
- Product copy follows the existing page and the Calliope README. Mermaid stays
  labeled experimental and off by default. The existing D2-rendered writing-loop
  diagram and example Mermaid source are unchanged. The illustrated task list
  does not pretend to be an interactive application.

## Build and verification

Use `just build`; per-page utility builds are documented in `docs/toolchain.md`.
The Calliope stylesheet now lives at `assets/css/calliope.css` so PaperMod does
not concatenate it into the blog. No new npm dependency or registry source
change is needed. The two other Liquid Glass pages retain their own CSS.

Check desktop, tablet, narrow phone, both appearances, keyboard navigation,
200% zoom, disabled JavaScript, disabled WebGL, reduced motion, blocked browser
storage and missing-font fallback. Switch both example modes and operate all
native disclosures. Verify links and downloaded VSIX/JSON bytes, not merely their
labels. Check the home, search, a post, Koima and Tempus after removing Calliope
styles from the shared stylesheet. Record results in the PR delivery gate.

## Social preview

`assets/social/calliope-writing-room-v2.html` is the editable 1200×630 export
source. It uses the local fonts and illustrated manuscript. Render it at
1200×630 with device scale factor 1 in Chromium after `document.fonts.ready`,
then capture the viewport to `static/images/og/calliope-writing-room-v2.png`.
Check a 600×315 preview. This is a fixed-size export source, not a responsive
public page. Use a new filename when replacing a published image. Previous
cards remain available at their original URLs.

## Sources

- Product behavior: https://github.com/gAmUssA/calliope-md#readme
- Component integration: https://liquidglass.onemorethink.dev/docs/ai
- Typeface provenance: `static/fonts/calliope/sources.json`
- Paper theme downloads: existing `static/calliope/downloads/` artifacts
