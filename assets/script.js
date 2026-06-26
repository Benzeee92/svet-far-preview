(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  const menuButton = document.querySelector(".menu-button");
  const mobileMenu = document.querySelector("#mobileMenu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        mobileMenu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Scroll-spy nav ---------- */
  const navLinks = Array.from(document.querySelectorAll("[data-spy-nav] a"));
  if ("IntersectionObserver" in window && navLinks.length) {
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) =>
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + id)
        );
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Phone mask (light) ---------- */
  const phone = document.querySelector('input[name="phone"]');
  if (phone) {
    phone.addEventListener("input", () => {
      let d = phone.value.replace(/\D/g, "").slice(0, 11);
      if (d.startsWith("8")) d = "7" + d.slice(1);
      if (d && !d.startsWith("7")) d = "7" + d;
      let out = "+7";
      if (d.length > 1) out += " " + d.slice(1, 4);
      if (d.length >= 5) out += " " + d.slice(4, 7);
      if (d.length >= 8) out += "-" + d.slice(7, 9);
      if (d.length >= 10) out += "-" + d.slice(9, 11);
      phone.value = out;
    });
  }

  /* ---------- Lead form ---------- */
  const form = document.querySelector("[data-lead-form]");
  const status = document.querySelector("[data-form-status]");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const button = form.querySelector("button[type='submit']");
      if (button) {
        button.textContent = "Заявка принята";
        button.setAttribute("disabled", "disabled");
      }
      status.textContent = "Спасибо. В рабочей версии заявка уйдёт мастеру в Telegram и на email.";
      form.classList.add("is-sent");
    });
  }
})();
