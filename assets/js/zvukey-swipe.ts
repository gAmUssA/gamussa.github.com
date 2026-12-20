type Point = Pick<DOMPoint, "x" | "y">;

// Follow the marked keys in the screenshot. The iPhone app handles free-form swipes.
export function startTrace(points: readonly Point[]) {
  const end = points.at(-1)!;
  let next = 1;
  let completed = 0;
  let distance = 0;
  return (cursor: Point) => {
    // Project onto the next leg. Fast strokes can cross H between pointer events.
    while (next < points.length) {
      const from = points[next - 1], to = points[next];
      const dx = to.x - from.x, dy = to.y - from.y;
      const length = Math.hypot(dx, dy);
      const x = cursor.x - from.x, y = cursor.y - from.y;
      const along = (x * dx + y * dy) / length;
      const across = Math.abs(x * dy - y * dx) / length;
      // Allow rounded turns in the image's 1179-unit coordinate system.
      if (across > 90 || along < 0) break;
      distance = completed + Math.min(along, length);
      if (along < length - 75) break;
      completed += length;
      next++;
    }
    const done = next === points.length && Math.hypot(cursor.x - end.x, cursor.y - end.y) <= 92;
    return { distance, done };
  };
}

export function swipeLesson() {
  const figure = document.querySelector<HTMLElement>("#swipe figure")!;
  const image = figure.querySelector("img")!;
  const board = figure.querySelector("svg")!;
  const trail = board.querySelector("polyline")!;
  const marker = board.querySelector("circle")!;
  const grip = board.querySelector<SVGCircleElement>(".grip")!;
  const play = figure.querySelector<HTMLButtonElement>("#show-swipe")!;
  const result = figure.querySelector<HTMLElement>('[role="status"]')!;
  const start = result.textContent;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const points = Array.from(trail.points);
  let total = 0;
  let animation = 0;
  let gesture: { pointer: number; trace: ReturnType<typeof startTrace> } | undefined;

  function paint(distance: number) {
    const point = trail.getPointAtLength(distance);
    marker.setAttribute("cx", String(point.x));
    marker.setAttribute("cy", String(point.y));
    trail.style.strokeDashoffset = String(total - distance);
  }

  function show() {
    if (gesture) return;
    cancelAnimationFrame(animation);
    result.textContent = start;
    const time = performance.now();
    function frame(now: number) {
      const fraction = motion.matches ? 1 : Math.min(1, Math.max(0, now - time) / 2200);
      paint(total * fraction);
      if (fraction < 1) animation = requestAnimationFrame(frame);
      else result.textContent = result.dataset.finish!;
    }
    frame(time);
  }

  function position(event: PointerEvent) {
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(board.getScreenCTM()!.inverse());
  }

  grip.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || gesture) return;
    cancelAnimationFrame(animation);
    grip.setPointerCapture(event.pointerId);
    gesture = { pointer: event.pointerId, trace: startTrace(points) };
    result.textContent = start;
    paint(0);
  });
  grip.addEventListener("pointermove", event => {
    if (gesture?.pointer === event.pointerId) paint(gesture.trace(position(event)).distance);
  });
  grip.addEventListener("pointerup", event => {
    if (gesture?.pointer !== event.pointerId) return;
    const { done } = gesture.trace(position(event));
    gesture = undefined;
    result.textContent = done ? result.dataset.success! : result.dataset.retry!;
    paint(done ? total : 0);
  });
  grip.addEventListener("lostpointercapture", event => {
    if (gesture?.pointer !== event.pointerId) return;
    gesture = undefined;
    result.textContent = start;
    paint(0);
  });
  play.addEventListener("click", show);
  function ready() {
    // WebKit needs a rendered path before it can measure or sample the stroke.
    board.removeAttribute("hidden");
    total = trail.getTotalLength();
    trail.style.strokeDasharray = String(total);
    paint(0);
  }
  figure.querySelector("figcaption")!.hidden = false;
  if (image.complete && image.naturalWidth) ready();
  else image.addEventListener("load", ready, { once: true });
}
