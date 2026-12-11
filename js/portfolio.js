(function () {
  "use strict";

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".rail-index a[href^='#']"));
  if (!navLinks.length || typeof IntersectionObserver === "undefined") return;

  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      return el ? { id: id, link: link, el: el } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  function setActive(activeId) {
    sections.forEach(function (item) {
      var match = item.id === activeId;
      item.link.classList.toggle("is-active", match);
      if (match) {
        item.link.setAttribute("aria-current", "location");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      var visible = entries
        .filter(function (entry) {
          return entry.isIntersecting;
        })
        .sort(function (a, b) {
          return a.boundingClientRect.top - b.boundingClientRect.top;
        });

      if (visible.length) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-10% 0px -65% 0px",
      threshold: 0
    }
  );

  sections.forEach(function (item) {
    observer.observe(item.el);
  });

  function checkBottom() {
    var doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
      setActive(sections[sections.length - 1].id);
    }
  }

  window.addEventListener("scroll", checkBottom, { passive: true });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var id = link.getAttribute("href").slice(1);
      if (id) setActive(id);
    });
  });
})();
