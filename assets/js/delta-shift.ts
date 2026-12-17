import { estimateNight } from "./delta-shift/fleet";
import { forecast } from "./delta-shift/forecast";

function element<T extends Element = HTMLElement>(selector: string): T {
  const match = document.querySelector<T>(selector);
  if (!match) throw new Error("Missing Delta Shift control " + selector);
  return match;
}

function setUpTabs(section: string) {
  const root = element(section);
  const list = element(section + " .tabs");
  const tabs = [...list.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  const panels = tabs.map(tab => element("#" + tab.getAttribute("aria-controls")));

  function select(index: number) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(index === i));
      tab.tabIndex = index === i ? 0 : -1;
      panels[i].hidden = index !== i;
    });
  }

  function readLink() {
    const index = panels.findIndex(panel => "#" + panel.id === location.hash);
    if (index < 0) return;
    select(index);
    const panel = panels[index];
    // WebKit can scroll to the fragment again as fonts and images finish loading.
    panel.style.scrollMarginTop = (panel.getBoundingClientRect().top - root.getBoundingClientRect().top) + "px";
    if (document.activeElement === panel) tabs[index].focus({ preventScroll: true });
    root.scrollIntoView();
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => {
      select(index);
      history.replaceState(null, "", "#" + panel.id);
    });
    tab.addEventListener("keydown", event => {
      const moves: Record<string, number> = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      const target = tabs[moves[event.key]];
      target.focus();
      target.click();
    });
  });

  select(0);
  list.hidden = false;
  readLink();
  window.addEventListener("load", () => requestAnimationFrame(readLink), { once: true });
  window.addEventListener("hashchange", readLink);
}

function setUpForecast() {
  const rate = element<HTMLInputElement>("#rate");
  const reserve = element<HTMLInputElement>("#reserve");
  const reset = element<HTMLButtonElement>("#reset");
  const y = (gib: number) => 120 - gib * 5;

  function update() {
    const consumption = rate.valueAsNumber;
    const floor = reserve.valueAsNumber;
    const result = forecast(consumption, floor);
    element("#duration").textContent = result.duration;
    element("#rate-value").textContent = consumption + " GiB/h";
    element("#reserve-value").textContent = floor + " GiB";
    rate.setAttribute("aria-valuetext", consumption + " GiB per hour");
    reserve.setAttribute("aria-valuetext", floor + " GiB");
    element("#reserve-label").textContent = floor + " GiB reserve";
    element("#slope").setAttribute("d", "M0 30L320 " + y(result.hourEnd));
    element("#reserve-line").setAttribute("d", "M0 " + y(floor) + "H320");
    const marker = element<SVGCircleElement>("#crossing");
    marker.style.display = result.crossing === null ? "none" : "";
    marker.setAttribute("cx", String((result.crossing ?? 0) * 320));
    marker.setAttribute("cy", String(y(floor)));
    element(".chart").setAttribute("aria-label",
      "Projected free space starts at 18 GiB and reaches " + result.hourEnd +
      " GiB after an hour. Reserve is " + floor + " GiB.");
  }

  for (const slider of [rate, reserve]) slider.addEventListener("input", update);
  reset.addEventListener("click", () => {
    rate.value = rate.defaultValue;
    reserve.value = reserve.defaultValue;
    update();
  });
  update();
  reset.hidden = element("#forecast .sliders").hidden = element(".hint").hidden = false;
}

function setUpEstimate() {
  const macs = element<HTMLInputElement>("#macs");
  const readings = element<HTMLOutputElement>("#readings");

  function update() {
    const estimate = estimateNight(macs.valueAsNumber);
    element("#mac-count").textContent = estimate.fleet;
    macs.setAttribute("aria-valuetext", estimate.fleet);
    readings.value = estimate.readings.toLocaleString("en-US") + " local readings";
    element("#roster-note").textContent = estimate.roster;
  }

  macs.addEventListener("input", update);
  update();
  element(".estimate .sliders").hidden = false;
}

function setUpViewer() {
  const dialog = element<HTMLDialogElement>("#viewer");
  if (!dialog.showModal) return;
  const viewport = element(".viewport");
  const zoom = element<HTMLButtonElement>("#zoom");
  const screens = [...document.querySelectorAll<HTMLAnchorElement>("a.expand[data-name]")];
  let gallery = screens;
  let current = 0;

  function setZoom(large: boolean) {
    viewport.classList.toggle("large", large);
    zoom.textContent = large ? "Fit screen" : "Zoom in";
    zoom.setAttribute("aria-pressed", String(large));
    viewport.scrollTo(large && gallery === screens ? Math.min(viewport.scrollWidth * .185, viewport.scrollWidth - viewport.clientWidth) : 0, 0);
    element("#pan-help").hidden = !large;
  }

  function show(index: number) {
    current = (index + gallery.length) % gallery.length;
    const link = gallery[current];
    const source = link.querySelector("img") ?? link.closest("figure")!.querySelector("img")!;
    const photo = source.cloneNode() as HTMLImageElement;
    photo.loading = "eager";
    viewport.replaceChildren(photo);
    element("#viewer-title").textContent = link.dataset.name + " · Demo";
    element("#counter").textContent = (current + 1) + " / " + gallery.length;
    setZoom(gallery === screens && matchMedia("(max-width: 36rem) and (orientation: portrait)").matches);
  }

  function bind(links: HTMLAnchorElement[]) {
    links.forEach((link, index) => {
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        gallery = links;
        dialog.classList.toggle("widget-viewer", gallery !== screens);
        dialog.showModal();
        show(index);
      });
    });
  }
  bind(screens);
  for (const desktop of document.querySelectorAll(".desktop")) {
    bind([...desktop.querySelectorAll<HTMLAnchorElement>("a[data-name]")]);
  }
  element("#prev").addEventListener("click", () => show(current - 1));
  element("#next").addEventListener("click", () => show(current + 1));
  dialog.addEventListener("keydown", event => {
    if ((viewport.classList.contains("large") && document.activeElement === viewport) || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowLeft" ? -1 : 1));
  });
  zoom.addEventListener("click", () => setZoom(!viewport.classList.contains("large")));
  element("#close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => viewport.replaceChildren());
}

function setUpShare() {
  const button = element<HTMLButtonElement>("#share");
  const feedback = element(".share [role=status]");
  const label = element("#share span");
  const native = !!navigator.share && matchMedia("(pointer: coarse)").matches;
  if (native) label.textContent = "Share";
  element(".share").hidden = false;
  let timer: number;
  button.addEventListener("click", async () => {
    const url = element<HTMLLinkElement>("link[rel=canonical]").href + location.hash;
    feedback.textContent = "";
    clearTimeout(timer);
    try {
      if (native) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      label.textContent = "Copied";
      feedback.textContent = "Link copied";
      timer = window.setTimeout(() => {
        label.textContent = "Copy link";
        feedback.textContent = "";
      }, 2400);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      window.prompt("Copy the link to Delta Shift", url);
    }
  });
}

setUpTabs("#tour");
setUpTabs("#widgets");
setUpTabs("#deployments");
setUpForecast();
setUpEstimate();
setUpViewer();
setUpShare();
