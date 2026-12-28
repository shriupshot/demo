/* Icons, scroll reveals and number counters */

document.documentElement.classList.add("js");
window.lucide?.createIcons();
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
document
  .querySelectorAll(".grid,ol")
  .forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty("--w", i * 0.1 + "s")));
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const x = e.target;
      io.unobserve(x);
      x.classList.add("in");
      const n = +x.dataset.count;
      if (n && !still) {
        let t0;
        const f = (t) => {
          t0 ??= t;
          const p = Math.min((t - t0) / 1600, 1);
          x.textContent =
            Math.round(n * (1 - (1 - p) ** 3)).toLocaleString("en-IN") + x.dataset.suffix;
          p < 1 && requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal,.pop,ol li,[data-count]").forEach((x) => io.observe(x));
