import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassButton } from './components/liquid-glass/glass-button';
import { GlassTabs } from './components/liquid-glass/glass-tabs';

type Mode = 'rendered' | 'source';
function ReadingControls({ rendered, source, status }: { rendered: HTMLElement; source: HTMLElement; status: HTMLElement | null }) {
  const [mode, setMode] = useState<Mode>('rendered');
  const select = (next: Mode) => {
    setMode(next);
    rendered.hidden = next === 'source';
    source.hidden = next !== 'source';
    if (status) status.textContent = next === 'source' ? 'Markdown source. The words and formatting stay in your file.' : 'Reading view. Formatting appears in place.';
  };
  return <GlassTabs aria-label="Example display" size="lg" value={mode} onValueChange={select}
    className="cl-glass-tabs" highlightClassName="border border-[#913f33] bg-[#fffdf8] dark:border-[#e6aa94] dark:bg-[#3c493d]"
    options={[{ value: 'rendered', label: 'Reading' }, { value: 'source', label: 'Markdown' }]} />;
}
const controls = document.querySelector<HTMLElement>('.cl-mode-controls');
const rendered = document.getElementById('demo-rendered');
const source = document.getElementById('demo-source');
if (controls && rendered && source) {
  controls.hidden = false;
  createRoot(controls).render(<ReadingControls rendered={rendered} source={source} status={document.getElementById('demo-status')} />);
}
const install = document.getElementById('calliope-install');
if (install?.dataset.marketplace) {
  createRoot(install).render(
    <GlassButton asChild material="tinted" size="lg" pull={false} className="bg-[#293d33] text-[#fffdf8] dark:bg-[#c7d6c3] dark:text-[#1d2b22]">
      <a href={install.dataset.marketplace}>Install for VS Code</a>
    </GlassButton>,
  );
}
