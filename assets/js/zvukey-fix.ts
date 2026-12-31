import { fixLayout, type RussianLayout } from "./zvukey-layouts";

function showChanges(result: HTMLElement, original: string, suggestion: string) {
  const before = original.split(" ");
  for (const [i, word] of suggestion.split(" ").entries()) {
    if (i) result.append(" ");
    if (word === before[i]) result.append(word);
    else {
      const change = document.createElement("ins");
      change.textContent = word;
      result.append(change);
    }
  }
}

export function quickFix() {
  const demo = document.querySelector<HTMLElement>("#fix-demo")!;
  const field = demo.querySelector<HTMLInputElement>("#fix-text")!;
  const label = field.labels![0];
  const layout = demo.querySelector<HTMLSelectElement>("#fix-layout")!;
  const status = demo.querySelector<HTMLElement>("#fix-status")!;
  const result = demo.querySelector<HTMLElement>("#fix-result")!;
  const action = demo.querySelector<HTMLButtonElement>("#fix-action")!;
  const example = demo.querySelector<HTMLButtonElement>("#fix-example")!;
  const word = example.querySelector("bdi")!;
  const hint = demo.querySelector<HTMLElement>("#fix-hint")!;
  const modes = [...demo.querySelectorAll<HTMLInputElement>('[name="fix"]')];
  let mode = modes.find(input => input.checked)!;
  let draft: string | undefined;
  let reverse = false;
  let applied = false;

  function render() {
    const sample = mode.value !== "layout";
    const map = layout.value as RussianLayout;
    const toRussian = layout.selectedOptions[0].dataset.example!;
    const toEnglish = fixLayout(map, "hello")!;
    const original = mode.dataset.original ?? draft ?? (reverse ? toEnglish : toRussian);
    const suggestion = mode.dataset.suggestion ?? fixLayout(map, original);
    const value = applied && suggestion ? suggestion : original;

    layout.labels![0].hidden = sample;
    layout.disabled = applied;
    example.hidden = sample || applied;
    word.textContent = reverse ? toRussian : toEnglish;
    word.lang = reverse ? "en" : "ru";
    field.readOnly = sample;
    field.lang = sample ? mode.value : /[а-яё]/i.test(value) ? "ru" : "en";
    result.lang = sample ? mode.value : field.lang === "en" ? "ru" : "en";
    label.textContent = applied ? label.dataset.applied! : sample ? label.dataset.sample! : label.dataset.field!;
    if (field.value !== value) field.value = value;
    hint.textContent = sample ? hint.dataset.preset! : value.length >= field.maxLength ? hint.dataset.limit! : hint.dataset.hint!;
    action.textContent = applied ? action.dataset.undo! : action.dataset.apply!;
    action.disabled = !suggestion;
    result.replaceChildren();
    if (!suggestion) {
      status.textContent = original.trim() ? status.dataset.unavailable! : status.dataset.empty!;
      return;
    }
    status.textContent = applied ? status.dataset.original! : status.dataset.preview!;
    if (applied) result.textContent = original;
    else showChanges(result, original, suggestion);
  }

  for (const input of modes) input.addEventListener("change", () => {
    mode = input;
    applied = false;
    render();
  });
  layout.addEventListener("change", render);
  example.addEventListener("click", () => {
    draft = undefined;
    reverse = !reverse;
    render();
  });
  field.addEventListener("input", () => {
    draft = field.value;
    reverse = /[а-яё]/i.test(draft);
    applied = false;
    render();
  });
  action.addEventListener("click", () => {
    applied = !applied;
    render();
  });
  render();
  document.getElementById("fix-fallback")!.hidden = true;
  demo.hidden = false;
}
