import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fixLayout, hold, keyLegend, layouts, mapKey, positions, transliterate } from "../assets/js/zvukey-layouts.ts";
import { startTrace } from "../assets/js/zvukey-swipe.ts";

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

test("Fix Layout uses the same 26 letter pairs in both directions and keeps punctuation", () => {
  for (const [layout, greeting] of [["russian", "Ghbdtn"], ["yasherty", "Privet"], ["yaverty", "Priwet"]]) {
    assert.equal(fixLayout(layout, greeting + ",  42! 👩‍💻"), "Привет,  42! 👩‍💻");
    assert.equal(fixLayout(layout, "Привет!"), greeting + "!");
    assert.equal(fixLayout(layout, fixLayout(layout, "hello")), "hello");
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz";
    const russian = type(layout, alphabet);
    assert.equal(fixLayout(layout, alphabet), russian);
    assert.equal(fixLayout(layout, russian), alphabet);
    assert.equal(fixLayout(layout, "'.;[" + greeting + "]"), "'.;[Привет]");
  }
  assert.equal(fixLayout("russian", "руддщ"), "hello");
  assert.equal(fixLayout("yasherty", "sh"), "сч");
  assert.equal(fixLayout("russian", "a".repeat(240)), "ф".repeat(240));
});

test("Fix Layout skips mixed scripts, unmatched keys, literals and non-message text", () => {
  for (const text of ["", "  123!", "ё", "Ъ", "Привет hi", "café", "maKe", "ע", "е\u0308", "a".repeat(241),
    "hi@home", "example.com", "пример.рф", "https://site", "#tag", "foo_bar", "a\\b", "a=b", "{a}", "<hi>", "\x60code\x60", "a\u200b", "a\tb"]) {
    assert.equal(fixLayout("russian", text), undefined, text);
  }
  assert.equal(fixLayout("russian", "эх"), undefined);
  assert.equal(fixLayout("yaverty", "ш"), undefined);
  assert.equal(fixLayout("yasherty", "ш"), "w");
});

test("only Транслит pairs Latin faces with Cyrillic hints", () => {
  for (const layout of ["yasherty", "yaverty", "russian"]) {
    for (const [row, letters] of layouts[layout].rows.entries()) {
      for (const [column, face] of [...letters].entries()) {
        assert.deepEqual(keyLegend(layout, row, column), { face, lang: "ru", hint: undefined, alternate: hold[face] });
        assert.match(face, /^[а-я]$/u);
      }
    }
  }
  assert.equal(keyLegend("yasherty", 2, 3).face, "в");
  assert.equal(keyLegend("yaverty", 0, 1).face, "в");
  assert.deepEqual(keyLegend("translit", 1, 5), { face: "h", lang: "en", hint: "х", alternate: undefined });
  assert.equal(keyLegend("english", 0, 0).alternate, "1");
  assert.equal(keyLegend("english", 2, 6).hint, "/");
});

function translit(text) {
  let output = "";
  let active;
  for (const key of text) {
    const next = transliterate(key, output.at(-1), active);
    if (next?.previous) output = output.slice(0, -active.text.length);
    output += next?.text ?? key;
    active = next;
  }
  return output;
}

test("Транслит matches the iPhone lessons, including words with soft and hard signs", () => {
  assert.deepEqual(layouts.translit.rows, ["qwertyuiop", "asdfghjkl'", "zxcvbnm"]);
  assert.equal(translit(layouts.translit.example), "щука");
  assert.equal(translit("ya lyublyu tebya"), "я люблю тебя");
  assert.equal(translit("Shkola, zhuk!"), "Школа, жук!");
  assert.equal(translit("schyot schast'e pod''ezd"), "счёт счастье подъезд");
  assert.equal(translit("yozh chay russkiy khorosho my moy"), "ёж чай русский хорошо мы мой");
  assert.equal(translit("s h s.h sh ch SHCHUKA"), "с х с.х ш ч ЩУКА");
  assert.equal(translit("a b v g d e yo zh z i j k l m n o p r s t u f kh ts ch sh shch '' y ' eh yu ya").replaceAll(" ", ""),
    "абвгдеёжзийклмнопрстуфхцчшщъыьэюя");
});

test("Транслит preserves the first tap's case and only undoes the active combination", () => {
  let step;
  for (const key of "aShch") step = transliterate(key, step?.text.at(-1), step);
  for (const expected of ["Щ", "Шц", "Ш", "С"]) {
    assert.equal(step.text, expected);
    step = step.previous;
  }
  assert.equal(step, undefined);
  assert.equal(translit("shcX sH shch SHch"), "шцХ ш щ Щ");
  assert.equal(transliterate("y", "о").text, "й");
  assert.equal(transliterate("y", "м").text, "ы");
  assert.equal(transliterate("h", "с").text, "х");
});

