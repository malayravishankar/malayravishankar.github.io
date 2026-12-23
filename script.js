(function () {
  "use strict";

  // Keep footer year current automatically
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a nav link is clicked
    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  // Subtle reveal on scroll (falls back cleanly if unsupported)
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Highlight active navigation link while scrolling
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".primary-nav a[href^='#']");

  if ("IntersectionObserver" in window && sections.length > 0 && navLinks.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetId = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === targetId);
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: "-72px 0px -45% 0px" }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Copy email button
  var copyBtn = document.getElementById("copy-email-btn");
  var feedbackEl = document.getElementById("copy-feedback");

  if (copyBtn && feedbackEl) {
    var clearTimer = null;

    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "";
      if (!email) return;

      function showStatus(message) {
        feedbackEl.textContent = message;
        if (clearTimer) {
          window.clearTimeout(clearTimer);
        }
        clearTimer = window.setTimeout(function () {
          feedbackEl.textContent = "";
        }, 3000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showStatus("Email address copied to clipboard.");
          })
          .catch(function () {
            showStatus("Could not copy automatically. Please use " + email);
          });
      } else {
        var temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showStatus("Email address copied to clipboard.");
        } catch (err) {
          showStatus("Could not copy automatically. Please use " + email);
        }
        document.body.removeChild(temp);
      }
    });
  }

  // Print / Save PDF button
  var printBtn = document.getElementById("print-page-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
})();
