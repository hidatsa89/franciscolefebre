/* Francisco LeFebre — minimal landing page. No dependencies. */
(function () {
  "use strict";

  // Flag for the inline head-script failsafe: if this file loads, the
  // IntersectionObserver below owns the reveal; if it doesn't, the
  // failsafe reveals each section after a delay.
  window.__mainLoaded = true;

  /* ---------- Reveal on scroll (one or more sections) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Contact form (Netlify Forms, submitted via fetch) ----------
     The form carries data-netlify="true"; Netlify registers it on deploy
     and accepts POSTs to "/". We submit via fetch so the page doesn't
     reload, then show an inline status. Without JS the form still POSTs
     normally as a fallback. */
  var form = document.querySelector("form.contact__form");
  if (form) {
    var status = form.querySelector(".contact__status");
    var submit = form.querySelector(".contact__submit");
    var submitLabel = submit ? submit.textContent : "Send";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending\u2026";
      }
      setStatus("Sending\u2026", null);

      // Encode as application/x-www-form-urlencoded, including the
      // hidden form-name and the honeypot field.
      var params = new URLSearchParams();
      new FormData(form).forEach(function (value, key) {
        params.append(key, value);
      });

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString()
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          form.reset();
          if (submit) submit.textContent = "Sent";
          setStatus("Thank you \u2014 your message has been sent.", "is-success");
        })
        .catch(function () {
          if (submit) {
            submit.disabled = false;
            submit.textContent = submitLabel;
          }
          setStatus("Something went wrong. Please try again.", "is-error");
        });
    });

    function setStatus(msg, cls) {
      if (!status) return;
      status.hidden = false;
      status.textContent = msg;
      status.className = "contact__status" + (cls ? " " + cls : "");
    }
  }
})();
