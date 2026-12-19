import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";

const root = mkdtempSync(join(tmpdir(), "gamov-projects-"));
const output = join(root, "public");
const page = (slug) => readFileSync(join(output, "projects", slug, "index.html"), "utf8");

after(() => rmSync(root, { recursive: true, force: true }));

before(() => {
  const content = join(root, "content");
  cpSync("content/projects", join(content, "projects"), { recursive: true });
  mkdirSync(join(root, "static"));
  execFileSync("bundle", [
    "exec", "hugo", "--noBuildLock", "--contentDir", content,
    "--destination", output, "--cacheDir", join(root, "cache"),
  ], {
    env: { ...process.env, HUGO_STATICDIR: join(root, "static") },
    stdio: "pipe",
  });
});

test("project cards and detail pages link to the same products and downloads", () => {
  const list = page("");
  assert.ok(list.includes('href="https://github.com/gAmUssA"'), "Missing GitHub profile");

  const destinations = {
    zvukey: ["https://gamov.io/zvukey/", "https://github.com/gAmUssA/ZvuKey"],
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
    "sql-selectstar-stream": ["https://sql.selectstar.stream/", "https://github.com/gAmUssA/flink-sql-playground"],
    "selectstar-stream": ["https://selectstar.stream/", "https://github.com/gAmUssA/flink-stream-table-animated"],
    "ai-assisted-engineering": ["https://ai-assisted.engineering/", "https://github.com/gAmUssA/ai-assisted-engineering"],
    "cp-testcontainers": ["https://github.com/testcontainers-all-things-kafka/cp-testcontainers"],
  };
  for (const [slug, urls] of Object.entries(destinations)) {
    assert.ok(list.includes(`href="/projects/${slug}/"`), `Missing local link to ${slug}`);
    const detail = page(slug);
    for (const url of urls) {
      const href = `href="${url}"`;
      assert.ok(list.includes(href), `Missing ${url} on the projects page`);
      assert.ok(detail.includes(href), `Missing ${url} on /projects/${slug}/`);
    }
  }
});

test("search and page titles describe the tools while cards keep short names", () => {
  const index = JSON.parse(readFileSync(join(output, "index.json"), "utf8"));
  for (const [slug, name, title] of [
    ["calliope-md", "Calliope", "Calliope Markdown Editor for VS Code"],
    ["vibekey-driver", "VibeKey Driver", "VibeKey Driver for macOS"],
  ]) {
    assert.ok(page("").includes(`>${name}</h2>`));
    assert.ok(page(slug).includes(`<title>${title} | Viktor Gamov</title>`));
    assert.equal(index.find(p => p.permalink.endsWith(`/projects/${slug}/`))?.title, title);
  }
});

test("the Projects feed has real publication dates and the sitemap has modification dates", () => {
  const feed = readFileSync(join(output, "projects/index.xml"), "utf8");
  const dates = [...feed.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)];
  assert.equal(dates.length, (feed.match(/<item>/g) ?? []).length);
  assert.ok(dates.length >= 13);
  for (const [, date] of dates) assert.ok(Date.parse(date) >= Date.UTC(2026, 3, 23), date);
  const sitemap = readFileSync(join(output, "sitemap.xml"), "utf8");
  const entries = sitemap.split("</url>").filter(entry => entry.includes("/projects/"));
  assert.equal(entries.length, dates.length + 1, "Expected all projects and the projects index");
  for (const entry of entries) {
    assert.match(entry, /<lastmod>20\d\d-/);
  }
});

test("project pages describe apps, code and learning resources separately from blog posts", () => {
  for (const [slug, type] of Object.entries({
    zvukey: "SoftwareApplication",
    "talk-dirty-to-me": "SoftwareApplication",
    "delta-shift": "SoftwareApplication",
    "calliope-md": "SoftwareApplication",
    "vibekey-driver": "SoftwareApplication",
    cueglass: "SoftwareApplication",
    tempus: "SoftwareApplication",
    koima: "SoftwareApplication",
    timemytalk: "WebApplication",
    "iron-trainer": "WebApplication",
    "sql-selectstar-stream": "WebApplication",
    "selectstar-stream": "LearningResource",
    "ai-assisted-engineering": "WebSite",
    "cp-testcontainers": "SoftwareSourceCode",
  })) {
    const html = page(slug);
    assert.ok(html.includes('<meta property="og:type" content="website">'));
    assert.ok(!html.includes('property="article:'));
    const scripts = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
    const data = Array.from(scripts, match => JSON.parse(match[1]));
    assert.deepEqual(data.map(item => item["@type"]), ["BreadcrumbList", "WebPage"]);
    const { mainEntity, url, datePublished, dateModified } = data[1];
    assert.equal(url, `https://gamov.io/projects/${slug}/`);
    assert.equal(mainEntity["@type"], type);
    assert.ok(Date.parse(dateModified) >= Date.parse(datePublished));
    if (slug === "calliope-md") {
      assert.equal(datePublished.slice(0, 10), "2026-04-23");
      assert.equal(mainEntity.url, "https://gamov.io/calliope/");
      assert.match(mainEntity.installUrl, /marketplace\.visualstudio\.com/);
    }
    if (slug === "vibekey-driver") {
      assert.equal(datePublished.slice(0, 10), "2026-12-17");
      assert.equal(mainEntity.operatingSystem, "macOS");
    }
    if (type === "SoftwareSourceCode") assert.match(mainEntity.codeRepository, /\/cp-testcontainers$/);
  }
});
