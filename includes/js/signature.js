/* Headline animation and button ripple */

(() => {
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const h = document.querySelector(".hero h1");
  if (h && !still) {
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    let i = 0;
    const lines = h.querySelectorAll(".line");
    (lines.length ? lines : [h]).forEach((line) => {
      line.innerHTML = line.textContent
        .trim()
        .split(" ")
        .map((w) => `<span class="w" aria-hidden="true"><span style="--i:${i++}">${w}</span></span>`)
        .join(" ");
    });
  }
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
