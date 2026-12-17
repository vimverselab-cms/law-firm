/* ==========================================================================
   Rahman & Associates — shared shell
   Theme switching, mobile drawer, toasts, WhatsApp bubble, back-to-top,
   scroll reveals, counters, 3D tilt and the hero scales.
   Loaded on every page; page-specific scripts build on window.App.
   ========================================================================== */
(function () {
  "use strict";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var THEME_KEY = (window.CONFIG && CONFIG.storageKeys.theme) || "lg.theme.v1";

  var NAV = [
    { label: "Practice areas", href: "/#practice-areas" },
    { label: "Lawyers", href: "/#lawyers" },
    { label: "Results", href: "/#results" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" }
  ];

  /* ---------------- small helpers ---------------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function refreshIcons() { if (window.lucide) window.lucide.createIcons(); }

  /* ---------------- scroll lock (shared by overlays) ---------------- */
  var locks = 0;
  function lockScroll() {
    locks++;
    document.body.style.overflow = "hidden";
  }
  function unlockScroll() {
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = "";
  }

  /* ---------------- theme ---------------- */
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }

  function syncThemeUI() {
    var dark = currentTheme() === "dark";
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0B1220" : "#F5F3EF");
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
    });
    var label = document.documentElement.getAttribute("data-theme") || currentTheme();
    document.documentElement.setAttribute("data-theme", label);
  }

  function setTheme(theme, animate) {
    var dark = theme === "dark";
    if (animate && !REDUCED) {
      document.documentElement.classList.add("theme-anim");
      window.setTimeout(function () {
        document.documentElement.classList.remove("theme-anim");
      }, 280);
    }
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try { localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch (err) {}
    syncThemeUI();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    e.preventDefault();
    setTheme(currentTheme() === "dark" ? "light" : "dark", true);
  });

  /* ---------------- toast ---------------- */
  function toast(message, kind) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = '<i data-lucide="' + (kind === "ok" ? "check" : "info") + '" aria-hidden="true"></i><span>' +
      esc(message) + "</span>";
    el.classList.toggle("toast--ok", kind === "ok");
    refreshIcons();
    el.classList.add("is-visible");
    clearTimeout(el._timer);
    el._timer = window.setTimeout(function () { el.classList.remove("is-visible"); }, 3200);
  }

  /* ---------------- mobile drawer (injected, identical everywhere) ------ */
  function buildDrawer() {
    if (document.getElementById("nav-drawer")) return;

    var links = NAV.map(function (item, i) {
      return '<a class="drawer-link" href="' + item.href + '" style="--i:' + i + '">' +
        esc(item.label) + '<i data-lucide="arrow-up-right" aria-hidden="true"></i></a>';
    }).join("");

    var wa = window.CONFIG ? CONFIG.whatsappHello() : "https://wa.me/";

    var html =
      '<div class="overlay" id="nav-drawer" aria-hidden="true">' +
        '<div class="overlay-scrim" data-drawer-close></div>' +
        '<div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Site menu">' +
          '<div class="drawer-head">' +
            '<span class="eyebrow">Menu</span>' +
            '<button type="button" class="icon-btn" data-drawer-close aria-label="Close menu">' +
              '<i data-lucide="x" aria-hidden="true"></i></button>' +
          '</div>' +
          '<nav class="drawer-links" aria-label="Mobile">' + links + "</nav>" +
          '<div class="drawer-foot">' +
            '<div class="drawer-theme-row">' +
              '<span>Appearance</span>' +
              '<button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="Switch theme" aria-pressed="false">' +
                '<span class="t-icon t-moon"><i data-lucide="moon" aria-hidden="true"></i></span>' +
                '<span class="t-icon t-sun"><i data-lucide="sun" aria-hidden="true"></i></span>' +
              '</button>' +
            '</div>' +
            '<a href="/consult" class="btn btn-primary btn-block">Book consultation</a>' +
            '<a href="' + wa + '" target="_blank" rel="noopener" class="btn btn-ghost btn-block mt-2.5">' +
              '<i data-lucide="message-circle" aria-hidden="true"></i> WhatsApp chambers</a>' +
            '<p id="drawer-phone" class="mt-4 text-[10.5px] leading-relaxed" style="color:var(--muted)">' +
              esc((window.CONFIG ? CONFIG.contact.phone : "") + " · " + (window.CONFIG ? CONFIG.contact.hours : "")) + "</p>" +
          "</div>" +
        "</div>" +
      "</div>";

    document.body.insertAdjacentHTML("beforeend", html);
    var drawer = document.getElementById("nav-drawer");
    var panel = drawer.querySelector(".drawer-panel");
    var lastFocus = null;

    function openDrawer() {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      lockScroll();
      window.setTimeout(function () {
        var first = panel.querySelector("a, button");
        if (first) first.focus({ preventScroll: true });
      }, 120);
    }
    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      unlockScroll();
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-menu-open]")) { e.preventDefault(); openDrawer(); return; }
      if (e.target.closest("[data-drawer-close]")) { e.preventDefault(); closeDrawer(); return; }
      var link = e.target.closest(".drawer-link");
      if (link && drawer.contains(link)) closeDrawer();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
      if (e.key !== "Tab" || !drawer.classList.contains("is-open")) return;
      var focusables = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------------- WhatsApp bubble + back to top ---------------- */
  function buildBubble() {
    if (document.querySelector(".wa-bubble")) return;
    var href = window.CONFIG ? CONFIG.whatsappHello() : "https://wa.me/";
    var bubble = document.createElement("a");
    bubble.className = "wa-bubble";
    bubble.href = href;
    bubble.target = "_blank";
    bubble.rel = "noopener";
    bubble.setAttribute("aria-label", "Talk to a lawyer on WhatsApp");
    bubble.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Zm4.47-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.11-.22-.17-.46-.29Z"/></svg>' +
      '<span class="wa-tip">Talk to a lawyer</span>';
    document.body.appendChild(bubble);

    if (REDUCED) return;
    var bubbleKey = (window.CONFIG && CONFIG.storageKeys.bubble) || "lg.bubble.v1";
    var seen = false;
    try { seen = localStorage.getItem(bubbleKey) === "1"; } catch (err) {}
    if (!seen) {
      window.setTimeout(function () {
        bubble.classList.add("is-tip");
        window.setTimeout(function () { bubble.classList.remove("is-tip"); }, 5200);
        try { localStorage.setItem(bubbleKey, "1"); } catch (err) {}
      }, 4000);
    }
  }

  function buildToTop() {
    if (document.querySelector(".to-top")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = '<i data-lucide="arrow-up" aria-hidden="true"></i>';
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
    });
    document.body.appendChild(btn);
  }

  /* ---------------- header + scroll UI ---------------- */
  function initScrollUI() {
    var header = document.getElementById("site-header");
    var toTop = document.querySelector(".to-top");
    var ticking = false;

    function update() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      if (toTop) toTop.classList.toggle("is-visible", y > 640);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------- reveal + counters ---------------- */
  function initReveal() {
    var items = $$("[data-reveal]");
    if (!items.length) return;
    if (REDUCED || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var counters = $$("[data-count]");
    if (!counters.length) return;

    function run(el) {
      var target = Number(el.getAttribute("data-count"));
      var decimals = Number(el.getAttribute("data-decimals") || 0);
      var suffix = el.getAttribute("data-suffix") || "";
      if (!isFinite(target)) return;
      if (REDUCED) {
        el.textContent = format(target, decimals) + suffix;
        return;
      }
      var duration = Number(el.getAttribute("data-duration") || 1500);
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(target * eased, decimals) + suffix;
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = format(target, decimals) + suffix;
      }
      window.requestAnimationFrame(step);
    }
    function format(value, decimals) {
      if (decimals > 0) return Number(value).toFixed(decimals);
      return Math.round(value).toLocaleString("en-US");
    }

    /* printing happens without scrolling: write final values before the
       print dialog snapshots the page */
    function finalizeForPrint() {
      counters.forEach(function (el) {
        var target = Number(el.getAttribute("data-count"));
        if (!isFinite(target)) return;
        el.textContent = format(target, Number(el.getAttribute("data-decimals") || 0)) +
          (el.getAttribute("data-suffix") || "");
      });
      $$("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
    }
    window.addEventListener("beforeprint", finalizeForPrint);
    if (window.matchMedia) {
      var printQuery = window.matchMedia("print");
      if (printQuery.addEventListener) {
        printQuery.addEventListener("change", function (e) {
          if (e.matches) finalizeForPrint();
        });
      }
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) {
      if (!el.closest("[data-reveal]")) io.observe(el);
    });
    /* counters inside revealed blocks start when the block reveals */
    $$("[data-reveal]").forEach(function (block) {
      if (!block.querySelector("[data-count]")) return;
      var ob = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        $$("[data-count]", block).forEach(function (el) {
          if (el.dataset.counted) return;
          el.dataset.counted = "1";
          run(el);
        });
        ob.disconnect();
      }, { threshold: 0.35 });
      ob.observe(block);
    });
  }

  /* ---------------- 3D tilt ---------------- */
  function initTilt() {
    if (REDUCED || !FINE_POINTER) return;
    $$("[data-tilt]").forEach(function (card) {
      var raf = null;
      var target = { x: 0, y: 0 };
      var current = { x: 0, y: 0 };

      function loop() {
        current.x += (target.x - current.x) * 0.16;
        current.y += (target.y - current.y) * 0.16;
        card.style.setProperty("--ry", current.x.toFixed(2) + "deg");
        card.style.setProperty("--rx", current.y.toFixed(2) + "deg");
        if (Math.abs(current.x - target.x) > 0.05 || Math.abs(current.y - target.y) > 0.05) {
          raf = window.requestAnimationFrame(loop);
        } else {
          raf = null;
        }
      }
      function kick() { if (!raf) raf = window.requestAnimationFrame(loop); }

      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        target.x = px * 7;
        target.y = -py * 6;
        kick();
      });
      card.addEventListener("pointerleave", function () {
        target.x = 0;
        target.y = 0;
        kick();
      });
    });
  }

  /* ---------------- hero scales parallax ---------------- */
  function initScales() {
    var stage = document.querySelector("[data-scales]");
    if (!stage) return;
    var scales = stage.querySelector(".scales");
    var cards = $$(".float-card", stage);
    if (!scales) return;
    if (REDUCED || !FINE_POINTER) return;

    var target = { x: 0, y: 0, mx: 0, my: 0 };
    var current = { x: 0, y: 0, mx: 0, my: 0 };
    var raf = null;

    function loop() {
      ["x", "y", "mx", "my"].forEach(function (k) {
        current[k] += (target[k] - current[k]) * 0.08;
      });
      scales.style.setProperty("--sy", current.x.toFixed(2) + "deg");
      scales.style.setProperty("--sx", (4 + current.y).toFixed(2) + "deg");
      cards.forEach(function (card, i) {
        var depth = (i + 1) * 3.2;
        card.style.setProperty("--fx", (current.mx * depth).toFixed(1) + "px");
        card.style.setProperty("--fy", (current.my * depth * 0.7).toFixed(1) + "px");
      });
      var moving = Math.abs(current.x - target.x) > 0.02 || Math.abs(current.y - target.y) > 0.02 ||
        Math.abs(current.mx - target.mx) > 0.1 || Math.abs(current.my - target.my) > 0.1;
      raf = moving ? window.requestAnimationFrame(loop) : null;
    }
    function kick() { if (!raf) raf = window.requestAnimationFrame(loop); }

    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      target.x = px * 9;
      target.y = -py * 7;
      target.mx = px * 2;
      target.my = py * 2;
      kick();
    });
    stage.addEventListener("pointerleave", function () {
      target.x = 0; target.y = 0; target.mx = 0; target.my = 0;
      kick();
    });
  }

  /* ---------------- FAQ accordion ---------------- */
  function initFaqs() {
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-faq]");
      if (!trigger) return;
      var item = trigger.closest(".faq-item");
      if (!item) return;
      var group = item.parentElement;
      var isOpen = item.classList.contains("is-open");

      $$(".faq-item.is-open", group).forEach(function (other) {
        if (other === item) return;
        other.classList.remove("is-open");
        var btn = other.querySelector("[data-faq]");
        if (btn) btn.setAttribute("aria-expanded", "false");
        var panel = other.querySelector(".faq-panel");
        if (panel) panel.setAttribute("aria-hidden", "true");
      });

      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      var ownPanel = item.querySelector(".faq-panel");
      if (ownPanel) ownPanel.setAttribute("aria-hidden", String(isOpen));
    });
  }

  /* ---------------- footer + nav helpers ---------------- */
  function initFooter() {
    var yearEls = $$("[data-year]");
    yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });

    var practiceList = $("[data-footer-practices]");
    if (practiceList && window.FIRM) {
      practiceList.innerHTML = FIRM.practices.map(function (p) {
        return '<a href="/practice?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a>";
      }).join("");
    }

    var path = location.pathname.split("/").pop() || "/";
    $$("[data-nav]").forEach(function (link) {
      var href = link.getAttribute("href") || "";
      if (href.split("?")[0] === path) link.setAttribute("aria-current", "page");
    });
  }

  function initImages() {
    $$("img[data-fade]").forEach(function (img) {
      if (img.complete && img.naturalWidth > 0) img.classList.add("is-loaded");
      else img.addEventListener("load", function () { img.classList.add("is-loaded"); }, { once: true });
    });
  }

  /* ---------------- config-driven text + links ---------------- */
  function applyConfig() {
    if (!window.CONFIG) return;

    $$("[data-wa]").forEach(function (a) {
      var kind = a.getAttribute("data-wa");
      if (kind === "insights") {
        a.href = CONFIG.whatsapp("Hello " + CONFIG.firmName + ", please add me to the legal insights list.");
      } else {
        a.href = CONFIG.whatsappHello();
      }
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });

    $$("[data-disclaimer]").forEach(function (el) { el.textContent = CONFIG.disclaimer; });

    $$("[data-contact]").forEach(function (el) {
      var key = el.getAttribute("data-contact");
      var value = key === "wa" ? CONFIG.whatsappDisplay : (CONFIG.contact[key] || "");
      if (value) el.textContent = value;
      var link = el.closest("a");
      if (!link) return;
      if (key === "phone") link.href = "tel:" + CONFIG.contact.phoneHref;
      if (key === "email") link.href = "mailto:" + CONFIG.contact.emailHref;
      if (key === "wa") link.href = CONFIG.whatsappHello();
    });

    var waNumber = $("#drawer-phone");
    if (waNumber) waNumber.textContent = CONFIG.contact.phone + " · " + CONFIG.contact.hours;
  }

  /* ---------------- landing renders ---------------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function practiceName(id) {
    var found = (window.FIRM ? FIRM.practices : []).filter(function (p) { return p.id === id; })[0];
    return found ? found.name : "";
  }

  function renderPractices() {
    var host = document.getElementById("practice-grid");
    if (!host || !window.FIRM) return;
    host.innerHTML = FIRM.practices.map(function (p, i) {
      var tags = p.services.slice(0, 3).map(function (s) {
        return '<span class="practice-tag">' + esc(s) + "</span>";
      }).join("");
      return '<article class="practice-card" data-tilt data-reveal style="--d:' + (i * 45) + 'ms">' +
        '<span class="p-index">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="practice-icon"><i data-lucide="' + esc(p.icon) + '" aria-hidden="true"></i></span>' +
        '<h3 class="h-sub"><a href="/practice?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a></h3>" +
        "<p>" + esc(p.summary) + "</p>" +
        '<div class="practice-tags">' + tags + "</div>" +
        '<span class="link-arrow">View practice <i data-lucide="arrow-right" aria-hidden="true"></i></span>' +
        "</article>";
    }).join("");
  }

  function renderLawyers() {
    var host = document.getElementById("lawyer-grid");
    if (!host || !window.FIRM) return;
    host.innerHTML = FIRM.lawyers.map(function (l, i) {
      var tags = l.practices.slice(0, 2).map(function (id) {
        return "<span>" + esc(practiceName(id)) + "</span>";
      }).join("");
      return '<article class="lawyer-card" data-reveal style="--d:' + (i * 45) + 'ms">' +
        '<div class="lawyer-photo">' +
          '<img src="' + esc(l.photo) + '" alt="Portrait of ' + esc(l.name) + '" width="800" height="1000" loading="lazy" data-fade ' +
            'onerror="this.onerror=null;this.src=\'/assets/img/fallback-portrait.svg\'">' +
        "</div>" +
        '<div class="lawyer-body">' +
          '<h3 class="lawyer-name">' + esc(l.name) + "</h3>" +
          '<p class="lawyer-title">' + esc(l.title) + "</p>" +
          '<p class="lawyer-enrol">' + esc(l.enrolment) + "</p>" +
          '<div class="lawyer-tags">' + tags + "</div>" +
          '<a class="link-arrow mt-3" href="/consult?lawyer=' + encodeURIComponent(l.id) + '">Request a meeting <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>' +
        "</div>" +
        "</article>";
    }).join("");
  }

  function renderResults() {
    var host = document.getElementById("results-list");
    if (!host || !window.FIRM) return;
    host.innerHTML = FIRM.results.map(function (r, i) {
      return '<article class="result-row">' +
        '<span class="result-num">' + String(i + 1).padStart(2, "0") + "</span>" +
        "<div>" +
          '<h3 class="result-title">' + esc(r.title) + "</h3>" +
          '<p class="result-summary">' + esc(r.summary) + "</p>" +
          '<div class="result-meta">' +
            "<span>" + esc(practiceName(r.practice)) + "</span>" +
            "<span>·</span><span>" + esc(r.forum) + "</span>" +
            "<span>·</span><span>" + esc(r.year) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="result-outcome">' +
          '<span class="badge-outcome">' + esc(r.outcome) + "</span>" +
        "</div>" +
        "</article>";
    }).join("");
  }

  function renderInsights() {
    var host = document.getElementById("insight-grid");
    if (!host || !window.FIRM) return;
    var list = FIRM.insights.slice().sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    }).slice(0, 3);

    host.innerHTML = list.map(function (post, i) {
      var author = FIRM.lawyers.filter(function (l) { return l.id === post.author; })[0];
      return '<article class="insight-card" data-reveal style="--d:' + (i * 60) + 'ms">' +
        '<a href="/insights?id=' + encodeURIComponent(post.id) + '" class="img-frame" tabindex="-1" aria-hidden="true">' +
          '<img src="' + esc(post.cover) + '" alt="" width="1200" height="750" loading="lazy" data-fade ' +
            'onerror="this.onerror=null;this.src=\'/assets/img/fallback-article.svg\'">' +
        "</a>" +
        '<div class="insight-meta mt-4"><span>' + esc(post.category) + '</span><span class="dot"></span><span>' +
          post.readingTime + " min read</span></div>" +
        "<h3><a href=\"/insights?id=" + encodeURIComponent(post.id) + '">' + esc(post.title) + "</a></h3>" +
        "<p>" + esc(post.excerpt) + "</p>" +
        '<div class="insight-foot"><i data-lucide="calendar" aria-hidden="true"></i><span>' + fmtDate(post.date) +
          "</span><span class=\"dot\" style=\"width:3px;height:3px;border-radius:50%;background:var(--gold)\"></span><span>" +
          esc(author ? author.name : "Chambers") + "</span></div>" +
        "</article>";
    }).join("");
  }

  function renderFaqs() {
    var host = document.getElementById("faq-list");
    if (!host || !window.FIRM) return;
    host.innerHTML = FIRM.faqs.map(function (item, i) {
      var open = i === 0;
      return '<div class="faq-item' + (open ? " is-open" : "") + '">' +
        '<button type="button" class="faq-trigger" data-faq aria-expanded="' + (open ? "true" : "false") +
          '" aria-controls="faq-panel-' + i + '">' +
          "<span>" + esc(item.q) + '</span><span class="faq-icon"><i data-lucide="plus" aria-hidden="true"></i></span>' +
        "</button>" +
        '<div class="faq-panel" id="faq-panel-' + i + '" aria-hidden="' + (open ? "false" : "true") + '">' +
          "<div><p>" + esc(item.a) + "</p></div>" +
        "</div>" +
        "</div>";
    }).join("");
  }

  function renderOffices() {
    var host = document.getElementById("office-list");
    if (!host || !window.CONFIG) return;
    host.innerHTML = CONFIG.offices.map(function (office) {
      return '<article class="office-card card">' +
        '<h3 class="office-name">' + esc(office.name) + "</h3>" +
        '<div class="office-row"><i data-lucide="map-pin" aria-hidden="true"></i><span>' + esc(office.address) + "</span></div>" +
        '<div class="office-row"><i data-lucide="clock" aria-hidden="true"></i><span>' + esc(office.hours) + "</span></div>" +
        '<div class="office-row"><i data-lucide="phone" aria-hidden="true"></i><span>' + esc(office.phone) + "</span></div>" +
        '<a class="btn btn-ghost btn-sm mt-1 self-start" href="https://www.google.com/maps/search/?api=1&amp;query=' +
          encodeURIComponent(office.mapQuery) + '" target="_blank" rel="noopener">' +
          "Get directions <i data-lucide=\"arrow-up-right\" aria-hidden=\"true\"></i></a>" +
        "</article>";
    }).join("");
  }

  function initTestimonials() {
    var host = document.getElementById("testimonial-body");
    var dots = document.getElementById("testimonial-dots");
    if (!host || !window.FIRM || !FIRM.testimonials.length) return;

    var list = FIRM.testimonials;
    var index = 0;
    var timer = null;
    var paused = false;

    function paint() {
      var t = list[index];
      host.innerHTML =
        '<blockquote class="testimonial-quote">“' + esc(t.quote) + '”</blockquote>' +
        '<div class="testimonial-person">' +
          '<span class="testimonial-avatar">' + esc(t.initials) + "</span>" +
          "<div><strong>" + esc(t.initials) + "</strong><span>" + esc(t.detail) + " · " + esc(t.matter) + "</span></div>" +
        "</div>";
      if (dots) {
        dots.innerHTML = list.map(function (_, i) {
          return '<button type="button" class="slider-dot" role="tab" aria-selected="' + (i === index) +
            '" aria-label="Testimonial ' + (i + 1) + '" data-dot="' + i + '"></button>';
        }).join("");
      }
    }

    function go(next) {
      index = (next + list.length) % list.length;
      host.classList.add("is-swapping");
      window.setTimeout(function () {
        paint();
        host.classList.remove("is-swapping");
      }, REDUCED ? 0 : 180);
    }

    function start() {
      if (REDUCED) return;
      stop();
      timer = window.setInterval(function () {
        if (!paused) go(index + 1);
      }, 8000);
    }
    function stop() { if (timer) window.clearInterval(timer); timer = null; }

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-testimonial]");
      if (btn) {
        go(index + (btn.getAttribute("data-testimonial") === "next" ? 1 : -1));
        start();
        return;
      }
      var dot = e.target.closest("[data-dot]");
      if (dot && dots && dots.contains(dot)) {
        go(Number(dot.getAttribute("data-dot")));
        start();
      }
    });

    host.addEventListener("mouseenter", function () { paused = true; });
    host.addEventListener("mouseleave", function () { paused = false; });
    host.addEventListener("focusin", function () { paused = true; });
    host.addEventListener("focusout", function () { paused = false; });

    paint();
    start();
  }

  function initMarquee() {
    var track = document.getElementById("marquee-track");
    if (!track) return;
    if (!track.dataset.cloned) {
      track.innerHTML += track.innerHTML;
      track.dataset.cloned = "1";
    }
  }

  function initTopButtons() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-top]");
      if (!btn) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
    });
  }

  function renderLanding() {
    renderPractices();
    renderLawyers();
    renderResults();
    renderInsights();
    renderFaqs();
    renderOffices();
    initTestimonials();
    initMarquee();
  }

  /* ---------------- public API ---------------- */
  window.App = {
    esc: esc,
    toast: toast,
    readJSON: readJSON,
    writeJSON: writeJSON,
    refreshIcons: refreshIcons,
    lockScroll: lockScroll,
    unlockScroll: unlockScroll,
    reducedMotion: REDUCED,
    nav: NAV
  };

  /* ---------------- boot ---------------- */
  function boot() {
    syncThemeUI();
    buildDrawer();
    buildBubble();
    buildToTop();
    initScrollUI();
    initFooter();
    initTopButtons();
    applyConfig();
    renderLanding();
    initFaqs();
    initTilt();
    initScales();
    initReveal();
    initCounters();
    initImages();
    refreshIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
