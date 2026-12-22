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
  The page describes 2.2.0. Its features come from the 2.2.0 release notes,
  promotional text, and privacy policy in the app repository
  (`fastlane/metadata/en-US/`, `docs/release/privacy-policy.md`); publish only
  after 2.2.0 is live on the App Store. No pricing, testimonial, or efficacy
  claim is added. The Pair with Partner image is a real capture
  of build 86 before pairing; never substitute a generated or mocked screen.
  Source: https://apps.apple.com/us/app/tempus-world-clock/id6757654219
- iPhone Duo sits between iPad and Watch on a surface band: copy beside the
  closed outer display, and the open inner display across the full width
  below. Both frames reuse the phone's bezel colors at the screenshots' own
  aspect ratios.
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
