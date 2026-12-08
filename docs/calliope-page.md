# Calliope marketing page

## Direction

A writing-inspired product page for people who write Markdown in VS Code.
ENERGY 2 / RHYTHM 3 / MOTION 1. The user's direction is literary, with the
antislop checks applied during implementation.

- Warm paper and dark ink evoke a manuscript and keep long text legible.
- A restrained red-brown accent marks the emphasized headline and editorial notes.
- Lora, already used by gamov.io, supplies a book-like serif voice; Inter keeps
  controls readable, and system monospace is reserved for literal Markdown.
- The asymmetric opening pairs a short pitch with a working rendering comparison.
  Alternating note/link compositions explain features without a repeated card grid.
- Generous desktop margins narrow on phones; the manuscript and copy stack in
  reading order. The small navigation retains its install action on narrow screens.
- A single paper shadow separates the interactive manuscript from the page.
  Native disclosure and button states supply feedback without ambient animation.
- The product name is typography; the install area reuses the actual extension
  icon. Demonstrations are explicitly illustrations rather than screenshots.
- A fixed light theme supports the paper concept. There is no theme control or
  dark mode promise. Nothing depends on motion.

## Boundaries and verification

The existing product-page pattern supplies an isolated Hugo layout. Page styles
are scoped to `.calliope-page`; the small script only changes its demo panels.
The existing project listing points to the new canonical `/calliope/` route.
No legacy route or shared template changes. Product claims come from the
Calliope 0.13.0 README, manifest and shipped behavior; install links point to
the verified Marketplace and Open VSX listings. No statistics or testimonials.

Build with the pinned command in `docs/toolchain.md`. Inspect the page at narrow,
intermediate and desktop widths, at enlarged text size, and with JavaScript
disabled. Verify both demo modes, keyboard operation, the callout disclosure,
anchor navigation, all external destinations, metadata and image loading.
Browser checks and the antislop delivery report are recorded with the PR.

## Delivery evidence

Validated on 2026-12-08 using the pinned Hugo Extended 0.167.0, Ruby 4.0.7
and locked Bundler dependencies. Production build and `node --check
assets/js/calliope.js` pass. The build retains two existing PaperMod language
property deprecation warnings.

Chromium browser checks cover 320, 390, 768, 1024, 1440 and 1920 CSS-pixel
widths. Each has zero horizontal overflow and loaded product imagery. The page
also fits at 200% text size, after correcting header wrapping. Both loaded
font families and all script requests succeed, with no console/page errors.
Desktop and phone screenshots were inspected. The local page was opened in
Safari for preview; automated interaction checks ran in Chromium.

| Control | Observed result |
| --- | --- |
| Calliope / Markdown buttons | Switch panels and pressed states at every tested width; Enter works with visible focus |
| Callout disclosure | Click closes; Space reopens; also works with JavaScript disabled |
| Skip to content | Keyboard navigation reaches the main landmark |
| The editor / Your workflow / Install Calliope | Navigate to the corresponding existing sections |
| Header and footer wordmarks | Navigate to `/calliope/` |
| Author link | Navigates to the existing home page |
| Both Marketplace links | Navigate to the Calliope listing, HTTP 200 |
| Both Open VSX links | Navigate to the Calliope listing, HTTP 200 |
| Documentation | Navigates to the repository README, HTTP 200 |
| Source | Navigates to the repository, valid cached HTTP 304 |
| Feedback | Navigates to repository issues, HTTP 200 |

The JavaScript-disabled page keeps its rendered example, native disclosure and
install links, and omits unavailable demo buttons. Every visible control has
at least a 44 by 44 CSS-pixel target. Computed foreground/background checks
cover 72 visible text elements; the lowest contrast is 5.22:1. Production
canonical, Open Graph and Twitter URLs identify the new page and existing
project image. The projects listing links to `/calliope/`.

### Full antislop delivery gate

- Hard gate: pass. Real product claims and icon; labeled illustrations; working
  links and controls; keyboard, touch, contrast, zoom and no-JavaScript checks
  above. No testimonials, statistics, FAQ, new logo, forms or fetched-data UI.
  Loading/empty/error data states are not applicable to this static page.
- Purpose gate: pass. The direction section records the reasons for color,
  typography, manuscript shadow, spacing and varied compositions. No ambient
  motion, decorative icon set, badge collection or generic feature-card grid.
- Liveliness: pass. The paper manuscript and red-brown italic headlines supply
  the repeated identity; the hero, margin note, alternating examples and
  dark install section establish the declared rhythm.
