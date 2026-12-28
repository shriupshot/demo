/* Loads the shared header and footer; menu and scroll behaviour */

fetch("includes/header-footer.html?v=60")
  .then((r) => r.text())
  .then((t) => {
    const d = new DOMParser().parseFromString(t, "text/html");
    for (const n of ["header", "footer"])
      document.querySelector(n).replaceChildren(d.getElementById("t-" + n).content.cloneNode(true));
    window.lucide?.createIcons();
    document.querySelectorAll("nav>ul>li").forEach((l, i) => l.style.setProperty("--i", i));
    const page = location.pathname.split("/").pop() || "index.html";
    document.querySelector(`nav a[href="${page}"]`)?.setAttribute("aria-current", "page");
    const m = document.getElementById("menu"),
      v = document.querySelector("nav"),
      set = (o) => {
        v.classList.toggle("open", o);
        m.setAttribute("aria-expanded", o);
        m.setAttribute("aria-label", o ? "Close menu" : "Open menu");
      };
    m.onclick = () => set(!v.classList.contains("open"));
    v.onclick = (e) => e.target.closest("a") && set(false);
    addEventListener("keydown", (e) => e.key === "Escape" && set(false));
    const up = document.getElementById("top");
    up.onclick = () => scrollTo({ top: 0 });
    const s = () => {
      document.querySelector("header").classList.toggle("small", scrollY > 40);
      up.classList.toggle("show", scrollY > 500);
      let p = document.getElementById("progress");
      if (!p) {
        p = document.createElement("div");
        p.id = "progress";
        document.body.append(p);
      }
      p.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
    };
    addEventListener("scroll", s, { passive: true });
    s();
  })
  .catch(() => {});

// On phones and tablets, tapping a menu heading opens or closes its sub-menu
document.addEventListener("click", (e) => {
  const link = e.target.closest("nav li > a");
  if (!link || !link.parentElement.querySelector(":scope > .sub") || !matchMedia("(max-width: 1220px)").matches) return;
  e.preventDefault();
  e.stopPropagation();
  link.setAttribute("aria-expanded", link.parentElement.classList.toggle("open"));
}, true);
