// Webflow scroll interactions from the futurense.com landing pages (IIM Sirmaur, IIT Kharagpur), rebuilt
// without Webflow's runtime. Values measured on the live pages.

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * "Slide in from bottom" (Webflow's SLIDE_EFFECT): when an element scrolls into view it fades in while
 * moving up 100px, 1s with a 0.1s delay, easing out. Runs once per element. Elements already on screen
 * when the page loads play it too, as on the live page.
 * `minWidth` limits it to wider screens (e.g. 768 for Webflow's tablet-and-up breakpoints).
 */
export const slideIn = (selector: string, { minWidth = 0 } = {}) => {
  if (reduced() || innerWidth < minWidth) return;
  const els = [...document.querySelectorAll<HTMLElement>(selector)];
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 100px, 0)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          { duration: 1000, delay: 100, easing: "cubic-bezier(0.165, 0.84, 0.44, 1)", fill: "backwards" },
        ).onfinish = () => (el.style.opacity = "");
      }
    },
    { threshold: 0 },
  );
  for (const el of els) {
    // Hidden until it plays, like Webflow's initial state; only when it is still below the screen,
    // so nothing already visible blinks out.
    if (el.getBoundingClientRect().top > innerHeight) el.style.opacity = "0";
    io.observe(el);
  }
};

/**
 * "Video Enlarge [On Scroll]": the element grows from 90% to 100% while it travels from the bottom of the
 * screen to 43% of its way through (Webflow's scroll progress: 0% as its top enters, 100% as its bottom leaves).
 */
export const enlargeOnScroll = (selector: string) => {
  if (reduced()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const progress = (innerHeight - r.top) / (innerHeight + r.height);
      const t = Math.min(1, Math.max(0, progress / 0.43));
      el.style.transform = `scale(${0.9 + 0.1 * t})`;
    };
    const onScroll = () => {
      if (!ticking) (ticking = true), requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    update();
  });
};

/**
 * "Hide / Show Nav links Landing": the section links in the top bar are hidden while the hero is on
 * screen and appear once it has scrolled away, on every screen size.
 */
export const navLinksAfterHero = (navSelector = ".scroll-nav-wrapper", heroSelector = ".section_header-landing") => {
  const nav = document.querySelector<HTMLElement>(navSelector);
  const hero = document.querySelector<HTMLElement>(heroSelector);
  if (!nav || !hero) return;
  // The -1px margin makes "hero just scrolled past" (its bottom touching the top edge) count as gone.
  new IntersectionObserver((e) => (nav.style.display = e[0].isIntersecting ? "none" : "block"), {
    rootMargin: "-1px 0px 0px 0px",
  }).observe(hero);
};
