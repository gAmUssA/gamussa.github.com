const specification = document.querySelector<HTMLElement>('.cl-spec-example');
if (specification) {
  const tasks = Array.from(specification.querySelectorAll<HTMLInputElement>('.cl-task-list input'));
  const source = specification.querySelector<HTMLElement>('.cl-example-source code');
  const summary = specification.querySelector<HTMLElement>('.cl-example-source summary');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const original = source?.textContent ?? '';
  let interrupted = false;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const stop = () => {
    interrupted = true;
    timers.forEach(clearTimeout);
    timers.length = 0;
  };
  const syncSource = () => {
    if (!source) return;
    let index = 0;
    source.textContent = original.replace(/^- \[[ x]\]/gm, marker => {
      const task = tasks[index++];
      return task ? `- [${task.checked ? 'x' : ' '}]` : marker;
    });
  };
  if (summary) summary.textContent = 'Read the current Markdown source';
  tasks.forEach(task => task.addEventListener('change', () => { stop(); syncSource(); }));
  specification.addEventListener('pointerdown', stop, true);
  specification.addEventListener('keydown', stop, true);
  specification.addEventListener('focusin', stop);
  motion.addEventListener('change', () => { if (motion.matches) stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (interrupted || motion.matches) return;
    tasks.slice(0, 2).forEach((task, index) => {
      timers.push(setTimeout(() => {
        task.checked = true;
        syncSource();
      }, 450 + index * 700));
    });
  }, { threshold: .6 });
  const list = specification.querySelector('.cl-task-list');
  if (list) observer.observe(list);
}
