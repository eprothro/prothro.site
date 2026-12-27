// Progressive enhancement: hero Copy prompt paints immediately; other /ai/ copy
// buttons still ship hidden and appear once this script runs.
(function () {
  "use strict";

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function selectContents(node) {
    var range = document.createRange();
    range.selectNodeContents(node);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  var status = document.createElement("div");
  status.setAttribute("role", "status");
  status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  document.body.appendChild(status);

  document.querySelectorAll("button[data-copy]").forEach(function (button) {
    var source = document.getElementById(button.dataset.copy);
    if (!source) return;
    var idle = button.innerHTML;
    var timer;
    button.hidden = false;

    button.addEventListener("click", function () {
      copyText(source.textContent.trim()).then(function (ok) {
        if (!ok) selectContents(source);
        button.textContent = ok ? "Copied" : "Text selected";
        button.classList.toggle("is-copied", ok);
        status.textContent = ok ? "Copied to clipboard" : "Copy failed. The text is selected, so you can copy it yourself.";
        clearTimeout(timer);
        timer = setTimeout(function () {
          button.innerHTML = idle;
          button.classList.remove("is-copied");
          status.textContent = "";
        }, 2200);
      });
    });
  });
})();
