import { layouts, keyLegend, mapKey, transliterate, type Composition, type Layout } from "./zvukey-layouts";
import { swipeLesson } from "./zvukey-swipe";
import { quickFix } from "./zvukey-fix";

function keyboard() {
  const demo = document.querySelector<HTMLElement>("#demo")!;
  const field = demo.querySelector<HTMLInputElement>("#phrase")!;
  const limit = demo.querySelector<HTMLElement>("#limit")!;
  const clear = demo.querySelector<HTMLButtonElement>("#clear")!;
  const split = demo.querySelector<HTMLButtonElement>("#split")!;
  const sample = demo.querySelector<HTMLButtonElement>("#example")!;
  const phraseSample = demo.querySelector<HTMLButtonElement>("#phrase-example")!;
  const board = demo.querySelector<HTMLElement>(".keys")!;
  const icons = document.querySelector<HTMLTemplateElement>("#key-icons")!.content;
  const choices = [...demo.querySelectorAll<HTMLInputElement>('[name="layout"]')];
  const announce = demo.querySelector<HTMLElement>("#announcement")!;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let layout: Layout;
  let shifted = false;
  let initial = true;
  let playback = 0;
  let playing: HTMLButtonElement | undefined;
  let active: { step: Composition; end: number } | undefined;
  let longPress = 0;
  let stacked = false;
  let gesture: {button: HTMLButtonElement, x: number, y: number, used: boolean} | undefined;

  function currentStep() {
    if (active && (active.end !== field.selectionStart || active.end !== field.selectionEnd ||
        !field.value.slice(0, active.end).endsWith(active.step.text))) active = undefined;
    return active?.step;
  }

  function preview(key: string) {
    if (layout !== "translit") return;
    const preceding = initial ? undefined : field.value.slice(0, field.selectionStart!).at(-1);
    return transliterate(key, preceding, currentStep());
  }

  function updateKeys() {
    board.querySelector('[data-key="shift"]')?.setAttribute("aria-pressed", String(shifted));
    for (const cap of board.querySelectorAll<HTMLButtonElement>("[data-face]")) {
      const face = cap.dataset.face!;
      const label = shifted ? face.toUpperCase() : face;
      cap.firstChild!.nodeValue = label;
      const small = cap.querySelector("small");
      if (!small) continue;
      const hint = cap.dataset.hint!;
      const output = preview(label)?.text.at(-1) ?? (shifted ? hint.toUpperCase() : hint);
      small.textContent = output;
    }
  }

  function refresh() {
    clear.disabled = !field.value;
    limit.hidden = field.value.length < field.maxLength;
    announce.textContent = limit.hidden ? field.value || field.placeholder : limit.textContent;
    updateKeys();
  }

  function stop() {
    clearTimeout(playback);
    if (!playing) return;
    playing.classList.remove("playing");
    playing.querySelector("span")!.textContent = playing.dataset.start!;
    playing = undefined;
  }

  function flash(key: string) {
    const cap = [...board.querySelectorAll<HTMLElement>("[data-key]")].find(cap => cap.dataset.key === key);
    if (!cap || reduceMotion.matches) return;
    cap.classList.add("hit");
    setTimeout(() => cap.classList.remove("hit"), 130);
  }

  function replace(text: string, remove: number, step?: Composition) {
    const start = initial ? 0 : field.selectionStart! - remove;
    const end = initial ? field.value.length : field.selectionEnd!;
    if (field.value.length + text.length - (end - start) > field.maxLength) return;
    initial = false;
    field.setRangeText(text, start, end, "end");
    active = step && { step, end: start + text.length };
    if (field.selectionEnd === field.value.length) field.scrollLeft = field.scrollWidth;
    shifted = false;
    refresh();
  }

  function insert(key: string) {
    const step = preview(key);
    replace(step?.text ?? key, step?.previous?.text.length ?? 0, step);
  }

  function erase() {
    const step = currentStep();
    if (step) return replace(step.previous?.text ?? "", step.text.length, step.previous);
    if (initial) field.setSelectionRange(field.value.length, field.value.length);
    initial = false;
    const end = field.selectionEnd!;
    let start = field.selectionStart!;
    if (start === end && start > 0) {
      const pieces = new Intl.Segmenter().segment(field.value);
      start = pieces.containing(start - 1)?.index ?? start - 1;
    }
    field.setRangeText("", start, end, "end");
    refresh();
  }

  function useKey(key: string) {
    stop();
    switch (key) {
      case "shift": shifted = !shifted; updateKeys(); return;
      case "backspace": erase(); return;
      case "next": changeLayout(1); return;
      case "space": insert(" "); return;
      default: insert(shifted ? key.toUpperCase() : key);
    }
  }

  function keycap(key: string, legend?: ReturnType<typeof keyLegend>) {
    const cap = document.createElement("button");
    cap.type = "button";
    cap.tabIndex = -1;
    cap.dataset.key = key;
    const icon = icons.querySelector('[data-icon="' + key + '"]');
    if (icon) {
      cap.setAttribute("aria-label", board.dataset[key]!);
      cap.append(icon.cloneNode(true));
    } else if (key === "space") {
      cap.textContent = layouts[layout].label;
      cap.setAttribute("aria-label", cap.textContent + ", " + board.dataset.space);
    } else if (legend) {
      cap.textContent = legend.face;
      cap.dataset.face = legend.face;
      cap.lang = legend.lang;
      if (legend.alternate) {
        cap.dataset.alternate = legend.alternate;
        cap.setAttribute("aria-keyshortcuts", "Shift+Enter");
        cap.title = "Shift + Enter → " + legend.alternate;
      }
      if (legend.hint) {
        cap.dataset.hint = legend.hint;
        const small = document.createElement("small");
        small.lang = layout === "translit" ? "ru" : "en";
        cap.append(small);
      }
    } else {
      cap.textContent = key;
    }
    return cap;
  }

  function render() {
    stop();
    const choice = choices.find(input => input.checked)!;
    if (layout !== choice.value) active = undefined;
    layout = choice.value as Layout;
    const { rows, example } = layouts[layout];
    demo.querySelector("#hint")!.textContent = choice.dataset.tip!;
    const sampleWord = sample.querySelector("bdi")!;
    sampleWord.textContent = example;
    sampleWord.lang = keyLegend(layout, 0, 0).lang;
    phraseSample.hidden = layout !== "translit";
    phraseSample.querySelector("bdi")!.textContent = "ya lyublyu tebya";
    board.replaceChildren();
    board.dataset.layout = layout;
    const halves = [document.createElement("div"), document.createElement("div")];
    function addRow(half: number, ...buttons: HTMLButtonElement[]) {
      const row = document.createElement("div");
      row.append(...buttons);
      halves[half].append(row);
    }
    for (const [i, row] of rows.entries()) {
      const caps = [...row].map((letter, j) => keycap(letter, keyLegend(layout, i, j)));
      if (i === 2) {
        caps.unshift(keycap("shift"));
        caps.push(keycap("backspace"));
      }
      const cut = Math.floor(caps.length / 2);
      addRow(0, ...caps.slice(0, cut));
      addRow(1, ...caps.slice(cut));
    }
    board.append(...halves);
    const separate = stacked || split.getAttribute("aria-pressed") === "true";
    board.classList.toggle("split", separate);
    if (separate) {
      addRow(0, keycap("next"), keycap(","), keycap("space"));
      addRow(1, keycap("space"), keycap("."), keycap("?"), keycap("!"));
    } else {
      const controls = document.createElement("div");
      controls.className = "controls";
      controls.append(keycap("next"), keycap(","), keycap("space"), keycap("."), keycap("?"), keycap("!"));
      board.append(controls);
    }
    board.querySelector("button")!.tabIndex = 0;
    shifted = false;
    updateKeys();
  }

  function changeLayout(direction: number) {
    const current = choices.findIndex(input => input.checked);
    const next = choices[(current + direction + choices.length) % choices.length];
    const focused = board.contains(document.activeElement);
    next.checked = true;
    render();
    announce.textContent = next.labels![0].textContent!;
    if (focused) board.querySelector<HTMLButtonElement>('[data-key="next"]')!.focus({preventScroll: true});
  }

  function playExample(button: HTMLButtonElement) {
    if (playing === button) return stop();
    stop();
    field.value = "";
    active = undefined;
    initial = false;
    shifted = false;
    const sequence = [...button.querySelector("bdi")!.textContent!];
    if (reduceMotion.matches) {
      for (const key of sequence) insert(mapKey(layout, key));
      return;
    }
    playing = button;
    button.classList.add("playing");
    button.querySelector("span")!.textContent = button.dataset.stop!;
    function next() {
      const letter = mapKey(layout, sequence.shift()!);
      flash(letter === " " ? "space" : letter);
      insert(letter);
      if (sequence.length) playback = window.setTimeout(next, 280);
      else stop();
    }
    next();
  }

  function endGesture() {
    clearTimeout(longPress);
    gesture = undefined;
  }

  board.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    const cap = (event.target as HTMLElement).closest("button");
    if (!cap) return;
    endGesture();
    stop();
    gesture = { button: cap, x: event.clientX, y: event.clientY, used: false };
    const alt = cap.dataset.alternate;
    if (alt) longPress = window.setTimeout(() => {
      if (!gesture) return;
      gesture.used = true;
      useKey(alt);
      flash(cap.dataset.key!);
    }, 450);
    if (cap.dataset.key === "space") cap.setPointerCapture(event.pointerId);
  });
  board.addEventListener("pointermove", event => {
    if (!gesture || !event.isPrimary) return;
    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 12) clearTimeout(longPress);
  });
  board.addEventListener("pointerup", event => {
    if (!gesture || !event.isPrimary) return;
    clearTimeout(longPress);
    const distance = event.clientX - gesture.x;
    if (gesture.button.dataset.key === "space" && Math.abs(distance) > 28) {
      gesture.used = true;
      changeLayout(distance < 0 ? 1 : -1);
    }
  });
  board.addEventListener("pointercancel", endGesture);
  board.addEventListener("click", event => {
    const cap = (event.target as HTMLElement).closest("button");
    if (cap && !(gesture?.used && gesture.button === cap && event.detail)) useKey(cap.dataset.key!);
    endGesture();
  });
  board.addEventListener("keydown", event => {
    const current = event.target as HTMLButtonElement;
    const alt = current.dataset.alternate;
    if (alt && event.key === "Enter" && event.shiftKey) {
      event.preventDefault();
      useKey(alt);
      return;
    }
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const box = current.getBoundingClientRect();
    const horizontal = ["ArrowLeft", "ArrowRight"].includes(event.key);
    const sign = ["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 1;
    let nearest = current;
    let best = Infinity;
    for (const cap of board.querySelectorAll("button")) {
      const rect = cap.getBoundingClientRect();
      const x = rect.x - box.x + (rect.width - box.width) / 2;
      const y = rect.y - box.y;
      if ((horizontal ? x : y) * sign <= 0 || (horizontal && y !== 0)) continue;
      const distance = horizontal ? Math.abs(x) : 4 * Math.abs(y) + Math.abs(x);
      if (distance < best) {
        best = distance;
        nearest = cap;
      }
    }
    current.tabIndex = -1;
    nearest.tabIndex = 0;
    nearest.focus();
  });

  field.addEventListener("focus", () => {
    stop();
    if (initial) field.select();
  });
  field.addEventListener("input", () => {
    active = undefined;
    initial = false;
    stop();
    refresh();
  });
  field.addEventListener("selectionchange", () => {
    if (layout === "translit") updateKeys();
  });
  field.addEventListener("keydown", event => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") {
      field.blur();
      return;
    }
    if (event.key.length !== 1) {
      if (event.key === "Backspace") {
        flash("backspace");
        if (currentStep()) {
          event.preventDefault();
          erase();
        }
      }
      return;
    }
    event.preventDefault();
    stop();
    const key = mapKey(layout, event.key);
    flash(key === " " ? "space" : key.toLowerCase());
    insert(event.shiftKey || shifted ? key.toUpperCase() : key);
  });
  clear.addEventListener("click", () => {
    stop();
    initial = false;
    field.value = "";
    active = undefined;
    shifted = false;
    refresh();
    field.focus({preventScroll: true});
  });
  split.addEventListener("click", () => {
    split.setAttribute("aria-pressed", String(split.getAttribute("aria-pressed") !== "true"));
    render();
  });
  for (const button of [sample, phraseSample]) button.addEventListener("click", () => playExample(button));
  for (const choice of choices) choice.addEventListener("change", render);
  demo.hidden = false;
  stacked = !split.offsetWidth;
  render();
  new ResizeObserver(() => {
    if (stacked === !split.offsetWidth) return;
    stacked = !split.offsetWidth;
    render();
  }).observe(demo.querySelector("fieldset")!);
  document.getElementById("fallback")!.hidden = true;
}

function recording() {
  const video = document.querySelector("video")!;
  const play = document.querySelector<HTMLButtonElement>("#watch")!;
  const download = document.querySelector<HTMLElement>(".video-download")!;
  if (!video.canPlayType("video/mp4")) return;
  function update() {
    play.classList.toggle("playing", !video.paused);
    play.querySelector("span")!.textContent = video.paused ? play.dataset.play! : play.dataset.pause!;
  }
  video.controls = false;
  play.hidden = false;
  download.hidden = true;
  video.addEventListener("play", update);
  video.addEventListener("pause", update);
  play.addEventListener("click", async () => {
    if (!video.paused) return video.pause();
    try {
      await video.play();
    } catch {
      video.controls = true;
      play.hidden = true;
      download.hidden = false;
    }
  });
}

keyboard();
quickFix();
recording();
swipeLesson();
