const system = matchMedia("(prefers-color-scheme: dark)");
const storageKey = "zvukey-theme";
let dark = system.matches;
let manual = false;
try {
  const saved = localStorage.getItem(storageKey);
  manual = saved === "light" || saved === "dark";
  if (manual) dark = saved === "dark";
} catch {}

function update() {
  const root = document.documentElement;
  root.dataset.theme = dark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#191918" : "#f8f7f4");
  document.querySelector("#theme")?.setAttribute("aria-pressed", String(dark));
}

update();
system.addEventListener("change", event => {
  if (manual) return;
  dark = event.matches;
  update();
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector<HTMLButtonElement>("#theme")!;
  toggle.hidden = false;
  update();
  toggle.addEventListener("click", () => {
    dark = !dark;
    manual = true;
    update();
    try {
      localStorage.setItem(storageKey, document.documentElement.dataset.theme!);
    } catch {}
  });
});

export {};
