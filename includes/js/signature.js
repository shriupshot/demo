/* Headline animation, four panels and button ripple */

(() => {
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const h = document.querySelector(".hero h1");
  if (h && !still) {
    h.setAttribute("aria-label", h.textContent);
    h.innerHTML = h.textContent
      .split(" ")
      .map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`)
      .join(" ");
  }
  const q = [...document.querySelectorAll(".quad button")];
  q.forEach((b) =>
    ["pointerenter", "focus", "click"].forEach((ev) =>
      b.addEventListener(ev, () =>
        q.forEach((x) => {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-pressed", x === b);
        }),
      ),
    ),
  );
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".btn");
    if (b && !still) {
      const r = b.getBoundingClientRect(),
        s = document.createElement("span");
      s.className = "rip";
      s.style.left = e.clientX - r.left + "px";
      s.style.top = e.clientY - r.top + "px";
      b.append(s);
      setTimeout(() => s.remove(), 600);
    }
  });
})();
