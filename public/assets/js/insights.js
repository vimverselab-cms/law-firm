/* ==========================================================================
   Insights — list with category filter, search, sort and pagination, plus the
   single-article view (?id=...). Everything renders from FIRM.insights.
   ========================================================================== */
(function () {
  "use strict";

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var PAGE = 6;

  var CATEGORY_PRACTICE = {
    "Land & Property": "land",
    "Company": "company",
    "Family": "family",
    "Criminal": "criminal",
    "Tax & VAT": "tax",
    "Immigration": "immigration"
  };

  var state = { category: "all", query: "", sort: "new", visible: PAGE };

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
  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }
  function authorOf(post) {
    return (window.FIRM ? FIRM.lawyers : []).filter(function (l) { return l.id === post.author; })[0];
  }
  function money(n) { return window.CONFIG ? CONFIG.money(n) : "৳" + n; }
  function articleUrl(id) {
    return window.location.href.split("?")[0].split("#")[0] + "?id=" + encodeURIComponent(id);
  }
  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  /* ---------------- list ---------------- */
  function categories() {
    var seen = [];
    FIRM.insights.forEach(function (post) {
      if (seen.indexOf(post.category) === -1) seen.push(post.category);
    });
    return seen;
  }

  function filtered() {
    var q = state.query.trim().toLowerCase();
    var list = FIRM.insights.filter(function (post) {
      if (state.category !== "all" && post.category !== state.category) return false;
      if (!q) return true;
      var haystack = (post.title + " " + post.excerpt + " " + post.category + " " + post.body.join(" ")).toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    list.sort(function (a, b) {
      if (state.sort === "short") return a.readingTime - b.readingTime;
      var diff = new Date(b.date) - new Date(a.date);
      return state.sort === "old" ? -diff : diff;
    });
    return list;
  }

  function cardHTML(post) {
    var author = authorOf(post);
    return '<article class="insight-card">' +
      '<a href="' + articleUrl(post.id) + '" class="img-frame" tabindex="-1" aria-hidden="true">' +
        '<img src="' + esc(post.cover) + '" alt="" width="1200" height="750" loading="lazy" data-fade ' +
          'onerror="this.onerror=null;this.src=\'/assets/img/fallback-article.svg\'">' +
      "</a>" +
      '<div class="insight-meta mt-4"><span>' + esc(post.category) + '</span><span class="dot"></span><span>' +
        post.readingTime + " min read</span></div>" +
      '<h3><a href="' + articleUrl(post.id) + '">' + esc(post.title) + "</a></h3>" +
      "<p>" + esc(post.excerpt) + "</p>" +
      '<div class="insight-foot"><i data-lucide="user" aria-hidden="true"></i><span>' +
        esc(author ? author.name : "Chambers") + "</span></div>" +
      "</article>";
  }

  function renderFilters() {
    var host = document.getElementById("insight-filters");
    if (!host) return;
    var items = [{ id: "all", label: "All notes" }].concat(categories().map(function (c) {
      return { id: c, label: c };
    }));
    host.innerHTML = items.map(function (item) {
      var active = state.category === item.id;
      return '<button type="button" class="chip' + (active ? " is-active" : "") + '" data-category="' +
        esc(item.id) + '" aria-pressed="' + active + '">' + esc(item.label) + "</button>";
    }).join("");
  }

  function renderList() {
    var host = document.getElementById("insight-list");
    var empty = document.getElementById("insight-empty");
    var more = document.getElementById("insight-more");
    var count = document.getElementById("insight-count");
    var chip = document.getElementById("insight-query-chip");
    var chipLabel = document.getElementById("insight-query-label");
    if (!host) return;

    var list = filtered();
    var shown = list.slice(0, state.visible);

    host.innerHTML = shown.map(function (post) { return cardHTML(post); }).join("");
    host.classList.toggle("hidden", list.length === 0);
    if (empty) empty.classList.toggle("hidden", list.length !== 0);

    if (more) {
      more.classList.toggle("hidden", list.length <= state.visible);
      more.textContent = "Show more notes (" + Math.max(0, list.length - state.visible) + ")";
    }

    if (count) {
      var label = list.length + (list.length === 1 ? " note" : " notes");
      if (state.category !== "all") label += " in " + state.category;
      if (state.query.trim()) label += " matching “" + state.query.trim() + "”";
      count.textContent = label;
    }

    if (chip && chipLabel) {
      var hasQuery = !!state.query.trim();
      chip.classList.toggle("hidden", !hasQuery);
      chipLabel.textContent = hasQuery ? "“" + state.query.trim() + "”" : "";
    }

    if (window.App) App.refreshIcons();
  }

  function initList() {
    if (!window.FIRM) return;

    /* featured card */
    var latest = FIRM.insights.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); })[0];
    if (latest) {
      var card = document.getElementById("featured-card");
      var cover = document.getElementById("featured-cover");
      var title = document.getElementById("featured-title");
      if (card) card.href = articleUrl(latest.id);
      if (cover) { cover.src = latest.cover; cover.alt = ""; }
      if (title) title.textContent = latest.title;
    }

    renderFilters();
    renderList();

    var filters = document.getElementById("insight-filters");
    if (filters) {
      filters.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category");
        state.visible = PAGE;
        renderFilters();
        renderList();
      });
    }

    var search = document.getElementById("insight-search");
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value;
        state.visible = PAGE;
        renderList();
      });
    }

    var sort = document.getElementById("insight-sort");
    if (sort) {
      sort.addEventListener("change", function () {
        state.sort = sort.value;
        renderList();
      });
    }

    var chip = document.getElementById("insight-query-chip");
    if (chip) {
      chip.addEventListener("click", function () {
        state.query = "";
        if (search) { search.value = ""; search.focus(); }
        state.visible = PAGE;
        renderList();
      });
    }

    var reset = document.getElementById("insight-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        state = { category: "all", query: "", sort: "new", visible: PAGE };
        if (search) search.value = "";
        if (sort) sort.value = "new";
        renderFilters();
        renderList();
      });
    }

    var more = document.getElementById("insight-more");
    if (more) {
      more.addEventListener("click", function () {
        state.visible += PAGE;
        renderList();
      });
    }
  }

  /* ---------------- article ---------------- */
  function renderArticle(post) {
    var author = authorOf(post);

    document.title = post.title + " — Rahman & Associates";
    setMeta('meta[name="description"]', "content", post.excerpt);
    setMeta('meta[property="og:type"]', "content", "article");
    setMeta('meta[property="og:title"]', "content", post.title);
    setMeta('meta[property="og:description"]', "content", post.excerpt);
    setMeta('meta[property="og:image"]', "content", post.cover);

    var cat = document.getElementById("article-category");
    if (cat) cat.textContent = post.category;

    var title = document.getElementById("article-title");
    if (title) title.textContent = post.title;

    var crumb = document.getElementById("article-crumb");
    if (crumb) crumb.textContent = "Article";

    var meta = document.getElementById("article-meta");
    if (meta) {
      meta.innerHTML = '<span>' + fmtDate(post.date) + "</span>" +
        '<span class="dot"></span><span>' + post.readingTime + " min read</span>" +
        '<span class="dot"></span><span>' + esc(author ? author.name : "Chambers") + "</span>";
    }

    var cover = document.getElementById("article-cover");
    if (cover) {
      cover.src = post.cover;
      cover.alt = "";
    }

    var body = document.getElementById("article-body");
    if (body) {
      body.innerHTML = post.body.map(function (para) { return "<p>" + esc(para) + "</p>"; }).join("");
    }

    var authorHost = document.getElementById("article-author");
    if (authorHost) {
      authorHost.innerHTML = author
        ? '<img src="' + esc(author.photo) + '" alt="Portrait of ' + esc(author.name) + '" width="56" height="56" loading="lazy" class="h-14 w-14 rounded-full object-cover" ' +
            'onerror="this.onerror=null;this.src=\'/assets/img/fallback-portrait.svg\'">' +
          "<div><p class=\"font-display\" style=\"font-size:19px;line-height:1.2;color:var(--text)\">" + esc(author.name) + "</p>" +
          '<p class="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]" style="color:var(--gold-strong)">' + esc(author.title) + "</p>" +
          '<p class="mt-1 max-w-[46ch] text-[12px] leading-relaxed" style="color:var(--muted)">' + esc(author.bio) + "</p></div>"
        : "";
    }

    /* share */
    var share = document.getElementById("article-share");
    if (share) {
      var url = articleUrl(post.id);
      var shareText = post.title + " — " + (window.CONFIG ? CONFIG.firmName : "Rahman & Associates");
      share.innerHTML =
        '<a class="icon-btn" href="https://wa.me/?text=' + encodeURIComponent(shareText + " " + url) +
          '" target="_blank" rel="noopener" aria-label="Share on WhatsApp" style="border-color:var(--border)">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:17px;height:17px"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Z"/></svg></a>' +
        '<button type="button" class="icon-btn" data-share-copy aria-label="Copy link to this article" style="border-color:var(--border)">' +
          '<i data-lucide="link" aria-hidden="true"></i></button>' +
        (navigator.share
          ? '<button type="button" class="icon-btn" data-share-native aria-label="Share this article" style="border-color:var(--border)">' +
            '<i data-lucide="share-2" aria-hidden="true"></i></button>'
          : "");
    }

    /* sidebar practice links */
    var practiceId = CATEGORY_PRACTICE[post.category];
    var practice = (window.FIRM.practices || []).filter(function (p) { return p.id === practiceId; })[0];
    var practicesHost = document.getElementById("article-practices");
    if (practicesHost) {
      practicesHost.innerHTML = practice
        ? '<a class="underline-link" href="/practice?id=' + encodeURIComponent(practice.id) + '">' + esc(practice.name) + "</a>"
        : "";
      practicesHost.innerHTML += '<a class="underline-link" href="/#practice-areas">All practice areas</a>';
    }

    var fee = document.getElementById("article-fee");
    if (fee && window.CONFIG) fee.textContent = money(CONFIG.consultFees.chamber);

    /* related */
    var relatedHost = document.getElementById("related-articles");
    if (relatedHost) {
      var related = FIRM.insights.filter(function (item) {
        return item.id !== post.id && item.category === post.category;
      });
      FIRM.insights.forEach(function (item) {
        if (related.length >= 3) return;
        if (item.id !== post.id && related.indexOf(item) === -1) related.push(item);
      });
      relatedHost.innerHTML = related.slice(0, 3).map(function (item) { return cardHTML(item); }).join("");
    }

    document.getElementById("list-view").classList.add("hidden");
    var article = document.getElementById("article-view");
    article.classList.remove("hidden");

    document.body.classList.add("has-stickybar");
    var bar = document.getElementById("article-bar");
    if (bar) bar.removeAttribute("hidden");

    if (window.lucide) window.lucide.createIcons();
  }

  function initShare(url) {
    document.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-share-copy]");
      if (copyBtn) {
        copyText(url).then(function () {
          if (window.App) App.toast("Link copied", "ok");
        }).catch(function () {
          if (window.App) App.toast("Could not copy. The address is in your browser bar.");
        });
        return;
      }
      var nativeBtn = e.target.closest("[data-share-native]");
      if (nativeBtn && navigator.share) {
        navigator.share({ title: document.title, url: url }).catch(function () {});
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        resolve();
      } catch (err) { reject(err); }
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!window.FIRM) return;
    var id = param("id");
    if (id) {
      var post = FIRM.insights.filter(function (p) { return p.id === id; })[0];
      if (post) {
        renderArticle(post);
        initShare(articleUrl(post.id));
        return;
      }
    }
    initList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
