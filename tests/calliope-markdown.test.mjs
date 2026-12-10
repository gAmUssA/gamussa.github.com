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
