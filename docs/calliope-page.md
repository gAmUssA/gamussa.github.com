# Calliope marketing page

## Social preview

`static/images/og/calliope-paper-v1.svg` is the editable social-card source;
the adjacent PNG is the published 1200×630 export (66,718 bytes). The standalone
page uses `cover.image` and `cover.alt`, with explicit dimensions, PNG type and
alt text for Open Graph and Twitter. The filename is new so image caches can
distinguish it from the old editor screenshot.

The composition follows this page's existing direction: Lora lettering on cream
paper, a terracotta headline, and a cropped forest-green book jacket. The large
italic C and ribbon connect the card to writing and the name's poetic origin.
It is a brand illustration. All visible copy comes from the existing page.

To export, open the SVG directly in Chromium at a 1200×630 viewport and device
scale factor 1. Allow its Google Fonts stylesheet to load, wait for
`document.fonts.ready`, and confirm Lora normal, Lora italic and Inter have
`status === "loaded"` in `document.fonts` before taking a viewport PNG screenshot.
The SVG uses the same font families as the page. Social clients receive the PNG
and require no fonts or script. Inspect both the full export and a 600×315 copy.

Scoped antislop delivery gate:

- R-02 PASS: the card and alt text contain no em dashes or decorative emoji.
- R-03 PASS: inspected the 600×315 card and the page at 390 and 1440 pixels; no overflow.
- R-06 PASS: Lora carries the existing literary identity; Inter identifies the product and URL.
- R-17, R-18 PASS: no statistics, customer names or testimonials appear.
- R-20, R-21 PASS: the existing paper palette and lettering carry through to the card.
- R-22 PASS: the book-jacket illustration ties directly to the writing brief.
- R-23 PASS: the user explicitly requested the new social image.
- R-25 PASS: text contrast is 12.53:1 ink/paper, 6.34:1 terracotta/paper,
  10.37:1 paper/green and 5.47:1 muted/paper.
- R-29 PASS: existing paper, ink and green colors with one terracotta accent family.
- R-30, R-31 PASS: the composition derives from this page; the cropped book gives the headline room.
- R-33 PASS: SVG and metadata edits are authored directly in source.
- R-35 PASS: pinned production build passed; browser checks verified canonical,
  a single OG image, Twitter large-image metadata, dimensions, MIME type and identical PNG bytes.
- R-36, R-38 PASS: the descriptor and name-origin wording are reused from the published page.
- R-37 PASS: existing ENERGY 2 / RHYTHM 3 / MOTION 1 direction; the headline is the focal point.
- R-39 PASS: descriptive OG/Twitter alt text and SVG title/description are present.
- R-40 PASS: explicit 1200×630 dimensions; the PNG adds no page-rendering dependency.
- C-1 through C-5 PASS: visual reasons are recorded, no interactive controls are drawn,
  the copy describes the product, and full-size/thumbnail inspection passed.
- Untouched blocks: page layout, navigation, interactions, themes and motion.

Copy review used blog-writer's scoped route and antislop-copywriting. Pass 1
checked the words and phrases; the final mechanical sweep reported zero hits or
assistant-chatter candidates. Pass 2 checked adjacent lines and series: the
product name, headline, descriptor and destination each have a separate job.
Pass 3 checked the writing brief and preservation: “Stay with the words,”
“A writing companion for VS Code” and “the beautiful-voiced” remain the page's
existing wording. No new product or historical claim was added. The rewrite
audit found no further changes necessary. Formal personal voice calibration is
not applicable to this product card; assignment preservation passed.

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

