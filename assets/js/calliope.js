(() => {
  const controls = document.querySelector('.cl-mode-controls');
  const rendered = document.getElementById('demo-rendered');
  const source = document.getElementById('demo-source');
  if (!controls || !rendered || !source) return;

  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-mode]');
    if (!button || !controls.contains(button)) return;
    const showSource = button.dataset.mode === 'source';
    rendered.hidden = showSource;
    source.hidden = !showSource;
    for (const control of controls.querySelectorAll('button')) {
      control.setAttribute('aria-pressed', String(control === button));
    }
  });
})();
