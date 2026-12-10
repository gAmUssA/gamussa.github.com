# Calliope writing room

Updated 2026-12-10. ENERGY 2 / RHYTHM 3 / MOTION 1.

## Direction

Keep the literary identity: warm paper, forest-green controls, terracotta
emphasis, Lora headings, and Inter labels. The headline remains “Stay with the
words.” A centered introduction leads to an actual VS Code recording, then varied
compositions for callouts, links, diagrams, documents, and installation.

- Show the actual README recording in a native video player, without autoplay or
  looping. No Reading/Markdown switch: Calliope decorates the same editor based
  on cursor position. A text description and direct video link remain available
  if playback fails.
- One Liquid Glass surface: the primary install link. Use the installed Button
  through its props and classes; do not modify its source.
- Light and dark appearances follow the system until explicitly selected.
  The choice is local to Calliope. The dark page keeps the same hierarchy,
  with warm ink and softer terracotta; the Paper theme download remains light.
- Keep Lora and Inter, now served locally. Latin WOFF2 subsets, OFL licenses,
  versioned source URLs, and SHA-256 hashes live in `static/fonts/calliope/`.
  System fonts are the fallback. No Google Fonts or other third-party browser
  requests are required.
- Keep examples, their source, and installation links in Hugo HTML. Video
  playback, native disclosures, downloads and links work without JavaScript.
- Keyboard behavior comes from native media controls and disclosures. The
  library handles WebGL availability and reduced motion for the install button.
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
storage and missing-font fallback. Play, pause and seek the recording; operate all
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

## Recording source and export

The 29-second sequence comes from `images/demo.gif` at Calliope commit
`b46f160ef915141c13ded112a01bed6c5e69aa7a`. This is a product recording, not
an illustration or a new screen capture. Its original editor theme remains
visible in both page appearances. Source URL and input/output hashes are in
`static/videos/calliope/source.json`.

Export the GIF with FFmpeg (H.264/yuv420p for browser compatibility):

```sh
ffmpeg -i demo.gif -vf fps=20 -an -c:v libx264 -preset slow -crf 23 \
  -pix_fmt yuv420p -movflags +faststart inline-editing-v1.mp4
ffmpeg -ss 4 -i demo.gif -frames:v 1 inline-editing-v1.png
```

The poster is an unaltered frame at four seconds. The video has no audio and
loads on user request (`preload="none"`). Native controls provide pause, seek,
and full screen; the direct link also lets phone users open the original size.
