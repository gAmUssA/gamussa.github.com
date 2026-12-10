(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference: string | null;
  try {
    preference = localStorage.getItem('calliope-appearance');
  } catch {
    preference = null;
  }
  const root = document.documentElement;
  const setTheme = (theme: string) => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#181d1a' : '#f5f2ea');
    const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
    if (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', theme === 'dark' ? 'Use light appearance' : 'Use dark appearance');
    }
  };
  setTheme(preference === 'dark' || preference === 'light' ? preference : system.matches ? 'dark' : 'light');
  system.addEventListener('change', () => {
    if (preference !== 'dark' && preference !== 'light') setTheme(system.matches ? 'dark' : 'light');
  });
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
    if (!button) return;
    button.hidden = false;
    setTheme(root.dataset.theme ?? 'light');
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(preference);
      try {
        localStorage.setItem('calliope-appearance', preference);
      } catch {
        button.title = 'Appearance changed for this visit; browser storage is unavailable.';
      }
    });
  });
})();
