import { Annotation, EditorState, Facet, StateEffect, StateField, Transaction } from '@codemirror/state';
import { Decoration, type DecorationSet, EditorView, keymap, ViewPlugin, type ViewUpdate, WidgetType } from '@codemirror/view';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { syntaxTree } from '@codemirror/language';
import { presentMarkdown, sample as writingSample } from './calliope-markdown';

const revealActiveLine = Facet.define<boolean, boolean>({ combine: values => values.some(Boolean) });
const tourChange = Annotation.define<boolean>();
const moveTourCaret = StateEffect.define<number | null>();
const tourCaret = StateField.define<number | null>({
  create: () => null,
  update(value, transaction) {
    if (transaction.docChanged && !transaction.annotation(tourChange)) return null;
    for (const effect of transaction.effects) if (effect.is(moveTourCaret)) value = effect.value;
    return value;
  },
});

class Task extends WidgetType {
  constructor(readonly position: number, readonly checked: boolean, readonly label: string) { super(); }
  eq(other: Task) { return other.position === this.position && other.checked === this.checked && other.label === this.label; }
  toDOM(view: EditorView) {
    const label = document.createElement('label');
    label.className = 'cl-md-task-wrap';
    label.dataset.position = String(this.position);
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.className = 'cl-md-task';
    input.dataset.position = String(this.position);
    input.checked = this.checked;
    input.setAttribute('aria-label', this.label);
    input.addEventListener('change', () => {
      const focused = document.activeElement === input;
      view.dispatch({ changes: { from: this.position + 1, to: this.position + 2, insert: input.checked ? 'x' : ' ' }, userEvent: 'input' });
      if (focused) view.dom.querySelector<HTMLInputElement>(`.cl-md-task[data-position="${this.position}"]`)?.focus({ preventScroll: true });
    });
    label.append(input);
    return label;
  }
  updateDOM(dom: HTMLElement) {
    if (Number(dom.dataset.position) !== this.position) return false;
    const input = dom.querySelector('input');
    if (!input) return false;
    input.checked = this.checked;
    input.setAttribute('aria-label', this.label);
    return true;
  }
  ignoreEvent() { return true; }
}
class Bullet extends WidgetType {
  toDOM() {
    const bullet = document.createElement('span');
    bullet.textContent = '•';
    bullet.setAttribute('aria-hidden', 'true');
    return bullet;
  }
}
class TourCaret extends WidgetType {
  toDOM() { const el = document.createElement('span'); el.className = 'cl-tour-caret'; el.setAttribute('aria-hidden', 'true'); return el; }
}
function decorate(view: EditorView): DecorationSet {
  const virtual = view.state.field(tourCaret);
  const caret = view.hasFocus ? view.state.selection.main.head : virtual;
  const selection = view.hasFocus ? view.state.selection.main : { from: 0, to: 0 };
  const decorations = presentMarkdown(view.state, caret, selection, view.state.facet(revealActiveLine)).map(part => {
    if (part.kind === 'line') return Decoration.line({ class: part.className }).range(part.from);
    if (part.kind === 'hide') return Decoration.replace({}).range(part.from, part.to);
    if (part.kind === 'bullet') return Decoration.replace({ widget: new Bullet() }).range(part.from, part.to);
    if (part.kind === 'task') return Decoration.replace({ widget: new Task(part.from, !!part.checked, part.label ?? 'Task') }).range(part.from, part.to);
    return Decoration.mark({ class: part.className }).range(part.from, part.to);
  });
  if (virtual !== null && !view.hasFocus) decorations.push(Decoration.widget({ widget: new TourCaret(), side: 1 }).range(virtual));
  return Decoration.set(decorations, true);
}
const inlineFormatting = ViewPlugin.fromClass(class {
  decorations: DecorationSet;
  constructor(view: EditorView) { this.decorations = decorate(view); }
  update(update: ViewUpdate) {
    if (update.docChanged || update.selectionSet || update.focusChanged || update.viewportChanged || syntaxTree(update.startState) !== syntaxTree(update.state) || update.transactions.some(t => t.effects.some(e => e.is(moveTourCaret)))) this.decorations = decorate(update.view);
  }
}, { decorations: plugin => plugin.decorations });

