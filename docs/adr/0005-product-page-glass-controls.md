# Add Liquid Glass controls to Hugo product pages

Status: accepted

Date: 2026-12-09

## Context

Viktor requested the Liquid Glass UI library for the product sites, starting
with Koima. It distributes React components as source through a shadcn
registry and requires React 19, Tailwind 4, and UI SDK for Button and Tabs.
Recreating its refraction with CSS would not use the requested library.

## Decision

Keep Hugo as the renderer and deploy the same static site. Add two small React
mount points on Koima: the primary download link and the screenshot selector.
Hugo serves the initial screenshot, copy, links, pricing, and native disclosures
without JavaScript. The library supplies its WebGL and reduced-motion fallbacks.

Install only the Button and Tabs registry files, unchanged, with their license
and a hash manifest. This source installation follows the user's explicitly
requested library and its documented distribution model. Pin npm dependencies,
compile Tailwind locally, and bundle with Hugo. CI runs type and integrity checks
before the production build. Keep appearance preferences local to this page.

## Consequences

The requested components work without migrating the blog to React. Koima gains
a JavaScript bundle and a Node build prerequisite; other pages load neither.
Registry updates need explicit reinstallation, updated hashes, and browser
verification. Future product pages may reuse these components, but this change
does not redesign Tempus or Cueglass. Glass stays on controls, not content panels.

## Tempus adoption, 2026-12-09

Tempus now uses the same installed Button and Tabs components, with its own
entry points, stylesheet, and appearance preference. No dependencies were added
or upgraded. The static screenshot, links, content, and native disclosures work
without JavaScript; the library still owns rendering and motion fallbacks.
The build compiles both pages' utility styles separately. Cueglass and the blog
continue to use their existing assets.

## Calliope adoption, 2026-12-09

Calliope reuses the installed Button and Tabs for its Marketplace link and
reading/source illustration. Its page and demo remain Hugo HTML, including
native disclosures and theme downloads. It adds a separate appearance preference
and asset build; the installed engine and npm dependencies remain unchanged.
Calliope's CSS moves out of PaperMod's globally concatenated `extended/` folder
into a page-only stylesheet. Existing Lora/Inter typefaces are hosted locally
with their licenses and provenance. The diagram and theme downloads are unchanged.

## Calliope recording correction, 2026-12-10

Replace the Reading/Markdown selector with the actual VS Code recording from
the product README. Switching the whole example between modes implied a separate
preview, contrary to Calliope's cursor-driven inline rendering. Calliope now
uses only GlassButton; the native video works without React or page JavaScript.

## Calliope interactive editor, 2026-12-10

The recording correction did not meet the author's request for an animated,
hands-on simulation. Replace it with one editable Markdown document, decorated
according to caret position, and a short interruptible introductory animation.
CodeMirror provides selection, composition, paste and history; a focused adapter
provides Calliope-like presentation. The browser demo explicitly covers a subset
of the extension. No preview switch or editor chrome is introduced. Existing
published recording assets remain available at their original URLs.