Calliope Paper 1.0.0 uses the page palette in a standalone VS Code color theme. The VSIX is the `calliope-paper-vsix` artifact from [Calliope CI run 48003359232](https://github.com/gAmUssA/calliope-md/actions/runs/48003359232), commit `68cfc5923a5b97e9a12c2803db351fbe01e00edc`, after PRs 15 and 16. PR 16 fixes a source link rewritten by vsce in the packaged README before this initial website release. Its source is `themes/calliope-paper/` in that repository. The website's JSON is byte-identical to the theme JSON inside the VSIX. The user explicitly requested downloadable files on this site; retain these versioned URLs when adding later releases.

| Download | SHA-256 |
| --- | --- |
| `calliope-paper-1.0.0.vsix` | `c93c2468851b65cbba0734db2cc995360aaed41c3d77c24f91fb86c9f1e90a9e` |
| `calliope-paper-1.0.0.json` | `44777afe199665036438f4987cb0bc884086550882c41d45d31cd0adeeee7ad2` |

Scoped delivery gate for these additions:

- R-02/R-15/R-16/R-36/R-38 PASS: specific PRD/design/task example, factual install instructions, sample label, no invented product features or em dashes.
- R-03/R-25/R-39 PASS: production Chromium checks at 320–1920px, 200% text and keyboard pass; 126 visible text elements meet AA after the copy pass, minimum 5.22:1. Native source disclosure works without JavaScript; controls meet 44px targets and visible focus.
- R-23/R-26/R-32/R-35 PASS: requested example and download section implemented. Browser clicked both downloads and compared exact bytes with the committed assets; source and origin links navigate successfully. Theme VSIX installs and registers in an isolated VS Code profile; all 251 Calliope tests, including theme contrast tests, pass.
- R-06/R-14/R-20/R-29/R-31 PASS: existing manuscript typography presents a document; prose and installation instructions use the same site palette and spacing. The theme does not change user fonts. Desktop section screenshots and the responsive page were inspected.
- R-27/R-34/R-40 PASS: static, immediately available documents and same-origin download files; native browser download behavior, no asynchronous app state or theme toggle. No new media or third-party scripts.
- Liveliness and C-1..C-5 PASS: the existing ENERGY 2 / RHYTHM 3 / MOTION 1 direction continues, with a readable manuscript as the example's focal point and direct download controls. Untouched blocks retain the full gate above.

## Public copy review

Applied the installed blog-writer scoped-edit procedure and antislop-copywriting while revising the page. Assignment mode: product explanation. No personal identity is selected for this project; formal voice calibration is not applicable. The user's conversation supplies the assignment evidence: writing-inspired design, poetic name origin, diagrams, a matching downloadable theme, and reading agent-written PRDs with design notes and tasks.

Author preservation: pass. The user's argument that an agent can write Markdown while a person deserves to read it comfortably remains in “Your agent writes Markdown. Make it a pleasure to read.” The PRD, Design and Tasks sequence remains in the example, with completed tasks struck through. The requested poetic name remains “Calliope, the beautiful-voiced,” supported by the linked origin source.

Manual anti-pattern review: complete. Pass 1 removed the sample's “A walk. A conversation. An idea worth keeping.” fragment chain and replaced it with “A conversation on a walk can leave you with an idea worth keeping.” Pass 2 checked adjacent sentence structures and the feature examples, PRD requirements, design list, task list and installation steps. Removed the tautological heading/emphasis pair; retained parallel instructions in the actual task and installation lists because they express distinct actions. Pass 3 preserved the reading-first product argument and concrete examples without adding personal anecdotes or an AI integration. The origin note now ends at the sourced etymology rather than an editorial closing slogan.

Paragraph continuity: pass. The agent section moves from generating specification files to reviewing requirements, then editing and checking off work in the same document. The prose-level theme-explicitness audit removed the repeated claim that Markdown stays Markdown from the ownership section. Revisions are limited to the identified passages; product controls, examples and the literary design remain.

Mechanical sweep: clean on the final page copy, extracted with paragraph boundaries from the template; no assistant-chatter candidates. Ran final mode on the theme README too: one contextual #14 sentence-length hit is retained. “Requires VS Code 1.96 or later. The theme works on its own or with Calliope. It styles the editor, workbench, terminal, Markdown, and source code.” states three distinct installation facts. The 6/9/10-word count does not obscure their relationship, so changing it would only satisfy arithmetic. All required findings are resolved. The scanner's coverage is partial; the manual review is a separate check.