function mountExample(editorId: string, controlsId: string, helpId: string, sample: string, tour: 'writing' | 'tasks') {
  const host = document.getElementById(editorId);
  const fallback = document.getElementById(`${editorId}-fallback`);
  const controls = document.getElementById(controlsId);
  const replay = controls?.querySelector<HTMLButtonElement>('[data-demo-replay]');
  const pause = controls?.querySelector<HTMLButtonElement>('[data-demo-pause]');
  const reset = controls?.querySelector<HTMLButtonElement>('[data-demo-reset]');
  const status = controls?.querySelector<HTMLElement>('[role="status"]');
  if (!host || !controls || !replay || !pause || !reset || !status) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let timer: ReturnType<typeof setTimeout> | undefined;
  let steps: { delay: number; run: () => void }[] = [];
  let playing = false;
  let dirty = false;
  let interacted = false;
  const say = (message: string) => { if (status.textContent !== message) status.textContent = message; };
  const syncControls = () => {
    replay.disabled = dirty;
    replay.title = dirty ? 'Reset the example to replay the animation.' : '';
    replay.hidden = reducedMotion.matches || playing || steps.length > 0;
    pause.hidden = steps.length === 0;
    pause.setAttribute('aria-label', playing ? 'Pause animation' : 'Resume animation');
    pause.title = playing ? 'Pause animation' : 'Resume animation';
    const pauseIcon = pause.querySelector<HTMLElement>('[data-pause-icon]');
    const pauseLabel = pause.querySelector<HTMLElement>('[data-pause-label]');
    if (pauseIcon) pauseIcon.textContent = playing ? 'Ⅱ' : '▶';
    if (pauseLabel) pauseLabel.textContent = playing ? 'Pause' : 'Resume';
  };
  const extensions = [
    markdown({ base: markdownLanguage, completeHTMLTags: false, pasteURLAsLink: false }),
    history(), keymap.of([...defaultKeymap, ...historyKeymap]),
    EditorView.lineWrapping, tourCaret, inlineFormatting, revealActiveLine.of(true), EditorState.readOnly.of(tour === 'writing'),
    EditorView.contentAttributes.of({ 'aria-label': tour === 'tasks' ? 'Edit the reading-list specification in Markdown' : 'Explore formatted Markdown by clicking each line', 'aria-describedby': helpId, spellcheck: 'false' }),
    EditorView.updateListener.of(update => {
      if (update.docChanged && update.transactions.some(t => !t.annotation(tourChange))) {
        clearTimeout(timer);
        steps = [];
        playing = false;
        interacted = true;
        dirty = true;
        syncControls();
        say('Your draft. Reset the example to replay the animation.');
      }
    }),
  ];
  const view = new EditorView({ parent: host, state: EditorState.create({ doc: sample, extensions }) });
  if (fallback) fallback.hidden = true;
  controls.hidden = false;
  host.hidden = false;
  const stop = () => {
    clearTimeout(timer);
    steps = [];
    playing = false;
    view.dispatch({ effects: moveTourCaret.of(null), annotations: tourChange.of(true) });
    syncControls();
  };
  const takeOver = () => {
    interacted = true;
    stop();
    if (!dirty) say(tour === 'writing' ? 'Click a line to reveal its Markdown. The sample is read-only.' : 'Click into a sentence. The Markdown follows your cursor.');
  };
  host.addEventListener('pointerdown', takeOver, true);
  host.addEventListener('keydown', takeOver, true);
  host.addEventListener('focusin', takeOver);
  const advance = () => {
    const step = steps[0];
    if (!step) { stop(); say(tour === 'writing' ? 'Click a line to reveal its Markdown. The sample is read-only.' : 'Your turn. Click anywhere in the page and write.'); return; }
    timer = setTimeout(() => { steps.shift(); step.run(); advance(); }, step.delay);
  };
  const animate = () => {
    if (dirty || reducedMotion.matches) return;
    stop();
    if (tour === 'tasks') {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: sample }, annotations: [tourChange.of(true), Transaction.addToHistory.of(false)] });
      say('Check a finished task in the document. Click anywhere to take over.');
      const tasks = Array.from(sample.matchAll(/^- \[ \]/gm)).slice(0, 2);
      steps = tasks.flatMap(task => {
        const position = task.index + 3;
        return [
          { delay: 450, run: () => view.dispatch({ effects: moveTourCaret.of(position), annotations: tourChange.of(true) }) },
          { delay: 450, run: () => view.dispatch({ changes: { from: position, to: position + 1, insert: 'x' }, effects: moveTourCaret.of(null), annotations: [tourChange.of(true), Transaction.addToHistory.of(false)] }) },
        ];
      });
      steps.push({ delay: 400, run: () => {} });
      playing = true;
      syncControls();
      advance();
      return;
    }
    const phrase = '**a thought worth keeping**';
    const from = sample.indexOf(phrase);
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: sample.replace(phrase, '') }, effects: moveTourCaret.of(from), annotations: [tourChange.of(true), Transaction.addToHistory.of(false)] });
    say('Watch the Markdown become part of the sentence. Click a line to explore the source.');
    steps = [{ delay: 500, run: () => {} }, ...Array.from(phrase, (character, index) => ({ delay: 65, run: () => {
      view.dispatch({ changes: { from: from + index, insert: character }, effects: moveTourCaret.of(from + index + 1), annotations: [tourChange.of(true), Transaction.addToHistory.of(false)] });
    } })), { delay: 650, run: () => {
      view.dispatch({ effects: moveTourCaret.of(view.state.doc.line(5).from), annotations: tourChange.of(true) });
      say('Move to the next line. The formatting stays; the markers step away.');
    } }, { delay: 700, run: () => {} }];
    playing = true;
    syncControls();
    advance();
  };
  replay.addEventListener('click', () => { interacted = true; animate(); });
  pause.addEventListener('click', () => {
    interacted = true;
    if (playing) { clearTimeout(timer); playing = false; say('Animation paused. You can edit the page at any time.'); }
    else { playing = true; advance(); }
    syncControls();
  });
  reset.addEventListener('click', () => {
    interacted = true;
    stop();
    view.setState(EditorState.create({ doc: sample, extensions }));
    dirty = false;
    syncControls();
    say('Example reset. Click into a sentence and make it yours.');
  });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stop(); syncControls(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) { stop(); say('Click anywhere in the page and write.'); } });
  syncControls();
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      if (!interacted && !reducedMotion.matches) animate();
    }
  }, { threshold: .35 });
  observer.observe(tour === 'tasks' ? host.querySelector('.cl-md-task-line') ?? host : host);
}

mountExample('calliope-editor', 'calliope-demo-controls', 'calliope-demo-help', writingSample, 'writing');
const specification = document.querySelector('#calliope-prd-editor-fallback code')?.textContent;
if (specification) mountExample('calliope-prd-editor', 'calliope-prd-controls', 'calliope-prd-help', specification, 'tasks');

const diagram = document.getElementById('calliope-diagram-image');
const diagramSource = document.getElementById('calliope-diagram-source');
if (diagram instanceof HTMLImageElement && diagramSource instanceof HTMLElement) {
  const surface = diagram.parentElement;
  const reveal = () => {
    diagram.hidden = true;
    diagramSource.hidden = false;
    diagramSource.focus();
  };
  const restore = () => {
    diagramSource.hidden = true;
    diagram.hidden = false;
  };
  diagram.addEventListener('click', reveal);
  diagram.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); reveal(); }
  });
  diagramSource.addEventListener('blur', restore);
  surface?.addEventListener('pointerdown', event => {
    if (diagramSource.hidden || surface.contains(event.target as Node)) return;
    restore();
  });
  surface?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !diagramSource.hidden) { restore(); diagram.focus(); }
  });
}
