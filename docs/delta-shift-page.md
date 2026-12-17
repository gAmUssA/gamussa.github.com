# Delta Shift product tour

## December 16, 2026

The [Mac monitoring tour](https://gamov.io/delta-shift/) now has illustrated deployment choices and native desktop widget examples. Both sections use the same tab and deep link behavior as the app tour.

## Deployment illustrations

The public page shows [one Mac](https://gamov.io/delta-shift/#deploy-local), [a Kafka fleet](https://gamov.io/delta-shift/#deploy-fleet) and [fleet analytics](https://gamov.io/delta-shift/#deploy-analytics). Component drawings live under `static/images/delta-shift/art/`. The [image credits](../static/licenses/delta-shift.txt) identify the marks and the source revision for the MCP symbol.

The technical links still serve the SVGs built from `diagrams/delta-shift-deploy-*.d2`. When a data path changes, update the corresponding [D2 source](../diagrams/), [illustration](../layouts/partials/delta-shift/deployment.html) and [text alternative](../content/delta-shift/_index.md) together. See [D2 regeneration](toolchain.md#d2-diagrams).

The wide drawing uses a 720 × 400 coordinate system. The narrow drawing uses 360 × 420. Check arrow direction at both sizes. Dashed amber lines indicate optional integrations. With very little room for labels, the page displays the components and a written description of the connections.

## Widget examples

Both widget sizes come from Delta Shift’s SwiftUI `OverviewFace` with the same synthetic examples as the app’s `OverviewPreview` target. The mountain scene is an illustration. Each example shows one Mac in two sizes.

| Link | Native fixture | Appearance |
| --- | --- | --- |
| [Low disk](https://gamov.io/delta-shift/#widget-disk) | Reliant, 8 GiB free, 12 GiB reserve | Dark |
| [Needs input](https://gamov.io/delta-shift/#widget-input) | Voyager, two blocked jobs | Simulated desktop tint |
| [All clear](https://gamov.io/delta-shift/#widget-clear) | Discovery, 36 GiB free, three jobs working | Light |

For a refresh, render the demo views individually at 3×. The small image is 510 × 510 and the medium image is 1092 × 510. Use transparent, lossless WebP with metadata stripped. Check the values against the captions and alt text. Keep the signed-preview availability note until distribution changes.

## Checks

Follow the [pinned build instructions](toolchain.md) and run `just build`. Open `/delta-shift/` at phone and desktop widths. Check each link above in a new tab, then use Left, Right, Home and End to switch examples. Select each size and try zoom, fit, both paging directions and Escape. The widget viewer stays within the selected pair. The app tour retains its seven screenshots.

With JavaScript disabled, check that the browser shows all six widgets and all three illustrations. Follow the widget links to the individual WebP images and the technical links to the D2 diagrams.
