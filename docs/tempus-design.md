# Tempus product page

ENERGY 2 / RHYTHM 2 / MOTION 1. A world-clock product page built around the
people in different time zones, with the existing navy-and-gold identity.

- Warm light surfaces and navy text make the feature descriptions readable.
  Gold marks the headline and key labels; dark appearance uses a lighter gold.
  System type matches the app's clock typography without a third-party font.
- The actual clock list leads. Glass Tabs switch between Clocks, Convert, and
  Meet; captions identify these as screenshots, not a running web app. The
  other glass surface is the primary App Store link. Content panels stay plain.
- Meeting Finder, iPad, and Watch have different proportions appropriate to
  their screenshots. Plain rows describe everyday tools; native disclosures
  hold version details and support questions. No decorative skyline or fake
  clock interface is generated.
- The initial screenshot and download link remain in Hugo HTML. Loading and
  failed-image captions explain gallery state. Library keyboard navigation,
  reduced motion, and WebGL fallbacks are preserved. Theme preference is local
  to Tempus. Selector targets extend four pixels above and below the library's
  40px buttons, within the 48px row.
- Keep every previously published section anchor and support/privacy route.
  The App Store listing still identifies 2.1.0 as current on 2026-12-09;
  features come from that listing and the existing page. The held 2.2 worktree
  is separate. No new version, pricing, testimonial, or efficacy claim is added.
  Source: https://apps.apple.com/us/app/tempus-world-clock/id6757654219
- At phone widths the layouts stack, the iPad description precedes its image,
  and navigation keeps visible links in a second row. At desktop widths the
  phone and Watch remain at readable physical proportions.

## Social preview

`assets/social/tempus-timing-v1.html` is the editable 1200×630 export source.
It reuses the page CSS and app icon/screenshot. Render in Chrome on macOS at
1200×630 with device scale factor 1 after images and fonts load, then capture
the viewport to `static/images/og/tempus-timing-v1.png`. Check a 600×315 preview.
This fixed-size source is not a responsive public page. Use a new filename
when replacing a published export; keep older assets available for old links.
