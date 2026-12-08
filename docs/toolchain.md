# Build toolchain maintenance

Production and local builds use `bundle exec hugo --gc --minify --baseURL https://gamov.io/`.
The Ruby tools belong to this project; no global gem install is required.

| Dependency | Pin | Renewal |
| --- | --- | --- |
| Hugo Extended | `.hugo-version` and matching SHA-256 entries in `.hugo-checksums` | Check [official releases](https://github.com/gohugoio/hugo/releases) monthly and review security releases promptly. Update version and checksums together. |
| Ruby | `.ruby-version` | Check [Ruby releases](https://www.ruby-lang.org/en/downloads/releases/) monthly; keep local Ruby within the same 4.0 series. |
| Bundler | `Gemfile.lock` and `ruby/setup-ruby` input | Check [Bundler releases](https://rubygems.org/gems/bundler) monthly and update both pins together. |
| Asciidoctor, Rouge, and Logger | `Gemfile` and committed `Gemfile.lock` | Dependabot checks Bundler weekly. Exact versions must change with the lock file. Logger is explicit because Asciidoctor requires it under Ruby 4. |
| PaperMod | Git submodule commit | Dependabot checks submodules weekly. Use the upstream development branch, which contains compatibility fixes newer than the v8.0 release. |
| GitHub Actions | Full commit SHA with version comment | Dependabot checks Actions weekly. Review major-version runner requirements before merging. |
| Medium Zoom | Version in `layouts/partials/extend_footer.html` | Check [official releases](https://github.com/francoischalifour/medium-zoom/releases) monthly; 1.1.0 is current. |
| D2 (required when authoring diagrams) | `.d2-version` | Check [official releases](https://github.com/d2lang/d2/releases) monthly and regenerate/review affected SVGs with the pinned version. |
| Pillow (optional OG image generation) | PEP 723 metadata and `scripts/og-image.py.lock` | Check [PyPI releases](https://pypi.org/project/Pillow/) monthly; update the exact pin and run `uv lock --script scripts/og-image.py`. |

The theme's bundled assets follow its submodule pin. Giscus, Google Fonts, and
PostHog are hosted services and do not have a site-managed package lock.

Historical utility pages and the slide deck retain their original static assets.
Those archival libraries are separate from the active Hugo/PaperMod toolchain;
see [ADR 0004](adr/0004-preserve-published-legacy-urls.md).

After any update, build the entire site, check existing routes against the previous
build, and inspect the home page, search, a post, product pages, and the workshop
on desktop and mobile. Keep dependency upgrades in a focused PR.

Optional maintenance tools require `just`, D2 from `.d2-version`, `uv`, and an
existing Python 3.10 or newer. Generate a single OG image with
`uv run --script --locked --no-python-downloads scripts/og-image.py "Title" output.png`,
or run `just og-all`.
The script uses an isolated locked environment and never installs a global package.


## D2 diagrams

Use D2 for technical diagrams. The source is `diagrams/<name>.d2`; the web
artifact is an SVG under `static/images/`. Commit both files. Use the version
in `.d2-version` and inspect the rendered diagram at desktop and phone widths.

Regenerate the local-agent stack diagram with its compact mobile padding:

```bash
d2 --theme 1 --pad 16 diagrams/beyond-ollama-stack.d2 static/images/beyond-ollama-stack.svg
```

Other diagrams use the theme and output path recorded in `justfile`. To rebuild
all diagrams with the pinned-version guard:

```bash
just diagrams
```

The recipe explicitly routes `when-claude-is-offline` and `beyond-ollama-stack`
to `static/images/`; other names currently go to
`static/images/workshops/cc-workshop/`. Add a blog-specific output mapping when
introducing another post diagram. Render one diagram during iteration and
check the diff after a full regeneration.

AsciiDoc resolves image paths relative to the configured `/images` directory:

```asciidoc
image::beyond-ollama-stack.svg[Description of the diagram and its relationships, width=640]
```

## Social and generated images

The `og-image.py` command above creates a deterministic text card. For an
illustrated hero or social card, use the image-generation skill requested by
the author. Preserve the original image and prompt outside the public build,
then export an optimized web asset. Technical diagrams still use D2.

Post social cards belong in `static/images/og/`. Set `cover.image` to
`images/og/<filename>` and provide `cover.alt` in the post's YAML front matter.
Export at 1200×630 and inspect a 600×315 preview. Use a new filename when
replacing a published image, then verify the rendered Open Graph and Twitter
image URLs after deployment. `just og-all` regenerates text cards in bulk;
do not use it to replace a selected illustrated cover.
