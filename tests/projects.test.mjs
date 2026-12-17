import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

test("project cards and detail pages link to the same products and downloads", (t) => {
  const root = mkdtempSync(join(tmpdir(), "gamov-projects-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const content = join(root, "content");
  const output = join(root, "public");
  cpSync("content/projects", join(content, "projects"), { recursive: true });
  mkdirSync(join(root, "static"));
  execFileSync("bundle", [
    "exec", "hugo", "--noBuildLock", "--contentDir", content,
    "--destination", output, "--cacheDir", join(root, "cache"),
  ], {
    env: { ...process.env, HUGO_STATICDIR: join(root, "static") },
    stdio: "pipe",
  });

  const page = (slug) => readFileSync(join(output, "projects", slug, "index.html"), "utf8");
  const list = page("");
  assert.ok(list.includes('href="https://github.com/gAmUssA"'), "Missing GitHub profile");
  assert.ok(list.includes('href="/projects/cp-testcontainers/"'), "Missing local project fallback");

  const destinations = {
    "talk-dirty-to-me": [
      "https://gamov.io/talk-dirty-to-me/",
      "https://github.com/gAmUssA/talk-dirty-to-me",
    ],
    "delta-shift": ["https://gamov.io/delta-shift/"],
    "calliope-md": [
      "https://gamov.io/calliope/",
      "https://github.com/gAmUssA/calliope-md",
      "https://marketplace.visualstudio.com/items?itemName=vikgamov.calliope-md",
    ],
    "vibekey-driver": ["https://github.com/gAmUssA/vibekey-driver/"],
    cueglass: ["https://gamov.io/cueglass/", "https://github.com/gAmUssA/CueGlass"],
    tempus: ["https://gamov.io/tempus/", "https://apps.apple.com/us/app/tempus-world-clock/id6757654219"],
    koima: ["https://gamov.io/koima/", "https://apps.apple.com/us/app/koima/id6790511430"],
    timemytalk: ["https://timemytalk.app/", "https://github.com/gAmUssA/timemytalk-web"],
    "iron-trainer": ["https://irontrainer.app/", "https://github.com/gAmUssA/iron-trainer"],
    "cp-testcontainers": ["https://github.com/testcontainers-all-things-kafka/cp-testcontainers"],
  };
  for (const [slug, urls] of Object.entries(destinations)) {
    const detail = page(slug);
    for (const url of urls) {
      const href = `href="${url}"`;
      assert.ok(list.includes(href), `Missing ${url} on the projects page`);
      assert.ok(detail.includes(href), `Missing ${url} on /projects/${slug}/`);
    }
  }
});
