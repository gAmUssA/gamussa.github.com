import { type EditorState } from '@codemirror/state';
import { ensureSyntaxTree, syntaxTree } from '@codemirror/language';

export const sample = '# A place to start\n\nWrite a sentence. Keep **a thought worth keeping**.\n\nLet *the words* find their shape.\n\n- [ ] Follow the thought\n- [x] Leave room for a second draft\n\n> The rest can follow.';
export type Presentation = { from: number; to: number; kind: 'line' | 'mark' | 'hide' | 'task' | 'bullet'; className?: string; checked?: boolean; label?: string };

export function presentMarkdown(state: EditorState, caret: number | null, selection = { from: 0, to: 0 }, revealActiveLine = false): Presentation[] {
  const result: Presentation[] = [];
  const tree = ensureSyntaxTree(state, state.doc.length, 40) ?? syntaxTree(state);
  const activeLine = caret === null ? null : state.doc.lineAt(caret).number;
  const selected = (from: number, to: number) => selection.from !== selection.to && selection.from < to && selection.to > from;
  const marker = (from: number, to: number, ownerFrom: number, ownerTo: number) => {
    const raw = selected(ownerFrom, ownerTo) || (caret !== null && caret >= ownerFrom && caret <= ownerTo);
    const nearby = activeLine === state.doc.lineAt(from).number;
    result.push({ from, to, kind: raw || nearby ? 'mark' : 'hide', className: raw ? 'cl-md-marker' : 'cl-md-ghost' });
  };
  tree.iterate({ enter(node) {
    const { name, from, to } = node;
    if (name === 'FencedCode' || name === 'CodeBlock' || name === 'HTMLBlock') return false;
    if (/^ATXHeading[1-6]$/.test(name)) {
      const start = state.doc.lineAt(from).from;
      result.push({ from: start, to: start, kind: 'line', className: 'cl-md-heading cl-md-h' + name.slice(-1) });
    }
    const style = ({ StrongEmphasis: 'cl-md-strong', Emphasis: 'cl-md-em', Strikethrough: 'cl-md-strike', InlineCode: 'cl-md-code' } as Record<string, string>)[name];
    if (style) result.push({ from, to, kind: 'mark', className: style });
    if (name === 'TaskMarker') {
      const line = state.doc.lineAt(from);
      result.push({ from: line.from, to: line.from, kind: 'line', className: 'cl-md-task-line' });
      if (selected(from, to) || (caret !== null && caret >= from && caret <= to)) marker(from, to, from, to);
      else result.push({ from, to, kind: 'task', checked: /x/i.test(state.sliceDoc(from, to)), label: state.sliceDoc(to, line.to).trim() || 'Task' });
      if (to < line.to && /x/i.test(state.sliceDoc(from, to))) result.push({ from: to, to: line.to, kind: 'mark', className: 'cl-md-done' });
    }
    if (name === 'ListMark' && node.node.parent?.getChild('Task')) {
      const end = state.sliceDoc(to, to + 1) === ' ' ? to + 1 : to;
      marker(from, end, from, end);
    }
    if (revealActiveLine && name === 'ListMark' && !node.node.parent?.getChild('Task') && /^[-+*]$/.test(state.sliceDoc(from, to))) {
      if (selected(from, to)) marker(from, to, from, to);
      else result.push({ from, to, kind: 'bullet' });
    }
    if (name === 'QuoteMark') {
      result.push({ from: state.doc.lineAt(from).from, to: state.doc.lineAt(from).from, kind: 'line', className: 'cl-md-quote' });
    }
    if (['HeaderMark', 'QuoteMark', 'EmphasisMark', 'StrikethroughMark', 'CodeMark'].includes(name)) {
      const parent = node.node.parent;
      const end = /^(Header|Quote)Mark$/.test(name) && state.sliceDoc(to, to + 1) === ' ' ? to + 1 : to;
      marker(from, end, parent?.from ?? from, parent?.to ?? to);
    }
  } });
  if (!revealActiveLine || caret === null) return result;
  const source = state.doc.lineAt(caret);
  const rendered = result.flatMap(part => {
    if (part.kind === 'line') return part.from === source.from ? [] : [part];
    if (part.to <= source.from || part.from >= source.to) return [part];
    return [
      ...(part.from < source.from ? [{ ...part, to: source.from }] : []),
      ...(part.to > source.to ? [{ ...part, from: source.to }] : []),
    ];
  });
  return [...rendered, { from: source.from, to: source.from, kind: 'line', className: 'cl-md-source-line' }];
}
