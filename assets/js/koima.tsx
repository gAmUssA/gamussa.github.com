import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GlassButton } from './components/liquid-glass/glass-button';
import { GlassTabs } from './components/liquid-glass/glass-tabs';

const views = {
  choose: {
    file: 'watch-01-carousel.webp',
    alt: 'Koima on Apple Watch showing Quick, Light, Mild, and Long nap presets.',
    caption: '10, 20, 30, or 60 minutes. Choose a length to start a nap.',
  },
  rest: {
    file: 'watch-02-active-nap.webp',
    alt: "Koima's active nap screen on Apple Watch, with 19 minutes 56 seconds left and the wake time below.",
    caption: 'Time left, wake time, and five-minute adjustments. All on your wrist.',
  },
  review: {
    file: 'watch-03-summary.webp',
    alt: "Koima's Nap complete screen on Apple Watch, showing time slept and a Done button.",
    caption: 'A summary when you wake. Your Koima nap history stays on your devices.',
  },
} as const;
type View = keyof typeof views;

function PreviewControls({ host }: { host: HTMLElement }) {
  const [view, setView] = useState<View>('rest');
  const select = (next: View) => {
    const image = host.querySelector<HTMLImageElement>('.watch-case img');
    const caption = host.querySelector<HTMLElement>('.preview-caption');
    if (!image || !caption) return;
    setView(next);
    const selected = views[next];
    caption.textContent = 'Loading app screen…';
    image.onload = () => { caption.textContent = selected.caption; };
    image.onerror = () => { caption.textContent = 'This app screen could not load. Try another view.'; };
    image.alt = selected.alt;
    image.src = `${host.dataset.assetBase}${selected.file}`;
  };
  return <GlassTabs
    aria-label="Koima app screens"
    value={view}
    onValueChange={select}
    size="lg"
    className="koima-tabs"
    highlightClassName="border border-[#654395] bg-white dark:border-[#c9a6f5] dark:bg-[#493958]"
    options={[
      { value: 'choose', label: 'Choose' },
      { value: 'rest', label: 'Rest' },
      { value: 'review', label: 'Review' },
    ]}
  />;
}

const preview = document.getElementById('koima-preview');
const controls = preview?.querySelector<HTMLElement>('.preview-controls');
if (preview && controls) {
  preview.querySelector('.preview-caption')?.setAttribute('aria-live', 'polite');
  createRoot(controls).render(<PreviewControls host={preview} />);
}

const download = document.getElementById('koima-download');
if (download?.dataset.appStore) {
  createRoot(download).render(
    <GlassButton asChild material="tinted" size="lg" pull={false} className="bg-[#654395] text-white dark:bg-[#c9a6f5] dark:text-[#21172e]">
      <a href={download.dataset.appStore}>Download on the App Store</a>
    </GlassButton>,
  );
}
