/* Francisco LeFebre — minimal landing page. No dependencies. */
(function () {
  "use strict";

  // Flag for the inline head-script failsafe: if this file loads, the
  // IntersectionObserver below owns the reveal; if it doesn't, the
  // failsafe reveals the section after a delay.
  window.__mainLoaded = true;

  var reveal = document.querySelector(".reveal");
  if (reveal) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });
      io.observe(reveal);
    } else {
      reveal.classList.add("is-visible");
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