- Craftsmanship: pass. Each section explains a shipped writing behavior or
  supplies installation. Static examples have no false clickable affordance.
  Layout holds across the tested range, and all implemented controls were used.

Lighthouse and field Core Web Vitals were not measured. No performance score
or security/compliance claim is made.

The first live verification found that Hugo minification removes redundant
spaces beside hard line breaks. Hiding those breaks on mobile then joined words.
The manuscript paragraph and margin note now wrap naturally with CSS width,
preserving the same text in development, production and assistive reading.
# Diagram and name additions

The third workflow example shows Notice → Draft → Revise with a return to Draft. The editable D2 source is `diagrams/calliope-writing-loop.d2`; `just diagrams` maps it to `static/images/calliope/writing-loop.svg`. The caption identifies an illustration, and the accompanying Mermaid source describes the same graph. The experimental, opt-in setting is stated beside it.

The name note links to Theoi's collection of classical sources for Calliope, the muse of epic poetry, and the beautiful-voiced etymology. The final sentence is original editorial copy.

Scoped delivery gate: R-02/R-15/R-16/R-36/R-38 PASS, factual origin is sourced, product behavior checked against the extension manifest, no invented claims or em dashes in the additions. R-03/R-25/R-39/R-40 PASS, production output has no overflow at six widths or 200% text; 85 visible text elements meet AA (minimum 5.22:1); new controls meet 44px and SVG has intrinsic dimensions and alt text. R-23/R-26/R-32/R-35 PASS, user requested the diagram; native source disclosure opens and closes by mouse and keyboard, including without JavaScript. R-08/R-22/R-31 PASS, arrows express the writing loop, D2 illustration demonstrates a supported product feature, existing paper palette continues. Untouched blocks retain the full gate above.

## Agent-written specifications and theme downloads

The user requested a concrete spec-driven example: PRD, design elements, then tasks. A sample reading-list specification demonstrates those document sections, with its Markdown available through a native disclosure. Two completed tasks have checked boxes, accessible completion labels and strikethrough; the remaining task stays open. Markdown uses matching `[x]` and `[ ]` states. It is labeled an illustration. The surrounding copy describes reading files written by a coding assistant; it does not imply that Calliope generates text or integrates with an AI service.

Calliope Paper 1.0.0 uses the page palette in a standalone VS Code color theme. The VSIX is the `calliope-paper-vsix` artifact from [Calliope CI run 48002335037](https://github.com/gAmUssA/calliope-md/actions/runs/48002335037), commit `57e2737fa905aec42a0d8f9fb9c339717fdafb9b`, merged by PR 15. Its source is `themes/calliope-paper/` in that repository. The website's JSON is byte-identical to the theme JSON inside the VSIX. The user explicitly requested downloadable files on this site; retain these versioned URLs when adding later releases.

| Download | SHA-256 |
| --- | --- |
| `calliope-paper-1.0.0.vsix` | `eb80f193ffce171ed093b022f598095168e64162e7b7b65087c5e7306a23a2cb` |
| `calliope-paper-1.0.0.json` | `44777afe199665036438f4987cb0bc884086550882c41d45d31cd0adeeee7ad2` |

Scoped delivery gate for these additions:

- R-02/R-15/R-16/R-36/R-38 PASS: specific PRD/design/task example, factual install instructions, sample label, no invented product features or em dashes.
- R-03/R-25/R-39 PASS: production Chromium checks at 320–1920px, 200% text and keyboard pass; 127 visible text elements meet AA, minimum 5.22:1. Native source disclosure works without JavaScript; controls meet 44px targets and visible focus.
- R-23/R-26/R-32/R-35 PASS: requested example and download section implemented. Browser clicked both downloads and compared exact bytes with the committed assets; source and origin links navigate successfully. Theme VSIX installs and registers in an isolated VS Code profile; all 251 Calliope tests, including theme contrast tests, pass.
- R-06/R-14/R-20/R-29/R-31 PASS: existing manuscript typography presents a document; prose and installation instructions use the same site palette and spacing. The theme does not change user fonts. Desktop section screenshots and the responsive page were inspected.
- R-27/R-34/R-40 PASS: static, immediately available documents and same-origin download files; native browser download behavior, no asynchronous app state or theme toggle. No new media or third-party scripts.
- Liveliness and C-1..C-5 PASS: the existing ENERGY 2 / RHYTHM 3 / MOTION 1 direction continues, with a readable manuscript as the example's focal point and direct download controls. Untouched blocks retain the full gate above.
