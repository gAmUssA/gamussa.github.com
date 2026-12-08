# Agent Rules <!-- tessl-managed -->

@.tessl/RULES.md follow the [instructions](.tessl/RULES.md)

## Repository workflow

This repository contains the Hugo source for [gamov.io](https://gamov.io/), Viktor Gamov's personal developer blog. Start with [README.md](README.md), [docs/toolchain.md](docs/toolchain.md), and the recipes in [justfile](justfile). Keep the Tessl import and managed antislop block intact when editing this file.

### Source and tooling

- Use the pinned Hugo Extended, Ruby, Bundler, and D2 versions. Read `.hugo-version`, `.ruby-version`, `Gemfile.lock`, and `.d2-version`; do not copy version numbers into these instructions.
- Install Ruby dependencies with `bundle install` using the committed lock file. Run Hugo through `bundle exec`; use `just check`, `just dev`, and `just build` for the standard workflow.
- Keep toolchain upgrades separate from content changes. Do not change pins just to match a globally installed executable.
- Blog posts live in `content/posts/`; workshops live in `content/workshops/`. Site configuration is in `hugo.toml`.
- Change templates in `layouts/` and styles in `assets/css/extended/`. Treat `themes/PaperMod/` as a pinned submodule; use local overrides for site changes.
- Commit authored sources and required static assets. Do not commit `public/`, rendering caches, dependency directories, credentials, or private author-profile files.
- Preserve published slugs, aliases, feeds, and archival static routes. Read [ADR 0004](docs/adr/0004-preserve-published-legacy-urls.md) before changing URL behavior or legacy assets.

### Posts and research

- Write new blog posts in AsciiDoc with YAML front matter, using `content/posts/YYYY-MM-DD-slug.adoc`. Preserve existing Markdown posts when maintaining them.
- Set the title, publication date, author, tags, stable slug, description, and cover metadata. Use `draft: true` while a post is not approved for publication; remove it or set it false when publishing.
- Use the installed `blog-writer` skill for writing and substantive revisions. Use Viktor's personal, casual voice for this blog; preserve his stated experience and distinguish it from measured results or proposed work.
- Complete the three prose-review passes: words and phrases; sentence structures and repeated series; voice and author-intent preservation. Run the skill's final sweep before publication and record dispositions for contextual findings.
- Use Tavily to research and confirm external facts. Prefer primary sources and link claims to their evidence. Report unavailable research tooling; do not invent verification.
- Benchmark screenshots must come from actual runs and have captions identifying the setup. Do not present generated illustrations as screenshots or benchmark evidence.
- Keep drafts, research notes, prompts, and review history in the author's chosen working location. Keep private identity paths and credentials out of the public repository; preserve working artifacts before cleanup.

### Diagrams and images

- Create technical diagrams with **D2**. Keep editable `.d2` sources in `diagrams/` and commit the rendered SVG alongside the source. Do not substitute Mermaid or image-model output for architecture and workflow diagrams.
- Use the pinned D2 version and the regeneration commands in [docs/toolchain.md](docs/toolchain.md#d2-diagrams). Add an explicit output mapping in `just diagrams` for each new blog diagram; unmatched names currently route to workshop assets.
- Render only the diagram being edited during iteration. Run the full diagram recipe only when all outputs need regeneration, then inspect the diff for unrelated changes.
- Embed diagrams with AsciiDoc `image::` and descriptive alt text. Check labels, arrow direction, and legibility at phone width; SVG must remain sharp when enlarged.
- Store screenshots and illustrations under `static/images/`, grouping related assets by post. Store social cards under `static/images/og/` and reference them through `cover.image` and `cover.alt`.
- Use a 1200×630 social-card export. Check the image at thumbnail size, verify its text, and use a new asset filename when replacing a published card.
- Use the image-generation skill the user requests. If its provider or credentials are unavailable, report the missing prerequisite; do not silently switch models or providers. Honor required paid-call approvals and keep credentials out of chat, files, and command arguments.
- For image-model work, preserve the original output and prompt in the author's working archive. Inspect the actual pixels before integrating the exported web asset.

### Validation and publishing

- Run `git diff --check` and the relevant checks for the changed files. Documentation-only changes need link/path and command checks; do not add unrelated application tests.
- Build content, template, style, and asset changes with `just build` or the equivalent pinned production command from the tooling doc.
- Inspect changed pages in a browser at desktop and phone widths. Check image loading, overflow, diagram/code readability, captions, and links. For shared layout changes, also inspect home, search, a post, product pages, and the workshop in both themes.
- For social-image changes, inspect rendered canonical, Open Graph, and Twitter metadata. A production build uses absolute `gamov.io` image URLs: serve or map those assets locally when reviewing unpublished images.
- Publish when the user requests it; do not repeatedly ask for permission already given. Use a feature branch and a PR targeting `main`, then follow the release workflow through CI, merge, deployment, and live verification.
- Inspect `.github/workflows/` for the checks actually configured. The site currently has a Hugo build/deploy workflow and no automated policy-review lane. Use the configured CI and direct validation; report absent review automation without waiting for nonexistent bot verdicts or claiming a review ran.
- Watch the PR build to completion. After merge, watch the deployment associated with the exact merge commit and verify the live page and new assets before reporting publication complete.
- Preserve unrelated working changes and locked, dirty, detached, or unmerged worktrees. Report such leftovers once; do not delete them to silence a hook.
- Investigate failing hooks directly and distinguish missing commands from failed checks. Keep repetitive hook output out of progress updates; report the cause and concrete fix or remaining blocker.

<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, code comments, or a pixel clone from a reference, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, UI, copy, or code comments: `antislop`: `.agents/skills/antislop/SKILL.md`
- Code comments: `antislop-code`: `.agents/skills/antislop-code/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.agents/skills/antislop-layoutmobile/SKILL.md`
- People: `antislop-human`: `.agents/skills/antislop-human/SKILL.md`
- Copy & text: `antislop-copywriting`: `.agents/skills/antislop-copywriting/SKILL.md`
- UI / visual: `antislop-ui`: `.agents/skills/antislop-ui/SKILL.md`
- Pixel clone or measured design spec: `antislop-pixel`: `.agents/skills/antislop-pixel/SKILL.md`
Before starting UI, web, copy, or code comment work, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice. For a task with no UI, copy, interface, or comment surface, do not load or apply antislop and do not ask the mode question.
Only an explicit choice of antislop during or after selects a session mode. A request to review, audit, or avoid file edits does not select a mode; read the global preference in that case. Another skill's mode does not select antislop's mode.
If the mode is unresolved, ask during/after and end the response; wait for the answer before any UI review, planning, or concept. For read-only tasks, put the active-mode notice only at the start of the final answer, never in progress messages. For editing tasks, announce before the first edit and omit it from the final answer.
To update antislop later: `npx antislop-ai --update`, or run `npx antislop-ai` and pick Overwrite them.
<!-- antislop:end -->
