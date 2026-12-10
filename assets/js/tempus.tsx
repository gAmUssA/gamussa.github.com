import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassButton } from './components/liquid-glass/glass-button';
import { GlassTabs } from './components/liquid-glass/glass-tabs';

const screens = {
  clocks: { file: '01_clock_list', alt: 'Tempus clock list showing New York, Tokyo Office, London, and Sydney, with their local times and working-hours status.', caption: 'Give each clock a name. See the time where they are.' },
  convert: { file: '02_converter', alt: 'Tempus Time Converter showing local times for several cities and a time scrubber.', caption: 'Move through the day. Every city changes with you.' },
  meet: { file: '21_meeting_length', alt: 'Tempus Meeting Finder showing a 90-minute meeting in New York and London.', caption: 'Choose a meeting length and find the hours that overlap.' },
} as const;
type Screen = keyof typeof screens;

function ScreenSelector({ host }: { host: HTMLElement }) {
  const [screen, setScreen] = useState<Screen>('clocks');
  const select = (next: Screen) => {
    const image = host.querySelector<HTMLImageElement>('.phone img');
    const caption = host.querySelector<HTMLElement>('.preview-caption');
    if (!image || !caption) return;
    setScreen(next);
    const selected = screens[next];
    caption.textContent = 'Loading app screen…';
    image.onload = () => { caption.textContent = selected.caption; };
    image.onerror = () => { caption.textContent = 'This app screen could not load. Try another view.'; };
    image.alt = selected.alt;
    image.srcset = `${host.dataset.assetBase}${selected.file}-1x.webp 660w, ${host.dataset.assetBase}${selected.file}-2x.webp 1320w`;
    image.src = `${host.dataset.assetBase}${selected.file}-1x.webp`;
  };
  return <GlassTabs aria-label="Tempus app screens" size="lg" value={screen} onValueChange={select}
    className="tempus-tabs" highlightClassName="border border-[#805b16] bg-white dark:border-[#e9c575] dark:bg-[#35465b]"
    options={[{ value: 'clocks', label: 'Clocks' }, { value: 'convert', label: 'Convert' }, { value: 'meet', label: 'Meet' }]} />;
}

const preview = document.getElementById('tempus-preview');
const controls = preview?.querySelector<HTMLElement>('.preview-controls');
if (preview && controls) {
  preview.querySelector('.preview-caption')?.setAttribute('aria-live', 'polite');
  createRoot(controls).render(<ScreenSelector host={preview} />);
}
const download = document.getElementById('tempus-download');
if (download?.dataset.appStore) {
  createRoot(download).render(
    <GlassButton asChild material="tinted" size="lg" pull={false} className="bg-[#14263b] text-white dark:bg-[#e9c575] dark:text-[#14263b]">
      <a href={download.dataset.appStore}>Download on the App Store</a>
    </GlassButton>,
  );
}
