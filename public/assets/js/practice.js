/* ==========================================================================
   Practice detail page — reads ?id= from the URL and renders the practice.
   ========================================================================== */
(function () {
  "use strict";

  var ALT = {
    family: "Law reports and busts in a quiet legal library",
    land: "A client signing and sealing a property deed",
    company: "A boardroom table prepared for a corporate meeting",
    criminal: "A wooden judge's gavel resting on its block",
    tax: "Shelves of bound law reports and statute volumes",
    immigration: "The columns and pediment of a courthouse",
    banking: "Two parties shaking hands after signing a facility",
    ip: "A bronze Lady Justice holding the scales"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name); }
    catch (err) {
      var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
      return m ? decodeURIComponent(m[1]) : null;
    }
  }

  function money(n) { return window.CONFIG ? CONFIG.money(n) : "৳" + n; }

  function practiceName(id) {
    var p = window.FIRM.practices.filter(function (item) { return item.id === id; })[0];
    return p ? p.name : "";
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function renderNotFound() {
    var body = document.getElementById("practice-body");
    var related = document.getElementById("related-section");
    var notFound = document.getElementById("practice-notfound");
    if (body) body.classList.add("hidden");
    if (related) related.classList.add("hidden");
    if (notFound) notFound.classList.remove("hidden");
    document.title = "Practice area not found — Rahman & Associates";
  }

  function render() {
    if (!window.FIRM || !window.CONFIG) return;

    var id = param("id");
    var practice = FIRM.practices.filter(function (p) { return p.id === id; })[0];

    if (!practice) {
      if (id) { renderNotFound(); return; }
      practice = FIRM.practices[0];
    }

    var index = FIRM.practices.indexOf(practice);

    /* ---- head / meta ---- */
    document.title = practice.name + " — Rahman & Associates";
    setMeta('meta[name="description"]', "content",
      practice.summary + " Consult " + CONFIG.firmName + " in Dhaka — chamber, phone or video, booked on WhatsApp.");
    setMeta('meta[property="og:title"]', "content", practice.name + " — " + CONFIG.firmName);
    setMeta('meta[property="og:description"]', "content", practice.summary);
    setMeta('meta[property="og:image"]', "content", practice.image);

    /* ---- hero ---- */
    var kicker = document.getElementById("practice-kicker");
    if (kicker) kicker.textContent = "Practice area " + String(index + 1).padStart(2, "0");

    var title = document.getElementById("practice-title");
    if (title) title.textContent = practice.name;

    var crumb = document.getElementById("practice-crumb");
    if (crumb) crumb.textContent = practice.name;

    var summary = document.getElementById("practice-summary");
    if (summary) summary.textContent = practice.summary;

    var image = document.getElementById("practice-image");
    if (image) {
      image.src = practice.image;
      image.alt = ALT[practice.id] || practice.name + " practice";
    }

    var heroFee = document.getElementById("hero-fee");
    if (heroFee) heroFee.textContent = money(CONFIG.consultFees.chamber);

    /* ---- overview ---- */
    var overview = document.getElementById("practice-overview");
    if (overview) {
      overview.innerHTML = practice.overview.map(function (para) {
        return "<p>" + esc(para) + "</p>";
      }).join("");
    }

    /* ---- services ---- */
    var services = document.getElementById("service-list");
    if (services) {
      services.innerHTML = practice.services.map(function (service, i) {
        return '<div class="service-item"><span class="n">' + String(i + 1).padStart(2, "0") + "</span><span>" +
          esc(service) + "</span></div>";
      }).join("");
    }

    /* ---- process ---- */
    var process = document.getElementById("process-list");
    if (process) {
      process.innerHTML = practice.process.map(function (step, i) {
        return '<div class="step"><span class="step-dot">' + String(i + 1).padStart(2, "0") + "</span>" +
          "<h3>" + esc(step.title) + "</h3><p>" + esc(step.text) + "</p></div>";
      }).join("");
    }

    /* ---- lawyers ---- */
    var lawyersHost = document.getElementById("practice-lawyers");
    if (lawyersHost) {
      var lawyers = practice.lawyerIds.map(function (lid) {
        return FIRM.lawyers.filter(function (l) { return l.id === lid; })[0];
      }).filter(Boolean);

      lawyersHost.innerHTML = lawyers.map(function (l) {
        return '<a class="card flex items-center gap-4 p-3 transition hover:shadow-lift" href="/consult?area=' +
          encodeURIComponent(practice.id) + "&amp;lawyer=" + encodeURIComponent(l.id) + '" ' +
          'style="transition:border-color .25s, box-shadow .4s" onmouseover="this.style.borderColor=\'var(--gold)\'" onmouseout="this.style.borderColor=\'var(--border)\'">' +
          '<img src="' + esc(l.photo) + '" alt="Portrait of ' + esc(l.name) + '" width="64" height="64" loading="lazy" class="h-16 w-16 shrink-0 rounded-full object-cover" ' +
            'onerror="this.onerror=null;this.src=\'/assets/img/fallback-portrait.svg\'">' +
          '<span class="min-w-0 flex-1">' +
            '<span class="block font-display text-[19px] leading-tight" style="color:var(--text)">' + esc(l.name) + "</span>" +
            '<span class="mt-0.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em]" style="color:var(--gold-strong)">' + esc(l.title) + "</span>" +
            '<span class="mt-1 block truncate text-[11px]" style="color:var(--muted)">' + esc(l.enrolment) + "</span>" +
          "</span>" +
          '<i data-lucide="arrow-up-right" aria-hidden="true" style="color:var(--gold-strong);width:16px;height:16px;flex:none"></i>' +
          "</a>";
      }).join("");
    }

    /* ---- faqs ---- */
    var faqHost = document.getElementById("practice-faqs");
    if (faqHost) {
      faqHost.innerHTML = practice.faqs.map(function (item, i) {
        return '<div class="faq-item">' +
          '<button type="button" class="faq-trigger" data-faq aria-expanded="false" aria-controls="pr-faq-' + i + '">' +
            "<span>" + esc(item.q) + '</span><span class="faq-icon"><i data-lucide="plus" aria-hidden="true"></i></span>' +
          "</button>" +
          '<div class="faq-panel" id="pr-faq-' + i + '" aria-hidden="true"><div><p>' + esc(item.a) + "</p></div></div>" +
          "</div>";
      }).join("");
    }

    /* ---- fee rows ---- */
    var feeRows = document.getElementById("fee-rows");
    if (feeRows) {
      var modes = [
        { id: "chamber", label: "Chamber (Gulshan or Motijheel)", icon: "building-2" },
        { id: "phone", label: "Phone consultation", icon: "phone" },
        { id: "video", label: "Video consultation", icon: "video" }
      ];
      feeRows.innerHTML = modes.map(function (mode) {
        return '<div class="fee-row' + (mode.id === "chamber" ? " is-picked" : "") + '">' +
          '<span class="flex items-center gap-2"><i data-lucide="' + mode.icon + '" aria-hidden="true" style="width:13px;height:13px"></i>' +
          esc(mode.label) + "</span><span>" + money(CONFIG.consultFees[mode.id]) + "</span></div>";
      }).join("");
    }

    /* ---- consultation links (pre-select this practice) ---- */
    var consultHref = "/consult?area=" + encodeURIComponent(practice.id);
    ["practice-cta", "side-cta", "bar-cta"].forEach(function (bid) {
      var el = document.getElementById(bid);
      if (el) el.href = consultHref;
    });

    var waText = "Hello " + CONFIG.firmName + ", I would like to discuss a " + practice.name +
      " matter. Could I book a consultation?";
    ["practice-wa", "side-wa", "bar-wa"].forEach(function (bid) {
      var el = document.getElementById(bid);
      if (el) {
        el.href = CONFIG.whatsapp(waText);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      }
    });

    /* ---- related practices ---- */
    var relatedHost = document.getElementById("related-practices");
    if (relatedHost) {
      var related = [];
      for (var step = 1; related.length < 3; step++) {
        var candidate = FIRM.practices[(index + step) % FIRM.practices.length];
        if (candidate && candidate.id !== practice.id) related.push(candidate);
      }
      relatedHost.innerHTML = related.map(function (p) {
        return '<a class="practice-card" href="/practice?id=' + encodeURIComponent(p.id) + '" data-tilt data-reveal style="min-height:0">' +
          '<span class="practice-icon"><i data-lucide="' + esc(p.icon) + '" aria-hidden="true"></i></span>' +
          '<h3 class="h-sub mt-4">' + esc(p.name) + "</h3>" +
          "<p>" + esc(p.summary) + "</p>" +
          '<span class="link-arrow mt-4">Open practice <i data-lucide="arrow-right" aria-hidden="true"></i></span>' +
          "</a>";
      }).join("");
    }

    /* ---- structured data for this practice ---- */
    var ld = document.getElementById("practice-ld");
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "practice-ld";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": practice.name,
      "serviceType": practice.name,
      "description": practice.summary,
      "url": window.location.href.split("?")[0] + "?id=" + practice.id,
      "provider": {
        "@type": "LegalService",
        "name": CONFIG.firmName,
        "telephone": CONFIG.contact.phone,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": CONFIG.contact.address,
          "addressLocality": "Dhaka",
          "addressCountry": "BD"
        }
      },
      "areaServed": "Bangladesh",
      "offers": {
        "@type": "Offer",
        "price": CONFIG.consultFees.chamber,
        "priceCurrency": "BDT"
      }
    });

    if (window.lucide) window.lucide.createIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
