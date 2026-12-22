/* =========================================================
   ComicLingo — Interaksi ringan (JavaScript vanilla)
   ========================================================= */

(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Tahun hak cipta otomatis */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Navbar: status scroll & menu hamburger */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  function updateNavbar() {
    if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  function closeMenu() {
    if (!hamburger || !navLinks) return;
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Buka menu navigasi");
    navLinks.classList.remove("is-open");
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isOpen));
      hamburger.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!navLinks.classList.contains("is-open")) return;
      if (!navbar.contains(event.target)) closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeMenu();
    });
  }

  /* Penanda link aktif sesuai posisi scroll (khusus halaman utama) */
  const isHome = !!(document.getElementById("fitur") && document.getElementById("cara-kerja"));
  const trackedIds = ["fitur", "cara-kerja", "ulasan", "faq", "mulai"];
  const navAnchors = isHome && navLinks
    ? Array.from(navLinks.querySelectorAll('a[href^="#"]:not(.btn)'))
    : [];

  function updateActiveLink() {
    if (!navAnchors.length) return;
    const offset = (navbar ? navbar.offsetHeight : 68) + 140;
    let activeId = "";
    trackedIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= offset) activeId = id;
    });
    navAnchors.forEach(function (anchor) {
      anchor.classList.toggle("is-active", anchor.getAttribute("href") === "#" + activeId);
    });
  }
  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink, { passive: true });

  /* Animasi muncul saat scroll */
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Accordion FAQ */
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      faqButtons.forEach(function (other) {
        const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      if (willOpen && panel) {
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  /* Formulir contoh pada bagian Mulai (placeholder, tanpa backend) */
  const form = document.getElementById("signup-form");
  const emailInput = document.getElementById("signup-email");
  const formNote = document.getElementById("form-note");

  if (form && emailInput && formNote) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const value = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      formNote.classList.remove("is-error", "is-success");

      if (!valid) {
        formNote.textContent = "Masukkan alamat email yang valid untuk melanjutkan.";
        formNote.classList.add("is-error");
        emailInput.focus();
        return;
      }

      formNote.textContent = "Terima kasih! Pendaftaran contoh diterima untuk " + value + ".";
      formNote.classList.add("is-success");
      form.reset();
    });

    emailInput.addEventListener("input", function () {
      formNote.classList.remove("is-error", "is-success");
      formNote.textContent = "Gratis untuk mencoba. Tanpa kartu kredit.";
    });
  }

  /* Pemilih sub-paket Comic PRO (hanya berjalan di halaman harga) */
  const proPrice = document.getElementById("pro-price");
  const proOptions = proPrice ? document.querySelectorAll(".plan-option") : null;
  if (proPrice && proOptions && proOptions.length) {
    proOptions.forEach(function (opt) {
      /* Sinkronisasi aria-pressed sesuai state awal di HTML, tanpa menimpa #pro-price */
      opt.setAttribute("aria-pressed", opt.classList.contains("active") ? "true" : "false");
      opt.addEventListener("click", function () {
        proOptions.forEach(function (other) {
          other.classList.remove("active");
          other.setAttribute("aria-pressed", "false");
        });
        opt.classList.add("active");
        opt.setAttribute("aria-pressed", "true");

        const harga = opt.getAttribute("data-harga");
        const periode = opt.getAttribute("data-periode");
        if (harga && periode) {
          proPrice.textContent = harga + " " + periode;
        }
      });
    });
  }

  /* Tautan placeholder (#): beri umpan balik tanpa melompat ke atas halaman */
  let toastTimer;
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      let toast = document.getElementById("page-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "page-toast";
        toast.className = "page-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
      }
      toast.textContent = "Tautan contoh: " + link.textContent.trim() + " akan segera tersedia.";
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.hidden = true; }, 3500);
    });
  });
})();
