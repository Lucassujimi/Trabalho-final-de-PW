(function () {
  "use strict";

  var topbar = document.getElementById("topbar");
  function onScroll() {
    topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = document.querySelectorAll(".menu__btn");
  var sections = ["sobre", "servicos"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActive(id) {
    links.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { io.observe(s); });

    var hero = document.getElementById("inicio");
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) setActive("");
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
