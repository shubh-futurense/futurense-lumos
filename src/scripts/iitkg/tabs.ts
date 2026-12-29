// Tabs on the IIT Kharagpur page, ported from the live page's scripts.

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Lumos ".tab_wrap" tabs (Tools, FAQs): one panel at a time with a short fade, previous/next
 * buttons, arrow keys, and optional autoplay (data-autoplay-duration, seconds) that pauses on
 * hover, focus, off screen or with reduced motion. During autoplay the wrapper's --progress
 * runs 0 to 1, which the active tab's line uses.
 */
export const initTabWraps = (root: ParentNode = document) =>
  root.querySelectorAll<HTMLElement>(".tab_wrap").forEach((wrap, componentIndex) => {
    if (wrap.dataset.scriptInitialized) return;
    wrap.dataset.scriptInitialized = "true";
    const loop = wrap.dataset.loopControls === "true";
    let autoplay = Number(wrap.dataset.autoplayDuration) || 0;
    const duration = (Number(wrap.dataset.duration) || 0.3) * 1000;
    const list = wrap.querySelector<HTMLElement>(".tab_button_list");
    const panelList = wrap.querySelector<HTMLElement>(".tab_content_list");
    if (!list || !panelList) return;
    const buttons = [...list.children] as HTMLElement[];
    const panels = [...panelList.children] as HTMLElement[];
    if (!buttons.length || !panels.length) return;
    const prev = wrap.querySelector<HTMLButtonElement>("[data-tab='previous'] button");
    const next = wrap.querySelector<HTMLButtonElement>("[data-tab='next'] button");
    list.setAttribute("role", "tablist");
    panelList.removeAttribute("role");
    // A panel that is just a decorative image (alt="") stays out of the accessibility tree:
    // giving it a tabpanel role would conflict with its presentational role.
    const decorative = (p: HTMLElement) => p.tagName === "IMG" && p.getAttribute("alt") === "";
    panels.forEach((p) => {
      p.style.display = "none";
      if (!decorative(p)) p.setAttribute("role", "tabpanel");
    });

    let active = 0;
    let animating = false;
    let elapsed = 0;
    let paused = false;

    const show = (index: number, focus = false, animate = true, resetTimer = true) => {
      if (animating) return;
      buttons.forEach((b, i) => {
        b.classList.toggle("is-active", i === index);
        b.setAttribute("aria-selected", String(i === index));
        b.tabIndex = i === index ? 0 : -1;
      });
      panels.forEach((p, i) => p.classList.toggle("is-active", i === index));
      if (next) next.disabled = index === buttons.length - 1 && !loop;
      if (prev) prev.disabled = index === 0 && !loop;
      if (focus) buttons[index].focus();
      const from = panels[active];
      const to = panels[index];
      if (animate && index !== active && !reduced()) {
        animating = true;
        const opts = { duration, easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)" };
        from.animate([{ opacity: 1 }, { opacity: 0 }], opts).onfinish = () => {
          from.style.display = "none";
          to.style.display = "block";
          to.animate([{ opacity: 0 }, { opacity: 1 }], opts).onfinish = () => (animating = false);
        };
      } else {
        from.style.display = "none";
        to.style.display = "block";
      }
      list.scrollTo({ left: buttons[index].offsetLeft, behavior: "smooth" });
      active = index;
      if (resetTimer) {
        // A visitor's choice stops autoplay until the pointer or focus leaves, as on the live page.
        elapsed = 0;
        wrap.style.setProperty("--progress", autoplay ? "1" : "0");
      }
    };
    const step = (d: number, focus = false, resetTimer = true) =>
      show((active + d + buttons.length) % buttons.length, focus, true, resetTimer);

    const tabId = (wrap.dataset.tabComponentId || "").toLowerCase().replaceAll(" ", "-") || String(componentIndex + 1);
    buttons.forEach((b, i) => {
      const itemId = (b.dataset.tabItemId || "").toLowerCase().replaceAll(" ", "-") || String(i + 1);
      b.setAttribute("role", "tab");
      b.id = `tab-button-${tabId}-${itemId}`;
      panels[i].id = `tab-panel-${tabId}-${itemId}`;
      if (!decorative(panels[i])) {
        b.setAttribute("aria-controls", panels[i].id);
        panels[i].setAttribute("aria-labelledby", b.id);
      }
      b.addEventListener("click", () => show(i));
      b.addEventListener("keydown", (e) => {
        if (["ArrowRight", "ArrowDown"].includes(e.key)) step(1, true);
        else if (["ArrowLeft", "ArrowUp"].includes(e.key)) step(-1, true);
      });
    });
    prev?.addEventListener("click", () => step(-1));
    next?.addEventListener("click", () => step(1));
    show(0, false, false, false);

    if (!autoplay) return;
    let hovered = false;
    let focused = false;
    let inView = false;
    wrap.addEventListener("mouseenter", () => (hovered = true));
    wrap.addEventListener("mouseleave", () => ((hovered = false), (focused = false)));
    wrap.addEventListener("focusin", () => (focused = true));
    wrap.addEventListener("focusout", (e) => {
      if (!e.relatedTarget || !wrap.contains(e.relatedTarget as Node)) focused = false;
    });
    new IntersectionObserver((e) => (inView = e[0].isIntersecting)).observe(wrap);
    let last = performance.now();
    const tick = (now: number) => {
      paused = reduced() || !inView || hovered || focused || document.hidden;
      if (!paused) {
        elapsed += now - last;
        const p = Math.min(1, elapsed / (autoplay * 1000));
        wrap.style.setProperty("--progress", String(p));
        if (p >= 1) {
          elapsed = 0;
          step(1, false, false);
        }
      }
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

/** Webflow's native tabs (.w-tabs): the clicked link and its pane get w--current / w--tab-active. */
export const initWebflowTabs = (root: ParentNode = document) =>
  root.querySelectorAll<HTMLElement>(".w-tabs").forEach((tabs, n) => {
    const links = [...tabs.querySelectorAll<HTMLElement>(":scope > .w-tab-menu > .w-tab-link")];
    const panes = [...tabs.querySelectorAll<HTMLElement>(":scope > .w-tab-content > .w-tab-pane")];
    const menu = tabs.querySelector<HTMLElement>(":scope > .w-tab-menu");
    menu?.setAttribute("role", "tablist");
    const show = (i: number, focus = false) => {
      links.forEach((l, j) => {
        l.classList.toggle("w--current", i === j);
        l.setAttribute("aria-selected", String(i === j));
        l.tabIndex = i === j ? 0 : -1;
      });
      panes.forEach((p, j) => p.classList.toggle("w--tab-active", i === j));
      if (focus) links[i].focus();
    };
    links.forEach((l, i) => {
      const id = `w-tabs-${n}-data-w-tab-${i}`;
      l.id = id;
      l.setAttribute("role", "tab");
      l.setAttribute("href", `#${id}-pane`);
      l.setAttribute("aria-controls", `${id}-pane`);
      if (panes[i]) {
        panes[i].id = `${id}-pane`;
        panes[i].setAttribute("role", "tabpanel");
        panes[i].setAttribute("aria-labelledby", id);
      }
      l.addEventListener("click", (e) => (e.preventDefault(), show(i)));
      l.addEventListener("keydown", (e) => {
        const d = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
        if (d) show((i + d + links.length) % links.length, true);
      });
    });
    const start = links.findIndex((l) => l.classList.contains("w--current"));
    show(start < 0 ? 0 : start);
  });
