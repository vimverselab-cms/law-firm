/* ==========================================================================
   Consultation request — validation, saved client details, local history and
   the WhatsApp handoff. No server, no payment, nothing sent automatically.
   ========================================================================== */
(function () {
  "use strict";

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WINDOWS = { morning: "morning", afternoon: "afternoon", evening: "evening" };

  var form, errorBox, errorText, matterField, modeGrid;
  var fields = {};

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function money(n) { return window.CONFIG ? CONFIG.money(n) : "৳" + n; }
  function param(name) {
    try { return new URLSearchParams(window.location.search).get(name); }
    catch (err) {
      var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
      return m ? decodeURIComponent(m[1]) : null;
    }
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
  function remove(key) { try { localStorage.removeItem(key); } catch (err) {} }
  function isoDate(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function stamp(d) {
    var h = d.getHours();
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 || 12;
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + ", " +
      h12 + ":" + String(d.getMinutes()).padStart(2, "0") + " " + suffix;
  }
  function prettyDate(value) {
    var d = new Date(value + "T00:00:00");
    if (isNaN(d.getTime())) return value;
    return d.getDate() + " " + MONTHS[d.getMonth()];
  }

  /* ---------------- setup ---------------- */
  function populate() {
    var areaSelect = fields.area;
    areaSelect.innerHTML = '<option value="">Choose the closest area</option>' +
      FIRM.practices.map(function (p) {
        return '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>";
      }).join("");

    renderLawyers("");

    modeGrid.innerHTML = ["chamber", "phone", "video"].map(function (mode) {
      var icons = { chamber: "building-2", phone: "phone", video: "video" };
      var detail = { chamber: "At Gulshan or Motijheel", phone: "We call you", video: "Google Meet link" };
      return '<label class="mode-option" data-mode="' + mode + '">' +
        '<input type="radio" name="mode" value="' + mode + '"' + (mode === "chamber" ? " checked" : "") + ">" +
        '<span class="m-inner block">' +
          '<i data-lucide="' + icons[mode] + '" class="m-icon" aria-hidden="true"></i>' +
          '<span class="m-name">' + CONFIG.modeLabel(mode) + "</span>" +
          '<span class="m-fee">' + money(CONFIG.consultFees[mode]) + "</span>" +
          '<span class="m-fee" style="font-size:9.5px;opacity:.8">' + detail[mode] + "</span>" +
        "</span>" +
        "</label>";
    }).join("");
    syncMode();

    var chips = document.getElementById("hero-fee-chips");
    if (chips) {
      chips.innerHTML = ["chamber", "phone", "video"].map(function (mode) {
        return '<span class="chip"><i data-lucide="' + (mode === "video" ? "video" : mode === "phone" ? "phone" : "building-2") +
          '" aria-hidden="true"></i>' + CONFIG.modeLabel(mode) + " · " + money(CONFIG.consultFees[mode]) + "</span>";
      }).join("");
    }

    var aside = document.getElementById("aside-fees");
    if (aside) {
      aside.innerHTML = ["chamber", "phone", "video"].map(function (mode) {
        return '<div class="fee-row"><span>' + CONFIG.modeLabel(mode) + " consultation</span><span>" +
          money(CONFIG.consultFees[mode]) + "</span></div>";
      }).join("");
    }

    var fee = document.getElementById("article-fee");
    if (fee) fee.textContent = money(CONFIG.consultFees.chamber);
  }

  function renderLawyers(practiceId, keep) {
    var select = fields.lawyer;
    var list = FIRM.lawyers.filter(function (l) {
      return !practiceId || l.practices.indexOf(practiceId) !== -1;
    });
    select.innerHTML = '<option value="">Any available advocate</option>' +
      list.map(function (l) {
        return '<option value="' + esc(l.id) + '">' + esc(l.name) + " — " + esc(l.title) + "</option>";
      }).join("");
    if (keep) {
      select.value = list.some(function (l) { return l.id === keep; }) ? keep : "";
    }
  }

  function syncMode() {
    var picked = document.querySelector('#mode-grid input[name="mode"]:checked');
    var value = picked ? picked.value : "chamber";
    Array.prototype.forEach.call(modeGrid.querySelectorAll(".mode-option"), function (option) {
      option.classList.toggle("is-picked", option.getAttribute("data-mode") === value);
    });
    return value;
  }

  function selectedMode() {
    var picked = document.querySelector('#mode-grid input[name="mode"]:checked');
    return picked ? picked.value : "chamber";
  }

  /* ---------------- saved details ---------------- */
  function savedProfile() {
    var data = readJSON(CONFIG.storageKeys.client, null);
    return data && typeof data === "object" ? data : null;
  }

  function fillProfile(profile) {
    if (!profile) return;
    if (profile.name) fields.name.value = profile.name;
    if (profile.phone) fields.phone.value = profile.phone;
    if (profile.email) fields.email.value = profile.email;
    var bar = document.getElementById("saved-bar");
    if (bar) {
      bar.classList.remove("hidden");
      bar.classList.add("flex");
    }
  }

  function hideSavedBar() {
    var bar = document.getElementById("saved-bar");
    if (bar) {
      bar.classList.add("hidden");
      bar.classList.remove("flex");
    }
  }

  /* ---------------- errors ---------------- */
  function clearError() {
    if (!errorBox) return;
    errorBox.classList.add("hidden");
    errorText.textContent = "";
  }

  function showError(message, field) {
    errorText.textContent = message;
    errorBox.classList.remove("hidden");
    errorBox.scrollIntoView({ behavior: window.App && App.reducedMotion ? "auto" : "smooth", block: "center" });
    if (field) {
      field.setAttribute("aria-invalid", "true");
      window.setTimeout(function () { field.focus({ preventScroll: true }); }, 120);
    }
  }

  function validPhone(raw) {
    var digits = String(raw || "").replace(/[\s\-()]/g, "");
    return /^(?:\+?88)?01[3-9]\d{8}$/.test(digits);
  }
  function validEmail(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(raw || "").trim());
  }

  /* ---------------- message ---------------- */
  function buildMessage(data) {
    var lines = [];
    lines.push("⚖️ CONSULTATION REQUEST — Ref: " + data.ref);
    lines.push("👤 " + data.name + " · 📞 " + data.phone + (data.email ? " · ✉️ " + data.email : ""));
    lines.push("📂 Area: " + data.areaName + " (" + data.area + ")");
    lines.push("👨‍⚖️ Lawyer: " + (data.lawyerName || "Any") + (data.lawyer ? " (" + data.lawyer + ")" : ""));
    lines.push("🗓️ Preferred: " + data.preferred + " · Mode: " + data.modeLabel + " (" + money(data.fee) + ")");
    if (data.source) lines.push("🔎 Source: " + data.source);
    lines.push("📝 Matter: " + data.matter);
    lines.push("Time: " + data.stamp);
    var text = lines.join("\n");
    if (text.length > 1800) text = text.slice(0, 1797) + "...";
    return text;
  }

  /* ---------------- history ---------------- */
  function history() {
    var list = readJSON(CONFIG.storageKeys.history, []);
    return Array.isArray(list) ? list.filter(function (item) { return item && item.id; }) : [];
  }

  function renderHistory() {
    var section = document.getElementById("history-section");
    var list = document.getElementById("history-list");
    if (!section || !list) return;

    var items = history();
    section.classList.toggle("hidden", items.length === 0);
    if (!items.length) { list.innerHTML = ""; return; }

    list.innerHTML = items.slice(0, 6).map(function (item) {
      var when = item.at ? new Date(item.at) : null;
      var whenLabel = when && !isNaN(when.getTime()) ? stamp(when) : "";
      return '<div class="saved-card" style="cursor:default">' +
        '<i data-lucide="file-clock" class="h-4 w-4 shrink-0" style="color:var(--gold-strong)" aria-hidden="true"></i>' +
        '<div class="min-w-0 flex-1">' +
          '<strong class="font-mono tracking-[0.08em]">' + esc(item.id) + "</strong>" +
          '<span class="truncate">' + esc(item.areaName || item.area || "") + " · " + esc(item.modeLabel || "") +
            " · " + esc(item.preferred || "") + "</span>" +
        "</div>" +
        '<span class="badge-muted badge-outcome" style="border-color:var(--border);color:var(--muted);background:transparent">' +
          (whenLabel ? esc(whenLabel.split(",")[0]) : "Saved") + "</span>" +
        "</div>";
    }).join("");

    if (window.lucide) window.lucide.createIcons();
  }

  /* ---------------- submit ---------------- */
  function collect() {
    var areaId = fields.area.value;
    var practice = FIRM.practices.filter(function (p) { return p.id === areaId; })[0];
    var lawyerId = fields.lawyer.value;
    var lawyer = FIRM.lawyers.filter(function (l) { return l.id === lawyerId; })[0];
    var mode = selectedMode();
    var dateValue = fields.date.value;
    var windowKey = fields.time.value;
    var matter = fields.matter.value.trim();

    return {
      name: fields.name.value.trim(),
      phone: fields.phone.value.trim(),
      email: fields.email.value.trim(),
      area: areaId,
      areaName: practice ? practice.name : "",
      lawyer: lawyerId,
      lawyerName: lawyer ? lawyer.name : "",
      mode: mode,
      modeLabel: CONFIG.modeLabel(mode),
      fee: CONFIG.modeFee(mode),
      dateValue: dateValue,
      windowKey: windowKey,
      preferred: prettyDate(dateValue) + ", " + (WINDOWS[windowKey] || windowKey),
      matter: matter,
      source: fields.source.value,
      consent: fields.consent.checked,
      save: fields.save.checked
    };
  }

  function validate(data) {
    if (data.name.length < 2) return { message: "Please add your full name.", field: fields.name };
    if (!validPhone(data.phone)) return { message: "Please enter a valid Bangladeshi mobile number, for example 01712 345 678.", field: fields.phone };
    if (data.email && !validEmail(data.email)) return { message: "That email address looks incomplete. Remove it or correct it.", field: fields.email };
    if (!data.area) return { message: "Please choose the practice area closest to your matter.", field: fields.area };
    if (!data.dateValue) return { message: "Please choose a preferred date.", field: fields.date };
    var chosen = new Date(data.dateValue + "T00:00:00");
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    if (isNaN(chosen.getTime()) || chosen < today) return { message: "The preferred date cannot be in the past.", field: fields.date };
    if (!data.windowKey) return { message: "Please choose a time window for the consultation.", field: fields.time };
    if (data.matter.length < 15) return { message: "Please describe the matter in at least a sentence (15 characters or more).", field: fields.matter };
    if (!data.consent) return { message: "Please confirm that you understand this website is not legal advice.", field: fields.consent };
    return null;
  }

  function onSubmit(e) {
    e.preventDefault();
    clearError();
    Array.prototype.forEach.call(form.querySelectorAll("[aria-invalid]"), function (el) {
      el.removeAttribute("aria-invalid");
    });

    var data = collect();
    var problem = validate(data);
    if (problem) {
      showError(problem.message, problem.field);
      return;
    }

    var now = new Date();
    var request = {
      id: CONFIG.newRef(),
      at: now.toISOString(),
      name: data.name,
      phone: data.phone,
      email: data.email,
      area: data.area,
      areaName: data.areaName,
      lawyer: data.lawyer,
      lawyerName: data.lawyerName || "Any",
      mode: data.mode,
      modeLabel: data.modeLabel,
      fee: data.fee,
      preferred: data.preferred,
      matter: data.matter,
      source: data.source
    };

    request.stamp = stamp(now);
    request.ref = request.id;
    request.message = buildMessage(request);
    request.url = CONFIG.whatsapp(request.message);

    if (data.save) {
      writeJSON(CONFIG.storageKeys.client, {
        name: data.name,
        phone: data.phone,
        email: data.email,
        savedAt: now.toISOString()
      });
    }

    var list = history();
    list.unshift({
      id: request.id,
      at: request.at,
      areaName: request.areaName,
      modeLabel: request.modeLabel,
      preferred: request.preferred,
      name: request.name
    });
    writeJSON(CONFIG.storageKeys.history, list.slice(0, 20));

    var sendBtn = document.getElementById("send-btn");
    if (sendBtn) {
      sendBtn.setAttribute("aria-disabled", "true");
      sendBtn.style.opacity = "0.75";
    }

    var win = null;
    try { win = window.open(request.url, "_blank"); } catch (err) {}
    if (win) {
      try { win.opener = null; } catch (err) {}
    }

    window.setTimeout(function () {
      if (sendBtn) {
        sendBtn.removeAttribute("aria-disabled");
        sendBtn.style.opacity = "";
      }
      showSuccess(request, !!win);
    }, window.App && App.reducedMotion ? 0 : 260);
  }

  function showSuccess(request, opened) {
    var wrap = document.getElementById("form-wrap");
    var success = document.getElementById("success-wrap");
    var card = document.getElementById("form-card");

    if (wrap) wrap.classList.add("hidden");
    hideSavedBar();
    if (success) success.classList.remove("hidden");

    var ref = document.getElementById("success-ref");
    if (ref) ref.textContent = request.id;

    var link = document.getElementById("success-wa");
    if (link) link.href = request.url;

    if (card) card.scrollIntoView({ behavior: window.App && App.reducedMotion ? "auto" : "smooth", block: "start" });
    if (window.App) {
      App.toast(opened ? "WhatsApp opened with your request" : "Request ready. Tap Open WhatsApp.", "ok");
    }
    if (window.lucide) window.lucide.createIcons();
    renderHistory();
  }

  function startOver() {
    var wrap = document.getElementById("form-wrap");
    var success = document.getElementById("success-wrap");
    if (success) success.classList.add("hidden");
    if (wrap) wrap.classList.remove("hidden");

    form.reset();
    renderLawyers("", "");
    syncMode();
    updateMatterCount();
    clearError();
    var profile = savedProfile();
    if (profile) fillProfile(profile); else hideSavedBar();

    var dateEl = fields.date;
    if (dateEl) dateEl.min = isoDate(new Date());
    if (window.lucide) window.lucide.createIcons();
    var first = document.getElementById("c-name");
    if (first) first.focus({ preventScroll: true });
  }

  function updateMatterCount() {
    var counter = document.getElementById("matter-count");
    if (!counter || !fields.matter) return;
    counter.textContent = fields.matter.value.length + " / 600";
  }

  /* ---------------- boot ---------------- */
  function init() {
    if (!window.CONFIG || !window.FIRM) return;

    form = document.getElementById("consult-form");
    errorBox = document.getElementById("form-error");
    errorText = document.getElementById("form-error-text");
    matterField = document.getElementById("c-matter");
    modeGrid = document.getElementById("mode-grid");
    if (!form || !modeGrid) return;

    fields = {
      name: document.getElementById("c-name"),
      phone: document.getElementById("c-phone"),
      email: document.getElementById("c-email"),
      area: document.getElementById("c-area"),
      lawyer: document.getElementById("c-lawyer"),
      date: document.getElementById("c-date"),
      time: document.getElementById("c-time"),
      matter: matterField,
      source: document.getElementById("c-source"),
      consent: document.getElementById("c-consent"),
      save: document.getElementById("c-save")
    };

    if (fields.date) {
      var today = new Date();
      fields.date.min = isoDate(today);
    }

    populate();
    updateMatterCount();

    /* pre-select from the practice page */
    var areaParam = param("area");
    if (areaParam && FIRM.practices.some(function (p) { return p.id === areaParam; })) {
      fields.area.value = areaParam;
      renderLawyers(areaParam, param("lawyer"));
    }
    var lawyerParam = param("lawyer");
    if (lawyerParam && !fields.lawyer.value) {
      var direct = FIRM.lawyers.filter(function (l) { return l.id === lawyerParam; })[0];
      if (direct) {
        renderLawyers("", direct.id);
      }
    }

    /* saved client details */
    var profile = savedProfile();
    if (profile) fillProfile(profile);

    /* interactions */
    modeGrid.addEventListener("change", syncMode);

    fields.area.addEventListener("change", function () {
      renderLawyers(fields.area.value, fields.lawyer.value);
    });

    fields.matter.addEventListener("input", updateMatterCount);

    form.addEventListener("input", function (e) {
      if (e.target && e.target.removeAttribute) e.target.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", onSubmit);

    var clear = document.getElementById("clear-saved");
    if (clear) {
      clear.addEventListener("click", function () {
        remove(CONFIG.storageKeys.client);
        if (fields.name) fields.name.value = "";
        if (fields.phone) fields.phone.value = "";
        if (fields.email) fields.email.value = "";
        hideSavedBar();
        if (window.App) App.toast("Saved details cleared from this browser");
        if (fields.name) fields.name.focus();
      });
    }

    var clearHistory = document.getElementById("clear-history");
    if (clearHistory) {
      clearHistory.addEventListener("click", function () {
        remove(CONFIG.storageKeys.history);
        renderHistory();
        if (window.App) App.toast("Local history cleared");
      });
    }

    var start = document.getElementById("start-over");
    if (start) start.addEventListener("click", startOver);

    renderHistory();

    if (window.lucide) window.lucide.createIcons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
