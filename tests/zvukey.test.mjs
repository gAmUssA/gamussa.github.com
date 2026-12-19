import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { hold, layouts, mapKey, positions } from "../assets/js/zvukey-layouts.ts";

function type(layout, text) {
  return [...text].map(letter => mapKey(layout, letter)).join("");
}

test("ZvuKey keeps every Cyrillic letter reachable on both phonetic layouts and ЙЦУКЕН", () => {
  const alphabet = [..."абвгдеёжзийклмнопрстуфхцчшщъыьэюя"].sort();
  for (const layout of ["yasherty", "yaverty", "russian"]) {
    const keys = type(layout, positions.join(""));
    assert.deepEqual([...keys, hold.е, hold.ь].sort(), alphabet);
    assert.equal(type(layout, layouts[layout].example), "привет");
    assert.equal(type(layout, "1! Привет"), "1! Привет");
  }
});

test("phonetic typing preserves case and uses different positions for В", () => {
  assert.equal(type("yasherty", "QWERTY Privet!"), "ЯШЕРТЫ Привет!");
  assert.equal(type("yaverty", "QWERTY Priwet!"), "ЯВЕРТЫ Привет!");
  assert.equal(type("russian", "QWERTY Ghbdtn!"), "ЙЦУКЕН Привет!");
  assert.equal(type("english", "QWERTY Hello, world."), "QWERTY Hello, world.");
  assert.equal(mapKey("yasherty", "Backspace"), "Backspace");
});

test("the two ZvuKey pages have localised metadata, controls and a shared invitation", () => {
  const temp = mkdtempSync(join(tmpdir(), "gamov-zvukey-"));
  try {
    const content = join(temp, "content");
    cpSync("content/zvukey", join(content, "zvukey"), { recursive: true });
    mkdirSync(join(temp, "static"));
    execFileSync("bundle", [
      "exec", "hugo", "--noBuildLock", "--contentDir", content,
      "--destination", join(temp, "public"), "--cacheDir", join(temp, "cache"),
    ], {
      env: { ...process.env, HUGO_STATICDIR: join(temp, "static") },
      stdio: "pipe",
    });
    for (const [language, path] of [["en", "zvukey/"], ["ru", "zvukey/ru/"]]) {
      const html = readFileSync(join(temp, "public", path, "index.html"), "utf8");
      assert.ok(html.includes('<html lang="' + language + '">'));
      assert.ok(html.includes('rel="canonical" href="https://gamov.io/' + path + '"'));
      assert.ok(html.includes('hreflang="ru" href="https://gamov.io/zvukey/ru/"'));
      assert.ok(html.includes('hreflang="en" href="https://gamov.io/zvukey/"'));
      const image = html.match(/property="og:image" content="https:\/\/gamov\.io(\/images\/og\/[^"]+)"/)?.[1];
      assert.ok(image);
      const png = readFileSync(join("static", image));
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
      assert.ok(html.includes('name="twitter:image" content="https://gamov.io' + image + '"'));
      const software = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      assert.equal(software["@type"], "SoftwareApplication");
      assert.equal(software.url, "https://gamov.io/" + path);
      const invitations = [...html.matchAll(/href="(https:\/\/testflight.apple.com\/join\/\w+)"/g)];
      assert.equal(invitations.length, 2);
      assert.equal(invitations[0][1], invitations[1][1]);
      for (const layout of Object.keys(layouts)) {
        assert.ok(html.includes('name="layout" value="' + layout + '" data-tip="'));
      }
      assert.doesNotMatch(html, /ZgotmplZ|&lt;no value&gt;/);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