test("the школа exercise accepts quick swipes but requires the turn at O and release near A", () => {
  const template = readFileSync("layouts/zvukey/list.html", "utf8");
  const route = template.match(/<polyline points="([^"]+)"/)[1].split(" ").map(pair => {
    const [x, y] = pair.split(",").map(Number);
    return { x, y };
  });
  const [s, h, k, o, l, a] = route;
  const stroke = (...path) => path.map(startTrace(route)).at(-1);
  assert.deepEqual(stroke(s), { distance: 0, done: false });
  assert.equal(stroke(s, h, k, o, l, a).done, true);
  assert.equal(stroke(s, k, o, l, { x: a.x + 14, y: a.y - 11 }).done, true);
  assert.equal(stroke(s, h, k, l, a).done, false);
  assert.equal(stroke(s, h, k, o, l, a, h).done, false);
  assert.equal(stroke(s, a).done, false);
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
      assert.equal(image, "/images/og/zvukey-fix-layout.png");
      assert.equal(software.image, "https://gamov.io" + image);
      assert.match(html, /<meta property="og:image:alt" content="[^"]*Ghbdtn[^"]*Привет/);
      assert.ok(html.includes(language === "en" ? "Two languages." : "Два языка."));
      assert.ok(html.includes(language === "en" ? "One keyboard." : "Одна клавиатура."));
      assert.ok(html.includes('href="#quick-fix"') && html.includes('id="quick-fix"'));
      assert.ok(html.includes('id="fix-action"') && html.includes('id="fix-layout"'));
      assert.ok(html.includes('id="fix-example"'));
      assert.match(html, /data-original="Дети играет в парк." data-suggestion="Дети играют в парке."/);
      assert.match(html, /data-original="They is late." data-suggestion="They are late."/);
      for (const [, layout, example] of html.matchAll(/<option value="(\w+)" data-example="([^"]+)"/g)) {
        assert.equal(fixLayout(layout, example), "Привет!");
      }
      assert.equal((html.match(/data-example="/g) ?? []).length, 3);
      assert.ok(html.includes('id="placement"'));
      assert.ok(html.includes('href="#whats-new"') && html.includes('id="whats-new"'));
      assert.match(html, language === "en" ? /TestFlight build&nbsp;20/ : /сборке&nbsp;20 в TestFlight/);
      assert.ok(html.includes(language === "en" ? "English only" : "Только английский"));
      assert.ok(html.includes(language === "en" ? "English once" : "Один раз на английском"));
      assert.ok(html.includes(language === "en" ? "Guided dictation test" : "Проверка диктовки"));
      assert.ok(html.includes(language === "en" ? "synthetic speech" : "синтезированная речь"));
      assert.ok(html.includes(language === "en" ? "GigaAM Dev in keyboard (experimental)" : "GigaAM Dev в клавиатуре (эксперимент)"));
      assert.ok(html.includes("iOS 26"));
      assert.ok(html.includes("Apple Speech") && html.includes("Parakeet V2"));
      for (const [model, size] of [["GigaAM Multilingual v2", 828], ["GigaAM Dev", 255], ["TinyASR Lite", 35], ["Rumble 2 Flash", 440]]) {
        const experimental = size === 35 || size === 440;
        const label = language === "en" ? "Experimental" : "Эксперимент";
        const term = model + (experimental ? " <small>" + label + "</small>" : "");
        assert.ok(html.includes("<dt>" + term + "</dt><dd>" + size + (language === "en" ? " MB" : " МБ") + "</dd>"));
      }
      assert.doesNotMatch(html, /TestFlight build(?: |&nbsp;)[34]\b|сборк[ае](?: |&nbsp;)[34] в TestFlight|small Cyrillic letters|В углу клавиши видна/iu);
      for (const [file, width, height] of [["placement-left-v20.png", 1284, 2778], ["check-" + language + "-v20.png", 750, 1334]]) {
        assert.ok(html.includes('src="/images/zvukey/' + file + '"'));
        const shot = readFileSync(join("static/images/zvukey", file));
        assert.deepEqual([shot.readUInt32BE(16), shot.readUInt32BE(20)], [width, height]);
      }
      const invitations = [...html.matchAll(/href="(https:\/\/testflight.apple.com\/join\/\w+)"/g)];
      assert.equal(invitations.length, 2);
      assert.equal(invitations[0][1], invitations[1][1]);
      assert.ok(html.includes('href="#swipe"'));
      assert.ok(html.includes('id="swipe"'));
      assert.ok(html.includes('id="show-swipe"'));
      assert.ok(html.includes('id="phrase-example"'));
      assert.ok(html.includes("shchuka") && html.includes("ya lyublyu tebya") && html.includes("школа"));
      assert.ok(html.includes(language === "en" ? "Try ZvuKey" : "Уроки ZvuKey"));
      assert.ok(html.includes(language === "en" ? "Report a problem" : "Сообщить о проблеме"));
      const swipe = html.match(/<img src="(\/images\/zvukey\/shkola-v3.png)"[^>]+width="(\d+)" height="(\d+)"/);
      assert.ok(swipe);
      const keys = readFileSync(join("static", swipe[1]));
      assert.deepEqual([keys.readUInt32BE(16), keys.readUInt32BE(20)], swipe.slice(2).map(Number));
      for (const layout of Object.keys(layouts)) {
        assert.ok(html.includes('name="layout" value="' + layout + '" data-tip="'));
      }
      assert.doesNotMatch(html, /ZgotmplZ|&lt;no value&gt;/);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
