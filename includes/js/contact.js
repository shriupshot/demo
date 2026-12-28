/* Enquiry form validation */

(() => {
  const f = document.getElementById("enq"),
    done = document.querySelector(".done"),
    bar = f.querySelector(".meter span");
  const need = [...f.querySelectorAll("[required]")].filter(
    (x, i, a) => x.type !== "radio" || a.findIndex((y) => y.name === x.name) === i,
  );
  const check = (el) => {
    const box = el.closest(".f,fieldset"),
      msg = box.querySelector("small"),
      ok = el.validity.valid;
    box.classList.toggle("bad", !ok);
    msg.textContent = ok ? "" : msg.dataset.msg;
    el.setAttribute("aria-invalid", !ok);
    return ok;
  };
  const meter = () =>
    (bar.style.transform = `scaleX(${need.filter((x) => x.validity.valid).length / need.length})`);
  f.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "mobile") t.value = t.value.replace(/\D/g, "");
    if (t.closest(".bad")) check(t);
    meter();
  });
  f.addEventListener("focusout", (e) => {
    const t = e.target;
    if (t.matches("[required]:not([type=radio])") && t.value) check(t);
  });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = need.filter((x) => !check(x));
    if (bad.length) {
      bad[0].focus();
      return;
    }
    f.hidden = true;
    done.hidden = false;
    done.focus();
  });
  done.querySelector("button").onclick = () => {
    done.hidden = true;
    f.hidden = false;
  };
})();
