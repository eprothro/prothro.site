(function () {
  "use strict";

  var KEY = "prothro-ai-theme";
  var root = document.documentElement;
  var darkMq = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function resolvedTheme() {
    var saved = savedTheme();
    if (saved) return saved;
    if (root.dataset.theme === "dark" || root.dataset.theme === "light") {
      return root.dataset.theme;
    }
    return darkMq.matches ? "dark" : "light";
  }

  function themeColor(theme) {
    return theme === "dark" ? "#14110e" : "#f8f4ec";
  }

  function syncChrome(theme) {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    var color = themeColor(theme);
    if (!metas.length) {
      var meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      meta.setAttribute("content", color);
      document.head.appendChild(meta);
      return;
    }
    metas.forEach(function (meta) {
      meta.setAttribute("content", color);
      meta.removeAttribute("media");
    });
  }

  function syncToggle(theme) {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    var next = theme === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", next === "dark" ? "Switch to dark mode" : "Switch to light mode");
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    button.setAttribute("title", button.getAttribute("aria-label"));
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(KEY, theme);
      } catch (error) {}
    }
    syncChrome(theme);
    syncToggle(theme);
  }

  applyTheme(resolvedTheme(), false);

  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(resolvedTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function onSchemeChange() {
    if (!savedTheme()) applyTheme(darkMq.matches ? "dark" : "light", false);
  }

  if (darkMq.addEventListener) darkMq.addEventListener("change", onSchemeChange);
  else darkMq.addListener(onSchemeChange);

  var nav = document.querySelector(".site-nav");

  function lastNavItem() {
    return nav ? nav.querySelector("a:last-child") : null;
  }

  function updateNavFade() {
    if (!nav) return;
    var overflow = nav.scrollWidth - nav.clientWidth > 2;
    var last = lastNavItem();
    var atEnd = !last || last.getBoundingClientRect().right <= nav.getBoundingClientRect().right + 1;
    nav.classList.toggle("has-overflow", overflow);
    nav.classList.toggle("is-end", !overflow || atEnd);
  }

  function centerCurrentPill() {
    if (!nav) return;
    var current = nav.querySelector('[aria-current="page"]');
    if (!current) return;
    if (nav.scrollWidth - nav.clientWidth <= 2) return;
    var maxScroll = nav.scrollWidth - nav.clientWidth;
    var last = lastNavItem();
    if (current === last) {
      var navRight = nav.getBoundingClientRect().right;
      var pillRight = current.getBoundingClientRect().right;
      nav.scrollLeft = Math.max(0, Math.min(maxScroll, nav.scrollLeft + (pillRight - navRight) + 4));
      return;
    }
    nav.scrollLeft = Math.max(
      0,
      Math.min(maxScroll, current.offsetLeft + current.offsetWidth / 2 - nav.clientWidth / 2)
    );
  }

  if (nav) {
    centerCurrentPill();
    updateNavFade();
    nav.addEventListener("scroll", updateNavFade, { passive: true });
    window.addEventListener("resize", function () {
      centerCurrentPill();
      updateNavFade();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        centerCurrentPill();
        updateNavFade();
      });
    }
  }

  var shells = document.querySelectorAll("details.toc-shell");
  if (!shells.length) return;

  var desktop = window.matchMedia("(min-width: 64rem)");

  function sync() {
    shells.forEach(function (shell) {
      if (desktop.matches) shell.open = true;
    });
  }

  if (!desktop.matches) {
    shells.forEach(function (shell) {
      shell.open = false;
    });
  }

  if (desktop.addEventListener) desktop.addEventListener("change", sync);
  else desktop.addListener(sync);
})();
