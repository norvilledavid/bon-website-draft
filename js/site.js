(function () {
  var announce = document.querySelector(".announce");
  if (announce && sessionStorage.getItem("bon-announce-dismissed") === "1") {
    announce.remove();
  }
  var announceBtn = document.querySelector("[data-dismiss-announce]");
  if (announceBtn) {
    announceBtn.addEventListener("click", function () {
      sessionStorage.setItem("bon-announce-dismissed", "1");
      var bar = document.querySelector(".announce");
      if (bar) bar.remove();
    });
  }

  var badge = document.querySelector(".draft-badge");
  if (badge && sessionStorage.getItem("bon-badge-dismissed") === "1") {
    badge.remove();
  }
  var badgeBtn = document.querySelector("[data-dismiss-badge]");
  if (badgeBtn) {
    badgeBtn.addEventListener("click", function () {
      sessionStorage.setItem("bon-badge-dismissed", "1");
      var node = document.querySelector(".draft-badge");
      if (node) node.remove();
    });
  }

  var blocksBtn = document.querySelector("[data-toggle-blocks]");
  if (blocksBtn) {
    var on = sessionStorage.getItem("bon-show-blocks") === "1";
    document.body.classList.toggle("show-blocks", on);
    blocksBtn.setAttribute("aria-pressed", on ? "true" : "false");
    blocksBtn.addEventListener("click", function () {
      var next = !document.body.classList.contains("show-blocks");
      document.body.classList.toggle("show-blocks", next);
      blocksBtn.setAttribute("aria-pressed", next ? "true" : "false");
      sessionStorage.setItem("bon-show-blocks", next ? "1" : "0");
    });
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("nav-open");
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeNav();
      var openDialog = document.querySelector("dialog[open]");
      if (openDialog) openDialog.close();
    }
  });

  var desktop = window.matchMedia("(min-width: 981px)");
  function onDesktop(event) {
    if (event.matches) closeNav();
  }
  if (desktop.addEventListener) desktop.addEventListener("change", onDesktop);
  else if (desktop.addListener) desktop.addListener(onDesktop);

  var dialog = document.getElementById("info-dialog");
  if (dialog) {
    document.querySelectorAll("[data-dialog-title]").forEach(function (button) {
      button.addEventListener("click", function () {
        var title = dialog.querySelector("[data-dialog-heading]");
        var body = dialog.querySelector("[data-dialog-copy]");
        if (title) title.textContent = button.getAttribute("data-dialog-title") || "";
        if (body) body.textContent = button.getAttribute("data-dialog-body") || "";
        if (typeof dialog.showModal === "function") dialog.showModal();
      });
    });
    var close = dialog.querySelector("[data-dialog-close]");
    if (close) close.addEventListener("click", function () { dialog.close(); });
  }

  document.querySelectorAll("form[data-mock]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector("[data-mock-note]");
      if (note) note.hidden = false;
    });
  });
})();
