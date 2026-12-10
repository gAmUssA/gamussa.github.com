import { createRoot } from 'react-dom/client';
import { GlassButton } from './components/liquid-glass/glass-button';
const install = document.getElementById('calliope-install');
if (install?.dataset.marketplace) {
  createRoot(install).render(
    <GlassButton asChild material="tinted" size="lg" pull={false} className="bg-[#293d33] text-[#fffdf8] dark:bg-[#c7d6c3] dark:text-[#1d2b22]">
      <a href={install.dataset.marketplace}>Install for VS Code</a>
    </GlassButton>,
  );
}

import './calliope-editor';
import './calliope-prd';
