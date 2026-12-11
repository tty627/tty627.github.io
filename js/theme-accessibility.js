(function () {
  "use strict";

  var main = document.querySelector("main");
  if (main) {
    if (!main.id) main.id = "main-content";

    var skipLink = document.createElement("a");
    skipLink.className = "fluid-skip-link";
    skipLink.href = "#" + main.id;
    skipLink.textContent = "Skip to main content";
    document.body.insertBefore(skipLink, document.body.firstChild);

    var generatedTitle = main.querySelector('h1[style*="display: none"]');
    if (generatedTitle) {
      generatedTitle.removeAttribute("style");
      generatedTitle.classList.add("fluid-sr-only");
      if (/^\/notes(?:\/page\/\d+)?\/?$/.test(window.location.pathname)) {
        generatedTitle.textContent = "Notes";
      }
    }
  }

  var postTitle = document.getElementById("seo-header");
  if (postTitle) postTitle.classList.add("fluid-sr-only");

  var navToggle = document.getElementById("navbar-toggler-btn");
  if (navToggle) navToggle.setAttribute("aria-label", "Toggle navigation");

  var currentPath = window.location.pathname;
  var activeHref = currentPath.indexOf("/notes/") === 0 ? "/notes/" : currentPath;
  document.querySelectorAll("#navbarSupportedContent a.nav-link[href]").forEach(function (link) {
    if (link.getAttribute("href") === activeHref) {
      link.setAttribute("aria-current", "page");
    }
  });
})();
