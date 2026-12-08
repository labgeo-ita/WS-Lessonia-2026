/**
 * Core Application Controller:
 *   - Language (PT-BR / EN) hydration & persistence
 *   - Sticky Nav Scrollspy & Mobile Menu Drawer
 *   - Local timezone conversion hint
 *   - Registration modal / direct form URL & venue links
 */
(function () {
  const data = window.WORKSHOP_DATA;
  if (!data) return;

  const LANG_KEY = "ws_lessonia_lang";

  let currentLang = (() => {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "pt" || saved === "en") return saved;
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("pt") ? "pt" : "en";
  })();

  const langBtns = document.querySelectorAll("[data-lang-btn]");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const navRegisterBtn = document.getElementById("navRegisterBtn");
  const mobileRegisterBtn = document.getElementById("mobileRegisterBtn");
  const heroRegisterBtn = document.getElementById("heroRegisterBtn");
  const heroCalendarBtn = document.getElementById("heroCalendarBtn");
  const venueMeetBtn = document.getElementById("venueMeetBtn");

  const registerModal = document.getElementById("registerModal");
  const modalCloseX = document.getElementById("modalCloseX");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalSaveCalBtn = document.getElementById("modalSaveCalBtn");

  function getDictValue(dict, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), dict);
  }

  function hydrateEventStaticFields() {
    const ev = data.event;
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("navEdition", ev.edition);
    setTxt("heroEdition", ev.edition);
    setTxt("footerEdition", ev.edition);

    const draftHero = document.getElementById("heroDraftBadge");
    if (draftHero) draftHero.hidden = !ev.isDraft;

    const draftSched = document.getElementById("scheduleDraftNotice");
    if (draftSched) draftSched.hidden = !ev.isDraft;

    const bannerImg = document.getElementById("heroBannerImg");
    if (bannerImg && ev.bannerImage) {
      bannerImg.src = ev.bannerImage;
    }

    setTxt("venueAddress", ev.venue.address);
    const mapsEl = document.getElementById("venueMapsLink");
    if (mapsEl) mapsEl.href = ev.venue.mapsUrl;
    const wazeEl = document.getElementById("venueWazeLink");
    if (wazeEl) wazeEl.href = ev.venue.wazeUrl;
  }

  function updateLocalTimeHint() {
    const hintEl = document.getElementById("heroLocalTimeHint");
    if (!hintEl) return;
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (!tz || tz === data.event.timezone) {
        hintEl.textContent = "";
        return;
      }
      const fmt = new Intl.DateTimeFormat(currentLang === "pt" ? "pt-BR" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const startL = fmt.format(new Date(data.event.dateISO));
      const endL = fmt.format(new Date(data.event.endISO));
      const shortTz = tz.split("/").pop().replace(/_/g, " ");
      hintEl.textContent = `${startL}–${endL} (${shortTz})`;
    } catch (_) {
      hintEl.textContent = "";
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "pt";
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";

    const dict = data.i18n[currentLang];
    document.title = dict.pageTitle;

    langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === currentLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = getDictValue(dict, el.dataset.i18n);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    const bannerImg = document.getElementById("heroBannerImg");
    if (bannerImg && dict.hero?.bannerAlt) {
      bannerImg.alt = dict.hero.bannerAlt;
    }

    const heroRegSpan = heroRegisterBtn?.querySelector("span");
    if (heroRegSpan) {
      heroRegSpan.textContent = data.event.registrationUrl
        ? dict.hero.ctaRegister
        : dict.hero.ctaPreviewRegister;
    }

    if (venueMeetBtn) {
      venueMeetBtn.textContent = data.event.meetUrl
        ? dict.venue.meet.btnDirect
        : dict.venue.meet.btnAction;
    }

    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute("aria-label", dict.nav.menuLabel);
    }

    updateLocalTimeHint();
    window.ScheduleAPI?.updateLanguage(currentLang);
  }

  // ==================== REGISTRATION MODAL ====================
  function openModal() {
    if (!registerModal) return;
    registerModal.hidden = false;
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!registerModal) return;
    registerModal.hidden = true;
  }

  function handleRegistrationClick() {
    const url = (data.event.registrationUrl || "").trim();
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      openModal();
    }
  }

  [navRegisterBtn, mobileRegisterBtn, heroRegisterBtn].forEach((btn) => {
    btn?.addEventListener("click", () => {
      if (mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileMenuBtn?.setAttribute("aria-expanded", "false");
      }
      handleRegistrationClick();
    });
  });

  venueMeetBtn?.addEventListener("click", () => {
    const url = (data.event.meetUrl || "").trim();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    else handleRegistrationClick();
  });

  heroCalendarBtn?.addEventListener("click", () => window.ScheduleAPI?.downloadEventICS());
  modalSaveCalBtn?.addEventListener("click", () => window.ScheduleAPI?.downloadEventICS());
  modalCloseX?.addEventListener("click", closeModal);
  modalCloseBtn?.addEventListener("click", closeModal);

  registerModal?.addEventListener("click", (e) => {
    if (e.target === registerModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && registerModal && !registerModal.hidden) {
      closeModal();
    }
  });

  // ==================== MOBILE MENU & SCROLLSPY ====================
  mobileMenuBtn?.addEventListener("click", () => {
    if (!mobileDrawer) return;
    const opening = mobileDrawer.hidden;
    mobileDrawer.hidden = !opening;
    mobileMenuBtn.setAttribute("aria-expanded", String(opening));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileDrawer) mobileDrawer.hidden = true;
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link[data-nav-target]");

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((l) => {
            l.classList.toggle("active", l.dataset.navTarget === id);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
  });

  hydrateEventStaticFields();
  applyLanguage(currentLang);
})();
