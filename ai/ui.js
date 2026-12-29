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
  var desktop = window.matchMedia("(min-width: 64rem)");

  function syncToc() {
    shells.forEach(function (shell) {
      if (desktop.matches) shell.open = true;
    });
  }

  if (shells.length) {
    if (!desktop.matches) {
      shells.forEach(function (shell) {
        shell.open = false;
      });
    }
    if (desktop.addEventListener) desktop.addEventListener("change", syncToc);
    else desktop.addListener(syncToc);
  }

  var optionalFolds = document.querySelectorAll("details.optional-fold");

  function optionalFoldFor(node) {
    while (node && node !== document.body) {
      if (node.matches && node.matches("details.optional-fold")) return node;
      node = node.parentNode;
    }
    return null;
  }

  function hashId() {
    var raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return "";
    try {
      return decodeURIComponent(raw);
    } catch (error) {
      return raw;
    }
  }

  function landOn(target) {
    if (!target) return;
    var land = function () {
      target.scrollIntoView({ block: "start", inline: "nearest" });
    };
    land();
    requestAnimationFrame(function () {
      land();
      setTimeout(land, 40);
    });
  }

  function openOptionalFoldForHash() {
    var id = hashId();
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    var fold = optionalFoldFor(target);
    if (!fold && target.matches && target.matches("details.optional-fold")) fold = target;
    if (!fold) return;
    fold.open = true;
    landOn(target);
  }

  function forwardToSamples() {
    var path = location.pathname.replace(/index\.html$/, "");
    if (path !== "/ai/model/" && path !== "/ai/model") return false;
    var id = hashId();
    if (id !== "project-based-businesses" && id !== "adapting-this-to-a-household") return false;
    location.replace("/ai/examples/" + location.search + "#" + id);
    return true;
  }

  if (!forwardToSamples()) {
    window.addEventListener("hashchange", forwardToSamples);
  }

  if (optionalFolds.length) {
    openOptionalFoldForHash();
    window.addEventListener("hashchange", openOptionalFoldForHash);
    window.addEventListener("beforeprint", function () {
      optionalFolds.forEach(function (fold) {
        fold.open = true;
      });
    });
    document.addEventListener("click", function (event) {
      var link = event.target.closest && event.target.closest('a[href^="#"]');
      if (!link) return;
      var id = (link.getAttribute("href") || "").replace(/^#/, "");
      try {
        id = decodeURIComponent(id);
      } catch (error) {}
      var target = id ? document.getElementById(id) : null;
      var fold = target ? optionalFoldFor(target) : null;
      if (!fold) return;
      fold.open = true;
      landOn(target);
    });
  }

  var folds = document.querySelectorAll("details.sample-fold");
  if (!folds.length) return;

  function foldFor(node) {
    while (node && node !== document.body) {
      if (node.matches && node.matches("details.sample-fold")) return node;
      node = node.parentNode;
    }
    return null;
  }

  function openFoldForHash() {
    var id = (location.hash || "").replace(/^#/, "");
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    var fold = foldFor(target);
    if (fold) fold.open = true;
  }

  function syncFolds() {
    folds.forEach(function (fold) {
      fold.open = desktop.matches;
    });
    if (!desktop.matches) openFoldForHash();
  }

  function keepDesktopOpen(event) {
    if (desktop.matches) event.currentTarget.open = true;
  }

  syncFolds();
  folds.forEach(function (fold) {
    fold.addEventListener("toggle", keepDesktopOpen);
  });

  if (desktop.addEventListener) desktop.addEventListener("change", syncFolds);
  else desktop.addListener(syncFolds);

  window.addEventListener("hashchange", openFoldForHash);
  window.addEventListener("beforeprint", function () {
    folds.forEach(function (fold) {
      fold.open = true;
    });
  });
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = (link.getAttribute("href") || "").replace(/^#/, "");
    var target = id ? document.getElementById(id) : null;
    var fold = target ? foldFor(target) : null;
    if (fold) fold.open = true;
  });
})();
