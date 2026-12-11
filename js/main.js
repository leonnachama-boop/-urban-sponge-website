/* The Urban Sponge — interactions */
(function () {
  "use strict";

  /* Sticky header state */
  var header = document.querySelector(".site-header");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* Scroll-reveal animations */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Animated counters in hero */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".stat-num");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* Interactive sponge-city principles */
  var principleData = {
    retention: {
      title: "Retention",
      text: "Rainwater is temporarily retained on site instead of being drained away immediately — reducing peak loads on urban drainage systems during heavy rainfall."
    },
    infiltration: {
      title: "Infiltration",
      text: "Rainwater seeps into the ground through permeable surfaces and vegetated areas, replenishing groundwater and restoring the natural water cycle."
    },
    storage: {
      title: "Storage",
      text: "Collected rainwater is stored in tanks and cisterns for later use — a local water reserve for irrigation and other suitable non-potable applications."
    },
    evaporation: {
      title: "Evaporation",
      text: "Water returns to the atmosphere through evaporation and plant transpiration, cooling the urban microclimate and reducing heat island effects."
    },
    reuse: {
      title: "Reuse",
      text: "Stored rainwater is used where drinking water quality is not required — for irrigation, plant watering and other suitable purposes, cutting demand on drinking water supplies."
    }
  };
  var buttons = document.querySelectorAll(".principle");
  var titleEl = document.getElementById("principleTitle");
  var textEl = document.getElementById("principleText");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var data = principleData[btn.getAttribute("data-principle")];
      if (data) {
        titleEl.textContent = data.title;
        textEl.textContent = data.text;
      }
    });
  });

  /* Decorative hero rain */
  var rain = document.getElementById("rain");
  if (rain && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    for (var i = 0; i < 40; i++) {
      var drop = document.createElement("span");
      drop.className = "drop";
      drop.style.left = Math.random() * 100 + "%";
      drop.style.animationDuration = 0.9 + Math.random() * 1.6 + "s";
      drop.style.animationDelay = Math.random() * 2 + "s";
      drop.style.opacity = 0.25 + Math.random() * 0.5;
      rain.appendChild(drop);
    }
  }

  /* Contact form (demo handling) */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    success.hidden = false;
    form.reset();
  });

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
