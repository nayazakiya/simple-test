(function () {
  const $ = (id) => document.getElementById(id);

  // Footer year
  const yearEl = $("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Button action
  const btn = $("btnAction");
  const actionResult = $("actionResult");
  if (btn && actionResult) {
    btn.addEventListener("click", () => {
      const now = new Date().toLocaleString("id-ID");
      actionResult.textContent = `Aksi berhasil diproses pada ${now}. (Demo untuk pengujian UI & JS)`;
    });
  }

  // Form validation (simple)
  const form = $("demoForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;

      const name = $("name");
      const email = $("email");
      const message = $("message");

      const errName = $("errName");
      const errEmail = $("errEmail");
      const errMessage = $("errMessage");
      const result = $("formResult");

      const setErr = (el, msg) => {
        if (!el) return;
        el.textContent = msg || "";
      };

      // reset
      setErr(errName, "");
      setErr(errEmail, "");
      setErr(errMessage, "");
      if (result) result.textContent = "";

      if (!name.value || name.value.trim().length < 2) {
        setErr(errName, "Nama minimal 2 karakter.");
        ok = false;
      }

      const emailVal = email.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailVal || !emailOk) {
        setErr(errEmail, "Email tidak valid.");
        ok = false;
      }

      if (!message.value || message.value.trim().length < 5) {
        setErr(errMessage, "Pesan minimal 5 karakter.");
        ok = false;
      }

      if (!ok) return;

      // simulate success
      if (result) {
        result.textContent = "✅ Form terkirim (simulasi). Cocok untuk demo pengujian.";
      }

      form.reset();
    });
  }
})();
