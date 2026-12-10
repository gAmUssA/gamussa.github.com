import test from 'node:test';
import assert from 'node:assert/strict';
import { EditorState } from '@codemirror/state';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { presentMarkdown } from '../assets/js/calliope-markdown.ts';
const state = doc => EditorState.create({ doc, extensions: [markdown({ base: markdownLanguage })] });

test('formatting hides markers without changing Markdown source', () => {
  const doc = '# A page\n\nKeep **this thought** and *these words*.';
  const editor = state(doc);
  const parts = presentMarkdown(editor, null);
  assert.equal(parts.filter(p => p.kind === 'hide').length, 5);
  assert.ok(parts.some(p => p.className === 'cl-md-strong'));
  assert.ok(parts.some(p => p.className === 'cl-md-em'));
  assert.equal(editor.doc.toString(), doc);
});
test('current line ghosts markers; entering an inline span reveals its source', () => {
  const editor = state('Keep **this thought**.\n\nNext line.');
  const nearby = presentMarkdown(editor, 1).filter(p => p.className === 'cl-md-ghost');
  assert.equal(nearby.length, 2);
  assert.equal(presentMarkdown(editor, 10).filter(p => p.className === 'cl-md-marker').length, 2);
  assert.equal(presentMarkdown(editor, editor.doc.length).filter(p => p.kind === 'hide').length, 2);
});
test('selection reveals markers so copying preserves source', () => {
  const editor = state('**bold** and *italic*');
  const parts = presentMarkdown(editor, 0, { from: 0, to: editor.doc.length });
  assert.equal(parts.filter(p => p.kind === 'hide').length, 0);
  assert.equal(parts.filter(p => p.className === 'cl-md-marker').length, 4);
});
test('Markdown inside code fences stays literal', () => {
  const editor = state('```md\n# Not a heading\n**not bold**\n- [ ] not a task\n```');
  assert.equal(presentMarkdown(editor, null).length, 0);
});
test('task widgets reflect source and leave the marker editable', () => {
  const editor = state('- [ ] First\n- [x] Second');
  const tasks = presentMarkdown(editor, null).filter(p => p.kind === 'task');
  assert.deepEqual(tasks.map(p => [p.checked, p.label]), [[false, 'First'], [true, 'Second']]);
  assert.equal(presentMarkdown(editor, 3).filter(p => p.kind === 'task').length, 1);
  const edited = editor.update({ changes: { from: 3, to: 4, insert: 'x' } }).state;
  assert.ok(presentMarkdown(edited, null).filter(p => p.kind === 'task').every(p => p.checked));
});
test('nested formatting and incomplete edits remain usable', () => {
  assert.doesNotThrow(() => presentMarkdown(state('**bold with *emphasis***'), 15));
  assert.equal(presentMarkdown(state('**unfinished'), null).filter(p => p.kind === 'hide').length, 0);
  assert.deepEqual(presentMarkdown(state(''), 0), []);
});
test('empty completed tasks and nested headings produce valid ranges', () => {
  const editor = state('- [x]\n\n> # A heading');
  for (const part of presentMarkdown(editor, null)) {
    if (part.kind === 'line') assert.equal(part.from, editor.doc.lineAt(part.from).from);
    else assert.ok(part.to > part.from);
  }
});

test('PRD reveals the whole active line even when the caret is outside its markers', () => {
  const editor = state('# A heading\n\nKeep **bold** and `code`.\n\n- [x] Completed task\n- [ ] Open task');
  for (const number of [1, 3, 5, 6]) {
    const line = editor.doc.line(number);
    for (const caret of [line.from, line.to]) {
      const parts = presentMarkdown(editor, caret, undefined, true);
      assert.deepEqual(parts.filter(p => p.from >= line.from && p.from <= line.to), [
        { from: line.from, to: line.from, kind: 'line', className: 'cl-md-source-line' },
      ]);
      assert.equal(parts.filter(p => p.kind === 'task').length, number >= 5 ? 1 : 2);
    }
  }
  const blurred = presentMarkdown(editor, null, undefined, true);
  assert.equal(blurred.filter(p => p.kind === 'task').length, 2);
  assert.ok(blurred.some(p => p.className === 'cl-md-done'));
  assert.ok(blurred.some(p => p.className === 'cl-md-strong'));
  assert.ok(!blurred.some(p => p.className === 'cl-md-source-line'));
});

test('PRD moving to another line restores task rendering without changing source', () => {
  const doc = '- [x] First\n- [ ] Second';
  const editor = state(doc);
  const first = presentMarkdown(editor, 10, undefined, true);
  assert.deepEqual(first.filter(p => p.kind === 'task').map(p => p.label), ['Second']);
  const second = presentMarkdown(editor, doc.length, undefined, true);
  assert.deepEqual(second.filter(p => p.kind === 'task').map(p => [p.label, p.checked]), [['First', true]]);
  assert.equal(editor.doc.toString(), doc);
});

test('PRD multiline formatting remains rendered outside the active source line', () => {
  const editor = state('**First line\nsecond line\nlast line**');
  const line = editor.doc.line(2);
  const parts = presentMarkdown(editor, line.from + 3, undefined, true);
  assert.equal(parts.filter(p => p.className === 'cl-md-strong').length, 2);
  assert.ok(parts.filter(p => p.kind !== 'line').every(p => p.to <= line.from || p.from >= line.to));
});

test('PRD bullets render away from the caret and expose source on selection', () => {
  const editor = state('- Save an article\n- Read it later');
  assert.equal(presentMarkdown(editor, null, undefined, true).filter(p => p.kind === 'bullet').length, 2);
  assert.equal(presentMarkdown(editor, 10, undefined, true).filter(p => p.kind === 'bullet').length, 1);
  const selection = { from: 0, to: editor.doc.length };
  assert.equal(presentMarkdown(editor, editor.doc.length, selection, true).filter(p => p.kind === 'bullet').length, 0);
});
