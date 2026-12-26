(function () {
  "use strict";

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
