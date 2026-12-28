/* Checks the enquiry form and sends it to send-enquiry.php */
(() => {
  const form = document.getElementById("eq");
  const status = form.querySelector(".eq-status");
  const button = form.querySelector(".btn");

  const check = (field) => {
    const box = field.closest(".eq-field");
    const ok = field.validity.valid && (!field.required || field.value.trim() !== "");
    box.classList.toggle("bad", !ok);
    box.querySelector("small").textContent = ok ? "" : field.id === "mobile" ? "Enter a 10-digit mobile number." : "Please fill in this field correctly.";
    return ok;
  };
  const show = (text, type) => {
    status.textContent = text;
    status.className = `eq-status wide ${type}`;
  };

  form.addEventListener("input", (e) => {
    if (e.target.id === "mobile") e.target.value = e.target.value.replace(/\D/g, "");
    if (e.target.closest(".bad")) check(e.target);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll("[required]")].filter((f) => !check(f));
    if (bad.length) return bad[0].focus();
    button.disabled = true;
    show("Sending…", "");
    try {
      const response = await fetch(form.getAttribute("action"), { method: "POST", body: new FormData(form) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error();
      form.reset();
      show("Thank you. Your enquiry has been sent.", "ok");
    } catch {
      show("Sorry, your enquiry was not sent. Please call +91 9515662346.", "error");
    }
    button.disabled = false;
  });
})();
