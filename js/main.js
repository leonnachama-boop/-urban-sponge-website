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

  /* Interactive city illustration (+ hotspots) */
  var cityData = {
    greenroof: {
      title: "Green Roof",
      text: "Extensive and intensive green roofs retain rainwater on the roof, cool the building through evaporation and create new green space in the city. We plan and install them on commercial, residential and public buildings."
    },
    cistern: {
      title: "Cistern & Rainwater Reuse",
      text: "Downpipes lead rainwater into an underground cistern. The stored water is reused for irrigation and other non-potable applications — and an overflow lets surplus water infiltrate locally instead of entering the sewer."
    },
    swale: {
      title: "Rain Garden / Swale",
      text: "Planted depressions collect runoff from streets and roofs, temporarily store it and let it slowly infiltrate. The topsoil filters pollutants while reducing local flood risk."
    },
    street: {
      title: "Permeable Pavement & Depaving",
      text: "Permeable pavers, gravel surfaces and unsealed areas replace asphalt and concrete, letting rainwater seep into the ground instead of running off into the sewer."
    },
    tree: {
      title: "Street Trees with Enlarged Tree Pits",
      text: "Trees with larger, unsealed root zones store rainwater, provide shade and evaporative cooling — reducing urban heat islands and improving air quality."
    },
    sewer: {
      title: "The Conventional Sewer",
      text: "Without sponge city measures, rainwater is drained away as fast as possible. During heavy rainfall the sewer system overflows — that's exactly what the sponge city principle prevents."
    },
    facade: {
      title: "Facade Greening",
      text: "Climbing plants on building walls catch rainwater, cool the facade through evaporation and improve air quality — a low-cost measure with a big microclimate effect."
    },
    barrel: {
      title: "Rain Barrel",
      text: "A simple barrel at the downspout collects rainwater for watering plants and green spaces — a small measure that visibly reduces drinking water demand."
    }
  };
  var hotspots = document.querySelectorAll(".hotspot");
  var cityTitle = document.getElementById("cityTitle");
  var cityText = document.getElementById("cityText");
  hotspots.forEach(function (hs) {
    hs.addEventListener("click", function () {
      hotspots.forEach(function (h) { h.classList.remove("is-active"); });
      hs.classList.add("is-active");
      var data = cityData[hs.getAttribute("data-spot")];
      if (data) {
        cityTitle.textContent = data.title;
        cityText.textContent = data.text;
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

  /* Before/after slider */
  var baSlider = document.getElementById("baSlider");
  var baRange = document.getElementById("baRange");
  if (baSlider && baRange) {
    baRange.addEventListener("input", function () {
      baSlider.style.setProperty("--pos", baRange.value + "%");
    });
  }

  /* Project gallery filter */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var galleryCards = document.querySelectorAll(".gallery-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var f = btn.getAttribute("data-filter");
      galleryCards.forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-category") === f;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* Play demo video when scrolled into view, pause when out of view */
  var video = document.querySelector(".video-frame video");
  if (video) {
    var playVideo = function () {
      video.defaultMuted = true;
      video.muted = true;
      var p = video.play();
      if (p && p.catch) { p.catch(function () {}); }
    };
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) { playVideo(); } else { video.pause(); }
          });
        },
        { threshold: 0.35 }
      );
      vio.observe(video);
    } else {
      playVideo();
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
