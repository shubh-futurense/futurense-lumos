// Smooth wheel scrolling, as on the live IIT Jodhpur pages (Lenis with its default settings).
// Loaded after the page is ready so it stays out of the first paint. Skipped for visitors who
// ask their system for reduced motion.
const start = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  Promise.all([import("lenis"), import("lenis/dist/lenis.css")]).then(
    ([{ default: Lenis }]) => new Lenis({ autoRaf: true }),
  );
};
if (document.readyState === "complete") start();
else addEventListener("load", start, { once: true });
