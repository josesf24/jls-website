/**
 * Shared Theme (Dark / Light) and Language (EN / ES) manager.
 * Currently disabled via FEATURES flags below so the site stays in Dark Mode & English.
 * Flip either flag to true (and unhide the controls in HTML) whenever ready to enable.
 */
(function () {
  const FEATURES = {
    enableThemeToggle: false,
    enableLanguageToggle: false,
  };

  const THEME_KEY = "portfolio_theme";
  const LANG_KEY = "portfolio_lang";
  const listeners = { theme: [], lang: [] };

  function getTheme() {
    if (!FEATURES.enableThemeToggle) return "dark";
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" ? "light" : "dark";
  }

  function getLang() {
    if (!FEATURES.enableLanguageToggle) return "en";
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "es" ? "es" : "en";
  }

  function applyTheme(theme) {
    const next = FEATURES.enableThemeToggle && theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    if (FEATURES.enableThemeToggle) {
      localStorage.setItem(THEME_KEY, next);
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "light" ? "#f8fafc" : "#060708");
    }

    const logoImg = document.getElementById("brand-logo-img");
    if (logoImg) {
      logoImg.src =
        next === "light"
          ? "assets/images/logo-black.png"
          : "assets/images/logo-white.png";
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.classList.toggle("hidden", !FEATURES.enableThemeToggle);
      const sun = btn.querySelector(".icon-sun");
      const moon = btn.querySelector(".icon-moon");
      if (sun && moon) {
        sun.classList.toggle("hidden", next === "light");
        moon.classList.toggle("hidden", next === "dark");
      }
      btn.setAttribute(
        "aria-label",
        next === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
      btn.setAttribute(
        "title",
        next === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
    });

    listeners.theme.forEach((fn) => fn(next));
  }

  function applyLang(lang) {
    const next = FEATURES.enableLanguageToggle && lang === "es" ? "es" : "en";
    document.documentElement.lang = next;
    if (FEATURES.enableLanguageToggle) {
      localStorage.setItem(LANG_KEY, next);
    }

    document.querySelectorAll(".lang-switch").forEach((el) => {
      el.classList.toggle("hidden", !FEATURES.enableLanguageToggle);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === next;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    listeners.lang.forEach((fn) => fn(next));
  }

  function applyI18n(ui) {
    if (!ui) return;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(ui, key)) {
        el.textContent = ui[key];
      }
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(ui, key)) {
        el.innerHTML = ui[key];
      }
    });
  }

  function bindControls() {
    if (FEATURES.enableThemeToggle) {
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyTheme(getTheme() === "dark" ? "light" : "dark");
        });
      });
    }

    if (FEATURES.enableLanguageToggle) {
      document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetLang = btn.dataset.langBtn;
          if (targetLang && targetLang !== getLang()) {
            applyLang(targetLang);
          }
        });
      });
    }

    window.addEventListener("storage", (e) => {
      if (FEATURES.enableThemeToggle && e.key === THEME_KEY && e.newValue) {
        applyTheme(e.newValue);
      }
      if (FEATURES.enableLanguageToggle && e.key === LANG_KEY && e.newValue) {
        applyLang(e.newValue);
      }
    });
  }

  window.PortfolioPrefs = {
    features: FEATURES,
    getTheme,
    getLang,
    applyTheme,
    applyLang,
    applyI18n,
    onThemeChange(fn) {
      listeners.theme.push(fn);
    },
    onLangChange(fn) {
      listeners.lang.push(fn);
    },
    init() {
      bindControls();
      applyTheme(getTheme());
      applyLang(getLang());
    },
  };
})();
