# Koima product page

A quiet Apple Watch product page, using the real Liquid Glass UI controls.
ENERGY 2 / RHYTHM 2 / MOTION 1.

- Warm off-white and dark ink support long-form reading. Lavender comes from
  Koima's existing app icon. Dark appearance uses the same hierarchy, with a
  lighter accent for contrast. The preference is local to Koima.
- A large, left-aligned introduction sits beside an actual app screenshot.
  The single ring behind the watch repeats the app's countdown shape.
  A serif italic on “rest” softens the otherwise system-font typography.
- The screenshot selector explains Choose, Rest, and Review with real screens.
  It does not run a timer or present a simulated app as a working alarm.
- Glass is limited to the primary download link and the screenshot selector.
  The library owns their rendering and motion; the surrounding page has no
  scroll reveals or continuous animation. Reduced motion remains supported.
- Keep wake modes, Apple Health behavior, pricing, and limitations factual.
  Plain rows suit comparisons; native disclosures hold detailed terms and FAQ.
  No efficacy claims, testimonials, fake usage counts, or medical promises.
- Use only the existing app icon and product screenshots. Retain the published
  page URL, section anchors, privacy and support destinations, and App Store ID.
- At phone widths, stack the hero and content sections, retain visible section
  links, and keep every control accessible by keyboard and touch. The selector's
  40px buttons have a 4px hit-area extension above and below inside the 48px row.

## Social preview

`assets/social/koima-rest-v1.html` reuses the page stylesheet and real app
screenshots for the 1200×630 card at `static/images/og/koima-rest-v1.png`.
Open the HTML in Chrome at a 1200×630 viewport with device scale factor 1,
wait for fonts and images to load, then capture the viewport as PNG. Check a
600×315 preview before replacing the export. The fixed composition is an
export source, not a responsive page. It uses system fonts, so render on macOS
to retain the current typography. Update the filename and front matter when
replacing a published card. The previous image remains available for old links.
