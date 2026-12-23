/* The Divine Gurukul — app code part 80.
   Patterns learned from the best reading / learning / listening apps
   (Kindle & Apple Books reader comfort, Libby's calm library, Khan
   Academy's resume-first home, podcast players' sleep timer + skip),
   rebuilt in Gurukul style — no copied branding, no pressure tactics
   (no fake ratings, discounts, countdowns or phone walls):
   - Lectures: skip back 15s / forward 30s, a sleep timer
     (15 / 30 / 60 min / off) that pauses gently and remembers the
     place, and an "Up next" line so the path ahead is clear.
   - Books: "minutes left in this chapter" in the reader, and a calm
     sepia / night reading theme beside the text-size controls.
   - App home: a gentle sadhana-days note — it only ever counts days
     you came, never scolds a missed day.
   - Aushadhi: a "Caution first" filter that shows only plants with
     strong safety warnings, so toxic herbs are easy to study safely.
     Educational only; no dosage, no treatment claims are added here. */

(function () {
  "use strict";
  function curLang() { return (typeof lang !== "undefined" && lang) || "en"; }
  function A(en, hi) { return curLang() === "hi" && hi ? hi : en; }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  /* ---------- lectures: skip + sleep timer + up next ---------- */
  var sleepTimer = null, sleepEndsAt = 0;
  function setSleep(minutes, btn) {
    clearTimeout(sleepTimer); sleepTimer = null; sleepEndsAt = 0;
    document.querySelectorAll(".dgSleepBtn").forEach(function (b) {
      b.classList.toggle("on", b === btn && minutes > 0);
      b.setAttribute("aria-pressed", String(b === btn && minutes > 0));
    });
    if (!minutes) {
      if (window.dgToast) dgToast(A("Sleep timer off.", "स्लीप टाइमर बंद।"));
      return;
    }
    sleepEndsAt = Date.now() + minutes * 60000;
    sleepTimer = setTimeout(function () {
      sleepTimer = null; sleepEndsAt = 0;
      document.querySelectorAll(".dgSleepBtn.on").forEach(function (b) {
        b.classList.remove("on"); b.setAttribute("aria-pressed", "false");
      });
      if (typeof lecVid !== "undefined" && lecVid.playing &&
          typeof lecVidPlayPause === "function") lecVidPlayPause();
      if (window.dgToast) {
        dgToast(A("Sleep timer finished — your place is saved. Shubh ratri.",
                  "स्लीप टाइमर पूर्ण — आपका स्थान सहेजा गया। शुभ रात्रि।"));
      }
    }, minutes * 60000);
    if (window.dgToast) {
      dgToast(A("Sleep timer: lecture will pause in " + minutes + " minutes.",
                "स्लीप टाइमर: व्याख्यान " + minutes + " मिनट में रुकेगा।"));
    }
  }
  function skipBy(seconds) {
    if (typeof lecVid === "undefined" || !lecVid.total ||
        typeof lecVidSeek !== "function") return;
    var target = Math.max(0, Math.min(lecVid.total, (lecVid.t || 0) + seconds));
    lecVidSeek(target / lecVid.total * 1000);
  }
  function enhancePlayer() {
    var controls = document.querySelector(".lecVidControls");
    if (!controls || controls.querySelector(".dgSkipBack")) return;
    var play = document.getElementById("lecVidPlay");
    var back = document.createElement("button");
    back.type = "button"; back.className = "tab dgSkipBack";
    back.textContent = "⏪ 10s";
    back.setAttribute("aria-label", A("Back 10 seconds", "10 सेकंड पीछे"));
    back.addEventListener("click", function () { skipBy(-10); });
    var fwd = document.createElement("button");
    fwd.type = "button"; fwd.className = "tab dgSkipFwd";
    fwd.textContent = "10s ⏩";
    fwd.setAttribute("aria-label", A("Forward 10 seconds", "10 सेकंड आगे"));
    fwd.addEventListener("click", function () { skipBy(10); });
    if (play && play.parentNode === controls) {
      controls.insertBefore(back, play);
      if (play.nextSibling) controls.insertBefore(fwd, play.nextSibling);
      else controls.appendChild(fwd);
    } else {
      controls.appendChild(back); controls.appendChild(fwd);
    }
    /* z63: sleep timer lives in the player controls (one timer only) */
    /* Up next line under the controls */
    var player = document.getElementById("lecVidPlayer");
    if (player && !player.querySelector(".dgUpNext") &&
        typeof LECTURES !== "undefined" && typeof lecVid !== "undefined") {
      var idx = LECTURES.findIndex(function (l) { return l.id === lecVid.id; });
      var next = idx >= 0 ? LECTURES[idx + 1] : null;
      if (next) {
        var line = document.createElement("p");
        line.className = "note dgUpNext";
        var title = (typeof L === "function") ? L(next.title)
          : ((next.title && next.title.en) || "");
        line.innerHTML = escA(A("Up next", "अगला व्याख्यान")) + ": <b>"
          + escA(title) + "</b> · " + next.mins + " " + escA(A("min", "मिनट"));
        var seek = player.querySelector(".lecVidSeekWrap");
        if (seek && seek.parentNode) seek.parentNode.insertBefore(line, seek.nextSibling);
        else player.appendChild(line);
      }
    }
  }
  var playerTimer = null;
  if (window.MutationObserver) {
    new MutationObserver(function () {
      clearTimeout(playerTimer);
      playerTimer = setTimeout(enhancePlayer, 150);
    }).observe(document.body, { childList: true, subtree: true });
  }
  setInterval(enhancePlayer, 2500);

  /* ---------- books: minutes left + reading theme ---------- */
  var THEME_KEY = "dgReadThemeV1";
  function applyReadTheme(theme) {
    document.documentElement.setAttribute("data-read-theme", theme || "");
    try { localStorage.setItem(THEME_KEY, theme || ""); } catch (e) {}
    document.querySelectorAll(".dgThemeBtn").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-theme") === (theme || ""));
    });
  }
  try { applyReadTheme(localStorage.getItem(THEME_KEY) || ""); } catch (e) {}
  document.querySelectorAll(".readTools").forEach(function (tools) {
    if (tools.querySelector(".dgThemeBtn")) return;
    [["sepia", "◐", "Sepia reading theme", "सेपिया पठन थीम"],
     ["night", "☾", "Night reading theme", "रात्रि पठन थीम"],
     ["", "☀", "Default reading theme", "सामान्य पठन थीम"]].forEach(function (cfg) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "dgThemeBtn";
      b.setAttribute("data-theme", cfg[0]);
      b.textContent = cfg[1];
      b.setAttribute("aria-label", A(cfg[2], cfg[3]));
      b.addEventListener("click", function () { applyReadTheme(cfg[0]); });
      tools.appendChild(b);
    });
  });
  try { applyReadTheme(localStorage.getItem(THEME_KEY) || ""); } catch (e) {}

  function chapterMinutesLeft() {
    var page = document.getElementById("bookPage");
    if (!page) return;
    var old = page.querySelector(".dgMinLeft");
    var words = (page.innerText || "").trim().split(/\s+/).filter(Boolean).length;
    if (words < 120) { if (old) old.remove(); return; }
    var mins = Math.max(1, Math.round(words / 180));
    var text = "≈ " + mins + " " + A("min in this chapter", "मिनट इस अध्याय में")
      + " · " + A("swipe or use Next to continue", "आगे बढ़ने के लिए स्वाइप करें या Next दबाएँ");
    if (old) { old.textContent = text; return; }
    var el = document.createElement("p");
    el.className = "dgMinLeft";
    el.textContent = text;
    var head = page.querySelector("h3");
    if (head && head.parentNode) head.parentNode.insertBefore(el, head.nextSibling);
    else page.insertBefore(el, page.firstChild);
  }
  var shell = document.getElementById("bookShell");
  if (shell && window.MutationObserver) {
    var minTimer = null;
    new MutationObserver(function () {
      clearTimeout(minTimer);
      minTimer = setTimeout(chapterMinutesLeft, 200);
    }).observe(shell, { childList: true });
  }

  /* ---------- gentle sadhana days (app home, never scolding) ---------- */
  var SADHANA_KEY = "dgSadhanaV1";
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function sadhanaDays() {
    var days = [];
    try { days = JSON.parse(localStorage.getItem(SADHANA_KEY) || "[]"); } catch (e) {}
    if (!Array.isArray(days)) days = [];
    if (days.indexOf(todayKey()) === -1) {
      days.push(todayKey());
      days = days.slice(-366);
      try { localStorage.setItem(SADHANA_KEY, JSON.stringify(days)); } catch (e) {}
    }
    return days.length;
  }
  function renderSadhana() {
    if (!window.dgAppMode) return;
    var home = document.getElementById("dgAppHome");
    if (!home || !home.querySelector(".dgAppHomeIn")) return;
    if (home.querySelector(".dgSadhana")) return;
    var n = sadhanaDays();
    var el = document.createElement("p");
    el.className = "dgSadhana";
    el.textContent = n <= 1
      ? A("🌿 Day one of sadhana. Begin gently — one shloka, one page, one lecture.",
          "🌿 साधना का पहला दिन। धीरे आरंभ करें — एक श्लोक, एक पृष्ठ, एक व्याख्यान।")
      : A("🌿 Sadhana: " + n + " days with the Gurukul. Every day you come is enough.",
          "🌿 साधना: गुरुकुल के साथ " + n + " दिन। हर दिन आना ही पर्याप्त है।");
    var date = home.querySelector(".dgGreetDate");
    if (date && date.parentNode) date.parentNode.insertBefore(el, date.nextSibling);
    else home.querySelector(".dgAppHomeIn").appendChild(el);
  }
  var appHome = document.getElementById("dgAppHome");
  if (appHome && window.MutationObserver) {
    var sadTimer = null;
    new MutationObserver(function () {
      clearTimeout(sadTimer);
      sadTimer = setTimeout(renderSadhana, 180);
    }).observe(appHome, { childList: true });
  }
  setTimeout(renderSadhana, 1000);

  /* ---------- Aushadhi: "Caution first" safety filter ---------- */
  var cautionOnly = false;
  function applyCautionFilter() {
    var grid = document.getElementById("herbGrid");
    if (!grid) return;
    grid.querySelectorAll(".herbCard").forEach(function (card) {
      var toxic = !!card.querySelector(".herbBadge.toxic");
      card.style.display = (!cautionOnly || toxic) ? "" : "none";
    });
    var count = document.getElementById("herbCount");
    if (count && cautionOnly) {
      var shown = grid.querySelectorAll(".herbCard:not([style*='none'])").length;
      count.textContent = A(
        "⚠ Showing plants with strong safety warnings first — study them with care. Educational only, never self-medicate.",
        "⚠ पहले वे वनस्पतियाँ जिन पर कड़ी सुरक्षा-चेतावनी है — सावधानी से अध्ययन करें। केवल शैक्षणिक, स्वयं औषधि न लें।")
        + (shown ? "" : " " + A("Load more below to see further caution plants.",
                                "और चेतावनी-वनस्पतियों के लिए नीचे और देखें।"));
    }
  }
  function addCautionChip() {
    var tools = document.querySelector(".herbTools");
    if (!tools || tools.querySelector(".dgCautionChip")) return;
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip dgCautionChip";
    chip.setAttribute("aria-pressed", "false");
    chip.textContent = "⚠ " + A("Caution first", "पहले चेतावनी");
    chip.addEventListener("click", function () {
      cautionOnly = !cautionOnly;
      chip.classList.toggle("on", cautionOnly);
      chip.setAttribute("aria-pressed", String(cautionOnly));
      applyCautionFilter();
      if (window.dgToast) {
        dgToast(cautionOnly
          ? A("Caution plants only — safety warnings stay on every card.",
              "केवल चेतावनी-वनस्पतियाँ — हर कार्ड पर सुरक्षा-चेतावनी रहेगी।")
          : A("Showing all aushadhis again.", "सभी औषधियाँ फिर दिख रही हैं।"));
      }
    });
    tools.appendChild(chip);
  }
  addCautionChip();
  var herbGrid = document.getElementById("herbGrid");
  if (herbGrid && window.MutationObserver) {
    var herbTimer = null;
    new MutationObserver(function () {
      clearTimeout(herbTimer);
      herbTimer = setTimeout(function () {
        addCautionChip();
        if (cautionOnly) applyCautionFilter();
      }, 150);
    }).observe(herbGrid, { childList: true });
  }
})();

/* The Divine Gurukul — Search in this book (2026-12-15, Books rotation).
   Kindle / Google Play Books pattern: search inside the open book,
   jump to the exact place, reading place stays saved. The verse
   readers (Gita, Yoga, Hatha, Brahma, Ashtadhyayi) and the
   Upanishad/lazy verse books already have their own in-book search;
   this adds the same calm search to the remaining chapter books
   (curBook.ch: title, key verse, English + Hindi meaning), searching
   only the open book — never other books. No counts/stats clutter,
   no pressure tactics; forest green / antique gold / ivory. */
(function () {
  "use strict";
  function curLang() { return (typeof lang !== "undefined" && lang) || "en"; }
  function A(en, hi) { return curLang() === "hi" && hi ? hi : en; }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
          .replace(/"/g, "&quot;");
  }
  var SPECIAL = { "gita": 1, "yoga-sutras": 1, "hatha-pradipika": 1,
                  "brahma-sutras": 1, "ashtadhyayi": 1 };
  var lastQuery = {}, pendingHit = null;

  function fold(s) {
    return String(s || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u200c\u200d]/g, "");
  }
  function genericBook() {
    if (typeof curBook === "undefined" || !curBook) return null;
    if (SPECIAL[curBook.id]) return null;
    if (typeof UP_DATA !== "undefined" && UP_DATA[curBook.id]) return null;
    if (typeof LAZY_BOOK_FILES !== "undefined" &&
        LAZY_BOOK_FILES[curBook.id]) return null;
    if (!Array.isArray(curBook.ch) || !curBook.ch.length) return null;
    return curBook;
  }
  function ensureStyle() {
    if (document.getElementById("dgBookSearchStyle")) return;
    var st = document.createElement("style");
    st.id = "dgBookSearchStyle";
    st.textContent =
      ".dgBookSearch{box-sizing:border-box;margin:0 0 14px;padding:12px;" +
      "border:1px solid #C5A15A66;border-radius:12px;background:#fffdf6;" +
      "text-align:left}" +
      ".dgBookSearch label{display:block;font-weight:700;color:#173D2C;" +
      "margin:0 0 6px;font-size:.95rem}" +
      ".dgBookSearch input{box-sizing:border-box;width:100%;padding:10px 12px;" +
      "border:1px solid #C5A15A;border-radius:9px;font-size:1rem;" +
      "background:#fff;color:#173D2C}" +
      ".dgBookSearch .dgBsNote{margin:6px 0 0;font-size:.82rem;color:#6b6250}" +
      ".dgBsResults{margin-top:8px;display:flex;flex-direction:column;gap:6px}" +
      ".dgBsHit{box-sizing:border-box;text-align:left;width:100%;padding:9px 11px;" +
      "border:1px solid #e4d9bd;border-radius:9px;background:#fff;cursor:pointer;" +
      "color:#173D2C;font-size:.92rem;line-height:1.45}" +
      ".dgBsHit b{color:#173D2C}.dgBsHit span{display:block;color:#5c5546}" +
      ".dgBsNone{margin:8px 0 0;color:#5c5546;font-size:.92rem}" +
      ".dgSearchHit{outline:2px solid #C5A15A;outline-offset:3px;" +
      "background:#fdf3d8;border-radius:6px;transition:background 1.2s}";
    document.head.appendChild(st);
  }
  function snippet(text, qFold) {
    var raw = String(text || "");
    var idx = fold(raw).indexOf(qFold);
    if (idx < 0) idx = 0;
    var start = Math.max(0, idx - 55), end = Math.min(raw.length, idx + qFold.length + 75);
    return (start > 0 ? "…" : "") + raw.slice(start, end).trim() +
           (end < raw.length ? "…" : "");
  }
  function runSearch(book, q, box) {
    lastQuery[book.id] = q;
    var qf = fold(q.trim());
    if (qf.length < 2) { box.innerHTML = ""; return; }
    var fields = [
      [0, A("Title", "शीर्षक")], [1, A("Title", "शीर्षक")],
      [2, A("Key verse", "मुख्य श्लोक")],
      [3, A("Meaning", "अर्थ")], [4, A("Meaning", "अर्थ")]
    ];
    var hits = [];
    book.ch.forEach(function (c, i) {
      for (var f = 0; f < fields.length; f++) {
        var val = c[fields[f][0]];
        if (val && fold(val).indexOf(qf) > -1) {
          hits.push({ page: i, where: fields[f][1],
                      title: curLang() === "hi" ? (c[1] || c[0]) : c[0],
                      text: snippet(val, qf) });
          break;
        }
      }
    });
    if (!hits.length) {
      box.innerHTML = '<p class="dgBsNone" role="status">' + escA(A(
        "No matches in this book for \u201C" + q.trim() + "\u201D. Try another word.",
        "इस पुस्तक में \u201C" + q.trim() + "\u201D नहीं मिला। कोई अन्य शब्द आज़माएँ।")) + "</p>";
      return;
    }
    var shown = hits.slice(0, 30);
    box.innerHTML = '<p class="dgBsNone" role="status">' + escA(
        hits.length + " " + A(hits.length === 1 ? "match in this book" : "matches in this book",
                              "परिणाम इस पुस्तक में") +
        (hits.length > shown.length
          ? " · " + A("showing first " + shown.length, "पहले " + shown.length + " दिख रहे हैं") : "")) +
      "</p>" + shown.map(function (h) {
        return '<button type="button" class="dgBsHit" data-dg-page="' + h.page + '">' +
          "<b>" + escA(A("Chapter ", "अध्याय ") + (h.page + 1) + " · " + (h.title || "")) +
          "</b> · " + escA(h.where) + "<span>" + escA(h.text) + "</span></button>";
      }).join("");
    box.querySelectorAll(".dgBsHit").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var page = Number(btn.getAttribute("data-dg-page"));
        pendingHit = { id: book.id, page: page, q: q.trim() };
        if (typeof goPage === "function") goPage(page);
        setTimeout(applyHit, 120);
      });
    });
  }
  function applyHit() {
    if (!pendingHit) return;
    var book = genericBook();
    if (!book || book.id !== pendingHit.id) return;
    if (typeof curPage !== "undefined" && curPage !== pendingHit.page) return;
    var qf = fold(pendingHit.q), target = null;
    document.querySelectorAll("#bookPage .pageIn p, #bookPage .pageIn h3, " +
      "#bookPage .verseCard").forEach(function (el) {
      if (!target && fold(el.textContent).indexOf(qf) > -1 &&
          !el.closest(".dgBookSearch")) target = el;
    });
    if (target) {
      target.classList.add("dgSearchHit");
      target.scrollIntoView({ block: "center", behavior: "smooth" });
      setTimeout(function () { target.classList.remove("dgSearchHit"); }, 3200);
    }
    pendingHit = null;
  }
  function inject() {
    var book = genericBook();
    if (!book) return;
    var page = document.querySelector("#bookPage .pageIn");
    if (!page || page.querySelector(".dgBookSearch")) return;
    if (document.querySelector("#gitaSearch,#upSearch,#yogaSearch," +
        "#hathaSearch,#brahmaSearch,#ashtaSearch")) return;
    ensureStyle();
    var wrap = document.createElement("div");
    wrap.className = "dgBookSearch";
    wrap.innerHTML =
      '<label for="dgBookSearchInput">' +
        escA(A("Search in this book", "इस पुस्तक में खोजें")) + "</label>" +
      '<input type="search" id="dgBookSearchInput" autocomplete="off" ' +
        'placeholder="' + escA(A("Word, verse or meaning…", "शब्द, श्लोक या अर्थ…")) +
        '" aria-label="' + escA(A("Search in this book", "इस पुस्तक में खोजें")) + '">' +
      '<p class="dgBsNote">' + escA(A(
        "Searches this book's chapters — titles, key verse and meanings.",
        "इस पुस्तक के अध्यायों में खोजता है — शीर्षक, मुख्य श्लोक व अर्थ।")) + "</p>" +
      '<div class="dgBsResults" aria-live="polite"></div>';
    page.insertBefore(wrap, page.firstChild);
    var input = wrap.querySelector("input");
    var box = wrap.querySelector(".dgBsResults");
    input.addEventListener("input", function () {
      runSearch(book, input.value, box);
    });
    if (lastQuery[book.id]) {
      input.value = lastQuery[book.id];
      runSearch(book, input.value, box);
    }
    if (pendingHit) setTimeout(applyHit, 80);
  }
  var shell = document.getElementById("bookShell");
  if (shell && window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(inject, 120);
    }).observe(shell, { childList: true });
  }
  setTimeout(inject, 600);
})();

/* ---------- Aushadhi: recently viewed + helpful empty state ----------
   Patterns: reading apps' "continue where you left off" shelf and
   zero-results recovery (name what filtered everything out, offer a
   one-tap way back) — rebuilt in Gurukul style. Educational only;
   no dosage, no treatment claims. History stays on this device. */
(function () {
  "use strict";
  var KEY = "dgHerbRecentV1", MAX = 8;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string"; }) : [];
    } catch (e) { return []; }
  }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {} }
  function record(name) {
    if (!name) return;
    var list = load().filter(function (n) { return n !== name; });
    list.unshift(name); save(list);
  }
  function styleOnce() {
    if (document.getElementById("dgHerbRecentStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbRecentStyle";
    st.textContent =
      ".dgHerbRecent{margin:18px 0 4px;padding:14px 16px;border:1px solid var(--line,#ddd);border-left:3px solid #C5A15A;border-radius:12px;background:var(--card,#fff)}" +
      ".dgHerbRecent h4{margin:0 0 10px;font-size:.95rem;color:var(--green,#173D2C)}" +
      ".dgHerbRecentRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".dgHerbChip{min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:var(--ink,#222);font-weight:600;cursor:pointer}" +
      ".dgHerbChip:hover,.dgHerbChip:focus-visible{border-color:#C5A15A;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgHerbChip .tox{color:#b3261e;font-weight:800}" +
      ".dgHerbClearHist{margin-left:auto;background:none;border:none;color:var(--muted,#666);text-decoration:underline;cursor:pointer;min-height:40px}" +
      ".dgHerbEmpty{grid-column:1/-1;padding:26px 20px;border:1px dashed #C5A15A;border-radius:14px;text-align:center;background:var(--card,#fff)}" +
      ".dgHerbEmpty h4{margin:0 0 8px;color:var(--green,#173D2C)}" +
      ".dgHerbEmpty p{margin:6px auto;max-width:52ch;color:var(--muted,#555);line-height:1.55}" +
      ".dgHerbEmpty .btnRow{justify-content:center;margin-top:14px}";
    document.head.appendChild(st);
  }
  function renderRecent() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var old = document.getElementById("dgHerbRecent");
    var items = load().map(function (name) {
      for (var i = 0; i < HERBS.length; i++) if (HERBS[i].n === name) return { h: HERBS[i], i: i };
      return null;
    }).filter(Boolean);
    if (!items.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("div");
    box.id = "dgHerbRecent"; box.className = "dgHerbRecent";
    box.setAttribute("aria-label", A("Recently viewed aushadhis", "हाल में देखी औषधियाँ"));
    box.innerHTML = "<h4>" + escA(A("Continue exploring — recently viewed",
        "आगे देखें — हाल में देखी औषधियाँ")) + "</h4>" +
      '<div class="dgHerbRecentRow">' + items.map(function (x) {
        return '<button type="button" class="dgHerbChip" onclick="openHerb(' + x.i + ')" aria-label="' +
          escA(A("Open ", "खोलें: ") + x.h.n) + '">' + escA(x.h.n) +
          ' · <span class="dev">' + escA(x.h.sa) + "</span>" +
          (x.h.toxic ? ' <span class="tox" aria-label="' + escA(A("poisonous", "विषाक्त")) + '">⚠</span>' : "") +
          "</button>";
      }).join("") +
      '<button type="button" class="dgHerbClearHist" onclick="dgHerbClearHistory()">' +
      escA(A("Clear history", "इतिहास हटाएँ")) + "</button></div>";
    if (!old) tools.parentNode.insertBefore(box, tools);
  }
  function activeConstraints() {
    var out = [];
    var q = document.getElementById("herbSearch");
    if (q && q.value.trim()) out.push(A("search", "खोज") + " “" + q.value.trim() + "”");
    [["herbCat", A("category", "श्रेणी")], ["herbDosha", A("dosha", "दोष")],
     ["herbPart", A("part", "भाग")], ["herbVirya", "Virya"], ["herbRasa", "Rasa"],
     ["dgHerbGuna", A("Guna", "गुण")], ["dgHerbVipaka", A("Vipaka", "विपाक")]]
      .forEach(function (pair) {
        var sel = document.getElementById(pair[0]);
        if (sel && sel.value && sel.value !== "all" && sel.selectedIndex > -1)
          out.push(pair[1] + ": " + sel.options[sel.selectedIndex].text.replace(/\s*\(\d+\)\s*$/, ""));
      });
    if (typeof herbLetter !== "undefined" && herbLetter !== "all")
      out.push(A("letter", "अक्षर") + " " + herbLetter);
    if (typeof herbFavOnly !== "undefined" && herbFavOnly)
      out.push(A("favourites only", "केवल पसंदीदा"));
    if (typeof herbToxicOnly !== "undefined" && herbToxicOnly)
      out.push(A("toxic only", "केवल विषाक्त"));
    return out;
  }
  function renderEmpty() {
    var grid = document.getElementById("herbGrid");
    if (!grid || typeof herbList === "undefined" || herbList.length) return;
    styleOnce();
    var cons = activeConstraints();
    var q = document.getElementById("herbSearch");
    var hasQ = !!(q && q.value.trim());
    grid.innerHTML = '<div class="dgHerbEmpty" role="status">' +
      "<h4>" + escA(A("No aushadhi matches this combination",
                      "इस संयोजन से कोई औषधि नहीं मिली")) + "</h4>" +
      (cons.length ? "<p>" + escA(A("Active now: ", "अभी लागू: ") + cons.join(" · ")) + "</p>" : "") +
      "<p>" + escA(A("Try removing one filter, or search by another name — Sanskrit, Hindi, English or botanical.",
                     "एक फ़िल्टर हटाकर देखें, या दूसरे नाम से खोजें — संस्कृत, हिन्दी, अंग्रेज़ी या वनस्पति नाम।")) + "</p>" +
      '<div class="btnRow">' +
      (hasQ ? '<button type="button" class="tab" onclick="dgHerbClearSearch()">' +
        escA(A("Clear search only", "केवल खोज हटाएँ")) + "</button>" : "") +
      '<button type="button" class="cta" onclick="dgHerbClearAll()">' +
      escA(A("Clear all filters", "सभी फ़िल्टर हटाएँ")) + "</button></div></div>";
  }
  window.dgHerbClearHistory = function () { save([]); renderRecent(); };
  window.dgHerbClearSearch = function () {
    var q = document.getElementById("herbSearch");
    if (q) q.value = "";
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    if (q) q.focus();
  };
  window.dgHerbClearAll = function () {
    if (typeof clearHerbFilters === "function") clearHerbFilters();
    var q = document.getElementById("herbSearch");
    if (q) q.focus();
  };
  if (typeof openHerb === "function" && !openHerb.__dgRecent) {
    var _openHerb = openHerb;
    openHerb = function (i) {
      var r = _openHerb.apply(this, arguments);
      if (typeof HERBS !== "undefined" && HERBS[i]) { record(HERBS[i].n); renderRecent(); }
      return r;
    };
    openHerb.__dgRecent = true;
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgRecent) {
    var _renderHerbs = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbs.apply(this, arguments);
      renderRecent(); renderEmpty();
      return r;
    };
    renderHerbs.__dgRecent = true;
  }
  /* A herb opened by direct link before this deferred module ran
     still counts as viewed. */
  if (typeof curHerb !== "undefined" && curHerb !== null &&
      typeof HERBS !== "undefined" && HERBS[curHerb]) record(HERBS[curHerb].n);
  renderRecent(); renderEmpty();
})();

/* ---------- Voice/Lectures: listening place survives reload ----------
   Audiobook pattern (Audible / Google Play Books): your place is kept
   and listening resumes where you left off. Books already persist
   reading place (dgReadingV1) and Aushadhi remembers recently viewed
   herbs, but lecture position (lecPos) lived only in memory, so the
   Continue Watching rail and Resume button vanished on reload or app
   close. This guarded module persists lecPos on this device only
   (dgLecPosV1), restores it on load, saves while listening and when
   the page hides, and clears a lecture once it is finished. No new
   clutter: the existing rail/Resume simply keep working. */
(function () {
  "use strict";
  var KEY = "dgLecPosV1", MAX = 30;
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "{}");
      return (v && typeof v === "object" && !Array.isArray(v)) ? v : {};
    } catch (e) { return {}; }
  }
  function knownId(id) {
    if (typeof LECTURES === "undefined") return true;
    return LECTURES.some(function (l) { return String(l.id) === String(id); });
  }
  function restore() {
    if (typeof lecPos === "undefined") return 0;
    var saved = load(), n = 0;
    Object.keys(saved).forEach(function (id) {
      var e = saved[id];
      if (!e || !knownId(id)) return;
      var t = +e.t;
      if (!(t > 2)) return;
      if (e.total && t >= +e.total - 2) return; /* finished: start fresh */
      try {
        var lec2 = (typeof LECTURES !== "undefined")
          ? LECTURES.filter(function (l) { return String(l.id) === String(id); })[0]
          : null;
        if (lec2 && typeof lecTotal === "function" && t >= lecTotal(lec2) - 2) return;
      } catch (err) {}
      if (!lecPos[id] || lecPos[id] < t) { lecPos[id] = t; n++; }
    });
    if (n) {
      try { if (typeof renderLectures === "function") renderLectures(); } catch (e) {}
      try { if (typeof renderBillboard === "function") renderBillboard(); } catch (e) {}
    }
    return n;
  }
  function save() {
    if (typeof lecPos === "undefined") return;
    /* Capture the live position too, so a sudden close mid-lecture
       still keeps the place (lecVid.t can lag the spoken chunk). */
    try {
      if (typeof lecVid !== "undefined" && lecVid.id != null) {
        var now = (typeof dgCurrentTime === "function") ? dgCurrentTime() : lecVid.t;
        if (lecVid.ended) delete lecPos[lecVid.id];
        else if (now > 2) lecPos[lecVid.id] = now;
      }
    } catch (e) {}
    var prev = load(), out = {}, ids = Object.keys(lecPos)
      .filter(function (id) { return lecPos[id] > 2 && knownId(id); });
    ids.sort(function (a, b) {
      return ((prev[b] && prev[b].at) || 0) - ((prev[a] && prev[a].at) || 0);
    });
    ids.slice(0, MAX).forEach(function (id) {
      var total = 0;
      try {
        if (typeof lecVid !== "undefined" && String(lecVid.id) === String(id)) {
          total = lecVid.total || 0;
        }
      } catch (e) {}
      if (!total && prev[id]) total = prev[id].total || 0;
      if (!total) {
        try {
          var lec = (typeof LECTURES !== "undefined")
            ? LECTURES.filter(function (l) { return String(l.id) === String(id); })[0]
            : null;
          if (lec && typeof lecTotal === "function") total = lecTotal(lec) || 0;
        } catch (e) {}
      }
      if (total && lecPos[id] >= total - 2) return; /* finished */
      var same = prev[id] && Math.abs((+prev[id].t || 0) - lecPos[id]) < 1;
      out[id] = { t: Math.round(lecPos[id] * 10) / 10, total: total || 0,
                  at: same ? (prev[id].at || Date.now()) : Date.now() };
    });
    try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) {}
  }
  restore();
  setInterval(function () {
    try {
      if (typeof lecVid !== "undefined" && (lecVid.playing || lecVid.id != null)) save();
    } catch (e) {}
  }, 5000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") save();
  });
  window.addEventListener("pagehide", save);
  window.dgLecPosDebug = { key: KEY, save: save, restore: restore, load: load };
})();

/* ---------- Books: saved verses notebook ----------
   Kindle / Google Play Books pattern: bookmarks, highlights and notes
   gathered in one calm notebook, with copy/share of a passage —
   rebuilt in Gurukul style. Saved verses stay on this device only
   (dgSavedVersesV1); text is copied exactly as the reader shows it,
   nothing is added or altered. Each saved verse can carry the
   reader's own private note (2026-12-16, Books rotation): the note
   stays on this device and is never included in Copy/Share. The
   whole notebook can be downloaded as one plain-text file for the
   reader's own keeping (2026-12-16, Books rotation) — that file,
   made only when the reader taps Download, does include their
   notes, and the notebook says so plainly. */
(function () {
  "use strict";
  var KEY = "dgSavedVersesV1", MAX = 100;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return x && x.id && x.book && x.ref;
      }) : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {}
  }
  function isSaved(id) {
    return load().some(function (x) { return x.id === id; });
  }
  var NOTE_MAX = 500, editingNoteId = null;
  function setNote(id, note) {
    var clean = String(note == null ? "" : note).trim().slice(0, NOTE_MAX);
    var list = load(), found = false;
    list.forEach(function (x) {
      if (x.id === id) { found = true; if (clean) x.note = clean; else delete x.note; }
    });
    if (found) save(list);
    return found ? clean : null;
  }
  function toast(msg) { if (window.dgToast) dgToast(msg); }
  function bookTitle(b) {
    if (!b) return "";
    if (typeof L === "function") { try { return L(b.t); } catch (e) {} }
    return (b.t && (b.t.en || b.t.hi)) || String(b.t || "");
  }
  function extract(item) {
    var b = (typeof curBook !== "undefined") ? curBook : null;
    if (!b || !b.id) return null;
    var refEl = item.querySelector(".vNum");
    var ref = refEl ? refEl.textContent.trim() : "";
    if (!ref) return null;
    var dev = item.querySelector(".dev");
    var tr = item.querySelector(".translit");
    var meanings = [];
    item.querySelectorAll(".meaning p").forEach(function (p) {
      var t = p.textContent.trim();
      if (t) meanings.push(t);
    });
    return {
      id: b.id + "|" + ref, book: b.id, title: bookTitle(b), ref: ref,
      sa: dev ? dev.textContent.trim() : "",
      tr: tr ? tr.textContent.trim() : "",
      meanings: meanings.slice(0, 2), at: Date.now()
    };
  }
  function payload(x) {
    var lines = [x.title + " · " + x.ref];
    if (x.sa) lines.push(x.sa);
    if (x.tr) lines.push(x.tr);
    var m = x.meanings && x.meanings.length
      ? (hi() ? x.meanings[0] : (x.meanings[1] || x.meanings[0])) : "";
    if (m) lines.push(m);
    lines.push("https://thedivinegurukul.in/books/" + x.book + "?v=" + encodeURIComponent(x.ref));
    return lines.join("\n\n");
  }
  function notebookText(list) {
    var d = new Date();
    var dateStr = d.toLocaleDateString(hi() ? "hi-IN" : "en-GB",
      { day: "numeric", month: "long", year: "numeric" });
    var out = [A("Saved verses — The Divine Gurukul",
                 "सहेजे गए श्लोक — द डिवाइन गुरुकुल"),
               A("Downloaded ", "डाउनलोड किया गया ") + dateStr +
                 A(" · thedivinegurukul.in", " · thedivinegurukul.in")];
    (list || []).forEach(function (x) {
      out.push("", "— — —", "", x.title + " · " + x.ref);
      if (x.sa) out.push("", x.sa);
      if (x.tr) out.push("", x.tr);
      var m = x.meanings && x.meanings.length
        ? (hi() ? x.meanings[0] : (x.meanings[1] || x.meanings[0])) : "";
      if (m) out.push("", m);
      if (x.note) out.push("", A("Your note: ", "आपकी टिप्पणी: ") + x.note);
      out.push("", "https://thedivinegurukul.in/books/" + x.book +
                    "?v=" + encodeURIComponent(x.ref));
    });
    return out.join("\n") + "\n";
  }
  function downloadNotebook() {
    var list = load();
    if (!list.length) return false;
    var d = new Date();
    var stamp = d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
    var blob = new Blob(["\ufeff" + notebookText(list)],
                        { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "divine-gurukul-saved-verses-" + stamp + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast(A("Notebook downloaded — it includes your notes, so keep the file private.",
            "नोटबुक डाउनलोड हो गई — इसमें आपकी टिप्पणियाँ हैं, फ़ाइल निजी रखें।"));
    return true;
  }
  function copyText(text, doneMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(doneMsg); } catch (e) {}
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(doneMsg); }, fallback);
    } else fallback();
  }
  function shareVerse(x) {
    var text = payload(x);
    var url = "https://thedivinegurukul.in/books/" + x.book + "?v=" + encodeURIComponent(x.ref);
    if (navigator.share) {
      navigator.share({ title: x.title + " · " + x.ref, text: text, url: url })
        .catch(function () {});
    } else {
      copyText(text, A("Verse copied — paste it anywhere.",
                       "श्लोक कॉपी हो गया — कहीं भी चिपकाएँ।"));
    }
  }
  function styleOnce() {
    if (document.getElementById("dgSavedVerseStyle")) return;
    var st = document.createElement("style"); st.id = "dgSavedVerseStyle";
    st.textContent =
      ".dgVerseActs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}" +
      ".dgVerseAct{min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:var(--ink,#222);font-weight:600;cursor:pointer}" +
      ".dgVerseAct:hover,.dgVerseAct:focus-visible{border-color:#C5A15A;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgVerseAct.on{border-color:#C5A15A;color:var(--green,#173D2C);background:#c5a15a22}" +
      ".dgSavedVerses{margin:18px 0 4px;padding:14px 16px;border:1px solid var(--line,#ddd);border-left:3px solid #C5A15A;border-radius:12px;background:var(--card,#fff)}" +
      ".dgSavedVerses h4{margin:0 0 4px;font-size:.95rem;color:var(--green,#173D2C)}" +
      ".dgSavedVerses .dgSvNote{margin:0 0 10px;color:var(--muted,#666);font-size:.85rem}" +
      ".dgSvItem{padding:10px 0;border-top:1px solid var(--line,#eee)}" +
      ".dgSvItem:first-of-type{border-top:none}" +
      ".dgSvRef{font-weight:700;color:var(--green,#173D2C)}" +
      ".dgSvSa{margin:4px 0;color:var(--ink,#222);line-height:1.6}" +
      ".dgSvRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}" +
      ".dgSvClear{margin-left:auto;background:none;border:none;color:var(--muted,#666);text-decoration:underline;cursor:pointer;min-height:40px}" +
      ".dgSvMyNote{margin:8px 0 0;padding:10px 12px;border-left:3px solid #C5A15A;background:#c5a15a14;border-radius:8px;color:var(--ink,#222);line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}" +
      ".dgSvMyNote b{display:block;font-size:.78rem;letter-spacing:.04em;text-transform:uppercase;color:#8a6d2f;margin-bottom:2px}" +
      ".dgSvNoteEdit{margin-top:8px}" +
      ".dgSvNoteEdit textarea{width:100%;box-sizing:border-box;min-height:76px;padding:10px 12px;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--card,#fff);color:var(--ink,#222);font:inherit;line-height:1.55;resize:vertical}" +
      ".dgSvNoteEdit textarea:focus-visible{outline:3px solid #c5a15a55;outline-offset:2px;border-color:#C5A15A}" +
      ".dgSvNoteHint{margin:6px 0 0;color:var(--muted,#666);font-size:.82rem}";
    document.head.appendChild(st);
  }
  function paintSaveBtn(btn, saved) {
    btn.textContent = saved ? "★ " + A("Saved", "सहेजा गया")
                            : "☆ " + A("Save verse", "श्लोक सहेजें");
    btn.classList.toggle("on", !!saved);
    btn.setAttribute("aria-pressed", String(!!saved));
  }
  function decorate() {
    var shell = document.getElementById("bookShell");
    if (!shell) return;
    var items = shell.querySelectorAll(".verseItem:not([data-dg-savedverse])");
    if (!items.length) return;
    styleOnce();
    items.forEach(function (item) {
      var x = extract(item);
      if (!x) return;
      item.setAttribute("data-dg-savedverse", x.id);
      var row = document.createElement("div");
      row.className = "dgVerseActs";
      var saveBtn = document.createElement("button");
      saveBtn.type = "button"; saveBtn.className = "dgVerseAct dgVerseSave";
      paintSaveBtn(saveBtn, isSaved(x.id));
      saveBtn.addEventListener("click", function () {
        var list = load();
        if (list.some(function (y) { return y.id === x.id; })) {
          save(list.filter(function (y) { return y.id !== x.id; }));
          paintSaveBtn(saveBtn, false);
          toast(A("Removed from saved verses.", "सहेजे गए श्लोकों से हटाया गया।"));
        } else {
          var fresh = extract(item) || x;
          save([fresh].concat(list.filter(function (y) { return y.id !== x.id; })));
          paintSaveBtn(saveBtn, true);
          toast(A("Verse saved on this device.", "श्लोक इस डिवाइस पर सहेजा गया।"));
        }
        renderNotebook();
      });
      var copyBtn = document.createElement("button");
      copyBtn.type = "button"; copyBtn.className = "dgVerseAct";
      copyBtn.textContent = A("Copy", "कॉपी करें");
      copyBtn.addEventListener("click", function () {
        copyText(payload(extract(item) || x),
                 A("Verse copied — paste it anywhere.",
                   "श्लोक कॉपी हो गया — कहीं भी चिपकाएँ।"));
      });
      var shareBtn = document.createElement("button");
      shareBtn.type = "button"; shareBtn.className = "dgVerseAct";
      shareBtn.textContent = "↗ " + A("Share", "साझा करें");
      shareBtn.addEventListener("click", function () {
        shareVerse(extract(item) || x);
      });
      row.appendChild(saveBtn); row.appendChild(copyBtn); row.appendChild(shareBtn);
      item.appendChild(row);
    });
  }
  function renderNotebook() {
    var tools = document.querySelector("#books .tools");
    if (!tools) return;
    var old = document.getElementById("dgSavedVerses");
    var list = load();
    if (!list.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("div");
    box.id = "dgSavedVerses"; box.className = "dgSavedVerses";
    box.setAttribute("aria-label", A("Saved verses", "सहेजे गए श्लोक"));
    box.innerHTML = "<h4>" + escA(A("Saved verses", "सहेजे गए श्लोक")) + "</h4>" +
      '<p class="dgSvNote">' + escA(A("Saved on this device. Your notes stay private here — they are not sent anywhere and are left out when you copy or share a verse. If you download the notebook, the file includes your notes, so keep it private.",
                                      "इस डिवाइस पर सहेजा गया। आपकी टिप्पणियाँ यहीं निजी रहती हैं — कहीं भेजी नहीं जातीं, और श्लोक कॉपी/साझा करने पर शामिल नहीं होतीं। नोटबुक डाउनलोड करने पर फ़ाइल में आपकी टिप्पणियाँ शामिल होंगी, इसलिए उसे निजी रखें।")) + "</p>" +
      list.map(function (x) {
        return '<div class="dgSvItem"><span class="dgSvRef">' +
          escA(x.title) + " · " + escA(x.ref) + "</span>" +
          (x.sa ? '<p class="dgSvSa dev">' + escA(x.sa) + "</p>" : "") +
          (x.note && editingNoteId !== x.id
            ? '<p class="dgSvMyNote"><b>' + escA(A("Your note", "आपकी टिप्पणी")) +
              "</b>" + escA(x.note) + "</p>" : "") +
          (editingNoteId === x.id
            ? '<div class="dgSvNoteEdit"><label class="dgSvNoteHint" for="dgSvNoteTa">' +
              escA(A("Your note — only on this device, never shared when you copy or share the verse.",
                     "आपकी टिप्पणी — केवल इस डिवाइस पर; श्लोक कॉपी/साझा करने पर यह साझा नहीं होती।")) +
              '</label><textarea id="dgSvNoteTa" maxlength="' + NOTE_MAX + '" rows="3" ' +
              'placeholder="' + escA(A("Write what this verse means to you…",
                                       "लिखें कि यह श्लोक आपके लिए क्या अर्थ रखता है…")) + '">' +
              escA(x.note || "") + "</textarea>" +
              '<div class="dgSvRow">' +
              '<button type="button" class="dgVerseAct on" data-dg-sv-note-save="' + escA(x.id) + '">' +
                escA(A("Save note", "टिप्पणी सहेजें")) + "</button>" +
              '<button type="button" class="dgVerseAct" data-dg-sv-note-cancel="1">' +
                escA(A("Cancel", "रद्द करें")) + "</button>" +
              (x.note ? '<button type="button" class="dgVerseAct" data-dg-sv-note-del="' + escA(x.id) + '">' +
                escA(A("Delete note", "टिप्पणी हटाएँ")) + "</button>" : "") +
              "</div></div>" : "") +
          '<div class="dgSvRow">' +
          '<button type="button" class="dgVerseAct" data-dg-sv-open="' + escA(x.book) + '" data-dg-sv-ref="' + escA(x.ref) + '">' +
            escA(A("Open book", "पुस्तक खोलें")) + "</button>" +
          '<button type="button" class="dgVerseAct" data-dg-sv-copy="' + escA(x.id) + '">' +
            escA(A("Copy", "कॉपी करें")) + "</button>" +
          (editingNoteId === x.id ? "" :
            '<button type="button" class="dgVerseAct" data-dg-sv-note="' + escA(x.id) + '">' +
            escA(x.note ? A("Edit note", "टिप्पणी बदलें") : A("Add note", "टिप्पणी जोड़ें")) + "</button>") +
          '<button type="button" class="dgVerseAct" data-dg-sv-remove="' + escA(x.id) + '">' +
            escA(A("Remove", "हटाएँ")) + "</button>" +
          "</div></div>";
      }).join("") +
      '<div class="dgSvRow"><button type="button" class="dgVerseAct" data-dg-sv-download="1">' +
      escA(A("Download notebook (.txt)", "नोटबुक डाउनलोड करें (.txt)")) + "</button>" +
      '<button type="button" class="dgSvClear" data-dg-sv-clear="1">' +
      escA(A("Clear all saved verses", "सभी सहेजे श्लोक हटाएँ")) + "</button></div>";
    if (!old) tools.parentNode.insertBefore(box, tools);
    box.querySelectorAll("[data-dg-sv-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof openBook === "function") openBook(btn.getAttribute("data-dg-sv-open"));
        if (window.dgGoVerseRef) dgGoVerseRef(btn.getAttribute("data-dg-sv-open"),
                                              btn.getAttribute("data-dg-sv-ref"));
      });
    });
    box.querySelectorAll("[data-dg-sv-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var x = load().filter(function (y) {
          return y.id === btn.getAttribute("data-dg-sv-copy");
        })[0];
        if (x) copyText(payload(x), A("Verse copied — paste it anywhere.",
                                      "श्लोक कॉपी हो गया — कहीं भी चिपकाएँ।"));
      });
    });
    box.querySelectorAll("[data-dg-sv-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        save(load().filter(function (y) {
          return y.id !== btn.getAttribute("data-dg-sv-remove");
        }));
        editingNoteId = null;
        renderNotebook(); refreshSaveBtns();
      });
    });
    box.querySelectorAll("[data-dg-sv-note]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        editingNoteId = btn.getAttribute("data-dg-sv-note");
        renderNotebook();
        var ta = document.getElementById("dgSvNoteTa");
        if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      });
    });
    box.querySelectorAll("[data-dg-sv-note-save]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ta = document.getElementById("dgSvNoteTa");
        var saved = setNote(btn.getAttribute("data-dg-sv-note-save"), ta ? ta.value : "");
        editingNoteId = null;
        renderNotebook();
        if (saved !== null) toast(saved
          ? A("Note saved on this device.", "टिप्पणी इस डिवाइस पर सहेजी गई।")
          : A("Note removed.", "टिप्पणी हटाई गई।"));
      });
    });
    box.querySelectorAll("[data-dg-sv-note-cancel]").forEach(function (btn) {
      btn.addEventListener("click", function () { editingNoteId = null; renderNotebook(); });
    });
    box.querySelectorAll("[data-dg-sv-note-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setNote(btn.getAttribute("data-dg-sv-note-del"), "");
        editingNoteId = null;
        renderNotebook();
        toast(A("Note removed.", "टिप्पणी हटाई गई।"));
      });
    });
    var dl = box.querySelector("[data-dg-sv-download]");
    if (dl) dl.addEventListener("click", downloadNotebook);
    var clear = box.querySelector("[data-dg-sv-clear]");
    if (clear) clear.addEventListener("click", function () {
      save([]); editingNoteId = null; renderNotebook(); refreshSaveBtns();
    });
  }
  function refreshSaveBtns() {
    document.querySelectorAll(".verseItem[data-dg-savedverse]").forEach(function (item) {
      var btn = item.querySelector(".dgVerseSave");
      if (btn) paintSaveBtn(btn, isSaved(item.getAttribute("data-dg-savedverse")));
    });
  }
  var shell = document.getElementById("bookShell");
  if (shell && window.MutationObserver) {
    var t = null;
    new MutationObserver(function () {
      clearTimeout(t);
      t = setTimeout(decorate, 120);
    }).observe(shell, { childList: true, subtree: true });
  }
  var lastLang = hi();
  setInterval(function () {
    if (hi() !== lastLang) {
      lastLang = hi();
      document.querySelectorAll(".verseItem[data-dg-savedverse]").forEach(function (item) {
        item.removeAttribute("data-dg-savedverse");
        var row = item.querySelector(".dgVerseActs");
        if (row) row.remove();
      });
      decorate(); renderNotebook();
    }
  }, 1500);
  decorate(); renderNotebook();
  window.dgSavedVersesDebug = { key: KEY, load: load, decorate: decorate,
                                renderNotebook: renderNotebook, setNote: setNote,
                                payload: payload, notebookText: notebookText,
                                downloadNotebook: downloadNotebook };
})();

/* ---------- Aushadhi: compare two herbs (study view) ----------
   Nighantu / CCRAS-style monographs present dravyaguna (rasa, guna,
   virya, vipaka) as structured, comparable facts with classical
   references. This guarded module adds a quiet "Compare" entry in
   herb detail: pick a second herb and read both entries side by
   side, using only the existing HERBS fields exactly as stored.
   Educational only: no dosage, no preparation, no cure claims;
   toxic herbs keep their POISONOUS warning prominent. */
(function () {
  "use strict";
  var state = { a: null, b: null, picking: true, query: "" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loc(v) {
    if (!v) return "";
    if (typeof v === "string") return v;
    if (typeof L === "function") { try { return L(v) || ""; } catch (e) {} }
    return (hi() ? v.hi : v.en) || v.en || v.hi || "";
  }
  function label(key, en, h) {
    if (typeof hu === "function") { try { var v = hu(key); if (v && v !== key) return v; } catch (e) {} }
    return A(en, h);
  }
  function styleOnce() {
    if (document.getElementById("dgHerbCompareStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbCompareStyle";
    st.textContent =
      ".dgCmpOverlay{position:fixed;inset:0;z-index:1200;background:rgba(10,30,20,.55);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:18px 12px;box-sizing:border-box}" +
      ".dgCmpSheet{background:var(--ivory,#FBF7EC);color:var(--ink,#222);width:min(980px,100%);max-width:100%;box-sizing:border-box;border-radius:16px;border:1px solid #C5A15A;padding:22px;box-shadow:0 18px 50px rgba(0,0,0,.35)}" +
      ".dgCmpSheet *{box-sizing:border-box;min-width:0}" +
      ".dgCmpHead{display:flex;gap:12px;align-items:flex-start;justify-content:space-between}" +
      ".dgCmpHead h3{margin:0;color:var(--green,#173D2C);font-size:1.5rem;line-height:1.25}" +
      ".dgCmpClose{flex:0 0 auto;min-width:44px;min-height:44px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:var(--ink,#222);font-size:1.05rem;cursor:pointer}" +
      ".dgCmpDisc{margin:12px 0;padding:10px 14px;border-left:3px solid #C5A15A;background:#c5a15a18;border-radius:8px;line-height:1.55;font-size:.92rem}" +
      ".dgCmpWarn{margin:12px 0;padding:12px 14px;border:2px solid #b3261e;background:#b3261e14;color:#7a130e;border-radius:10px;font-weight:700;line-height:1.55}" +
      ".dgCmpSearch{width:100%;min-height:48px;padding:10px 14px;border-radius:999px;border:1px solid var(--line,#ccc);background:#fff;color:#222;font-size:1rem;margin:8px 0 12px}" +
      ".dgCmpList{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}" +
      ".dgCmpPick{min-height:48px;padding:10px 14px;border-radius:12px;border:1px solid var(--line,#ddd);background:var(--card,#fff);color:var(--ink,#222);text-align:left;cursor:pointer;font-weight:600;overflow-wrap:anywhere}" +
      ".dgCmpPick:hover,.dgCmpPick:focus-visible{border-color:#C5A15A;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgCmpPick .tox{color:#b3261e;font-weight:800}" +
      ".dgCmpPick small{display:block;font-weight:400;color:var(--muted,#666);margin-top:2px}" +
      ".dgCmpHint{color:var(--muted,#666);font-size:.9rem;margin:10px 0 0}" +
      ".dgCmpTable{margin-top:14px;border-top:1px solid var(--line,#ddd)}" +
      ".dgCmpRow{display:grid;grid-template-columns:170px 1fr 1fr;gap:0;border-bottom:1px solid var(--line,#e3ddd0)}" +
      ".dgCmpRow>div{padding:10px 12px;line-height:1.55;overflow-wrap:anywhere}" +
      ".dgCmpRow>div+div{border-left:1px solid var(--line,#e3ddd0)}" +
      ".dgCmpLab{font-weight:700;color:var(--green,#173D2C);font-size:.9rem}" +
      ".dgCmpLab small{display:block;font-weight:600;color:#9a7b3f;margin-top:3px}" +
      ".dgCmpRow.same{background:#c5a15a14}" +
      ".dgCmpNames{font-size:1.12rem;font-weight:800;color:var(--green,#173D2C)}" +
      ".dgCmpNames small{display:block;font-weight:400;color:var(--muted,#666);font-size:.88rem;margin-top:2px}" +
      ".dgCmpActs{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}" +
      ".dgCmpAct{min-height:44px;padding:9px 16px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:var(--ink,#222);font-weight:600;cursor:pointer}" +
      ".dgCmpAct:hover,.dgCmpAct:focus-visible{border-color:#C5A15A;outline:3px solid #c5a15a55;outline-offset:2px}" +
      "@media(max-width:640px){.dgCmpSheet{padding:16px 12px}.dgCmpRow{grid-template-columns:1fr 1fr}.dgCmpLab{grid-column:1/-1;padding-bottom:2px}.dgCmpRow>div:nth-child(2){border-left:none}.dgCmpList{grid-template-columns:1fr}}";
    document.head.appendChild(st);
  }
  function rowsFor(a, b) {
    function cat(h) {
      return (typeof herbCatLabel === "function") ? herbCatLabel(h.cat) : (h.cat || "");
    }
    function parts(h) {
      return (typeof herbPartsText === "function") ? herbPartsText(h)
        : (h.parts || []).join(", ");
    }
    function dosha(h) {
      return (typeof herbDoshaText === "function") ? herbDoshaText(h) : (h.dosha || "");
    }
    var defs = [
      [label("sanskrit", "Sanskrit name", "संस्कृत नाम"), a.n + " · " + a.sa, b.n + " · " + b.sa],
      [label("hindi", "Hindi name", "हिन्दी नाम"), a.hi, b.hi],
      [label("english", "English name", "अंग्रेज़ी नाम"), a.en, b.en],
      [label("botanical", "Botanical name", "वनस्पति नाम"), a.s, b.s],
      [label("family", "Family", "कुल"), a.fam, b.fam],
      [label("category", "Category", "श्रेणी"), cat(a), cat(b)],
      [label("part", "Part traditionally used", "पारंपरिक प्रयुक्त भाग"), parts(a), parts(b)],
      [label("rasa", "Rasa (taste)", "रस"), a.rasa, b.rasa],
      [label("guna", "Guna (qualities)", "गुण"), a.guna, b.guna],
      [label("virya", "Virya (potency)", "वीर्य"), a.virya, b.virya],
      [label("vipaka", "Vipaka (post-digestive effect)", "विपाक"), a.vipaka, b.vipaka],
      [label("dosha", "Dosha effect (traditional)", "दोष-प्रभाव (पारंपरिक)"), dosha(a), dosha(b)],
      [label("trad", "Traditional / historical description", "पारंपरिक / ऐतिहासिक वर्णन"), loc(a.u), loc(b.u)],
      [label("refs", "Classical / reference traditions", "शास्त्रीय / संदर्भ परंपराएँ"),
        (a.refs || []).join(" · "), (b.refs || []).join(" · ")],
      [label("safety", "Before you use — safety", "उपयोग से पहले — सुरक्षा"), loc(a.safe), loc(b.safe)],
      [label("note", "Identification note", "पहचान-टिप्पणी"), loc(a.note), loc(b.note)]
    ];
    return defs.filter(function (r) {
      return String(r[1] || "").trim() || String(r[2] || "").trim();
    });
  }
  function disclaimer() {
    return A("Educational information only — not medical advice and not a substitute for a doctor. No dosage or preparation is given here.",
             "केवल शैक्षणिक जानकारी — यह चिकित्सा सलाह नहीं है और डॉक्टर का विकल्प नहीं है। यहाँ कोई मात्रा या तैयारी नहीं दी गई है।");
  }
  function toxicBox(h) {
    if (!h || !h.toxic) return "";
    var warn = label("toxicWarn",
      "⚠ POISONOUS PLANT — historical knowledge only. Do not eat, drink, apply or prepare this plant at home. No dosage or preparation is given. Keep away from children and animals; seek emergency care after exposure.",
      "⚠ विषाक्त वनस्पति — केवल ऐतिहासिक ज्ञान। इस वनस्पति को घर पर खाएँ, पिएँ, लगाएँ या तैयार न करें। कोई मात्रा या तैयारी नहीं दी गई है। बच्चों और पशुओं से दूर रखें; संपर्क के बाद आपातकालीन चिकित्सा लें।");
    return '<div class="dgCmpWarn" role="alert">' + escA(h.n) + " — " + escA(warn) + "</div>";
  }
  function overlay() { return document.getElementById("dgHerbCompare"); }
  function closeCompare() {
    var ov = overlay();
    if (ov) ov.remove();
    state.b = null; state.picking = true; state.query = "";
    var btn = document.getElementById("dgHerbCompareBtn");
    if (btn) btn.focus();
  }
  function render() {
    if (typeof HERBS === "undefined" || state.a == null || !HERBS[state.a]) return;
    styleOnce();
    var a = HERBS[state.a];
    var ov = overlay() || document.createElement("div");
    ov.id = "dgHerbCompare"; ov.className = "dgCmpOverlay";
    var title = A("Compare two Aushadhi", "दो औषधियों की तुलना");
    var body = "";
    if (state.picking || state.b == null) {
      var q = state.query.trim().toLowerCase();
      var matches = HERBS.map(function (h, i) { return { h: h, i: i }; })
        .filter(function (x) { return x.i !== state.a; })
        .filter(function (x) {
          if (!q) return true;
          return (x.h.n + " " + x.h.sa + " " + x.h.hi + " " + x.h.en + " " +
                  x.h.s + " " + x.h.fam).toLowerCase().indexOf(q) > -1;
        })
        .sort(function (x, y) { return x.h.n.localeCompare(y.h.n); });
      var shown = matches.slice(0, 40);
      body =
        "<p>" + escA(A("Comparing ", "तुलना: ") + a.n + " · " + a.sa +
          A(" with — choose the second aushadhi:", " के साथ — दूसरी औषधि चुनें:")) + "</p>" +
        toxicBox(a) +
        '<input type="search" class="dgCmpSearch" id="dgCmpSearch" value="' + escA(state.query) +
          '" placeholder="' + escA(A("Search by Sanskrit, Hindi, English or botanical name…",
                                     "संस्कृत, हिन्दी, अंग्रेज़ी या वनस्पति नाम से खोजें…")) +
          '" aria-label="' + escA(A("Search aushadhi to compare", "तुलना के लिए औषधि खोजें")) + '">' +
        (shown.length
          ? '<div class="dgCmpList">' + shown.map(function (x) {
              return '<button type="button" class="dgCmpPick" data-dg-cmp-pick="' + x.i + '">' +
                escA(x.h.n) + ' · <span class="dev">' + escA(x.h.sa) + "</span>" +
                (x.h.toxic ? ' <span class="tox">⚠ ' + escA(A("POISONOUS", "विषाक्त")) + "</span>" : "") +
                "<small>" + escA(x.h.en) + " · " + escA(x.h.s) + "</small></button>";
            }).join("") + "</div>"
          : '<p class="dgCmpHint">' + escA(A("No aushadhi matches this search. Try another name.",
                                             "इस खोज से कोई औषधि नहीं मिली। दूसरा नाम आज़माएँ।")) + "</p>") +
        (matches.length > shown.length
          ? '<p class="dgCmpHint">' + escA(A("Showing first " + shown.length + " — search to narrow the list.",
                                             "पहली " + shown.length + " दिख रही हैं — सूची छोटी करने के लिए खोजें।")) + "</p>"
          : "");
    } else {
      var b = HERBS[state.b];
      var rows = rowsFor(a, b);
      body = toxicBox(a) + toxicBox(b) +
        '<div class="dgCmpTable" role="table" aria-label="' + escA(title) + '">' +
        '<div class="dgCmpRow"><div class="dgCmpLab">' +
          escA(A("Property", "गुण")) + "</div>" +
          '<div class="dgCmpNames">' + escA(a.n) + ' · <span class="dev">' + escA(a.sa) + "</span>" +
            (a.toxic ? ' <span style="color:#b3261e">⚠ ' + escA(A("POISONOUS", "विषाक्त")) + "</span>" : "") +
            "<small>" + escA(a.en) + "</small></div>" +
          '<div class="dgCmpNames">' + escA(b.n) + ' · <span class="dev">' + escA(b.sa) + "</span>" +
            (b.toxic ? ' <span style="color:#b3261e">⚠ ' + escA(A("POISONOUS", "विषाक्त")) + "</span>" : "") +
            "<small>" + escA(b.en) + "</small></div></div>" +
        rows.map(function (r) {
          var va = String(r[1] || "").trim(), vb = String(r[2] || "").trim();
          var same = va && vb && va === vb;
          return '<div class="dgCmpRow' + (same ? " same" : "") + '">' +
            '<div class="dgCmpLab">' + escA(r[0]) +
              "<small>" + escA(same ? A("= same", "= समान") : A("≠ different", "≠ भिन्न")) + "</small></div>" +
            "<div>" + escA(va || "—") + "</div>" +
            "<div>" + escA(vb || "—") + "</div></div>";
        }).join("") + "</div>" +
        '<div class="dgCmpActs">' +
          '<button type="button" class="dgCmpAct" id="dgCmpChange">' +
            escA(A("Choose a different second aushadhi", "दूसरी औषधि बदलें")) + "</button>" +
          '<button type="button" class="dgCmpAct" id="dgCmpBack">' +
            escA(A("← Back to " + a.n, "← " + a.n + " पर वापस")) + "</button></div>";
    }
    ov.innerHTML =
      '<div class="dgCmpSheet" role="dialog" aria-modal="true" aria-label="' + escA(title) + '">' +
        '<div class="dgCmpHead"><h3 class="serif">' + escA(title) + "</h3>" +
        '<button type="button" class="dgCmpClose" id="dgCmpClose" aria-label="' +
          escA(A("Close comparison", "तुलना बंद करें")) + '">✕</button></div>' +
        '<p class="dgCmpDisc" role="note">' + escA(disclaimer()) + "</p>" +
        body +
        '<p class="dgCmpDisc" role="note">' + escA(disclaimer()) + "</p>" +
      "</div>";
    if (!ov.parentNode) document.body.appendChild(ov);
    ov.onclick = function (e) { if (e.target === ov) closeCompare(); };
    var close = document.getElementById("dgCmpClose");
    if (close) close.addEventListener("click", closeCompare);
    var search = document.getElementById("dgCmpSearch");
    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value;
        var pos = search.selectionStart;
        render();
        var s2 = document.getElementById("dgCmpSearch");
        if (s2) { s2.focus(); try { s2.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    ov.querySelectorAll("[data-dg-cmp-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.b = +btn.getAttribute("data-dg-cmp-pick");
        state.picking = false;
        render();
        var sheet = ov.querySelector(".dgCmpSheet");
        if (sheet) sheet.scrollIntoView();
        ov.scrollTop = 0;
        var c = document.getElementById("dgCmpClose");
        if (c) c.focus();
      });
    });
    var change = document.getElementById("dgCmpChange");
    if (change) change.addEventListener("click", function () {
      state.picking = true; state.query = ""; render();
      var s = document.getElementById("dgCmpSearch");
      if (s) s.focus();
    });
    var back = document.getElementById("dgCmpBack");
    if (back) back.addEventListener("click", closeCompare);
  }
  function openCompare(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return;
    state.a = i; state.b = null; state.picking = true; state.query = "";
    render();
    var s = document.getElementById("dgCmpSearch");
    if (s) s.focus();
  }
  function injectBtn() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    if (sheet.querySelector("#dgHerbCompareBtn")) return;
    styleOnce();
    var btn = document.createElement("button");
    btn.type = "button"; btn.id = "dgHerbCompareBtn"; btn.className = "tab";
    btn.textContent = A("Compare with another aushadhi", "दूसरी औषधि से तुलना करें");
    btn.setAttribute("aria-label", btn.textContent);
    btn.addEventListener("click", function () { openCompare(curHerb); });
    var rows = sheet.querySelectorAll(".btnRow");
    if (rows.length) rows[0].appendChild(btn);
    else sheet.appendChild(btn);
  }
  if (typeof renderHerbDetail === "function" && !renderHerbDetail.__dgCompare) {
    var _renderHerbDetailCmp = renderHerbDetail;
    renderHerbDetail = function () {
      var r = _renderHerbDetailCmp.apply(this, arguments);
      try { injectBtn(); } catch (e) {}
      return r;
    };
    renderHerbDetail.__dgCompare = true;
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay()) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      closeCompare();
    }
  }, true);
  var lastHi = hi();
  setInterval(function () {
    if (hi() !== lastHi) {
      lastHi = hi();
      try { injectBtn(); } catch (e) {}
      var btn = document.getElementById("dgHerbCompareBtn");
      if (btn) btn.textContent = A("Compare with another aushadhi", "दूसरी औषधि से तुलना करें");
      if (overlay()) render();
    }
  }, 1200);
  try { injectBtn(); } catch (e) {}
  window.dgHerbCompareDebug = { open: openCompare, close: closeCompare,
                                rowsFor: rowsFor, state: state };
})();

/* ---------- Aushadhi: related aushadhi (study links) ----------
   Kew's Plants of the World Online interlinks entries by taxonomy
   (family/genus, accepted name and synonyms) so a reader can move
   from one plant to its relatives instead of starting a new search.
   This guarded module adds the Gurukul equivalent at the end of a
   herb entry: related aushadhi chosen ONLY from stored HERBS fields
   (same family, shared virya/rasa/vipaka/dosha/category), each card
   saying plainly why it is related. No new facts are invented.
   Educational only: no dosage, no preparation, no cure claims;
   toxic relatives keep a clear POISONOUS flag on the card. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function tokens(v) {
    return String(v || "").split(/[,/]/).map(function (t) {
      return t.trim().toLowerCase();
    }).filter(Boolean);
  }
  function overlap(a, b) {
    var bs = tokens(b);
    return tokens(a).filter(function (t) { return bs.indexOf(t) >= 0; });
  }
  function cap(t) { return t ? t.charAt(0).toUpperCase() + t.slice(1) : t; }
  function relatedFor(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return [];
    var me = HERBS[i], out = [];
    HERBS.forEach(function (h, j) {
      if (j === i || !h) return;
      var score = 0, why = [];
      if (me.fam && h.fam && me.fam === h.fam) {
        score += 4;
        why.push(A("Same family", "एक ही कुल") + " · " + me.fam);
      }
      var vir = overlap(me.virya, h.virya);
      if (vir.length) {
        score += 2;
        why.push(cap(vir[0]) + " " + A("virya", "वीर्य"));
      }
      var ras = overlap(me.rasa, h.rasa);
      if (ras.length) {
        score += Math.min(2, ras.length);
        why.push(ras.map(cap).join(", ") + " " + A("rasa", "रस"));
      }
      if (me.vipaka && h.vipaka && me.vipaka === h.vipaka) score += 1;
      if (me.dosha && h.dosha && me.dosha === h.dosha) score += 1;
      if (me.cat && h.cat && me.cat === h.cat) score += 1;
      /* Related means a real link: same family, or virya+rasa together.
         A toxic plant is only ever a taxonomic neighbour (same family),
         never suggested by property similarity alone. */
      var sameFam = me.fam && h.fam && me.fam === h.fam;
      if (score >= 4 && why.length && (!h.toxic || sameFam))
        out.push({ i: j, h: h, score: score, why: why });
    });
    out.sort(function (a, b) {
      return b.score - a.score || String(a.h.n).localeCompare(String(b.h.n));
    });
    return out.slice(0, 6);
  }
  function styleOnce() {
    if (document.getElementById("dgHerbRelatedStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbRelatedStyle";
    st.textContent =
      ".dgHerbRelated{margin:22px 0 6px;padding-top:16px;border-top:1px solid var(--line,#ddd)}" +
      ".dgHerbRelated h4{margin:0 0 4px;font-size:1rem;color:var(--green,#173D2C)}" +
      ".dgHerbRelated p{margin:0 0 12px;color:var(--muted,#555);font-size:.9rem;line-height:1.5}" +
      ".dgHerbRelatedGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}" +
      ".dgHerbRelCard{text-align:left;min-height:44px;padding:12px;border:1px solid var(--line,#ddd);border-radius:12px;background:var(--card,#fff);color:var(--ink,#222);cursor:pointer}" +
      ".dgHerbRelCard:hover,.dgHerbRelCard:focus-visible{border-color:#C5A15A;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgHerbRelCard b{display:block;font-size:.98rem}" +
      ".dgHerbRelCard .sub{display:block;color:var(--muted,#666);font-size:.85rem;margin-top:2px}" +
      ".dgHerbRelCard .why{display:block;color:#8a6d2f;font-size:.8rem;font-weight:600;margin-top:8px;line-height:1.45}" +
      ".dgHerbRelCard .tox{display:block;color:#b3261e;font-weight:800;font-size:.8rem;margin-top:6px}" +
      ".dgHerbRelated .disc{margin:12px 0 0;font-size:.82rem}";
    document.head.appendChild(st);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    var old = sheet.querySelector("#dgHerbRelated");
    if (old && old.getAttribute("data-stamp") === stamp) return;
    if (old) old.remove();
    var rel = relatedFor(curHerb);
    if (!rel.length) return;
    styleOnce();
    var box = document.createElement("section");
    box.id = "dgHerbRelated"; box.className = "dgHerbRelated";
    box.setAttribute("data-stamp", stamp);
    box.setAttribute("aria-label", A("Related aushadhi", "संबंधित औषधियाँ"));
    box.innerHTML =
      "<h4>" + escA(A("Related aushadhi", "संबंधित औषधियाँ")) + "</h4>" +
      "<p>" + escA(A("Study neighbours from this encyclopaedia — same family, or the same virya and rasa. Tap one to open its entry.",
                     "इस विश्वकोश से अध्ययन-पड़ोसी — एक ही कुल, या समान वीर्य और रस। किसी एक को छूकर उसकी प्रविष्टि खोलें।")) + "</p>" +
      '<div class="dgHerbRelatedGrid">' + rel.map(function (r) {
        var sub = hi() ? (r.h.hi || r.h.en || "") : (r.h.en || r.h.hi || "");
        return '<button type="button" class="dgHerbRelCard" data-herb="' + r.i + '" ' +
          'aria-label="' + escA(r.h.n + (r.h.toxic ? " — " + A("POISONOUS", "विषाक्त") : "")) + '">' +
          "<b>" + escA(r.h.n) + "</b>" +
          (sub ? '<span class="sub">' + escA(sub) + "</span>" : "") +
          (r.h.s ? '<span class="sub"><i>' + escA(r.h.s) + "</i></span>" : "") +
          '<span class="why">' + escA(r.why.join(" · ")) + "</span>" +
          (r.h.toxic ? '<span class="tox">⚠ ' + escA(A("POISONOUS", "विषाक्त")) + "</span>" : "") +
          "</button>";
      }).join("") + "</div>" +
      '<p class="disc">' + escA(A("Educational information only — not medical advice. Read the safety note on every entry before any use.",
                                  "केवल शैक्षणिक जानकारी — चिकित्सा सलाह नहीं। किसी भी उपयोग से पहले हर प्रविष्टि की सुरक्षा-टिप्पणी पढ़ें।")) + "</p>";
    box.querySelectorAll(".dgHerbRelCard").forEach(function (b) {
      b.addEventListener("click", function () {
        var j = parseInt(b.getAttribute("data-herb"), 10);
        if (typeof openHerb === "function" && HERBS[j]) openHerb(j);
      });
    });
    sheet.appendChild(box);
  }
  if (typeof renderHerbDetail === "function" && !renderHerbDetail.__dgRelated) {
    var _renderHerbDetailRel = renderHerbDetail;
    renderHerbDetail = function () {
      var r = _renderHerbDetailRel.apply(this, arguments);
      try { inject(); } catch (e) {}
      return r;
    };
    renderHerbDetail.__dgRelated = true;
  }
  var lastHi = hi();
  setInterval(function () {
    if (hi() !== lastHi) { lastHi = hi(); try { inject(); } catch (e) {} }
  }, 1200);
  try { inject(); } catch (e) {}
  window.dgHerbRelatedDebug = { relatedFor: relatedFor, inject: inject };
})();

/* ---------- Books: forgiving search (spelling variants + did-you-mean) ----------
   Catalogue-search pattern (Baymard / library catalogues): correct against
   the catalogue's own words, never a general dictionary; a zero-result
   search must offer a way forward, and a suggestion must always lead to
   real results. Rebuilt for how readers here actually type: Hinglish
   spellings (geeta, ramayan, upnishad, chalisha, bhagwat) fold to the same
   form as the catalogue on both sides, so exact search keeps working and
   variants stop returning an empty shelf. When nothing matches, the empty
   state offers nearest book titles (edit distance against title/author
   words only) and, for multi-word searches, books matching part of the
   query. Displayed titles/text are never altered — only search folding. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  /* Common typed variants -> catalogue spelling (whole words only). */
  var SYN = {
    geeta: "gita", ramayan: "ramayana", mahabharat: "mahabharata",
    upnishad: "upanishad", upnisad: "upanishad", bhagwat: "bhagavata",
    bhagwad: "bhagavad", chalisha: "chalisa", samved: "samaveda",
    rigved: "rigveda", yajurved: "yajurveda", atharvaved: "atharvaveda",
    hitopdesh: "hitopadesha", arthshastra: "arthashastra",
    manushmriti: "manusmriti", ishavasya: "isha", ishavaasya: "isha",
    chhandogya: "chandogya", brihadaranyak: "brihadaranyaka",
    sangeet: "sangita", vyakaran: "vyakarana", ayurved: "ayurveda",
    laxmi: "lakshmi", shiv: "shiva", krishn: "krishna",
    hanumaan: "hanuman", tulsidaas: "tulsidas", valmiki: "valmiki",
    puran: "purana", yog: "yoga", ved: "veda", stotra: "stotra",
    aarti: "arati", katha: "katha", mundak: "mundaka",
    manduky: "mandukya", prashn: "prashna", ken: "kena"
  };
  function loose(s) {
    s = String(s || "").replace(/[-'’]/g, " ");
    s = s.replace(/\b[a-z]+\b/g, function (w) { return SYN[w] || w; });
    s = s.replace(/ee/g, "i").replace(/oo/g, "u").replace(/aa/g, "a");
    s = s.replace(/chh/g, "ch").replace(/sh/g, "s").replace(/ph/g, "f");
    s = s.replace(/ksh/g, "x").replace(/jna/g, "gya");
    /* Word-initial v/w only (wishnu/vishnu): folding every v would turn
       "knowledge" into a match for "wed". */
    s = s.replace(/\bw/g, "v").replace(/z/g, "j");
    s = s.replace(/([a-z])\1+/g, "$1");
    /* Final -a is the commonest dropped letter: yoga/yog, veda/ved,
       ramayana/ramayan, gita/geeta all meet in the middle. Both the
       query and the catalogue fold the same way, so this stays exact. */
    s = s.replace(/\b([a-z]{3,})a\b/g, "$1");
    return s;
  }
  if (typeof dgFold === "function" && !dgFold.__dgLoose) {
    var _dgFold = dgFold;
    dgFold = function (x) { return loose(_dgFold(x)); };
    dgFold.__dgLoose = true;
  }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, prev = [], cur = [];
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function titleOf(b) {
    if (typeof L === "function") { try { return L(b.t); } catch (e) {} }
    return (b.t && (b.t.en || b.t.hi)) || "";
  }
  function suggestions(qToks) {
    if (typeof BOOKS === "undefined") return [];
    var scored = [];
    BOOKS.forEach(function (b) {
      var words = String((b.t && b.t.en) || "").split(/[^A-Za-z]+/)
        .concat(String(b.id || "").split("-"));
      if (typeof BOOK_AUTHORS !== "undefined" && BOOK_AUTHORS[b.id]) {
        words = words.concat(String(BOOK_AUTHORS[b.id].en || "")
          .split(/[^A-Za-z]+/));
      }
      var best = 99;
      words.forEach(function (w) {
        if (!w) return;
        var fw = dgFold(w);
        qToks.forEach(function (qt) {
          if (qt.length < 4 || fw.length < 4 || qt === fw) return;
          var d = lev(qt, fw);
          if (d <= (qt.length >= 7 ? 2 : 1) && d < best) best = d;
        });
      });
      if (best < 99) scored.push({ b: b, d: best });
    });
    scored.sort(function (x, y) { return x.d - y.d; });
    var seen = {}, out = [];
    scored.forEach(function (s) {
      var t = titleOf(s.b);
      if (t && !seen[t] && out.length < 4) { seen[t] = 1; out.push(s.b); }
    });
    return out;
  }
  function partialMatches(qToks) {
    if (qToks.length < 2 || typeof BOOKS === "undefined" ||
        typeof bookSearchText !== "function") return [];
    return BOOKS.filter(function (b) {
      var tx = bookSearchText(b);
      var hits = qToks.filter(function (w) { return tx.indexOf(w) > -1; });
      return hits.length > 0 && hits.length < qToks.length;
    }).slice(0, 4);
  }
  window.dgBookSuggest = function (term) {
    var i = document.getElementById("bookSearch");
    if (i) i.value = term;
    if (typeof bookFilter !== "undefined") bookFilter = "All";
    if (typeof renderBooks === "function") renderBooks();
  };
  function enrichEmpty() {
    var empty = document.getElementById("shelfEmpty");
    var input = document.getElementById("bookSearch");
    if (!empty || !input || empty.style.display === "none") return;
    var raw = input.value.trim();
    if (!raw) return;
    var qToks = dgFold(raw).trim().split(/\s+/).filter(Boolean);
    var sug = suggestions(qToks);
    var part = partialMatches(qToks);
    var html = "<strong>" + escA(A("No book matches", "कोई ग्रन्थ नहीं मिला")) +
      " “" + escA(raw) + "”.</strong>";
    if (sug.length) {
      html += "<br>" + escA(A("Did you mean:", "क्या आपका आशय था:")) + " " +
        sug.map(function (b) {
          return '<button type="button" class="chip" onclick="dgBookSuggest(\'' +
            escA(String((b.t && b.t.en) || "").replace(/'/g, "")) + '\')">' +
            escA(titleOf(b)) + "</button>";
        }).join(" ");
    }
    if (part.length) {
      html += "<br>" + escA(A("Books matching part of your search:",
        "आपकी खोज के कुछ भाग से मिलते ग्रन्थ:")) + " " +
        part.map(function (b) {
          return '<button type="button" class="chip" onclick="openBook(\'' +
            escA(b.id) + '\')">' + escA(titleOf(b)) + "</button>";
        }).join(" ");
    }
    if (!sug.length && !part.length) {
      html += "<br>" + escA(A("Try a shorter word, or begin with:",
        "छोटा शब्द आज़माएँ, या यहाँ से शुरू करें:")) + " " +
        ["Bhagavad Gita", "Ramayana", "Upanishad", "Chalisa"].map(function (t) {
          return '<button type="button" class="chip" onclick="dgBookSuggest(\'' +
            t + '\')">' + escA(t) + "</button>";
        }).join(" ");
    }
    html += ' <button type="button" class="dg2Clear" onclick="clearBookSearch()">' +
      escA(A("Clear search", "खोज साफ़ करें")) + "</button>";
    empty.innerHTML = html;
  }
  if (typeof renderBooks === "function" && !renderBooks.__dgForgiving) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { enrichEmpty(); } catch (e) {}
      return r;
    };
    renderBooks.__dgForgiving = true;
  }
  window.dgBookSearchDebug = {
    loose: loose, suggestions: suggestions, partialMatches: partialMatches
  };
})();

/* ---------- Aushadhi: forgiving search (Hinglish + common names) ----------
   Herb-database pattern (TDU Indian Medicinal Plants Database,
   Parijatak, Ayurvedist): search by Sanskrit, Hindi/common, English
   and botanical names plus synonyms (paryaya). Readers here type
   everyday Hinglish (haldi, giloy, amla, mulethi, adrak) and loose
   spellings (ashvagandha, tulsee, satawari, brahami) rather than
   classical names, so the same loose transliteration folding as the
   forgiving book search (z15) is applied to BOTH the query and the
   searchable herb fields, plus a verified common-name synonym map
   (every entry checked against the HERBS data; herbs absent from
   the data — badam, akhrot, kapoor, pudina, sarson, kela, imli —
   are deliberately NOT mapped). Displayed names/facts are never
   altered — only search folding. Zero results offer Did-you-mean
   chips (edit distance on folded names/aliases) inside the existing
   helpful empty state. Educational only: toxic herbs keep their
   POISONOUS marking, no dosage/preparation, no cure claims. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  /* Whole-word typed variants -> catalogue spelling. */
  var WORD = {
    brahami: "brahmi", shankhapushpi: "shankhpushpi",
    sankhpushpi: "shankhpushpi", dhania: "dhaniya",
    giloe: "giloy", amlaki: "amalaki", mulathi: "mulethi",
    lasun: "lahsun", sonf: "saunf", pippal: "pippali",
    mehendi: "mehndi", tulasi: "tulsi", satavar: "shatavari",
    pashanbhed: "pashanabheda", yastimadhu: "yashtimadhu",
    guduchi: "guduchi", haridra: "haridra", nimba: "nimba"
  };
  /* Verified common-name synonyms, keyed by the exact HERBS name.
     Each was checked against the stored Hindi/English/botanical
     fields before adding; complements the existing HERB_ALIASES. */
  var EXTRA = {
    "Tulsi": "tulasi", "Neem": "nimba",
    "Ashwagandha": "asgand", "Brahmi": "brahami",
    "Shatavari": "satawari satavar", "Pippali": "pippal",
    "Shankhpushpi": "shankhapushpi sankhpushpi",
    "Mandukaparni": "gotu kola", "Bala": "bariyara",
    "Varuna": "barna", "Kanchanara": "kachnar",
    "Shigru": "munga", "Musta": "nagarmotha",
    "Kutaja": "indrajau", "Kalmegha": "bhunimb",
    "Kantakari": "kateri", "Brihati": "badi kateri",
    "Nirgundi": "sambhalu", "Devadaru": "devdar",
    "Agnimantha": "arani", "Patala": "padal",
    "Gambhari": "khamer", "Shyonaka": "sonapatha",
    "Shalaparni": "sarivan", "Prishniparni": "pithvan",
    "Atibala": "kanghi", "Kapikacchu": "kewanch",
    "Kapittha": "kaitha", "Bijapura": "bijora",
    "Shatapushpa": "soya", "Kankola": "kabab chini sheetal chini",
    "Nagakeshara": "nagkesar", "Agaru": "ood",
    "Durva": "doob", "Madayantika": "mehendi",
    "Bakuchi": "babchi", "Daruharidra": "daruhaldi",
    "Shirisha": "siris", "Karanja": "karanj",
    "Saptaparni": "chhativan", "Ativisha": "atis",
    "Parpata": "pittapapda", "Asana / Vijayasara": "vijaysar",
    "Shalmali": "semal", "Dhataki": "dhay ke phool",
    "Karkatashringi": "kakdasingi", "Talisha": "talispatra",
    "Shati": "kachri", "Kushtha": "kuth",
    "Jyotishmati": "malkangni", "Kushmanda": "petha kumhada",
    "Trivrit": "nishoth", "Apamarga": "chirchita",
    "Asthishrinkhala": "hadjod", "Sahachara": "piyabasa",
    "Jayapala": "jamalgota"
  };
  function aliasText(h) {
    var merged = (typeof window !== "undefined" && window.dgHerbAliases &&
                  window.dgHerbAliases[h.n]) || "";
    if (merged) return merged;
    var base = (typeof HERB_ALIASES !== "undefined" && HERB_ALIASES[h.n]) || "";
    return (base + " " + (EXTRA[h.n] || "")).trim();
  }
  function loose(s) {
    s = String(s || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u200c\u200d]/g, "")
      .replace(/[^a-z0-9\u0900-\u097f]+/g, " ").trim();
    s = s.replace(/\b[a-z]+\b/g, function (w) { return WORD[w] || w; });
    s = s.replace(/ee/g, "i").replace(/oo/g, "u").replace(/aa/g, "a");
    s = s.replace(/chh/g, "ch").replace(/sh/g, "s").replace(/ph/g, "f");
    s = s.replace(/ksh/g, "x").replace(/jna/g, "gya");
    /* Aspirate + v/w folding, both sides alike: ashvagandha and
       aswagandha, mulethi and mulethi, dhania/dhaniya all meet. */
    s = s.replace(/kh/g, "k").replace(/gh/g, "g").replace(/jh/g, "j")
         .replace(/th/g, "t").replace(/dh/g, "d").replace(/bh/g, "b")
         .replace(/ch/g, "c");
    s = s.replace(/w/g, "v").replace(/z/g, "j");
    s = s.replace(/([a-z])\1+/g, "$1");
    s = s.replace(/\b([a-z]{4,})a\b/g, "$1");
    return s;
  }
  function tokenHit(fieldText, tok) {
    if (!tok) return false;
    if (tok.length >= 4) return fieldText.indexOf(tok) > -1;
    /* Short tokens (aam, bel, til, ela, बेल) must match a whole word
       or a word start, never hide inside an unrelated word. */
    var words = fieldText.split(" ");
    for (var i = 0; i < words.length; i++) {
      if (words[i] === tok) return true;
      if (tok.length === 3 && words[i].indexOf(tok) === 0 &&
          /[a-z]/.test(tok)) return true;
    }
    return false;
  }
  function forgivingScore(h, q) {
    var fq = loose(q);
    var tokens = fq.split(" ").filter(Boolean);
    if (!tokens.length) return 0;
    var fields = [
      { text: loose(h.n + " " + h.sa + " " + h.hi), w: 8 },
      { text: loose(h.en + " " + aliasText(h)), w: 6 },
      { text: loose(h.s), w: 5 },
      { text: loose(h.fam + " " +
          (typeof herbCatLabel === "function" ? herbCatLabel(h.cat) : h.cat) +
          " " + (h.parts || []).join(" ")), w: 3 },
      { text: loose(((h.u && (h.u.en + " " + h.u.hi)) || "") + " " +
          (h.refs || []).join(" ") + " " + h.rasa + " " + h.guna + " " +
          h.virya + " " + h.vipaka + " ayurveda herb aushadhi औषधि दवाई"), w: 1 }
    ];
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var best = 0;
      for (var j = 0; j < fields.length; j++) {
        if (tokenHit(fields[j].text, tokens[i])) {
          best = Math.max(best, fields[j].w);
        }
      }
      if (!best) return -1;
      score += best;
    }
    var aliasWords = loose(aliasText(h)).split(" ").filter(Boolean);
    if (loose(h.n) === fq || loose(h.hi) === fq ||
        aliasWords.indexOf(fq) > -1 || loose(aliasText(h)) === fq) {
      score += 24;
    } else if (loose(h.n).indexOf(fq) === 0) {
      score += 10;
    }
    return score;
  }
  /* The scored search itself lives in chunk-11 (herbScore is scoped
     there); z16 applies the same loose folding + synonym map inside
     it and exposes window.dgHerbAliases / window.dgHerbLoose. */
  if (typeof window !== "undefined" && window.dgHerbLoose) {
    loose = window.dgHerbLoose;
  }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, prev = [], cur = [];
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }
  function suggestions(raw) {
    if (typeof HERBS === "undefined") return [];
    var qToks = loose(raw).split(" ").filter(function (t) {
      return t.length >= 4 && /[a-z]/.test(t);
    });
    if (!qToks.length) return [];
    var scored = [];
    HERBS.forEach(function (h) {
      var words = loose(h.n + " " + h.en + " " + aliasText(h))
        .split(" ").filter(Boolean);
      var best = 99;
      words.forEach(function (w) {
        if (w.length < 4) return;
        qToks.forEach(function (qt) {
          if (qt === w || qt.charAt(0) !== w.charAt(0)) return;
          var d = lev(qt, w);
          if (d <= (qt.length >= 6 ? 2 : 1) && d < best) best = d;
        });
      });
      if (best < 99) scored.push({ h: h, d: best });
    });
    scored.sort(function (x, y) {
      return x.d - y.d || String(x.h.n).localeCompare(String(y.h.n));
    });
    var seen = {}, out = [];
    scored.forEach(function (s) {
      if (!seen[s.h.n] && out.length < 4) { seen[s.h.n] = 1; out.push(s.h); }
    });
    return out;
  }
  function styleOnce() {
    if (document.getElementById("dgHerbForgivingStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbForgivingStyle";
    st.textContent =
      ".dgHerbAliasHint{margin:0 0 14px;padding:10px 14px;border:1px solid #C5A15A66;" +
      "border-left:3px solid #C5A15A;border-radius:10px;background:var(--card,#fffdf6);" +
      "color:var(--ink,#222);font-size:.95rem;line-height:1.55}" +
      ".dgHerbAliasHint b{color:var(--green,#173D2C)}" +
      ".dgHerbDym{margin:14px auto 0;max-width:56ch}" +
      ".dgHerbDym .dgHerbChip{margin:4px}";
    document.head.appendChild(st);
  }
  function runSearch(term) {
    var q = document.getElementById("herbSearch");
    if (q) q.value = term;
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    if (q) q.focus();
  }
  window.dgHerbSuggest = runSearch;
  function aliasHint(raw) {
    var grid = document.getElementById("herbGrid");
    if (!grid || typeof herbList === "undefined") return;
    var old = document.getElementById("dgHerbAliasHint");
    var fq = loose(raw);
    var hints = [];
    if (fq && herbList.length) {
      herbList.forEach(function (x) {
        if (hints.length >= 3) return;
        var words = loose(aliasText(x.h)).split(" ").filter(Boolean);
        var toks = fq.split(" ").filter(Boolean);
        var allAlias = toks.length && toks.every(function (t) {
          return words.indexOf(t) > -1;
        });
        if (allAlias && loose(x.h.n) !== fq) hints.push(x.h);
      });
    }
    if (!hints.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("p");
    box.id = "dgHerbAliasHint"; box.className = "dgHerbAliasHint";
    box.setAttribute("role", "status");
    var shown = raw.trim();
    shown = shown.charAt(0).toUpperCase() + shown.slice(1);
    box.innerHTML = hints.map(function (h) {
      return "<b>" + escA(shown) + "</b> = <b>" + escA(h.n) + "</b>" +
        ' · <span class="dev">' + escA(h.sa) + "</span>" +
        (h.toxic ? ' <span style="color:#b3261e;font-weight:800">⚠ ' +
          escA(A("POISONOUS", "विषाक्त")) + "</span>" : "");
    }).join(" &nbsp;·&nbsp; ");
    if (!old) grid.parentNode.insertBefore(box, grid);
  }
  function enrichEmpty(raw) {
    var panel = document.querySelector("#herbGrid .dgHerbEmpty");
    if (!panel || panel.querySelector(".dgHerbDym")) return;
    var sug = suggestions(raw);
    if (!sug.length) return;
    styleOnce();
    var wrap = document.createElement("div");
    wrap.className = "dgHerbDym";
    wrap.innerHTML = "<p>" + escA(A("Did you mean:", "क्या आपका आशय था:")) +
      "</p>" + sug.map(function (h) {
        return '<button type="button" class="dgHerbChip" data-dg-herb-suggest="' +
          escA(h.n) + '">' + escA(h.n) +
          ' · <span class="dev">' + escA(h.sa) + "</span>" +
          (h.toxic ? ' <span class="tox">⚠</span>' : "") + "</button>";
      }).join(" ");
    var btnRow = panel.querySelector(".btnRow");
    if (btnRow) panel.insertBefore(wrap, btnRow);
    else panel.appendChild(wrap);
    wrap.querySelectorAll("[data-dg-herb-suggest]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runSearch(btn.getAttribute("data-dg-herb-suggest"));
      });
    });
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgForgiving) {
    var _renderHerbsForgiving = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbsForgiving.apply(this, arguments);
      try {
        var q = document.getElementById("herbSearch");
        var raw = q ? q.value.trim() : "";
        aliasHint(raw);
        if (raw && typeof herbList !== "undefined" && !herbList.length) {
          enrichEmpty(raw);
        }
      } catch (e) {}
      return r;
    };
    renderHerbs.__dgForgiving = true;
  }
  window.dgHerbSearchDebug = {
    loose: loose, score: forgivingScore, suggestions: suggestions,
    extraAliases: EXTRA
  };
})();

/* ---------- Books: shareable verse links (?v=2.47) ----------
   Scripture-reader pattern (Gita apps: "type 2.47 to go straight
   there", share a verse as a link): a shared/copied verse and the
   saved-verses notebook now link to /books/<id>?v=<ref>, and opening
   such a link lands on that exact verse, gently highlighted, instead
   of the book cover. Dispatch uses each reader's own jump function
   (Gita/Yoga/Hatha/Brahma/Ashtadhyayi/Upanishad-lazy/Mahabharata);
   unknown references say so honestly and leave the reader untouched.
   The ?v= is removed from the address bar after the jump so closing
   and reopening the book does not jump again. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function toast(msg) { if (window.dgToast) dgToast(msg); }
  function validRef(ref) {
    return /^[0-9]{1,4}(\.[0-9]{1,4}){0,2}$/.test(String(ref || "").trim());
  }
  function styleOnce() {
    if (document.getElementById("dgVerseLinkStyle")) return;
    var st = document.createElement("style"); st.id = "dgVerseLinkStyle";
    st.textContent =
      ".verseItem.dgVerseFlash{outline:3px solid #C5A15A;outline-offset:4px;" +
      "border-radius:12px;transition:outline-color 1.2s ease}";
    document.head.appendChild(st);
  }
  function findVerse(ref) {
    var items = document.querySelectorAll("#bookShell .verseItem");
    for (var i = 0; i < items.length; i++) {
      var n = items[i].querySelector(".vNum");
      if (n && n.textContent.trim() === ref) return items[i];
    }
    return null;
  }
  function flash(el, ref) {
    styleOnce();
    el.classList.add("dgVerseFlash");
    el.setAttribute("data-dg-verse-flash", ref);
    try { el.scrollIntoView({ block: "start", behavior: "smooth" }); }
    catch (e) { el.scrollIntoView(); }
    setTimeout(function () { el.classList.remove("dgVerseFlash"); }, 4000);
    toast(A("Verse " + ref, "श्लोक " + ref));
  }
  /* One dispatch attempt; returns true when the reader was told where
     to go (the verse may still be loading), false when this book's
     reader/data is not ready yet. */
  function dispatch(bookId, ref) {
    var parts = ref.split(".").map(function (x) { return parseInt(x, 10); });
    if (bookId === "gita" && typeof goGitaVerse === "function" &&
        parts.length === 2) { goGitaVerse(parts[0], parts[1]); return true; }
    if (bookId === "yoga-sutras" && typeof goYogaSutra === "function" &&
        parts.length === 2) { goYogaSutra(parts[0], parts[1]); return true; }
    if (bookId === "hatha-pradipika" && typeof goHathaVerse === "function" &&
        parts.length === 2) { goHathaVerse(parts[0], parts[1]); return true; }
    if (bookId === "brahma-sutras" && typeof goBrahmaSutra === "function" &&
        parts.length === 3) {
      goBrahmaSutra((parts[0] - 1) * 4 + (parts[1] - 1), parts[2]);
      return true;
    }
    if (bookId === "ashtadhyayi" && typeof goAshtaSutra === "function" &&
        parts.length === 3) {
      goAshtaSutra((parts[0] - 1) * 4 + (parts[1] - 1), parts[2]);
      return true;
    }
    if (bookId === "mahabharata" && typeof dgMbGoRef === "function" &&
        parts.length === 3) { return dgMbGoRef(ref); }
    if (typeof UP_DATA !== "undefined" && UP_DATA[bookId] &&
        typeof upGoRef === "function") { upGoRef(ref); return true; }
    if (findVerse(ref)) return true;
    /* Generic chapter book: first number is the chapter. */
    if (parts.length >= 2 && typeof goPage === "function" &&
        document.querySelector("#bookShell .verseItem, #bookShell .pageIn")) {
      goPage(parts[0] - 1);
      return true;
    }
    return false;
  }
  function cleanUrl() {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.has("v")) {
        u.searchParams.delete("v");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
    } catch (e) {}
  }
  var pending = null;
  function goVerseRef(bookId, ref) {
    ref = String(ref || "").trim();
    if (!bookId || !validRef(ref)) return false;
    pending = { book: bookId, ref: ref, dispatched: false, tries: 0 };
    var tick = function () {
      if (!pending || pending.book !== bookId || pending.ref !== ref) return;
      pending.tries++;
      var reader = document.getElementById("bookReader");
      var open = reader && reader.classList.contains("open") &&
        typeof curBook !== "undefined" && curBook && curBook.id === bookId;
      if (open) {
        var el = findVerse(ref);
        if (el) { pending = null; cleanUrl(); flash(el, ref); return; }
        if (!pending.dispatched) {
          try { pending.dispatched = dispatch(bookId, ref); } catch (e) {}
          el = findVerse(ref);
          if (el) { pending = null; cleanUrl(); flash(el, ref); return; }
        }
      }
      if (pending.tries > 120) { /* ~12s: lazy text had its chance */
        var wasOpen = open;
        pending = null; cleanUrl();
        if (wasOpen) toast(A(
          "That verse reference was not found in this book.",
          "यह श्लोक-संदर्भ इस ग्रन्थ में नहीं मिला।"));
        return;
      }
      setTimeout(tick, 100);
    };
    setTimeout(tick, 60);
    return true;
  }
  window.dgGoVerseRef = goVerseRef;
  /* Arriving on a shared verse link: /books/<id>?v=<ref> (also #v=). */
  try {
    var m = (window.location.pathname || "").match(/^\/books\/([a-z0-9-]+)$/);
    var q = new URLSearchParams(window.location.search || "");
    var ref = q.get("v") || "";
    if (!ref) {
      var hm = (window.location.hash || "").match(/^#v=([0-9.]+)$/);
      if (hm) ref = hm[1];
    }
    if (m && validRef(ref)) goVerseRef(m[1], ref);
  } catch (e) {}
  window.dgVerseLinkDebug = { go: goVerseRef, validRef: validRef,
                              find: findVerse };
})();

/* ---------- Aushadhi: how to read this entry (Dravyaguna glossary) ----------
   Pattern from classical Dravyaguna teaching (Charaka Sutrasthana 26;
   Ashtanga Hridayam 9): rasa, guna, virya and vipaka are a reading frame,
   not self-explanatory labels. Herb entries showed the values with no
   plain-language meaning, so a new reader could not tell what "Katu,
   Tikta / Ushna" says. This adds a collapsible guide in the herb detail
   that explains each term and glosses THIS entry's stored values only.
   Educational only: no dosage, preparation or cure claims; the safety
   block above it stays the authority on use. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  /* Plain glosses for the classical value words stored in HERBS. */
  var GLOSS = {
    Madhura: ["sweet", "मधुर — मीठा"], Amla: ["sour", "अम्ल — खट्टा"],
    Lavana: ["salty", "लवण — नमकीन"], Katu: ["pungent", "कटु — तीखा/चरपरा"],
    Tikta: ["bitter", "तिक्त — कड़वा"], Kashaya: ["astringent", "कषाय — कसैला"],
    Laghu: ["light", "लघु — हल्का"], Guru: ["heavy", "गुरु — भारी"],
    Ruksha: ["dry", "रूक्ष — रूखा"], Snigdha: ["unctuous, oily", "स्निग्ध — चिकना"],
    Tikshna: ["sharp, penetrating", "तीक्ष्ण — तेज़"], Picchila: ["coating, slimy", "पिच्छिल — लेपकारी"],
    Sara: ["mobile, flowing", "सर — गतिशील"], Sukshma: ["subtle", "सूक्ष्म"],
    Vishada: ["clear, non-slimy", "विशद — स्वच्छ"], Sheeta: ["cooling", "शीत — ठंडा"],
    Ushna: ["heating", "उष्ण — गर्म"], Anushna: ["neither strongly hot nor cold", "अनुष्ण — न अधिक गर्म, न ठंडा"],
    Vyavayi: ["quickly spreading", "व्यवायी — शीघ्र फैलने वाला"],
    Vikashi: ["loosening", "विकाशी — शिथिल करने वाला"]
  };
  function glossValues(v) {
    return String(v || "").split(/[,;]/).map(function (t) {
      t = t.trim(); if (!t) return "";
      var parts = t.split(/[–—-]/).map(function (p) {
        p = p.trim().replace(/\s*\(.*\)\s*$/, "");
        var g = GLOSS[p];
        return g ? p + " (" + (hi() ? g[1] : g[0]) + ")" : p;
      });
      var note = (t.match(/\(([^)]+)\)/) || [])[1];
      return parts.join(" – ") + (note ? " (" + note + ")" : "");
    }).filter(Boolean).join(", ");
  }
  function doshaWords(d) {
    var map = { V: ["Vata", "वात"], P: ["Pitta", "पित्त"], K: ["Kapha", "कफ"] };
    return String(d || "").split("").map(function (c) {
      return map[c] ? (hi() ? map[c][1] : map[c][0]) : "";
    }).filter(Boolean).join(", ");
  }
  function rows(h) {
    var out = [];
    if (h.rasa) out.push([A("Rasa — taste", "रस — स्वाद"), glossValues(h.rasa),
      A("The taste met first on the tongue; classical texts read it as the entry's first signal.",
        "जीभ पर सबसे पहले मिलने वाला स्वाद; शास्त्र इसे प्रविष्टि का पहला संकेत मानते हैं।")]);
    if (h.guna) out.push([A("Guna — qualities", "गुण — गुण-धर्म"), glossValues(h.guna),
      A("Qualities such as light or heavy, dry or unctuous, by which the substance is described as behaving.",
        "हल्का या भारी, रूखा या स्निग्ध जैसे गुण, जिनसे द्रव्य का व्यवहार वर्णित होता है।")]);
    if (h.virya) out.push([A("Virya — potency", "वीर्य — शक्ति"), glossValues(h.virya),
      A("The heating or cooling potency in classical terms — not the plant's literal temperature.",
        "शास्त्रीय अर्थ में उष्ण या शीत शक्ति — पौधे का वास्तविक तापमान नहीं।")]);
    if (h.vipaka) out.push([A("Vipaka — after digestion", "विपाक — पाचन के बाद"), glossValues(h.vipaka),
      A("The taste-effect classical texts attribute to the substance after digestion is complete.",
        "पाचन पूर्ण होने के बाद द्रव्य का जो रस-प्रभाव शास्त्र बताते हैं।")]);
    if (h.dosha) out.push([A("Dosha", "दोष"), doshaWords(h.dosha),
      A("The dosha(s) this entry is traditionally described as pacifying — a classical description, not a promise of effect.",
        "जिन दोषों को शांत करने का पारम्परिक वर्णन है — यह शास्त्रीय वर्णन है, प्रभाव का वादा नहीं।")]);
    return out;
  }
  function styleOnce() {
    if (document.getElementById("dgHerbGuideStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbGuideStyle";
    st.textContent =
      ".dgHerbGuide{margin:20px 0 6px;border:1px solid var(--line,#ddd);border-radius:12px;padding:4px 14px;background:var(--card,#fff)}" +
      ".dgHerbGuide summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--green,#173D2C)}" +
      ".dgHerbGuide summary:focus-visible{outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgHerbGuide dl{margin:4px 0 10px}" +
      ".dgHerbGuide dt{font-weight:700;margin-top:12px;color:var(--ink,#222)}" +
      ".dgHerbGuide dd{margin:2px 0 0;color:var(--muted,#555);line-height:1.55;font-size:.93rem}" +
      ".dgHerbGuide dd b{color:#8a6d2f}" +
      ".dgHerbGuide .disc{margin:10px 0 12px;font-size:.82rem;color:var(--muted,#555);line-height:1.5}";
    document.head.appendChild(st);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    var old = sheet.querySelector("#dgHerbGuide");
    if (old && old.getAttribute("data-stamp") === stamp) return;
    var wasOpen = !!(old && old.open);
    if (old) old.remove();
    var h = HERBS[curHerb], rs = rows(h);
    if (!rs.length) return;
    styleOnce();
    var box = document.createElement("details");
    box.id = "dgHerbGuide"; box.className = "dgHerbGuide";
    box.setAttribute("data-stamp", stamp);
    if (wasOpen) box.open = true;
    box.innerHTML =
      "<summary>" + escA(A("How to read this entry — rasa, guna, virya, vipaka",
                           "इस प्रविष्टि को कैसे पढ़ें — रस, गुण, वीर्य, विपाक")) + "</summary>" +
      "<dl>" + rs.map(function (r) {
        return "<dt>" + escA(r[0]) + "</dt><dd><b>" + escA(r[1]) + "</b> — " +
          escA(r[2]) + "</dd>";
      }).join("") + "</dl>" +
      '<p class="disc">' + escA(A(
        "These are the classical Ayurvedic terms used in this encyclopaedia, explained for study. Educational information only — not medical advice, and no guide to using any plant. Read the safety note on this entry.",
        "ये इस विश्वकोश में प्रयुक्त शास्त्रीय आयुर्वेदिक शब्द हैं, अध्ययन हेतु समझाए गए। केवल शैक्षणिक जानकारी — चिकित्सा सलाह नहीं, और किसी वनस्पति के उपयोग का मार्गदर्शन नहीं। इस प्रविष्टि की सुरक्षा-टिप्पणी पढ़ें।")) + "</p>";
    var rel = sheet.querySelector("#dgHerbRelated");
    if (rel) sheet.insertBefore(box, rel); else sheet.appendChild(box);
  }
  if (typeof renderHerbDetail === "function" && !renderHerbDetail.__dgGuide) {
    var _renderHerbDetailGuide = renderHerbDetail;
    renderHerbDetail = function () {
      var r = _renderHerbDetailGuide.apply(this, arguments);
      try { inject(); } catch (e) {}
      return r;
    };
    renderHerbDetail.__dgGuide = true;
  }
  var lastHi = hi();
  setInterval(function () {
    if (hi() !== lastHi) { lastHi = hi(); try { inject(); } catch (e) {} }
  }, 1200);
  try { inject(); } catch (e) {}
  window.dgHerbGuideDebug = { rows: rows, inject: inject, glossValues: glossValues };
})();

/* ---------- Aushadhi: saved favourites survive reload ----------
   Herb references (MSK About Herbs, HerbBloom, Dr.Herb) let readers
   save favourite monographs for quick return, kept separate from the
   reference text. Gurukul already had a favourite button and a
   favourites filter, but favHerbs lived only in memory — the chip
   even said "Favourites (this visit)" — so saved aushadhi vanished
   on reload, unlike book favourites. This guarded module persists
   saved herb names on this device only (dgHerbSavedV1), restores
   them into favHerbs, keeps the existing button/filter working,
   relabels the chip honestly, and adds a quiet "Saved aushadhi"
   strip above the herb tools. Educational only; toxic entries keep
   their warning; no dosage or treatment claims. */
(function () {
  "use strict";
  var KEY = "dgHerbSavedV1", MAX = 60;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string"; }) : [];
    } catch (e) { return []; }
  }
  function store(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {}
  }
  function indexOfName(name) {
    if (typeof HERBS === "undefined") return -1;
    for (var i = 0; i < HERBS.length; i++) if (HERBS[i].n === name) return i;
    return -1;
  }
  /* Restore saved names into the existing favHerbs map (by index),
     dropping any name no longer in the encyclopaedia. */
  function restore() {
    if (typeof favHerbs === "undefined" || typeof HERBS === "undefined") return;
    var names = load(), kept = [];
    names.forEach(function (name) {
      var i = indexOfName(name);
      if (i >= 0) { favHerbs[i] = true; kept.push(name); }
    });
    if (kept.length !== names.length) store(kept);
  }
  function persistFromFav() {
    if (typeof favHerbs === "undefined" || typeof HERBS === "undefined") return;
    var names = load().filter(function (name) {
      var i = indexOfName(name);
      return i >= 0 && favHerbs[i];
    });
    Object.keys(favHerbs).forEach(function (k) {
      if (favHerbs[k] && HERBS[k] && names.indexOf(HERBS[k].n) < 0)
        names.unshift(HERBS[k].n);
    });
    store(names);
  }
  function styleOnce() {
    if (document.getElementById("dgHerbSavedStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbSavedStyle";
    st.textContent =
      ".dgHerbSaved{margin:18px 0 4px;padding:14px 16px;border:1px solid var(--line,#ddd);border-left:3px solid #173D2C;border-radius:12px;background:var(--card,#fff)}" +
      ".dgHerbSaved h4{margin:0 0 4px;font-size:.95rem;color:var(--green,#173D2C)}" +
      ".dgHerbSaved p{margin:0 0 10px;color:var(--muted,#555);font-size:.85rem;line-height:1.5}" +
      ".dgHerbSavedRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".dgHerbSavedChip{display:inline-flex;align-items:center;gap:2px;min-height:40px;padding:4px 6px 4px 14px;border-radius:999px;border:1px solid var(--line,#ddd);background:transparent;color:var(--ink,#222);font-weight:600}" +
      ".dgHerbSavedChip button{background:none;border:none;color:inherit;font:inherit;cursor:pointer;min-height:36px;padding:4px 2px}" +
      ".dgHerbSavedChip .rm{color:var(--muted,#666);padding:4px 8px;border-radius:999px}" +
      ".dgHerbSavedChip:hover,.dgHerbSavedChip:focus-within{border-color:#C5A15A}" +
      ".dgHerbSavedChip button:focus-visible{outline:3px solid #c5a15a55;outline-offset:2px;border-radius:8px}" +
      ".dgHerbSavedChip .tox{color:#b3261e;font-weight:800}";
    document.head.appendChild(st);
  }
  function renderSaved() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var old = document.getElementById("dgHerbSaved");
    var items = load().map(function (name) {
      var i = indexOfName(name);
      return i >= 0 ? { h: HERBS[i], i: i } : null;
    }).filter(Boolean);
    if (!items.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("div");
    box.id = "dgHerbSaved"; box.className = "dgHerbSaved";
    box.setAttribute("aria-label", A("Saved aushadhis", "सहेजी औषधियाँ"));
    box.innerHTML = "<h4>" + escA(A("Saved aushadhi", "सहेजी औषधियाँ")) + "</h4>" +
      "<p>" + escA(A("Kept on this device for study — educational information only, not medical advice.",
                     "अध्ययन हेतु इस उपकरण पर सहेजी — केवल शैक्षणिक जानकारी, चिकित्सा सलाह नहीं।")) + "</p>" +
      '<div class="dgHerbSavedRow">' + items.map(function (x) {
        return '<span class="dgHerbSavedChip">' +
          '<button type="button" onclick="openHerb(' + x.i + ')" aria-label="' +
          escA(A("Open ", "खोलें: ") + x.h.n) + '">' + escA(x.h.n) +
          ' · <span class="dev">' + escA(x.h.sa) + "</span>" +
          (x.h.toxic ? ' <span class="tox" aria-label="' + escA(A("poisonous", "विषाक्त")) + '">⚠</span>' : "") +
          "</button>" +
          '<button type="button" class="rm" onclick="dgHerbUnsave(' + x.i + ')" aria-label="' +
          escA(A("Remove ", "हटाएँ: ") + x.h.n) + '">✕</button></span>';
      }).join("") + "</div>";
    if (!old) {
      var recent = document.getElementById("dgHerbRecent");
      if (recent && recent.parentNode) recent.parentNode.insertBefore(box, recent);
      else tools.parentNode.insertBefore(box, tools);
    }
  }
  /* The favourites chip no longer needs its "(this visit)" qualifier. */
  function relabelChip() {
    var bar = document.getElementById("dg68HerbBar");
    if (!bar) return;
    var btn = bar.querySelector("button");
    if (!btn) return;
    btn.textContent = btn.textContent
      .replace("Favourites (this visit)", "Favourites")
      .replace("पसंदीदा (इस यात्रा में)", "पसंदीदा");
  }
  window.dgHerbUnsave = function (i) {
    if (typeof favHerbs !== "undefined") favHerbs[i] = false;
    persistFromFav();
    renderSaved();
    if (typeof renderHerbs === "function") renderHerbs();
    if (typeof curHerb !== "undefined" && curHerb === i &&
        typeof renderHerbDetail === "function") renderHerbDetail();
  };
  if (typeof toggleFavHerb === "function" && !toggleFavHerb.__dgSaved) {
    var _toggleFavHerb = toggleFavHerb;
    toggleFavHerb = function (i) {
      var r = _toggleFavHerb.apply(this, arguments);
      persistFromFav();
      renderSaved();
      if (typeof dg68HerbChips === "function") { dg68HerbChips(); relabelChip(); }
      return r;
    };
    toggleFavHerb.__dgSaved = true;
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgSaved) {
    var _renderHerbsSaved = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbsSaved.apply(this, arguments);
      renderSaved(); relabelChip();
      return r;
    };
    renderHerbs.__dgSaved = true;
  }
  restore();
  renderSaved(); relabelChip();
  var lastHi = hi();
  setInterval(function () {
    if (hi() !== lastHi) { lastHi = hi(); renderSaved(); relabelChip(); }
  }, 1200);
  window.dgHerbSavedDebug = { load: load, restore: restore, renderSaved: renderSaved };
})();

/* ---------- clean reader page + fixed icon bar (Sachait 2026-12-16) ----------
   Book opens as a clean page: only the book text, contents behind ☰.
   Fixed bottom bar always in reach: Prev · Contents · Translator ·
   Voice · Detailed meaning · A− · A+ · Next. No scrolling for Next. */
(function () {
  var reader = document.getElementById("bookReader");
  if (!reader || window.__dgCleanReader) return;
  window.__dgCleanReader = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }

  var css = document.createElement("style");
  css.textContent =
    "#bookReader.dgClean .bookShell{grid-template-columns:1fr}" +
    "#bookReader.dgClean .bookSide{display:none}" +
    "#bookReader.dgClean.dgTocOpen .bookSide{display:block;position:fixed;top:0;left:0;bottom:0;width:min(320px,86vw);z-index:65;box-shadow:0 0 60px #0009}" +
    "#bookReader.dgClean .bookPage{padding-bottom:118px}" +
    "#bookReader.dgClean .crumb{display:none}" +
    "#bookReader.dgClean .readTools{display:none}" +
    "#bookReader.dgNoMeaning .meaning{display:none}" +
    ".dgReaderBar[hidden],.dgLangPop[hidden]{display:none!important}" +
    ".dgReaderBar{position:fixed;left:50%;transform:translateX(-50%);bottom:max(10px,env(safe-area-inset-bottom));z-index:95;display:flex;gap:2px;align-items:stretch;justify-content:space-around;background:#173D2C;border-radius:26px;padding:12px 8px 9px;box-shadow:0 12px 36px #0009;width:min(560px,96vw)}" +
    ".dgReaderBar button{border:0;background:transparent;color:#f7f1de;min-width:48px;padding:0 2px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;font:inherit}" +
    ".dgReaderBar button:active{background:#ffffff26}" +
    ".dgReaderBar .ic{width:48px;height:48px;border-radius:50%;background:#f7f1de;color:#173D2C;display:flex;align-items:center;justify-content:center;font-size:1.15rem;font-weight:700;line-height:1}" +
    ".dgReaderBar .lb{font-size:.72rem;white-space:nowrap}" +
    ".dgReaderBar button.off{opacity:.45}" +
    ".dgReaderTop{position:fixed;top:0;left:0;right:0;z-index:95;display:flex;align-items:center;gap:8px;background:#173D2C;color:#f7f1de;padding:max(8px,env(safe-area-inset-top)) 14px 8px}" +
    ".dgReaderTop[hidden]{display:none!important}" +
    ".dgReaderTop button{border:0;background:transparent;color:#C5A15A;font-size:1.5rem;cursor:pointer;min-width:44px;min-height:44px}" +
    ".dgReaderTop .tt{flex:1;text-align:center;font-family:Georgia,serif;font-size:1.15rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#bookReader.dgClean .bookPage{padding-top:92px}" +
    ".dgLangPop{position:fixed;left:50%;transform:translateX(-50%);bottom:104px;z-index:96;display:flex;gap:6px;background:var(--green,#173D2C);border:1px solid #C5A15A88;border-radius:16px;padding:8px;box-shadow:0 10px 34px #0008}" +
    ".dgLangPop button{border:1px solid #C5A15A66;background:transparent;color:#f5edd8;border-radius:999px;padding:9px 16px;cursor:pointer;font:inherit}" +
    ".dgLangPop button.on{background:#C5A15A;color:#173D2C;font-weight:700}" +
    /* page-by-page book (Sachait 2026-12-17): one paper page at a time */
    "#bookReader.dgClean .pageIn.dgPaged{background:linear-gradient(90deg,#00000014,transparent 34px),linear-gradient(180deg,#fdfaf1,#f7f1de);border:1px solid #c5a15a66;border-radius:6px 14px 14px 6px;box-shadow:0 18px 44px #0007,inset 0 0 0 1px #ffffff88;padding:clamp(20px,4vw,40px);min-height:min(72vh,760px);box-sizing:border-box;color:#22301f}" +
    "html[data-read-theme=\"night\"] #bookReader.dgClean .pageIn.dgPaged{background:linear-gradient(90deg,#00000055,transparent 34px),#141a14;color:#e8e2d0}" +
    "html[data-read-theme=\"sepia\"] #bookReader.dgClean .pageIn.dgPaged{background:linear-gradient(90deg,#00000018,transparent 34px),#f3e5c3;color:#3d2c17}" +
    ".dgPaged .gitaTools,.dgPaged .searchRes,.dgPaged .verseNav,.dgPaged .pageNav,.dgPaged .progress,.dgPaged>.note,.dgPaged .dg9End{display:none!important}" +
    ".dgPaged .dgPgHide{display:none!important}" +
    ".dgPaged .dgVerseActs,.dgPaged .vHead button{display:none!important}" +
    ".dgPaged .verseItem{border:0;outline:0;box-shadow:none;background:transparent;padding:10px 2px;margin:0}" +
    ".dgPaged .verseItem+.verseItem{border-top:1px solid #c5a15a44}" +
    ".dgPageFoot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:26px;padding-top:14px;border-top:1px solid #c5a15a66;color:#6b6250;font-size:.9rem}" +
    "html[data-read-theme=\"night\"] .dgPageFoot{color:#b9ad8d}" +
    ".dgPageFoot button{border:1px solid #c5a15a88;background:transparent;color:inherit;border-radius:999px;min-width:44px;min-height:44px;padding:8px 16px;cursor:pointer;font:inherit}" +
    ".dgPageFoot button[disabled]{opacity:.35;cursor:default}" +
    ".dgPageNum{font-family:Georgia,serif;font-weight:700;letter-spacing:.04em}" +
    "@media(max-width:420px){.dgReaderBar .ic{width:44px;height:44px}.dgReaderBar button{min-width:44px}.dgReaderBar .lb{font-size:.66rem}}";
  document.head.appendChild(css);

  var bar = document.createElement("nav");
  bar.className = "dgReaderBar";
  bar.setAttribute("aria-label", "Reader controls");
  bar.hidden = true;
  var pop = document.createElement("div");
  pop.className = "dgLangPop";
  pop.hidden = true;
  var textPop = document.createElement("div");
  textPop.className = "dgLangPop";
  textPop.hidden = true;
  var topBar = document.createElement("div");
  topBar.className = "dgReaderTop";
  topBar.hidden = true;
  topBar.innerHTML = '<button type="button" class="dgTopBack" aria-label="Back">‹</button>' +
    '<div class="tt"></div>' +
    '<button type="button" class="dgTopToc" aria-label="Contents">☰</button>';

  function btn(cls, icon, en, h, fn) {
    var b = document.createElement("button");
    b.type = "button"; if (cls) b.className = cls;
    b.innerHTML = '<span class="ic" aria-hidden="true">' + icon + '</span><span class="lb"></span>';
    b._en = en; b._hi = h;
    b.addEventListener("click", fn);
    bar.appendChild(b);
    return b;
  }
  function relabel() {
    bar.querySelectorAll("button").forEach(function (b) {
      if (!b._en) return;
      b.querySelector(".lb").textContent = L(b._en, b._hi);
      b.setAttribute("aria-label", L(b._en, b._hi));
    });
    pop.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("on", (typeof lang !== "undefined" ? lang : "en") === b.getAttribute("data-l"));
    });
  }

  /* ---- page-by-page pagination (Sachait 2026-12-17) ----
     Begin Reading opens the book like a real book: one page visible,
     page number at the foot, Prev/Next turn pages. Voice reads only
     the open page and stops at its end; turning a page stops voice.
     Existing verified verses/sections are grouped to fit a page —
     no text is added or changed. */
  var pg = null; /* {el, groups:[[el]], at, key} */
  var pgPendingLast = false;
  var voicePlaying = false;
  function pgKey() {
    var id = (typeof curBook !== "undefined" && curBook) ? curBook.id : "";
    var ch = (typeof curPage !== "undefined") ? curPage : -1;
    return id + ":" + ch;
  }
  function pgSave() {
    if (!pg) return;
    try {
      var all = JSON.parse(localStorage.getItem("dgPagePlaceV1") || "{}") || {};
      all[pg.key] = pg.at;
      localStorage.setItem("dgPagePlaceV1", JSON.stringify(all));
    } catch (e) {}
  }
  function pgSaved(key) {
    try {
      var all = JSON.parse(localStorage.getItem("dgPagePlaceV1") || "{}") || {};
      return (typeof all[key] === "number") ? all[key] : 0;
    } catch (e) { return 0; }
  }
  function stopPageVoice() {
    if (voicePlaying && typeof dgSpeakText === "function") {
      /* same id toggles the current page speech off */
      dgSpeakText("", hi() ? "hi" : "en", { id: "dgReaderVoice" });
    }
    voicePlaying = false;
    if (voiceBtn) voiceBtn.querySelector(".ic").textContent = "🔊";
  }
  function pgShow() {
    if (!pg) return;
    pg.groups.forEach(function (g, i) {
      g.forEach(function (el) { el.classList.toggle("dgPgHide", i !== pg.at); });
    });
    pg.head.forEach(function (el) { el.classList.toggle("dgPgHide", pg.at !== 0); });
    var num = pg.el.querySelector(".dgPageNum");
    if (num) num.textContent = L("Page ", "पृष्ठ ") + (pg.at + 1) + " / " + pg.groups.length;
    var pb = pg.el.querySelector(".dgPgPrev"), nb = pg.el.querySelector(".dgPgNext");
    if (pb) pb.disabled = (pg.at === 0 && !pg.hasPrevChapter);
    if (nb) nb.disabled = (pg.at === pg.groups.length - 1 && !pg.hasNextChapter);
    var bp = document.getElementById("bookPage");
    if (bp) { bp.scrollTop = 0; setTimeout(function () { bp.scrollTop = 0; }, 90); }
    pgSave();
  }
  function pgTurn(dir) {
    if (!pg) return false;
    var next = pg.at + dir;
    if (next < 0 || next >= pg.groups.length) return false;
    stopPageVoice();
    pg.at = next;
    pgShow();
    return true;
  }
  function ensurePagination() {
    var pageIn = reader.querySelector("#bookPage .pageIn");
    if (!pageIn || pageIn.classList.contains("coverPage")) { pg = null; return; }
    if (pg && pg.el === pageIn) {
      /* later modules append Read-on/related blocks: keep the page clean */
      Array.prototype.slice.call(pageIn.children).forEach(function (el) {
        var known = el.classList.contains("dgPageFoot") ||
          pg.head.indexOf(el) >= 0 ||
          pg.groups.some(function (g) { return g.indexOf(el) >= 0; }) ||
          el.matches(".gitaTools,.searchRes,.verseNav,.pageNav,.progress,.note");
        if (!known) el.classList.add("dgPgHide");
      });
      if (Date.now() - pg.born < 2500) {
        var bp2 = document.getElementById("bookPage");
        if (bp2 && bp2.scrollTop > 4) bp2.scrollTop = 0;
      }
      return;
    }
    var items = Array.prototype.slice.call(pageIn.querySelectorAll(":scope > .verseItem"));
    var head = [];
    if (!items.length) {
      /* generic chapter: paginate its content blocks */
      items = Array.prototype.slice.call(pageIn.children).filter(function (el) {
        return !el.matches(".tag,h3,.dev,.pageNav,.progress,.note,.gitaTools,.searchRes,.verseNav");
      });
    }
    if (!items.length) { pg = null; return; }
    Array.prototype.slice.call(pageIn.children).forEach(function (el) {
      if (items.indexOf(el) >= 0) return;
      if (el.classList.contains("shantiBox") &&
          items.length && (el.compareDocumentPosition(items[items.length - 1]) & 2)) {
        items.push(el); return; /* closing invocation belongs on the last page */
      }
      if (!el.matches(".gitaTools,.searchRes,.verseNav,.pageNav,.progress,.note,.dgPageFoot"))
        head.push(el);
    });
    /* group items to fit one page by visible text length */
    var BUDGET = 1050, groups = [], cur = [];
    var headLen = head.reduce(function (a, el) { return a + (el.textContent || "").length; }, 0);
    var len = Math.min(headLen, 620); /* chapter heading shares page 1 */
    items.forEach(function (el) {
      var n = (el.textContent || "").length;
      if (cur.length && (len + n > BUDGET || cur.length >= 2)) {
        groups.push(cur); cur = []; len = 0;
      }
      cur.push(el); len += n;
    });
    if (cur.length) groups.push(cur);
    pageIn.classList.add("dgPaged");
    var foot = document.createElement("div");
    foot.className = "dgPageFoot";
    foot.innerHTML = '<button type="button" class="dgPgPrev">‹ ' + L("Prev page", "पिछला पृष्ठ") + '</button>' +
      '<span class="dgPageNum" role="status"></span>' +
      '<button type="button" class="dgPgNext">' + L("Next page", "अगला पृष्ठ") + ' ›</button>';
    pageIn.appendChild(foot);
    foot.querySelector(".dgPgPrev").addEventListener("click", function () { step(-1); });
    foot.querySelector(".dgPgNext").addEventListener("click", function () { step(1); });
    var navBtns = pageIn.querySelectorAll(".pageNav button:not([disabled])");
    var key = pgKey();
    var at = pgPendingLast ? groups.length - 1 : Math.min(pgSaved(key), groups.length - 1);
    pgPendingLast = false;
    /* explicit verse jump: open the page holding the marked verse */
    var on = pageIn.querySelector(".verseItem.on");
    if (on) {
      for (var i = 0; i < groups.length; i++)
        if (groups[i].indexOf(on) >= 0 && i > 0) { at = i; break; }
    }
    pg = { el: pageIn, groups: groups, head: head, at: Math.max(0, at), key: key,
           hasPrevChapter: navBtns.length > 0, hasNextChapter: navBtns.length > 0, born: Date.now() };
    pgShow();
  }

  function step(dir) {
    var page = document.getElementById("bookPage");
    if (!page) return;
    ensurePagination();
    if (pgTurn(dir)) return;
    /* page finished: voice stops, then chapter turns */
    stopPageVoice();
    if (dir < 0) pgPendingLast = true;
    var navs = page.querySelectorAll(".pageNav button:not([disabled]), .verseNav button:not([disabled])");
    var target = null;
    /* Prefer the page/chapter nav (the one at the very bottom). */
    var pageNav = page.querySelectorAll(".pageNav button:not([disabled])");
    var list = pageNav.length ? pageNav : navs;
    if (list.length) target = dir < 0 ? list[0] : list[list.length - 1];
    if (target) { target.click(); }
    else if (typeof goPage === "function" && typeof curPage !== "undefined") goPage(curPage + dir);
    setTimeout(function () { var p = document.getElementById("bookPage"); if (p) p.scrollTop = 0; }, 60);
  }

  var voiceBtn, meaningBtn;
  btn("", "‹", "Prev", "पिछला", function () { step(-1); });
  btn("", "Aa", "Text", "अक्षर", function () { textPop.hidden = !textPop.hidden; pop.hidden = true; });
  btn("", "अA", "Translate", "अनुवाद", function () { pop.hidden = !pop.hidden; textPop.hidden = true; relabel(); });
  voiceBtn = btn("", "🔊", "Voice", "आवाज़", function () {
    if (typeof dgSpeakSegments !== "function" && typeof dgSpeakText !== "function") return;
    ensurePagination();
    /* Sachait 2026-12-17: Voice on a page speaks ONLY the shloka,
       then the meaning — no chapter title, intro summary, verse
       label, transliteration or heading. Shloka in the best
       Sanskrit/Hindi voice, slow and clear; meaning in the best
       voice for the reader's language. Stops at the page end. */
    var group = pg ? pg.groups[pg.at] : [];
    var segments = [];
    var verses = [];
    group.forEach(function (el) {
      if (el.classList && el.classList.contains("verseItem")) verses.push(el);
      else if (el.querySelectorAll) el.querySelectorAll(".verseItem").forEach(function (v) { verses.push(v); });
    });
    var noMeaning = reader.classList.contains("dgNoMeaning");
    verses.forEach(function (v) {
      var dev = [];
      v.querySelectorAll(".dev").forEach(function (d) {
        if (!d.closest(".meaning")) dev.push((d.textContent || "").trim());
      });
      var shloka = dev.filter(Boolean).join(" ");
      if (shloka) segments.push({ text: shloka, code: "sa", rate: 0.82 });
      if (!noMeaning) v.querySelectorAll(".meaning").forEach(function (m) {
        var tag = (m.querySelector(".tag") || {}).textContent || "";
        var isHi = /हिंदी|हिन्दी/.test(tag);
        if (isHi !== hi()) return;
        var clone = m.cloneNode(true);
        clone.querySelectorAll(".tag,button").forEach(function (n) { n.remove(); });
        var meaning = (clone.textContent || "").replace(/\s+/g, " ").trim();
        if (meaning) segments.push({ text: meaning, code: hi() ? "hi" : "en" });
      });
    });
    if (!segments.length) {
      /* shanti invocation page / prose chapter: page text only,
         never the chapter head; shloka (.dev) in Sanskrit voice */
      group.forEach(function (el) {
        var devs = el.querySelectorAll ? el.querySelectorAll(".dev") : [];
        if (devs.length && el.classList.contains("shantiBox")) {
          devs.forEach(function (d) {
            var t = (d.textContent || "").trim();
            if (t) segments.push({ text: t, code: "sa", rate: 0.82 });
          });
          return;
        }
        var clone = el.cloneNode(true);
        clone.querySelectorAll("button,.pageNav,.verseNav,.dlPanel,script,.dgVerseActs,.dgPageFoot,.gitaTools,.searchRes,.progress,.dgPgHide,.vHead,.tag,.translit").forEach(function (n) { n.remove(); });
        var text = (clone.innerText || "").replace(/\s+/g, " ").trim();
        if (text) segments.push({ text: text.slice(0, 6000), code: hi() ? "hi" : "en" });
      });
    }
    if (!segments.length) return;
    var onState = function (s) {
      voicePlaying = (s === "playing");
      voiceBtn.querySelector(".ic").textContent = voicePlaying ? "⏹" : "🔊";
    };
    if (typeof dgSpeakSegments === "function") {
      dgSpeakSegments(segments, { id: "dgReaderVoice", onState: onState });
    } else {
      dgSpeakText(segments.map(function (x) { return x.text; }).join("\n"),
        hi() ? "hi" : "en", { id: "dgReaderVoice", onState: onState });
    }
  });
  meaningBtn = btn("", "📖", "Meaning", "अर्थ", function () {
    var off = reader.classList.toggle("dgNoMeaning");
    meaningBtn.classList.toggle("off", off);
    meaningBtn.setAttribute("aria-pressed", off ? "false" : "true");
  });
  meaningBtn.setAttribute("aria-pressed", "true");
  /* Text size: same scale steps + storage as the old floating tools
     (dgSettingsV1.readScale), so the choice is remembered across
     books and sessions. */
  var SCALES = [0.92, 1, 1.12, 1.26], scaleAt = 1;
  try {
    var savedScale = parseFloat((JSON.parse(localStorage.getItem("dgSettingsV1") || "{}") || {}).readScale);
    if (savedScale > 0) SCALES.forEach(function (x, i) { if (Math.abs(x - savedScale) < 0.01) scaleAt = i; });
  } catch (e) {}
  function applyScale() {
    document.documentElement.style.setProperty("--readScale", SCALES[scaleAt]);
    try {
      var st = JSON.parse(localStorage.getItem("dgSettingsV1") || "{}") || {};
      st.readScale = SCALES[scaleAt];
      localStorage.setItem("dgSettingsV1", JSON.stringify(st));
    } catch (e) {}
  }
  [["A−", -1], ["A+", 1]].forEach(function (cfg) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = cfg[0];
    b.setAttribute("aria-label", cfg[1] < 0 ? "Smaller text" : "Bigger text");
    b.addEventListener("click", function () {
      scaleAt = Math.max(0, Math.min(SCALES.length - 1, scaleAt + cfg[1]));
      applyScale();
    });
    textPop.appendChild(b);
  });
  btn("", "›", "Next", "अगला", function () { step(1); });

  [["en", "English"], ["hi", "हिन्दी"]].forEach(function (cfg) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = cfg[1]; b.setAttribute("data-l", cfg[0]);
    b.addEventListener("click", function () {
      pop.hidden = true;
      if (typeof applyLang === "function") applyLang(cfg[0]);
      setTimeout(relabel, 120);
    });
    pop.appendChild(b);
  });

  document.body.appendChild(bar);
  document.body.appendChild(pop);
  document.body.appendChild(textPop);
  document.body.appendChild(topBar);
  topBar.querySelector(".dgTopBack").addEventListener("click", function () {
    if (typeof closeBook === "function") closeBook();
  });
  topBar.querySelector(".dgTopToc").addEventListener("click", function () {
    reader.classList.toggle("dgTocOpen");
  });

  /* Contents drawer closes after choosing a chapter. */
  reader.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".bookSide .tocBtn")) reader.classList.remove("dgTocOpen");
  });
  document.addEventListener("keydown", function (e) {
    if (!reader.classList.contains("open")) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  var lastOpen = false, lastHi = null;
  setInterval(function () {
    var open = reader.classList.contains("open");
    if (open !== lastOpen) {
      lastOpen = open;
      reader.classList.toggle("dgClean", open);
      if (!open) { reader.classList.remove("dgTocOpen"); pop.hidden = true; textPop.hidden = true; }
      bar.hidden = !open;
      topBar.hidden = !open;
      relabel();
    }
    if (open && hi() !== lastHi) { lastHi = hi(); relabel(); }
    if (open) ensurePagination();
    if (open) {
      /* Sachait 2026-12-17: Download dikhna chahiye — Begin Reading ke
         saath, detail ke upar. Existing PDF/Text + language flow. */
      var cover = reader.querySelector("#bookPage .coverPage");
      if (cover && !cover.querySelector(".dgDlTopBtn")) {
        var row = cover.querySelector(".btnRow");
        var dl = document.createElement("button");
        dl.type = "button"; dl.className = "dgDlTopBtn";
        dl.textContent = "⬇ " + L("Download", "डाउनलोड");
        dl.setAttribute("aria-label", L("Download this book", "यह किताब डाउनलोड करें"));
        dl.addEventListener("click", function () {
          if (typeof curBook !== "undefined" && curBook && typeof openBookDownload === "function")
            openBookDownload(curBook.id);
        });
        if (row) row.insertBefore(dl, row.children[1] || null);
        else cover.insertBefore(dl, cover.children[2] || null);
      }
    }
    if (!open && voicePlaying) stopPageVoice();
    if (open) {
      var tEl = reader.querySelector(".bookSide .cover h3") || reader.querySelector("#bookPage h3");
      var tt = topBar.querySelector(".tt");
      if (tEl && tt.textContent !== tEl.textContent) tt.textContent = tEl.textContent;
    }
  }, 300);
  window.dgCleanReaderDebug = { bar: bar, step: step, ensurePagination: ensurePagination, pageState: function () { return pg ? { at: pg.at, pages: pg.groups.length, key: pg.key, voicePlaying: voicePlaying } : null; } };
})();

/* ---------- Aushadhi: copied summary carries safety + link ----------
   Herb references (MSK About Herbs) share the whole monograph context:
   warnings and the link back travel with the text, and readers are told
   to discuss use with their doctor. Gurukul's copyHerb copied only the
   name and traditional description plus a short disclaimer — pasted
   into a chat, the safety note, the toxic warning, the classical
   references and the way back to the entry were all lost. This guarded
   module replaces the copied text with a complete study summary in the
   current language: names, botanical identity, parts, the classical
   rasa-guna-virya-vipaka frame, traditional description, the entry's
   own safety note (with the poison warning first for toxic herbs),
   references, the educational-only disclaimer and the shareable
   /ayurveda/<slug> link. No dosage, preparation or cure claims. */
(function () {
  "use strict";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function loc(v) {
    if (typeof L === "function") return L(v);
    if (!v) return "";
    return hi() && v.hi ? v.hi : (v.en || "");
  }
  function summary(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return "";
    var h = HERBS[i], lines = [];
    lines.push(h.n + " · " + h.sa +
      (h.hi && h.hi !== h.sa ? " · " + h.hi : "") +
      (h.en ? " (" + h.en + ")" : ""));
    lines.push(A("Botanical: ", "वानस्पतिक नाम: ") + h.s +
      (h.fam ? " · " + A("Family: ", "कुल: ") + h.fam : ""));
    var parts = (typeof herbPartsText === "function")
      ? herbPartsText(h) : (h.parts || []).join(", ");
    if (parts) lines.push(A("Parts described: ", "वर्णित भाग: ") + parts);
    var frame = [];
    if (h.rasa) frame.push(A("Rasa ", "रस ") + h.rasa);
    if (h.guna) frame.push(A("Guna ", "गुण ") + h.guna);
    if (h.virya) frame.push(A("Virya ", "वीर्य ") + h.virya);
    if (h.vipaka) frame.push(A("Vipaka ", "विपाक ") + h.vipaka);
    var dosha = (typeof herbDoshaText === "function")
      ? herbDoshaText(h) : (h.dosha || "");
    if (dosha) frame.push(A("Dosha ", "दोष ") + dosha);
    if (frame.length) lines.push(frame.join(" · "));
    if (h.toxic) lines.push(A(
      "⚠ POISONOUS — classical texts describe this substance as toxic. Study information only; never use it on your own.",
      "⚠ विषाक्त — शास्त्र इस द्रव्य को विषाक्त बताते हैं। केवल अध्ययन-जानकारी; स्वयं कभी प्रयोग न करें।"));
    var use = loc(h.u);
    if (use) lines.push(A("Traditional description: ", "पारम्परिक वर्णन: ") + use);
    var safe = loc(h.safe);
    if (safe) lines.push(A("Safety: ", "सुरक्षा: ") + safe);
    if (h.refs && h.refs.length)
      lines.push(A("Classical references: ", "शास्त्रीय संदर्भ: ") + h.refs.join(" · "));
    lines.push(A(
      "— The Divine Gurukul · Aushadhi Encyclopedia. Educational information only, not medical advice; discuss any use with a qualified practitioner.",
      "— The Divine Gurukul · औषधि विश्वकोश। केवल शैक्षणिक जानकारी, चिकित्सा सलाह नहीं; किसी भी प्रयोग पर योग्य चिकित्सक से चर्चा करें।"));
    var slug = (typeof herbSlug === "function") ? herbSlug(h)
      : String(h.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
    if (slug) {
      var base = (typeof SITE !== "undefined" && SITE) ? SITE : "https://thedivinegurukul.in";
      lines.push(base + "/ayurveda/" + slug);
    }
    return lines.join("\n");
  }
  if (typeof copyHerb === "function" && !copyHerb.__dgSummary) {
    copyHerb = function (i, btn) {
      var text = summary(i);
      if (!text) return;
      if (typeof copyText === "function") copyText(text, btn);
    };
    copyHerb.__dgSummary = true;
  }
  window.dgHerbCopyDebug = { summary: summary };
})();

/* ---------- books: "Recently read" shelf on the app home ----------
   Kindle / Play Books keep several recently opened books in reach,
   most recent first, each resuming where you left it. The website
   Books shelf already does this (Continue Reading, up to 6), but the
   app home showed only ONE Continue Reading card — a second book in
   progress meant hunting the full shelf. This guarded module adds a
   calm "Recently read" row under that card, from the same on-device
   dgReadingV1 order (read-only here; saved data is never rewritten),
   skipping the most recent book (already the Continue card) and
   showing up to five more, each with its saved chapter and honest
   percentage read, resuming at the saved place. */
(function () {
  "use strict";
  if (window.__dgRecentlyRead) return;
  window.__dgRecentlyRead = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgRecentRead{margin:4px 0 14px}" +
    ".dgRecentRead h2{font-family:Cinzel,serif;font-size:.95rem;letter-spacing:.05em;margin:0 0 4px}" +
    ".dgRecentRead .dgRecentNote{color:var(--muted,#6b6250);font-size:.82rem;margin:0 0 10px}" +
    ".dgRecentList{display:flex;flex-direction:column;gap:8px}" +
    ".dgRecentItem{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;" +
    "min-height:56px;padding:10px 14px;text-align:left;cursor:pointer;font:inherit;" +
    "background:var(--card,#fffdf6);color:inherit;border:1px solid #c5a15a66;border-radius:14px}" +
    ".dgRecentItem:active{background:#c5a15a26}" +
    ".dgRecentItem .dgRecentGlyph{flex:none;width:38px;height:38px;border-radius:50%;" +
    "display:flex;align-items:center;justify-content:center;background:#173D2C;color:#C5A15A;font-size:1rem}" +
    ".dgRecentItem .dgRecentMain{flex:1;min-width:0}" +
    ".dgRecentItem .dgRecentTitle{display:block;font-family:Georgia,serif;font-weight:700;" +
    "white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".dgRecentItem .dgRecentMeta{display:block;color:var(--muted,#6b6250);font-size:.82rem;margin-top:2px}" +
    ".dgRecentItem .dgRecentGo{flex:none;color:#C5A15A;font-weight:700}";
  document.head.appendChild(css);

  function entries() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem("dgReadingV1") || "null"); } catch (e) {}
    if (!d || !Array.isArray(d.order) || typeof BOOKS === "undefined") return [];
    var books = (d.books && typeof d.books === "object") ? d.books : {};
    var seen = {}, out = [];
    d.order.slice().reverse().forEach(function (id) {
      if (typeof id !== "string" || seen[id]) return;
      seen[id] = true;
      var b = BOOKS.filter(function (x) { return x.id === id; })[0];
      if (!b) return;
      var rec = books[id] || {};
      out.push({ b: b, page: (typeof rec.page === "number" && rec.page >= 0) ? rec.page : -1,
                 read: Array.isArray(rec.read) ? rec.read.length : 0 });
    });
    return out;
  }
  function metaOf(e) {
    var total = 0;
    try { if (typeof bookChapters === "function") total = bookChapters(e.b).length; } catch (err) {}
    var parts = [];
    parts.push(e.page >= 0
      ? A("Chapter", "अध्याय") + " " + (e.page + 1) + (total ? " / " + total : "")
      : A("Cover", "आवरण"));
    if (total > 0 && e.read > 0) {
      var pct = Math.min(100, Math.round(e.read / total * 100));
      parts.push((pct < 1 ? "<1" : pct) + "% " + A("read", "पढ़ा"));
    }
    return parts.join(" · ");
  }
  var lastSig = "";
  function render() {
    if (!window.dgAppMode) return;
    var home = document.getElementById("dgAppHome");
    var inner = home && home.querySelector(".dgAppHomeIn");
    if (!inner) return;
    var list = entries().slice(1, 6); /* most recent = Continue card above */
    var sig = (hi() ? "hi" : "en") + "|" + list.map(function (e) {
      return e.b.id + ":" + e.page + ":" + e.read;
    }).join(",");
    var old = inner.querySelector(".dgRecentRead");
    if (!list.length) { if (old) old.remove(); lastSig = sig; return; }
    if (old && sig === lastSig) return;
    lastSig = sig;
    var wrap = document.createElement("div");
    wrap.className = "dgRecentRead";
    wrap.innerHTML = "<h2>" + escA(A("Recently read", "हाल में पढ़ी पुस्तकें")) + "</h2>"
      + '<p class="dgRecentNote">' + escA(A(
          "Pick up another grantha where you left it — saved on this device.",
          "दूसरा ग्रन्थ वहीं से जारी करें जहाँ छोड़ा था — इस डिवाइस पर सहेजा गया।")) + "</p>"
      + '<div class="dgRecentList">'
      + list.map(function (e) {
          var title = (typeof L === "function") ? L(e.b.t) : ((e.b.t && e.b.t.en) || e.b.id);
          return '<button type="button" class="dgRecentItem" data-dg-recent="' + escA(e.b.id)
            + '" data-dg-recent-page="' + e.page + '">'
            + '<span class="dgRecentGlyph" aria-hidden="true">' + escA(e.b.glyph || "ॐ") + "</span>"
            + '<span class="dgRecentMain"><span class="dgRecentTitle">' + escA(title) + "</span>"
            + '<span class="dgRecentMeta">' + escA(metaOf(e)) + "</span></span>"
            + '<span class="dgRecentGo" aria-hidden="true">›</span></button>';
        }).join("")
      + "</div>";
    wrap.querySelectorAll("[data-dg-recent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var page = parseInt(btn.getAttribute("data-dg-recent-page"), 10);
        if (typeof openBook === "function") {
          if (page >= 0) openBook(btn.getAttribute("data-dg-recent"), page);
          else openBook(btn.getAttribute("data-dg-recent"));
        }
      });
    });
    if (old) old.replaceWith(wrap);
    else {
      var cont = inner.querySelector(".dgContinue");
      if (cont && cont.parentNode === inner) inner.insertBefore(wrap, cont.nextSibling);
      else inner.appendChild(wrap);
    }
  }
  var home = document.getElementById("dgAppHome");
  if (home && window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(render, 150);
    }).observe(home, { childList: true, subtree: true });
  }
  setInterval(render, 2500);
  setTimeout(render, 900);
  window.dgRecentlyReadDebug = { entries: entries, render: render };
})();

/* ---------- Aushadhi: downloadable study sheet (.txt) ----------
   Herbal monograph libraries (Herbarium's printable materia medica,
   beginner monograph worksheets) let readers take one plant profile
   offline as a study sheet. Gurukul herb entries could only be
   copied; there was no file to keep with study notes. This guarded
   module adds a "Download study sheet" button beside Copy in the
   herb detail, saving the same safety-carrying summary (names,
   botanical identity, classical frame, toxic warning first,
   traditional description, safety note, references, disclaimer,
   link back) as a plain .txt file. No dosage/preparation/cure
   claims; saved data untouched. */
(function () {
  "use strict";
  if (window.__dgHerbSheet) return;
  window.__dgHerbSheet = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function sheetText(i) {
    var body = (window.dgHerbCopyDebug && dgHerbCopyDebug.summary)
      ? dgHerbCopyDebug.summary(i) : "";
    if (!body) return "";
    var head = A("The Divine Gurukul — Aushadhi Study Sheet",
                 "The Divine Gurukul — औषधि अध्ययन-पत्र");
    return head + "\n" + "=".repeat(head.length) + "\n\n" + body + "\n";
  }
  function fileName(i) {
    var h = (typeof HERBS !== "undefined") ? HERBS[i] : null;
    var slug = h ? String(h.n || "aushadhi").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : "aushadhi";
    return (slug || "aushadhi") + "-study-sheet.txt";
  }
  function download(i) {
    var text = sheetText(i);
    if (!text) return false;
    var blob = new Blob(["\ufeff" + text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = fileName(i);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return true;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || row.querySelector(".dgHerbSheetBtn")) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab dgHerbSheetBtn";
      b.textContent = A("⬇ Download study sheet (.txt)",
                        "⬇ अध्ययन-पत्र डाउनलोड करें (.txt)");
      (function (i) {
        b.addEventListener("click", function () { download(i); });
      })(idx);
      row.appendChild(b);
    }
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbSheetDebug = { sheetText: sheetText, fileName: fileName,
                              download: download, inject: inject };
})();

/* ---------- books: "Read later" list ---------- 
   Google Play Books keeps a private wishlist — a "want to read"
   list separate from books already opened: add from a book's
   listing, find it in one place later, remove it manually. The
   Gurukul had Continue Reading / Recently read / heart favourites
   for books already touched, but no way to mark a not-yet-started
   grantha to come back to. This guarded module adds a ☆ Read
   later toggle on every library card and a calm "Read later"
   shelf at the top of the Books view (only when non-empty),
   persisted on-device only under dgReadLaterV1 (most recently
   added first). dgReadingV1 and all other saved data untouched. */
(function () {
  "use strict";
  if (window.__dgReadLater) return;
  window.__dgReadLater = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  var KEY = "dgReadLaterV1", CAP = 60;
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!Array.isArray(d)) return [];
    var seen = {}, out = [];
    d.forEach(function (id) {
      if (typeof id !== "string" || !id || seen[id]) return;
      seen[id] = true; out.push(id);
    });
    return out.slice(0, CAP);
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, CAP))); }
    catch (e) {}
  }
  function isSaved(id) { return load().indexOf(id) >= 0; }
  function toggle(id) {
    var list = load(), i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else list.unshift(id);
    save(list);
    refresh();
    return i < 0;
  }
  function remove(id) {
    save(load().filter(function (x) { return x !== id; }));
    refresh();
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLaterBtn{flex:1 1 auto;white-space:nowrap;font-size:.82rem}" +
    ".dgLaterShelf{margin:0 0 18px}" +
    ".dgLaterShelf h3{font-family:Cinzel,serif;font-size:.95rem;letter-spacing:.05em;margin:0 0 4px}" +
    ".dgLaterNote{color:var(--muted,#6b6250);font-size:.82rem;margin:0 0 10px}" +
    ".dgLaterList{display:flex;flex-direction:column;gap:8px}" +
    ".dgLaterRow{display:flex;align-items:stretch;gap:8px}" +
    ".dgLaterItem{display:flex;align-items:center;gap:12px;flex:1;min-width:0;box-sizing:border-box;" +
    "min-height:52px;padding:8px 14px;text-align:left;cursor:pointer;font:inherit;" +
    "background:var(--card,#fffdf6);color:inherit;border:1px solid #c5a15a66;border-radius:14px}" +
    ".dgLaterItem:active{background:#c5a15a26}" +
    ".dgLaterGlyph{flex:none;width:36px;height:36px;border-radius:50%;" +
    "display:flex;align-items:center;justify-content:center;background:#173D2C;color:#C5A15A;font-size:1rem}" +
    ".dgLaterTitle{flex:1;min-width:0;font-family:Georgia,serif;font-weight:700;" +
    "white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".dgLaterGo{flex:none;color:#C5A15A;font-weight:700}" +
    ".dgLaterRemove{flex:none;width:44px;min-height:52px;cursor:pointer;font:inherit;font-size:1.05rem;" +
    "background:transparent;color:var(--muted,#6b6250);border:1px solid #c5a15a66;border-radius:14px}";
  document.head.appendChild(css);

  function label(saved) {
    return saved ? A("★ Saved for later", "★ बाद के लिए सहेजा")
                 : A("☆ Read later", "☆ बाद में पढ़ें");
  }
  function injectToggles() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return;
    var list = load();
    shelf.querySelectorAll(".dg2Card .dg2Actions").forEach(function (row) {
      var dl = row.querySelector('button[onclick^="openBookDownload("]');
      if (!dl) return;
      var m = /openBookDownload\('([^']+)'\)/.exec(dl.getAttribute("onclick") || "");
      if (!m) return;
      var id = m[1], saved = list.indexOf(id) >= 0;
      var btn = row.querySelector(".dgLaterBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dg2Act dgLaterBtn";
        btn.setAttribute("data-dg-later", id);
        btn.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          toggle(id);
        });
        row.appendChild(btn);
      }
      var txt = label(saved);
      if (btn.textContent !== txt) btn.textContent = txt;
      if (btn.classList.contains("on") !== saved) btn.classList.toggle("on", saved);
      var pressed = String(saved);
      if (btn.getAttribute("aria-pressed") !== pressed) {
        btn.setAttribute("aria-pressed", pressed);
      }
    });
  }
  var lastSig = null;
  function renderShelf() {
    var shelf = document.getElementById("shelf");
    if (!shelf || !shelf.parentNode) return;
    var books = (typeof BOOKS !== "undefined")
      ? load().map(function (id) {
          return BOOKS.filter(function (b) { return b.id === id; })[0];
        }).filter(Boolean)
      : [];
    var sig = (hi() ? "hi" : "en") + "|" +
      books.map(function (b) { return b.id; }).join(",");
    var old = shelf.parentNode.querySelector(".dgLaterShelf");
    if (!books.length) {
      if (old) old.remove();
      lastSig = sig;
      return;
    }
    if (old && sig === lastSig) return;
    lastSig = sig;
    var wrap = document.createElement("div");
    wrap.className = "dgLaterShelf";
    wrap.innerHTML = "<h3>" + escA(A("Read later", "बाद में पढ़ें")) + "</h3>"
      + '<p class="dgLaterNote">' + escA(A(
          "Saved on this device.", "इस डिवाइस पर सहेजा गया।")) + "</p>"
      + '<div class="dgLaterList">'
      + books.map(function (b) {
          var title = (typeof L === "function") ? L(b.t)
            : ((b.t && b.t.en) || b.id);
          return '<div class="dgLaterRow">'
            + '<button type="button" class="dgLaterItem" data-dg-later-open="'
            + escA(b.id) + '">'
            + '<span class="dgLaterGlyph" aria-hidden="true">'
            + escA(b.glyph || "ॐ") + "</span>"
            + '<span class="dgLaterTitle">' + escA(title) + "</span>"
            + '<span class="dgLaterGo" aria-hidden="true">›</span></button>'
            + '<button type="button" class="dgLaterRemove" data-dg-later-remove="'
            + escA(b.id) + '" aria-label="'
            + escA(A("Remove from Read later: ", "बाद में पढ़ें से हटाएँ: ") + title)
            + '">×</button></div>';
        }).join("")
      + "</div>";
    wrap.querySelectorAll("[data-dg-later-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof openBook === "function") {
          openBook(btn.getAttribute("data-dg-later-open"));
        }
      });
    });
    wrap.querySelectorAll("[data-dg-later-remove]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        remove(btn.getAttribute("data-dg-later-remove"));
      });
    });
    if (old) old.replaceWith(wrap);
    else shelf.parentNode.insertBefore(wrap, shelf);
  }
  function refresh() { injectToggles(); renderShelf(); }
  var shelfEl = document.getElementById("shelf");
  if (shelfEl && window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(refresh, 120);
    }).observe(shelfEl, { childList: true, subtree: true });
  }
  setInterval(refresh, 900);
  setTimeout(refresh, 600);
  window.dgReadLaterDebug = { load: load, toggle: toggle, remove: remove,
                              isSaved: isSaved, refresh: refresh };
})();

/* ---------- Aushadhi: aushadhi of the day ---------- 
   Daily Wisdom pattern applied to the encyclopaedia (herb libraries
   and reading apps surface one entry a day so study becomes a gentle
   daily habit instead of one big search). One aushadhi is chosen
   deterministically from the local date — the same for every visitor
   all day, a different one tomorrow — from the stored HERBS fields
   only; no new facts are invented. Safety-first: a poisonous plant,
   or one carrying a special identification/safety note, is never the
   day's feature (they stay in the encyclopaedia with their
   warnings); the card carries the educational-only note and opens
   the full entry, safety note included. No dosage, no preparation,
   no cure claims, no counts clutter. */
(function () {
  "use strict";
  if (window.__dgHerbDay) return;
  window.__dgHerbDay = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function dayNumber(d) {
    d = d || new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }
  function pickIndex(d) {
    if (typeof HERBS === "undefined" || !HERBS.length) return -1;
    var pool = [];
    HERBS.forEach(function (h, i) {
      var noted = h && h.note && (h.note.en || h.note.hi);
      if (h && !h.toxic && !noted) pool.push(i);
    });
    if (!pool.length) return -1;
    /* Stride walk: consecutive days land far apart in the list, so
       the feature does not creep alphabetically. */
    return pool[(dayNumber(d) * 37) % pool.length];
  }
  function styleOnce() {
    if (document.getElementById("dgHerbDayStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbDayStyle";
    st.textContent =
      ".dgHerbDay{margin:18px 0 4px;padding:16px 18px;border:1px solid var(--line,#ddd);border-left:3px solid #C5A15A;border-radius:12px;background:var(--card,#fff)}" +
      ".dgHerbDay .kicker{margin:0 0 6px;font-size:.82rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#8a6d2f}" +
      ".dgHerbDay h4{margin:0;font-size:1.15rem;color:var(--green,#173D2C)}" +
      ".dgHerbDay .sub{margin:3px 0 0;color:var(--muted,#666);font-size:.92rem}" +
      ".dgHerbDay .desc{margin:10px 0 0;line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
      ".dgHerbDay .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}" +
      ".dgHerbDay .note{margin:0;color:var(--muted,#666);font-size:.85rem;line-height:1.5;flex:1 1 220px}";
    document.head.appendChild(st);
  }
  function render() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var i = pickIndex();
    if (i < 0 || !HERBS[i]) return;
    var h = HERBS[i];
    var stamp = dayNumber() + ":" + (hi() ? "hi" : "en") + ":" + i;
    var old = document.getElementById("dgHerbDay");
    if (old && old.getAttribute("data-stamp") === stamp) return;
    styleOnce();
    var box = old || document.createElement("section");
    box.id = "dgHerbDay"; box.className = "dgHerbDay";
    box.setAttribute("data-stamp", stamp);
    box.setAttribute("aria-label", A("Aushadhi of the day", "आज की औषधि"));
    var sub = hi() ? (h.hi || h.en || "") : (h.en || h.hi || "");
    var desc = h.u ? (hi() ? (h.u.hi || h.u.en || "") : (h.u.en || h.u.hi || "")) : "";
    box.innerHTML =
      '<p class="kicker">🌿 ' + escA(A("Aushadhi of the day", "आज की औषधि")) + "</p>" +
      "<h4>" + escA(h.n) + (h.sa ? ' · <span class="dev">' + escA(h.sa) + "</span>" : "") + "</h4>" +
      (sub || h.s
        ? '<p class="sub">' + escA(sub) +
          (sub && h.s ? " · " : "") +
          (h.s ? "<i>" + escA(h.s) + "</i>" : "") + "</p>"
        : "") +
      (desc ? '<p class="desc">' + escA(desc) + "</p>" : "") +
      '<div class="row">' +
      '<button type="button" class="cta dgHerbDayOpen" data-herb="' + i + '">' +
      escA(A("Open today's entry", "आज की प्रविष्टि खोलें")) + "</button>" +
      '<p class="note">' + escA(A(
        "A different aushadhi to study each day. Educational information only — not medical advice; read the safety note on the entry.",
        "हर दिन अध्ययन के लिए एक नई औषधि। केवल शैक्षणिक जानकारी — चिकित्सा सलाह नहीं; प्रविष्टि की सुरक्षा-टिप्पणी पढ़ें।")) +
      "</p></div>";
    box.querySelector(".dgHerbDayOpen").addEventListener("click", function () {
      if (typeof openHerb === "function" && HERBS[i]) openHerb(i);
    });
    if (!old) {
      var recent = document.getElementById("dgHerbRecent");
      if (recent && recent.parentNode === tools.parentNode)
        tools.parentNode.insertBefore(box, recent);
      else tools.parentNode.insertBefore(box, tools);
    }
  }
  setInterval(render, 900);
  setTimeout(render, 600);
  try { render(); } catch (e) {}
  window.dgHerbDayDebug = { pickIndex: pickIndex, dayNumber: dayNumber, render: render };
})();

/* ---------- books: "Finished" shelf ----------
   Google Play Books lets a reader mark a book as finished and
   keeps finished books on their own shelf, separate from books
   still to read. The Gurukul had Read later (not started) and
   Continue/Recently read (in progress) but no calm way to record
   a grantha completed. This guarded module adds a "Mark finished"
   toggle on every library card and a "Finished" shelf in the
   Books view (only when non-empty), persisted on-device only
   under dgFinishedV1 as {id, at} most-recent-first. Marking a
   book finished also removes it from Read later (it is done,
   not waiting); unmarking does not put it back. Reading progress
   (dgReadingV1) and all other saved data are untouched, and
   reopening a finished book never unmarks it. */
(function () {
  "use strict";
  if (window.__dgFinished) return;
  window.__dgFinished = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var KEY = "dgFinishedV1", CAP = 200;
  function load() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!Array.isArray(d)) return [];
    var seen = {}, out = [];
    d.forEach(function (e) {
      if (!e || typeof e.id !== "string" || !e.id || seen[e.id]) return;
      seen[e.id] = true;
      out.push({ id: e.id, at: (typeof e.at === "number" && e.at > 0) ? e.at : 0 });
    });
    return out.slice(0, CAP);
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, CAP))); }
    catch (e) {}
  }
  function isDone(id) {
    return load().some(function (e) { return e.id === id; });
  }
  function toggle(id) {
    var list = load();
    var i = -1;
    list.forEach(function (e, n) { if (e.id === id) i = n; });
    if (i >= 0) list.splice(i, 1);
    else {
      list.unshift({ id: id, at: Date.now() });
      if (window.dgReadLaterDebug && window.dgReadLaterDebug.remove)
        window.dgReadLaterDebug.remove(id);
    }
    save(list);
    refresh();
    return i < 0;
  }
  function remove(id) {
    save(load().filter(function (e) { return e.id !== id; }));
    refresh();
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgFinBtn{flex:1 1 auto;white-space:nowrap;font-size:.82rem}" +
    ".dgFinShelf{margin:0 0 18px}" +
    ".dgFinShelf h3{font-family:Cinzel,serif;font-size:.95rem;letter-spacing:.05em;margin:0 0 4px}" +
    ".dgFinNote{color:var(--muted,#6b6250);font-size:.82rem;margin:0 0 10px}" +
    ".dgFinList{display:flex;flex-direction:column;gap:8px}" +
    ".dgFinRow{display:flex;align-items:stretch;gap:8px}" +
    ".dgFinItem{display:flex;align-items:center;gap:12px;flex:1;min-width:0;box-sizing:border-box;" +
    "min-height:52px;padding:8px 14px;text-align:left;cursor:pointer;font:inherit;" +
    "background:var(--card,#fffdf6);color:inherit;border:1px solid #c5a15a66;border-radius:14px}" +
    ".dgFinItem:active{background:#c5a15a26}" +
    ".dgFinGlyph{flex:none;width:36px;height:36px;border-radius:50%;" +
    "display:flex;align-items:center;justify-content:center;background:#173D2C;color:#C5A15A;font-size:1rem}" +
    ".dgFinMain{flex:1;min-width:0;display:flex;flex-direction:column}" +
    ".dgFinTitle{font-family:Georgia,serif;font-weight:700;" +
    "white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".dgFinDate{color:var(--muted,#6b6250);font-size:.78rem}" +
    ".dgFinGo{flex:none;color:#C5A15A;font-weight:700}" +
    ".dgFinRemove{flex:none;width:44px;min-height:52px;cursor:pointer;font:inherit;font-size:1.05rem;" +
    "background:transparent;color:var(--muted,#6b6250);border:1px solid #c5a15a66;border-radius:14px}";
  document.head.appendChild(css);

  function label(done) {
    return done ? A("✓ Finished", "✓ पूर्ण")
                : A("✓ Mark finished", "✓ पूर्ण चिह्नित करें");
  }
  function injectToggles() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return;
    var done = {};
    load().forEach(function (e) { done[e.id] = true; });
    shelf.querySelectorAll(".dg2Card .dg2Actions").forEach(function (row) {
      var dl = row.querySelector('button[onclick^="openBookDownload("]');
      if (!dl) return;
      var m = /openBookDownload\('([^']+)'\)/.exec(dl.getAttribute("onclick") || "");
      if (!m) return;
      var id = m[1], is = !!done[id];
      var btn = row.querySelector(".dgFinBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dg2Act dgFinBtn";
        btn.setAttribute("data-dg-fin", id);
        btn.addEventListener("click", function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          toggle(id);
        });
        row.appendChild(btn);
      }
      var txt = label(is);
      if (btn.textContent !== txt) btn.textContent = txt;
      if (btn.classList.contains("on") !== is) btn.classList.toggle("on", is);
      var pressed = String(is);
      if (btn.getAttribute("aria-pressed") !== pressed)
        btn.setAttribute("aria-pressed", pressed);
    });
  }
  function fmtDate(at) {
    if (!at) return "";
    try {
      return new Date(at).toLocaleDateString(hi() ? "hi-IN" : "en-GB",
        { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return ""; }
  }
  var lastSig = null;
  function renderShelf() {
    var shelf = document.getElementById("shelf");
    if (!shelf || !shelf.parentNode) return;
    var entries = (typeof BOOKS !== "undefined")
      ? load().map(function (e) {
          var b = BOOKS.filter(function (x) { return x.id === e.id; })[0];
          return b ? { book: b, at: e.at } : null;
        }).filter(Boolean)
      : [];
    var sig = (hi() ? "hi" : "en") + "|" +
      entries.map(function (e) { return e.book.id + "@" + e.at; }).join(",");
    var old = shelf.parentNode.querySelector(".dgFinShelf");
    if (!entries.length) {
      if (old) old.remove();
      lastSig = sig;
      return;
    }
    if (old && sig === lastSig) return;
    lastSig = sig;
    var wrap = document.createElement("div");
    wrap.className = "dgFinShelf";
    wrap.innerHTML = "<h3>" + escA(A("Finished", "पूर्ण पुस्तकें")) + "</h3>"
      + '<p class="dgFinNote">' + escA(A(
          "Granthas you have completed, saved on this device. Tap to read again.",
          "आपकी पूर्ण की हुई पुस्तकें, इस डिवाइस पर सहेजी गईं। फिर पढ़ने के लिए स्पर्श करें।")) + "</p>"
      + '<div class="dgFinList">'
      + entries.map(function (e) {
          var b = e.book;
          var title = (typeof L === "function") ? L(b.t)
            : ((b.t && b.t.en) || b.id);
          var d = fmtDate(e.at);
          return '<div class="dgFinRow">'
            + '<button type="button" class="dgFinItem" data-dg-fin-open="'
            + escA(b.id) + '">'
            + '<span class="dgFinGlyph" aria-hidden="true">✓</span>'
            + '<span class="dgFinMain"><span class="dgFinTitle">'
            + escA(title) + "</span>"
            + (d ? '<span class="dgFinDate">' + escA(A("Finished ", "पूर्ण · ") + d) + "</span>" : "")
            + "</span>"
            + '<span class="dgFinGo" aria-hidden="true">›</span></button>'
            + '<button type="button" class="dgFinRemove" data-dg-fin-remove="'
            + escA(b.id) + '" aria-label="'
            + escA(A("Mark not finished: ", "अपूर्ण चिह्नित करें: ") + title)
            + '">×</button></div>';
        }).join("")
      + "</div>";
    wrap.querySelectorAll("[data-dg-fin-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof openBook === "function")
          openBook(btn.getAttribute("data-dg-fin-open"));
      });
    });
    wrap.querySelectorAll("[data-dg-fin-remove]").forEach(function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        remove(btn.getAttribute("data-dg-fin-remove"));
      });
    });
    if (old) old.replaceWith(wrap);
    else {
      var later = shelf.parentNode.querySelector(".dgLaterShelf");
      if (later && later.parentNode === shelf.parentNode)
        shelf.parentNode.insertBefore(wrap, later.nextSibling);
      else shelf.parentNode.insertBefore(wrap, shelf);
    }
  }
  function refresh() { injectToggles(); renderShelf(); }
  var shelfEl = document.getElementById("shelf");
  if (shelfEl && window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(refresh, 120);
    }).observe(shelfEl, { childList: true, subtree: true });
  }
  setInterval(refresh, 900);
  setTimeout(refresh, 600);
  window.dgFinishedDebug = { load: load, toggle: toggle, remove: remove,
                             isDone: isDone, refresh: refresh };
})();

/* ---------- Aushadhi: print one entry (clean monograph page) ----------
   Herbal monograph libraries (the Herbarium's printable materia
   medica) let readers print a single plant profile to keep offline
   with study notes. Gurukul had print CSS hiding tools, but no
   print button — and printing dumped the whole page. This guarded
   module adds a "Print entry" button beside Copy / study sheet in
   the herb detail; it builds a clean print-only page from the same
   safety-carrying summary (names, botanical identity, classical
   frame, toxic warning first, traditional description, safety
   note, references, educational-only disclaimer, link back) and
   prints only that. No dosage/preparation/cure claims; saved data
   untouched. */
(function () {
  "use strict";
  if (window.__dgHerbPrint) return;
  window.__dgHerbPrint = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function escA(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  var css = document.createElement("style");
  css.textContent =
    "#dgHerbPrintPage{display:none}" +
    "@media print{" +
    "body.dg-printing-herb>*{display:none!important}" +
    "body.dg-printing-herb>#dgHerbPrintPage{display:block!important;" +
    "font-family:Georgia,'Times New Roman',serif;color:#1d2419;" +
    "padding:24px 8px;max-width:720px;margin:0 auto}" +
    "#dgHerbPrintPage h1{font-size:1.3rem;color:#173D2C;margin:0 0 2px}" +
    "#dgHerbPrintPage .dgPrintRule{height:2px;background:#C5A15A;" +
    "margin:8px 0 16px}" +
    "#dgHerbPrintPage pre{white-space:pre-wrap;word-wrap:break-word;" +
    "font:inherit;font-size:.98rem;line-height:1.65;margin:0}" +
    "}";
  document.head.appendChild(css);
  function printText(i) {
    return (window.dgHerbCopyDebug && dgHerbCopyDebug.summary)
      ? dgHerbCopyDebug.summary(i) : "";
  }
  function printEntry(i) {
    var body = printText(i);
    if (!body) return false;
    var old = document.getElementById("dgHerbPrintPage");
    if (old) old.remove();
    var page = document.createElement("div");
    page.id = "dgHerbPrintPage";
    page.innerHTML = "<h1>" + escA(A(
        "The Divine Gurukul — Aushadhi",
        "The Divine Gurukul — औषधि")) + "</h1>"
      + '<div class="dgPrintRule"></div><pre>' + escA(body) + "</pre>";
    document.body.appendChild(page);
    document.body.classList.add("dg-printing-herb");
    function cleanup() {
      document.body.classList.remove("dg-printing-herb");
      var p = document.getElementById("dgHerbPrintPage");
      if (p) p.remove();
      window.removeEventListener("afterprint", cleanup);
    }
    window.addEventListener("afterprint", cleanup);
    setTimeout(cleanup, 60000); /* safety if afterprint never fires */
    window.print();
    return true;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || row.querySelector(".dgHerbPrintBtn")) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab dgHerbPrintBtn";
      b.textContent = A("🖨 Print entry", "🖨 प्रविष्टि छापें");
      (function (i) {
        b.addEventListener("click", function () { printEntry(i); });
      })(idx);
      row.appendChild(b);
    }
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbPrintDebug = { printText: printText,
                              printEntry: printEntry, inject: inject };
})();

/* ---------- books: honest "time left" in the reader ----------
   Kindle's Time to Read shows minutes left in chapter/book so a
   reader can plan a sitting. The Gurukul reader showed progress %
   but no sense of how long the remaining text takes. This guarded
   module counts the words of the chapter text already loaded on
   the device (verse + explanation in the current language) at a
   calm 150 words/minute and shows one quiet line at the top of the
   page: "About X min left · Y min in all" (EN/HI). It only speaks
   when the counted text is the text actually displayed: verse-
   reader books (UP_DATA / lazy verse files) and the special inline
   readers (Gita, Yoga Sutras, Hatha Pradipika, Brahma Sutras,
   Ashtadhyayi), whose full text is not in bookChapters(), get no
   estimate rather than a made-up one. Nothing is saved; reading
   place and all other saved data are untouched. */
(function () {
  "use strict";
  if (window.__dgReadTime) return;
  window.__dgReadTime = true;
  var SPECIAL = { "gita": 1, "yoga-sutras": 1, "hatha-pradipika": 1,
                  "brahma-sutras": 1, "ashtadhyayi": 1 };
  var WPM = 150, MIN_WORDS = 120;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function words(s) {
    if (!s) return 0;
    var parts = String(s).split(/\s+/), n = 0;
    for (var i = 0; i < parts.length; i++) {
      if (/[\p{L}\p{N}]/u.test(parts[i])) n++;
    }
    return n;
  }
  function estimate(book, pos) {
    if (!book || SPECIAL[book.id]) return null;
    if (typeof UP_DATA !== "undefined" && UP_DATA[book.id]) return null;
    if (typeof bookChapters !== "function") return null;
    var chs;
    try { chs = bookChapters(book); } catch (e) { return null; }
    if (!chs || !chs.length) return null;
    var total = 0, left = 0;
    for (var i = 0; i < chs.length; i++) {
      var c = chs[i] || [];
      var w = words(c[2]) + words(hi() ? c[4] : c[3]);
      total += w;
      if (pos < 0 || i >= pos) left += w;
    }
    if (total < MIN_WORDS) return null;
    return {
      totalMin: Math.max(1, Math.round(total / WPM)),
      leftMin: Math.max(1, Math.round(left / WPM)),
      totalWords: total, leftWords: left
    };
  }
  function lineText(est, pos) {
    if (pos < 0 || est.leftMin >= est.totalMin) {
      return hi()
        ? "इस ग्रन्थ को पढ़ने में लगभग " + est.totalMin + " मिनट"
        : "About " + est.totalMin + " min to read this grantha";
    }
    return hi()
      ? "लगभग " + est.leftMin + " मिनट शेष · कुल लगभग " + est.totalMin + " मिनट"
      : "About " + est.leftMin + " min left · " + est.totalMin + " min in all";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgReadTime{color:var(--muted,#6b6250);font-size:.85rem;letter-spacing:.02em;" +
    "margin:8px 0 12px;padding-left:10px;border-left:2px solid #C5A15A}" +
    ".coverPage .dgReadTime{border-left:0;padding-left:0;text-align:center}";
  document.head.appendChild(css);
  function refresh() {
    var reader = document.getElementById("bookReader");
    if (!reader || !reader.classList.contains("open")) return;
    if (typeof curBook === "undefined" || !curBook) return;
    var page = reader.querySelector("#bookPage .pageIn");
    if (!page) return;
    var pos = (typeof curPage === "number") ? curPage : -1;
    var est = estimate(curBook, pos);
    var old = page.querySelector(".dgReadTime");
    if (!est) { if (old) old.remove(); return; }
    var txt = lineText(est, pos);
    var sig = curBook.id + "|" + pos + "|" + (hi() ? "hi" : "en") + "|" + txt;
    if (old && old.getAttribute("data-dg-sig") === sig) return;
    var el = old || document.createElement("p");
    el.className = "dgReadTime";
    el.setAttribute("data-dg-sig", sig);
    el.textContent = "◷ " + txt;
    if (!old) {
      var tag = page.querySelector(":scope > .tag");
      if (tag && tag.nextSibling) page.insertBefore(el, tag.nextSibling);
      else page.insertBefore(el, page.firstChild);
    }
  }
  var readerEl = document.getElementById("bookReader");
  if (readerEl && window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(refresh, 120);
    }).observe(readerEl, { childList: true, subtree: true });
  }
  setInterval(refresh, 900);
  setTimeout(refresh, 600);
  window.dgReadTimeDebug = { estimate: estimate, refresh: refresh };
})();

/* ---------- Aushadhi: share one entry (phone share sheet) ----------
   Good herb references and reading apps offer one calm Share button
   that opens the phone's own share sheet (Web Share API — MDN:
   navigator.share from a user tap, with a clipboard fallback where
   the sheet does not exist, e.g. desktop Firefox / in-app WebViews).
   Gurukul verses already share this way, but an aushadhi entry could
   only be copied by hand. This guarded module adds "Share entry"
   beside Copy / Print in the herb detail: it shares the same
   safety-carrying summary used for copy/print (names, botanical
   identity, classical frame, toxic warning first, safety note,
   references, educational-only disclaimer) plus the /ayurveda/<slug>
   link, so the warning always travels with the entry. Where
   navigator.share is missing — or the reader cancels/fails — it
   falls back to copying that same text. No dosage, preparation or
   cure claims; saved data untouched. */
(function () {
  "use strict";
  if (window.__dgHerbShare) return;
  window.__dgHerbShare = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function toast(msg) {
    if (window.dgToast) { dgToast(msg); return; }
    var t = document.createElement("div");
    t.textContent = msg;
    t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;bottom:24px;" +
      "transform:translateX(-50%);z-index:9999;background:#173D2C;" +
      "color:#fff8e7;padding:10px 18px;border-radius:999px;" +
      "font-size:.9rem;box-shadow:0 6px 24px rgba(0,0,0,.25)";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }
  function payload(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return null;
    var h = HERBS[i];
    var text = (window.dgHerbCopyDebug && dgHerbCopyDebug.summary)
      ? dgHerbCopyDebug.summary(i) : "";
    if (!text) return null;
    var slug = (typeof herbSlug === "function") ? herbSlug(h)
      : String(h.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
    var base = (typeof SITE !== "undefined" && SITE)
      ? SITE : "https://thedivinegurukul.in";
    return {
      title: h.n + " · " + A("Aushadhi — The Divine Gurukul",
                              "औषधि — The Divine Gurukul"),
      text: text,
      url: slug ? base + "/ayurveda/" + slug : base + "/ayurveda"
    };
  }
  function copyFallback(text) {
    var done = A("Entry copied — paste it anywhere; the safety note travels with it.",
                 "प्रविष्टि कॉपी हो गई — कहीं भी चिपकाएँ; सुरक्षा-टिप्पणी साथ जाएगी।");
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(done); } catch (e) {}
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { toast(done); }, fallback);
    } else fallback();
  }
  function shareEntry(i) {
    var p = payload(i);
    if (!p) return false;
    if (navigator.share) {
      navigator.share(p).catch(function (err) {
        /* Reader closed the sheet: stay silent. Any other failure:
           copy instead, so the tap still does something useful. */
        if (!err || err.name !== "AbortError") copyFallback(p.text);
      });
    } else {
      copyFallback(p.text);
    }
    return true;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || row.querySelector(".dgHerbShareBtn")) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab dgHerbShareBtn";
      b.textContent = A("↗ Share entry", "↗ प्रविष्टि साझा करें");
      b.setAttribute("aria-label",
        A("Share this aushadhi entry", "यह औषधि प्रविष्टि साझा करें"));
      (function (i) {
        b.addEventListener("click", function () { shareEntry(i); });
      })(idx);
      row.appendChild(b);
    }
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbShareDebug = { payload: payload, shareEntry: shareEntry,
                              inject: inject };
})();

/* ---------- Aushadhi: private study note on each entry ----------
   Materia-medica study apps (e.g. Similia's My Notes) let a learner
   keep a private note linked to the entry being read, shown beside
   it on return and never shown to anyone else. Gurukul books already
   have saved-verse notes, but an aushadhi entry had nowhere for the
   reader's own study words. This guarded module adds "My study note"
   under the Copy/Share row in the herb detail: one note per entry,
   keyed by the entry's stable slug, auto-saved on this device only
   (dgHerbNotesV1). The note is private by design — it is not added
   to Copy summary, Share, Print or the study-sheet download, and no
   medical claim is made or suggested; the placeholder invites study
   observations only. EN/HI, clear button, saved-status line. */
(function () {
  "use strict";
  if (window.__dgHerbNote) return;
  window.__dgHerbNote = true;
  var KEY = "dgHerbNotesV1", MAX = 2000;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "{}");
      return (v && typeof v === "object" && !Array.isArray(v)) ? v : {};
    } catch (e) { return {}; }
  }
  function saveAll(map) {
    try { localStorage.setItem(KEY, JSON.stringify(map)); return true; }
    catch (e) { return false; }
  }
  function slugOf(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return "";
    var h = HERBS[i];
    return (typeof herbSlug === "function") ? herbSlug(h)
      : String(h.n || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
  }
  function style() {
    if (document.getElementById("dgHerbNoteStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbNoteStyle";
    st.textContent =
      ".dgHerbNote{margin:16px 0 4px;padding:14px 16px;border:1px solid var(--line,#ddd);" +
      "border-left:3px solid #C5A15A;border-radius:12px;background:var(--card,#fff)}" +
      ".dgHerbNote h4{margin:0 0 4px;font-size:.95rem;color:var(--green,#173D2C)}" +
      ".dgHerbNote p{margin:0 0 10px;color:var(--muted,#555);font-size:.85rem;line-height:1.5}" +
      ".dgHerbNote textarea{width:100%;box-sizing:border-box;min-height:84px;resize:vertical;" +
      "padding:10px 12px;border:1px solid var(--line,#ddd);border-radius:10px;" +
      "background:transparent;color:var(--ink,#222);font:inherit;line-height:1.55}" +
      ".dgHerbNote textarea:focus-visible{outline:3px solid #c5a15a55;outline-offset:2px;border-color:#C5A15A}" +
      ".dgHerbNoteRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}" +
      ".dgHerbNoteStatus{color:var(--muted,#666);font-size:.82rem}" +
      ".dgHerbNoteClear{margin-left:auto;background:none;border:none;color:var(--muted,#666);" +
      "text-decoration:underline;cursor:pointer;min-height:40px}";
    document.head.appendChild(st);
  }
  function build(i, slug) {
    style();
    var box = document.createElement("section");
    box.className = "dgHerbNote";
    box.setAttribute("data-dg-slug", slug);
    box.setAttribute("data-dg-lang", hi() ? "hi" : "en");
    var title = document.createElement("h4");
    title.textContent = A("✎ My study note", "✎ मेरी अध्ययन टिप्पणी");
    var note = document.createElement("p");
    note.textContent = A(
      "Private — saved on this device only, and never included when you copy, share, print or download this entry.",
      "निजी — केवल इस डिवाइस पर सहेजी जाती है, और इस प्रविष्टि को कॉपी, साझा, छापने या डाउनलोड करने पर कभी शामिल नहीं होती।");
    var ta = document.createElement("textarea");
    ta.maxLength = MAX;
    ta.value = load()[slug] || "";
    ta.placeholder = A(
      "Your own study words — what you noticed, a shastra reference to revisit, a question for your teacher…",
      "आपके अपने अध्ययन-शब्द — जो आपने देखा, फिर देखने योग्य शास्त्र-संदर्भ, गुरु से पूछने का प्रश्न…");
    ta.setAttribute("aria-label",
      A("My private study note for this aushadhi",
        "इस औषधि के लिए मेरी निजी अध्ययन टिप्पणी"));
    var row = document.createElement("div");
    row.className = "dgHerbNoteRow";
    var status = document.createElement("span");
    status.className = "dgHerbNoteStatus";
    status.setAttribute("role", "status");
    var clear = document.createElement("button");
    clear.type = "button";
    clear.className = "dgHerbNoteClear";
    clear.textContent = A("Clear note", "टिप्पणी हटाएँ");
    clear.style.display = ta.value ? "" : "none";
    var timer = null;
    function persist() {
      var map = load();
      var v = ta.value.slice(0, MAX);
      if (v.trim()) map[slug] = v; else delete map[slug];
      var ok = saveAll(map);
      clear.style.display = ta.value ? "" : "none";
      status.textContent = ok
        ? (v.trim()
            ? A("✓ Saved on this device", "✓ इस डिवाइस पर सहेजा गया")
            : "")
        : A("Could not save on this device.", "इस डिवाइस पर सहेजा नहीं जा सका।");
    }
    ta.addEventListener("input", function () {
      status.textContent = A("Saving…", "सहेजा जा रहा है…");
      clearTimeout(timer);
      timer = setTimeout(persist, 500);
    });
    ta.addEventListener("blur", function () {
      clearTimeout(timer); persist();
    });
    clear.addEventListener("click", function () {
      ta.value = ""; clearTimeout(timer); persist(); ta.focus();
    });
    row.appendChild(status);
    row.appendChild(clear);
    box.appendChild(title);
    box.appendChild(note);
    box.appendChild(ta);
    box.appendChild(row);
    return box;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || !row.parentNode) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var slug = slugOf(idx);
      if (!slug) continue;
      var old = row.parentNode.querySelector(".dgHerbNote");
      if (old && old.getAttribute("data-dg-slug") === slug &&
          old.getAttribute("data-dg-lang") === (hi() ? "hi" : "en")) continue;
      /* Do not rebuild while the reader is typing in the note. */
      if (old && old.contains(document.activeElement)) continue;
      var box = build(idx, slug);
      if (old) old.replaceWith(box);
      else row.parentNode.insertBefore(box, row.nextSibling);
    }
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbNoteDebug = { load: load, slugOf: slugOf, inject: inject };
})();

/* Aushadhi prev/next entry navigation (2026-12-17 hourly step).
   Research: reference/encyclopedia browsing (wiki-pagination pattern) —
   each entry ends with previous/next links naming the destination, so a
   reader can walk the collection without returning to the index between
   entries; edge entries keep a spacer instead of a dead link, and the
   accessible name carries the full context ("Previous aushadhi: X").
   Gurukul had search, filters, related, compare and a study note, but
   moving to the neighbouring entry meant closing back to the list.
   This guarded module adds a quiet Previous / Next aushadhi bar at the
   foot of the herb detail, in shelf order, EN/HI, opening the neighbour
   in place. No saved data is read or written; no medical claim. */
(function () {
  "use strict";
  if (window.__dgHerbPrevNext) return;
  window.__dgHerbPrevNext = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function nameOf(j) {
    if (typeof HERBS === "undefined" || !HERBS[j]) return "";
    return (hi() && HERBS[j].hi) ? HERBS[j].hi : (HERBS[j].n || "");
  }
  function style() {
    if (document.getElementById("dgHerbPrevNextStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbPrevNextStyle";
    st.textContent =
      ".dgHerbPrevNext{display:flex;gap:10px;margin:18px 0 6px}" +
      ".dgHerbPrevNext .dgPN{flex:1;min-height:52px;padding:10px 12px;" +
      "border:1px solid var(--line,#ddd);border-radius:12px;" +
      "background:var(--card,#fff);color:var(--ink,#222);cursor:pointer;" +
      "font:inherit;text-align:left}" +
      ".dgHerbPrevNext .dgPN.next{text-align:right}" +
      ".dgHerbPrevNext .dgPN:hover{border-color:#C5A15A}" +
      ".dgHerbPrevNext .dgPN:focus-visible{outline:3px solid #c5a15a55;" +
      "outline-offset:2px}" +
      ".dgHerbPrevNext .dgPN small{display:block;color:var(--muted,#666);" +
      "font-size:.78rem;margin-bottom:2px}" +
      ".dgHerbPrevNext .dgPN b{color:var(--green,#173D2C);font-size:.95rem}" +
      ".dgHerbPrevNext .dgPNSpacer{flex:1}";
    document.head.appendChild(st);
  }
  function go(j) {
    if (typeof openHerb !== "function") return;
    openHerb(j);
    var sheet = document.getElementById("herbSheet");
    if (sheet) sheet.scrollTop = 0;
    var reader = document.getElementById("herbReader");
    if (reader) reader.scrollTop = 0;
  }
  function build(i) {
    style();
    var nav = document.createElement("nav");
    nav.className = "dgHerbPrevNext";
    nav.setAttribute("data-dg-idx", String(i));
    nav.setAttribute("data-dg-lang", hi() ? "hi" : "en");
    nav.setAttribute("aria-label",
      A("Previous and next aushadhi", "पिछली और अगली औषधि"));
    function edge(j, isNext) {
      if (j < 0 || typeof HERBS === "undefined" || j >= HERBS.length ||
          !nameOf(j)) {
        var sp = document.createElement("span");
        sp.className = "dgPNSpacer";
        sp.setAttribute("aria-hidden", "true");
        return sp;
      }
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dgPN" + (isNext ? " next" : " prev");
      b.setAttribute("aria-label", isNext
        ? A("Next aushadhi: ", "अगली औषधि: ") + nameOf(j)
        : A("Previous aushadhi: ", "पिछली औषधि: ") + nameOf(j));
      var small = document.createElement("small");
      small.textContent = isNext
        ? A("Next aushadhi →", "अगली औषधि →")
        : A("← Previous aushadhi", "← पिछली औषधि");
      var bold = document.createElement("b");
      bold.textContent = nameOf(j);
      b.appendChild(small);
      b.appendChild(bold);
      b.addEventListener("click", function () { go(j); });
      return b;
    }
    nav.appendChild(edge(i - 1, false));
    nav.appendChild(edge(i + 1, true));
    return nav;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || !row.parentNode) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var host = row.parentNode;
      var old = host.querySelector(".dgHerbPrevNext");
      if (old && old.getAttribute("data-dg-idx") === String(idx) &&
          old.getAttribute("data-dg-lang") === (hi() ? "hi" : "en")) {
        if (old !== host.lastElementChild) host.appendChild(old);
        continue;
      }
      var nav = build(idx);
      if (old) old.replaceWith(nav);
      host.appendChild(nav);
    }
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbPrevNextDebug = { inject: inject, nameOf: nameOf, go: go };
})();

/* ---------- books: reader page margin choice (remembered) ----------
   Kindle and Google Play Books both let the reader choose page
   margins beside text size (narrow / default / wide), and remember
   the choice. The Gurukul reader had text size, line spacing and
   theme, but the page width was fixed for everyone. This guarded
   module adds one quiet "Margin" button to the existing Aa text
   popover: each tap cycles Default -> Wide -> Narrow. Wide gives a
   calmer, narrower column with more paper around the text; Narrow
   gives more words per line on a small phone. The choice persists
   on-device (dgReadMarginV1) and applies to the paged reader page
   and the plain reader page alike. No text, verse, saved reading
   place or other saved data is touched. */
(function () {
  "use strict";
  if (window.__dgReadMargin) return;
  window.__dgReadMargin = true;
  var KEY = "dgReadMarginV1";
  var ORDER = ["", "wide", "narrow"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try {
      var v = localStorage.getItem(KEY) || "";
      return ORDER.indexOf(v) >= 0 ? v : "";
    } catch (e) { return ""; }
  }
  function apply(v) {
    if (v) document.documentElement.setAttribute("data-read-margin", v);
    else document.documentElement.removeAttribute("data-read-margin");
  }
  function label(v) {
    if (v === "wide") return hi() ? "हाशिया: चौड़ा" : "Margin: Wide";
    if (v === "narrow") return hi() ? "हाशिया: संकरा" : "Margin: Narrow";
    return hi() ? "हाशिया: सामान्य" : "Margin: Default";
  }
  var css = document.createElement("style");
  css.textContent =
    "html[data-read-margin=\"wide\"] .bookPage .pageIn{max-width:600px}" +
    "html[data-read-margin=\"wide\"] #bookReader.dgClean .pageIn.dgPaged{padding:clamp(28px,7vw,56px)}" +
    "html[data-read-margin=\"narrow\"] .bookPage .pageIn{max-width:840px}" +
    "html[data-read-margin=\"narrow\"] #bookReader.dgClean .pageIn.dgPaged{padding:clamp(14px,3vw,24px)}" +
    ".dgLangPop .dgMarginBtn{white-space:nowrap}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgMarginBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgMarginBtn";
        btn.addEventListener("click", function () {
          var next = ORDER[(ORDER.indexOf(current()) + 1) % ORDER.length];
          try {
            if (next) localStorage.setItem(KEY, next);
            else localStorage.removeItem(KEY);
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
        });
        pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadMarginDebug = { current: current, apply: apply, inject: inject };
})();

/* ---------- Aushadhi: family breadcrumb (see the whole family) ----------
   Research: Kew Plants of the World Online puts a clickable taxonomic
   breadcrumb (family / genus) at the top of every plant page, so a
   reader can step from one plant to its whole family in one tap
   instead of starting a fresh search. The Gurukul entry already
   prints the family as plain text and Related shows a few neighbours,
   but there was no way to see the complete family shelf. This guarded
   module adds one quiet button under the entry head — "Family
   Lamiaceae · see all in this family" (EN/HI) — only when the family
   has more than one entry here. Tapping it closes the entry, puts
   the family name in the existing Aushadhi search (family is already
   a search field) and scrolls to the list, so filters, caution
   badges and safety notes all stay exactly as they are. No saved
   data is read or written; no medical claim is added. */
(function () {
  "use strict";
  if (window.__dgHerbFamily) return;
  window.__dgHerbFamily = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function familyCount(fam) {
    if (typeof HERBS === "undefined" || !fam) return 0;
    var n = 0;
    HERBS.forEach(function (h) { if (h && h.fam === fam) n++; });
    return n;
  }
  function style() {
    if (document.getElementById("dgHerbFamilyStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbFamilyStyle";
    st.textContent =
      ".dgHerbFamily{display:inline-flex;align-items:center;gap:6px;" +
      "min-height:44px;margin:10px 0 2px;padding:8px 14px;" +
      "border:1px solid var(--line,#ddd);border-radius:999px;" +
      "background:var(--card,#fff);color:var(--green,#173D2C);" +
      "cursor:pointer;font:inherit;font-size:.9rem}" +
      ".dgHerbFamily:hover{border-color:#C5A15A}" +
      ".dgHerbFamily:focus-visible{outline:3px solid #c5a15a55;" +
      "outline-offset:2px}" +
      ".dgHerbFamily b{color:#8a6d2f}";
    document.head.appendChild(st);
  }
  function seeFamily(fam) {
    var search = document.getElementById("herbSearch");
    var grid = document.getElementById("herbGrid");
    if (typeof closeHerb === "function") closeHerb();
    if (grid && !grid.offsetParent) {
      var nav = Array.prototype.slice.call(
        document.querySelectorAll("button,a")).filter(function (e) {
          return /Ayurveda & Aushadhi/.test(e.textContent || "") &&
            (e.textContent || "").trim().length < 30;
        })[0];
      if (nav) nav.click();
    }
    if (search) {
      search.value = fam;
      search.dispatchEvent(new Event("input", { bubbles: true }));
      search.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setTimeout(function () {
      var g = document.getElementById("herbGrid");
      if (g) g.scrollIntoView({ block: "start" });
    }, 350);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var fam = HERBS[curHerb].fam || "";
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    var old = sheet.querySelector(".dgHerbFamily");
    if (!fam || familyCount(fam) < 2) { if (old) old.remove(); return; }
    if (old && old.getAttribute("data-stamp") === stamp) return;
    if (old) old.remove();
    style();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dgHerbFamily";
    btn.setAttribute("data-stamp", stamp);
    btn.setAttribute("aria-label",
      A("See all aushadhis in the family ", "इस कुल की सभी औषधियाँ देखें: ") + fam);
    var label = document.createElement("span");
    label.textContent = A("Family", "कुल") + " ";
    var bold = document.createElement("b");
    bold.textContent = fam;
    var tail = document.createElement("span");
    tail.textContent = " · " +
      A("see all in this family →", "इस कुल की सभी देखें →");
    btn.appendChild(label);
    btn.appendChild(bold);
    btn.appendChild(tail);
    btn.addEventListener("click", function () { seeFamily(fam); });
    var head = sheet.querySelector(".herbDetailHead");
    if (head && head.parentNode) head.parentNode.insertBefore(btn, head.nextSibling);
    else sheet.insertBefore(btn, sheet.firstChild);
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbFamilyDebug = { inject: inject, familyCount: familyCount, seeFamily: seeFamily };
})();

/* ---------- books: reader font choice Serif / Sans (remembered) ----------
   Kindle, Google Play Books and Apple Books all offer a font choice
   beside text size in the reader controls, remembered across
   sessions; many readers find a clean sans easier for long prose,
   others prefer the book-like serif. The Gurukul reader had text
   size, line spacing, theme and margin, but one fixed typeface.
   This guarded module adds one quiet "Font" button to the existing
   Aa text popover, beside Margin: each tap toggles Serif <-> Sans.
   Serif is the current look and stays the default, so nothing
   changes until the reader taps. Sans uses the already-loaded
   Inter/system stack (no new webfont download, speed first) with a
   Devanagari sans fallback so Hindi stays readable. Only reader
   page text changes — UI chrome, headings and Sanskrit verse
   styling are untouched. Choice persists on-device (dgReadFontV1,
   removed at Serif). No text or saved reading place is touched. */
(function () {
  "use strict";
  if (window.__dgReadFont) return;
  window.__dgReadFont = true;
  var KEY = "dgReadFontV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try { return localStorage.getItem(KEY) === "sans" ? "sans" : ""; }
    catch (e) { return ""; }
  }
  function apply(v) {
    if (v) document.documentElement.setAttribute("data-read-font", v);
    else document.documentElement.removeAttribute("data-read-font");
  }
  function label(v) {
    if (v === "sans") return hi() ? "फ़ॉन्ट: सैन्स" : "Font: Sans";
    return hi() ? "फ़ॉन्ट: सेरिफ़" : "Font: Serif";
  }
  var SANS = "Inter,system-ui,-apple-system,\"Segoe UI\",Roboto," +
    "\"Noto Sans Devanagari\",sans-serif";
  var css = document.createElement("style");
  css.textContent =
    "html[data-read-font=\"sans\"] .bookPage .pageIn p," +
    "html[data-read-font=\"sans\"] .bookPage .pageIn li," +
    "html[data-read-font=\"sans\"] .bookPage .meaning p," +
    "html[data-read-font=\"sans\"] .bookPage .translit," +
    "html[data-read-font=\"sans\"] #bookReader.dgClean .pageIn.dgPaged p," +
    "html[data-read-font=\"sans\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{font-family:" + SANS + "}" +
    ".dgLangPop .dgFontBtn{white-space:nowrap}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgFontBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgFontBtn";
        btn.addEventListener("click", function () {
          var next = current() === "sans" ? "" : "sans";
          try {
            if (next) localStorage.setItem(KEY, next);
            else localStorage.removeItem(KEY);
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
        });
        var margin = pop.querySelector(".dgMarginBtn");
        if (margin && margin.nextSibling) pop.insertBefore(btn, margin.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadFontDebug = { current: current, apply: apply, inject: inject };
})();

/* ---------- Aushadhi: shastra references are searchable + tappable ----------
   Research: plant databases (Kew Plants of the World Online) treat the
   source / reference as a first-class way to browse — from one plant
   you can step to everything recorded in the same source. The Gurukul
   entry printed its classical references (Charaka Samhita, Sushruta
   Samhita, Bhavaprakasha Nighantu ...) as plain text, and the search
   text did not include them at all, so searching "Charaka Samhita"
   found nothing. This guarded module (1) adds each entry's references
   to its search text, and (2) turns the reference line in the entry
   into quiet tappable chips: one tap closes the entry, puts that
   shastra name in the existing Aushadhi search and scrolls to the
   list, showing every aushadhi described in that text. Filters,
   caution badges and safety notes stay exactly as they are; no saved
   data is read or written; no medical claim is added. */
(function () {
  "use strict";
  if (window.__dgHerbRefs) return;
  window.__dgHerbRefs = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  if (typeof herbHay === "function" && !herbHay.__dgRefs) {
    var _herbHay = herbHay;
    herbHay = function (h) {
      var base = _herbHay.apply(this, arguments);
      try {
        if (h && h.refs && h.refs.length) {
          return base + " " + h.refs.join(" ").toLowerCase();
        }
      } catch (e) {}
      return base;
    };
    herbHay.__dgRefs = true;
  }
  function style() {
    if (document.getElementById("dgHerbRefsStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbRefsStyle";
    st.textContent =
      ".dgHerbRefBtn{display:inline-flex;align-items:center;min-height:40px;" +
      "margin:3px 6px 3px 0;padding:6px 13px;border:1px solid var(--line,#ddd);" +
      "border-radius:999px;background:var(--card,#fff);" +
      "color:var(--green,#173D2C);cursor:pointer;font:inherit;font-size:.9rem}" +
      ".dgHerbRefBtn:hover{border-color:#C5A15A}" +
      ".dgHerbRefBtn:focus-visible{outline:3px solid #c5a15a55;outline-offset:2px}" +
      "@media print{.dgHerbRefBtn{border:none;padding:0;margin:0;min-height:0}" +
      ".dgHerbRefBtn::after{content:\" · \"}}" ;
    document.head.appendChild(st);
  }
  function seeRef(ref) {
    var search = document.getElementById("herbSearch");
    var grid = document.getElementById("herbGrid");
    if (typeof closeHerb === "function") closeHerb();
    if (grid && !grid.offsetParent) {
      var nav = Array.prototype.slice.call(
        document.querySelectorAll("button,a")).filter(function (e) {
          return /Ayurveda & Aushadhi/.test(e.textContent || "") &&
            (e.textContent || "").trim().length < 30;
        })[0];
      if (nav) nav.click();
    }
    if (search) {
      search.value = ref;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      search.dispatchEvent(new Event("input", { bubbles: true }));
      search.dispatchEvent(new Event("change", { bubbles: true }));
      if (typeof renderHerbs === "function") renderHerbs();
    }
    setTimeout(function () {
      var g = document.getElementById("herbGrid");
      if (g) g.scrollIntoView({ block: "start" });
    }, 350);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var refs = HERBS[curHerb].refs || [];
    if (!refs.length) return;
    var p = sheet.querySelector(".herbRefs");
    if (!p) return;
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    if (p.getAttribute("data-dg-refs") === stamp) return;
    style();
    p.setAttribute("data-dg-refs", stamp);
    p.textContent = "";
    refs.forEach(function (ref) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgHerbRefBtn";
      btn.textContent = ref;
      var label = hi()
        ? ref + " में वर्णित सभी औषधियाँ देखें"
        : "See all aushadhi described in " + ref;
      btn.setAttribute("aria-label", label);
      btn.title = label;
      btn.addEventListener("click", function () { seeRef(ref); });
      p.appendChild(btn);
    });
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbRefsDebug = { inject: inject, seeRef: seeRef };
})();

/* ---------- books: reader text alignment Left / Justified (remembered) ----------
   Kindle (Aa -> Layout -> Text Alignment) and Google Play Books
   (Aa -> Layout -> Justified / Left Aligned) both let the reader
   choose alignment beside text size, font and margins, and
   remember it. Justified gives the tidy book-like right edge;
   left-aligned keeps word spacing even, which many readers find
   easier at large text sizes on a narrow phone. The Gurukul
   reader had text size, line spacing, theme, margin and font,
   but alignment was fixed. This guarded module adds one quiet
   "Align" button to the existing Aa text popover, beside Font:
   each tap toggles Left <-> Justified. Left is the current look
   and stays the default, so nothing changes until the reader
   taps. Only reader prose paragraphs change — Sanskrit verse
   cards, headings and UI chrome are untouched. Choice persists
   on-device (dgReadAlignV1, removed at Left). No text or saved
   reading place is touched. */
(function () {
  "use strict";
  if (window.__dgReadAlign) return;
  window.__dgReadAlign = true;
  var KEY = "dgReadAlignV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try { return localStorage.getItem(KEY) === "justify" ? "justify" : ""; }
    catch (e) { return ""; }
  }
  function apply(v) {
    if (v) document.documentElement.setAttribute("data-read-align", v);
    else document.documentElement.removeAttribute("data-read-align");
  }
  function label(v) {
    if (v === "justify") return hi() ? "पंक्ति: दोनों ओर" : "Align: Justified";
    return hi() ? "पंक्ति: बाईं ओर" : "Align: Left";
  }
  var css = document.createElement("style");
  css.textContent =
    "html[data-read-align=\"justify\"] .bookPage .pageIn>p:not(.crumb):not(.dev)," +
    "html[data-read-align=\"justify\"] .bookPage .pageIn li," +
    "html[data-read-align=\"justify\"] .bookPage .meaning p," +
    "html[data-read-align=\"justify\"] #bookReader.dgClean .pageIn.dgPaged>p:not(.crumb):not(.dev)," +
    "html[data-read-align=\"justify\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{text-align:justify}" +
    ".dgLangPop .dgAlignBtn{white-space:nowrap}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgAlignBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgAlignBtn";
        btn.addEventListener("click", function () {
          var next = current() === "justify" ? "" : "justify";
          try {
            if (next) localStorage.setItem(KEY, next);
            else localStorage.removeItem(KEY);
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
        });
        var font = pop.querySelector(".dgFontBtn");
        if (font && font.nextSibling) pop.insertBefore(btn, font.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadAlignDebug = { current: current, apply: apply, inject: inject };
})();

/* ---------- Aushadhi: sort choice (name / Hindi / botanical / family) ----------
   Research: Kew Plants of the World Online and GBIF treat the order of
   a plant list as the reader's choice — alphabetical by name is the
   default shelf order, with taxonomic (family) and scientific-name
   orderings one control away. Gurukul's encyclopedia was fixed A-Z by
   Sanskrit-derived name, so a reader who thinks in Hindi names, or
   wants one family together, had no way to re-shelve the grid.
   This adds one quiet Sort select beside the existing filters:
   Name A-Z (default, nothing changes until chosen), Name Z-A, Hindi
   name, Botanical name, Family. It wraps herbSorted(), so search,
   every filter, the Show-more limit and Previous/Next entry
   navigation all follow the chosen order. Choice persists on-device
   (dgHerbSortV1, removed at the default). Sort is not a filter, so
   Clear filters keeps it. No entry text, caution badge, safety note
   or saved data is touched, and no medical claim is made. */
(function () {
  "use strict";
  if (window.__dgHerbSort) return;
  window.__dgHerbSort = true;
  var KEY = "dgHerbSortV1";
  var MODES = ["az", "za", "hindi", "botanical", "family"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try {
      var v = localStorage.getItem(KEY);
      return MODES.indexOf(v) > 0 ? v : "az";
    } catch (e) { return "az"; }
  }
  function optionLabel(mode) {
    if (mode === "za") return hi() ? "नाम Z–A" : "Name Z–A";
    if (mode === "hindi") return hi() ? "हिन्दी नाम" : "Hindi name";
    if (mode === "botanical") return hi() ? "वनस्पति नाम" : "Botanical name";
    if (mode === "family") return hi() ? "कुल (परिवार)" : "Family";
    return hi() ? "नाम A–Z" : "Name A–Z";
  }
  function sortLabel() { return hi() ? "क्रम" : "Sort"; }
  if (typeof herbSorted === "function" && !herbSorted.__dgSort) {
    var _herbSorted = herbSorted;
    herbSorted = function () {
      var list = _herbSorted.apply(this, arguments);
      var mode = current();
      if (mode === "az") return list;
      var key = mode === "hindi" ? "hi" : mode === "botanical" ? "s"
        : mode === "family" ? "fam" : "n";
      return list.slice().sort(function (a, b) {
        var c = String(a.h[key] || "").localeCompare(String(b.h[key] || ""),
          mode === "hindi" ? "hi" : "en");
        if (c) return mode === "za" ? -c : c;
        return String(a.h.n || "").localeCompare(String(b.h.n || ""));
      });
    };
    herbSorted.__dgSort = true;
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools) return;
    var wrap = document.getElementById("dgHerbSortWrap");
    var langMark = hi() ? "hi" : "en";
    if (wrap && wrap.getAttribute("data-lang") === langMark) return;
    if (!wrap) {
      wrap = document.createElement("label");
      wrap.id = "dgHerbSortWrap";
      var clear = document.getElementById("herbClear");
      if (clear && clear.parentNode === tools) tools.insertBefore(wrap, clear);
      else tools.appendChild(wrap);
    }
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = sortLabel();
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbSort";
    sel.setAttribute("aria-label", hi()
      ? "औषधियों का क्रम चुनें" : "Choose the order of the aushadhi list");
    MODES.forEach(function (mode) {
      var opt = document.createElement("option");
      opt.value = mode;
      opt.textContent = optionLabel(mode);
      sel.appendChild(opt);
    });
    sel.value = current();
    sel.addEventListener("change", function () {
      try {
        if (sel.value === "az") localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, sel.value);
      } catch (e) {}
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
    });
    wrap.innerHTML = "";
    wrap.appendChild(span);
    wrap.appendChild(sel);
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbSortDebug = { current: current, inject: inject };
})();

/* ---------- books: keep the screen awake while reading (opt-in) ----------
   Kindle, Google Play Books and Apple Books keep the display on
   while a book is open, so a long page never goes dark mid-verse;
   other readers offer it as a "keep screen on" toggle. The Gurukul
   already holds a wake lock while a lecture plays (part-25), but
   silent reading had none — the phone could dim and lock on a long
   shloka page. This guarded module adds one quiet "Screen" button
   to the existing Aa text popover, beside Align: Auto (default,
   nothing changes until tapped) <-> Awake. Awake holds its own
   Screen Wake Lock only while a book reader is on screen and the
   page is visible, releasing it when the reader closes, so it
   never fights the lecture lock and never keeps the whole site
   awake. Choice persists on-device (dgReadWakeV1, removed at
   Auto). Where the browser has no wake lock, tapping says so
   honestly instead of pretending. No text or saved place touched. */
(function () {
  "use strict";
  if (window.__dgReadWake) return;
  window.__dgReadWake = true;
  var KEY = "dgReadWakeV1";
  var lock = null, wanted = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try { return localStorage.getItem(KEY) === "awake" ? "awake" : ""; }
    catch (e) { return ""; }
  }
  function label(v) {
    if (v === "awake") return hi() ? "स्क्रीन: जागती रहे" : "Screen: Awake";
    return hi() ? "स्क्रीन: सामान्य" : "Screen: Auto";
  }
  function readerOpen() {
    var r = document.getElementById("bookReader");
    if (!r) return false;
    if (!r.getClientRects().length) return false;
    return !!r.querySelector("#bookPage .pageIn");
  }
  function request() {
    if (!("wakeLock" in navigator) || lock) return;
    navigator.wakeLock.request("screen").then(function (l) {
      lock = l;
      l.addEventListener("release", function () { if (lock === l) lock = null; });
      if (!wanted) release();
    }).catch(function () {});
  }
  function release() {
    if (lock) { try { lock.release(); } catch (e) {} lock = null; }
  }
  function sync() {
    wanted = current() === "awake" && readerOpen() &&
      document.visibilityState === "visible";
    if (wanted) request(); else release();
  }
  document.addEventListener("visibilitychange", sync);
  var css = document.createElement("style");
  css.textContent = ".dgLangPop .dgWakeBtn{white-space:nowrap}";
  document.head.appendChild(css);
  function inject() {
    sync();
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgWakeBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgWakeBtn";
        btn.addEventListener("click", function () {
          var next = current() === "awake" ? "" : "awake";
          try {
            if (next) localStorage.setItem(KEY, next);
            else localStorage.removeItem(KEY);
          } catch (e) {}
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next ? "true" : "false");
          sync();
          if (next && !("wakeLock" in navigator) &&
              typeof window.dgToast === "function") {
            window.dgToast(hi()
              ? "इस ब्राउज़र में स्क्रीन जागती रखने की सुविधा नहीं है।"
              : "This browser cannot keep the screen awake.");
          }
        });
        var align = pop.querySelector(".dgAlignBtn");
        if (align && align.nextSibling) pop.insertBefore(btn, align.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", current() ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadWakeDebug = { current: current, sync: sync, inject: inject,
    held: function () { return !!lock; } };
})();

/* ---------- Aushadhi: listen to one entry (spoken study) ----------
   Herb encyclopedias and medical-pronunciation apps let a learner
   hear an entry instead of only reading it — useful for Sanskrit
   and botanical names, and for eyes-free study. Gurukul lectures
   and book pages already speak, but an aushadhi entry was silent.
   This guarded module adds "Listen" beside Copy / Share in the herb
   detail: it speaks a clean, short-sentence script in the current
   language — names first, the poison warning early for toxic
   entries, the classical frame, the traditional description, the
   entry's own safety note and the educational-only disclaimer.
   No symbols, links, dosage, preparation or cure claims are spoken.
   Voice follows the lecture rule: women's voice by default (men's
   only if already chosen in lecture prefs), pitch never shifted;
   if the device has no voice for the language, an honest message
   says so instead of speaking in the wrong language. Tap again to
   stop; leaving the page stops it too. Saved data untouched. */
(function () {
  "use strict";
  if (window.__dgHerbListen) return;
  window.__dgHerbListen = true;
  var speakingIdx = -1;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function loc(v) {
    if (typeof L === "function") return L(v);
    if (!v) return "";
    return hi() && v.hi ? v.hi : (v.en || "");
  }
  function clean(s) {
    return String(s == null ? "" : s)
      .replace(/[⚠·•|/\\*_#<>{}[\]()]/g, " ")
      .replace(/\s+/g, " ").replace(/\s+([.,;:!?।])/g, "$1").trim();
  }
  function script(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return [];
    var h = HERBS[i], out = [];
    out.push(clean(hi()
      ? (h.sa || h.n) + "। " + (h.hi && h.hi !== h.sa ? "हिन्दी नाम " + h.hi + "। " : "") +
        "अंग्रेज़ी में " + (h.en || h.n) + "।"
      : h.n + ". " + (h.en ? "In English, " + h.en + ". " : "") +
        "Sanskrit name, " + (h.sa || h.n) + "."));
    if (h.toxic) out.push(A(
      "Warning. Classical texts describe this substance as poisonous. This is study information only. Never use it on your own.",
      "चेतावनी। शास्त्र इस द्रव्य को विषाक्त बताते हैं। यह केवल अध्ययन की जानकारी है। स्वयं कभी प्रयोग न करें।"));
    if (h.s) out.push(clean(A("Botanical name, ", "वानस्पतिक नाम, ") + h.s +
      (h.fam ? A(". Family, ", "। कुल, ") + h.fam : "") + "."));
    var parts = (typeof herbPartsText === "function")
      ? herbPartsText(h) : (h.parts || []).join(", ");
    if (parts) out.push(clean(A("Parts described in the texts: ",
                                 "ग्रंथों में वर्णित भाग: ") + parts + "."));
    var frame = [];
    if (h.rasa) frame.push(A("Rasa ", "रस ") + h.rasa);
    if (h.guna) frame.push(A("Guna ", "गुण ") + h.guna);
    if (h.virya) frame.push(A("Virya ", "वीर्य ") + h.virya);
    if (h.vipaka) frame.push(A("Vipaka ", "विपाक ") + h.vipaka);
    var dosha = (typeof herbDoshaText === "function")
      ? herbDoshaText(h) : (h.dosha || "");
    if (dosha) frame.push(A("Dosha ", "दोष ") + dosha);
    if (frame.length) out.push(clean(frame.join(". ") + "."));
    var use = clean(loc(h.u));
    if (use) out.push(A("Traditional description. ", "पारम्परिक वर्णन। ") + use);
    var safe = clean(loc(h.safe));
    if (safe) out.push(A("Safety. ", "सुरक्षा। ") + safe);
    out.push(A(
      "This is educational information only, not medical advice. Discuss any use with a qualified practitioner.",
      "यह केवल शैक्षणिक जानकारी है, चिकित्सा सलाह नहीं। किसी भी प्रयोग पर योग्य चिकित्सक से चर्चा करें।"));
    /* Split long passages into short sentences for a clear voice. */
    var chunks = [];
    out.forEach(function (p) {
      String(p).replace(/([.!?।])\s+/g, "$1\n").split("\n")
        .forEach(function (s) {
          s = s.trim(); if (s) chunks.push(s);
        });
    });
    return chunks;
  }
  function genderWanted() {
    try {
      var p = JSON.parse(localStorage.getItem("dgVoicePrefsV1") || "{}");
      var code = hi() ? "hi" : "en";
      var g = p && p.prefs && p.prefs[code] && p.prefs[code].gender;
      if (g === "male" || g === "female") return g;
    } catch (e) {}
    return "female";
  }
  function pickVoice() {
    var code = hi() ? "hi" : "en";
    if (typeof dgPickVoice === "function") {
      var got = dgPickVoice(code, genderWanted(), "");
      return got && got.voice ? got.voice : null;
    }
    if (!window.speechSynthesis) return null;
    var list = speechSynthesis.getVoices() || [];
    for (var k = 0; k < list.length; k++)
      if ((list[k].lang || "").toLowerCase().indexOf(code) === 0) return list[k];
    return null;
  }
  function toast(msg) {
    if (typeof window.dgToast === "function") { dgToast(msg); return; }
    var t = document.createElement("div");
    t.textContent = msg; t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;bottom:24px;" +
      "transform:translateX(-50%);z-index:9999;background:#173D2C;" +
      "color:#fff8e7;padding:10px 18px;border-radius:999px;" +
      "font-size:.9rem;box-shadow:0 6px 24px rgba(0,0,0,.25)";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3600);
  }
  function refreshButtons() {
    document.querySelectorAll(".dgHerbListenBtn").forEach(function (b) {
      var on = parseInt(b.getAttribute("data-herb"), 10) === speakingIdx;
      b.textContent = on ? A("■ Stop listening", "■ सुनना रोकें")
                         : A("▶ Listen to entry", "▶ प्रविष्टि सुनें");
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function stop() {
    if (speakingIdx < 0) return;
    speakingIdx = -1;
    if (window.speechSynthesis) speechSynthesis.cancel();
    refreshButtons();
  }
  function listen(i) {
    if (speakingIdx === i) { stop(); return true; }
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      toast(A("This browser cannot speak the entry aloud.",
              "यह ब्राउज़र प्रविष्टि बोलकर नहीं सुना सकता।"));
      return false;
    }
    if (speakingIdx < 0 && (speechSynthesis.speaking || speechSynthesis.pending)) {
      toast(A("A voice is already playing. Stop it first, then listen here.",
              "एक आवाज़ पहले से चल रही है। पहले उसे रोकें, फिर यहाँ सुनें।"));
      return false;
    }
    var voice = pickVoice();
    if (!voice) {
      toast(hi()
        ? "इस फ़ोन में हिन्दी आवाज़ नहीं मिली, इसलिए प्रविष्टि नहीं सुनाई जा सकती।"
        : "No English voice was found on this device, so the entry cannot be spoken.");
      return false;
    }
    var chunks = script(i);
    if (!chunks.length) return false;
    speechSynthesis.cancel();
    speakingIdx = i;
    refreshButtons();
    chunks.forEach(function (text, n) {
      var u = new SpeechSynthesisUtterance(text);
      try { u.voice = voice; } catch (e) {}
      u.lang = voice.lang || (hi() ? "hi-IN" : "en-IN");
      u.rate = 0.94; u.pitch = 1;
      if (n === chunks.length - 1) {
        u.onend = function () { if (speakingIdx === i) { speakingIdx = -1; refreshButtons(); } };
        u.onerror = u.onend;
      }
      speechSynthesis.speak(u);
    });
    return true;
  }
  function inject() {
    var btns = document.querySelectorAll('button[onclick^="copyHerb("]');
    for (var k = 0; k < btns.length; k++) {
      var row = btns[k].parentNode;
      if (!row || row.querySelector(".dgHerbListenBtn")) continue;
      var m = /copyHerb\((\d+)/.exec(btns[k].getAttribute("onclick") || "");
      if (!m) continue;
      var idx = parseInt(m[1], 10);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab dgHerbListenBtn";
      b.setAttribute("data-herb", String(idx));
      b.setAttribute("aria-label",
        A("Listen to this aushadhi entry", "यह औषधि प्रविष्टि सुनें"));
      (function (i) {
        b.addEventListener("click", function () { listen(i); });
      })(idx);
      row.appendChild(b);
    }
    refreshButtons();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
  });
  window.addEventListener("pagehide", stop);
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbListenDebug = { script: script, listen: listen, stop: stop,
    inject: inject, speaking: function () { return speakingIdx; } };
})();

/* ---------- books: go to page (tap the page number) ----------
   Research: Kindle's Go To (Cover / Beginning / Page or Location)
   and its progress-bar scrub let a reader jump straight to a page
   instead of turning one by one; Google Play Books offers the same
   jump. The Gurukul clean reader shows "Page x / y" at the foot of
   the chapter but the number was plain text — reaching page 9 of a
   long chapter meant eight Next taps. This guarded module makes
   the page number tappable: tap it, type the page, tap Go (or
   Enter) and the reader turns straight there, clamped to this
   chapter's pages so it never crosses into another chapter by
   accident. It reuses the existing Prev/Next page-turn path, so
   the saved place (dgPagePlaceV1) and page-voice stop behave
   exactly as a normal turn. Escape or tapping away cancels.
   Nothing is stored by this module; no text is touched. */
(function () {
  "use strict";
  if (window.__dgGoToPage) return;
  window.__dgGoToPage = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  var css = document.createElement("style");
  css.textContent =
    ".dgPageNum.dgGoTap{cursor:pointer;text-decoration:underline dotted;" +
    "text-underline-offset:4px;padding:10px 6px;border-radius:8px}" +
    ".dgPageNum.dgGoTap:focus-visible{outline:3px solid #c5a15a88;outline-offset:2px}" +
    ".dgGoForm{display:inline-flex;align-items:center;gap:6px}" +
    ".dgGoForm input{width:64px;min-height:44px;padding:6px 8px;font:inherit;" +
    "text-align:center;border:1px solid #c5a15a88;border-radius:999px;" +
    "background:transparent;color:inherit}" +
    ".dgGoForm button{min-width:44px}" +
    "@media print{.dgGoForm{display:none!important}" +
    ".dgPageNum.dgGoTap{text-decoration:none;padding:0}}";
  document.head.appendChild(css);
  function parse(numEl) {
    var m = /(\d+)\s*\/\s*(\d+)/.exec(numEl.textContent || "");
    if (!m) return null;
    return { at: parseInt(m[1], 10), total: parseInt(m[2], 10) };
  }
  function jump(foot, target) {
    var guard = 0;
    while (guard++ < 500) {
      var numEl = foot.querySelector(".dgPageNum");
      if (!numEl) return;
      var cur = parse(numEl);
      if (!cur || cur.at === target) return;
      var btn = foot.querySelector(cur.at < target ? ".dgPgNext" : ".dgPgPrev");
      if (!btn || btn.disabled) return;
      var before = cur.at;
      btn.click();
      var after = parse(foot.querySelector(".dgPageNum") || numEl);
      if (!after || after.at === before) return; /* no progress: stop */
    }
  }
  function openForm(foot, numEl) {
    var cur = parse(numEl);
    if (!cur || cur.total < 2) return;
    if (foot.querySelector(".dgGoForm")) return;
    var form = document.createElement("span");
    form.className = "dgGoForm";
    var input = document.createElement("input");
    input.type = "number";
    input.inputMode = "numeric";
    input.min = "1";
    input.max = String(cur.total);
    input.value = String(cur.at);
    input.setAttribute("aria-label",
      L("Page number, 1 to ", "पृष्ठ संख्या, 1 से ") + cur.total);
    var go = document.createElement("button");
    go.type = "button";
    go.textContent = L("Go", "जाएँ");
    var of = document.createElement("span");
    of.textContent = "/ " + cur.total;
    form.appendChild(input);
    form.appendChild(of);
    form.appendChild(go);
    numEl.style.display = "none";
    foot.insertBefore(form, numEl.nextSibling);
    function close() {
      form.remove();
      numEl.style.display = "";
    }
    function submit() {
      var want = parseInt(input.value, 10);
      close();
      if (!isFinite(want)) return;
      want = Math.max(1, Math.min(cur.total, want));
      jump(foot, want);
    }
    go.addEventListener("click", submit);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); submit(); }
      else if (e.key === "Escape") { e.preventDefault(); close(); numEl.focus(); }
    });
    input.addEventListener("blur", function () {
      setTimeout(function () {
        if (form.isConnected && !form.contains(document.activeElement)) close();
      }, 150);
    });
    input.focus();
    input.select();
  }
  function inject() {
    document.querySelectorAll(".dgPageFoot .dgPageNum").forEach(function (numEl) {
      var foot = numEl.parentNode;
      if (!foot) return;
      var cur = parse(numEl);
      if (!cur || cur.total < 2) {
        numEl.classList.remove("dgGoTap");
        numEl.removeAttribute("role");
        numEl.removeAttribute("tabindex");
        numEl.removeAttribute("title");
        return;
      }
      if (numEl.classList.contains("dgGoTap")) {
        numEl.title = L("Go to page", "पृष्ठ पर जाएँ");
        return;
      }
      numEl.classList.add("dgGoTap");
      numEl.setAttribute("role", "button");
      numEl.setAttribute("tabindex", "0");
      numEl.title = L("Go to page", "पृष्ठ पर जाएँ");
      numEl.addEventListener("click", function () { openForm(foot, numEl); });
      numEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openForm(foot, numEl);
        }
      });
    });
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgGoToPageDebug = { inject: inject, parse: parse, jump: jump };
})();

/* ---------- Aushadhi: Guna + Vipaka filters (complete the set) ----------
   Research: dravyaguna references (Age Ayurveda Nighantu's Dravyaguna
   page; VedaPulse Phytoencyclopedia) treat rasa, guna, virya and
   vipaka as structured, browsable properties — "browse by quality
   (guna)", "browse by post-digestive effect (vipaka)" — not only as
   text on an entry page. Gurukul already filters by Rasa and Virya,
   so a student could not shelve the encyclopedia by Guna (Laghu,
   Guru, Ruksha, Snigdha...) or Vipaka (Madhura, Amla, Katu), the
   other half of rasa-panchaka study. This guarded module adds two
   quiet selects beside Rasa/Virya, options built from the entries
   themselves (no empty option, counts like the neighbouring
   filters), Hindi names beside English. It wraps herbSorted(), so
   search, every other filter, sort order, Show-more and
   Previous/Next navigation all follow. Session-only like Rasa/Virya
   (not persisted, so the shelf never opens unexpectedly narrow);
   Clear filters and the empty-state "Clear all" reset both. No
   entry text, caution badge, safety note or saved data is touched,
   and no dosage or treatment claim is made — educational only. */
(function () {
  "use strict";
  if (window.__dgHerbGunaVipaka) return;
  window.__dgHerbGunaVipaka = true;
  var state = { guna: "all", vipaka: "all" };
  var HI = {
    Laghu: "लघु", Guru: "गुरु", Ruksha: "रूक्ष", Snigdha: "स्निग्ध",
    Tikshna: "तीक्ष्ण", Picchila: "पिच्छिल", Sara: "सर",
    Sukshma: "सूक्ष्म", Vishada: "विशद", Vyavayi: "व्यवायी",
    Vikashi: "विकाशी", Sheeta: "शीत", Ushna: "उष्ण",
    Madhura: "मधुर", Amla: "अम्ल", Katu: "कटु"
  };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function tokens(h, field) {
    return String((h && h[field]) || "").split(/[^A-Za-z]+/)
      .filter(function (t) { return /^[A-Z][a-z]+$/.test(t); });
  }
  function match(h, field, value) {
    return !value || value === "all" || tokens(h, field).indexOf(value) > -1;
  }
  function optionsFor(field) {
    var counts = {};
    if (typeof HERBS !== "undefined") {
      HERBS.forEach(function (h) {
        tokens(h, field).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
      });
    }
    return Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b);
    }).map(function (t) { return { value: t, count: counts[t] }; });
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgGunaVipaka) {
    var _herbSortedGv = herbSorted;
    herbSorted = function () {
      var list = _herbSortedGv.apply(this, arguments);
      if (state.guna === "all" && state.vipaka === "all") return list;
      return list.filter(function (x) {
        return match(x.h, "guna", state.guna) &&
          match(x.h, "vipaka", state.vipaka);
      });
    };
    herbSorted.__dgGunaVipaka = true;
  }
  function reset() {
    state.guna = "all"; state.vipaka = "all";
    ["dgHerbGuna", "dgHerbVipaka"].forEach(function (id) {
      var sel = document.getElementById(id);
      if (sel) sel.value = "all";
    });
  }
  function buildSelect(id, field, labelEn, labelHi) {
    var wrap = document.createElement("label");
    wrap.id = id + "Wrap";
    var span = document.createElement("span");
    span.textContent = hi() ? labelHi : labelEn;
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = id;
    sel.setAttribute("aria-label", hi()
      ? labelHi + " के अनुसार औषधियाँ छाँटें"
      : "Filter aushadhis by " + labelEn.toLowerCase());
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = (hi() ? "सभी" : "All") +
      (typeof HERBS !== "undefined" ? " (" + HERBS.length + ")" : "");
    sel.appendChild(all);
    optionsFor(field).forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o.value;
      opt.textContent = (hi() && HI[o.value] ? HI[o.value] : o.value) +
        " (" + o.count + ")";
      sel.appendChild(opt);
    });
    sel.value = state[field];
    sel.addEventListener("change", function () {
      state[field] = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    return wrap;
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbGunaWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) return;
    var gunaWrap = buildSelect("dgHerbGuna", "guna", "Guna", "गुण");
    var vipakaWrap = buildSelect("dgHerbVipaka", "vipaka", "Vipaka", "विपाक");
    gunaWrap.setAttribute("data-lang", langMark);
    vipakaWrap.setAttribute("data-lang", langMark);
    if (existing) {
      var oldVipaka = document.getElementById("dgHerbVipakaWrap");
      existing.parentNode.replaceChild(gunaWrap, existing);
      if (oldVipaka) oldVipaka.parentNode.replaceChild(vipakaWrap, oldVipaka);
      else gunaWrap.parentNode.insertBefore(vipakaWrap, gunaWrap.nextSibling);
    } else {
      var anchor = document.getElementById("dgHerbSortWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools) {
        tools.insertBefore(gunaWrap, anchor);
        tools.insertBefore(vipakaWrap, anchor);
      } else {
        tools.appendChild(gunaWrap);
        tools.appendChild(vipakaWrap);
      }
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgGvBound) {
      clear.dataset.dgGvBound = "1";
      clear.addEventListener("click", function () {
        if (state.guna === "all" && state.vipaka === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgGunaVipaka) {
    var _clearAll = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAll.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgGunaVipaka = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbGunaVipakaDebug = {
    state: function () { return { guna: state.guna, vipaka: state.vipaka }; },
    optionsFor: optionsFor, match: match, inject: inject, reset: reset
  };
})();

/* ---------- books: reader text boldness Normal / Bold / Extra (remembered) ----------
   Kindle's Aa -> Font tab offers boldness levels beside typeface and
   size: thicker letterforms help when thin strokes are hard to see,
   without making the text bigger and shortening every page. The
   Gurukul reader had size, font, margin, alignment and screen, but
   the stroke weight was fixed. This guarded module adds one quiet
   "Bold" button to the existing Aa text popover, beside Align:
   each tap cycles Normal -> Bold -> Extra bold -> Normal. Normal is
   the current look and stays the default, so nothing changes until
   the reader taps. Only reader prose and meaning text thicken —
   headings, verse cards' Sanskrit, buttons and UI chrome are
   untouched. Choice persists on-device (dgReadBoldV1, removed at
   Normal). No text or saved reading place is touched. */
(function () {
  "use strict";
  if (window.__dgReadBold) return;
  window.__dgReadBold = true;
  var KEY = "dgReadBoldV1";
  var MODES = ["", "bold", "extra"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function current() {
    try {
      var v = localStorage.getItem(KEY);
      return MODES.indexOf(v) > 0 ? v : "";
    } catch (e) { return ""; }
  }
  function apply(v) {
    if (v) document.documentElement.setAttribute("data-read-bold", v);
    else document.documentElement.removeAttribute("data-read-bold");
  }
  function label(v) {
    if (v === "bold") return hi() ? "मोटाई: गाढ़ा" : "Bold: On";
    if (v === "extra") return hi() ? "मोटाई: बहुत गाढ़ा" : "Bold: Extra";
    return hi() ? "मोटाई: सामान्य" : "Bold: Off";
  }
  var css = document.createElement("style");
  css.textContent =
    "html[data-read-bold=\"bold\"] .bookPage .pageIn>p:not(.crumb):not(.dev)," +
    "html[data-read-bold=\"bold\"] .bookPage .pageIn li," +
    "html[data-read-bold=\"bold\"] .bookPage .meaning p," +
    "html[data-read-bold=\"bold\"] #bookReader.dgClean .pageIn.dgPaged>p:not(.crumb):not(.dev)," +
    "html[data-read-bold=\"bold\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{font-weight:600}" +
    "html[data-read-bold=\"extra\"] .bookPage .pageIn>p:not(.crumb):not(.dev)," +
    "html[data-read-bold=\"extra\"] .bookPage .pageIn li," +
    "html[data-read-bold=\"extra\"] .bookPage .meaning p," +
    "html[data-read-bold=\"extra\"] #bookReader.dgClean .pageIn.dgPaged>p:not(.crumb):not(.dev)," +
    "html[data-read-bold=\"extra\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{font-weight:700}" +
    ".dgLangPop .dgBoldBtn{white-space:nowrap}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgBoldBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgBoldBtn";
        btn.addEventListener("click", function () {
          var next = MODES[(MODES.indexOf(current()) + 1) % MODES.length];
          try {
            if (next) localStorage.setItem(KEY, next);
            else localStorage.removeItem(KEY);
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next ? "true" : "false");
        });
        var align = pop.querySelector(".dgAlignBtn");
        if (align && align.nextSibling) pop.insertBefore(btn, align.nextSibling);
        else if (align) pop.appendChild(btn);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", current() ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadBoldDebug = { current: current, apply: apply, inject: inject };
})();

/* ---------- Aushadhi: random aushadhi, discovery within the shelf ----------
   Research: Wikipedia's "Random article" (Special:Random, and
   Special:RandomInCategory for a random page inside one topic) is
   the encyclopedia discovery route — one tap meets an entry you
   would never have searched for, and the category variant keeps
   that surprise inside the subject you are studying. Gurukul
   Aushadhi had search, filters, A-Z, favourites, recently viewed
   and aushadhi-of-the-day, but no serendipity: a student who does
   not know a name cannot stumble on a new plant. This guarded
   module adds one quiet "Random aushadhi" pill under the A-Z row.
   It picks from the current filtered shelf (herbList), so active
   search/filters steer the surprise like RandomInCategory; with
   no filters it draws from the whole encyclopedia. It never
   repeats the entry just opened or currently open when the shelf
   has more than one, and disables itself on an empty shelf.
   Opening goes through the existing openHerb, so caution badges,
   the POISONOUS warning and safety notes show exactly as usual.
   No entry text or saved data is touched; educational only. */
(function () {
  "use strict";
  if (window.__dgHerbRandom) return;
  window.__dgHerbRandom = true;
  var lastPick = -1;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function pool() {
    if (typeof herbList !== "undefined" && herbList && herbList.length)
      return herbList.map(function (x) { return x.i; });
    if (typeof HERBS !== "undefined" && HERBS.length &&
        (typeof herbList === "undefined" || !herbList))
      return HERBS.map(function (h, i) { return i; });
    return [];
  }
  function pick() {
    var ids = pool();
    if (!ids.length || typeof openHerb !== "function") return -1;
    var choices = ids.filter(function (i) {
      return i !== lastPick &&
        !(typeof curHerb !== "undefined" && curHerb !== null && i === curHerb);
    });
    if (!choices.length) choices = ids;
    var idx = choices[Math.floor(Math.random() * choices.length)];
    lastPick = idx;
    openHerb(idx);
    return idx;
  }
  function label() { return hi() ? "🎲 कोई भी औषधि" : "🎲 Random aushadhi"; }
  function aria() {
    return hi()
      ? "वर्तमान सूची से कोई भी एक औषधि खोलें"
      : "Open a random aushadhi from the current list";
  }
  function inject() {
    var alpha = document.getElementById("herbAlpha");
    if (!alpha || !alpha.parentNode) return;
    var btn = document.getElementById("dgHerbRandom");
    if (!btn) {
      var row = document.createElement("div");
      row.id = "dgHerbRandomRow";
      row.style.cssText = "margin:2px 0 4px";
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbRandom";
      btn.className = "dgHerbChip";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", pick);
      row.appendChild(btn);
      alpha.parentNode.insertBefore(row, alpha.nextSibling);
    }
    if (btn.textContent !== label()) btn.textContent = label();
    if (btn.getAttribute("aria-label") !== aria())
      btn.setAttribute("aria-label", aria());
    btn.title = hi()
      ? "चुने हुए फ़िल्टर के भीतर से कोई भी औषधि"
      : "A surprise entry, within your current filters";
    var empty = pool().length === 0;
    if (btn.disabled !== empty) btn.disabled = empty;
    btn.style.opacity = empty ? "0.45" : "";
    btn.style.cursor = empty ? "default" : "pointer";
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbRandomDebug = {
    pick: pick, pool: pool, inject: inject,
    lastPick: function () { return lastPick; }
  };
})();

/* ---------- books: line spacing in the reader Aa popover ----------

   Research: Kindle puts line spacing inside the book's Aa menu
   (Layout tab: spacing between lines, margins, alignment), so the
   reader adjusts it on the page being read, not in a distant
   settings screen. Gurukul already had line spacing (Compact
   1.55 / Default 1.8 / Relaxed 2.05, --readLineHeight) but only in
   the app Settings section; in the reader itself — where font,
   margin, alignment and boldness live — there was no way to change
   it, and website-mode readers never saw the control at all. This
   guarded module adds one quiet "Spacing" button to the existing
   Aa text popover, beside Bold: each tap cycles Default ->
   Relaxed -> Compact -> Default, using the exact same values and
   words (सघन / सामान्य / विस्तृत) as Settings. It writes the same
   dgSettingsV1.lineHeight key Settings uses (other settings keys
   preserved), so reader and Settings always agree, and applies
   --readLineHeight immediately. Default stays the default look.
   No book text or saved reading place is touched. */
(function () {
  "use strict";
  if (window.__dgReadSpacing) return;
  window.__dgReadSpacing = true;
  var SET_KEY = "dgSettingsV1";
  var VALUES = [1.8, 2.05, 1.55];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = parseFloat(settings().lineHeight);
    if (!(v > 0)) return 1.8;
    if (v <= 1.6) return 1.55;
    if (v >= 1.95) return 2.05;
    return 1.8;
  }
  function apply(v) {
    document.documentElement.style.setProperty("--readLineHeight", v);
  }
  function label(v) {
    if (v === 2.05) return hi() ? "पंक्ति अंतर: विस्तृत" : "Spacing: Relaxed";
    if (v === 1.55) return hi() ? "पंक्ति अंतर: सघन" : "Spacing: Compact";
    return hi() ? "पंक्ति अंतर: सामान्य" : "Spacing: Default";
  }
  var css = document.createElement("style");
  css.textContent = ".dgLangPop .dgSpacingBtn{white-space:nowrap}";
  document.head.appendChild(css);
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgSpacingBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgSpacingBtn";
        btn.addEventListener("click", function () {
          var next = VALUES[(VALUES.indexOf(current()) + 1) % VALUES.length];
          try {
            var s = settings();
            s.lineHeight = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next !== 1.8 ? "true" : "false");
        });
        var bold = pop.querySelector(".dgBoldBtn");
        if (bold && bold.nextSibling) pop.insertBefore(btn, bold.nextSibling);
        else if (bold) pop.appendChild(btn);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", current() !== 1.8 ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadSpacingDebug = { current: current, apply: apply, inject: inject };
})();

/* ---------- Aushadhi: jump chips inside one entry ----------

   Research: herb monograph references (Index of Herbs; VedaPulse
   Phytoencyclopedia) give every entry the same structure and a
   table of contents, so a reader jumps straight to the section
   needed — above all Caution/safety — instead of scrolling a long
   page. A Gurukul aushadhi entry is one long sheet (names, gallery,
   traditional use, evidence, safety, rasa-panchaka properties,
   references, plus study tools), so on a phone the safety note and
   properties sit far below the fold with no quick route to them.
   This guarded module adds one quiet row of jump chips under the
   entry head (below the POISONOUS warning when present, so the
   warning stays first): Traditional use / Safety / Properties /
   References (पारंपरिक उपयोग / सुरक्षा / गुण-धर्म / संदर्भ). Chips
   scroll the sheet to the section heading found structurally from
   the entry's own boxes, so they work in every UI language. No
   entry text, safety note, caution badge or saved data is touched,
   and no dosage or treatment claim is added — educational only. */
(function () {
  "use strict";
  if (window.__dgHerbJump) return;
  window.__dgHerbJump = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function headingBefore(sheet, selector) {
    var box = sheet.querySelector(selector);
    if (!box) return null;
    var el = box.previousElementSibling;
    while (el && el.tagName !== "H4") el = el.previousElementSibling;
    return el || box;
  }
  function sections(sheet) {
    var safetyBox = sheet.querySelector(".herbSafetyBox") ||
      sheet.querySelectorAll(".herbWarnBox")[1] || null;
    var safety = null;
    if (safetyBox) {
      var el = safetyBox.previousElementSibling;
      while (el && el.tagName !== "H4") el = el.previousElementSibling;
      safety = el || safetyBox;
    }
    return [
      { key: "trad", en: "Traditional use", hi: "पारंपरिक उपयोग",
        target: headingBefore(sheet, ".herbEvidence") },
      { key: "safety", en: "Safety", hi: "सुरक्षा", target: safety },
      { key: "props", en: "Properties", hi: "गुण-धर्म",
        target: headingBefore(sheet, ".propGrid") },
      { key: "refs", en: "References", hi: "संदर्भ",
        target: headingBefore(sheet, ".herbRefs") }
    ].filter(function (s) { return !!s.target; });
  }
  function jump(sheet, target) {
    if (!sheet || !target) return false;
    var top = Math.max(0, target.offsetTop - 12);
    try { sheet.scrollTo({ top: top, behavior: "smooth" }); }
    catch (e) { sheet.scrollTop = top; }
    return true;
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null)
      return;
    var head = sheet.querySelector(".herbDetailHead");
    if (!head) return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbJump");
    if (existing &&
        existing.getAttribute("data-herb") === String(curHerb) &&
        existing.getAttribute("data-lang") === langMark) return;
    var list = sections(sheet);
    if (list.length < 2) { if (existing) existing.remove(); return; }
    var nav = document.createElement("nav");
    nav.id = "dgHerbJump";
    nav.setAttribute("data-herb", String(curHerb));
    nav.setAttribute("data-lang", langMark);
    nav.setAttribute("aria-label", hi()
      ? "इस औषधि के भागों पर जाएँ" : "Jump to a section of this aushadhi");
    nav.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 2px";
    list.forEach(function (s) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgHerbJumpChip";
      btn.setAttribute("data-section", s.key);
      btn.textContent = hi() ? s.hi : s.en;
      btn.style.cssText =
        "min-height:44px;padding:8px 14px;border-radius:999px;" +
        "border:1px solid " +
        (s.key === "safety" ? "#B4552D" : "#C5A15A") +
        ";background:transparent;color:var(--ink,#222);" +
        "font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        jump(sheet, sections(sheet).filter(function (x) {
          return x.key === s.key;
        })[0].target);
      });
      nav.appendChild(btn);
    });
    var warn = sheet.querySelector(".herbWarnBox");
    var anchor = (warn && warn.previousElementSibling === head)
      ? warn : head;
    if (existing) existing.remove();
    anchor.parentNode.insertBefore(nav, anchor.nextSibling);
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbJumpDebug = {
    inject: inject, sections: sections, jump: jump
  };
})();

/* ---------- books: back to where you were (after a page jump) ----------
   Research: Kindle keeps a reading history inside a book — after a
   Go To / search / link jump, "Back to Page x" returns the reader to
   the place they left, and the history is cleared when the book is
   closed (Kindle Paperwhite manual, searched this run). The Gurukul
   reader gained go-to-page and in-book search jumps, but after
   jumping ahead to check a verse there was no way back except
   turning pages one by one or remembering the page number. This
   guarded module watches the page foot: a jump of more than one
   page within the same chapter (same page count, so a font-size
   regroup never triggers it) quietly offers one chip above the
   reader bar — "Back to page x" (EN/HI) — with a dismiss ×. Normal
   one-page turns keep the chip; arriving back at that page, changing
   chapter/book, dismissing, or closing the reader clears it, like
   Kindle. Returning reuses the existing Prev/Next page-turn path,
   so the saved place and page-voice stop behave as a normal turn.
   Nothing is stored; no book text is touched. */
(function () {
  "use strict";
  if (window.__dgReadBack) return;
  window.__dgReadBack = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  var css = document.createElement("style");
  css.textContent =
    ".dgReadBack{position:fixed;left:50%;transform:translateX(-50%);" +
    "bottom:calc(118px + env(safe-area-inset-bottom));z-index:94;" +
    "display:flex;align-items:stretch;background:#173D2C;" +
    "border:1px solid #C5A15A;border-radius:999px;" +
    "box-shadow:0 10px 30px #0008;max-width:94vw}" +
    ".dgReadBack[hidden]{display:none!important}" +
    ".dgReadBack button{border:0;background:transparent;color:#f7f1de;" +
    "min-height:44px;cursor:pointer;font:inherit;font-weight:700;" +
    "padding:8px 6px 8px 18px;white-space:nowrap}" +
    ".dgReadBack .dgReadBackX{color:#C5A15A;min-width:44px;" +
    "padding:8px 12px 8px 6px;font-size:1.1rem}" +
    "@media print{.dgReadBack{display:none!important}}";
  document.head.appendChild(css);
  var chip = document.createElement("div");
  chip.className = "dgReadBack";
  chip.id = "dgReadBack";
  chip.hidden = true;
  var mainBtn = document.createElement("button");
  mainBtn.type = "button";
  mainBtn.className = "dgReadBackMain";
  var xBtn = document.createElement("button");
  xBtn.type = "button";
  xBtn.className = "dgReadBackX";
  xBtn.textContent = "×";
  chip.appendChild(mainBtn);
  chip.appendChild(xBtn);
  document.body.appendChild(chip);

  var last = null;      /* {book, chapter, at, total} */
  var back = null;      /* {book, chapter, at} */
  var returning = false;

  function pos() {
    var reader = document.getElementById("bookReader");
    if (!reader || !reader.classList.contains("open")) return null;
    var numEl = reader.querySelector(".dgPageFoot .dgPageNum");
    if (!numEl) return null;
    var m = /(\d+)\s*\/\s*(\d+)/.exec(numEl.textContent || "");
    if (!m) return null;
    return {
      book: (typeof curBook !== "undefined" && curBook) ? curBook.id : "",
      chapter: (typeof curPage === "number") ? curPage : -1,
      at: parseInt(m[1], 10),
      total: parseInt(m[2], 10)
    };
  }
  function render() {
    if (!back) { chip.hidden = true; return; }
    mainBtn.textContent = L("↩ Back to page ", "↩ पृष्ठ ") + back.at +
      (hi() ? " पर लौटें" : "");
    mainBtn.setAttribute("aria-label", mainBtn.textContent);
    xBtn.setAttribute("aria-label", L("Dismiss", "बंद करें"));
    chip.hidden = false;
  }
  function poll() {
    var p = pos();
    if (!p) {
      if (last || back) { last = null; back = null; render(); }
      return;
    }
    if (!last || last.book !== p.book || last.chapter !== p.chapter) {
      last = p; back = null; render();
      return;
    }
    if (p.at !== last.at) {
      if (!returning) {
        if (Math.abs(p.at - last.at) > 1 && p.total === last.total) {
          back = { book: p.book, chapter: p.chapter, at: last.at };
        } else if (back && p.at === back.at) {
          back = null;
        }
      }
      last = p; render();
      return;
    }
    last = p; render();
  }
  function jumpBack() {
    if (!back) return false;
    var target = back.at;
    var reader = document.getElementById("bookReader");
    var foot = reader ? reader.querySelector(".dgPageFoot") : null;
    if (!foot) return false;
    returning = true;
    var guard = 0;
    while (guard++ < 500) {
      var cur = pos();
      if (!cur || cur.at === target) break;
      var btn = foot.querySelector(
        cur.at < target ? ".dgPgNext" : ".dgPgPrev");
      if (!btn || btn.disabled) break;
      var before = cur.at;
      btn.click();
      var after = pos();
      if (!after || after.at === before) break;
    }
    returning = false;
    back = null;
    last = pos();
    render();
    var now = pos();
    return !!(now && now.at === target);
  }
  function dismiss() { back = null; render(); }
  mainBtn.addEventListener("click", jumpBack);
  xBtn.addEventListener("click", dismiss);
  setInterval(poll, 400);
  setTimeout(poll, 500);
  window.dgReadBackDebug = {
    poll: poll, jumpBack: jumpBack, dismiss: dismiss,
    state: function () {
      return {
        last: last ? { book: last.book, chapter: last.chapter,
                       at: last.at, total: last.total } : null,
        back: back ? { book: back.book, chapter: back.chapter,
                       at: back.at } : null,
        chipVisible: !chip.hidden,
        chipText: mainBtn.textContent
      };
    }
  };
})();

/* ---------- Aushadhi: recent searches (z91) ----------
   Pattern: herb/dictionary apps keep a search history so a looked-up
   name is one tap away next time — rebuilt in Gurukul style.
   Only searches that actually found something are remembered,
   on this device only. Educational only; no dosage, no claims. */
(function () {
  "use strict";
  var KEY = "dgHerbSearchHistV1", MAX = 6, timer = null;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string" && x; }) : [];
    } catch (e) { return []; }
  }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {} }
  function styleOnce() {
    if (document.getElementById("dgHerbSearchHistStyle")) return;
    var st = document.createElement("style"); st.id = "dgHerbSearchHistStyle";
    st.textContent =
      ".dgHerbSearchHist{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 2px}" +
      ".dgHerbSearchHist .lbl{font-size:.85rem;color:var(--muted,#666);font-weight:600}" +
      ".dgHerbSearchChip{min-height:40px;padding:8px 14px;border-radius:999px;border:1px dashed #C5A15A;background:transparent;color:var(--ink,#222);font-weight:600;cursor:pointer}" +
      ".dgHerbSearchChip:hover,.dgHerbSearchChip:focus-visible{border-style:solid;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgHerbSearchClear{background:none;border:none;color:var(--muted,#666);text-decoration:underline;cursor:pointer;min-height:40px}";
    document.head.appendChild(st);
  }
  function render() {
    var q = document.getElementById("herbSearch");
    if (!q) return;
    var old = document.getElementById("dgHerbSearchHist");
    var items = load().filter(function (s) {
      return s.toLowerCase() !== q.value.trim().toLowerCase();
    });
    if (!items.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("div");
    box.id = "dgHerbSearchHist"; box.className = "dgHerbSearchHist";
    box.setAttribute("aria-label", A("Recent aushadhi searches", "हाल की औषधि खोजें"));
    box.innerHTML = '<span class="lbl">' + esc(A("Recent searches:", "हाल की खोजें:")) + "</span>" +
      items.map(function (s) {
        return '<button type="button" class="dgHerbSearchChip" data-q="' + esc(s) +
          '" aria-label="' + esc(A("Search again: ", "फिर खोजें: ") + s) + '">' + esc(s) + "</button>";
      }).join("") +
      '<button type="button" class="dgHerbSearchClear">' + esc(A("Clear", "हटाएँ")) + "</button>";
    box.querySelectorAll(".dgHerbSearchChip").forEach(function (b) {
      b.addEventListener("click", function () { run(b.getAttribute("data-q")); });
    });
    box.querySelector(".dgHerbSearchClear").addEventListener("click", function () {
      save([]); render();
    });
    if (!old) {
      var wrap = q.closest(".herbSearchWrap") || q.parentNode;
      wrap.parentNode.insertBefore(box, wrap.nextSibling);
    }
  }
  function run(term) {
    var q = document.getElementById("herbSearch");
    if (!q || !term) return;
    q.value = term;
    q.dispatchEvent(new Event("input", { bubbles: true }));
    if (typeof renderHerbs === "function") renderHerbs();
    record(term);
    render();
  }
  function record(term) {
    term = String(term || "").trim();
    if (term.length < 2) return;
    var list = load().filter(function (s) {
      return s.toLowerCase() !== term.toLowerCase();
    });
    list.unshift(term); save(list);
  }
  function maybeRecord() {
    var q = document.getElementById("herbSearch");
    if (!q) return;
    var term = q.value.trim();
    if (term.length >= 2 && typeof herbList !== "undefined" && herbList.length) {
      record(term); render();
    }
  }
  function wire() {
    var q = document.getElementById("herbSearch");
    if (!q || q.dataset.dgSearchHist) return !!q;
    q.dataset.dgSearchHist = "1";
    q.addEventListener("input", function () {
      clearTimeout(timer); timer = setTimeout(maybeRecord, 1200);
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { clearTimeout(timer); setTimeout(maybeRecord, 60); }
    });
    render();
    return true;
  }
  var tries = 0;
  var iv = setInterval(function () { if (wire() || ++tries > 40) clearInterval(iv); }, 500);
  setInterval(render, 3000);
  window.dgHerbSearchHistDebug = {
    load: load, record: record, run: run, render: render,
    clear: function () { save([]); render(); }
  };
})();

/* ---------- Books: page bookmarks, the ribbon (z93) ----------
   Research: Kindle and Google Play Books both keep bookmarks beside
   highlights/notes — a marked page is one tap away later, and the
   bookmark list gathers every marked place (reading-app roundups
   searched this run). The Gurukul reader had saved verses and a
   remembered place per chapter, but no way to mark a particular page
   to return to. This guarded module adds a quiet ribbon button in
   the reader top bar: tap to bookmark this page (gold when marked),
   tap again to remove. When any bookmarks exist, a list button
   beside it opens a calm sheet of every marked page — tap one to
   jump straight there (the saved page place is set first, so the
   reader opens on that exact page), × removes it. Bookmarks stay
   on this device only (dgPageBookmarksV1, max 100); no book text
   is touched and the remembered reading place keeps working. */
(function () {
  "use strict";
  if (window.__dgPageBm) return;
  window.__dgPageBm = true;
  var KEY = "dgPageBookmarksV1", MAX = 100;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return x && x.book && typeof x.chapter === "number" &&
               typeof x.page === "number";
      }) : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); }
    catch (e) {}
  }
  function pos() {
    var reader = document.getElementById("bookReader");
    if (!reader || !reader.classList.contains("open")) return null;
    var numEl = reader.querySelector(".dgPageFoot .dgPageNum");
    if (!numEl) return null;
    var m = /(\d+)\s*\/\s*(\d+)/.exec(numEl.textContent || "");
    if (!m) return null;
    var b = (typeof curBook !== "undefined" && curBook) ? curBook : null;
    if (!b || !b.id) return null;
    var title = "";
    if (typeof window.L === "function") { try { title = window.L(b.t); } catch (e) {} }
    if (!title) title = (b.t && (b.t.en || b.t.hi)) || b.id;
    return {
      book: b.id, title: title,
      chapter: (typeof curPage === "number") ? curPage : -1,
      page: parseInt(m[1], 10), total: parseInt(m[2], 10)
    };
  }
  function same(x, p) {
    return x.book === p.book && x.chapter === p.chapter && x.page === p.page;
  }
  function isMarked(p) { return !!p && load().some(function (x) { return same(x, p); }); }
  function toggle() {
    var p = pos();
    if (!p || p.chapter < 0) return false;
    var list = load();
    if (list.some(function (x) { return same(x, p); })) {
      save(list.filter(function (x) { return !same(x, p); }));
      if (window.dgToast) dgToast(L("Bookmark removed.", "बुकमार्क हटाया गया।"));
    } else {
      list.unshift({ book: p.book, title: p.title, chapter: p.chapter,
                     page: p.page, total: p.total, at: Date.now() });
      save(list);
      if (window.dgToast) dgToast(L("Page bookmarked — find it with the list button beside the ribbon.",
                                    "पृष्ठ बुकमार्क हो गया — रिबन के पास वाले सूची बटन से मिलेगा।"));
    }
    refresh();
    return true;
  }
  function jump(x) {
    try {
      var all = JSON.parse(localStorage.getItem("dgPagePlaceV1") || "{}") || {};
      all[x.book + ":" + x.chapter] = Math.max(0, x.page - 1);
      localStorage.setItem("dgPagePlaceV1", JSON.stringify(all));
    } catch (e) {}
    closeSheet();
    if (typeof openBook === "function") openBook(x.book, x.chapter);
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgBmBtn{min-width:44px;min-height:44px;border:0;background:transparent;" +
    "font-size:1.15rem;cursor:pointer;opacity:.45;filter:grayscale(1)}" +
    ".dgBmBtn.on{opacity:1;filter:none}" +
    ".dgBmListBtn{min-width:44px;min-height:44px;border:0;background:transparent;" +
    "font-size:1.05rem;cursor:pointer;color:#C5A15A}" +
    ".dgBmSheet{position:fixed;inset:0;z-index:96;background:#0009;" +
    "display:flex;align-items:flex-end;justify-content:center}" +
    ".dgBmSheet[hidden]{display:none!important}" +
    ".dgBmCard{background:var(--paper,#fffdf5);color:var(--ink,#222);" +
    "width:min(560px,100vw);max-height:78vh;overflow:auto;" +
    "border-radius:18px 18px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom))}" +
    ".dgBmCard h3{margin:0 0 4px;font-family:Georgia,serif}" +
    ".dgBmCard .dgBmNote{margin:0 0 12px;opacity:.75;font-size:.9rem}" +
    ".dgBmRow{display:flex;align-items:stretch;gap:6px;margin:6px 0}" +
    ".dgBmGo{flex:1;text-align:left;min-height:48px;border:1px solid #C5A15A;" +
    "border-radius:12px;background:transparent;color:inherit;cursor:pointer;" +
    "padding:10px 14px;font:inherit}" +
    ".dgBmGo b{display:block}" +
    ".dgBmGo span{opacity:.75;font-size:.88rem}" +
    ".dgBmDel{min-width:44px;border:1px solid #C5A15A;border-radius:12px;" +
    "background:transparent;color:inherit;cursor:pointer;font-size:1.05rem}" +
    ".dgBmClose{width:100%;min-height:48px;margin-top:12px;border:0;" +
    "border-radius:12px;background:#173D2C;color:#f7f1de;font:inherit;" +
    "font-weight:700;cursor:pointer}" +
    "@media print{.dgBmBtn,.dgBmListBtn,.dgBmSheet{display:none!important}}";
  document.head.appendChild(css);

  var sheet = document.createElement("div");
  sheet.className = "dgBmSheet";
  sheet.id = "dgBmSheet";
  sheet.hidden = true;
  document.body.appendChild(sheet);
  function closeSheet() { sheet.hidden = true; }
  function openSheet() {
    var list = load();
    var rows = list.map(function (x, i) {
      return '<div class="dgBmRow">' +
        '<button type="button" class="dgBmGo" data-dg-bm-go="' + i + '">' +
        "<b>" + esc(x.title || x.book) + "</b><span>" +
        esc(L("Chapter ", "अध्याय ") + (x.chapter + 1) + " · " +
            L("Page ", "पृष्ठ ") + x.page +
            (x.total ? " / " + x.total : "")) + "</span></button>" +
        '<button type="button" class="dgBmDel" data-dg-bm-del="' + i +
        '" aria-label="' + esc(L("Remove bookmark", "बुकमार्क हटाएँ")) +
        '">×</button></div>';
    }).join("");
    sheet.innerHTML = '<div class="dgBmCard" role="dialog" aria-modal="true" ' +
      'aria-label="' + esc(L("Page bookmarks", "पृष्ठ बुकमार्क")) + '">' +
      "<h3>" + esc(L("Page bookmarks", "पृष्ठ बुकमार्क")) + "</h3>" +
      '<p class="dgBmNote">' + esc(L(
        "Marked pages, saved on this device. Tap one to open that exact page.",
        "चिह्नित पृष्ठ, इस डिवाइस पर सहेजे गए। किसी पर टैप करें — वही पृष्ठ खुलेगा।")) + "</p>" +
      (rows || "<p>" + esc(L("No bookmarks yet. Tap the ribbon in the reader to mark a page.",
                             "अभी कोई बुकमार्क नहीं। पृष्ठ चिह्नित करने के लिए रीडर में रिबन टैप करें।")) + "</p>") +
      '<button type="button" class="dgBmClose">' +
      esc(L("Close", "बंद करें")) + "</button></div>";
    sheet.hidden = false;
    sheet.querySelector(".dgBmClose").addEventListener("click", closeSheet);
    sheet.querySelectorAll("[data-dg-bm-go]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var x = load()[parseInt(btn.getAttribute("data-dg-bm-go"), 10)];
        if (x) jump(x);
      });
    });
    sheet.querySelectorAll("[data-dg-bm-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var list2 = load();
        list2.splice(parseInt(btn.getAttribute("data-dg-bm-del"), 10), 1);
        save(list2);
        refresh();
        if (list2.length) openSheet(); else closeSheet();
      });
    });
  }
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) closeSheet();
  });

  function refresh() {
    var top = document.querySelector(".dgReaderTop");
    if (!top) return;
    var p = pos();
    var btn = top.querySelector(".dgBmBtn");
    var listBtn = top.querySelector(".dgBmListBtn");
    if (!p) {
      if (btn) btn.remove();
      if (listBtn) listBtn.remove();
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgBmBtn";
      btn.textContent = "🔖";
      btn.addEventListener("click", toggle);
      var toc = top.querySelector(".dgTopToc");
      if (toc) top.insertBefore(btn, toc); else top.appendChild(btn);
    }
    var marked = isMarked(p);
    btn.classList.toggle("on", marked);
    btn.setAttribute("aria-pressed", marked ? "true" : "false");
    btn.setAttribute("aria-label", marked
      ? L("Remove bookmark from this page", "इस पृष्ठ का बुकमार्क हटाएँ")
      : L("Bookmark this page", "इस पृष्ठ को बुकमार्क करें"));
    if (load().length) {
      if (!listBtn) {
        listBtn = document.createElement("button");
        listBtn.type = "button";
        listBtn.className = "dgBmListBtn";
        listBtn.textContent = "☰🔖";
        listBtn.addEventListener("click", openSheet);
        var toc2 = top.querySelector(".dgTopToc");
        if (toc2) top.insertBefore(listBtn, toc2); else top.appendChild(listBtn);
      }
      listBtn.setAttribute("aria-label",
        L("Open page bookmarks", "पृष्ठ बुकमार्क खोलें"));
    } else if (listBtn) {
      listBtn.remove();
    }
  }
  setInterval(refresh, 600);
  setTimeout(refresh, 500);
  window.dgPageBmDebug = {
    load: load, pos: pos, toggle: toggle, jump: jump,
    openSheet: openSheet, closeSheet: closeSheet, refresh: refresh,
    isMarked: function () { return isMarked(pos()); }
  };
})();

/* ---------- Aushadhi: mark as studied (z94) ----------
   Research: learning apps (Anki/Duolingo-style progress) let a
   student mark an item done and later see at a glance what is
   already studied, without streaks or pressure. Gurukul Aushadhi
   had favourites, recently viewed and private notes, but no way
   to tick off an entry as studied while working through the
   encyclopedia. This guarded module adds a quiet toggle in the
   entry ("Mark as studied / अध्ययन किया चिह्नित करें"), a small
   ✓ badge on studied cards, and a session-only "Studied only"
   pill to revisit them. Names persist on this device only
   (dgHerbStudiedV1); no counts are displayed, no entry text,
   safety note or caution badge is touched, and no dosage or
   treatment claim is made — educational only. */
(function () {
  "use strict";
  if (window.__dgHerbStudied) return;
  window.__dgHerbStudied = true;
  var KEY = "dgHerbStudiedV1", MAX = 400, onlyStudied = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return typeof x === "string" && x;
      }) : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); }
    catch (e) {}
  }
  function isStudied(name) { return load().indexOf(name) > -1; }
  function toggle(name) {
    var list = load(), i = list.indexOf(name);
    if (i > -1) list.splice(i, 1); else list.unshift(name);
    save(list);
    return i < 0;
  }
  function styleOnce() {
    if (document.getElementById("dgHerbStudiedStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbStudiedStyle";
    st.textContent =
      ".dgHerbStudiedBadge{display:inline-block;margin-top:6px;padding:2px 10px;" +
      "border-radius:999px;border:1px solid #C5A15A;color:var(--green,#173D2C);" +
      "font-size:.78rem;font-weight:700}" +
      "#dgHerbStudiedBtn[aria-pressed=\"true\"]{background:#173D2C;color:#f7f1de;" +
      "border-color:#C5A15A}" +
      ".dgHerbStudiedPill{min-height:44px;padding:8px 16px;border-radius:999px;" +
      "border:1px solid #C5A15A;background:transparent;color:var(--ink,#222);" +
      "font-weight:700;cursor:pointer;margin:10px 0 2px}" +
      ".dgHerbStudiedPill[aria-pressed=\"true\"]{background:#173D2C;color:#f7f1de}";
    document.head.appendChild(st);
  }
  function paintCards() {
    var grid = document.getElementById("herbGrid");
    if (!grid || typeof HERBS === "undefined") return;
    var studied = load();
    grid.querySelectorAll(".herbCard").forEach(function (card) {
      var oc = card.getAttribute("onclick") || "";
      var m = /openHerb\((\d+)\)/.exec(oc);
      var badge = card.querySelector(".dgHerbStudiedBadge");
      var on = !!(m && HERBS[+m[1]] && studied.indexOf(HERBS[+m[1]].n) > -1);
      if (on && !badge) {
        styleOnce();
        badge = document.createElement("span");
        badge.className = "dgHerbStudiedBadge";
        badge.textContent = A("✓ Studied", "✓ अध्ययन किया");
        card.appendChild(badge);
      } else if (on && badge) {
        badge.textContent = A("✓ Studied", "✓ अध्ययन किया");
      } else if (!on && badge) {
        badge.remove();
      }
    });
  }
  function paintPill() {
    var alpha = document.getElementById("herbAlpha");
    if (!alpha) return;
    var pill = document.getElementById("dgHerbStudiedPill");
    if (!load().length && !onlyStudied) { if (pill) pill.remove(); return; }
    styleOnce();
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.id = "dgHerbStudiedPill";
      pill.className = "dgHerbStudiedPill";
      pill.addEventListener("click", function () {
        onlyStudied = !onlyStudied;
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
        paintPill(); paintCards();
      });
      alpha.parentNode.insertBefore(pill, alpha);
    }
    pill.textContent = A("✓ Studied only", "✓ केवल अध्ययन किए");
    pill.setAttribute("aria-pressed", onlyStudied ? "true" : "false");
    pill.setAttribute("aria-label", A(
      "Show only aushadhis marked as studied",
      "केवल अध्ययन चिह्नित औषधियाँ दिखाएँ"));
  }
  function paintBtn() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    styleOnce();
    var btn = sheet.querySelector("#dgHerbStudiedBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbStudiedBtn";
      btn.className = "tab";
      btn.addEventListener("click", function () {
        if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
        toggle(HERBS[curHerb].n);
        paintBtn(); paintPill(); paintCards();
      });
      var rows = sheet.querySelectorAll(".btnRow");
      if (rows.length) rows[0].appendChild(btn);
      else sheet.appendChild(btn);
    }
    var on = isStudied(HERBS[curHerb].n);
    btn.textContent = on
      ? A("✓ Studied", "✓ अध्ययन किया")
      : A("Mark as studied", "अध्ययन किया चिह्नित करें");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on
      ? A("Studied. Tap to remove the studied mark",
          "अध्ययन किया। चिह्न हटाने के लिए दबाएँ")
      : A("Mark this aushadhi as studied",
          "इस औषधि को अध्ययन किया चिह्नित करें"));
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgStudied) {
    var _herbSortedSt = herbSorted;
    herbSorted = function () {
      var list = _herbSortedSt.apply(this, arguments);
      if (!onlyStudied) return list;
      var studied = load();
      return list.filter(function (x) {
        return x.h && studied.indexOf(x.h.n) > -1;
      });
    };
    herbSorted.__dgStudied = true;
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgStudied) {
    var _renderHerbsSt = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbsSt.apply(this, arguments);
      try { paintPill(); paintCards(); } catch (e) {}
      return r;
    };
    renderHerbs.__dgStudied = true;
  }
  if (typeof renderHerbDetail === "function" &&
      !renderHerbDetail.__dgStudied) {
    var _renderDetailSt = renderHerbDetail;
    renderHerbDetail = function () {
      var r = _renderDetailSt.apply(this, arguments);
      try { paintBtn(); } catch (e) {}
      return r;
    };
    renderHerbDetail.__dgStudied = true;
  }
  var clear = document.getElementById("herbClear");
  if (clear && !clear.dataset.dgStudiedBound) {
    clear.dataset.dgStudiedBound = "1";
    clear.addEventListener("click", function () {
      if (!onlyStudied) return;
      onlyStudied = false;
      if (typeof renderHerbs === "function") renderHerbs();
      paintPill(); paintCards();
    });
  }
  setInterval(function () {
    try { paintBtn(); paintPill(); paintCards(); } catch (e) {}
  }, 1200);
  window.dgHerbStudiedDebug = {
    load: load, toggle: toggle, isStudied: isStudied,
    paintBtn: paintBtn, paintPill: paintPill, paintCards: paintCards,
    onlyStudied: function () { return onlyStudied; }
  };
})();

/* ---------- Books: go to verse inside the reader (z96) ----------
   Research: scripture readers (Bible/Gita apps, Kindle Go To)
   let a reader type a reference such as 2.47 and land straight
   on that verse instead of turning pages. The Gurukul already
   had the jump engine (dgGoVerseRef, used by shared verse links
   and global search) but no way to use it while reading — a
   reader who heard "Gita 2.47" in a lecture had to leave the
   book or turn page by page. This guarded module adds one quiet
   "2.47" button in the reader top bar, shown only when the open
   chapter actually carries numbered verses. It accepts 47
   (this chapter), 2.47, 2:47 and Hindi digits (२.४७), says so
   honestly when that verse is not in this chapter, and reuses
   the existing jump + page-turn paths, so the saved place and
   the "Back to page x" chip behave as with any other jump.
   Nothing is stored; no book text is touched. */
(function () {
  "use strict";
  if (window.__dgGoVerse) return;
  window.__dgGoVerse = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function toast(msg) { if (window.dgToast) dgToast(msg); }
  function normalize(raw) {
    var s = String(raw == null ? "" : raw).trim();
    s = s.replace(/[०-९]/g, function (d) {
      return String("०१२३४५६७८९".indexOf(d));
    });
    s = s.replace(/[\s:]+/g, ".").replace(/\.+/g, ".")
         .replace(/^\.|\.$/g, "");
    return /^[0-9]{1,4}(\.[0-9]{1,4}){0,2}$/.test(s) ? s : "";
  }
  function verseNums() {
    var out = [];
    document.querySelectorAll("#bookReader.open .verseItem .vNum")
      .forEach(function (n) {
        var t = (n.textContent || "").trim();
        if (/^[0-9]{1,4}(\.[0-9]{1,4}){0,2}$/.test(t)) out.push(t);
      });
    return out;
  }
  function prefixOf(ref) {
    var p = String(ref).split(".");
    return p.length > 1 ? p.slice(0, -1).join(".") : "";
  }
  function expand(ref) {
    if (ref.indexOf(".") > -1) return ref;
    var nums = verseNums();
    if (!nums.length) return ref;
    var pre = prefixOf(nums[0]);
    return pre ? pre + "." + ref : ref;
  }
  function findVerse(ref) {
    var items = document.querySelectorAll("#bookReader.open .verseItem");
    for (var i = 0; i < items.length; i++) {
      var n = items[i].querySelector(".vNum");
      if (n && n.textContent.trim() === ref) return items[i];
    }
    return null;
  }
  function flash(el) {
    el.classList.add("dgGoVerseFlash");
    try { el.scrollIntoView({ block: "start", behavior: "smooth" }); }
    catch (e) { el.scrollIntoView(); }
    setTimeout(function () { el.classList.remove("dgGoVerseFlash"); }, 4000);
  }
  /* After the jump engine has had its moment, make sure the verse
     is on the visible page: in the same chapter it may sit on a
     hidden page, so turn pages toward it with the normal buttons. */
  function reveal(ref, tries) {
    tries = tries || 0;
    var el = findVerse(ref);
    if (el && !el.classList.contains("dgPgHide")) { flash(el); return true; }
    if (el && el.classList.contains("dgPgHide")) {
      var items = Array.prototype.slice.call(
        document.querySelectorAll("#bookReader.open .verseItem"));
      var at = items.indexOf(el);
      var vis = items.filter(function (x) {
        return !x.classList.contains("dgPgHide");
      });
      var dir = 1;
      if (vis.length && at < items.indexOf(vis[0])) dir = -1;
      var foot = document.querySelector("#bookReader.open .dgPageFoot");
      var btn = foot ? foot.querySelector(dir > 0 ? ".dgPgNext" : ".dgPgPrev")
                     : null;
      /* Turn synchronously, like the go-to-page jump, so the
         "Back to page x" watcher sees one jump from where the
         reader was, not a trail of intermediate pages. */
      var guard = 0;
      while (btn && !btn.disabled && guard++ < 500) {
        btn.click();
        var now = findVerse(ref);
        if (!now) break;
        if (!now.classList.contains("dgPgHide")) { flash(now); return true; }
      }
      return false;
    }
    if (tries < 40) {
      setTimeout(function () { reveal(ref, tries + 1); }, 150);
      return true;
    }
    return false;
  }
  function go(raw) {
    var ref = normalize(raw);
    if (!ref) {
      toast(L("Type a verse reference like 2.47.",
              "2.47 जैसा श्लोक-संदर्भ लिखें।"));
      return false;
    }
    ref = expand(ref);
    var nums = verseNums();
    var here = nums.length ? prefixOf(nums[0]) : "";
    if (here && prefixOf(ref) === here && !findVerse(ref)) {
      toast(L("Verse " + ref + " is not in this chapter.",
              "श्लोक " + ref + " इस अध्याय में नहीं है।"));
      return false;
    }
    var bookId = (typeof curBook !== "undefined" && curBook)
      ? curBook.id : "";
    if (!bookId || typeof window.dgGoVerseRef !== "function") return false;
    closeSheet();
    dgGoVerseRef(bookId, ref);
    setTimeout(function () { reveal(ref, 0); }, 350);
    return true;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgGoVerseBtn{min-width:44px;min-height:44px;border:0;" +
    "background:transparent;color:#C5A15A;cursor:pointer;" +
    "font-family:Georgia,serif;font-size:.98rem;font-weight:700;" +
    "letter-spacing:.02em;padding:0 4px}" +
    ".verseItem.dgGoVerseFlash{outline:3px solid #C5A15A;" +
    "outline-offset:4px;border-radius:12px;" +
    "transition:outline-color 1.2s ease}" +
    ".dgGoVerseSheet{position:fixed;inset:0;z-index:96;background:#0009;" +
    "display:flex;align-items:flex-end;justify-content:center}" +
    ".dgGoVerseSheet[hidden]{display:none!important}" +
    ".dgGoVerseCard{background:var(--paper,#fffdf5);color:var(--ink,#222);" +
    "width:min(560px,100vw);border-radius:18px 18px 0 0;" +
    "padding:18px 18px calc(18px + env(safe-area-inset-bottom))}" +
    ".dgGoVerseCard h3{margin:0 0 4px;font-family:Georgia,serif}" +
    ".dgGoVerseCard p{margin:0 0 12px;opacity:.75;font-size:.92rem}" +
    ".dgGoVerseRow{display:flex;gap:8px}" +
    ".dgGoVerseRow input{flex:1;min-height:48px;padding:8px 14px;" +
    "font:inherit;font-size:1.1rem;text-align:center;" +
    "border:1px solid #C5A15A;border-radius:12px;" +
    "background:transparent;color:inherit}" +
    ".dgGoVerseGo{min-width:72px;min-height:48px;border:0;" +
    "border-radius:12px;background:#173D2C;color:#f7f1de;" +
    "font:inherit;font-weight:700;cursor:pointer}" +
    ".dgGoVerseClose{width:100%;min-height:48px;margin-top:10px;" +
    "border:1px solid #C5A15A;border-radius:12px;background:transparent;" +
    "color:inherit;font:inherit;cursor:pointer}" +
    "@media print{.dgGoVerseBtn,.dgGoVerseSheet{display:none!important}}";
  document.head.appendChild(css);
  var sheet = document.createElement("div");
  sheet.className = "dgGoVerseSheet";
  sheet.id = "dgGoVerseSheet";
  sheet.hidden = true;
  document.body.appendChild(sheet);
  function closeSheet() { sheet.hidden = true; }
  function openSheet() {
    var nums = verseNums();
    var example = nums.length > 1 ? nums[1] : (nums[0] || "2.47");
    sheet.innerHTML = '<div class="dgGoVerseCard" role="dialog" ' +
      'aria-modal="true" aria-label="' +
      esc(L("Go to verse", "श्लोक पर जाएँ")) + '">' +
      "<h3>" + esc(L("Go to verse", "श्लोक पर जाएँ")) + "</h3>" +
      "<p>" + esc(L(
        "Type the verse reference — for example " + example +
        ". Just the verse number also works for this chapter.",
        "श्लोक-संदर्भ लिखें — जैसे " + example +
        "। इस अध्याय के लिए केवल श्लोक-संख्या भी चलेगी।")) + "</p>" +
      '<div class="dgGoVerseRow">' +
      '<input id="dgGoVerseInput" type="text" inputmode="decimal" ' +
      'autocomplete="off" placeholder="' + esc(example) + '" ' +
      'aria-label="' + esc(L("Verse reference", "श्लोक-संदर्भ")) + '">' +
      '<button type="button" class="dgGoVerseGo">' +
      esc(L("Go", "जाएँ")) + "</button></div>" +
      '<button type="button" class="dgGoVerseClose">' +
      esc(L("Close", "बंद करें")) + "</button></div>";
    sheet.hidden = false;
    var input = sheet.querySelector("#dgGoVerseInput");
    sheet.querySelector(".dgGoVerseGo").addEventListener("click",
      function () { go(input.value); });
    sheet.querySelector(".dgGoVerseClose").addEventListener("click",
      closeSheet);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); go(input.value); }
      else if (e.key === "Escape") { e.preventDefault(); closeSheet(); }
    });
    input.focus();
  }
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) closeSheet();
  });
  function refresh() {
    var top = document.querySelector(".dgReaderTop");
    if (!top) return;
    var btn = top.querySelector(".dgGoVerseBtn");
    if (!verseNums().length) {
      if (btn) btn.remove();
      if (!sheet.hidden) closeSheet();
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgGoVerseBtn";
      btn.textContent = "2.47";
      btn.addEventListener("click", openSheet);
      var toc = top.querySelector(".dgTopToc");
      if (toc) top.insertBefore(btn, toc); else top.appendChild(btn);
    }
    btn.setAttribute("aria-label", L("Go to verse", "श्लोक पर जाएँ"));
    btn.title = L("Go to verse", "श्लोक पर जाएँ");
  }
  setInterval(refresh, 600);
  setTimeout(refresh, 500);
  window.dgGoVerseDebug = {
    normalize: normalize, expand: expand, go: go,
    openSheet: openSheet, closeSheet: closeSheet, refresh: refresh,
    findVerse: findVerse, verseNums: verseNums
  };
})();

/* ---------- Aushadhi: test yourself, calm self-check ----------

   Research: Dravyaguna study apps (Dravyaguna Hero's, Play Store
   listing searched 2026-12-18) pair the herb encyclopedia with a
   quiz mode — questions on botanical name, family and the
   rasa-panchaka, with instant feedback — because recall practice
   is how students actually memorise dravyaguna. Gurukul already
   had "mark as studied" (z94) but no way to check that recall.
   This guarded module adds one quiet "Test yourself" button
   beside Random aushadhi. One question at a time, four options,
   gentle instant feedback and a route into the full entry; no
   score, no timer, no streak — Gurukul calm, not a game. When
   the reader has marked herbs as studied, questions are drawn
   from those first, so it works as revision. Questions use only
   identity and rasa-panchaka fields already shown in each entry
   (botanical name, family, virya, primary rasa, name); toxic
   entries are never quizzed, and no dosage, preparation or
   treatment claim is ever asked or shown. Nothing is stored. */
(function () {
  "use strict";
  if (window.__dgHerbQuiz) return;
  window.__dgHerbQuiz = true;
  var cur = null; /* {i, type, options:[], answer, picked} */
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, hn) { return hi() ? hn : en; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function herbs() {
    return (typeof HERBS !== "undefined" && HERBS && HERBS.length)
      ? HERBS : [];
  }
  function studiedNames() {
    try {
      var raw = localStorage.getItem("dgHerbStudiedV1");
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function pool() {
    var all = herbs(), out = [], studied = studiedNames();
    var i, h;
    for (i = 0; i < all.length; i++) {
      h = all[i];
      if (h && !h.toxic && h.n && h.s && h.fam) out.push(i);
    }
    if (studied.length) {
      var mine = out.filter(function (j) {
        return studied.indexOf(all[j].n) >= 0;
      });
      if (mine.length >= 1) return { ids: mine, revision: true };
    }
    return { ids: out, revision: false };
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  var TYPES = ["botanical", "family", "virya", "rasa", "name"];
  function fieldOf(h, type) {
    if (type === "botanical") return h.s || "";
    if (type === "family") return h.fam || "";
    if (type === "virya") return h.virya || "";
    if (type === "rasa") return (h.rasa || "").split(",")[0].trim();
    return h.n || "";
  }
  function questionText(h, type) {
    var name = h.n + (h.hi ? " (" + h.hi.split("/")[0].trim() + ")" : "");
    if (type === "botanical") return L(
      "What is the botanical name of " + name + "?",
      name + " का वानस्पतिक नाम क्या है?");
    if (type === "family") return L(
      name + " belongs to which plant family?",
      name + " किस वनस्पति कुल से है?");
    if (type === "virya") return L(
      "What is the virya of " + name + "?",
      name + " का वीर्य क्या है?");
    if (type === "rasa") return L(
      "What is the primary rasa of " + name + "?",
      name + " का प्रमुख रस क्या है?");
    return L(
      h.s + " — which aushadhi is this?",
      h.s + " — यह कौन-सी औषधि है?");
  }
  function make(forceIdx, forceType) {
    var p = pool();
    if (!p.ids.length) return null;
    var all = herbs();
    var idx = (typeof forceIdx === "number" && all[forceIdx] &&
      !all[forceIdx].toxic)
      ? forceIdx
      : p.ids[Math.floor(Math.random() * p.ids.length)];
    var h = all[idx];
    var type = TYPES.indexOf(forceType) >= 0 ? forceType
      : TYPES[Math.floor(Math.random() * TYPES.length)];
    var answer = fieldOf(h, type);
    if (!answer) { type = "botanical"; answer = h.s; }
    var seen = {}, distract = [];
    shuffle(all.map(function (x, j) { return j; })).forEach(function (j) {
      var v = fieldOf(all[j], type);
      if (v && v !== answer && !seen[v] && distract.length < 3) {
        seen[v] = true; distract.push(v);
      }
    });
    if (distract.length < 3) return null;
    cur = {
      i: idx, type: type, answer: answer, picked: null,
      revision: p.revision,
      question: questionText(h, type),
      options: shuffle([answer].concat(distract))
    };
    return cur;
  }
  var sheet = null;
  function ensureSheet() {
    if (sheet) return sheet;
    var css = document.createElement("style");
    css.textContent =
      ".dgHerbQuizSheet{position:fixed;inset:0;z-index:96;" +
      "background:#0009;display:flex;align-items:flex-end;" +
      "justify-content:center}" +
      ".dgHerbQuizSheet[hidden]{display:none!important}" +
      ".dgHerbQuizCard{background:var(--paper,#fffdf5);" +
      "color:var(--ink,#222);width:min(560px,100vw);" +
      "max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;" +
      "padding:18px 18px calc(18px + env(safe-area-inset-bottom))}" +
      ".dgHerbQuizCard h3{margin:0 0 4px;font-family:Georgia,serif}" +
      ".dgHerbQuizSub{margin:0 0 12px;opacity:.75;font-size:.92rem}" +
      ".dgHerbQuizQ{font-size:1.08rem;font-weight:700;margin:0 0 12px}" +
      ".dgHerbQuizOpt{display:block;width:100%;min-height:48px;" +
      "text-align:left;padding:10px 14px;margin:0 0 8px;" +
      "border:1px solid #C5A15A;border-radius:12px;" +
      "background:transparent;color:inherit;font:inherit;cursor:pointer}" +
      ".dgHerbQuizOpt.right{background:#173D2C;color:#f7f1de;" +
      "border-color:#173D2C}" +
      ".dgHerbQuizOpt.wrong{border-color:#b3261e;color:#b3261e}" +
      ".dgHerbQuizFeed{margin:6px 0 12px;font-size:.95rem}" +
      ".dgHerbQuizRow{display:flex;gap:8px;flex-wrap:wrap}" +
      ".dgHerbQuizRow button{flex:1;min-height:48px;" +
      "border-radius:12px;font:inherit;font-weight:700;cursor:pointer}" +
      ".dgHerbQuizNext{border:0;background:#173D2C;color:#f7f1de}" +
      ".dgHerbQuizGhost{border:1px solid #C5A15A;" +
      "background:transparent;color:inherit}" +
      "@media print{.dgHerbQuizSheet,#dgHerbQuiz{display:none!important}}";
    document.head.appendChild(css);
    sheet = document.createElement("div");
    sheet.className = "dgHerbQuizSheet";
    sheet.id = "dgHerbQuizSheet";
    sheet.hidden = true;
    document.body.appendChild(sheet);
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) close();
    });
    return sheet;
  }
  function render() {
    if (!cur) return;
    var h = herbs()[cur.i];
    var opts = cur.options.map(function (o) {
      var cls = "dgHerbQuizOpt";
      if (cur.picked != null) {
        if (o === cur.answer) cls += " right";
        else if (o === cur.picked) cls += " wrong";
      }
      return '<button type="button" class="' + cls + '" data-opt="' +
        esc(o) + '"' + (cur.picked != null ? " disabled" : "") +
        ">" + esc(o) + "</button>";
    }).join("");
    var feed = "";
    if (cur.picked != null) {
      feed = '<p class="dgHerbQuizFeed" aria-live="polite">' +
        (cur.picked === cur.answer
          ? esc(L("Correct. ", "सही। "))
          : esc(L("Not quite — the answer is " + cur.answer + ". ",
              "पूरी तरह नहीं — उत्तर " + cur.answer + " है। "))) +
        esc(h.n + " · " + h.s + " · " + h.fam) + "</p>";
    }
    ensureSheet().innerHTML =
      '<div class="dgHerbQuizCard" role="dialog" aria-modal="true" ' +
      'aria-label="' + esc(L("Test yourself", "स्वयं जाँचें")) + '">' +
      "<h3>" + esc(L("Test yourself", "स्वयं जाँचें")) + "</h3>" +
      '<p class="dgHerbQuizSub">' + esc(cur.revision
        ? L("Revision from the aushadhis you marked as studied. " +
            "No score, no hurry.",
            "आपकी अध्ययन की हुई औषधियों से दोहराव। " +
            "कोई अंक नहीं, कोई जल्दी नहीं।")
        : L("One gentle question from the encyclopedia. " +
            "No score, no hurry.",
            "विश्वकोश से एक सहज प्रश्न। कोई अंक नहीं, कोई जल्दी नहीं।")) +
      "</p>" +
      '<p class="dgHerbQuizQ">' + esc(cur.question) + "</p>" +
      opts + feed +
      '<div class="dgHerbQuizRow">' +
      (cur.picked != null
        ? '<button type="button" class="dgHerbQuizNext" ' +
          'id="dgHerbQuizNext">' +
          esc(L("Next question", "अगला प्रश्न")) + "</button>" +
          '<button type="button" class="dgHerbQuizGhost" ' +
          'id="dgHerbQuizOpen">' +
          esc(L("Open entry", "प्रविष्टि खोलें")) + "</button>"
        : "") +
      '<button type="button" class="dgHerbQuizGhost" ' +
      'id="dgHerbQuizClose">' + esc(L("Close", "बंद करें")) +
      "</button></div></div>";
    sheet.querySelectorAll(".dgHerbQuizOpt").forEach(function (b) {
      b.addEventListener("click", function () {
        if (cur.picked != null) return;
        cur.picked = b.getAttribute("data-opt");
        render();
      });
    });
    var next = sheet.querySelector("#dgHerbQuizNext");
    if (next) next.addEventListener("click", function () {
      make(); render();
    });
    var open = sheet.querySelector("#dgHerbQuizOpen");
    if (open) open.addEventListener("click", function () {
      var i = cur.i; close();
      if (typeof openHerb === "function") openHerb(i);
    });
    sheet.querySelector("#dgHerbQuizClose")
      .addEventListener("click", close);
  }
  function open() {
    if (!make()) return false;
    ensureSheet().hidden = false;
    render();
    return true;
  }
  function close() { if (sheet) sheet.hidden = true; }
  function inject() {
    var row = document.getElementById("dgHerbRandomRow");
    if (!row) {
      var alpha = document.getElementById("herbAlpha");
      if (!alpha || !alpha.parentNode) return;
      row = document.createElement("div");
      row.style.cssText = "margin:2px 0 4px";
      alpha.parentNode.insertBefore(row, alpha.nextSibling);
    }
    var btn = document.getElementById("dgHerbQuiz");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbQuiz";
      btn.className = "dgHerbChip";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;margin-left:8px;" +
        "border-radius:999px;border:1px solid #C5A15A;" +
        "background:transparent;color:var(--ink,#222);" +
        "font-weight:700;cursor:pointer";
      btn.addEventListener("click", open);
      row.appendChild(btn);
    }
    var label = L("✎ Test yourself", "✎ स्वयं जाँचें");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-label", L(
      "Answer one gentle question about an aushadhi",
      "किसी औषधि पर एक सहज प्रश्न का उत्तर दें"));
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbQuizDebug = {
    make: make, open: open, close: close, inject: inject,
    pool: pool, state: function () { return cur; }
  };
})();

/* ---------- Books: find in this chapter (z99) ----------
   Research: Kindle and Google Play Books both put a search icon
   in the reader toolbar — type a word or phrase, see a list of
   results, tap one to land on that page (searched this run).
   The Gurukul reader had go-to-verse (z96) and global search,
   but no way to find a half-remembered line inside the chapter
   already open. This guarded module adds one quiet magnifier
   button in the reader top bar: it searches the open chapter's
   own text (Sanskrit, transliteration, Hindi and English as
   shown), folds case and diacritics so "karma" also finds
   "karma" with marks, lists calm snippets with the verse
   reference where there is one, and a tap turns pages
   synchronously to the match and flashes it — the same jump
   behaviour as go-to-verse, so the "Back to page x" chip sees
   one jump. It says honestly that it searches this chapter
   only. Nothing is stored; no book text is touched. */
(function () {
  "use strict";
  if (window.__dgFindChapter) return;
  window.__dgFindChapter = true;
  var MAX = 30;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fold(s) {
    return String(s == null ? "" : s).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function items() {
    var verses = document.querySelectorAll(
      "#bookReader.open .verseItem");
    if (verses.length) return Array.prototype.slice.call(verses);
    var pageIn = document.querySelector(
      "#bookReader.open #bookPage .pageIn");
    if (!pageIn || pageIn.classList.contains("coverPage")) return [];
    return Array.prototype.slice.call(pageIn.children).filter(
      function (el) {
        return !el.matches(".tag,h3,.dev,.pageNav,.progress,.note," +
          ".gitaTools,.searchRes,.verseNav,.dgPageFoot");
      });
  }
  function search(raw) {
    var q = fold(raw);
    if (q.length < 2) return { q: q, hits: [] };
    var hits = [];
    items().forEach(function (el) {
      if (hits.length >= MAX) return;
      var text = (el.textContent || "").replace(/\s+/g, " ").trim();
      var at = fold(text).indexOf(q);
      if (at < 0) return;
      var start = Math.max(0, at - 42);
      var snip = (start > 0 ? "…" : "") +
        text.slice(start, at + q.length + 58) +
        (at + q.length + 58 < text.length ? "…" : "");
      var num = el.querySelector ? el.querySelector(".vNum") : null;
      hits.push({ el: el, ref: num ? num.textContent.trim() : "",
                  snip: snip });
    });
    return { q: q, hits: hits };
  }
  function reveal(el) {
    if (!el) return false;
    if (!el.classList.contains("dgPgHide")) { flash(el); return true; }
    var all = items();
    var at = all.indexOf(el);
    var vis = all.filter(function (x) {
      return !x.classList.contains("dgPgHide");
    });
    var dir = 1;
    if (vis.length && at < all.indexOf(vis[0])) dir = -1;
    var foot = document.querySelector("#bookReader.open .dgPageFoot");
    var btn = foot ? foot.querySelector(
      dir > 0 ? ".dgPgNext" : ".dgPgPrev") : null;
    var guard = 0;
    while (btn && !btn.disabled && guard++ < 500) {
      btn.click();
      if (!el.classList.contains("dgPgHide")) { flash(el); return true; }
    }
    return false;
  }
  function flash(el) {
    el.classList.add("dgGoVerseFlash");
    try { el.scrollIntoView({ block: "start", behavior: "smooth" }); }
    catch (e) { el.scrollIntoView(); }
    setTimeout(function () {
      el.classList.remove("dgGoVerseFlash");
    }, 4000);
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgFindBtn{min-width:44px;min-height:44px;border:0;" +
    "background:transparent;color:#C5A15A;cursor:pointer;" +
    "font-size:1.05rem;padding:0 4px}" +
    ".dgFindSheet{position:fixed;inset:0;z-index:96;background:#0009;" +
    "display:flex;align-items:flex-end;justify-content:center}" +
    ".dgFindSheet[hidden]{display:none!important}" +
    ".dgFindCard{background:var(--paper,#fffdf5);color:var(--ink,#222);" +
    "width:min(560px,100vw);max-height:80vh;overflow:auto;" +
    "border-radius:18px 18px 0 0;" +
    "padding:18px 18px calc(18px + env(safe-area-inset-bottom))}" +
    ".dgFindCard h3{margin:0 0 4px;font-family:Georgia,serif}" +
    ".dgFindCard p{margin:0 0 12px;opacity:.75;font-size:.92rem}" +
    ".dgFindRow{display:flex;gap:8px}" +
    ".dgFindRow input{flex:1;min-height:48px;padding:8px 14px;" +
    "font:inherit;font-size:1.05rem;border:1px solid #C5A15A;" +
    "border-radius:12px;background:transparent;color:inherit}" +
    ".dgFindGo{min-width:72px;min-height:48px;border:0;" +
    "border-radius:12px;background:#173D2C;color:#f7f1de;" +
    "font:inherit;font-weight:700;cursor:pointer}" +
    ".dgFindHit{display:block;width:100%;text-align:left;" +
    "min-height:48px;margin:6px 0;padding:10px 14px;" +
    "border:1px solid #C5A15A;border-radius:12px;" +
    "background:transparent;color:inherit;cursor:pointer;font:inherit}" +
    ".dgFindHit b{color:#8a6d2f;margin-right:8px}" +
    ".dgFindClose{width:100%;min-height:48px;margin-top:10px;" +
    "border:1px solid #C5A15A;border-radius:12px;" +
    "background:transparent;color:inherit;font:inherit;cursor:pointer}" +
    "@media print{.dgFindBtn,.dgFindSheet{display:none!important}}";
  document.head.appendChild(css);
  var sheet = document.createElement("div");
  sheet.className = "dgFindSheet";
  sheet.id = "dgFindSheet";
  sheet.hidden = true;
  document.body.appendChild(sheet);
  function closeSheet() { sheet.hidden = true; }
  function run() {
    var input = sheet.querySelector("#dgFindInput");
    var box = sheet.querySelector("#dgFindResults");
    if (!input || !box) return;
    var res = search(input.value);
    if (res.q.length < 2) {
      box.innerHTML = "<p>" + esc(L(
        "Type at least two letters to search this chapter.",
        "इस अध्याय में खोजने के लिए कम से कम दो अक्षर लिखें।")) + "</p>";
      return;
    }
    if (!res.hits.length) {
      box.innerHTML = "<p>" + esc(L(
        "Not found in this chapter. Try another word, or use the " +
        "main search for the whole library.",
        "इस अध्याय में नहीं मिला। दूसरा शब्द आज़माएँ, या पूरे " +
        "पुस्तकालय के लिए मुख्य खोज का उपयोग करें।")) + "</p>";
      return;
    }
    box.innerHTML = res.hits.map(function (h, i) {
      return '<button type="button" class="dgFindHit" ' +
        'data-dg-find-hit="' + i + '">' +
        (h.ref ? "<b>" + esc(h.ref) + "</b>" : "") +
        esc(h.snip) + "</button>";
    }).join("");
    box.querySelectorAll("[data-dg-find-hit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var h = res.hits[parseInt(
          btn.getAttribute("data-dg-find-hit"), 10)];
        closeSheet();
        if (h) reveal(h.el);
      });
    });
  }
  function openSheet() {
    sheet.innerHTML = '<div class="dgFindCard" role="dialog" ' +
      'aria-modal="true" aria-label="' +
      esc(L("Find in this chapter", "इस अध्याय में खोजें")) + '">' +
      "<h3>" + esc(L("Find in this chapter",
                     "इस अध्याय में खोजें")) + "</h3>" +
      "<p>" + esc(L(
        "Searches the chapter open now — Sanskrit, Hindi and " +
        "English as shown. Tap a result to go to that page.",
        "अभी खुले अध्याय में खोजता है — संस्कृत, हिन्दी और " +
        "अंग्रेज़ी जैसे दिख रहे हैं। परिणाम पर टैप करें — वही " +
        "पृष्ठ खुलेगा।")) + "</p>" +
      '<div class="dgFindRow">' +
      '<input id="dgFindInput" type="search" autocomplete="off" ' +
      'placeholder="' + esc(L("A word or phrase…",
                              "कोई शब्द या वाक्यांश…")) + '" ' +
      'aria-label="' + esc(L("Search this chapter",
                             "इस अध्याय में खोजें")) + '">' +
      '<button type="button" class="dgFindGo">' +
      esc(L("Find", "खोजें")) + "</button></div>" +
      '<div id="dgFindResults" style="margin-top:10px"></div>' +
      '<button type="button" class="dgFindClose">' +
      esc(L("Close", "बंद करें")) + "</button></div>";
    sheet.hidden = false;
    var input = sheet.querySelector("#dgFindInput");
    sheet.querySelector(".dgFindGo").addEventListener("click", run);
    sheet.querySelector(".dgFindClose").addEventListener(
      "click", closeSheet);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); run(); }
      else if (e.key === "Escape") { e.preventDefault(); closeSheet(); }
    });
    input.focus();
  }
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) closeSheet();
  });
  function refresh() {
    var top = document.querySelector(".dgReaderTop");
    if (!top) return;
    var btn = top.querySelector(".dgFindBtn");
    if (!items().length) {
      if (btn) btn.remove();
      if (!sheet.hidden) closeSheet();
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgFindBtn";
      btn.textContent = "🔍";
      btn.addEventListener("click", openSheet);
      var toc = top.querySelector(".dgTopToc");
      if (toc) top.insertBefore(btn, toc); else top.appendChild(btn);
    }
    btn.setAttribute("aria-label",
      L("Find in this chapter", "इस अध्याय में खोजें"));
    btn.title = L("Find in this chapter", "इस अध्याय में खोजें");
  }
  setInterval(refresh, 600);
  setTimeout(refresh, 500);
  window.dgFindChapterDebug = {
    fold: fold, search: search, reveal: reveal, items: items,
    openSheet: openSheet, closeSheet: closeSheet, refresh: refresh
  };
})();

/* ---------- Aushadhi: hide poisonous while browsing (z100) ----------
   Research: plant databases such as Plants For A Future treat
   known hazards as a first-class browse property, so a reader
   can keep poisonous plants out of a casual browse (searched
   this run). Gurukul already marks poisonous entries clearly,
   but a teacher or parent browsing with children had no way to
   keep them off the shelf. This guarded module adds one quiet
   session-only pill, "Hide poisonous / विषैली छिपाएँ", beside
   the alphabetical index: while it is on, entries flagged toxic
   leave the grid; turning it off, or Clear filters, brings them
   back with their POISONOUS warnings exactly as before. It is
   off by default and never stored, so nothing is hidden by a
   forgotten setting. No entry text, safety note or warning is
   touched, no counts are shown, and no dosage or treatment
   claim is made — educational only. Hiding a card is not a
   claim that the remaining plants are safe to use; every entry
   keeps its own safety note. */
(function () {
  "use strict";
  if (window.__dgHerbHideToxic) return;
  window.__dgHerbHideToxic = true;
  var hideToxic = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function styleOnce() {
    if (document.getElementById("dgHerbHideToxicStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbHideToxicStyle";
    st.textContent =
      ".dgHerbHideToxicPill{min-height:44px;padding:8px 16px;" +
      "border-radius:999px;border:1px solid #C5A15A;background:transparent;" +
      "color:var(--ink,#222);font-weight:700;cursor:pointer;" +
      "margin:10px 8px 2px 0}" +
      ".dgHerbHideToxicPill[aria-pressed=\"true\"]{background:#173D2C;" +
      "color:#f7f1de}" +
      ".dgHerbHideToxicPill:focus-visible{outline:3px solid #c5a15a88;" +
      "outline-offset:2px}" +
      "@media print{.dgHerbHideToxicPill{display:none!important}}";
    document.head.appendChild(st);
  }
  function paintPill() {
    var alpha = document.getElementById("herbAlpha");
    if (!alpha || !alpha.parentNode) return;
    styleOnce();
    var pill = document.getElementById("dgHerbHideToxicPill");
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.id = "dgHerbHideToxicPill";
      pill.className = "dgHerbHideToxicPill";
      pill.addEventListener("click", function () {
        hideToxic = !hideToxic;
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
        paintPill();
      });
      alpha.parentNode.insertBefore(pill, alpha);
    }
    pill.textContent = hideToxic
      ? A("✓ Poisonous hidden", "✓ विषैली छिपी हैं")
      : A("Hide poisonous", "विषैली छिपाएँ");
    pill.setAttribute("aria-pressed", hideToxic ? "true" : "false");
    pill.setAttribute("aria-label", hideToxic
      ? A("Poisonous aushadhis are hidden from this list. " +
          "Tap to show them again, with their warnings.",
          "विषैली औषधियाँ इस सूची से छिपी हैं। " +
          "चेतावनी सहित फिर दिखाने के लिए दबाएँ।")
      : A("Hide poisonous aushadhis from this list while browsing",
          "देखते समय विषैली औषधियों को इस सूची से छिपाएँ"));
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgHideToxic) {
    var _herbSortedTx = herbSorted;
    herbSorted = function () {
      var list = _herbSortedTx.apply(this, arguments);
      if (!hideToxic) return list;
      return list.filter(function (x) { return x.h && !x.h.toxic; });
    };
    herbSorted.__dgHideToxic = true;
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgHideToxic) {
    var _renderHerbsTx = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbsTx.apply(this, arguments);
      try { paintPill(); } catch (e) {}
      return r;
    };
    renderHerbs.__dgHideToxic = true;
  }
  var clear = document.getElementById("herbClear");
  if (clear && !clear.dataset.dgHideToxicBound) {
    clear.dataset.dgHideToxicBound = "1";
    clear.addEventListener("click", function () {
      if (!hideToxic) return;
      hideToxic = false;
      if (typeof renderHerbs === "function") renderHerbs();
      paintPill();
    });
  }
  setInterval(function () { try { paintPill(); } catch (e) {} }, 1200);
  window.dgHerbHideToxicDebug = {
    paintPill: paintPill,
    hideToxic: function () { return hideToxic; }
  };
})();

/* ---------- Books: tap the page edge to turn (z103) ----------
   Research: Google Play Books and Kindle turn the page when the
   reader taps the side of the page, so one thumb can keep reading
   without reaching for the bottom bar (searched this run). The
   Gurukul reader already had Prev/Next in the fixed bar, the page
   foot and arrow keys, but no tap-to-turn. This guarded module
   adds it on the outer 12% of the open paged page only: left edge
   goes back, right edge goes forward, through the existing page
   foot buttons, so voice stopping, saved place, chapter turning
   and the "Back to page x" chip all behave exactly as before.
   Taps on buttons, links, inputs or verse tools never turn, a
   text selection never turns, and the middle of the page is
   untouched. Faint edge chevrons hint at it. Nothing is stored;
   no book text is touched. */
(function () {
  "use strict";
  if (window.__dgTapEdgeTurn) return;
  window.__dgTapEdgeTurn = true;
  var EDGE = 0.12;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function zoneFor(x, width) {
    if (!width || width <= 0) return 0;
    if (x < width * EDGE) return -1;
    if (x > width * (1 - EDGE)) return 1;
    return 0;
  }
  function pageIn() {
    return document.querySelector(
      "#bookReader.open #bookPage .pageIn.dgPaged");
  }
  function turn(dir) {
    var page = pageIn();
    if (!page) return false;
    var btn = page.querySelector(
      dir > 0 ? ".dgPageFoot .dgPgNext" : ".dgPageFoot .dgPgPrev");
    if (!btn || btn.disabled) return false;
    btn.click();
    return true;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgEdgeHint{position:absolute;top:50%;transform:translateY(-50%);" +
    "color:#C5A15A;opacity:.38;font-size:1.5rem;line-height:1;" +
    "pointer-events:none;user-select:none;z-index:2}" +
    ".dgEdgeHintL{left:3px}.dgEdgeHintR{right:3px}" +
    "@media print{.dgEdgeHint{display:none!important}}";
  document.head.appendChild(css);
  function refresh() {
    var page = pageIn();
    if (!page) return;
    if (getComputedStyle(page).position === "static") {
      page.style.position = "relative";
    }
    [["dgEdgeHint dgEdgeHintL", "‹",
      L("Tap the left edge for the previous page",
        "पिछले पृष्ठ के लिए बाएँ किनारे पर टैप करें")],
     ["dgEdgeHint dgEdgeHintR", "›",
      L("Tap the right edge for the next page",
        "अगले पृष्ठ के लिए दाएँ किनारे पर टैप करें")]].forEach(
      function (spec) {
        var cls = spec[0].split(" ")[1];
        var el = page.querySelector("." + cls);
        if (!el) {
          el = document.createElement("span");
          el.className = spec[0];
          el.setAttribute("aria-hidden", "true");
          el.textContent = spec[1];
          page.appendChild(el);
        }
        el.title = spec[2];
      });
  }
  document.addEventListener("click", function (e) {
    var page = pageIn();
    if (!page || !page.contains(e.target)) return;
    if (e.target.closest &&
        e.target.closest("button,a,input,select,textarea," +
          "[role='button'],.dgPageFoot,.gitaTools,.verseNav," +
          ".pageNav,.searchRes")) return;
    var sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed && String(sel).trim()) return;
    var rect = page.getBoundingClientRect();
    var dir = zoneFor(e.clientX - rect.left, rect.width);
    if (dir && turn(dir)) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  setInterval(refresh, 700);
  setTimeout(refresh, 500);
  window.dgTapEdgeDebug = {
    zoneFor: zoneFor, turn: turn, refresh: refresh, EDGE: EDGE
  };
})();

/* ---------- Aushadhi: revision flashcards (z104) ----------

   Research: Anki and Quizlet build revision on active recall —
   a question on the front of the card, a flip to check the
   answer, then an honest self-grade, with missed cards
   returning sooner than known ones (searched this run).
   Gurukul already had "mark as studied" (z94) and a one-
   question self-check (z97), but no calm way to walk through
   a whole deck and recall each aushadhi in turn. This guarded
   module adds one quiet "Revision cards" button beside Test
   yourself: the front shows only the name and a prompt to
   recall, a tap (or Space) flips to the botanical name,
   family and rasa-panchaka already shown in the entry, and
   the reader grades themselves — "Still learning" sends the
   card to the end of this session's queue so it returns,
   "I knew it" lets it rest. No score, timer, streak or count
   is shown — Gurukul calm, not a game. Herbs marked studied
   form the deck first, so it works as revision; otherwise the
   whole encyclopedia is the deck, shuffled for the session.
   Toxic entries are never in the deck, and no dosage,
   preparation or treatment claim is ever shown — educational
   only. Session-only state; nothing new is stored and saved
   data is untouched. */
(function () {
  "use strict";
  if (window.__dgHerbFlash) return;
  window.__dgHerbFlash = true;
  var queue = [];      /* herb indices, session only */
  var pos = 0;
  var flipped = false;
  var revision = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, hn) { return hi() ? hn : en; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function herbs() {
    return (typeof HERBS !== "undefined" && HERBS && HERBS.length)
      ? HERBS : [];
  }
  function studiedNames() {
    try {
      var raw = localStorage.getItem("dgHerbStudiedV1");
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function buildDeck() {
    var all = herbs(), out = [], studied = studiedNames(), i, h;
    for (i = 0; i < all.length; i++) {
      h = all[i];
      if (h && !h.toxic && h.n && h.s) out.push(i);
    }
    revision = false;
    if (studied.length) {
      var mine = out.filter(function (j) {
        return studied.indexOf(all[j].n) >= 0;
      });
      if (mine.length >= 1) { out = mine; revision = true; }
    }
    return shuffle(out.slice());
  }
  function doshaWords(d) {
    var map = { V: ["Vata", "वात"], P: ["Pitta", "पित्त"],
      K: ["Kapha", "कफ"] };
    return String(d || "").split("").map(function (c) {
      return map[c] ? (hi() ? map[c][1] : map[c][0]) : "";
    }).filter(Boolean).join(", ");
  }
  function backRows(h) {
    var rows = [];
    if (h.s) rows.push([L("Botanical name", "वानस्पतिक नाम"), h.s]);
    if (h.fam) rows.push([L("Family", "कुल"), h.fam]);
    if (h.rasa) rows.push([L("Rasa", "रस"), h.rasa]);
    if (h.guna) rows.push([L("Guna", "गुण"), h.guna]);
    if (h.virya) rows.push([L("Virya", "वीर्य"), h.virya]);
    if (h.vipaka) rows.push([L("Vipaka", "विपाक"), h.vipaka]);
    if (h.dosha && doshaWords(h.dosha))
      rows.push([L("Dosha effect (traditional)",
        "दोष-प्रभाव (पारंपरिक)"), doshaWords(h.dosha)]);
    if (h.parts && h.parts.length)
      rows.push([L("Useful part", "उपयोगी भाग"),
        h.parts.join(", ")]);
    return rows;
  }
  var sheet = null;
  function ensureSheet() {
    if (sheet) return sheet;
    var css = document.createElement("style");
    css.textContent =
      ".dgHerbFlashSheet{position:fixed;inset:0;z-index:96;" +
      "background:#0009;display:flex;align-items:flex-end;" +
      "justify-content:center}" +
      ".dgHerbFlashSheet[hidden]{display:none!important}" +
      ".dgHerbFlashCard{background:var(--paper,#fffdf5);" +
      "color:var(--ink,#222);width:min(560px,100vw);" +
      "max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;" +
      "padding:18px 18px calc(18px + env(safe-area-inset-bottom))}" +
      ".dgHerbFlashCard h3{margin:0 0 4px;font-family:Georgia,serif}" +
      ".dgHerbFlashSub{margin:0 0 12px;opacity:.75;font-size:.92rem}" +
      ".dgHerbFlashFace{display:block;width:100%;text-align:center;" +
      "min-height:190px;padding:22px 16px;margin:0 0 12px;" +
      "border:1px solid #C5A15A;border-radius:16px;" +
      "background:transparent;color:inherit;font:inherit;" +
      "cursor:pointer}" +
      ".dgHerbFlashName{display:block;font-family:Georgia,serif;" +
      "font-size:1.7rem;font-weight:700;color:var(--green,#173D2C)}" +
      ".dgHerbFlashHindi{display:block;margin-top:4px;" +
      "font-size:1.05rem;opacity:.8}" +
      ".dgHerbFlashPrompt{display:block;margin-top:16px;" +
      "font-size:.95rem;opacity:.75;line-height:1.55}" +
      ".dgHerbFlashFlip{display:inline-block;margin-top:14px;" +
      "padding:6px 16px;border-radius:999px;background:#173D2C;" +
      "color:#f7f1de;font-weight:700;font-size:.92rem}" +
      ".dgHerbFlashBack{text-align:left}" +
      ".dgHerbFlashBack dl{margin:14px 0 2px}" +
      ".dgHerbFlashBack dt{font-weight:700;margin-top:10px;" +
      "color:var(--green,#173D2C);font-size:.9rem}" +
      ".dgHerbFlashBack dd{margin:1px 0 0;line-height:1.5}" +
      ".dgHerbFlashRow{display:flex;gap:8px;flex-wrap:wrap;" +
      "margin-top:8px}" +
      ".dgHerbFlashRow button{flex:1;min-height:48px;" +
      "border-radius:12px;font:inherit;font-weight:700;" +
      "cursor:pointer;padding:8px 10px}" +
      ".dgHerbFlashKnew{border:0;background:#173D2C;color:#f7f1de}" +
      ".dgHerbFlashGhost{border:1px solid #C5A15A;" +
      "background:transparent;color:inherit}" +
      ".dgHerbFlashRow button:disabled{opacity:.45;cursor:default}" +
      ".dgHerbFlashDone{font-size:1.05rem;line-height:1.6;" +
      "margin:8px 0 4px}" +
      "@media print{.dgHerbFlashSheet,#dgHerbFlash" +
      "{display:none!important}}";
    document.head.appendChild(css);
    sheet = document.createElement("div");
    sheet.className = "dgHerbFlashSheet";
    sheet.id = "dgHerbFlashSheet";
    sheet.hidden = true;
    document.body.appendChild(sheet);
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) close();
    });
    return sheet;
  }
  function isOpen() { return !!(sheet && !sheet.hidden); }
  function render() {
    var el = ensureSheet();
    var head = '<div class="dgHerbFlashCard" role="dialog" ' +
      'aria-modal="true" aria-label="' +
      esc(L("Revision flashcards", "दोहराव कार्ड")) + '">' +
      "<h3>" + esc(L("Revision flashcards", "दोहराव कार्ड")) +
      "</h3>" +
      '<p class="dgHerbFlashSub">' + esc(revision
        ? L("From the aushadhis you marked as studied. " +
            "Recall first, then flip. No score, no hurry.",
            "आपकी अध्ययन की हुई औषधियों से। पहले याद करें, " +
            "फिर कार्ड पलटें। कोई अंक नहीं, कोई जल्दी नहीं।")
        : L("Recall first, then flip to check. " +
            "No score, no hurry.",
            "पहले याद करें, फिर जाँचने के लिए कार्ड पलटें। " +
            "कोई अंक नहीं, कोई जल्दी नहीं।")) + "</p>";
    if (!queue.length) {
      el.innerHTML = head +
        '<p class="dgHerbFlashDone">' + esc(L(
          "You have been through this deck. Rest a while, " +
          "or begin again whenever you like.",
          "आप इस डेक से गुज़र चुके हैं। कुछ देर विश्राम करें, " +
          "या जब चाहें फिर शुरू करें।")) + "</p>" +
        '<div class="dgHerbFlashRow">' +
        '<button type="button" class="dgHerbFlashKnew" ' +
        'id="dgHerbFlashAgain">' +
        esc(L("Begin again", "फिर शुरू करें")) + "</button>" +
        '<button type="button" class="dgHerbFlashGhost" ' +
        'id="dgHerbFlashClose">' + esc(L("Close", "बंद करें")) +
        "</button></div></div>";
      el.querySelector("#dgHerbFlashAgain")
        .addEventListener("click", function () { open(); });
      el.querySelector("#dgHerbFlashClose")
        .addEventListener("click", close);
      return;
    }
    if (pos < 0) pos = 0;
    if (pos > queue.length - 1) pos = queue.length - 1;
    var h = herbs()[queue[pos]];
    var face;
    if (!flipped) {
      face = '<span class="dgHerbFlashName">' + esc(h.n) +
        "</span>" +
        (h.hi ? '<span class="dgHerbFlashHindi">' +
          esc(h.hi.split("/")[0].trim()) + "</span>" : "") +
        '<span class="dgHerbFlashPrompt">' + esc(L(
          "Recall its botanical name, family and properties " +
          "— rasa, guna, virya, vipaka.",
          "इसका वानस्पतिक नाम, कुल और गुण याद करें — " +
          "रस, गुण, वीर्य, विपाक।")) + "</span>" +
        '<span class="dgHerbFlashFlip">' +
        esc(L("Flip to check", "जाँचने के लिए पलटें")) + "</span>";
    } else {
      face = '<span class="dgHerbFlashName">' + esc(h.n) +
        "</span>" +
        (h.hi ? '<span class="dgHerbFlashHindi">' +
          esc(h.hi.split("/")[0].trim()) + "</span>" : "") +
        '<span class="dgHerbFlashBack"><dl>' +
        backRows(h).map(function (r) {
          return "<dt>" + esc(r[0]) + "</dt><dd>" +
            esc(r[1]) + "</dd>";
        }).join("") + "</dl></span>";
    }
    el.innerHTML = head +
      '<button type="button" class="dgHerbFlashFace" ' +
      'id="dgHerbFlashFace" aria-label="' + esc(flipped
        ? L("Card back. Tap to see the front again.",
            "कार्ड का पिछला भाग। सामने देखने के लिए दबाएँ।")
        : L("Card front. Tap to flip and check.",
            "कार्ड का सामने का भाग। जाँचने के लिए दबाकर पलटें।")) +
      '">' + face + "</button>" +
      (flipped
        ? '<div class="dgHerbFlashRow">' +
          '<button type="button" class="dgHerbFlashGhost" ' +
          'id="dgHerbFlashLearning">' +
          esc(L("Still learning", "अभी सीख रहा हूँ")) +
          "</button>" +
          '<button type="button" class="dgHerbFlashKnew" ' +
          'id="dgHerbFlashKnew">' +
          esc(L("I knew it", "याद था")) + "</button></div>"
        : "") +
      '<div class="dgHerbFlashRow">' +
      '<button type="button" class="dgHerbFlashGhost" ' +
      'id="dgHerbFlashPrev"' + (pos <= 0 ? " disabled" : "") +
      ">" + esc(L("‹ Prev", "‹ पिछला")) + "</button>" +
      '<button type="button" class="dgHerbFlashGhost" ' +
      'id="dgHerbFlashNext"' +
      (pos >= queue.length - 1 ? " disabled" : "") +
      ">" + esc(L("Next ›", "अगला ›")) + "</button>" +
      '<button type="button" class="dgHerbFlashGhost" ' +
      'id="dgHerbFlashClose">' + esc(L("Close", "बंद करें")) +
      "</button></div></div>";
    el.querySelector("#dgHerbFlashFace")
      .addEventListener("click", flip);
    var learn = el.querySelector("#dgHerbFlashLearning");
    if (learn) learn.addEventListener("click", function () {
      grade(false);
    });
    var knew = el.querySelector("#dgHerbFlashKnew");
    if (knew) knew.addEventListener("click", function () {
      grade(true);
    });
    el.querySelector("#dgHerbFlashPrev")
      .addEventListener("click", prev);
    el.querySelector("#dgHerbFlashNext")
      .addEventListener("click", next);
    el.querySelector("#dgHerbFlashClose")
      .addEventListener("click", close);
  }
  function flip() {
    if (!queue.length) return false;
    flipped = !flipped;
    render();
    return flipped;
  }
  function grade(knewIt) {
    if (!queue.length) return false;
    var idx = queue.splice(pos, 1)[0];
    if (!knewIt) queue.push(idx); /* returns at the end */
    if (pos > queue.length - 1) pos = Math.max(0, queue.length - 1);
    flipped = false;
    render();
    return true;
  }
  function next() {
    if (pos < queue.length - 1) { pos++; flipped = false; render(); }
    return pos;
  }
  function prev() {
    if (pos > 0) { pos--; flipped = false; render(); }
    return pos;
  }
  function open(forceIdx) {
    queue = buildDeck();
    if (!queue.length) return false;
    var all = herbs();
    if (typeof forceIdx === "number" && all[forceIdx] &&
        !all[forceIdx].toxic) {
      var at = queue.indexOf(forceIdx);
      if (at > 0) { queue.splice(at, 1); queue.unshift(forceIdx); }
      else if (at < 0) queue.unshift(forceIdx);
    }
    pos = 0;
    flipped = false;
    ensureSheet().hidden = false;
    render();
    return true;
  }
  function close() { if (sheet) sheet.hidden = true; }
  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "ArrowRight") { next(); return; }
    if (e.key === "ArrowLeft") { prev(); return; }
    if ((e.key === " " || e.key === "Spacebar") &&
        !(e.target && e.target.closest &&
          e.target.closest("button,input,select,textarea,a"))) {
      e.preventDefault();
      flip();
    }
  });
  function inject() {
    var row = document.getElementById("dgHerbRandomRow");
    if (!row) {
      var alpha = document.getElementById("herbAlpha");
      if (!alpha || !alpha.parentNode) return;
      row = document.createElement("div");
      row.style.cssText = "margin:2px 0 4px";
      alpha.parentNode.insertBefore(row, alpha.nextSibling);
    }
    var btn = document.getElementById("dgHerbFlash");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbFlash";
      btn.className = "dgHerbChip";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;margin-left:8px;" +
        "border-radius:999px;border:1px solid #C5A15A;" +
        "background:transparent;color:var(--ink,#222);" +
        "font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () { open(); });
      row.appendChild(btn);
    }
    var label = L("🃏 Revision cards", "🃏 दोहराव कार्ड");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-label", L(
      "Revise aushadhis with calm flashcards",
      "शांत दोहराव कार्डों से औषधियों का अभ्यास करें"));
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbFlashDebug = {
    open: open, close: close, inject: inject, flip: flip,
    grade: grade, next: next, prev: prev, buildDeck: buildDeck,
    state: function () {
      return { queue: queue.slice(), pos: pos,
        flipped: flipped, revision: revision, open: isOpen() };
    }
  };
})();

/* ---------- Books: page scrubber under the page foot (z115) ----------
   Research: Kindle and Google Play Books put a slim progress
   scrubber at the foot of the page — drag it and you are on that
   page, no repeated Next taps (searched this run). Gurukul had
   Prev/Next, tap-the-edge turning and a typed go-to-page (z81),
   but no drag-to-page. This guarded module adds one quiet gold
   range slider under the page foot of the open paged chapter,
   synced to "Page x / y"; releasing it turns through the
   existing Prev/Next path, so saved place, voice stopping and
   the "Back to page x" chip behave exactly as a normal turn.
   Clamped inside this chapter; hidden on single-page chapters.
   Nothing is stored; no book text is touched. */
(function () {
  "use strict";
  if (window.__dgPageScrub) return;
  window.__dgPageScrub = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  var css = document.createElement("style");
  css.textContent =
    ".dgPaged .dgScrubRow{display:flex!important;align-items:center;gap:10px;margin-top:6px}" +
    ".dgScrubRow input[type=range]{flex:1;min-height:44px;margin:0;" +
    "accent-color:#C5A15A;cursor:pointer}" +
    ".dgScrubRow input[type=range]:focus-visible{" +
    "outline:3px solid #c5a15a88;outline-offset:2px;border-radius:8px}" +
    "@media print{.dgScrubRow{display:none!important}}";
  document.head.appendChild(css);
  function parse(numEl) {
    var m = /(\d+)\s*\/\s*(\d+)/.exec((numEl && numEl.textContent) || "");
    if (!m) return null;
    return { at: parseInt(m[1], 10), total: parseInt(m[2], 10) };
  }
  function jump(foot, target) {
    var guard = 0;
    while (guard++ < 500) {
      var cur = parse(foot.querySelector(".dgPageNum"));
      if (!cur || cur.at === target) return;
      var btn = foot.querySelector(
        cur.at < target ? ".dgPgNext" : ".dgPgPrev");
      if (!btn || btn.disabled) return;
      var before = cur.at;
      btn.click();
      var after = parse(foot.querySelector(".dgPageNum"));
      if (!after || after.at === before) return;
    }
  }
  function refresh() {
    document.querySelectorAll(
      "#bookReader.open #bookPage .pageIn.dgPaged .dgPageFoot"
    ).forEach(function (foot) {
      var cur = parse(foot.querySelector(".dgPageNum"));
      var row = foot.parentNode &&
        foot.parentNode.querySelector(":scope > .dgScrubRow");
      if (!cur || cur.total < 2) {
        if (row) row.remove();
        return;
      }
      if (!row) {
        row = document.createElement("div");
        row.className = "dgScrubRow";
        var input = document.createElement("input");
        input.type = "range";
        input.className = "dgScrub";
        input.step = "1";
        input.addEventListener("change", function () {
          var want = parseInt(input.value, 10);
          if (!isFinite(want)) return;
          var now = parse(foot.querySelector(".dgPageNum"));
          if (!now) return;
          want = Math.max(1, Math.min(now.total, want));
          jump(foot, want);
          refresh();
        });
        row.appendChild(input);
        foot.parentNode.insertBefore(row, foot.nextSibling);
      }
      row.classList.remove("dgPgHide");
      var slider = row.querySelector(".dgScrub");
      slider.min = "1";
      slider.max = String(cur.total);
      if (document.activeElement !== slider) {
        slider.value = String(cur.at);
      }
      slider.setAttribute("aria-label",
        L("Page in this chapter", "इस अध्याय में पृष्ठ"));
      slider.setAttribute("aria-valuetext",
        L("Page ", "पृष्ठ ") + cur.at + " / " + cur.total);
      slider.title = L("Drag to a page", "पृष्ठ तक खींचें");
    });
  }
  setInterval(refresh, 700);
  setTimeout(refresh, 500);
  window.dgPageScrubDebug = { refresh: refresh, parse: parse, jump: jump };
})();

/* ---------- Aushadhi: continue studying (z116) ----------
   Research: learning apps such as Khan Academy win return visits
   by picking up where the learner left off instead of making
   them hunt for the next lesson (searched this run). Gurukul
   books already have Continue Reading, and Aushadhi has mark-as-
   studied (z94), revision cards (z104) and a self-check (z97),
   but a student working through the shelf still had to remember
   which entry came next. This guarded module adds one quiet
   button beside Revision cards: "Continue studying: <next>" —
   the first non-poisonous entry, in name order, not yet marked
   studied on this device; before any study it reads "Begin
   studying". When every non-poisonous entry is studied it says
   so gently and reopens the first for revision. No counts, no
   streaks, no score; nothing new is stored (it only reads
   dgHerbStudiedV1), no entry text or safety note is touched,
   and poisonous entries are never offered as the next study. */
(function () {
  "use strict";
  if (window.__dgHerbContinue) return;
  window.__dgHerbContinue = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function studied() {
    try {
      var v = JSON.parse(localStorage.getItem("dgHerbStudiedV1") || "[]");
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function shelf() {
    if (typeof HERBS === "undefined") return [];
    return HERBS.map(function (h, i) { return { h: h, i: i }; })
      .filter(function (x) { return x.h && !x.h.toxic; })
      .sort(function (a, b) {
        return String(a.h.n).localeCompare(String(b.h.n));
      });
  }
  function nextEntry() {
    var done = studied();
    var list = shelf();
    for (var k = 0; k < list.length; k++) {
      if (done.indexOf(list[k].h.n) === -1) return list[k];
    }
    return null;
  }
  function go() {
    var nxt = nextEntry();
    var target = nxt || shelf()[0];
    if (target && typeof openHerb === "function") openHerb(target.i);
    return target ? target.i : -1;
  }
  function inject() {
    var row = document.getElementById("dgHerbRandomRow");
    if (!row) return;
    var btn = document.getElementById("dgHerbContinue");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbContinue";
      btn.className = "dgHerbChip";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;margin-left:8px;" +
        "border-radius:999px;border:1px solid #C5A15A;" +
        "background:#173D2C;color:#f7f1de;" +
        "font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () { go(); });
      row.appendChild(btn);
    }
    var nxt = nextEntry();
    var label, aria;
    if (!nxt) {
      label = A("✓ All studied — revise from the start",
                "✓ सब अध्ययन किया — आरंभ से दोहराएँ");
      aria = A("Every non-poisonous aushadhi is marked studied on " +
               "this device. Tap to revise from the first entry.",
               "इस डिवाइस पर हर गैर-विषैली औषधि अध्ययन-चिह्नित है। पहली प्रविष्टि से दोहराने के लिए दबाएँ।");
    } else if (studied().length) {
      label = A("▶ Continue studying: ", "▶ अध्ययन जारी रखें: ") + nxt.h.n;
      aria = A("Continue studying with " + nxt.h.n +
               ", the next entry not yet marked studied",
               nxt.h.n + " से अध्ययन जारी रखें — अगली प्रविष्टि जो अभी अध्ययन-चिह्नित नहीं है");
    } else {
      label = A("▶ Begin studying: ", "▶ अध्ययन आरंभ करें: ") + nxt.h.n;
      aria = A("Begin studying the aushadhi shelf with " + nxt.h.n,
               nxt.h.n + " से औषधि-अध्ययन आरंभ करें");
    }
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-label", aria);
  }
  setInterval(inject, 900);
  setTimeout(inject, 600);
  window.dgHerbContinueDebug = {
    inject: inject, go: go, nextEntry: nextEntry, shelf: shelf
  };
})();

/* ---------- Books: reading ruler, keep your place line by line (z118) ----------
   Research: the Kindle reading app offers a reading ruler so the
   eye keeps its place line by line, and Google Play Books is
   testing a distraction-free Focus mode (searched this run).
   Gurukul pages are dense shloka + meaning; losing the line is
   easy, especially for older eyes. This guarded module adds one
   quiet "Ruler" toggle to the existing Aa text popover, off by
   default: when on, the current verse/paragraph carries a soft
   gold guide band, tapping another block moves the guide there,
   and the up/down arrow keys step it block by block. The choice
   is remembered on this device only (dgSettingsV1.readingRuler,
   other settings preserved); no book text, saved place or voice
   behaviour is touched, and the guide never prints. */
(function () {
  "use strict";
  if (window.__dgReadRuler) return;
  window.__dgReadRuler = true;
  var SET_KEY = "dgSettingsV1";
  var at = 0;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function on() { return settings().readingRuler === true; }
  function setOn(v) {
    try {
      var s = settings();
      s.readingRuler = !!v;
      localStorage.setItem(SET_KEY, JSON.stringify(s));
    } catch (e) {}
    refresh();
  }
  function label() {
    return on()
      ? (hi() ? "पंक्ति मार्गदर्शक: चालू" : "Ruler: On")
      : (hi() ? "पंक्ति मार्गदर्शक: बंद" : "Ruler: Off");
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgRulerBtn{white-space:nowrap}" +
    ".dgPaged .dgRulerOn{background:linear-gradient(90deg,#c5a15a30,#c5a15a14)!important;" +
    "box-shadow:inset 3px 0 0 #C5A15A!important;border-radius:6px}" +
    "@media print{.dgPaged .dgRulerOn{background:none!important;box-shadow:none!important}}";
  document.head.appendChild(css);
  function blocks() {
    var page = document.querySelector(
      "#bookReader.open #bookPage .pageIn.dgPaged");
    if (!page) return [];
    var list = [];
    page.querySelectorAll(".verseItem, p, h3").forEach(function (el) {
      if (el.classList.contains("dgPgHide")) return;
      if (el.closest(".dgPgHide")) return;
      if (!el.getClientRects().length) return;
      if (el.closest(".dgPageFoot, .dgScrubRow")) return;
      if (!(el.textContent || "").trim()) return;
      if (el.querySelector(".verseItem")) return;
      if (!el.classList.contains("verseItem") &&
          el.closest(".verseItem")) return;
      list.push(el);
    });
    return list;
  }
  function move(dir) {
    var list = blocks();
    if (!list.length) return -1;
    at = Math.max(0, Math.min(list.length - 1, at + dir));
    refresh();
    var el = blocks()[at];
    if (el && el.scrollIntoView) {
      try { el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      catch (e) {}
    }
    return at;
  }
  function refresh() {
    var list = blocks();
    if (at >= list.length) at = Math.max(0, list.length - 1);
    document.querySelectorAll(".dgRulerOn").forEach(function (el) {
      el.classList.remove("dgRulerOn");
    });
    if (on() && list.length) list[at].classList.add("dgRulerOn");
  }
  document.addEventListener("click", function (e) {
    if (!on()) return;
    var list = blocks();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i] === e.target || list[i].contains(e.target)) {
        idx = i; break;
      }
    }
    if (idx >= 0) { at = idx; refresh(); }
  }, true);
  document.addEventListener("keydown", function (e) {
    if (!on()) return;
    var tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.target.isContentEditable)
      return;
    if (!document.querySelector("#bookReader.open")) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
  });
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgRulerBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgRulerBtn";
        btn.addEventListener("click", function () {
          setOn(!on());
          btn.textContent = label();
          btn.setAttribute("aria-label", label());
          btn.setAttribute("aria-pressed", on() ? "true" : "false");
        });
        var spacing = pop.querySelector(".dgSpacingBtn");
        if (spacing && spacing.nextSibling)
          pop.insertBefore(btn, spacing.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label();
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", on() ? "true" : "false");
      }
      refresh();
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadRulerDebug = {
    on: on, setOn: setOn, move: move, blocks: blocks,
    refresh: refresh, inject: inject,
    at: function () { return at; }
  };
})();

/* ---------- Aushadhi: caution-mentioned filter (z119) ----------
   Research: herbal reference apps (Dr.Herb listing, searched this
   run) offer an interaction/caution checker — pick a safety factor
   and see every herb whose cautions mention it — because a teacher
   or parent often starts from the caution, not the plant. Gurukul
   had "Caution first" (poisonous only) and "Hide poisonous", but
   no way to shelve the encyclopedia by what the caution note
   mentions: pregnancy, liver, kidney, allergy, children, regular
   medicines, conservation. This guarded module adds one quiet
   select beside the other filters, matching ONLY the words already
   in each entry's stored caution/note text — it adds no new claim,
   no dosage, no preparation, no treatment advice. The honest note
   under the filters says plainly that an entry NOT shown is not
   thereby safe; every entry's own caution must still be read.
   Session-only like Rasa/Virya; Clear filters resets it. No entry
   text, warning badge or saved data is touched. */
(function () {
  "use strict";
  if (window.__dgHerbCaution) return;
  window.__dgHerbCaution = true;
  var state = { theme: "all" };
  var THEMES = [
    ["all", "All cautions", "सभी चेतावनियाँ", null],
    ["pregnancy", "Pregnancy & breastfeeding", "गर्भावस्था व स्तनपान",
     /pregnan|breastfeed/i],
    ["liver", "Liver", "यकृत", /\bliver\b|hepatic/i],
    ["kidney", "Kidney", "वृक्क", /kidney|renal/i],
    ["allergy", "Allergy", "एलर्जी", /allerg/i],
    ["children", "Children & animals", "बच्चे व पशु",
     /children|child\b|animals/i],
    ["medicines", "With regular medicines", "नियमित दवाओं के साथ",
     /medicine|interact/i],
    ["conservation", "Conservation concern", "संरक्षण चिंता",
     /conservation|overharvest|wild-collected|endangered|vulnerable/i]
  ];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function themeOf(key) {
    for (var i = 0; i < THEMES.length; i++)
      if (THEMES[i][0] === key) return THEMES[i];
    return THEMES[0];
  }
  function cautionText(h) {
    if (!h) return "";
    var safe = (h.safe && h.safe.en) || "";
    var note = (h.note && h.note.en) || "";
    return safe + " " + note;
  }
  function match(h, key) {
    var t = themeOf(key || state.theme);
    if (!t[3]) return true;
    return t[3].test(cautionText(h));
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgCaution) {
    var _herbSortedCa = herbSorted;
    herbSorted = function () {
      var list = _herbSortedCa.apply(this, arguments);
      if (state.theme === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgCaution = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbCautionNote");
    if (state.theme === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbCautionNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var t = themeOf(state.theme);
    var text = L(
      "⚠ Showing entries whose caution note mentions “" + t[1] +
        "”. An entry not shown here is not thereby safe — read " +
        "every entry's own caution. Educational only, not " +
        "medical advice; never self-medicate.",
      "⚠ वे प्रविष्टियाँ दिख रही हैं जिनकी चेतावनी में “" + t[2] +
        "” का उल्लेख है। जो प्रविष्टि यहाँ नहीं दिखती वह इससे " +
        "सुरक्षित नहीं हो जाती — हर प्रविष्टि की अपनी चेतावनी " +
        "पढ़ें। केवल शैक्षणिक, चिकित्सा सलाह नहीं; स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.theme = "all";
    var sel = document.getElementById("dgHerbCautionSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbCautionWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbCautionWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Caution mentioned", "चेतावनी में उल्लेख");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbCautionSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose caution note mentions a chosen theme",
      "चुने विषय का उल्लेख करने वाली चेतावनी वाली औषधियाँ दिखाएँ"));
    THEMES.forEach(function (t) {
      var opt = document.createElement("option");
      opt.value = t[0];
      opt.textContent = hi() ? t[2] : t[1];
      sel.appendChild(opt);
    });
    sel.value = state.theme;
    sel.addEventListener("change", function () {
      state.theme = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbGunaWrap") ||
        document.getElementById("dgHerbSortWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools)
        tools.insertBefore(wrap, anchor);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgCautionBound) {
      clear.dataset.dgCautionBound = "1";
      clear.addEventListener("click", function () {
        if (state.theme === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgCaution) {
    var _clearAllCa = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllCa.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgCaution = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbCautionDebug = {
    state: function () { return { theme: state.theme }; },
    match: match, inject: inject, reset: reset,
    themes: function () {
      return THEMES.map(function (t) { return t[0]; });
    }
  };
})();

/* ---------- Books: word spacing in the reader Aa popover (z122) ----------
   Research: e-reader Aa menus (Kindle's Font tab; ePlatform's
   display settings, searched this run) let the reader widen the
   space between words as well as between lines, because crowded
   words are harder to tell apart, especially for older eyes and
   readers who find dense text difficult. Gurukul's reader already
   had size, font, margin, alignment, boldness, line spacing and
   the reading ruler, but the words themselves always sat at the
   default distance. This guarded module adds one quiet "Words"
   button to the existing Aa text popover, beside Spacing: each
   tap cycles Normal -> Wide -> Wider -> Normal. Word spacing is
   used deliberately instead of letter spacing: it only widens
   the gaps at spaces, so Devanagari conjuncts and matras in the
   shloka and Hindi meaning are never pulled apart. The choice is
   remembered on this device only (dgSettingsV1.wordSpacing, other
   settings preserved), applies only inside the paged reader, and
   Normal is the unchanged default look. No book text, saved
   place or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadWordSpacing) return;
  window.__dgReadWordSpacing = true;
  var SET_KEY = "dgSettingsV1";
  var VALUES = ["normal", "wide", "wider"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = settings().wordSpacing;
    return VALUES.indexOf(v) > -1 ? v : "normal";
  }
  function apply(v) {
    if (v === "normal")
      document.documentElement.removeAttribute("data-read-word-spacing");
    else
      document.documentElement.setAttribute("data-read-word-spacing", v);
  }
  function label(v) {
    if (v === "wide") return hi() ? "शब्द अंतर: चौड़ा" : "Words: Wide";
    if (v === "wider") return hi() ? "शब्द अंतर: अधिक चौड़ा" : "Words: Wider";
    return hi() ? "शब्द अंतर: सामान्य" : "Words: Normal";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgWordSpacingBtn{white-space:nowrap}" +
    "html[data-read-word-spacing=\"wide\"] #bookReader.dgClean .pageIn.dgPaged p," +
    "html[data-read-word-spacing=\"wide\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{word-spacing:.09em}" +
    "html[data-read-word-spacing=\"wider\"] #bookReader.dgClean .pageIn.dgPaged p," +
    "html[data-read-word-spacing=\"wider\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{word-spacing:.18em}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgWordSpacingBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgWordSpacingBtn";
        btn.addEventListener("click", function () {
          var next = VALUES[(VALUES.indexOf(current()) + 1) % VALUES.length];
          try {
            var s = settings();
            s.wordSpacing = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next !== "normal" ? "true" : "false");
        });
        var ruler = pop.querySelector(".dgRulerBtn");
        var spacing = pop.querySelector(".dgSpacingBtn");
        var anchor = ruler || spacing;
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() !== "normal" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadWordSpacingDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: useful-part filter (z123) ----------
   Research: herbal reference apps and herbariums (Terra herb
   identifier listing; Seek With What herbarium, searched this
   run) let the reader filter by the part of the plant that is
   used — leaf, flower, root, bark, seed, fruit, stem — because
   the part is how a student recognises and studies a plant, and
   it carries a conservation lesson: taking root, bark or
   heartwood can kill the plant, taking leaf or fruit usually
   does not. Gurukul entries already store a useful-part list,
   and the detail page shows it, but the encyclopedia could not
   be browsed by part. This guarded module adds one quiet select
   beside the other filters, matching ONLY the stored parts of
   each entry — no new claim, no dosage, no preparation, no
   treatment advice. A short note under the filters keeps the
   educational-only line and, for root/bark/heartwood, the
   conservation reminder. Session-only like the other filters;
   Clear filters resets it. No entry text, warning badge or
   saved data is touched. */
(function () {
  "use strict";
  if (window.__dgHerbPart) return;
  window.__dgHerbPart = true;
  var state = { part: "all" };
  var PARTS = [
    ["all", "All parts", "सभी भाग"],
    ["leaf", "Leaf", "पत्ती"],
    ["root", "Root", "जड़"],
    ["seed", "Seed", "बीज"],
    ["bark", "Bark", "छाल"],
    ["fruit", "Fruit", "फल"],
    ["flower", "Flower", "पुष्प"],
    ["whole", "Whole plant", "संपूर्ण पौधा"],
    ["rhizome", "Rhizome", "प्रकंद"],
    ["stem", "Stem", "तना"],
    ["heartwood", "Heartwood", "हृदय-काष्ठ"],
    ["tuber", "Tuber", "कंद"],
    ["resin", "Resin", "राल"],
    ["gum", "Gum", "गोंद"],
    ["latex", "Latex", "क्षीर"],
    ["pod", "Pod", "फली"],
    ["peel", "Peel", "छिलका"],
    ["bulb", "Bulb", "शल्ककंद"],
    ["stamen", "Stamen", "पुंकेसर"],
    ["gall", "Gall", "गॉल"]
  ];
  var HARMFUL = { root: 1, bark: 1, heartwood: 1 };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function partOf(key) {
    for (var i = 0; i < PARTS.length; i++)
      if (PARTS[i][0] === key) return PARTS[i];
    return PARTS[0];
  }
  function match(h, key) {
    var k = key || state.part;
    if (k === "all") return true;
    if (!h || !h.parts || !h.parts.length) return false;
    for (var i = 0; i < h.parts.length; i++)
      if (String(h.parts[i]).toLowerCase() === k) return true;
    return false;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgPart) {
    var _herbSortedPart = herbSorted;
    herbSorted = function () {
      var list = _herbSortedPart.apply(this, arguments);
      if (state.part === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgPart = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbPartNote");
    if (state.part === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbPartNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var p = partOf(state.part);
    var text = L(
      "Showing entries whose stored useful part includes “" +
        p[1] + "”. Educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनके उपयोगी भाग में “" + p[2] +
        "” है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — हर " +
        "प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (HARMFUL[state.part]) {
      text += L(
        " Taking root, bark or heartwood can kill the plant — " +
          "prefer verified cultivated sources, never wild-collected.",
        " जड़, छाल या हृदय-काष्ठ लेने से पौधा मर सकता है — " +
          "सत्यापित खेती-स्रोत ही चुनें, जंगली संग्रह नहीं।");
    }
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.part = "all";
    var sel = document.getElementById("dgHerbPartSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbPartWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbPartWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Useful part", "उपयोगी भाग");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbPartSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis by the useful part of the plant",
      "पौधे के उपयोगी भाग के अनुसार औषधियाँ दिखाएँ"));
    PARTS.forEach(function (p) {
      var opt = document.createElement("option");
      opt.value = p[0];
      opt.textContent = hi() ? p[2] : p[1];
      sel.appendChild(opt);
    });
    sel.value = state.part;
    sel.addEventListener("change", function () {
      state.part = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbCautionWrap") ||
        document.getElementById("dgHerbGunaWrap") ||
        document.getElementById("dgHerbSortWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools)
        tools.insertBefore(wrap, anchor);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgPartBound) {
      clear.dataset.dgPartBound = "1";
      clear.addEventListener("click", function () {
        if (state.part === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgPart) {
    var _clearAllPart = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllPart.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgPart = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbPartDebug = {
    state: function () { return { part: state.part }; },
    match: match, inject: inject, reset: reset,
    parts: function () {
      return PARTS.map(function (p) { return p[0]; });
    }
  };
})();

/* ---------- Books: paragraph spacing in the reader Aa popover (z125) ----------
   Research: Kindle's Layout tab (Amazon's own text-display guide;
   Pocket-lint on the 2025 spacing update, searched this run) lets
   the reader adjust the gap between paragraphs as well as between
   lines and words, because a clearer break between one thought and
   the next makes long prose and verse commentary easier to follow,
   especially without glasses. Gurukul's reader already had size,
   font, margin, alignment, boldness, line spacing, word spacing
   and the reading ruler, but paragraphs always sat at the default
   distance. This guarded module adds one quiet "Paragraphs"
   button to the existing Aa text popover, after Words: each tap
   cycles Normal -> Roomy -> Roomier -> Normal. Only the space
   below prose paragraphs and list items inside the paged reader
   grows; verse cards, headings and the Sanskrit text itself are
   untouched, so pagination grouping and voice behaviour do not
   change. The choice is remembered on this device only
   (dgSettingsV1.paraSpacing, other settings preserved) and
   Normal is the unchanged default look. No book text or saved
   place is touched. */
(function () {
  "use strict";
  if (window.__dgReadParaSpacing) return;
  window.__dgReadParaSpacing = true;
  var SET_KEY = "dgSettingsV1";
  var VALUES = ["normal", "roomy", "roomier"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = settings().paraSpacing;
    return VALUES.indexOf(v) > -1 ? v : "normal";
  }
  function apply(v) {
    if (v === "normal")
      document.documentElement.removeAttribute("data-read-para-spacing");
    else
      document.documentElement.setAttribute("data-read-para-spacing", v);
  }
  function label(v) {
    if (v === "roomy") return hi() ? "अनुच्छेद अंतर: खुला" : "Paragraphs: Roomy";
    if (v === "roomier") return hi() ? "अनुच्छेद अंतर: अधिक खुला" : "Paragraphs: Roomier";
    return hi() ? "अनुच्छेद अंतर: सामान्य" : "Paragraphs: Normal";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgParaSpacingBtn{white-space:nowrap}" +
    "html[data-read-para-spacing=\"roomy\"] #bookReader.dgClean .pageIn.dgPaged p," +
    "html[data-read-para-spacing=\"roomy\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{margin-bottom:1.35em}" +
    "html[data-read-para-spacing=\"roomier\"] #bookReader.dgClean .pageIn.dgPaged p," +
    "html[data-read-para-spacing=\"roomier\"] #bookReader.dgClean .pageIn.dgPaged li" +
    "{margin-bottom:1.9em}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgParaSpacingBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgParaSpacingBtn";
        btn.addEventListener("click", function () {
          var next = VALUES[(VALUES.indexOf(current()) + 1) % VALUES.length];
          try {
            var s = settings();
            s.paraSpacing = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next !== "normal" ? "true" : "false");
        });
        var words = pop.querySelector(".dgWordSpacingBtn");
        var ruler = pop.querySelector(".dgRulerBtn");
        var anchor = words || ruler;
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() !== "normal" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadParaSpacingDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: A-Z letter index (z126) ----------
   Research: herbal encyclopedias (HerbMate "All herbs A-Z — jump
   by letter or search by name"; PlantFun Plant Encyclopedia
   "Browse by Letter", searched this run) let the reader jump
   straight to one letter of the index, because a student who
   half-remembers a name ("it began with K...") should not have
   to scroll the whole shelf or guess a search spelling.
   Gurukul had search, sort and many filters, but no letter
   index. This guarded module adds one quiet "Starts with"
   select beside the other filters, offering only the starting
   letters actually present in the stored entry names, matching
   ONLY the first letter of each entry's stored name — no new
   claim, no dosage, no preparation, no treatment advice.
   Session-only like the other filters; Clear filters and the
   empty-state Clear all reset it. No counts shown; no entry
   text, warning badge or saved data is touched. */
(function () {
  "use strict";
  if (window.__dgHerbAz) return;
  window.__dgHerbAz = true;
  var state = { letter: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function letters() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var c = String((h && h.n) || "").trim().charAt(0).toUpperCase();
      if (c >= "A" && c <= "Z" && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out.sort();
  }
  function match(h, key) {
    var k = key || state.letter;
    if (k === "all") return true;
    if (!h || !h.n) return false;
    return String(h.n).trim().charAt(0).toUpperCase() === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgAz) {
    var _herbSortedAz = herbSorted;
    herbSorted = function () {
      var list = _herbSortedAz.apply(this, arguments);
      if (state.letter === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgAz = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbAzNote");
    if (state.letter === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbAzNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose name starts with “" + state.letter +
        "”. Educational only, not medical advice — read every " +
        "entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनका नाम “" + state.letter +
        "” से शुरू होता है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.letter = "all";
    var sel = document.getElementById("dgHerbAzSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbAzWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbAzWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Starts with", "अक्षर से शुरू");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbAzSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose name starts with this letter",
      "इस अक्षर से शुरू होने वाले नाम की औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All letters", "सभी अक्षर");
    sel.appendChild(all);
    letters().forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.letter;
    sel.addEventListener("change", function () {
      state.letter = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbPartWrap") ||
        document.getElementById("dgHerbCautionWrap") ||
        document.getElementById("dgHerbGunaWrap") ||
        document.getElementById("dgHerbSortWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools)
        tools.insertBefore(wrap, anchor);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgAzBound) {
      clear.dataset.dgAzBound = "1";
      clear.addEventListener("click", function () {
        if (state.letter === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgAz) {
    var _clearAllAz = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllAz.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgAz = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbAzDebug = {
    state: function () { return { letter: state.letter }; },
    match: match, inject: inject, reset: reset, letters: letters
  };
})();

/* ---------- Books: hands-free auto page turn (z129) ----------
   Research: Moon+ Reader offers auto-scroll / auto page modes with
   real-time speed control for hands-free reading (its Play listing,
   searched this run). Gurukul's paged reader turned only by tap,
   swipe or the page edge, so a reader with hands busy — or who
   finds repeated tapping tiring — had no way to keep reading.
   This guarded module adds one quiet "Auto turn" button to the
   existing Aa text popover, after Paragraphs: each tap cycles
   Off -> 45 sec -> 90 sec -> Off. Off is the unchanged default.
   When on, the page turns by itself through the existing
   Next-page path, so saved place, chapter turning and every
   other reader behaviour follow exactly. It never turns while
   the page voice is speaking (voice reads only the open page and
   stops at its end), never while the tab is hidden, never past
   a disabled Next (last page of the last chapter), and any
   manual page change restarts the wait. The choice is remembered
   on this device only (dgSettingsV1.autoTurn, other settings
   preserved). No book text or saved place is touched. */
(function () {
  "use strict";
  if (window.__dgReadAutoTurn) return;
  window.__dgReadAutoTurn = true;
  var SET_KEY = "dgSettingsV1";
  var VALUES = [0, 45, 90];
  var waited = 0, lastKey = "";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = Number(settings().autoTurn);
    return VALUES.indexOf(v) > -1 ? v : 0;
  }
  function label(v) {
    if (v === 45) return hi() ? "स्वतः पृष्ठ: 45 सेकंड" : "Auto turn: 45 sec";
    if (v === 90) return hi() ? "स्वतः पृष्ठ: 90 सेकंड" : "Auto turn: 90 sec";
    return hi() ? "स्वतः पृष्ठ: बंद" : "Auto turn: Off";
  }
  function pageKey() {
    var num = document.querySelector("#bookReader .dgPageNum");
    var head = document.querySelector("#bookReader .pageIn.dgPaged h3, #bookReader .pageIn.dgPaged .tag");
    return (head ? head.textContent : "") + "|" + (num ? num.textContent : "");
  }
  function tick() {
    var secs = current();
    if (!secs) { waited = 0; return; }
    var next = document.querySelector("#bookReader .pageIn.dgPaged .dgPgNext");
    if (!next || next.disabled || document.hidden) { waited = 0; return; }
    if (window.speechSynthesis && speechSynthesis.speaking) return;
    var key = pageKey();
    if (key !== lastKey) { lastKey = key; waited = 0; return; }
    waited += 1;
    if (waited >= secs) { waited = 0; lastKey = ""; next.click(); }
  }
  var css = document.createElement("style");
  css.textContent = ".dgLangPop .dgAutoTurnBtn{white-space:nowrap}";
  document.head.appendChild(css);
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgAutoTurnBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgAutoTurnBtn";
        btn.addEventListener("click", function () {
          var next = VALUES[(VALUES.indexOf(current()) + 1) % VALUES.length];
          try {
            var s = settings();
            s.autoTurn = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          waited = 0; lastKey = pageKey();
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next ? "true" : "false");
        });
        var anchor = pop.querySelector(".dgParaSpacingBtn") ||
                     pop.querySelector(".dgWordSpacingBtn") ||
                     pop.querySelector(".dgRulerBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", current() ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  setInterval(tick, 1000);
  window.dgReadAutoTurnDebug = {
    current: current, inject: inject, label: label, tick: tick,
    waited: function () { return waited; },
    setWaited: function (n) { waited = Number(n) || 0; lastKey = pageKey(); }
  };
})();
/* ---------- Aushadhi: botanical family (kul) filter (z135) ----------
   Research: herbariums organise plants by botanical family —
   Seek With What herbarium lists Family beside every plant and
   VedaPulse's Phytoencyclopedia searches by family (searched
   this run) — because family is how a student recognises
   relatives and learns identification. Gurukul entries already
   store the family (kul) and the detail page shows it, but the
   encyclopedia could not be browsed by family. This guarded
   module adds one quiet "Family" select beside the other
   filters, offering only families actually present in the
   stored entries, matching ONLY the stored family of each
   entry. The note carries the safety lesson plainly: plants
   of one family are not equally safe or useful — some
   relatives are poisonous — so family is for identification
   study, never a reason to use anything. No dosage, no
   preparation, no treatment advice. Session-only like the
   other filters; Clear filters and the empty-state Clear all
   reset it. No counts shown; no entry text, warning badge or
   saved data is touched. (A virya filter was drafted first
   this run and dropped on finding the native herbVirya select
   already exists — never duplicate a working control.) */
(function () {
  "use strict";
  if (window.__dgHerbKul) return;
  window.__dgHerbKul = true;
  var state = { family: "all" };
  function families() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var f = String((h && h.fam) || "").trim();
      if (f && !seen[f]) { seen[f] = 1; out.push(f); }
    });
    return out.sort();
  }
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function match(h, key) {
    var k = key || state.family;
    if (k === "all") return true;
    if (!h || !h.fam) return false;
    return String(h.fam).trim() === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgKul) {
    var _herbSortedKul = herbSorted;
    herbSorted = function () {
      var list = _herbSortedKul.apply(this, arguments);
      if (state.family === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgKul = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbKulNote");
    if (state.family === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbKulNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries of the botanical family \u201c" +
        state.family + "\u201d. Family helps identification " +
        "study only \u2014 relatives in one family are not " +
        "equally safe, and some are poisonous. Educational " +
        "only, not medical advice \u2014 read every entry's " +
        "own caution and never self-medicate.",
      "\u0935\u0947 \u092a\u094d\u0930\u0935\u093f\u0937\u094d\u091f\u093f\u092f\u093e\u0901 \u0926\u093f\u0916 \u0930\u0939\u0940 \u0939\u0948\u0902 \u091c\u093f\u0928\u0915\u093e \u0915\u0941\u0932 \u201c" +
        state.family + "\u201d \u0939\u0948\u0964 \u0915\u0941\u0932 \u0915\u0947\u0935\u0932 \u092a\u0939\u091a\u093e\u0928-\u0905\u0927\u094d\u092f\u092f\u0928 \u0915\u0947 \u0932\u093f\u090f \u0939\u0948 \u2014 \u090f\u0915 \u0915\u0941\u0932 \u0915\u0947 \u0938\u0902\u092c\u0902\u0927\u0940 \u0938\u092e\u093e\u0928 \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0928\u0939\u0940\u0902 \u0939\u094b\u0924\u0947, \u0915\u0941\u091b \u0935\u093f\u0937\u0948\u0932\u0947 \u092d\u0940 \u0939\u094b\u0924\u0947 \u0939\u0948\u0902\u0964 \u0915\u0947\u0935\u0932 \u0936\u0948\u0915\u094d\u0937\u0923\u093f\u0915, \u091a\u093f\u0915\u093f\u0924\u094d\u0938\u093e \u0938\u0932\u093e\u0939 \u0928\u0939\u0940\u0902 \u2014 \u0939\u0930 \u092a\u094d\u0930\u0935\u093f\u0937\u094d\u091f\u093f \u0915\u0940 \u0905\u092a\u0928\u0940 \u091a\u0947\u0924\u093e\u0935\u0928\u0940 \u092a\u0922\u093c\u0947\u0902 \u0914\u0930 \u0938\u094d\u0935\u092f\u0902 \u0914\u0937\u0927\u093f \u0928 \u0932\u0947\u0902\u0964");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.family = "all";
    var sel = document.getElementById("dgHerbKulSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbKulWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbKulWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Family", "कुल");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbKulSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis by their botanical family",
      "वानस्पतिक कुल के अनुसार औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All families", "सभी कुल");
    sel.appendChild(all);
    families().forEach(function (f) {
      var opt = document.createElement("option");
      opt.value = f;
      opt.textContent = f;
      sel.appendChild(opt);
    });
    sel.value = state.family;
    sel.addEventListener("change", function () {
      state.family = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbAzWrap") ||
        document.getElementById("dgHerbPartWrap") ||
        document.getElementById("dgHerbCautionWrap") ||
        document.getElementById("dgHerbGunaWrap") ||
        document.getElementById("dgHerbSortWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools)
        tools.insertBefore(wrap, anchor);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgKulBound) {
      clear.dataset.dgKulBound = "1";
      clear.addEventListener("click", function () {
        if (state.family === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgKul) {
    var _clearAllKul = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllKul.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgKul = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbKulDebug = {
    state: function () { return { family: state.family }; },
    match: match, inject: inject, reset: reset,
    families: families
  };
})();

/* ---------- Books: chapter progress bar in the reader (z137) ----------
   Research: Kobo shows a progress bar at the bottom of each page
   with chapter and book progress in header/footer, and lets the
   reader hide it under Reading settings > Reading progress;
   Kindle likewise offers page / time-left / off (searched this
   run). Gurukul's clean reader showed only "Page x / y" text at
   the foot, so how far through the chapter you are took mental
   arithmetic. This guarded module adds one quiet gold line just
   above the page foot, filled in proportion to the existing
   page number (x of y in this chapter — the same numbers the
   foot already shows, nothing new counted or claimed), with a
   "Progress bar" button in the Aa popover to hide it, remembered
   on this device only (dgSettingsV1.chapterProgress, other
   settings preserved). It is not a loading line: it sits inside
   the book page, above the foot, never at the top of the app.
   No book text, saved place or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadChapterProgress) return;
  window.__dgReadChapterProgress = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function shown() { return settings().chapterProgress !== "off"; }
  function label() {
    if (shown()) return hi() ? "प्रगति रेखा: चालू" : "Progress bar: On";
    return hi() ? "प्रगति रेखा: बंद" : "Progress bar: Off";
  }
  function parse(numEl) {
    var m = /(\d+)\s*\/\s*(\d+)/.exec((numEl && numEl.textContent) || "");
    if (!m) return null;
    var at = parseInt(m[1], 10), total = parseInt(m[2], 10);
    if (!(total > 1) || !(at >= 1)) return null;
    return { at: Math.min(at, total), total: total,
             pct: Math.round((Math.min(at, total) / total) * 100) };
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgChapterProgressBtn{white-space:nowrap}" +
    ".dgChapterProgress{height:4px;border-radius:999px;margin:22px 0 0;" +
    "background:#c5a15a33;overflow:hidden}" +
    ".dgChapterProgress i{display:block;height:100%;border-radius:999px;" +
    "background:linear-gradient(90deg,#173D2C,#C5A15A);" +
    "transition:width .35s ease}" +
    "@media print{.dgChapterProgress{display:none!important}}";
  document.head.appendChild(css);
  function paint() {
    document.querySelectorAll("#bookReader .dgPageFoot").forEach(function (foot) {
      var cur = parse(foot.querySelector(".dgPageNum"));
      var bar = foot.parentNode &&
        foot.parentNode.querySelector(":scope > .dgChapterProgress");
      if (!shown() || !cur) { if (bar) bar.remove(); return; }
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "dgChapterProgress";
        bar.setAttribute("role", "progressbar");
        bar.setAttribute("aria-valuemin", "0");
        bar.setAttribute("aria-valuemax", "100");
        bar.appendChild(document.createElement("i"));
        foot.parentNode.insertBefore(bar, foot);
      }
      bar.setAttribute("aria-valuenow", String(cur.pct));
      bar.setAttribute("aria-label", hi()
        ? "अध्याय की प्रगति" : "Chapter progress");
      bar.title = hi() ? "अध्याय की प्रगति" : "Chapter progress";
      bar.firstChild.style.width = cur.pct + "%";
    });
  }
  function inject() {
    paint();
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgChapterProgressBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgChapterProgressBtn";
        btn.addEventListener("click", function () {
          try {
            var s = settings();
            s.chapterProgress = shown() ? "off" : "on";
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          btn.textContent = label();
          btn.setAttribute("aria-label", label());
          btn.setAttribute("aria-pressed", shown() ? "true" : "false");
          paint();
        });
        var anchor = pop.querySelector(".dgAutoTurnBtn") ||
                     pop.querySelector(".dgParaSpacingBtn") ||
                     pop.querySelector(".dgWordSpacingBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label();
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed", shown() ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadChapterProgressDebug = {
    shown: shown, inject: inject, paint: paint, parse: parse, label: label
  };
})();

/* ---------- Aushadhi: shastra (classical source) filter (z140) ----------
   Research: Ayurveda study resources organise plants by the
   classical text that cites them — JNU's Ayurveda Search offers
   separate Charaka, Sushruta and Bhavaprakasha Nighantu searches,
   and the Singh-Chunekar Brihattrayi glossary index lets a reader
   start from a text and passage to see every plant cited there
   (searched this run). Gurukul entries already store their
   shastra references and the detail page shows them, but the
   encyclopedia could not be browsed by source text, so a student
   reading one samhita could not shelve the aushadhis by it.
   This guarded module adds one quiet "Shastra" select beside the
   other filters, offering only sources actually present in the
   stored entries, matching ONLY each entry's stored reference
   list — it adds no new claim about any plant. The note carries
   the safety lesson plainly: being mentioned in a classical
   text does not make anything safe or suitable for anyone, and
   some cited plants are poisonous. No dosage, no preparation,
   no treatment advice. Session-only like the other filters;
   Clear filters and the empty-state Clear all reset it. No
   counts shown; no entry text, warning badge or saved data is
   touched. */
(function () {
  "use strict";
  if (window.__dgHerbShastra) return;
  window.__dgHerbShastra = true;
  var state = { source: "all" };
  var HI_NAMES = {
    "Charaka Samhita": "चरक संहिता",
    "Sushruta Samhita": "सुश्रुत संहिता",
    "Ashtanga Hridaya": "अष्टांग हृदय",
    "Bhavaprakasha Nighantu": "भावप्रकाश निघण्टु",
    "Dhanvantari Nighantu": "धन्वन्तरि निघण्टु",
    "Ayurvedic Pharmacopoeia of India": "आयुर्वेदिक फार्माकोपिया ऑफ इंडिया",
    "Rasa-shastra / Visha tradition": "रस-शास्त्र / विष परंपरा"
  };
  function sources() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      ((h && h.refs) || []).forEach(function (r) {
        var name = String(r || "").trim();
        if (name && !seen[name]) { seen[name] = 1; out.push(name); }
      });
    });
    return out.sort();
  }
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function display(name) { return hi() && HI_NAMES[name] ? HI_NAMES[name] : name; }
  function match(h, key) {
    var k = key || state.source;
    if (k === "all") return true;
    if (!h || !h.refs) return false;
    return h.refs.some(function (r) { return String(r).trim() === k; });
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgShastra) {
    var _herbSortedShastra = herbSorted;
    herbSorted = function () {
      var list = _herbSortedShastra.apply(this, arguments);
      if (state.source === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgShastra = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbShastraNote");
    if (state.source === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbShastraNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose stored references include \u201c" +
        display(state.source) + "\u201d. A mention in a classical " +
        "text does not make anything safe or suitable for anyone " +
        "\u2014 some cited plants are poisonous. Educational only, " +
        "not medical advice \u2014 read every entry's own caution " +
        "and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनके संग्रहित संदर्भों में \u201c" +
        display(state.source) + "\u201d है। किसी शास्त्र में उल्लेख " +
        "होने से कोई वस्तु किसी के लिए सुरक्षित या उपयुक्त नहीं हो " +
        "जाती \u2014 कुछ उल्लिखित पौधे विषैले भी हैं। केवल शैक्षणिक, " +
        "चिकित्सा सलाह नहीं \u2014 हर प्रविष्टि की अपनी चेतावनी " +
        "पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.source = "all";
    var sel = document.getElementById("dgHerbShastraSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbShastraWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbShastraWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Shastra", "शास्त्र");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbShastraSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis by the classical source listed for them",
      "उनके लिए दर्ज शास्त्र-स्रोत के अनुसार औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All sources", "सभी स्रोत");
    sel.appendChild(all);
    sources().forEach(function (name) {
      var opt = document.createElement("option");
      opt.value = name;
      opt.textContent = display(name);
      sel.appendChild(opt);
    });
    sel.value = state.source;
    sel.addEventListener("change", function () {
      state.source = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbKulWrap") ||
        document.getElementById("dgHerbAzWrap") ||
        document.getElementById("dgHerbPartWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgShastraBound) {
      clear.dataset.dgShastraBound = "1";
      clear.addEventListener("click", function () {
        if (state.source === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgShastra) {
    var _clearAllShastra = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllShastra.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgShastra = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbShastraDebug = {
    state: function () { return { source: state.source }; },
    match: match, inject: inject, reset: reset,
    sources: sources
  };
})();

/* ---------- Books: focus reading, bars away (z142) ----------
   Research: Kindle hides its reading toolbar while you read and
   brings it back with a tap near the centre/top of the page, and
   Google Play Books is testing a Focus mode for distraction-free
   reading (searched this run). Gurukul's clean reader keeps a
   fixed top bar and a fixed bottom bar over every page, so dense
   shloka + meaning pages always share the screen with controls.
   This guarded module adds a "Focus" button in the Aa popover:
   on, both bars step away and only the page remains, with one
   small quiet exit chip (and Esc) to bring them back. It is
   session-only on purpose — never remembered, so nobody can open
   a book and find the controls mysteriously gone — and it ends
   by itself when the reader closes. Honest limit: a web page
   cannot silence phone notifications; that stays the phone's own
   Do Not Disturb, and the button title says so. No book text,
   saved place, page turn or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadFocus) return;
  window.__dgReadFocus = true;
  var on = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function label() {
    return on ? L("Focus: On", "ध्यान: चालू")
              : L("Focus: Off", "ध्यान: बंद");
  }
  function readerOpen() {
    var r = document.getElementById("bookReader");
    return !!(r && r.classList.contains("dgClean") &&
              r.classList.contains("open") &&
              getComputedStyle(r).display !== "none");
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgFocusBtn{white-space:nowrap}" +
    "html.dgReadFocusOn .dgReaderTop," +
    "html.dgReadFocusOn .dgReaderBar{display:none!important}" +
    ".dgFocusExit{position:fixed;right:12px;" +
    "bottom:max(12px,env(safe-area-inset-bottom));z-index:96;" +
    "min-width:44px;min-height:44px;border-radius:999px;" +
    "border:1px solid #c5a15a88;background:#173D2Ce6;" +
    "color:#f7f1de;font:inherit;font-size:.82rem;" +
    "padding:8px 14px;cursor:pointer;opacity:.82}" +
    ".dgFocusExit:active{opacity:1}" +
    "@media print{.dgFocusExit{display:none!important}}";
  document.head.appendChild(css);
  function paint() {
    document.documentElement.classList.toggle("dgReadFocusOn", on);
    var chip = document.getElementById("dgFocusExit");
    if (on && readerOpen()) {
      if (!chip) {
        chip = document.createElement("button");
        chip.type = "button";
        chip.id = "dgFocusExit";
        chip.className = "dgFocusExit";
        chip.addEventListener("click", function () { set(false); });
        document.body.appendChild(chip);
      }
      var text = L("✕ Focus", "✕ ध्यान");
      if (chip.textContent !== text) chip.textContent = text;
      chip.setAttribute("aria-label", L(
        "Leave focus reading and show the reader bars again",
        "ध्यान-पठन से बाहर आएँ और पाठक पट्टियाँ फिर दिखाएँ"));
    } else if (chip) chip.remove();
    document.querySelectorAll(".dgFocusBtn").forEach(function (btn) {
      var want = label();
      if (btn.textContent !== want) btn.textContent = want;
      btn.setAttribute("aria-label", want);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function set(v) {
    on = !!v;
    if (on) document.querySelectorAll(".dgLangPop").forEach(
      function (pop) { pop.hidden = true; });
    paint();
  }
  document.addEventListener("keydown", function (e) {
    if (on && (e.key === "Escape" || e.key === "Esc")) {
      /* Esc leaves focus only; it must not also close the book. */
      e.stopImmediatePropagation();
      e.preventDefault();
      set(false);
    }
  }, true);
  function inject() {
    if (on && !readerOpen()) { on = false; }
    paint();
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgFocusBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgFocusBtn";
        btn.title = L(
          "Hide the reader bars and keep only the page. " +
          "Phone notifications stay your phone's own setting.",
          "पाठक पट्टियाँ छिपाकर केवल पृष्ठ रखें। " +
          "फ़ोन सूचनाएँ आपके फ़ोन की अपनी सेटिंग रहेंगी।");
        btn.addEventListener("click", function () { set(!on); });
        var anchor = pop.querySelector(".dgChapterProgressBtn") ||
                     pop.querySelector(".dgAutoTurnBtn") ||
                     pop.querySelector(".dgParaSpacingBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      paint();
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadFocusDebug = {
    isOn: function () { return on; },
    set: set, inject: inject, paint: paint, label: label,
    readerOpen: readerOpen
  };
})();

/* ---------- Aushadhi: card density Comfortable / Compact (z143) ----------
   Research: Gmail and Google Drive offer a Density choice
   (Comfortable / Compact) so a long list can show more rows on
   one screen without changing any content (searched this run).
   Gurukul's Aushadhi grid had one fixed roomy card size, so
   scanning many entries on a phone meant long scrolling.
   This guarded module adds one quiet density button beside the
   result count: Compact makes smaller two-column cards on a
   phone (name, botanical name, photo and safety badge stay
   visible; only the long description paragraph steps away),
   Comfortable is the unchanged default. Remembered on device.
   No entry text, filter, warning or saved data is touched. */
(function () {
  "use strict";
  if (window.__dgHerbDensity) return;
  window.__dgHerbDensity = true;
  var KEY = "dgHerbDensityV1";
  var mode = "comfortable";
  try { if (localStorage.getItem(KEY) === "compact") mode = "compact"; } catch (e) {}
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function label() {
    return mode === "compact"
      ? L("Cards: Compact", "कार्ड: सघन")
      : L("Cards: Comfortable", "कार्ड: आरामदायक");
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgHerbDensityBtn{min-height:44px;border:1px solid #c5a15a88;" +
    "border-radius:999px;background:transparent;color:inherit;" +
    "font:inherit;font-size:.85rem;padding:8px 14px;cursor:pointer;margin:4px 0}" +
    "html.dgHerbCompact #ayurveda .herbGrid{" +
    "grid-template-columns:repeat(auto-fill,minmax(170px,1fr))!important;gap:10px!important}" +
    "@media(max-width:560px){html.dgHerbCompact #ayurveda .herbGrid{" +
    "grid-template-columns:1fr 1fr!important}}" +
    "html.dgHerbCompact #ayurveda .herbCard{padding:10px!important}" +
    "html.dgHerbCompact #ayurveda .herbCard p:not(.bot){display:none!important}" +
    "html.dgHerbCompact #ayurveda .herbCard .herbPhoto," +
    "html.dgHerbCompact #ayurveda .herbCard img{" +
    "height:92px!important;width:100%!important;object-fit:cover}" +
    "@media print{.dgHerbDensityBtn{display:none!important}}";
  document.head.appendChild(css);
  function paint() {
    document.documentElement.classList.toggle("dgHerbCompact", mode === "compact");
    document.querySelectorAll(".dgHerbDensityBtn").forEach(function (btn) {
      var want = label();
      if (btn.textContent !== want) btn.textContent = want;
      btn.setAttribute("aria-label", L(
        "Aushadhi card size: " + want + ". Tap to change.",
        "औषधि कार्ड आकार: " + want + "। बदलने के लिए छुएँ।"));
      btn.setAttribute("aria-pressed", mode === "compact" ? "true" : "false");
    });
  }
  function set(v) {
    mode = (v === "compact") ? "compact" : "comfortable";
    try { localStorage.setItem(KEY, mode); } catch (e) {}
    paint();
  }
  function inject() {
    var count = document.getElementById("herbCount");
    if (!count || !count.parentNode) return;
    var btn = document.getElementById("dgHerbDensityBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbDensityBtn";
      btn.className = "dgHerbDensityBtn";
      btn.addEventListener("click", function () {
        set(mode === "compact" ? "comfortable" : "compact");
      });
      count.parentNode.insertBefore(btn, count.nextSibling);
    }
    paint();
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  paint();
  window.dgHerbDensityDebug = {
    mode: function () { return mode; },
    set: set, inject: inject, paint: paint, label: label
  };
})();

/* ---------- Books: reader brightness in the Aa popover (z145) ----------
   Research: Kindle reading apps put a screen-brightness slider in
   the Aa reading settings (Amazon's accessible reading options,
   searched this run), because a bright page at night strains the
   eyes even when the page colour is warm. Gurukul's reader already
   had page colour (dgReadThemeV1), size, font, spacing and focus,
   but no way to soften the page itself. This guarded module adds
   one quiet "Brightness" button to the existing Aa text popover:
   each tap cycles Full -> Soft -> Dim -> Full, dimming only the
   book page inside the paged reader (never the bars, menus or the
   rest of the site). The choice is remembered on this device only
   (dgSettingsV1.readBrightness, other settings preserved) and Full
   is the unchanged default look. No book text, saved place or
   voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadBrightness) return;
  window.__dgReadBrightness = true;
  var SET_KEY = "dgSettingsV1";
  var VALUES = ["full", "soft", "dim"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = settings().readBrightness;
    return VALUES.indexOf(v) > -1 ? v : "full";
  }
  function apply(v) {
    if (v === "full")
      document.documentElement.removeAttribute("data-read-brightness");
    else
      document.documentElement.setAttribute("data-read-brightness", v);
  }
  function label(v) {
    if (v === "soft") return hi() ? "चमक: नरम" : "Brightness: Soft";
    if (v === "dim") return hi() ? "चमक: धीमी" : "Brightness: Dim";
    return hi() ? "चमक: पूरी" : "Brightness: Full";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop{flex-wrap:wrap;justify-content:center;" +
    "max-width:min(560px,96vw);max-height:46vh;overflow-y:auto}" +
    ".dgLangPop .dgBrightnessBtn{white-space:nowrap}" +
    "html[data-read-brightness=\"soft\"] #bookReader.dgClean .pageIn.dgPaged" +
    "{filter:brightness(.86)}" +
    "html[data-read-brightness=\"dim\"] #bookReader.dgClean .pageIn.dgPaged" +
    "{filter:brightness(.68)}" +
    "@media print{#bookReader.dgClean .pageIn.dgPaged{filter:none!important}}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgBrightnessBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgBrightnessBtn";
        btn.addEventListener("click", function () {
          var next = VALUES[(VALUES.indexOf(current()) + 1) % VALUES.length];
          try {
            var s = settings();
            s.readBrightness = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next !== "full" ? "true" : "false");
        });
        var focus = pop.querySelector(".dgFocusBtn");
        if (focus && focus.nextSibling)
          pop.insertBefore(btn, focus.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() !== "full" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadBrightnessDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: saved views, named filter recipes (z146) ----------
   Research: Notion and Airtable let a reader save a named view —
   a stored recipe of filters plus sort over the same data, so a
   useful slice ("my Monday view") returns in one tap instead of
   being rebuilt control by control (searched this run). Gurukul's
   Aushadhi shelf has grown many study filters (category, dosha,
   part, virya, rasa, guna, vipaka, caution, useful part, A-Z,
   kul, shastra, hide-poisonous, sort, search) but a combination a
   student returns to — say, Sheeta virya roots in one shastra —
   had to be set again every visit. This guarded module adds one
   quiet "Saved views" row under the tools: name the current
   filter recipe and save it on this device only (dgHerbViewsV1,
   at most 8, same name overwrites), tap a chip to re-apply the
   whole recipe through each control's own change handler so
   every filter module stays in sync, and remove a view with its
   small x. A view stores filter choices only — never results,
   never entry text — so cautions and poisonous badges always
   come from the live entries. Educational only; no dosage, no
   preparation, no treatment advice is added. */
(function () {
  "use strict";
  if (window.__dgHerbViews) return;
  window.__dgHerbViews = true;
  var KEY = "dgHerbViewsV1", MAX = 8;
  var SELECTS = ["herbCat", "herbDosha", "herbPart", "herbVirya",
    "herbRasa", "dgHerbSort", "dgHerbGuna", "dgHerbVipaka",
    "dgHerbCautionSel", "dgHerbPartSel", "dgHerbAzSel",
    "dgHerbKulSel", "dgHerbShastraSel"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function views() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return x && typeof x.name === "string" && x.name &&
          x.recipe && typeof x.recipe === "object";
      }) : [];
    } catch (e) { return []; }
  }
  function store(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); }
    catch (e) {}
  }
  function capture() {
    var recipe = { selects: {}, search: "", hideToxic: false };
    SELECTS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) recipe.selects[id] = el.value;
    });
    var search = document.getElementById("herbSearch");
    if (search) recipe.search = search.value || "";
    var pill = document.getElementById("dgHerbHideToxicPill");
    if (pill) recipe.hideToxic =
      pill.getAttribute("aria-pressed") === "true";
    return recipe;
  }
  function isPlain(recipe) {
    if (recipe.search || recipe.hideToxic) return false;
    return Object.keys(recipe.selects).every(function (id) {
      var v = recipe.selects[id];
      return v === "all" || v === "" || v === "az" || v === "name";
    });
  }
  function fire(el, type) {
    try { el.dispatchEvent(new Event(type, { bubbles: true })); }
    catch (e) {
      var ev = document.createEvent("Event");
      ev.initEvent(type, true, false);
      el.dispatchEvent(ev);
    }
  }
  function apply(recipe) {
    if (!recipe) return;
    SELECTS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !(id in recipe.selects)) return;
      var want = recipe.selects[id];
      var known = Array.prototype.some.call(el.options, function (o) {
        return o.value === want;
      });
      el.value = known ? want : (el.options[0] ? el.options[0].value : "");
      fire(el, "change");
    });
    var search = document.getElementById("herbSearch");
    if (search) {
      search.value = recipe.search || "";
      fire(search, "input");
    }
    var pill = document.getElementById("dgHerbHideToxicPill");
    if (pill && (pill.getAttribute("aria-pressed") === "true") !==
        !!recipe.hideToxic) pill.click();
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
  }
  function toast(msg) {
    if (typeof window.dgToast === "function") dgToast(msg);
  }
  function save(name) {
    name = String(name || "").trim().slice(0, 40);
    var recipe = capture();
    if (!name) {
      toast(L("Give this view a name first.",
              "पहले इस दृश्य को नाम दें।"));
      return false;
    }
    if (isPlain(recipe)) {
      toast(L("Set at least one filter or search, then save the view.",
              "पहले कम से कम एक फ़िल्टर या खोज चुनें, फिर दृश्य सहेजें।"));
      return false;
    }
    var list = views().filter(function (x) {
      return x.name.toLowerCase() !== name.toLowerCase();
    });
    list.unshift({ name: name, recipe: recipe });
    store(list);
    paint();
    toast(L("View saved on this device: " + name,
            "दृश्य इस उपकरण पर सहेजा गया: " + name));
    return true;
  }
  function remove(name) {
    store(views().filter(function (x) { return x.name !== name; }));
    paint();
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgHerbViews{display:flex;flex-wrap:wrap;gap:8px;align-items:center;" +
    "margin:10px 0 2px}" +
    ".dgHerbViews .dgViewsLabel{font-size:.85rem;font-weight:700;" +
    "color:var(--muted,#666)}" +
    ".dgHerbViewChip{display:inline-flex;align-items:center;gap:2px;" +
    "border:1px solid #c5a15a88;border-radius:999px;overflow:hidden}" +
    ".dgHerbViewChip button{min-height:44px;background:transparent;" +
    "border:none;color:inherit;font:inherit;font-size:.88rem;" +
    "cursor:pointer;padding:8px 6px 8px 14px}" +
    ".dgHerbViewChip .dgViewDel{padding:8px 12px 8px 4px;" +
    "color:var(--muted,#666)}" +
    ".dgHerbViews input{min-height:44px;border:1px solid var(--line,#ddd);" +
    "border-radius:999px;background:transparent;color:inherit;" +
    "font:inherit;font-size:.88rem;padding:8px 14px;max-width:180px}" +
    ".dgHerbViews .dgViewSave{min-height:44px;border:1px solid #c5a15a88;" +
    "border-radius:999px;background:transparent;color:inherit;" +
    "font:inherit;font-size:.88rem;padding:8px 14px;cursor:pointer}" +
    ".dgHerbViews button:focus-visible,.dgHerbViews input:focus-visible" +
    "{outline:3px solid #c5a15a55;outline-offset:2px}" +
    "@media print{.dgHerbViews{display:none!important}}";
  document.head.appendChild(css);
  function paint() {
    var row = document.getElementById("dgHerbViews");
    if (!row) return;
    var langMark = hi() ? "hi" : "en";
    var list = views();
    var sig = langMark + "|" + list.map(function (x) {
      return x.name;
    }).join("|");
    if (row.getAttribute("data-sig") === sig) return;
    row.setAttribute("data-sig", sig);
    row.innerHTML = "";
    var label = document.createElement("span");
    label.className = "dgViewsLabel";
    label.textContent = L("Saved views:", "सहेजे दृश्य:");
    row.appendChild(label);
    list.forEach(function (view) {
      var chip = document.createElement("span");
      chip.className = "dgHerbViewChip";
      var main = document.createElement("button");
      main.type = "button";
      main.textContent = view.name;
      main.setAttribute("aria-label", L(
        "Apply saved Aushadhi view " + view.name +
          ". Educational only — read every entry's own caution.",
        "सहेजा औषधि दृश्य लगाएँ " + view.name +
          "। केवल शैक्षणिक — हर प्रविष्टि की चेतावनी पढ़ें।"));
      main.addEventListener("click", function () {
        apply(view.recipe);
        toast(L("View applied: " + view.name +
                ". Educational only — read every entry's caution.",
                "दृश्य लगा: " + view.name +
                "। केवल शैक्षणिक — हर प्रविष्टि की चेतावनी पढ़ें।"));
      });
      var del = document.createElement("button");
      del.type = "button";
      del.className = "dgViewDel";
      del.textContent = "\u00d7";
      del.setAttribute("aria-label", L(
        "Remove saved view " + view.name,
        "सहेजा दृश्य हटाएँ " + view.name));
      del.addEventListener("click", function () { remove(view.name); });
      chip.appendChild(main);
      chip.appendChild(del);
      row.appendChild(chip);
    });
    var input = document.createElement("input");
    input.type = "text";
    input.id = "dgHerbViewName";
    input.maxLength = 40;
    input.placeholder = L("Name this view", "दृश्य का नाम");
    input.setAttribute("aria-label", L(
      "Name for the current Aushadhi filter view",
      "वर्तमान औषधि फ़िल्टर दृश्य का नाम"));
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dgViewSave";
    btn.id = "dgHerbViewSave";
    btn.textContent = L("Save view", "दृश्य सहेजें");
    function doSave() {
      if (save(input.value)) input.value = "";
    }
    btn.addEventListener("click", doSave);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); doSave(); }
    });
    row.appendChild(input);
    row.appendChild(btn);
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    if (!document.getElementById("dgHerbViews")) {
      var row = document.createElement("div");
      row.id = "dgHerbViews";
      row.className = "dgHerbViews";
      tools.parentNode.insertBefore(row, tools.nextSibling);
    }
    paint();
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbViewsDebug = {
    views: views, capture: capture, apply: apply, save: save,
    remove: remove, inject: inject, isPlain: isPlain
  };
})();

/* ---------- Books: gentle page-turn animation (z148) ----------
   Research: Kindle and Apple Books offer a page-turn animation in
   the Aa reading settings — the new page slides in instead of
   snapping, so the page boundary is clear and reading feels like
   turning a real book page (searched this run). Gurukul's paged
   reader changed pages instantly. This guarded module adds one
   quiet "Page turn" button to the existing Aa text popover:
   Gentle (default) plays a short slide-and-settle when the page
   actually changes, in the direction turned; Off restores the
   instant change. The choice is remembered on this device only
   (dgSettingsV1.pageTurn, other settings preserved). Devices set
   to reduced motion never animate, print is unaffected, and no
   book text, saved place or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgPageTurn) return;
  window.__dgPageTurn = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    return settings().pageTurn === "off" ? "off" : "gentle";
  }
  function label(v) {
    if (v === "off") return hi() ? "पृष्ठ पलटना: बंद" : "Page turn: Off";
    return hi() ? "पृष्ठ पलटना: नरम" : "Page turn: Gentle";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgPageTurnBtn{white-space:nowrap}" +
    "@keyframes dgTurnNext{from{opacity:.25;transform:translateX(26px)}" +
    "to{opacity:1;transform:translateX(0)}}" +
    "@keyframes dgTurnPrev{from{opacity:.25;transform:translateX(-26px)}" +
    "to{opacity:1;transform:translateX(0)}}" +
    "#bookReader.dgClean .pageIn.dgPaged.dgTurnNext" +
    "{animation:dgTurnNext .32s ease-out}" +
    "#bookReader.dgClean .pageIn.dgPaged.dgTurnPrev" +
    "{animation:dgTurnPrev .32s ease-out}" +
    "@media (prefers-reduced-motion:reduce){" +
    "#bookReader.dgClean .pageIn.dgPaged.dgTurnNext," +
    "#bookReader.dgClean .pageIn.dgPaged.dgTurnPrev{animation:none}}" +
    "@media print{#bookReader.dgClean .pageIn.dgPaged{animation:none!important}}";
  document.head.appendChild(css);
  var lastSig = null, lastNum = null, turns = 0;
  function pageEl() {
    return document.querySelector("#bookReader.open #bookPage .pageIn.dgPaged");
  }
  function signature(page) {
    var num = page.querySelector(".dgPageNum");
    var head = page.querySelector("h3");
    var first = page.querySelector(".verseItem:not(.dgPgHide), p:not(.dgPgHide)");
    return {
      sig: ((head && head.textContent) || "") + "|" +
        ((num && num.textContent) || "") + "|" +
        (((first && first.textContent) || "").trim().slice(0, 80)),
      num: num ? parseInt((num.textContent || "").replace(/[^0-9/]/g, "")
        .split("/")[0], 10) : NaN
    };
  }
  function watch() {
    var page = pageEl();
    if (!page) { lastSig = null; lastNum = null; return; }
    var now = signature(page);
    if (lastSig === null) { lastSig = now.sig; lastNum = now.num; return; }
    if (now.sig === lastSig) return;
    var dir = (isFinite(now.num) && isFinite(lastNum) && now.num < lastNum)
      ? "dgTurnPrev" : "dgTurnNext";
    lastSig = now.sig; lastNum = now.num;
    if (current() !== "gentle") return;
    page.classList.remove("dgTurnNext", "dgTurnPrev");
    void page.offsetWidth;
    page.classList.add(dir);
    turns++;
    setTimeout(function () { page.classList.remove(dir); }, 400);
  }
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgPageTurnBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgPageTurnBtn";
        btn.addEventListener("click", function () {
          var next = current() === "gentle" ? "off" : "gentle";
          try {
            var s = settings();
            s.pageTurn = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed",
            next === "gentle" ? "true" : "false");
        });
        var bright = pop.querySelector(".dgBrightnessBtn");
        if (bright && bright.nextSibling)
          pop.insertBefore(btn, bright.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() === "gentle" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(function () { inject(); watch(); }, 300);
  setTimeout(function () { inject(); watch(); }, 500);
  window.dgPageTurnDebug = {
    current: current, inject: inject, watch: watch, label: label,
    turns: function () { return turns; }
  };
})();

/* ---------- Aushadhi: not yet studied (z149) ----------
   Research: Kindle's library filter offers Read / Unread side by
   side, so a reader can hide what is finished and see only what
   remains (Amazon help / Kindle guides, searched this run).
   Gurukul Aushadhi had "Studied only" (z94) but no inverse: a
   student working through the encyclopaedia still scrolled past
   every entry already ticked off. This guarded module adds a
   quiet "Not yet studied" pill beside it. The two pills are
   mutually exclusive (turning one on turns the other off), the
   pill appears only once something is marked studied (before
   that it would show the whole shelf unchanged), Clear resets
   it, and it is session-only like its neighbour. It reads the
   same on-device studied list (dgHerbStudiedV1) and touches no
   entry text, caution badge or safety note; no counts are
   displayed and no dosage or treatment claim is made —
   educational only. */
(function () {
  "use strict";
  if (window.__dgHerbNotStudied) return;
  window.__dgHerbNotStudied = true;
  var KEY = "dgHerbStudiedV1", onlyNew = false;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function studied() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return typeof x === "string" && x;
      }) : [];
    } catch (e) { return []; }
  }
  function styleOnce() {
    if (document.getElementById("dgHerbNotStudiedStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbNotStudiedStyle";
    st.textContent =
      ".dgHerbNotStudiedPill{min-height:44px;padding:8px 16px;" +
      "border-radius:999px;border:1px solid #C5A15A;background:transparent;" +
      "color:var(--ink,#222);font-weight:700;cursor:pointer;" +
      "margin:10px 0 2px 8px}" +
      ".dgHerbNotStudiedPill[aria-pressed=\"true\"]" +
      "{background:#173D2C;color:#f7f1de}" +
      "@media print{.dgHerbNotStudiedPill{display:none!important}}";
    document.head.appendChild(st);
  }
  function rerender() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintPill();
  }
  function paintPill() {
    var alpha = document.getElementById("herbAlpha");
    if (!alpha) return;
    var pill = document.getElementById("dgHerbNotStudiedPill");
    if (!studied().length) {
      if (onlyNew) { onlyNew = false; }
      if (pill) pill.remove();
      return;
    }
    styleOnce();
    if (!pill) {
      pill = document.createElement("button");
      pill.type = "button";
      pill.id = "dgHerbNotStudiedPill";
      pill.className = "dgHerbNotStudiedPill";
      pill.addEventListener("click", function () {
        var turningOn = !onlyNew;
        if (turningOn) {
          var other = document.getElementById("dgHerbStudiedPill");
          if (other && other.getAttribute("aria-pressed") === "true")
            other.click();
        }
        onlyNew = turningOn;
        rerender();
      });
      var studiedPill = document.getElementById("dgHerbStudiedPill");
      if (studiedPill && studiedPill.nextSibling)
        alpha.parentNode.insertBefore(pill, studiedPill.nextSibling);
      else if (studiedPill)
        alpha.parentNode.insertBefore(pill, alpha);
      else
        alpha.parentNode.insertBefore(pill, alpha);
    }
    var label = A("Not yet studied", "अभी अध्ययन नहीं किया");
    if (pill.textContent !== label) pill.textContent = label;
    pill.setAttribute("aria-pressed", onlyNew ? "true" : "false");
    pill.setAttribute("aria-label", A(
      "Show only aushadhis not yet marked as studied",
      "केवल वे औषधियाँ दिखाएँ जिनका अध्ययन अभी चिह्नित नहीं है"));
  }
  /* If "Studied only" is switched on while this pill is on, the
     two would cancel out to an empty shelf — yield to it. */
  function yieldToStudied() {
    if (!onlyNew) return;
    var other = document.getElementById("dgHerbStudiedPill");
    if (other && other.getAttribute("aria-pressed") === "true") {
      onlyNew = false;
      rerender();
    }
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgNotStudied) {
    var _herbSortedNs = herbSorted;
    herbSorted = function () {
      var list = _herbSortedNs.apply(this, arguments);
      if (!onlyNew) return list;
      var done = studied();
      return list.filter(function (x) {
        return x.h && done.indexOf(x.h.n) === -1;
      });
    };
    herbSorted.__dgNotStudied = true;
  }
  if (typeof renderHerbs === "function" && !renderHerbs.__dgNotStudied) {
    var _renderHerbsNs = renderHerbs;
    renderHerbs = function () {
      var r = _renderHerbsNs.apply(this, arguments);
      try { paintPill(); } catch (e) {}
      return r;
    };
    renderHerbs.__dgNotStudied = true;
  }
  var clear = document.getElementById("herbClear");
  if (clear && !clear.dataset.dgNotStudiedBound) {
    clear.dataset.dgNotStudiedBound = "1";
    clear.addEventListener("click", function () {
      if (!onlyNew) return;
      onlyNew = false;
      rerender();
    });
  }
  setInterval(function () {
    try { yieldToStudied(); paintPill(); } catch (e) {}
  }, 1200);
  window.dgHerbNotStudiedDebug = {
    paintPill: paintPill,
    onlyNew: function () { return onlyNew; },
    studied: studied
  };
})();

/* ---------- Books: word breaks / hyphenation (z151) ----------
   Research: justified ebook text needs hyphenation or the word
   gaps stretch into "rivers" of white space, especially on a
   narrow phone page at a larger font size; Kindle hyphenates
   automatically with built-in dictionaries, and reading systems
   hyphenate only text whose language is declared (searched this
   run). Gurukul's reader offers justified alignment but never
   broke a long English word, so justified pages could show wide
   uneven gaps. This guarded module adds one quiet "Word breaks"
   button to the existing Aa text popover: On lets the browser
   hyphenate English paragraphs and list items inside the paged
   reader only; Off (the unchanged default) keeps every word
   whole. Sanskrit shloka and Hindi text are never touched: the
   rule applies only when the page language is English and verse
   items are explicitly excluded, so Devanagari conjuncts and
   matras are never pulled apart. The choice is remembered on
   this device only (dgSettingsV1.wordBreaks, other settings
   preserved). No book text, saved place or voice behaviour is
   touched. */
(function () {
  "use strict";
  if (window.__dgReadWordBreaks) return;
  window.__dgReadWordBreaks = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    return settings().wordBreaks === "on" ? "on" : "off";
  }
  function apply(v) {
    if (v === "on")
      document.documentElement.setAttribute("data-read-word-breaks", "on");
    else
      document.documentElement.removeAttribute("data-read-word-breaks");
  }
  function label(v) {
    if (v === "on") return hi() ? "शब्द-विभाजन: चालू" : "Word breaks: On";
    return hi() ? "शब्द-विभाजन: बंद" : "Word breaks: Off";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgWordBreaksBtn{white-space:nowrap}" +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged p," +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged li" +
    "{hyphens:auto;-webkit-hyphens:auto}" +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged .verseItem," +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged .verseItem p," +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged h2," +
    "html[lang=\"en\"][data-read-word-breaks=\"on\"] " +
    "#bookReader.dgClean .pageIn.dgPaged h3" +
    "{hyphens:none;-webkit-hyphens:none}" +
    "@media print{#bookReader.dgClean .pageIn.dgPaged p," +
    "#bookReader.dgClean .pageIn.dgPaged li" +
    "{hyphens:none!important;-webkit-hyphens:none!important}}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgWordBreaksBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgWordBreaksBtn";
        btn.addEventListener("click", function () {
          var next = current() === "on" ? "off" : "on";
          try {
            var s = settings();
            s.wordBreaks = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next === "on" ? "true" : "false");
        });
        var turn = pop.querySelector(".dgPageTurnBtn");
        if (turn && turn.nextSibling)
          pop.insertBefore(btn, turn.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() === "on" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadWordBreaksDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: applied-filter chips (z152) ----------
   Research: faceted-search practice (applied-filter chips guides,
   searched this run) — every active filter should appear as a
   removable chip above the results, so the reader sees why the
   list looks as it does and can drop one filter without hunting
   through the controls or clearing everything. Gurukul's
   Aushadhi shelf now has many filters (category, dosha, part,
   virya, rasa, guna, vipaka, caution, useful part, A-Z, kul,
   shastra, hide-poisonous, search) but no such summary. This
   guarded module derives chips from the live controls themselves
   (never a separate copy, so they cannot drift): one quiet chip
   per active filter, labelled "Filter: value x", 44px, with a
   full remove name for screen readers; removing one resets only
   that control through its own change/input handler, focus moves
   to the next chip (or the row label), and the row hides itself
   when nothing is active. Sort is not a filter and gets no chip.
   No entry text, caution or safety badge is touched; educational
   only, no dosage or treatment advice is added. */
(function () {
  "use strict";
  if (window.__dgHerbChips) return;
  window.__dgHerbChips = true;
  var SELECTS = ["herbCat", "herbDosha", "herbPart", "herbVirya",
    "herbRasa", "dgHerbGuna", "dgHerbVipaka", "dgHerbCautionSel",
    "dgHerbPartSel", "dgHerbAzSel", "dgHerbKulSel",
    "dgHerbShastraSel"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function fire(el, type) {
    try { el.dispatchEvent(new Event(type, { bubbles: true })); }
    catch (e) {
      var ev = document.createEvent("Event");
      ev.initEvent(type, true, false);
      el.dispatchEvent(ev);
    }
  }
  function selectLabel(el) {
    var wrap = el.closest ? el.closest("label") : null;
    var span = wrap ? wrap.querySelector("span") : null;
    var text = span ? (span.textContent || "").trim() : "";
    return text || el.getAttribute("aria-label") || el.id;
  }
  function active() {
    var chips = [];
    var search = document.getElementById("herbSearch");
    if (search && (search.value || "").trim()) {
      chips.push({
        key: "search",
        text: L("Search", "खोज") + ": " + search.value.trim(),
        remove: function () {
          search.value = "";
          fire(search, "input");
        }
      });
    }
    SELECTS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !el.value || el.value === "all") return;
      var opt = el.options[el.selectedIndex];
      var valueText = opt ? (opt.textContent || "").trim() : el.value;
      chips.push({
        key: id,
        text: selectLabel(el) + ": " + valueText,
        remove: function () {
          var all = Array.prototype.filter.call(el.options,
            function (o) { return o.value === "all"; })[0];
          el.value = all ? "all" :
            (el.options[0] ? el.options[0].value : "");
          fire(el, "change");
        }
      });
    });
    var pill = document.getElementById("dgHerbHideToxicPill");
    if (pill && pill.getAttribute("aria-pressed") === "true") {
      chips.push({
        key: "hideToxic",
        text: (pill.textContent || "").trim(),
        remove: function () { pill.click(); }
      });
    }
    return chips;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgHerbChips{display:flex;flex-wrap:wrap;gap:8px;" +
    "align-items:center;margin:10px 0 2px}" +
    ".dgHerbChips[hidden]{display:none!important}" +
    ".dgHerbChips .dgChipsLabel{font-size:.85rem;font-weight:700;" +
    "color:var(--muted,#666)}" +
    ".dgHerbChip{display:inline-flex;align-items:center;gap:2px;" +
    "border:1px solid #c5a15a88;border-radius:999px;overflow:hidden}" +
    ".dgHerbChip .dgChipText{font-size:.88rem;padding:8px 2px 8px 14px}" +
    ".dgHerbChip button{min-height:44px;min-width:44px;background:transparent;" +
    "border:none;color:var(--muted,#666);font:inherit;font-size:1rem;" +
    "cursor:pointer;padding:8px 10px 8px 4px}" +
    ".dgHerbChips button:focus-visible" +
    "{outline:3px solid #c5a15a55;outline-offset:2px}" +
    "@media print{.dgHerbChips{display:none!important}}";
  document.head.appendChild(css);
  function paint(focusKey) {
    var row = document.getElementById("dgHerbChips");
    if (!row) return;
    var chips = active();
    var sig = (hi() ? "hi" : "en") + "|" + chips.map(function (c) {
      return c.key + "=" + c.text;
    }).join("|");
    if (row.getAttribute("data-sig") === sig && !focusKey) return;
    row.setAttribute("data-sig", sig);
    row.innerHTML = "";
    row.hidden = chips.length === 0;
    if (!chips.length) return;
    var label = document.createElement("span");
    label.className = "dgChipsLabel";
    label.id = "dgHerbChipsLabel";
    label.tabIndex = -1;
    label.textContent = L("Active filters:", "लागू फ़िल्टर:");
    row.appendChild(label);
    chips.forEach(function (chip, index) {
      var wrap = document.createElement("span");
      wrap.className = "dgHerbChip";
      wrap.setAttribute("data-key", chip.key);
      var text = document.createElement("span");
      text.className = "dgChipText";
      text.textContent = chip.text;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "\u00d7";
      btn.setAttribute("aria-label", L(
        "Remove filter " + chip.text,
        "फ़िल्टर हटाएँ " + chip.text));
      btn.addEventListener("click", function () {
        var next = chips[index + 1] || chips[index - 1];
        chip.remove();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
        paint(next ? next.key : "label");
      });
      wrap.appendChild(text);
      wrap.appendChild(btn);
      row.appendChild(wrap);
    });
    if (focusKey) {
      var target = focusKey === "label"
        ? document.getElementById("dgHerbChipsLabel")
        : row.querySelector('[data-key="' + focusKey + '"] button');
      if (target) target.focus();
    }
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    if (!document.getElementById("dgHerbChips")) {
      var row = document.createElement("div");
      row.id = "dgHerbChips";
      row.className = "dgHerbChips";
      row.hidden = true;
      /* The tools sit inside a closed filter fold; chips must stay
         visible outside it, or they cannot do their job. */
      var anchor = (tools.closest && tools.closest("details")) || tools;
      anchor.parentNode.insertBefore(row, anchor.nextSibling);
    }
    paint();
  }
  setInterval(inject, 500);
  setTimeout(inject, 500);
  window.dgHerbChipsDebug = { active: active, paint: paint, inject: inject };
})();

/* ---------- Books: paragraph style, spaced or book indent (z154) ----------
   Research: book typography has two legitimate ways to mark a new
   paragraph — block paragraphs (flush left, a measured space
   between, the web/document way) and the printed-book way (first
   line indented about 1-1.25em, paragraphs run tight with no gap);
   using both signals at once is the classic mistake, and the first
   paragraph after a heading sits flush left because the heading
   already signals the new start (book-typography guides and Kindle
   formatting references, searched this run). Gurukul's reader only
   ever offered the spaced style, so long prose and commentary never
   read like a printed grantha page. This guarded module adds one
   quiet "Paragraph style" button to the existing Aa text popover:
   Spaced is the unchanged default; Book indent indents the first
   line of prose paragraphs inside the paged reader only and pulls
   the paragraph gap tight (even when Paragraphs: Roomy is chosen,
   so the two signals never stack). Verse items, headings, lists
   and the first paragraph after a heading are never indented, so
   shloka layout is untouched. The choice is remembered on this
   device only (dgSettingsV1.paraStyle, other settings preserved).
   No book text, saved place or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadParaStyle) return;
  window.__dgReadParaStyle = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    return settings().paraStyle === "indent" ? "indent" : "spaced";
  }
  function apply(v) {
    if (v === "indent")
      document.documentElement.setAttribute("data-read-para-style", "indent");
    else
      document.documentElement.removeAttribute("data-read-para-style");
  }
  function label(v) {
    if (v === "indent")
      return hi() ? "अनुच्छेद शैली: पुस्तक जैसी" : "Paragraph style: Book indent";
    return hi() ? "अनुच्छेद शैली: अंतर वाली" : "Paragraph style: Spaced";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgParaStyleBtn{white-space:nowrap}" +
    "html[data-read-para-style=\"indent\"] " +
    "#bookReader.dgClean .pageIn.dgPaged p" +
    "{text-indent:1.25em;margin-bottom:.35em}" +
    "html[data-read-para-style=\"indent\"] " +
    "#bookReader.dgClean .pageIn.dgPaged .verseItem p," +
    "html[data-read-para-style=\"indent\"] " +
    "#bookReader.dgClean .pageIn.dgPaged h2 + p," +
    "html[data-read-para-style=\"indent\"] " +
    "#bookReader.dgClean .pageIn.dgPaged h3 + p," +
    "html[data-read-para-style=\"indent\"] " +
    "#bookReader.dgClean .pageIn.dgPaged h4 + p" +
    "{text-indent:0}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgParaStyleBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgParaStyleBtn";
        btn.addEventListener("click", function () {
          var next = current() === "indent" ? "spaced" : "indent";
          try {
            var s = settings();
            s.paraStyle = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed", next === "indent" ? "true" : "false");
        });
        var anchor = pop.querySelector(".dgParaSpacingBtn") ||
          pop.querySelector(".dgWordBreaksBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() === "indent" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadParaStyleDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: download the saved list (z155) ----------
   Research: herb references let readers take their own collection
   with them — Dr.Herb exports favourites and notes (searched this
   run), MSK About Herbs saves favourites "to discuss with your
   physician". Gurukul could download one entry's study sheet but
   the saved-aushadhi strip had no way to keep the whole list
   offline or show it to a practitioner. This guarded module adds
   a quiet "Download saved list (.txt)" button to the saved strip,
   joining the same safety-carrying summary used for copy/study
   sheet (names, botanical identity, classical frame, poison
   warning first for toxic herbs, safety note, references,
   disclaimer, link back) for every saved aushadhi. No dosage,
   preparation or cure claims; saved data is only read. */
(function () {
  "use strict";
  if (window.__dgHerbSavedList) return;
  window.__dgHerbSavedList = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function savedIndices() {
    if (typeof HERBS === "undefined") return [];
    var names = [];
    try {
      names = (window.dgHerbSavedDebug && dgHerbSavedDebug.load)
        ? dgHerbSavedDebug.load()
        : JSON.parse(localStorage.getItem("dgHerbSavedV1") || "[]");
    } catch (e) { names = []; }
    if (!Array.isArray(names)) names = [];
    var out = [], seen = {};
    names.forEach(function (name) {
      for (var i = 0; i < HERBS.length; i++) {
        if (HERBS[i].n === name && !seen[i]) { seen[i] = true; out.push(i); }
      }
    });
    return out;
  }
  function listText() {
    var idx = savedIndices();
    if (!idx.length) return "";
    var summary = (window.dgHerbCopyDebug && dgHerbCopyDebug.summary)
      ? dgHerbCopyDebug.summary : null;
    if (!summary) return "";
    var head = A("The Divine Gurukul — Saved Aushadhi Study List",
                 "The Divine Gurukul — सहेजी औषधि अध्ययन-सूची");
    var parts = [head, "=".repeat(head.length), "",
      A("Educational information only, not medical advice. Discuss any use with a qualified practitioner.",
        "केवल शैक्षणिक जानकारी, चिकित्सा सलाह नहीं। किसी भी प्रयोग पर योग्य चिकित्सक से चर्चा करें।"),
      ""];
    idx.forEach(function (i, k) {
      if (k) parts.push("", "— — —", "");
      parts.push(summary(i));
    });
    return parts.join("\n") + "\n";
  }
  function download() {
    var text = listText();
    if (!text) return false;
    var blob = new Blob(["﻿" + text],
      { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "saved-aushadhi-study-list.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return true;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgHerbSavedDl{margin-top:10px}" +
    ".dgHerbSavedDl button{min-height:44px;padding:8px 16px;" +
    "border:1px solid #c5a15a88;border-radius:999px;background:transparent;" +
    "color:inherit;font:inherit;font-weight:600;cursor:pointer}" +
    ".dgHerbSavedDl button:focus-visible" +
    "{outline:3px solid #c5a15a55;outline-offset:2px}" +
    "@media print{.dgHerbSavedDl{display:none!important}}";
  document.head.appendChild(css);
  function label() {
    return A("⬇ Download saved list (.txt)",
             "⬇ सहेजी सूची डाउनलोड करें (.txt)");
  }
  function inject() {
    var box = document.getElementById("dgHerbSaved");
    if (!box) return;
    var row = box.querySelector(".dgHerbSavedDl");
    if (!row) {
      row = document.createElement("div");
      row.className = "dgHerbSavedDl";
      var b = document.createElement("button");
      b.type = "button";
      b.addEventListener("click", function () { download(); });
      row.appendChild(b);
      box.appendChild(row);
    }
    var btn = row.querySelector("button");
    if (btn && btn.textContent !== label()) btn.textContent = label();
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbSavedListDebug = {
    savedIndices: savedIndices, listText: listText,
    download: download, inject: inject, label: label
  };
})();

/* ---------- Books: letter spacing in the reader Aa popover (z157) ----------
   Research: Kindle's Aa Layout tab adjusts the spacing between
   lines, paragraphs, words and characters (Amazon's text-display
   guide, searched this run), and dyslexia style guidance finds a
   little extra space between letters helps some readers, with a
   warning that too much reads worse. Gurukul already offered line,
   paragraph and word spacing but not letter spacing. This guarded
   module adds one quiet "Letters" button to the existing Aa text
   popover: Normal (unchanged default) -> Wide -> Wider, small
   steps only. Devanagari shaping must never be disturbed, so the
   spacing is applied only to paragraphs whose text contains no
   Devanagari; Sanskrit and Hindi lines keep their natural form
   exactly. Choice remembered on this device only
   (dgSettingsV1.letterSpacing, other settings preserved). No book
   text, saved place or voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadLetterSpacing) return;
  window.__dgReadLetterSpacing = true;
  var SET_KEY = "dgSettingsV1";
  var ORDER = ["normal", "wide", "wider"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    var v = settings().letterSpacing;
    return ORDER.indexOf(v) >= 0 ? v : "normal";
  }
  function apply(v) {
    if (v === "normal")
      document.documentElement.removeAttribute("data-read-letters");
    else
      document.documentElement.setAttribute("data-read-letters", v);
    tag();
  }
  function label(v) {
    if (v === "wide") return hi() ? "अक्षर अंतर: चौड़ा" : "Letters: Wide";
    if (v === "wider") return hi() ? "अक्षर अंतर: और चौड़ा" : "Letters: Wider";
    return hi() ? "अक्षर अंतर: सामान्य" : "Letters: Normal";
  }
  var DEVANAGARI = /[\u0900-\u097F]/;
  function tag() {
    var paras = document.querySelectorAll(
      "#bookReader.dgClean .pageIn.dgPaged p");
    paras.forEach(function (p) {
      var latin = !DEVANAGARI.test(p.textContent || "");
      if (latin !== p.classList.contains("dgLatinPara"))
        p.classList.toggle("dgLatinPara", latin);
    });
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgLetterSpacingBtn{white-space:nowrap}" +
    "html[data-read-letters=\"wide\"] " +
    "#bookReader.dgClean .pageIn.dgPaged p.dgLatinPara" +
    "{letter-spacing:.02em}" +
    "html[data-read-letters=\"wider\"] " +
    "#bookReader.dgClean .pageIn.dgPaged p.dgLatinPara" +
    "{letter-spacing:.045em}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    tag();
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgLetterSpacingBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgLetterSpacingBtn";
        btn.addEventListener("click", function () {
          var next = ORDER[(ORDER.indexOf(current()) + 1) % ORDER.length];
          try {
            var s = settings();
            s.letterSpacing = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed",
            next === "normal" ? "false" : "true");
        });
        var anchor = pop.querySelector(".dgWordSpacingBtn") ||
          pop.querySelector(".dgParaStyleBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() === "normal" ? "false" : "true");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadLetterSpacingDebug = {
    current: current, apply: apply, inject: inject,
    label: label, tag: tag
  };
})();

/* ---------- Aushadhi: botanical-name A-Z index (z158) ----------
   Research: Plants For A Future browses Latin (botanical) names
   and common names as two separate A-Z indexes, because a
   student often remembers one name system and not the other
   (pfaf.org plant database search, searched this run). Gurukul
   had the entry-name letter index (z126) and botanical sort,
   but no way to jump by the first letter of the botanical
   name itself (Ocimum..., Withania...). This guarded module
   adds one quiet "Botanical starts with" select beside the
   other filters, offering only letters actually present in
   stored botanical names, matching ONLY that first letter.
   Session-only; Clear filters and empty-state Clear all reset
   it; no counts shown; no entry text, warning badge or saved
   data touched; no dosage, preparation or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbBotAz) return;
  window.__dgHerbBotAz = true;
  var state = { letter: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function letters() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var c = String((h && h.s) || "").trim().charAt(0).toUpperCase();
      if (c >= "A" && c <= "Z" && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out.sort();
  }
  function match(h, key) {
    var k = key || state.letter;
    if (k === "all") return true;
    if (!h || !h.s) return false;
    return String(h.s).trim().charAt(0).toUpperCase() === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgBotAz) {
    var _herbSortedBotAz = herbSorted;
    herbSorted = function () {
      var list = _herbSortedBotAz.apply(this, arguments);
      if (state.letter === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgBotAz = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbBotAzNote");
    if (state.letter === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbBotAzNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose botanical name starts with “" +
        state.letter + "”. Educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनका वानस्पतिक नाम “" + state.letter +
        "” से शुरू होता है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.letter = "all";
    var sel = document.getElementById("dgHerbBotAzSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbBotAzWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbBotAzWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Botanical starts with", "वानस्पतिक नाम अक्षर");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbBotAzSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose botanical name starts with this letter",
      "इस अक्षर से शुरू होने वाले वानस्पतिक नाम की औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All letters", "सभी अक्षर");
    sel.appendChild(all);
    letters().forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.letter;
    sel.addEventListener("change", function () {
      state.letter = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgBotAzBound) {
      clear.dataset.dgBotAzBound = "1";
      clear.addEventListener("click", function () {
        if (state.letter === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgBotAz) {
    var _clearAllBotAz = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllBotAz.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgBotAz = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbBotAzDebug = {
    state: function () { return { letter: state.letter }; },
    match: match, inject: inject, reset: reset, letters: letters
  };
})();

/* ---------- Books: page slider show / hide (z160) ----------
   Research: Kindle's reading-progress choices include "None" --
   hiding the progress strip entirely for a quieter page
   (Kindle user guide / Pocket-lint settings round-up, searched
   this run). Gurukul's reader always shows the drag-to-page
   slider under the page foot (z115), with no way to quiet it;
   the page number itself stays, since it is the way back
   (go-to-page, bookmarks), and Prev/Next and tap-the-edge
   turning are unaffected. This guarded module adds one quiet
   "Page slider: Shown / Hidden" button to the existing Aa
   text popover. Shown is the unchanged default. Choice
   remembered on this device only (dgSettingsV1.pageSlider,
   other settings preserved). No book text, saved place or
   voice behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgReadPageSlider) return;
  window.__dgReadPageSlider = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    return settings().pageSlider === "hide" ? "hide" : "show";
  }
  function apply(v) {
    if (v === "hide")
      document.documentElement.setAttribute("data-read-page-slider", "hide");
    else
      document.documentElement.removeAttribute("data-read-page-slider");
  }
  function label(v) {
    if (v === "hide") return hi() ? "पृष्ठ स्लाइडर: छिपा" : "Page slider: Hidden";
    return hi() ? "पृष्ठ स्लाइडर: दिखा" : "Page slider: Shown";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgLangPop .dgPageSliderBtn{white-space:nowrap}" +
    "html[data-read-page-slider=\"hide\"] .dgScrubRow" +
    "{display:none!important}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var pops = document.querySelectorAll(".dgLangPop");
    for (var i = 0; i < pops.length; i++) {
      var pop = pops[i], isTextPop = false;
      pop.querySelectorAll("button").forEach(function (b) {
        if ((b.textContent || "").trim() === "A−") isTextPop = true;
      });
      if (!isTextPop) continue;
      var btn = pop.querySelector(".dgPageSliderBtn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dgPageSliderBtn";
        btn.addEventListener("click", function () {
          var next = current() === "hide" ? "show" : "hide";
          try {
            var s = settings();
            s.pageSlider = next;
            localStorage.setItem(SET_KEY, JSON.stringify(s));
          } catch (e) {}
          apply(next);
          btn.textContent = label(next);
          btn.setAttribute("aria-label", label(next));
          btn.setAttribute("aria-pressed",
            next === "hide" ? "true" : "false");
        });
        var anchor = pop.querySelector(".dgChapterProgressBtn") ||
          pop.querySelector(".dgLetterSpacingBtn");
        if (anchor && anchor.nextSibling)
          pop.insertBefore(btn, anchor.nextSibling);
        else pop.appendChild(btn);
      }
      var want = label(current());
      if (btn.textContent !== want) {
        btn.textContent = want;
        btn.setAttribute("aria-label", want);
        btn.setAttribute("aria-pressed",
          current() === "hide" ? "true" : "false");
      }
      return;
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgReadPageSliderDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: Hindi-name first-letter index (z161) ----------
   Research: Hindi dictionaries order words by the Devanagari
   varnamala, and a reader who remembers a plant by its Hindi
   name (तुलसी, अश्वगंधा, गिलोय) looks under that first akshara;
   joined letters sit under their first letter, as क्ष under क
   (Hindi varnamala / dictionary-order references, searched
   this run). Gurukul had the entry-name letter index (z126)
   and the botanical-name index (z158), but no way to browse
   by the first letter of the Hindi name itself. This guarded
   module adds one quiet "Hindi name starts with" select beside
   the other filters, offering only aksharas actually present
   in stored Hindi names, in varnamala order, matching ONLY
   that first akshara. Session-only; Clear filters and
   empty-state Clear all reset it; no counts shown; no entry
   text, warning badge or saved data touched; no dosage,
   preparation or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbHiAz) return;
  window.__dgHerbHiAz = true;
  var ORDER = "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह";
  var state = { letter: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function firstAkshara(h) {
    var s = String((h && h.hi) || "").trim();
    if (!s) return "";
    var c = s.charAt(0);
    return ORDER.indexOf(c) >= 0 ? c : "";
  }
  function letters() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var c = firstAkshara(h);
      if (c && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out.sort(function (a, b) {
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });
  }
  function match(h, key) {
    var k = key || state.letter;
    if (k === "all") return true;
    return firstAkshara(h) === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgHiAz) {
    var _herbSortedHiAz = herbSorted;
    herbSorted = function () {
      var list = _herbSortedHiAz.apply(this, arguments);
      if (state.letter === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgHiAz = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbHiAzNote");
    if (state.letter === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbHiAzNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose Hindi name starts with “" +
        state.letter + "”. Educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनका हिंदी नाम “" + state.letter +
        "” से शुरू होता है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.letter = "all";
    var sel = document.getElementById("dgHerbHiAzSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbHiAzWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbHiAzWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Hindi name starts with", "हिंदी नाम अक्षर");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbHiAzSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose Hindi name starts with this letter",
      "इस अक्षर से शुरू होने वाले हिंदी नाम की औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All letters", "सभी अक्षर");
    sel.appendChild(all);
    letters().forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.letter;
    sel.addEventListener("change", function () {
      state.letter = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbBotAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgHiAzBound) {
      clear.dataset.dgHiAzBound = "1";
      clear.addEventListener("click", function () {
        if (state.letter === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgHiAz) {
    var _clearAllHiAz = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllHiAz.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgHiAz = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbHiAzDebug = {
    state: function () { return { letter: state.letter }; },
    match: match, inject: inject, reset: reset, letters: letters,
    firstAkshara: firstAkshara
  };
})();

/* ---------- Books: library Grid / List view (z163) ----------
   Research: Google Play Books lets readers switch the library
   between grid and list view (Library > filter view > List view;
   Google Play Help, searched this run) — covers for browsing,
   one full-width row per book for scanning titles. The Gurukul
   shelf was grid-only (three across on a phone), so long grantha
   names were squeezed. This guarded module adds one quiet
   "View: Grid / List" button beside Sort in the Books tools.
   Grid is the unchanged default; List makes each card a single
   row — small cover, name clearly visible, Download still on
   the card front. Choice remembered on this device only
   (dgSettingsV1.bookView, other settings preserved). No book
   text, saved place or download behaviour is touched. */
(function () {
  "use strict";
  if (window.__dgBookView) return;
  window.__dgBookView = true;
  var SET_KEY = "dgSettingsV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function settings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "null");
      return (s && typeof s === "object") ? s : {};
    } catch (e) { return {}; }
  }
  function current() {
    return settings().bookView === "list" ? "list" : "grid";
  }
  function apply(v) {
    if (v === "list")
      document.documentElement.setAttribute("data-book-view", "list");
    else
      document.documentElement.removeAttribute("data-book-view");
  }
  function label(v) {
    if (v === "list") return hi() ? "दिखावट: सूची" : "View: List";
    return hi() ? "दिखावट: ग्रिड" : "View: Grid";
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgBookViewBtn{background:#ffffff12;color:#fff;" +
    "border:1px solid #c5a15a66;border-radius:26px;padding:10px 14px;" +
    "min-height:44px;font-size:.95rem;cursor:pointer;white-space:nowrap}" +
    "html[data-book-view=\"list\"] #shelf .shelf" +
    "{grid-template-columns:1fr!important;gap:10px}" +
    "html[data-book-view=\"list\"] #shelf .dg2Card" +
    "{flex-direction:row;flex-wrap:wrap;align-items:center;" +
    "gap:8px 12px;height:auto}" +
    "html[data-book-view=\"list\"] #shelf .dg2CoverBtn" +
    "{flex:1 1 auto;min-width:0;display:flex;align-items:center;" +
    "gap:14px;text-align:left}" +
    "html[data-book-view=\"list\"] #shelf .dg2CoverBtn .cover" +
    "{flex:0 0 58px;width:58px}" +
    "html[data-book-view=\"list\"] #shelf .dgBookName" +
    "{flex:1 1 auto;min-width:0;font-size:1.05rem}" +
    "html[data-book-view=\"list\"] #shelf .dg2Actions" +
    "{flex:1 1 100%;margin-top:0}";
  document.head.appendChild(css);
  apply(current());
  function inject() {
    var tools = document.querySelector(".booksSec .tools");
    if (!tools) return;
    var btn = tools.querySelector(".dgBookViewBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgBookViewBtn";
      btn.addEventListener("click", function () {
        var next = current() === "list" ? "grid" : "list";
        try {
          var s = settings();
          s.bookView = next;
          localStorage.setItem(SET_KEY, JSON.stringify(s));
        } catch (e) {}
        apply(next);
        btn.textContent = label(next);
        btn.setAttribute("aria-label", label(next));
        btn.setAttribute("aria-pressed",
          next === "list" ? "true" : "false");
      });
      tools.appendChild(btn);
    }
    var want = label(current());
    if (btn.textContent !== want) {
      btn.textContent = want;
      btn.setAttribute("aria-label", want);
      btn.setAttribute("aria-pressed",
        current() === "list" ? "true" : "false");
    }
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgBookViewDebug = {
    current: current, apply: apply, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: special-note entries (z167) ----------
   Research: one Ayurvedic name can cover several species in
   different regions (Brahmi, Shankhpushpi, Guduchi), so correct
   botanical identification is the first safety check, and
   look-alike/substitute plants are a real risk (botanical
   identification references, searched this run). Gurukul
   already stores a special note on entries where identity,
   substitution or a part-specific caution needs extra care,
   but there was no way to browse just those entries to study
   them together. This guarded module adds one quiet
   "Special note" select beside the other filters: All entries
   (unchanged default) or With special note, matching ONLY a
   stored non-empty note. Session-only; Clear filters and
   empty-state Clear all reset it; no counts shown; no entry
   text, warning badge or saved data touched; no dosage,
   preparation or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbSpecialNote) return;
  window.__dgHerbSpecialNote = true;
  var state = { mode: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function hasNote(h) {
    if (!h || !h.note) return false;
    return !!(String(h.note.en || "").trim() ||
      String(h.note.hi || "").trim());
  }
  function match(h, key) {
    var k = key || state.mode;
    if (k !== "note") return true;
    return hasNote(h);
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgNote) {
    var _herbSortedNote = herbSorted;
    herbSorted = function () {
      var list = _herbSortedNote.apply(this, arguments);
      if (state.mode !== "note") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgNote = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbNoteNote");
    if (state.mode !== "note") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbNoteNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries with a special note — identity, " +
        "substitution or part-specific caution needs extra care " +
        "here. Educational only, not medical advice — read every " +
        "entry's own caution and never self-medicate.",
      "विशेष टिप्पणी वाली प्रविष्टियाँ दिख रही हैं — यहाँ पहचान, " +
        "प्रतिस्थापन या भाग-विशेष सावधानी पर अतिरिक्त ध्यान चाहिए। " +
        "केवल शैक्षणिक, चिकित्सा सलाह नहीं — हर प्रविष्टि की अपनी " +
        "चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.mode = "all";
    var sel = document.getElementById("dgHerbNoteSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbNoteWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbNoteWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Special note", "विशेष टिप्पणी");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbNoteSel";
    sel.setAttribute("aria-label", L(
      "Show all aushadhis, or only those with a special note",
      "सभी औषधियाँ दिखाएँ, या केवल विशेष टिप्पणी वाली"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All entries", "सभी प्रविष्टियाँ");
    sel.appendChild(all);
    var only = document.createElement("option");
    only.value = "note";
    only.textContent = L("With special note", "टिप्पणी वाली");
    sel.appendChild(only);
    sel.value = state.mode;
    sel.addEventListener("change", function () {
      state.mode = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbHiAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgNoteBound) {
      clear.dataset.dgNoteBound = "1";
      clear.addEventListener("click", function () {
        if (state.mode === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgNote) {
    var _clearAllNote = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllNote.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgNote = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbSpecialNoteDebug = {
    state: function () { return { mode: state.mode }; },
    match: match, hasNote: hasNote, inject: inject, reset: reset
  };
})();

/* ---------- Books: reading-state filter (z170) ----------
   Research: Kindle's library filter offers Read / Unread side by
   side, so a reader can hide what is finished and see only what
   remains, or revisit only finished books (Kindle user guides,
   searched this run). Gurukul's shelf had category chips, search,
   sort and Grid/List, plus Continue Reading, Read later and a
   Finished shelf — but no way to narrow the main shelf itself by
   reading state, so finding a grantha not yet started meant
   scrolling past every opened one. This guarded module adds one
   quiet "Show" select beside Sort and View: All books (the
   unchanged default), Not started yet, Started, Finished. State
   is read only from the existing on-device records — finished
   from dgFinishedV1, started from dgReadingV1 order, finished
   winning over started — and nothing is written. Session-only,
   so the shelf never opens narrowed by surprise. Category heads
   with no visible book step aside, and an empty result shows a
   calm note with a Show all books button instead of a blank
   shelf. No counts are displayed; no book text, saved place,
   download or favourite is touched. */
(function () {
  "use strict";
  if (window.__dgBookState) return;
  window.__dgBookState = true;
  var mode = "all";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function finishedIds() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgFinishedV1") || "null");
      if (Array.isArray(d)) d.forEach(function (e) {
        if (e && typeof e.id === "string" && e.id) out[e.id] = true;
      });
    } catch (e) {}
    return out;
  }
  function startedIds() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgReadingV1") || "null");
      if (d && Array.isArray(d.order)) d.order.forEach(function (id) {
        if (typeof id === "string" && id) out[id] = true;
      });
    } catch (e) {}
    return out;
  }
  function stateOf(id, fin, started) {
    fin = fin || finishedIds();
    started = started || startedIds();
    if (fin[id]) return "finished";
    if (started[id]) return "started";
    return "new";
  }
  function match(id, m, fin, started) {
    var k = m || mode;
    if (k === "all") return true;
    return stateOf(id, fin, started) === k;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgBookStateEmpty{margin:0 0 18px;padding:16px 18px;" +
    "border:1px solid #c5a15a66;border-radius:14px;text-align:center}" +
    ".dgBookStateEmpty p{margin:0 0 12px;line-height:1.55}" +
    ".dgBookStateAll{background:#ffffff12;color:inherit;" +
    "border:1px solid #c5a15a66;border-radius:26px;padding:10px 16px;" +
    "min-height:44px;font-size:.95rem;cursor:pointer}";
  document.head.appendChild(css);
  function emptyText() {
    if (mode === "finished") return A(
      "No grantha is marked finished yet. When you complete one, " +
        "mark it finished on its card and it will appear here.",
      "अभी कोई ग्रन्थ पूर्ण चिह्नित नहीं है। जब कोई ग्रन्थ पूरा हो, " +
        "उसके कार्ड पर पूर्ण चिह्नित करें — वह यहाँ दिखेगा।");
    if (mode === "started") return A(
      "No grantha has been started yet. Open any book and it " +
        "will appear here, ready to continue.",
      "अभी कोई ग्रन्थ शुरू नहीं हुआ है। कोई भी पुस्तक खोलें — " +
        "वह यहाँ दिखेगी, आगे पढ़ने के लिए तैयार।");
    return A(
      "Every grantha on this shelf has been started or finished. " +
        "Show all books to browse the whole shelf again.",
      "इस अलमारी का हर ग्रन्थ शुरू या पूर्ण हो चुका है। पूरी " +
        "अलमारी फिर देखने के लिए सभी पुस्तकें दिखाएँ।");
  }
  function paintEmpty(visible, total) {
    var shelf = document.getElementById("shelf");
    if (!shelf || !shelf.parentNode) return;
    var box = document.getElementById("dgBookStateEmpty");
    var textSel = document.getElementById("dgBookTextSel");
    if (mode === "all" || visible > 0 || total === 0 ||
        (textSel && textSel.value !== "all")) {
      if (box) box.remove();
      return;
    }
    var sig = mode + "|" + (hi() ? "hi" : "en");
    if (box && box.getAttribute("data-sig") === sig) return;
    if (!box) {
      box = document.createElement("div");
      box.id = "dgBookStateEmpty";
      box.className = "dgBookStateEmpty";
      box.setAttribute("role", "note");
      shelf.parentNode.insertBefore(box, shelf);
    }
    box.setAttribute("data-sig", sig);
    box.innerHTML = "";
    var p = document.createElement("p");
    p.textContent = emptyText();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dgBookStateAll";
    btn.textContent = A("Show all books", "सभी पुस्तकें दिखाएँ");
    btn.addEventListener("click", function () { setMode("all"); });
    box.appendChild(p);
    box.appendChild(btn);
  }
  function apply() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var fin = finishedIds(), started = startedIds();
    var visible = 0, total = 0;
    shelf.querySelectorAll(".dg2Card").forEach(function (card) {
      var id = cardId(card);
      if (!id) return;
      total++;
      var show = match(id, mode, fin, started) &&
        !card.hasAttribute("data-dg-text-hidden");
      if (show) visible++;
      var want = show ? "" : "none";
      if (card.style.display !== want) card.style.display = want;
      if (show) card.removeAttribute("data-dg-state-hidden");
      else card.setAttribute("data-dg-state-hidden", "1");
    });
    shelf.querySelectorAll(":scope > .shelf").forEach(function (group) {
      var any = false;
      group.querySelectorAll(".dg2Card").forEach(function (card) {
        if (card.style.display !== "none") any = true;
      });
      var want = any ? "" : "none";
      if (group.style.display !== want) group.style.display = want;
      var head = group.previousElementSibling;
      if (head && head.classList.contains("dg2ShelfHead") &&
          head.style.display !== want)
        head.style.display = want;
    });
    paintEmpty(visible, total);
    return visible;
  }
  function setMode(m) {
    mode = (m === "new" || m === "started" || m === "finished")
      ? m : "all";
    var sel = document.getElementById("dgBookStateSel");
    if (sel && sel.value !== mode) sel.value = mode;
    return apply();
  }
  function inject() {
    var tools = document.querySelector(".booksSec .tools");
    if (!tools) return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgBookStateWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      apply();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgBookStateWrap";
    wrap.className = "dg2SortWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = A("Show", "दिखाएँ");
    var sel = document.createElement("select");
    sel.className = "dg2Sort";
    sel.id = "dgBookStateSel";
    sel.setAttribute("aria-label", A(
      "Show all books, or only not started, started or finished",
      "सभी पुस्तकें दिखाएँ, या केवल शुरू नहीं, शुरू की हुई या पूर्ण"));
    [["all", A("All books", "सभी पुस्तकें")],
     ["new", A("Not started yet", "अभी शुरू नहीं")],
     ["started", A("Started", "शुरू की हुई")],
     ["finished", A("Finished", "पूर्ण")]].forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0];
      opt.textContent = o[1];
      sel.appendChild(opt);
    });
    sel.value = mode;
    sel.addEventListener("change", function () { setMode(sel.value); });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else tools.appendChild(wrap);
    apply();
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgBookStateDebug = {
    mode: function () { return mode; },
    setMode: setMode, apply: apply, inject: inject,
    stateOf: stateOf, match: match
  };
})();

/* ---------- Aushadhi: entry text size (z171) ----------
   Research: WCAG 1.4.4 (Resize Text) — text should be
   enlargeable up to 200% without loss of content, and
   providing direct support for resizing is one accepted
   route (W3C Understanding, searched this run). Gurukul's
   reader and lecture transcript already offer text size,
   but the Aushadhi encyclopedia — dense names, properties
   and safety text — had none. This guarded module adds one
   quiet "Text size" select beside the other tools: Normal
   (unchanged default), Large, Extra large. It scales card
   text, the disclaimer and the open entry's reading text
   only; controls, badges and layout stay as they are.
   Remembered on this device; no entry text, warning or
   saved data touched; no dosage or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbTextSize) return;
  window.__dgHerbTextSize = true;
  var KEY = "dgHerbTextSizeV1";
  var SIZES = ["normal", "large", "xl"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function valid(v) { return SIZES.indexOf(v) !== -1 ? v : "normal"; }
  function load() {
    try { return valid(localStorage.getItem(KEY)); }
    catch (e) { return "normal"; }
  }
  var state = { size: load() };
  function styleOnce() {
    if (document.getElementById("dgHerbTextStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbTextStyle";
    st.textContent =
      'html[data-dg-herb-text="large"] #ayurveda .herbMeta' +
      '{font-size:1rem;line-height:1.65}' +
      'html[data-dg-herb-text="xl"] #ayurveda .herbMeta' +
      '{font-size:1.14rem;line-height:1.7}' +
      'html[data-dg-herb-text="large"] #ayurveda .herbCard h3' +
      '{font-size:1.3rem}' +
      'html[data-dg-herb-text="xl"] #ayurveda .herbCard h3' +
      '{font-size:1.45rem}' +
      'html[data-dg-herb-text="large"] #ayurveda .herbDisclaimer,' +
      'html[data-dg-herb-text="large"] #ayurveda .herbIntro' +
      '{font-size:1.06rem;line-height:1.75}' +
      'html[data-dg-herb-text="xl"] #ayurveda .herbDisclaimer,' +
      'html[data-dg-herb-text="xl"] #ayurveda .herbIntro' +
      '{font-size:1.18rem;line-height:1.8}' +
      'html[data-dg-herb-text="large"] .herbSheet p,' +
      'html[data-dg-herb-text="large"] .herbSheet li,' +
      'html[data-dg-herb-text="large"] .herbNames b,' +
      'html[data-dg-herb-text="large"] .propGrid b' +
      '{font-size:1.08rem;line-height:1.75}' +
      'html[data-dg-herb-text="xl"] .herbSheet p,' +
      'html[data-dg-herb-text="xl"] .herbSheet li,' +
      'html[data-dg-herb-text="xl"] .herbNames b,' +
      'html[data-dg-herb-text="xl"] .propGrid b' +
      '{font-size:1.2rem;line-height:1.8}';
    document.head.appendChild(st);
  }
  function apply() {
    styleOnce();
    if (state.size === "normal")
      document.documentElement.removeAttribute("data-dg-herb-text");
    else
      document.documentElement.setAttribute(
        "data-dg-herb-text", state.size);
    var sel = document.getElementById("dgHerbTextSel");
    if (sel && sel.value !== state.size) sel.value = state.size;
  }
  function setSize(v) {
    state.size = valid(v);
    try {
      if (state.size === "normal") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, state.size);
    } catch (e) {}
    apply();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") { apply(); return; }
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbTextWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      apply();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbTextWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Text size", "अक्षर आकार");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbTextSel";
    sel.setAttribute("aria-label", L(
      "Aushadhi text size: normal, large or extra large",
      "औषधि अक्षर आकार: सामान्य, बड़ा या बहुत बड़ा"));
    [["normal", L("Normal", "सामान्य")],
     ["large", L("Large", "बड़ा")],
     ["xl", L("Extra large", "बहुत बड़ा")]].forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0];
      opt.textContent = o[1];
      sel.appendChild(opt);
    });
    sel.value = state.size;
    sel.addEventListener("change", function () { setSize(sel.value); });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else tools.appendChild(wrap);
    apply();
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  apply();
  window.dgHerbTextSizeDebug = {
    state: function () { return { size: state.size }; },
    setSize: setSize, inject: inject, valid: valid
  };
})();

/* ---------- Voice/Lectures: Completed + My List survive reload (z172) ----------
   Research: Pocket Casts keeps played status and the Up Next queue
   synced so a listener never loses which episodes are done or
   saved for later (Pocket Casts support / Smart Playlists,
   searched this run). Gurukul already persists the listening
   place (dgLecPosV1) and book state on-device, but lecture
   Completed (done) and My List (myList) lived only in memory —
   closing the app wiped the Completed shelf, the check marks
   and the saved list. This guarded module persists both on
   this device only (dgLecDoneV1 / dgLecListV1), restores them
   on load and saves while the page is open and when it hides.
   Only known lecture ids are kept; unmarking a lecture or
   removing it from the list removes it here too. No lecture
   text, voice choice, speed or other saved data is touched. */
(function () {
  "use strict";
  if (window.__dgLecStatePersist) return;
  window.__dgLecStatePersist = true;
  var DONE_KEY = "dgLecDoneV1", LIST_KEY = "dgLecListV1", MAX = 100;
  var restored = false, lastDone = null, lastList = null;
  function knownId(id) {
    if (typeof LECTURES === "undefined") return true;
    return LECTURES.some(function (l) {
      return String(l.id) === String(id);
    });
  }
  function load(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(v)) return [];
      return v.filter(function (id) {
        return (typeof id === "number" || typeof id === "string") &&
          knownId(id);
      }).slice(0, MAX);
    } catch (e) { return []; }
  }
  function restore() {
    if (restored) return 0;
    if (typeof done === "undefined" || typeof myList === "undefined" ||
        typeof LECTURES === "undefined") return 0;
    restored = true;
    var n = 0;
    load(DONE_KEY).forEach(function (id) {
      if (!done[id]) { done[id] = true; n++; }
    });
    load(LIST_KEY).forEach(function (id) {
      if (!myList[id]) { myList[id] = true; n++; }
    });
    if (n) {
      try {
        if (typeof renderLectures === "function") renderLectures();
      } catch (e) {}
      try {
        if (typeof renderBillboard === "function") renderBillboard();
      } catch (e) {}
    }
    return n;
  }
  function collect(map) {
    if (!map || typeof map !== "object") return [];
    return Object.keys(map).filter(function (id) {
      return map[id] && knownId(id);
    }).map(function (id) {
      var num = Number(id);
      return isNaN(num) ? id : num;
    }).slice(0, MAX);
  }
  function write(key, ids, last) {
    var s = JSON.stringify(ids);
    if (s === last) return last;
    try { localStorage.setItem(key, s); } catch (e) {}
    return s;
  }
  function save() {
    if (!restored) { restore(); if (!restored) return; }
    if (typeof done !== "undefined")
      lastDone = write(DONE_KEY, collect(done), lastDone);
    if (typeof myList !== "undefined")
      lastList = write(LIST_KEY, collect(myList), lastList);
  }
  restore();
  var tries = 0;
  var boot = setInterval(function () {
    tries++;
    if (restored || tries > 20) { clearInterval(boot); return; }
    restore();
  }, 500);
  setInterval(save, 2000);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") save();
  });
  window.addEventListener("pagehide", save);
  window.dgLecStateDebug = {
    save: save, restore: restore, load: load,
    restored: function () { return restored; }
  };
})();

/* ---------- Books: Nearly finished first sort (z173) ----------
   Research: Kindle's library keeps in-progress books easy to
   reach (Recent sort, Read/Unread filter — Amazon help and
   library guides, searched this run), but nothing orders the
   shelf by how close a started book is to completion. Gurukul
   already tracks read pages on-device and shows a progress
   line on each card, yet a grantha one chapter from done sat
   wherever shelf order put it. This guarded module adds one
   quiet option to the existing Sort select: "Nearly finished
   first" — started books nearest completion first, then
   finished, then not started; ties keep title order. It only
   reorders cards already rendered, reads existing on-device
   progress, writes nothing new (the sort choice itself uses
   the existing dgBookSortV1), and shows no counts. Default
   shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookProgressSort) return;
  window.__dgBookProgressSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "समापन के निकट पहले" : "Nearly finished first";
  }
  function progressOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function" ||
          typeof readPages === "undefined") return 0;
      var b = null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) { b = BOOKS[i]; break; }
      if (!b) return 0;
      var n = bookChapters(b).length;
      if (!n) return 0;
      var read = Object.keys(readPages[id] || {}).length;
      return Math.min(1, read / n);
    } catch (e) { return 0; }
  }
  function tier(p) { return p > 0 && p < 1 ? 0 : (p >= 1 ? 1 : 2); }
  function compare(a, b) {
    var pa = progressOf(a), pb = progressOf(b);
    if (tier(pa) !== tier(pb)) return tier(pa) - tier(pb);
    if (pa !== pb) return pb - pa;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "progress";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="progress"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "progress";
      sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "progress") sel.value = "progress";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    shelf.querySelectorAll(":scope > .shelf").forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  /* The older sort restore whitelists its own values, so a saved
     "progress" choice is restored here instead. */
  try {
    if (localStorage.getItem("dgBookSortV1") === "progress" &&
        typeof bookSort !== "undefined")
      bookSort = "progress";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgProgress) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgProgress = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookProgressSortDebug = {
    progressOf: progressOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: virya (potency) filter (z174) ----------
   Research: classical dravyaguna treats virya as the active
   potency of a dravya, chiefly two-fold — Ushna (hot) and
   Sheeta (cold) (Ashtanga Hridaya Sutrasthana 1; Charaka
   Samhita Sutrasthana 26 on the eight viryas, searched this
   run). Gurukul entries already store virya, but there was no
   way to browse Ushna and Sheeta entries together for study.
   This guarded module adds one quiet "Virya" select beside the
   other filters: All entries (unchanged default), Ushna,
   Sheeta, or Mixed / Anushna for the few entries whose stored
   virya is neither plain Ushna nor plain Sheeta (Anushna,
   stage- or part-dependent) — matched ONLY from the stored
   field, exactly as written. Session-only; Clear filters and
   empty-state Clear all reset it; no counts shown; no entry
   text, warning badge or saved data touched; educational
   only, no dosage, preparation or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbVirya) return;
  window.__dgHerbVirya = true;
  var state = { mode: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function kindOf(h) {
    var v = String((h && h.virya) || "").trim();
    if (v === "Ushna") return "ushna";
    if (v === "Sheeta") return "sheeta";
    return v ? "mixed" : "";
  }
  function match(h, key) {
    var k = key || state.mode;
    if (k === "all") return true;
    return kindOf(h) === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgVirya) {
    var _herbSortedVirya = herbSorted;
    herbSorted = function () {
      var list = _herbSortedVirya.apply(this, arguments);
      if (state.mode === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgVirya = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbViryaNote");
    if (state.mode === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbViryaNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries by virya — the potency the classical " +
        "texts describe as Ushna (hot) or Sheeta (cold); a few " +
        "entries are mixed or Anushna. This is a study grouping " +
        "only, not a guide to use: educational only, not " +
        "medical advice — read every entry's own caution and " +
        "never self-medicate.",
      "वीर्य के अनुसार प्रविष्टियाँ दिख रही हैं — शास्त्रों में वर्णित " +
        "शक्ति, उष्ण (गर्म) या शीत (ठंडी); कुछ प्रविष्टियाँ मिश्रित " +
        "या अनुष्ण हैं। यह केवल अध्ययन-समूह है, प्रयोग का मार्गदर्शन " +
        "नहीं: केवल शैक्षणिक, चिकित्सा सलाह नहीं — हर प्रविष्टि की " +
        "अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.mode = "all";
    var sel = document.getElementById("dgHerbViryaSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbViryaWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbViryaWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Virya", "वीर्य");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbViryaSel";
    sel.setAttribute("aria-label", L(
      "Show all aushadhis, or only Ushna, Sheeta or mixed virya",
      "सभी औषधियाँ दिखाएँ, या केवल उष्ण, शीत या मिश्रित वीर्य वाली"));
    [["all", L("All entries", "सभी प्रविष्टियाँ")],
     ["ushna", L("Ushna (hot)", "उष्ण (गर्म)")],
     ["sheeta", L("Sheeta (cold)", "शीत (ठंडा)")],
     ["mixed", L("Mixed / Anushna", "मिश्रित / अनुष्ण")]
    ].forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0];
      opt.textContent = o[1];
      sel.appendChild(opt);
    });
    sel.value = state.mode;
    sel.addEventListener("change", function () {
      state.mode = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbNoteWrap") ||
        document.getElementById("dgHerbHiAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgViryaBound) {
      clear.dataset.dgViryaBound = "1";
      clear.addEventListener("click", function () {
        if (state.mode === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgVirya) {
    var _clearAllVirya = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllVirya.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgVirya = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbViryaDebug = {
    state: function () { return { mode: state.mode }; },
    match: match, kindOf: kindOf, inject: inject, reset: reset
  };
})();

/* ---------- Books: Shortest first sort (z196) ----------
   Research: Kindle Reading Insights / Apple Books reading goals
   (searched this run) show readers plan by available time; a
   short sitting needs a small grantha. Gurukul's Sort offered
   featured/recent/title/complete/category/nearly-finished, but
   no way to surface the smallest granthas first. This guarded
   module adds one quiet option, "Shortest first" — fewest
   chapters first (from the catalogue's own chapter list),
   ties keep title order. It only reorders cards already
   rendered, writes nothing new (the choice uses the existing
   dgBookSortV1), and shows no counts. Default order unchanged. */
(function () {
  "use strict";
  if (window.__dgBookShortestSort) return;
  window.__dgBookShortestSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() { return hi() ? "छोटे ग्रंथ पहले" : "Shortest first"; }
  function chaptersOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function") return Infinity;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) {
          var n = bookChapters(BOOKS[i]).length;
          return n > 0 ? n : Infinity;
        }
      return Infinity;
    } catch (e) { return Infinity; }
  }
  function compare(a, b) {
    var ca = chaptersOf(a), cb = chaptersOf(b);
    if (ca !== cb) return ca - cb;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "shortest";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="shortest"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "shortest";
      sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "shortest") sel.value = "shortest";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "shortest" &&
        typeof bookSort !== "undefined")
      bookSort = "shortest";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgShortest) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgShortest = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookShortestSortDebug = {
    chaptersOf: chaptersOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: same genus, different plant (z197) ----------
   Research: botanical-identification guidance for Ayurvedic herbs
   (searched this run) stresses that related species in one genus
   are easily mixed up, especially dried, and that only the full
   two-part botanical name identifies one plant; a shared genus
   does not mean shared properties or safety. Gurukul entries
   printed the botanical name and Related linked by family, but
   nothing warned inside an entry when another entry shares its
   genus — including a toxic/non-toxic pair. This guarded module
   adds one quiet note under the entry head, only for such
   entries, naming the other same-genus entries from stored
   HERBS fields alone (toxic ones flagged), each tappable to open
   that entry. No new claim, no dosage, no preparation, no
   treatment advice; saved data untouched. */
(function () {
  "use strict";
  if (window.__dgHerbGenus) return;
  window.__dgHerbGenus = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function genusOf(h) {
    var first = String((h && h.s) || "").trim().split(/\s+/)[0] || "";
    return first.replace(/[^A-Za-z-]/g, "");
  }
  function sameGenus(i) {
    if (typeof HERBS === "undefined" || !HERBS[i]) return [];
    var g = genusOf(HERBS[i]);
    if (!g) return [];
    var out = [];
    HERBS.forEach(function (h, j) {
      if (j !== i && h && genusOf(h) === g) out.push({ i: j, h: h });
    });
    out.sort(function (a, b) {
      return String(a.h.n).localeCompare(String(b.h.n));
    });
    return out;
  }
  function style() {
    if (document.getElementById("dgHerbGenusStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbGenusStyle";
    st.textContent =
      ".dgHerbGenus{margin:12px 0 2px;padding:12px 14px;" +
      "border:1px solid #C5A15A;border-radius:12px;" +
      "background:var(--card,#fff);color:var(--ink,#222)}" +
      ".dgHerbGenus b.t{display:block;color:var(--green,#173D2C);" +
      "font-size:.95rem;margin-bottom:4px}" +
      ".dgHerbGenus p{margin:0 0 10px;font-size:.88rem;" +
      "line-height:1.55;color:var(--muted,#555)}" +
      ".dgHerbGenus .row{display:flex;flex-wrap:wrap;gap:8px}" +
      ".dgHerbGenus button{min-height:44px;padding:8px 12px;" +
      "border:1px solid var(--line,#ddd);border-radius:999px;" +
      "background:transparent;color:var(--green,#173D2C);" +
      "cursor:pointer;font:inherit;font-size:.88rem;text-align:left}" +
      ".dgHerbGenus button:hover{border-color:#C5A15A}" +
      ".dgHerbGenus button:focus-visible{outline:3px solid " +
      "#c5a15a55;outline-offset:2px}" +
      ".dgHerbGenus .tox{color:#b3261e;font-weight:800}";
    document.head.appendChild(st);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var others = sameGenus(curHerb);
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    var old = sheet.querySelector("#dgHerbGenus");
    if (!others.length) { if (old) old.remove(); return; }
    if (old && old.getAttribute("data-stamp") === stamp) return;
    if (old) old.remove();
    style();
    var me = HERBS[curHerb], g = genusOf(me);
    var box = document.createElement("div");
    box.id = "dgHerbGenus";
    box.className = "dgHerbGenus";
    box.setAttribute("role", "note");
    box.setAttribute("data-stamp", stamp);
    var title = document.createElement("b");
    title.className = "t";
    title.textContent = A("Same genus, different plant — do not confuse",
      "एक ही वंश, अलग वनस्पति — भ्रम न करें");
    box.appendChild(title);
    var p = document.createElement("p");
    p.textContent = A(
      "This entry is " + me.n + " (" + me.s + "). Other Gurukul " +
      "entries in the genus " + g + " are listed below. A shared " +
      "genus does not mean the same properties or the same safety — " +
      "always check the full botanical name. Educational only, " +
      "not medical advice.",
      "यह प्रविष्टि " + me.n + " (" + me.s + ") है। " + g +
      " वंश की अन्य गुरुकुल प्रविष्टियाँ नीचे हैं। एक ही वंश का अर्थ " +
      "एक जैसे गुण या एक जैसी सुरक्षा नहीं है — पूरा वनस्पति-नाम " +
      "हमेशा जाँचें। केवल शैक्षणिक जानकारी, चिकित्सा सलाह नहीं।");
    box.appendChild(p);
    var row = document.createElement("div");
    row.className = "row";
    others.forEach(function (o) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", A("Open ", "खोलें: ") +
        o.h.n + " (" + o.h.s + ")" +
        (o.h.toxic ? " — " + A("POISONOUS", "विषाक्त") : ""));
      btn.appendChild(document.createTextNode(
        o.h.n + " · " + o.h.s + " "));
      if (o.h.toxic) {
        var tox = document.createElement("span");
        tox.className = "tox";
        tox.textContent = A("POISONOUS", "विषाक्त");
        btn.appendChild(tox);
      }
      btn.addEventListener("click", function () {
        if (typeof openHerb === "function") openHerb(o.i);
      });
      row.appendChild(btn);
    });
    box.appendChild(row);
    var fam = sheet.querySelector(".dgHerbFamily");
    var head = sheet.querySelector(".herbDetailHead");
    var anchor = fam || head;
    if (anchor && anchor.parentNode)
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    else sheet.insertBefore(box, sheet.firstChild);
  }
  setInterval(inject, 700);
  setTimeout(inject, 600);
  window.dgHerbGenusDebug = {
    inject: inject, genusOf: genusOf, sameGenus: sameGenus
  };
})();

/* ---------- Books: A-Z letter index in Title sort (z199) ----------
   Research: Google Play Books shows an alphabetical index in
   list view sorted by Title/Author when the library is large
   (Google Play Help, searched this run); Kindle sorts by
   Recent/Title/Author. Gurukul's shelf is long and Title A-Z
   sort existed, but reaching "Y" meant scrolling the whole
   shelf. This guarded module adds a quiet letter strip above
   the shelf ONLY while Title A-Z sort is active (default shelf
   stays clean): one button per starting letter actually on
   the shelf, from each grantha's stored English title; tapping
   scrolls to the first such card and briefly outlines it.
   It reorders nothing, writes nothing, shows no counts, and
   honours reduced-motion.
   z208: the same index now also serves Author A-Z sort
   (z205), as Google Play Books offers the index for both
   Title and Author sorts — letters come from each grantha's
   stored English author name ("Attributed to" set aside, so
   Vyasa sits under V; granthas with no stored author simply
   have no letter and are never given an invented one). */
(function () {
  "use strict";
  if (window.__dgBookAzIndex) return;
  window.__dgBookAzIndex = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function mode() {
    if (typeof bookSort === "undefined") return "";
    return (bookSort === "title" || bookSort === "author")
      ? bookSort : "";
  }
  function active() { return mode() !== ""; }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function letterOf(id) {
    try {
      if (!id) return "";
      var name = "";
      if (mode() === "author") {
        if (typeof BOOK_AUTHORS === "undefined") return "";
        var a = BOOK_AUTHORS[id];
        name = String((a && a.en) || "")
          .replace(/^Attributed to\s+/i, "");
      } else {
        if (typeof BOOKS === "undefined") return "";
        for (var i = 0; i < BOOKS.length; i++)
          if (BOOKS[i].id === id) {
            var t = BOOKS[i].t;
            name = (t && (t.en || t.hi)) || "";
            break;
          }
      }
      var ch = String(name).trim().charAt(0).toUpperCase();
      return /[A-Z]/.test(ch) ? ch : "";
    } catch (e) {}
    return "";
  }
  function cards() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return [];
    return Array.prototype.slice.call(
      shelf.querySelectorAll(".dg2Card")).filter(function (c) {
        return c.style.display !== "none";
      });
  }
  function letters() {
    var seen = {};
    cards().forEach(function (c) {
      var l = letterOf(cardId(c));
      if (l) seen[l] = true;
    });
    return Object.keys(seen).sort();
  }
  function jump(letter) {
    var list = cards();
    for (var i = 0; i < list.length; i++) {
      if (letterOf(cardId(list[i])) === letter) {
        var card = list[i];
        card.style.scrollMarginTop = "96px";
        var reduce = false;
        try {
          reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)").matches;
        } catch (e) {}
        card.scrollIntoView({
          behavior: reduce ? "auto" : "smooth", block: "start"
        });
        card.classList.add("dgAzHit");
        setTimeout(function () {
          card.classList.remove("dgAzHit");
        }, 1800);
        return cardId(card);
      }
    }
    return null;
  }
  function style() {
    if (document.getElementById("dgBookAzStyle")) return;
    var st = document.createElement("style");
    st.id = "dgBookAzStyle";
    st.textContent =
      ".dgBookAz{display:flex;flex-wrap:wrap;gap:6px;" +
      "align-items:center;margin:10px 0 4px}" +
      ".dgBookAz .lbl{font-size:.85rem;color:var(--muted,#555);" +
      "margin-right:2px}" +
      ".dgBookAz button{min-width:38px;min-height:44px;" +
      "padding:6px 8px;border:1px solid #C5A15A;" +
      "border-radius:10px;background:var(--card,#fff);" +
      "color:var(--green,#173D2C);font-weight:600;cursor:pointer}" +
      ".dg2Card.dgAzHit{outline:3px solid #C5A15A;" +
      "outline-offset:3px}";
    document.head.appendChild(st);
  }
  var lastSig = "";
  function inject() {
    var shelf = document.getElementById("shelf");
    if (!shelf || !shelf.parentNode) return;
    var strip = document.getElementById("dgBookAz");
    if (!active()) {
      if (strip) strip.remove();
      lastSig = "";
      return;
    }
    var ls = letters();
    if (ls.length < 2) {
      if (strip) strip.remove();
      lastSig = "";
      return;
    }
    var sig = ls.join("") + "|" + mode() + (hi() ? "|hi" : "|en");
    if (strip && sig === lastSig) return;
    lastSig = sig;
    style();
    if (!strip) {
      strip = document.createElement("nav");
      strip.id = "dgBookAz";
      strip.className = "dgBookAz";
      shelf.parentNode.insertBefore(strip, shelf);
    }
    var byAuthor = mode() === "author";
    strip.setAttribute("aria-label", byAuthor
      ? (hi() ? "रचयिता के अक्षर से जाएँ"
              : "Jump to an author by letter")
      : (hi() ? "अक्षर से ग्रंथ तक जाएँ"
              : "Jump to a grantha by letter"));
    strip.innerHTML = "";
    var lbl = document.createElement("span");
    lbl.className = "lbl";
    lbl.textContent = byAuthor
      ? (hi() ? "रचयिता अक्षर:" : "Author letter:")
      : (hi() ? "अक्षर से जाएँ:" : "Jump to letter:");
    strip.appendChild(lbl);
    ls.forEach(function (letter) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = letter;
      b.setAttribute("aria-label", byAuthor
        ? (hi() ? letter + " से शुरू होने वाले पहले रचयिता तक जाएँ"
                : "Jump to the first author starting with " + letter)
        : (hi() ? letter + " से शुरू होने वाले पहले ग्रंथ तक जाएँ"
                : "Jump to the first grantha starting with " + letter));
      b.addEventListener("click", function () { jump(letter); });
      strip.appendChild(b);
    });
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgBookAzDebug = {
    letters: letters, jump: jump, inject: inject,
    active: active, letterOf: letterOf, mode: mode
  };
})();

/* ---------- Aushadhi: older botanical name (z200) ----------
   Research: Kew's Plants of the World Online gives full
   synonymy so a plant can be found under any name it has been
   published under, with data attached to the accepted name
   (Kew POWO About, searched this run). Gurukul entries stored
   an older name inside the botanical string, e.g. "(syn. O.
   sanctum)", but nothing explained it — a reader meeting the
   older name in a book or on a label could think it a
   different plant. This guarded module adds one quiet note
   under the entry head, only where a synonym is stored,
   naming it exactly as stored and saying it is an older name
   for this same plant. No new claim, no dosage, no
   preparation, no treatment advice; saved data untouched. */
(function () {
  "use strict";
  if (window.__dgHerbSynonym) return;
  window.__dgHerbSynonym = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function synonymOf(h) {
    var m = /\(syn\.\s*([^)]+)\)/.exec(String((h && h.s) || ""));
    return m ? m[1].trim() : "";
  }
  function style() {
    if (document.getElementById("dgHerbSynonymStyle")) return;
    var st = document.createElement("style");
    st.id = "dgHerbSynonymStyle";
    st.textContent =
      ".dgHerbSynonym{margin:12px 0 2px;padding:12px 14px;" +
      "border:1px solid var(--line,#ddd);border-radius:12px;" +
      "background:var(--card,#fff);color:var(--ink,#222)}" +
      ".dgHerbSynonym b.t{display:block;color:var(--green,#173D2C);" +
      "font-size:.95rem;margin-bottom:4px}" +
      ".dgHerbSynonym p{margin:0;font-size:.88rem;" +
      "line-height:1.55;color:var(--muted,#555)}" +
      ".dgHerbSynonym i{color:var(--ink,#222)}";
    document.head.appendChild(st);
  }
  function inject() {
    var sheet = document.getElementById("herbSheet");
    if (!sheet || typeof curHerb === "undefined" || curHerb === null) return;
    if (typeof HERBS === "undefined" || !HERBS[curHerb]) return;
    var syn = synonymOf(HERBS[curHerb]);
    var stamp = curHerb + ":" + (hi() ? "hi" : "en");
    var old = sheet.querySelector("#dgHerbSynonym");
    if (!syn) { if (old) old.remove(); return; }
    if (old && old.getAttribute("data-stamp") === stamp) return;
    if (old) old.remove();
    style();
    var me = HERBS[curHerb];
    var box = document.createElement("div");
    box.id = "dgHerbSynonym";
    box.className = "dgHerbSynonym";
    box.setAttribute("role", "note");
    box.setAttribute("data-stamp", stamp);
    var t = document.createElement("b");
    t.className = "t";
    t.textContent = A("Older botanical name — same plant",
      "पुराना वनस्पति-नाम — यही वनस्पति");
    box.appendChild(t);
    var p = document.createElement("p");
    p.appendChild(document.createTextNode(A(
      "Older books and labels may call " + me.n + " ",
      "पुरानी पुस्तकों और लेबल पर " + me.n + " को ")));
    var i = document.createElement("i");
    i.textContent = syn;
    p.appendChild(i);
    p.appendChild(document.createTextNode(A(
      ". That is an older name for this same plant, not a " +
      "different one — always match the full botanical name " +
      "before trusting an identification. Educational only.",
      " भी कहा गया है। यह इसी वनस्पति का पुराना नाम है, कोई " +
      "अलग वनस्पति नहीं — पहचान पर भरोसा करने से पहले पूरा " +
      "वनस्पति-नाम मिलाएँ। केवल शैक्षणिक जानकारी।")));
    box.appendChild(p);
    var genus = sheet.querySelector("#dgHerbGenus");
    var fam = sheet.querySelector(".dgHerbFamily");
    var head = sheet.querySelector(".herbDetailHead");
    var anchor = genus || fam || head;
    if (anchor && anchor.parentNode)
      anchor.parentNode.insertBefore(box, anchor.nextSibling);
    else sheet.insertBefore(box, sheet.firstChild);
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 700);
  setTimeout(function () { try { inject(); } catch (e) {} }, 600);
  window.dgHerbSynonymDebug = { inject: inject, synonymOf: synonymOf };
})();

/* ---------- Books: complete text / guided selection filter (z202) ----------
   Research: Kindle filters a library by content type, including
   Samples separately from Books (Kindle User's Guide, searched
   this run); Apple Books likewise keeps My Samples as its own
   collection, and Google Play Books filters a large library by
   genre, author, progress and more (Apple/Google support,
   searched this run). Gurukul's honest equivalent is complete
   text versus guided selection, but the compact card showed
   only name and Download — a reader had to open a grantha to
   learn which it was, and "Complete texts first" still mixed
   both on one shelf. This guarded module adds one quiet
   "Text" select inside the existing Books filter fold: All
   texts (unchanged default), Complete text only, Guided
   selections. Classification reuses the shelf's own
   bookIsCompleteShelf check, so it can never disagree with
   the Complete-texts-first sort or the label inside the book.
   Session-only; it combines with category, search, sort and
   the reading-state filter instead of fighting them; empty
   shelf heads step aside; no counts are shown and no book
   text, saved place, download or favourite is touched. */
(function () {
  "use strict";
  if (window.__dgBookText) return;
  window.__dgBookText = true;
  var mode = "all";
  var byId = null, byIdLen = -1;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function bookOf(id) {
    if (typeof BOOKS === "undefined" || !id) return null;
    if (!byId || byIdLen !== BOOKS.length) {
      byId = {}; byIdLen = BOOKS.length;
      BOOKS.forEach(function (b) { if (b && b.id) byId[b.id] = b; });
    }
    return byId[id] || null;
  }
  function statusOf(id) {
    var b = bookOf(id);
    if (!b) return "";
    var complete = (typeof bookIsCompleteShelf === "function")
      ? bookIsCompleteShelf(b) : !!b.full;
    return complete ? "complete" : "guided";
  }
  function match(id, m) {
    var k = m || mode;
    if (k === "all") return true;
    return statusOf(id) === k;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  var css = document.createElement("style");
  css.textContent =
    ".dgBookTextEmpty{margin:0 0 18px;padding:16px 18px;" +
    "border:1px solid #c5a15a66;border-radius:14px;text-align:center}" +
    ".dgBookTextEmpty p{margin:0 0 12px;line-height:1.55}" +
    ".dgBookTextAll{background:#ffffff12;color:inherit;" +
    "border:1px solid #c5a15a66;border-radius:26px;padding:10px 16px;" +
    "min-height:44px;font-size:.95rem;cursor:pointer}";
  document.head.appendChild(css);
  function emptyText() {
    if (mode === "complete") return A(
      "No complete text matches this shelf view yet. Show all " +
        "texts, or clear the search and filters above.",
      "इस दृश्य में अभी कोई संपूर्ण पाठ नहीं मिल रहा। सभी पाठ " +
        "दिखाएँ, या ऊपर की खोज और छाँट साफ़ करें।");
    return A(
      "No guided selection matches this shelf view yet. Show " +
        "all texts, or clear the search and filters above.",
      "इस दृश्य में अभी कोई चयनित पाठ नहीं मिल रहा। सभी पाठ " +
        "दिखाएँ, या ऊपर की खोज और छाँट साफ़ करें।");
  }
  function paintEmpty(visible, total) {
    var shelf = document.getElementById("shelf");
    if (!shelf || !shelf.parentNode) return;
    var box = document.getElementById("dgBookTextEmpty");
    if (mode === "all" || visible > 0 || total === 0) {
      if (box) box.remove();
      return;
    }
    var sig = mode + "|" + (hi() ? "hi" : "en");
    if (box && box.getAttribute("data-sig") === sig) return;
    if (!box) {
      box = document.createElement("div");
      box.id = "dgBookTextEmpty";
      box.className = "dgBookTextEmpty";
      box.setAttribute("role", "note");
      shelf.parentNode.insertBefore(box, shelf);
    }
    box.setAttribute("data-sig", sig);
    box.innerHTML = "";
    var p = document.createElement("p");
    p.textContent = emptyText();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dgBookTextAll";
    btn.textContent = A("Show all texts", "सभी पाठ दिखाएँ");
    btn.addEventListener("click", function () { setMode("all"); });
    box.appendChild(p);
    box.appendChild(btn);
  }
  function apply() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var visible = 0, total = 0;
    shelf.querySelectorAll(".dg2Card").forEach(function (card) {
      var id = cardId(card);
      if (!id) return;
      total++;
      if (match(id)) card.removeAttribute("data-dg-text-hidden");
      else card.setAttribute("data-dg-text-hidden", "1");
      var show = !card.hasAttribute("data-dg-text-hidden") &&
        !card.hasAttribute("data-dg-state-hidden");
      if (show) visible++;
      var want = show ? "" : "none";
      if (card.style.display !== want) card.style.display = want;
    });
    shelf.querySelectorAll(":scope > .shelf").forEach(function (group) {
      var any = false;
      group.querySelectorAll(".dg2Card").forEach(function (card) {
        if (card.style.display !== "none") any = true;
      });
      var want = any ? "" : "none";
      if (group.style.display !== want) group.style.display = want;
      var head = group.previousElementSibling;
      if (head && head.classList.contains("dg2ShelfHead") &&
          head.style.display !== want)
        head.style.display = want;
    });
    paintEmpty(visible, total);
    return visible;
  }
  function setMode(m) {
    mode = (m === "complete" || m === "guided") ? m : "all";
    var sel = document.getElementById("dgBookTextSel");
    if (sel && sel.value !== mode) sel.value = mode;
    var visible = apply();
    if (window.dgBookStateDebug &&
        typeof window.dgBookStateDebug.apply === "function")
      window.dgBookStateDebug.apply();
    return visible;
  }
  function inject() {
    var tools = document.querySelector(".booksSec .tools");
    if (!tools) return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgBookTextWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      apply();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgBookTextWrap";
    wrap.className = "dg2SortWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = A("Text", "पाठ");
    var sel = document.createElement("select");
    sel.className = "dg2Sort";
    sel.id = "dgBookTextSel";
    sel.setAttribute("aria-label", A(
      "Show all texts, or only complete texts or guided selections",
      "सभी पाठ दिखाएँ, या केवल संपूर्ण पाठ या चयनित पाठ"));
    [["all", A("All texts", "सभी पाठ")],
     ["complete", A("Complete text only", "केवल संपूर्ण पाठ")],
     ["guided", A("Guided selections", "चयनित पाठ")]]
      .forEach(function (o) {
        var opt = document.createElement("option");
        opt.value = o[0];
        opt.textContent = o[1];
        sel.appendChild(opt);
      });
    sel.value = mode;
    sel.addEventListener("change", function () { setMode(sel.value); });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else tools.appendChild(wrap);
    apply();
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgBookTextDebug = {
    mode: function () { return mode; },
    setMode: setMode, apply: apply, inject: inject,
    statusOf: statusOf, match: match
  };
})();

/* ---------- Aushadhi: English common-name sort (z203) ----------
   Research: plant databases treat the common name as a first-
   class way in — Missouri Botanical Garden's Plant Finder
   profiles carry the common name beside the scientific name
   and can be searched by either (searched this run), and
   Plants For A Future browses common names and Latin names
   as separate A-Z indexes. Gurukul search already accepts
   English names, and the Sort select offered Name, Hindi,
   Botanical and Family — but a reader who thinks "Holy
   basil" or "Sandalwood" could not browse the shelf in
   English-name order. This guarded module adds one quiet
   "English name" option to the existing Sort select (no new
   control, no clutter), sorting by the stored English name
   (HERBS.en) with the entry name as tie-break. It wraps
   herbSorted(), so search, every filter, the Show-more limit
   and Previous/Next entry navigation follow the chosen
   order; the choice persists in the same on-device key the
   other sort modes use (dgHerbSortV1) and Clear filters
   keeps it, like every sort. No entry text, caution badge,
   safety note or saved data is touched, and no dosage,
   preparation or treatment advice is added. */
(function () {
  "use strict";
  if (window.__dgHerbEnglishSort) return;
  window.__dgHerbEnglishSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "english"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "अंग्रेज़ी नाम" : "English name"; }
  function compare(a, b) {
    var c = String((a.h && a.h.en) || "").localeCompare(
      String((b.h && b.h.en) || ""), "en");
    if (c) return c;
    return String((a.h && a.h.n) || "").localeCompare(
      String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgEnglishSort) {
    var _herbSortedEnglish = herbSorted;
    herbSorted = function () {
      var list = _herbSortedEnglish.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgEnglishSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="english"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "english";
      var hindi = sel.querySelector('option[value="hindi"]');
      if (hindi && hindi.nextSibling)
        sel.insertBefore(opt, hindi.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "english") sel.value = "english";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbEnglishSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Author A-Z sort (z205) ----------
   Research: Apple Books library Sort offers Recent, Title,
   Author or Manually (Apple Support, searched this run) and
   Kindle's library likewise sorts by Recent, Title or Author,
   so one author's books sit together. Gurukul's Sort offered
   shelf order, recently opened, title, complete texts first,
   category, nearly finished and shortest — but no author
   order, even though the catalogue already stores an honest
   author/rishi line per grantha (BOOK_AUTHORS) and search
   already matches it. This guarded module adds one quiet
   option, "Author A-Z", after Title: books group by their
   stored author name in the current language ("Attributed
   to" set aside so Vyasa sorts under V), ties keep title
   order, and granthas with no stored author rest at the end
   rather than being given an invented one. It only reorders
   cards already rendered, writes nothing new (the choice
   uses the existing dgBookSortV1), and shows no counts.
   Default order unchanged. */
(function () {
  "use strict";
  if (window.__dgBookAuthorSort) return;
  window.__dgBookAuthorSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() { return hi() ? "रचयिता अ–ज्ञ" : "Author A–Z"; }
  function bookOf(id) {
    try {
      if (typeof BOOKS === "undefined") return null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) return BOOKS[i];
    } catch (e) {}
    return null;
  }
  function authorOf(id) {
    try {
      if (typeof BOOK_AUTHORS === "undefined") return "";
      var a = BOOK_AUTHORS[id];
      if (!a) return "";
      var s = String((hi() ? a.hi : a.en) || a.en || "").trim();
      s = s.replace(/^Attributed to\s+/i, "")
           .replace(/\s+को आरोपित$/, "");
      return s;
    } catch (e) { return ""; }
  }
  function titleOf(id) {
    var b = bookOf(id);
    if (!b || !b.t) return String(id || "");
    return String((hi() ? b.t.hi : b.t.en) || b.t.en || id || "");
  }
  function compare(a, b) {
    var aa = authorOf(a), ab = authorOf(b);
    if (!aa && ab) return 1;
    if (aa && !ab) return -1;
    var loc = hi() ? "hi" : "en";
    var c = aa.localeCompare(ab, loc);
    if (c) return c;
    return titleOf(a).localeCompare(titleOf(b), loc);
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "author";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="author"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "author";
      var title = sel.querySelector('option[value="title"]');
      if (title && title.nextSibling)
        sel.insertBefore(opt, title.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "author") sel.value = "author";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  /* The older sort restore whitelists its own values, so a saved
     "author" choice is restored here instead. */
  try {
    if (localStorage.getItem("dgBookSortV1") === "author" &&
        typeof bookSort !== "undefined")
      bookSort = "author";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgAuthor) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgAuthor = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookAuthorSortDebug = {
    authorOf: authorOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Sanskrit-name sort (z206) ----------
   Research: Ayurvedic plant references are commonly browsed by
   Sanskrit name — ayushvedah lists medicinal plants by Sanskrit
   name with botanical name and family, and the Charaka Samhita
   herb list is headed Sanskrit Name / Synonyms / Botanical Name
   (searched this run). Gurukul's Sort offered Name, Hindi,
   English, Botanical and Family, but not the Sanskrit name
   itself, even though every entry stores one (HERBS.sa) and it
   often differs from the Hindi name (Amalaki आमलकी vs आँवला,
   Haridra हरिद्रा vs हल्दी). This guarded module adds one quiet
   "Sanskrit name" option to the existing Sort select (no new
   control, no clutter), sorting by the stored Sanskrit name in
   Devanagari order with the entry name as tie-break. It wraps
   herbSorted(), so search, every filter, the Show-more limit
   and Previous/Next entry navigation follow the chosen order;
   the choice persists in the same on-device key the other sort
   modes use (dgHerbSortV1) and Clear filters keeps it, like
   every sort. No entry text, caution badge, safety note or
   saved data is touched, and no dosage, preparation or
   treatment advice is added. */
(function () {
  "use strict";
  if (window.__dgHerbSanskritSort) return;
  window.__dgHerbSanskritSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "sanskrit"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "संस्कृत नाम" : "Sanskrit name"; }
  function compare(a, b) {
    var c = String((a.h && a.h.sa) || "").localeCompare(
      String((b.h && b.h.sa) || ""), "hi");
    if (c) return c;
    return String((a.h && a.h.n) || "").localeCompare(
      String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgSanskritSort) {
    var _herbSortedSanskrit = herbSorted;
    herbSorted = function () {
      var list = _herbSortedSanskrit.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgSanskritSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="sanskrit"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "sanskrit";
      var english = sel.querySelector('option[value="english"]');
      if (english && english.nextSibling)
        sel.insertBefore(opt, english.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "sanskrit") sel.value = "sanskrit";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbSanskritSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Aushadhi: English-name A-Z index (z209) ----------
   Research: plant references keep a common-name A-Z index
   beside the botanical one — Useful Tropical Plants indexes
   common names A-Z separately from Latin names, and Plants
   For A Future likewise lists common names in their own
   alphabetical lists (searched this run), because a reader
   often remembers "Holy basil" or "Sandalwood" and nothing
   else. Gurukul had letter indexes for the entry name
   (z126), the botanical name (z158) and the Hindi name
   (z161), plus English-name sort (z203) — but no way to jump
   straight to the entries whose English name starts with a
   chosen letter. This guarded module adds one quiet
   "English name starts with" select beside the other
   filters, offering only letters actually present in stored
   English names (HERBS.en), matching ONLY that first letter.
   Session-only; Clear filters and empty-state Clear all
   reset it; no counts shown; no entry text, warning badge
   or saved data touched; no dosage, preparation or
   treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbEnAz) return;
  window.__dgHerbEnAz = true;
  var state = { letter: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function letters() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var c = String((h && h.en) || "").trim().charAt(0).toUpperCase();
      if (c >= "A" && c <= "Z" && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out.sort();
  }
  function match(h, key) {
    var k = key || state.letter;
    if (k === "all") return true;
    if (!h || !h.en) return false;
    return String(h.en).trim().charAt(0).toUpperCase() === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgEnAz) {
    var _herbSortedEnAz = herbSorted;
    herbSorted = function () {
      var list = _herbSortedEnAz.apply(this, arguments);
      if (state.letter === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgEnAz = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbEnAzNote");
    if (state.letter === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbEnAzNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose English name starts with “" +
        state.letter + "”. Educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनका अंग्रेज़ी नाम “" + state.letter +
        "” से शुरू होता है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.letter = "all";
    var sel = document.getElementById("dgHerbEnAzSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbEnAzWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbEnAzWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("English name starts with", "अंग्रेज़ी नाम अक्षर");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbEnAzSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose English name starts with this letter",
      "इस अक्षर से शुरू होने वाले अंग्रेज़ी नाम की औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All letters", "सभी अक्षर");
    sel.appendChild(all);
    letters().forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.letter;
    sel.addEventListener("change", function () {
      state.letter = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbBotAzWrap") ||
        document.getElementById("dgHerbAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgEnAzBound) {
      clear.dataset.dgEnAzBound = "1";
      clear.addEventListener("click", function () {
        if (state.letter === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgEnAz) {
    var _clearAllEnAz = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllEnAz.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgEnAz = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbEnAzDebug = {
    state: function () { return { letter: state.letter }; },
    match: match, inject: inject, reset: reset, letters: letters
  };
})();

/* ---------- Books: Longest first sort (z211) ----------
   Research: Goodreads shelves sort by number of pages
   (Goodreads Help, searched this run), so a reader planning
   deep study can surface the biggest granthas first, not only
   the smallest. Gurukul had Shortest first (z196) but no
   reverse. This guarded module adds one quiet option,
   "Longest first" — most chapters first (from the catalogue's
   own chapter list), unknown length last, ties keep title
   order. It only reorders cards already rendered, writes
   nothing new (the choice uses the existing dgBookSortV1),
   and shows no counts. Default order unchanged. */
(function () {
  "use strict";
  if (window.__dgBookLongestSort) return;
  window.__dgBookLongestSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() { return hi() ? "बड़े ग्रंथ पहले" : "Longest first"; }
  function chaptersOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function") return 0;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) {
          var n = bookChapters(BOOKS[i]).length;
          return n > 0 ? n : 0;
        }
      return 0;
    } catch (e) { return 0; }
  }
  function compare(a, b) {
    var ca = chaptersOf(a), cb = chaptersOf(b);
    if (ca !== cb) return cb - ca;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "longest";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="longest"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "longest";
      sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "longest") sel.value = "longest";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "longest" &&
        typeof bookSort !== "undefined")
      bookSort = "longest";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgLongest) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgLongest = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookLongestSortDebug = {
    chaptersOf: chaptersOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Sanskrit-name first-letter index (z212) ----------
   Research: Ayurvedic plant references are browsed by Sanskrit
   name letter — ayushvedah lists medicinal plants by Sanskrit
   name in A-Z letter pages with botanical name and family, and
   the Charaka Samhita herb list is headed Sanskrit Name /
   Synonyms / Botanical Name (searched this run). Gurukul had
   letter indexes for the entry name (z126), botanical name
   (z158), Hindi name (z161) and English name (z209), plus
   Sanskrit-name sort (z206) — but no way to jump straight to
   entries whose Sanskrit name (HERBS.sa, often unlike the Hindi
   name: Amalaki आमलकी vs आँवला) starts with a chosen akshara.
   This guarded module adds one quiet "Sanskrit name starts
   with" select beside the other filters, offering only
   aksharas actually present in stored Sanskrit names, in
   varnamala order, matching ONLY that first akshara (joined
   letters under their first letter, as क्ष under क).
   Session-only; Clear filters and empty-state Clear all reset
   it; no counts shown; no entry text, warning badge or saved
   data touched; no dosage, preparation or treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbSaAz) return;
  window.__dgHerbSaAz = true;
  var ORDER = "अआइईउऊऋएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह";
  var state = { letter: "all" };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function firstAkshara(h) {
    var s = String((h && h.sa) || "").trim();
    if (!s) return "";
    var c = s.charAt(0);
    return ORDER.indexOf(c) >= 0 ? c : "";
  }
  function letters() {
    var seen = {}, out = [];
    if (typeof HERBS === "undefined") return out;
    HERBS.forEach(function (h) {
      var c = firstAkshara(h);
      if (c && !seen[c]) { seen[c] = 1; out.push(c); }
    });
    return out.sort(function (a, b) {
      return ORDER.indexOf(a) - ORDER.indexOf(b);
    });
  }
  function match(h, key) {
    var k = key || state.letter;
    if (k === "all") return true;
    return firstAkshara(h) === k;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgSaAz) {
    var _herbSortedSaAz = herbSorted;
    herbSorted = function () {
      var list = _herbSortedSaAz.apply(this, arguments);
      if (state.letter === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgSaAz = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbSaAzNote");
    if (state.letter === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbSaAzNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries whose Sanskrit name starts with “" +
        state.letter + "”. Educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "वे प्रविष्टियाँ दिख रही हैं जिनका संस्कृत नाम “" + state.letter +
        "” से शुरू होता है। केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.letter = "all";
    var sel = document.getElementById("dgHerbSaAzSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbSaAzWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbSaAzWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Sanskrit name starts with", "संस्कृत नाम अक्षर");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbSaAzSel";
    sel.setAttribute("aria-label", L(
      "Show aushadhis whose Sanskrit name starts with this letter",
      "इस अक्षर से शुरू होने वाले संस्कृत नाम की औषधियाँ दिखाएँ"));
    var all = document.createElement("option");
    all.value = "all";
    all.textContent = L("All letters", "सभी अक्षर");
    sel.appendChild(all);
    letters().forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
    sel.value = state.letter;
    sel.addEventListener("change", function () {
      state.letter = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbEnAzWrap") ||
        document.getElementById("dgHerbBotAzWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgSaAzBound) {
      clear.dataset.dgSaAzBound = "1";
      clear.addEventListener("click", function () {
        if (state.letter === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgSaAz) {
    var _clearAllSaAz = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllSaAz.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgSaAz = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbSaAzDebug = {
    state: function () { return { letter: state.letter }; },
    match: match, inject: inject, reset: reset, letters: letters,
    firstAkshara: firstAkshara
  };
})();

/* ---------- Books: Title Z-A sort (z214) ---------- */
(function () {
  "use strict";
  if (window.__dgBookTitleDescSort) return;
  window.__dgBookTitleDescSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() { return hi() ? "शीर्षक Z–A" : "Title Z–A"; }
  function titleOf(id) {
    try {
      if (typeof BOOKS === "undefined") return "";
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) {
          var t = BOOKS[i].t;
          return String((t && (t.en || t.hi)) || "");
        }
    } catch (e) {}
    return "";
  }
  function compare(a, b) {
    var ta = titleOf(a), tb = titleOf(b);
    if (!ta && !tb) return String(a).localeCompare(String(b));
    if (!ta) return 1;
    if (!tb) return -1;
    var c = tb.localeCompare(ta, "en", { sensitivity: "base" });
    return c !== 0 ? c : String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "title-desc";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="title-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "title-desc";
      sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "title-desc") sel.value = "title-desc";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "title-desc" &&
        typeof bookSort !== "undefined")
      bookSort = "title-desc";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgTitleDesc) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgTitleDesc = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookTitleDescSortDebug = {
    titleOf: titleOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Botanical name Z-A sort (z216) ----------
   Research: plant references such as Kew Plants of the World
   Online are organised around the scientific (botanical) name,
   and alphabetical lists are browsed from either end. Gurukul
   already sorted by botanical name A-Z, but reaching genera
   near the end of the alphabet (Withania, Zingiber) meant
   scrolling the whole shelf. This adds one quiet reverse
   option to the existing Sort select, persisted in dgHerbSortV1
   like the other modes; Clear filters keeps it. No entry text,
   caution, safety note or saved data touched; no dosage,
   preparation or treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbBotanicalDescSort) return;
  window.__dgHerbBotanicalDescSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "botanical-desc"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "वनस्पति नाम Z–A" : "Botanical name Z–A"; }
  function compare(a, b) {
    var sa = String((a.h && a.h.s) || ""), sb = String((b.h && b.h.s) || "");
    if (!sa && !sb) return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
    if (!sa) return 1;
    if (!sb) return -1;
    var c = sb.localeCompare(sa, "en", { sensitivity: "base" });
    if (c) return c;
    return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgBotanicalDescSort) {
    var _herbSortedBotDesc = herbSorted;
    herbSorted = function () {
      var list = _herbSortedBotDesc.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgBotanicalDescSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="botanical-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "botanical-desc";
      var botanical = sel.querySelector('option[value="botanical"]');
      if (botanical && botanical.nextSibling)
        sel.insertBefore(opt, botanical.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "botanical-desc")
      sel.value = "botanical-desc";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbBotanicalDescSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Author Z-A sort (z218) ----------
   Research: Kindle's library sorts by Author with an ascending
   or descending order choice (searched this run). Gurukul had
   Author A-Z (z205, with letter index z208) and Title Z-A
   (z214) but no reverse author order, so rishis near the end
   of the alphabet meant scrolling the whole shelf. This adds
   one quiet "Author Z-A" option after Author A-Z in the
   existing Books Sort select: descending by the stored author
   name in the current language ("Attributed to" set aside,
   same key as Author A-Z), granthas with no stored author
   last, ties keep title order. Only reorders rendered cards
   within each shelf group, choice remembered via existing
   dgBookSortV1, no counts, saved data untouched. */
(function () {
  "use strict";
  if (window.__dgBookAuthorDescSort) return;
  window.__dgBookAuthorDescSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() { return hi() ? "रचयिता ज्ञ–अ" : "Author Z–A"; }
  function bookOf(id) {
    try {
      if (typeof BOOKS === "undefined") return null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) return BOOKS[i];
    } catch (e) {}
    return null;
  }
  function authorOf(id) {
    try {
      if (typeof BOOK_AUTHORS === "undefined") return "";
      var a = BOOK_AUTHORS[id];
      if (!a) return "";
      var s = String((hi() ? a.hi : a.en) || a.en || "").trim();
      s = s.replace(/^Attributed to\s+/i, "")
           .replace(/\s+को आरोपित$/, "");
      return s;
    } catch (e) { return ""; }
  }
  function titleOf(id) {
    var b = bookOf(id);
    if (!b || !b.t) return String(id || "");
    return String((hi() ? b.t.hi : b.t.en) || b.t.en || id || "");
  }
  function compare(a, b) {
    var aa = authorOf(a), ab = authorOf(b);
    if (!aa && ab) return 1;
    if (aa && !ab) return -1;
    var loc = hi() ? "hi" : "en";
    var c = ab.localeCompare(aa, loc);
    if (c) return c;
    return titleOf(a).localeCompare(titleOf(b), loc);
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" && bookSort === "author-desc";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="author-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "author-desc";
      var author = sel.querySelector('option[value="author"]');
      if (author && author.nextSibling)
        sel.insertBefore(opt, author.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "author-desc") sel.value = "author-desc";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "author-desc" &&
        typeof bookSort !== "undefined")
      bookSort = "author-desc";
  } catch (e) {}
  if (typeof renderBooks === "function" && !renderBooks.__dgAuthorDesc) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgAuthorDesc = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookAuthorDescSortDebug = {
    authorOf: authorOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Hindi name Z-A sort (z219) ---------- */
   /* Research: library apps such as Kindle sort by a chosen key
   in ascending or descending order (searched this run).
   Gurukul already sorted Aushadhi by Hindi name A-Z (with a
   Hindi first-letter index, z161) and by botanical name both
   ways (z216), but a reader thinking in Hindi names near the
   end of the varnamala had to scroll the whole shelf. This
   adds one quiet reverse option after Hindi name in the
   existing Sort select, persisted in dgHerbSortV1 like the
   other modes; Clear filters keeps it. It wraps herbSorted(),
   so search, filters, Show-more and Previous/Next follow.
   No entry text, caution, safety note or saved data touched;
   no dosage, preparation or treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbHindiDescSort) return;
  window.__dgHerbHindiDescSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "hindi-desc"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "हिन्दी नाम ज्ञ–अ" : "Hindi name Z–A"; }
  function compare(a, b) {
    var sa = String((a.h && a.h.hi) || ""), sb = String((b.h && b.h.hi) || "");
    if (!sa && !sb) return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
    if (!sa) return 1;
    if (!sb) return -1;
    var c = sb.localeCompare(sa, "hi");
    if (c) return c;
    return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgHindiDescSort) {
    var _herbSortedHindiDesc = herbSorted;
    herbSorted = function () {
      var list = _herbSortedHindiDesc.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgHindiDescSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="hindi-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "hindi-desc";
      var hindi = sel.querySelector('option[value="hindi"]');
      if (hindi && hindi.nextSibling)
        sel.insertBefore(opt, hindi.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "hindi-desc")
      sel.value = "hindi-desc";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbHindiDescSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Just started first sort (z221) ----------
   Research: Kindle's library separates Read and Unread and shows
   percent read on in-progress covers (Amazon help and library
   guides, searched this run), but nothing orders the shelf by
   least progress. Gurukul already has "Nearly finished first"
   (z173) for granthas close to done; the opposite need is just
   as real — a grantha only just begun is easy to lose among
   finished and untouched ones. This adds one quiet "Just
   started first" option after Nearly finished first in the
   existing Books Sort select: started books with the least
   progress first, then not started, then finished; ties keep
   title order. It only reorders rendered cards, reads existing
   on-device progress, writes nothing new (the sort choice uses
   the existing dgBookSortV1), and shows no counts. Default
   shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookJustStartedSort) return;
  window.__dgBookJustStartedSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "अभी शुरू किए पहले" : "Just started first";
  }
  function progressOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function" ||
          typeof readPages === "undefined") return 0;
      var b = null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) { b = BOOKS[i]; break; }
      if (!b) return 0;
      var n = bookChapters(b).length;
      if (!n) return 0;
      var read = Object.keys(readPages[id] || {}).length;
      return Math.min(1, read / n);
    } catch (e) { return 0; }
  }
  function tier(p) { return p > 0 && p < 1 ? 0 : (p === 0 ? 1 : 2); }
  function compare(a, b) {
    var pa = progressOf(a), pb = progressOf(b);
    if (tier(pa) !== tier(pb)) return tier(pa) - tier(pb);
    if (pa !== pb) return pa - pb;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "progress-asc";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="progress-asc"]');
    var near = sel.querySelector('option[value="progress"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "progress-asc";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "progress-asc")
      sel.value = "progress-asc";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "progress-asc" &&
        typeof bookSort !== "undefined")
      bookSort = "progress-asc";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgJustStarted) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgJustStarted = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookJustStartedSortDebug = {
    progressOf: progressOf, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: English name Z-A sort (z222) ----------
   Research: plant references treat the English common name as a
   first-class browsing key — Plants For A Future keeps separate
   alphabetical common-name indexes (searched this run). Gurukul
   already sorts Aushadhi by English name A-Z (z203, with an
   English first-letter index, z209) and by Hindi and botanical
   names both ways (z216, z219), but a reader thinking of names
   near the end of the alphabet ("Turmeric", "Winter cherry")
   had to scroll the whole shelf. This adds one quiet reverse
   option after English name in the existing Sort select,
   persisted in dgHerbSortV1 like the other modes; Clear
   filters keeps it. It wraps herbSorted(), so search, filters,
   Show-more and Previous/Next follow. Entries with no stored
   English name rest at the end. No entry text, caution, safety
   note or saved data touched; no dosage, preparation or
   treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbEnglishDescSort) return;
  window.__dgHerbEnglishDescSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "english-desc"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "अंग्रेज़ी नाम Z–A" : "English name Z–A"; }
  function compare(a, b) {
    var sa = String((a.h && a.h.en) || ""), sb = String((b.h && b.h.en) || "");
    if (!sa && !sb) return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
    if (!sa) return 1;
    if (!sb) return -1;
    var c = sb.localeCompare(sa, "en", { sensitivity: "base" });
    if (c) return c;
    return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgEnglishDescSort) {
    var _herbSortedEnglishDesc = herbSorted;
    herbSorted = function () {
      var list = _herbSortedEnglishDesc.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgEnglishDescSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="english-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "english-desc";
      var english = sel.querySelector('option[value="english"]');
      if (english && english.nextSibling)
        sel.insertBefore(opt, english.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "english-desc")
      sel.value = "english-desc";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbEnglishDescSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Read later first sort (z224) ----------
   Research: Google Play Books keeps a wishlist / "want to read"
   list separate from books already opened, and its library can
   be organised and sorted so saved books are easy to find again
   (Google Play Help, searched this run). Gurukul already has a
   Read later shelf, but on the main shelf a saved grantha still
   sits wherever the category order puts it. This adds one quiet
   "Read later first" option after Just started first in the
   existing Books Sort select: granthas saved for later come
   first, most recently saved first (the Read later shelf's own
   order), then the rest of the shelf. It only reorders rendered
   cards, reads the existing on-device dgReadLaterV1 list, writes
   nothing new (the sort choice uses the existing dgBookSortV1),
   and shows no counts. Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookReadLaterSort) return;
  window.__dgBookReadLaterSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "बाद में पढ़ें पहले" : "Read later first";
  }
  function savedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgReadLaterV1") || "null");
      if (Array.isArray(d)) d.forEach(function (id, i) {
        if (typeof id === "string" && id && !(id in out)) out[id] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || savedOrder();
    var ia = (a in order) ? order[a] : -1;
    var ib = (b in order) ? order[b] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "read-later";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="read-later"]');
    var near = sel.querySelector('option[value="progress-asc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "read-later";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "read-later")
      sel.value = "read-later";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var order = savedOrder();
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "", order);
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "read-later" &&
        typeof bookSort !== "undefined")
      bookSort = "read-later";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgReadLaterSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgReadLaterSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookReadLaterSortDebug = {
    savedOrder: savedOrder, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Sanskrit name Z-A sort (z225) ----------
   Research: Ayurvedic plant references browse by Sanskrit
   name as a first-class key — ayushvedah lists medicinal
   plants by Sanskrit name letter by letter with botanical
   name and family (searched this run). Gurukul already sorts
   Aushadhi by Sanskrit name A-Z (z206) and by English, Hindi
   and botanical names both ways (z216, z219, z222), but a
   reader thinking of names near the end of the Devanagari
   order (e.g. Haridra, Shatavari) had to scroll the whole
   shelf. This adds one quiet reverse option after Sanskrit
   name in the existing Sort select, persisted in dgHerbSortV1
   like the other modes; Clear filters keeps it. It wraps
   herbSorted(), so search, filters, Show-more and
   Previous/Next follow. Entries with no stored Sanskrit name
   rest at the end. No entry text, caution, safety note or
   saved data touched; no dosage, preparation or treatment
   advice added. */
(function () {
  "use strict";
  if (window.__dgHerbSanskritDescSort) return;
  window.__dgHerbSanskritDescSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "sanskrit-desc"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "संस्कृत नाम Z–A" : "Sanskrit name Z–A"; }
  function compare(a, b) {
    var sa = String((a.h && a.h.sa) || ""), sb = String((b.h && b.h.sa) || "");
    if (!sa && !sb) return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
    if (!sa) return 1;
    if (!sb) return -1;
    var c = sb.localeCompare(sa, "hi");
    if (c) return c;
    return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgSanskritDescSort) {
    var _herbSortedSanskritDesc = herbSorted;
    herbSorted = function () {
      var list = _herbSortedSanskritDesc.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgSanskritDescSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="sanskrit-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "sanskrit-desc";
      var sanskrit = sel.querySelector('option[value="sanskrit"]');
      if (sanskrit && sanskrit.nextSibling)
        sel.insertBefore(opt, sanskrit.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "sanskrit-desc")
      sel.value = "sanskrit-desc";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbSanskritDescSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Finished first sort (z227) ----------
   Research: Kindle treats read/finished state as a first-class
   library key — its Filter menu offers Read/Unread beside
   Recent/Title/Author sorting (searched this run). Gurukul can
   already narrow the shelf to Finished via the Show select and
   keeps a Finished shelf, but on the full shelf a completed
   grantha still sat wherever the category order put it. This
   adds one quiet "Finished first" option after Read later
   first in the existing Books Sort select: finished granthas
   come first, most recently finished first (the Finished
   shelf's own order), then the rest of the shelf. It only
   reorders rendered cards, reads the existing on-device
   dgFinishedV1 list, writes nothing new (the sort choice uses
   the existing dgBookSortV1), and shows no counts. Default
   shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookFinishedSort) return;
  window.__dgBookFinishedSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "पूर्ण पहले" : "Finished first";
  }
  function finishedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgFinishedV1") || "null");
      if (Array.isArray(d)) d.forEach(function (e, i) {
        if (e && typeof e.id === "string" && e.id && !(e.id in out))
          out[e.id] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || finishedOrder();
    var ia = (a in order) ? order[a] : -1;
    var ib = (b in order) ? order[b] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return String(a).localeCompare(String(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "finished-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="finished-first"]');
    var near = sel.querySelector('option[value="read-later"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "finished-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "finished-first")
      sel.value = "finished-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var order = finishedOrder();
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "", order);
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "finished-first" &&
        typeof bookSort !== "undefined")
      bookSort = "finished-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgFinishedSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgFinishedSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookFinishedSortDebug = {
    finishedOrder: finishedOrder, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Saved first sort (z228) ----------
   Research: herb references keep favourites at hand — HerbList
   marks favourite herbs "for quick recall", HerbBloom saves a
   personal collection "for quick access anytime" (searched this
   run). Gurukul already saves aushadhi on this device
   (dgHerbSavedV1) and can narrow to favourites, but on the full
   shelf a saved aushadhi still sat wherever the name order put
   it. This adds one quiet "Saved first" option at the end of
   the existing Sort select: saved aushadhi come first, most
   recently saved first (the saved list's own order), then the
   rest of the shelf in entry-name order. It wraps herbSorted(),
   so search, filters, Show-more and Previous/Next follow;
   choice remembered via existing dgHerbSortV1, Clear filters
   keeps it like every sort, no counts. It only reads the
   existing saved list — no entry text, caution, safety note or
   saved data touched; no dosage, preparation or treatment
   advice added. */
(function () {
  "use strict";
  if (window.__dgHerbSavedSort) return;
  window.__dgHerbSavedSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "saved-first"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "सहेजी गई पहले" : "Saved first"; }
  function savedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgHerbSavedV1") || "[]");
      if (Array.isArray(d)) d.forEach(function (name, i) {
        if (typeof name === "string" && name && !(name in out))
          out[name] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || savedOrder();
    var na = String((a.h && a.h.n) || ""), nb = String((b.h && b.h.n) || "");
    var ia = (na in order) ? order[na] : -1;
    var ib = (nb in order) ? order[nb] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return na.localeCompare(nb, "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgSavedSort) {
    var _herbSortedSaved = herbSorted;
    herbSorted = function () {
      var list = _herbSortedSaved.apply(this, arguments);
      if (!active()) return list;
      var order = savedOrder();
      return list.slice().sort(function (a, b) {
        return compare(a, b, order);
      });
    };
    herbSorted.__dgSavedSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="saved-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "saved-first";
      sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "saved-first")
      sel.value = "saved-first";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbSavedSortDebug = {
    active: active, compare: compare, inject: inject,
    label: label, savedOrder: savedOrder
  };
})();

/* ---------- Books: Bookmarked first sort (z230) ----------
   Research: Kindle and Google Play Books keep bookmarks one tap
   away — Kindle gathers them in its annotation notebook beside
   notes and highlights, Play Books lists them in the book's
   contents (searched this run). Gurukul already keeps page
   bookmarks on this device (dgPageBookmarksV1, z93) with a list
   inside the reader, but on the Books shelf a grantha the reader
   has marked still sat wherever the category order put it. This
   adds one quiet "Bookmarked first" option after Finished first
   in the existing Books Sort select: granthas with a bookmarked
   page come first, most recently bookmarked first (the bookmark
   list's own order), then the rest of the shelf. It only
   reorders rendered cards, reads the existing on-device bookmark
   list, writes nothing new (the sort choice uses the existing
   dgBookSortV1), and shows no counts. Default shelf order is
   unchanged. */
(function () {
  "use strict";
  if (window.__dgBookBookmarkedSort) return;
  window.__dgBookBookmarkedSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "बुकमार्क पहले" : "Bookmarked first";
  }
  function bookmarkedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgPageBookmarksV1") || "null");
      if (Array.isArray(d)) d.forEach(function (e, i) {
        if (e && typeof e.book === "string" && e.book && !(e.book in out))
          out[e.book] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || bookmarkedOrder();
    var ia = (a in order) ? order[a] : -1;
    var ib = (b in order) ? order[b] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return 0;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "bookmarked-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="bookmarked-first"]');
    var near = sel.querySelector('option[value="finished-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "bookmarked-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "bookmarked-first")
      sel.value = "bookmarked-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var order = bookmarkedOrder();
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      /* First paint can be the grouped featured shelf (rendered
         before this module loaded); re-render once so this sort
         gets the flat shelf it orders. */
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "", order);
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "bookmarked-first" &&
        typeof bookSort !== "undefined")
      bookSort = "bookmarked-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgBookmarkedSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgBookmarkedSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookBookmarkedSortDebug = {
    bookmarkedOrder: bookmarkedOrder, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Family Z-A sort (z231) ----------
   Research: plant references organise their lists by family as
   a first-class order — Ohio State's seed workshop offers
   "A-Z sorted by Family", herbaria browse by family A-B to
   Y-Z, and plant-list tables order by the Family column
   (searched this run). Gurukul already sorted by family A-Z,
   and by name, Hindi, English, Sanskrit and botanical names
   both ways, but families near the end of the alphabet meant
   scrolling the whole shelf. This adds one quiet "Family Z-A"
   option after Family in the existing Sort select: descending
   by the stored family (kul), entries with no stored family
   last, ties keep entry-name order. It wraps herbSorted(), so
   search, filters, Show-more and Previous/Next follow; choice
   remembered via existing dgHerbSortV1, Clear filters keeps
   it like every sort, no counts. No entry text, caution,
   safety note or saved data touched; no dosage, preparation
   or treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbFamilyDescSort) return;
  window.__dgHerbFamilyDescSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "family-desc"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "कुल (परिवार) Z–A" : "Family Z–A"; }
  function compare(a, b) {
    var fa = String((a.h && a.h.fam) || ""), fb = String((b.h && b.h.fam) || "");
    if (!fa && !fb) return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
    if (!fa) return 1;
    if (!fb) return -1;
    var c = fb.localeCompare(fa, "en", { sensitivity: "base" });
    if (c) return c;
    return String((a.h && a.h.n) || "")
      .localeCompare(String((b.h && b.h.n) || ""), "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgFamilyDescSort) {
    var _herbSortedFamDesc = herbSorted;
    herbSorted = function () {
      var list = _herbSortedFamDesc.apply(this, arguments);
      if (!active()) return list;
      return list.slice().sort(compare);
    };
    herbSorted.__dgFamilyDescSort = true;
  }
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="family-desc"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "family-desc";
      var family = sel.querySelector('option[value="family"]');
      if (family && family.nextSibling)
        sel.insertBefore(opt, family.nextSibling);
      else sel.appendChild(opt);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "family-desc")
      sel.value = "family-desc";
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbFamilyDescSortDebug = {
    active: active, compare: compare, inject: inject, label: label
  };
})();

/* ---------- Books: Saved verses first sort (z233) ----------
   Research: Kindle's highlights notebook puts the most recently
   updated books first, and Play Books gathers notes, highlights
   and bookmarks per book in its contents/annotations view
   (searched this run). Gurukul already keeps saved verses in a
   calm notebook on this device (dgSavedVersesV1), but on the
   Books shelf a grantha the reader has saved verses from still
   sat wherever the category order put it. This adds one quiet
   "Saved verses first" option after Bookmarked first in the
   existing Books Sort select: granthas with a saved verse come
   first, the book of the most recently saved verse first (the
   notebook's own order), then the rest of the shelf in its
   existing order. It only reorders rendered cards, reads the
   existing on-device notebook, writes nothing new (the sort
   choice uses the existing dgBookSortV1), and shows no counts.
   Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookSavedVersesSort) return;
  window.__dgBookSavedVersesSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "सहेजे श्लोक पहले" : "Saved verses first";
  }
  function savedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgSavedVersesV1") || "null");
      if (Array.isArray(d)) d.forEach(function (e, i) {
        if (e && typeof e.book === "string" && e.book && !(e.book in out))
          out[e.book] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || savedOrder();
    var ia = (a in order) ? order[a] : -1;
    var ib = (b in order) ? order[b] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return 0;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "saved-verses-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="saved-verses-first"]');
    var near = sel.querySelector('option[value="bookmarked-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "saved-verses-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "saved-verses-first")
      sel.value = "saved-verses-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var order = savedOrder();
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "", order);
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "saved-verses-first" &&
        typeof bookSort !== "undefined")
      bookSort = "saved-verses-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgSavedVersesSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgSavedVersesSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookSavedVersesSortDebug = {
    savedOrder: savedOrder, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Studied first sort (z234) ----------
   Research: learning apps keep what you have already studied
   within easy reach for revision — Anki separates new, learning
   and review cards and offers review sort orders so learnt
   material comes back first (Anki manual, searched this run).
   Gurukul's calm equivalent has no score, streak or timer: a
   reader can already mark an aushadhi as studied on this device
   (dgHerbStudiedV1, most recently marked first) and narrow to
   studied only, but on the full shelf a studied aushadhi still
   sat wherever the name order put it. This adds one quiet
   "Studied first" option after Saved first in the existing Sort
   select: studied aushadhi come first, most recently marked
   first (the studied list's own order), then the rest of the
   shelf in entry-name order. It wraps herbSorted(), so search,
   filters, Show-more and Previous/Next follow; choice
   remembered via existing dgHerbSortV1, Clear filters keeps it
   like every sort, no counts. It only reads the existing
   studied list — no entry text, caution, safety note or saved
   data touched; no dosage, preparation or treatment advice
   added. */
(function () {
  "use strict";
  if (window.__dgHerbStudiedSort) return;
  window.__dgHerbStudiedSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "studied-first"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "अध्ययन की गई पहले" : "Studied first"; }
  function studiedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgHerbStudiedV1") || "[]");
      if (Array.isArray(d)) d.forEach(function (name, i) {
        if (typeof name === "string" && name && !(name in out))
          out[name] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || studiedOrder();
    var na = String((a.h && a.h.n) || ""), nb = String((b.h && b.h.n) || "");
    var ia = (na in order) ? order[na] : -1;
    var ib = (nb in order) ? order[nb] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return na.localeCompare(nb, "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgStudiedSort) {
    var _herbSortedStudied = herbSorted;
    herbSorted = function () {
      var list = _herbSortedStudied.apply(this, arguments);
      if (!active()) return list;
      var order = studiedOrder();
      return list.slice().sort(function (a, b) {
        return compare(a, b, order);
      });
    };
    herbSorted.__dgStudiedSort = true;
  }
  var appliedOnce = false;
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="studied-first"]');
    var near = sel.querySelector('option[value="saved-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "studied-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "studied-first")
      sel.value = "studied-first";
    /* A remembered choice must order the shelf on arrival too,
       not only after the reader touches the select. */
    if (active() && !appliedOnce &&
        document.querySelector("#herbGrid .herbCard")) {
      appliedOnce = true;
      if (typeof renderHerbs === "function") {
        try { renderHerbs(); } catch (e) {}
      }
    }
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbStudiedSortDebug = {
    active: active, compare: compare, inject: inject,
    label: label, studiedOrder: studiedOrder
  };
})();

/* ---------- Books: recent searches (z236) ----------
   Research: Kindle search keeps recent searches one tap away with a
   Clear History control (Kindle Paperwhite guide, searched this
   run). Gurukul's Aushadhi search already remembers recent lookups
   (z91), but the Books shelf forgot every grantha search. This
   guarded module mirrors that calm pattern: only searches that
   actually found a grantha are remembered, on this device only
   (dgBookSearchHistV1, max 6), shown as quiet chips under the
   Books search box; tap to search again, Clear removes them.
   No book text, sort, filter or saved reading data is touched. */
(function () {
  "use strict";
  if (window.__dgBookSearchHist) return;
  window.__dgBookSearchHist = true;
  var KEY = "dgBookSearchHistV1", MAX = 6, timer = null;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function A(en, h) { return hi() && h ? h : en; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;")
      .replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (x) {
        return typeof x === "string" && x;
      }) : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); }
    catch (e) {}
  }
  function styleOnce() {
    if (document.getElementById("dgBookSearchHistStyle")) return;
    var st = document.createElement("style");
    st.id = "dgBookSearchHistStyle";
    st.textContent =
      ".dgBookSearchHist{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 2px}" +
      ".dgBookSearchHist .lbl{font-size:.85rem;color:var(--muted,#666);font-weight:600}" +
      ".dgBookSearchChip{min-height:40px;padding:8px 14px;border-radius:999px;border:1px dashed #C5A15A;background:transparent;color:var(--ink,#222);font-weight:600;cursor:pointer}" +
      ".dgBookSearchChip:hover,.dgBookSearchChip:focus-visible{border-style:solid;outline:3px solid #c5a15a55;outline-offset:2px}" +
      ".dgBookSearchClear{background:none;border:none;color:var(--muted,#666);text-decoration:underline;cursor:pointer;min-height:40px}";
    document.head.appendChild(st);
  }
  function render() {
    var q = document.getElementById("bookSearch");
    if (!q) return;
    var old = document.getElementById("dgBookSearchHist");
    var items = load().filter(function (s) {
      return s.toLowerCase() !== q.value.trim().toLowerCase();
    });
    if (!items.length) { if (old) old.remove(); return; }
    styleOnce();
    var box = old || document.createElement("div");
    box.id = "dgBookSearchHist"; box.className = "dgBookSearchHist";
    box.setAttribute("aria-label",
      A("Recent book searches", "हाल की ग्रन्थ खोजें"));
    box.innerHTML = '<span class="lbl">' +
      esc(A("Recent searches:", "हाल की खोजें:")) + "</span>" +
      items.map(function (s) {
        return '<button type="button" class="dgBookSearchChip" data-q="' +
          esc(s) + '" aria-label="' +
          esc(A("Search again: ", "फिर खोजें: ") + s) + '">' +
          esc(s) + "</button>";
      }).join("") +
      '<button type="button" class="dgBookSearchClear">' +
      esc(A("Clear", "हटाएँ")) + "</button>";
    box.querySelectorAll(".dgBookSearchChip").forEach(function (b) {
      b.addEventListener("click", function () {
        run(b.getAttribute("data-q"));
      });
    });
    box.querySelector(".dgBookSearchClear").addEventListener("click",
      function () { save([]); render(); });
    if (!old) {
      var wrap = q.closest(".tools") || q.parentNode;
      wrap.parentNode.insertBefore(box, wrap.nextSibling);
    }
  }
  function foundSomething() {
    var empty = document.getElementById("shelfEmpty");
    var shelf = document.getElementById("shelf");
    if (empty && empty.style.display !== "none" &&
        empty.textContent.trim()) return false;
    return !!(shelf && shelf.children.length);
  }
  function run(term) {
    var q = document.getElementById("bookSearch");
    if (!q || !term) return;
    q.value = term;
    q.dispatchEvent(new Event("input", { bubbles: true }));
    if (typeof renderBooks === "function") renderBooks();
    record(term);
    render();
  }
  function record(term) {
    term = String(term || "").trim();
    if (term.length < 2) return;
    var list = load().filter(function (s) {
      return s.toLowerCase() !== term.toLowerCase();
    });
    list.unshift(term); save(list);
  }
  function maybeRecord() {
    var q = document.getElementById("bookSearch");
    if (!q) return;
    var term = q.value.trim();
    if (term.length >= 2 && foundSomething()) { record(term); render(); }
  }
  function wire() {
    var q = document.getElementById("bookSearch");
    if (!q || q.dataset.dgBookSearchHist) return !!q;
    q.dataset.dgBookSearchHist = "1";
    q.addEventListener("input", function () {
      render();
      clearTimeout(timer); timer = setTimeout(maybeRecord, 1200);
    });
    q.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        clearTimeout(timer); setTimeout(maybeRecord, 60);
      }
    });
    render();
    return true;
  }
  var tries = 0;
  var iv = setInterval(function () {
    if (wire() || ++tries > 40) clearInterval(iv);
  }, 500);
  setInterval(render, 3000);
  window.dgBookSearchHistDebug = {
    load: load, record: record, run: run, render: render,
    foundSomething: foundSomething,
    clear: function () { save([]); render(); }
  };
})();

/* ---------- Aushadhi: Recently viewed first sort (z237) ----------
   Research: Google Play Books sorts a library by Recent beside
   Title and Author, so what was opened last is found first
   (Google Play Help, searched this run). Gurukul already
   remembers recently viewed aushadhi on this device
   (dgHerbRecentV1, most recently opened first, shown as chips),
   but the shelf itself could not follow that order. This adds
   one quiet "Recently viewed first" option after Studied first
   in the existing Sort select: recently viewed aushadhi first,
   most recently opened first (the history's own order), then
   the rest of the shelf in entry-name order. It wraps
   herbSorted(), so search, filters, Show-more and Previous/Next
   follow; choice remembered via existing dgHerbSortV1, Clear
   filters keeps it like every sort, no counts. It only reads
   the existing history list — no entry text, caution, safety
   note or saved data touched; no dosage, preparation or
   treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbRecentSort) return;
  window.__dgHerbRecentSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "recent-first"; }
    catch (e) { return false; }
  }
  function label() { return hi() ? "हाल में देखी पहले" : "Recently viewed first"; }
  function recentOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgHerbRecentV1") || "[]");
      if (Array.isArray(d)) d.forEach(function (name, i) {
        if (typeof name === "string" && name && !(name in out))
          out[name] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || recentOrder();
    var na = String((a.h && a.h.n) || ""), nb = String((b.h && b.h.n) || "");
    var ia = (na in order) ? order[na] : -1;
    var ib = (nb in order) ? order[nb] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return na.localeCompare(nb, "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgRecentSort) {
    var _herbSortedRecent = herbSorted;
    herbSorted = function () {
      var list = _herbSortedRecent.apply(this, arguments);
      if (!active()) return list;
      var order = recentOrder();
      return list.slice().sort(function (a, b) {
        return compare(a, b, order);
      });
    };
    herbSorted.__dgRecentSort = true;
  }
  var appliedOnce = false;
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="recent-first"]');
    var near = sel.querySelector('option[value="studied-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "recent-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "recent-first")
      sel.value = "recent-first";
    /* A remembered choice must order the shelf on arrival too,
       not only after the reader touches the select. */
    if (active() && !appliedOnce &&
        document.querySelector("#herbGrid .herbCard")) {
      appliedOnce = true;
      if (typeof renderHerbs === "function") {
        try { renderHerbs(); } catch (e) {}
      }
    }
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbRecentSortDebug = {
    active: active, compare: compare, inject: inject,
    label: label, recentOrder: recentOrder
  };
})();

/* ---------- Books: Recently read first sort (z239) ----------
   Research: Google Play Books sorts a library by Recent beside
   Title and Author, so what was opened last is found first
   (Google Play Help, searched this run). Gurukul already
   remembers recently read granthas on-device (dgReadingV1,
   most recently opened last in its order list, shown in
   Continue Reading), and Aushadhi gained this shelf order in
   z237, but the Books shelf itself could not follow it. This
   adds one quiet "Recently read first" option after Saved
   verses first in the existing Books Sort select: recently
   read granthas first, most recently opened first, then the
   rest of the shelf in its existing order. It only reorders
   rendered cards, reads the existing on-device history,
   writes nothing new (the sort choice uses the existing
   dgBookSortV1), and shows no counts. Default shelf order
   is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookRecentSort) return;
  window.__dgBookRecentSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "हाल में पढ़े पहले" : "Recently read first";
  }
  function recentOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgReadingV1") || "null");
      if (d && Array.isArray(d.order))
        d.order.slice().reverse().forEach(function (id, i) {
          if (typeof id === "string" && id && !(id in out))
            out[id] = i;
        });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || recentOrder();
    var ia = (a in order) ? order[a] : -1;
    var ib = (b in order) ? order[b] : -1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    if (ia >= 0) return -1;
    if (ib >= 0) return 1;
    return 0;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "recently-read-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="recently-read-first"]');
    var near = sel.querySelector('option[value="saved-verses-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "recently-read-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "recently-read-first")
      sel.value = "recently-read-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var order = recentOrder();
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "", order);
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "recently-read-first" &&
        typeof bookSort !== "undefined")
      bookSort = "recently-read-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgRecentSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgRecentSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookRecentSortDebug = {
    recentOrder: recentOrder, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: rasa (taste) filter (z240) ----------
   Research: classical Dravyaguna understands a dravya first by
   its rasa — the six tastes (shad-rasa: Madhura, Amla, Lavana,
   Katu, Tikta, Kashaya) described in Charaka Samhita
   Sutrasthana 26 and the other Brihat Trayi texts (searched
   this run). Gurukul entries already store rasa and the shelf
   could be filtered by guna, virya and vipaka, but not by
   rasa, so the first classical quality had no study grouping.
   This guarded module adds one quiet "Rasa" select beside the
   other filters: All entries (unchanged default) or one of
   the six rasas. An entry whose stored rasa names several
   tastes appears under each of them — matched ONLY from the
   stored field, word by word, exactly as written. Session-
   only; Clear filters and empty-state Clear all reset it; no
   counts shown; no entry text, warning badge or saved data
   touched; educational only, no dosage, preparation or
   treatment advice. */
(function () {
  "use strict";
  if (window.__dgHerbRasa) return;
  window.__dgHerbRasa = true;
  var state = { mode: "all" };
  var RASAS = ["Madhura", "Amla", "Lavana", "Katu", "Tikta", "Kashaya"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function rasasOf(h) {
    return String((h && h.rasa) || "").split(/[^A-Za-z]+/)
      .filter(function (w) { return RASAS.indexOf(w) !== -1; });
  }
  function match(h, key) {
    var k = key || state.mode;
    if (k === "all") return true;
    return rasasOf(h).indexOf(k) !== -1;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgRasa) {
    var _herbSortedRasa = herbSorted;
    herbSorted = function () {
      var list = _herbSortedRasa.apply(this, arguments);
      if (state.mode === "all") return list;
      return list.filter(function (x) { return match(x.h); });
    };
    herbSorted.__dgRasa = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbRasaNote");
    if (state.mode === "all") {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbRasaNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries by rasa — the taste the classical texts " +
        "describe first among a dravya's qualities. An entry " +
        "with several rasas appears under each of them. This " +
        "is a study grouping only, not a guide to use: " +
        "educational only, not medical advice — read every " +
        "entry's own caution and never self-medicate.",
      "रस के अनुसार प्रविष्टियाँ दिख रही हैं — वह स्वाद जिसे " +
        "शास्त्र द्रव्य के गुणों में सबसे पहले बताते हैं। कई रस " +
        "वाली प्रविष्टि उन सभी में दिखती है। यह केवल " +
        "अध्ययन-समूह है, प्रयोग का मार्गदर्शन नहीं: केवल " +
        "शैक्षणिक, चिकित्सा सलाह नहीं — हर प्रविष्टि की अपनी " +
        "चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function reset() {
    state.mode = "all";
    var sel = document.getElementById("dgHerbRasaSel");
    if (sel) sel.value = "all";
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var langMark = hi() ? "hi" : "en";
    var existing = document.getElementById("dgHerbRasaWrap");
    if (existing && existing.getAttribute("data-lang") === langMark) {
      paintNote();
      return;
    }
    var wrap = document.createElement("label");
    wrap.id = "dgHerbRasaWrap";
    wrap.setAttribute("data-lang", langMark);
    var span = document.createElement("span");
    span.textContent = L("Rasa", "रस");
    var sel = document.createElement("select");
    sel.className = "herbSelect";
    sel.id = "dgHerbRasaSel";
    sel.setAttribute("aria-label", L(
      "Show all aushadhis, or only one rasa (taste)",
      "सभी औषधियाँ दिखाएँ, या केवल एक रस (स्वाद) वाली"));
    [["all", L("All entries", "सभी प्रविष्टियाँ")],
     ["Madhura", L("Madhura (sweet)", "मधुर (मीठा)")],
     ["Amla", L("Amla (sour)", "अम्ल (खट्टा)")],
     ["Lavana", L("Lavana (salty)", "लवण (नमकीन)")],
     ["Katu", L("Katu (pungent)", "कटु (तीखा)")],
     ["Tikta", L("Tikta (bitter)", "तिक्त (कड़वा)")],
     ["Kashaya", L("Kashaya (astringent)", "कषाय (कसैला)")]
    ].forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0];
      opt.textContent = o[1];
      sel.appendChild(opt);
    });
    sel.value = state.mode;
    sel.addEventListener("change", function () {
      state.mode = sel.value;
      if (typeof herbLimit !== "undefined") herbLimit = 24;
      if (typeof renderHerbs === "function") renderHerbs();
      paintNote();
    });
    wrap.appendChild(span);
    wrap.appendChild(sel);
    if (existing) existing.parentNode.replaceChild(wrap, existing);
    else {
      var anchor = document.getElementById("dgHerbViryaWrap") ||
        document.getElementById("dgHerbNoteWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(wrap, anchor.nextSibling);
      else tools.appendChild(wrap);
    }
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgRasaBound) {
      clear.dataset.dgRasaBound = "1";
      clear.addEventListener("click", function () {
        if (state.mode === "all") return;
        reset();
        if (typeof herbLimit !== "undefined") herbLimit = 24;
        if (typeof renderHerbs === "function") renderHerbs();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgRasa) {
    var _clearAllRasa = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllRasa.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgRasa = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbRasaDebug = {
    state: function () { return { mode: state.mode }; },
    match: match, rasasOf: rasasOf, inject: inject, reset: reset
  };
})();

/* ---------- Books: random grantha, discovery within the shelf (z242) ----------
   Research: Goodreads' random/sort-random route and Wikipedia's
   Random article show the same pattern — one tap meets a book
   you would never have searched for, ending endless shelf
   scrolling (searched this run). Gurukul Aushadhi already has
   this serendipity; Books had search, filters and many sorts
   but no way to simply be given a grantha. This guarded module
   adds one quiet "Random grantha" pill in the Books tools. It
   picks only from the cards currently on the shelf, so active
   search/filters steer the surprise; with none it draws from
   the whole shelf. It never repeats the grantha just opened
   when the shelf holds more than one, and disables itself on
   an empty shelf. Opening goes through the existing openBook,
   so reading, progress and download behave exactly as usual.
   No book text or saved data is touched; no counts shown. */
(function () {
  "use strict";
  if (window.__dgBookRandom) return;
  window.__dgBookRandom = true;
  var lastPick = null;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function pool() {
    var shelf = document.getElementById("shelf");
    if (!shelf) return [];
    var ids = [];
    shelf.querySelectorAll('button[onclick^="openBookDownload("]')
      .forEach(function (btn) {
        var m = /openBookDownload\('([^']+)'\)/
          .exec(btn.getAttribute("onclick") || "");
        if (m && ids.indexOf(m[1]) === -1) ids.push(m[1]);
      });
    return ids;
  }
  function pick() {
    var ids = pool();
    if (!ids.length || typeof openBook !== "function") return null;
    var choices = ids.filter(function (id) { return id !== lastPick; });
    if (!choices.length) choices = ids;
    var id = choices[Math.floor(Math.random() * choices.length)];
    lastPick = id;
    openBook(id);
    return id;
  }
  function label() { return hi() ? "कोई भी ग्रन्थ" : "Random grantha"; }
  function aria() {
    return hi()
      ? "वर्तमान सूची से कोई भी एक ग्रन्थ खोलें"
      : "Open a random grantha from the current list";
  }
  function inject() {
    var search = document.getElementById("bookSearch");
    if (!search || !search.parentNode) return;
    var btn = document.getElementById("dgBookRandom");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgBookRandom";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", pick);
      var sortWrap = document.querySelector(".dg2SortWrap");
      if (sortWrap && sortWrap.parentNode === search.parentNode &&
          sortWrap.nextSibling)
        search.parentNode.insertBefore(btn, sortWrap.nextSibling);
      else search.parentNode.appendChild(btn);
    }
    if (btn.textContent !== label()) btn.textContent = label();
    if (btn.getAttribute("aria-label") !== aria())
      btn.setAttribute("aria-label", aria());
    btn.title = hi()
      ? "चुने हुए फ़िल्टर के भीतर से कोई भी ग्रन्थ"
      : "A surprise grantha, within your current filters";
    var empty = pool().length === 0;
    if (btn.disabled !== empty) btn.disabled = empty;
    btn.style.opacity = empty ? "0.45" : "";
    btn.style.cursor = empty ? "default" : "pointer";
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgBookRandomDebug = {
    pick: pick, pool: pool, inject: inject,
    lastPick: function () { return lastPick; }
  };
})();

/* ---------- Aushadhi: Tridosha (all three doshas) study grouping (z243) ----------
   Research: classical Dravyaguna singles out dravyas described
   as tridosha-hara / tridosha-shamaka — traditionally said to
   pacify Vata, Pitta and Kapha together, where most entries
   address only one or two doshas (searched this run). Gurukul
   entries already store the dosha code and the shelf could be
   filtered by one dosha at a time, but the all-three grouping
   itself could not be studied as a set. This guarded module
   adds one quiet "Tridosha" toggle pill beside the filters:
   on, only entries whose stored code names all three doshas
   remain; off, the shelf is unchanged. Matched ONLY from the
   stored field, exactly as written. Session-only; Clear
   filters and empty-state Clear all reset it; no counts
   shown; no entry text, warning badge or saved data touched;
   educational only, no dosage, preparation or treatment
   advice, and no promise that any entry suits any person. */
(function () {
  "use strict";
  if (window.__dgHerbTridosha) return;
  window.__dgHerbTridosha = true;
  var state = { on: false };
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function isTridosha(h) {
    var d = String((h && h.dosha) || "");
    return d.indexOf("V") !== -1 && d.indexOf("P") !== -1 &&
      d.indexOf("K") !== -1;
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgTridosha) {
    var _herbSortedTri = herbSorted;
    herbSorted = function () {
      var list = _herbSortedTri.apply(this, arguments);
      if (!state.on) return list;
      return list.filter(function (x) { return isTridosha(x.h); });
    };
    herbSorted.__dgTridosha = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbTridoshaNote");
    if (!state.on) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbTridoshaNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing tridosha entries — those the classical tradition " +
        "describes as pacifying Vata, Pitta and Kapha together. " +
        "This is a study grouping only, not a guide to use and " +
        "no promise that any entry suits any person: educational " +
        "only, not medical advice — read every entry's own " +
        "caution and never self-medicate.",
      "त्रिदोष प्रविष्टियाँ दिख रही हैं — जिन्हें शास्त्रीय परंपरा " +
        "वात, पित्त और कफ तीनों को शांत करने वाली बताती है। यह " +
        "केवल अध्ययन-समूह है, प्रयोग का मार्गदर्शन नहीं और किसी " +
        "के लिए उपयुक्त होने का वादा नहीं: केवल शैक्षणिक, " +
        "चिकित्सा सलाह नहीं — हर प्रविष्टि की अपनी चेतावनी पढ़ें " +
        "और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function paintBtn() {
    var btn = document.getElementById("dgHerbTridoshaBtn");
    if (!btn) return;
    var label = L("Tridosha (all three)", "त्रिदोष (तीनों)");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-pressed", state.on ? "true" : "false");
    btn.setAttribute("aria-label", L(
      "Show only entries traditionally described as pacifying " +
        "all three doshas — Vata, Pitta and Kapha",
      "केवल वे प्रविष्टियाँ दिखाएँ जिन्हें परंपरा वात, पित्त और " +
        "कफ तीनों को शांत करने वाली बताती है"));
    btn.style.background = state.on ? "#173D2C" : "transparent";
    btn.style.color = state.on ? "#F5EEDC" : "var(--ink,#222)";
  }
  function refresh() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintBtn();
    paintNote();
  }
  function reset() {
    state.on = false;
    paintBtn();
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var btn = document.getElementById("dgHerbTridoshaBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbTridoshaBtn";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        state.on = !state.on;
        refresh();
      });
      var anchor = document.getElementById("dgHerbRasaWrap") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(btn, anchor.nextSibling);
      else tools.appendChild(btn);
    }
    paintBtn();
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgTridoshaBound) {
      clear.dataset.dgTridoshaBound = "1";
      clear.addEventListener("click", function () {
        if (!state.on) return;
        reset();
        refresh();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgTridosha) {
    var _clearAllTri = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllTri.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgTridosha = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbTridoshaDebug = {
    state: function () { return { on: state.on }; },
    isTridosha: isTridosha, inject: inject, reset: reset
  };
})();

/* ---------- Books: Favourites first sort (z245) ----------
   Research: Google Play Books custom shelves let a reader keep
   an "All-time favorites" shelf always at hand, and Kindle
   Collections likewise keep favourite titles from being buried
   in the full library (searched this run). Gurukul already
   remembers heart favourites on-device (favBooks) and can
   narrow to favourites only, but the full shelf itself could
   not bring them to the front while keeping every grantha in
   view. This adds one quiet "Favourites first" option after
   Recently read first in the existing Books Sort select:
   favourited granthas first, then the rest of the shelf in
   its existing order. It only reorders rendered cards, reads
   the existing on-device favourites, writes nothing new (the
   sort choice uses the existing dgBookSortV1), and shows no
   counts. Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookFavSort) return;
  window.__dgBookFavSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "पसंदीदा पहले" : "Favourites first";
  }
  function isFav(id) {
    return !!(id && typeof favBooks !== "undefined" &&
      favBooks && favBooks[id]);
  }
  function compare(a, b) {
    var fa = isFav(a), fb = isFav(b);
    if (fa && !fb) return -1;
    if (!fa && fb) return 1;
    return 0;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "favourites-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="favourites-first"]');
    var near = sel.querySelector('option[value="recently-read-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "favourites-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "favourites-first")
      sel.value = "favourites-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "favourites-first" &&
        typeof bookSort !== "undefined")
      bookSort = "favourites-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgFavSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgFavSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookFavSortDebug = {
    isFav: isFav, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Brihat Trayi study grouping (z246) ----------
   Research: the Brihat Trayi — Charaka Samhita, Sushruta
   Samhita and Vagbhata's Ashtanga Hridaya — are the three
   foundational classical texts of Ayurveda (searched this
   run). Gurukul entries store their classical references and
   the shelf can filter by one shastra at a time, but entries
   named in all three great texts could not be studied as a
   set. This guarded module adds one quiet "Brihat Trayi"
   toggle pill beside the filters: on, only entries whose
   stored references name all three texts remain; off, the
   shelf is unchanged. Matched ONLY from the stored refs,
   exactly as written. Session-only; Clear filters and
   empty-state Clear all reset it; no counts shown; no entry
   text, warning badge or saved data touched; educational
   only, no dosage, preparation or treatment advice, and
   being named in the classics is no promise of suitability. */
(function () {
  "use strict";
  if (window.__dgHerbTrayi) return;
  window.__dgHerbTrayi = true;
  var state = { on: false };
  var TEXTS = ["Charaka Samhita", "Sushruta Samhita",
    "Ashtanga Hridaya"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function isTrayi(h) {
    var refs = (h && h.refs) || [];
    if (!Array.isArray(refs)) return false;
    return TEXTS.every(function (t) { return refs.indexOf(t) !== -1; });
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgTrayi) {
    var _herbSortedTrayi = herbSorted;
    herbSorted = function () {
      var list = _herbSortedTrayi.apply(this, arguments);
      if (!state.on) return list;
      return list.filter(function (x) { return isTrayi(x.h); });
    };
    herbSorted.__dgTrayi = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbTrayiNote");
    if (!state.on) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbTrayiNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing Brihat Trayi entries — those whose stored " +
        "references name all three great classical texts: " +
        "Charaka Samhita, Sushruta Samhita and Ashtanga " +
        "Hridaya. This is a study grouping only; being named " +
        "in the classics is no promise that any entry suits " +
        "any person: educational only, not medical advice — " +
        "read every entry's own caution and never self-medicate.",
      "बृहत् त्रयी प्रविष्टियाँ दिख रही हैं — जिनके संग्रहीत " +
        "संदर्भ तीनों महान शास्त्रीय ग्रंथों का नाम देते हैं: " +
        "चरक संहिता, सुश्रुत संहिता और अष्टांग हृदय। यह केवल " +
        "अध्ययन-समूह है; शास्त्रों में नाम होना किसी के लिए " +
        "उपयुक्त होने का वादा नहीं: केवल शैक्षणिक, चिकित्सा " +
        "सलाह नहीं — हर प्रविष्टि की अपनी चेतावनी पढ़ें और " +
        "स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function paintBtn() {
    var btn = document.getElementById("dgHerbTrayiBtn");
    if (!btn) return;
    var label = L("Brihat Trayi", "बृहत् त्रयी");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-pressed", state.on ? "true" : "false");
    btn.setAttribute("aria-label", L(
      "Show only entries whose references name all three " +
        "Brihat Trayi texts — Charaka Samhita, Sushruta " +
        "Samhita and Ashtanga Hridaya",
      "केवल वे प्रविष्टियाँ दिखाएँ जिनके संदर्भ बृहत् त्रयी के " +
        "तीनों ग्रंथों का नाम देते हैं — चरक संहिता, सुश्रुत " +
        "संहिता और अष्टांग हृदय"));
    btn.style.background = state.on ? "#173D2C" : "transparent";
    btn.style.color = state.on ? "#F5EEDC" : "var(--ink,#222)";
  }
  function refresh() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintBtn();
    paintNote();
  }
  function reset() {
    state.on = false;
    paintBtn();
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var btn = document.getElementById("dgHerbTrayiBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbTrayiBtn";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        state.on = !state.on;
        refresh();
      });
      var anchor = document.getElementById("dgHerbTridoshaBtn") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(btn, anchor.nextSibling);
      else tools.appendChild(btn);
    }
    paintBtn();
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgTrayiBound) {
      clear.dataset.dgTrayiBound = "1";
      clear.addEventListener("click", function () {
        if (!state.on) return;
        reset();
        refresh();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgTrayi) {
    var _clearAllTrayi = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllTrayi.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgTrayi = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbTrayiDebug = {
    state: function () { return { on: state.on }; },
    isTrayi: isTrayi, inject: inject, reset: reset
  };
})();

/* ---------- Books: Offline first sort (z248) ----------
   Research: Kindle's Library has a Downloaded view so books
   already on the device are one tap away before a journey or
   where there is no network, and Google Play Books likewise
   marks downloaded titles (searched this run). Gurukul already
   remembers downloaded granthas on-device (dgAppStateV1
   downloads, with an Offline badge on the card), but the full
   shelf could not bring them to the front while keeping every
   grantha in view. This adds one quiet "Offline first"
   option after Favourites first in the existing Books Sort
   select: downloaded granthas first, then the rest of the
   shelf in its existing order. It only reorders rendered
   cards, reads the existing on-device downloads record,
   writes nothing new (the sort choice uses the existing
   dgBookSortV1), and shows no counts. Default shelf order
   is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookOfflineSort) return;
  window.__dgBookOfflineSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "ऑफ़लाइन पहले" : "Offline first";
  }
  function downloads() {
    try {
      var s = JSON.parse(localStorage.getItem("dgAppStateV1") || "null");
      return (s && s.downloads) || {};
    } catch (e) { return {}; }
  }
  function isOffline(id) {
    return !!(id && downloads()[id]);
  }
  function compare(a, b) {
    var fa = isOffline(a), fb = isOffline(b);
    if (fa && !fb) return -1;
    if (!fa && fb) return 1;
    return 0;
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "offline-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="offline-first"]');
    var near = sel.querySelector('option[value="favourites-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "offline-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "offline-first")
      sel.value = "offline-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "offline-first" &&
        typeof bookSort !== "undefined")
      bookSort = "offline-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgOfflineSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgOfflineSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookOfflineSortDebug = {
    isOffline: isOffline, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: In both Nighantus study grouping (z249) ----------
   Research: a nighantu is the classical Ayurvedic lexicon of
   medicinal substances — compendia of synonyms, properties and
   actions, central to Dravyaguna study; the Dhanvantari and
   Bhavaprakasha Nighantus are its best-known examples (searched
   this run). Gurukul entries store their classical references
   and the Shastra filter shelves by one source at a time, but
   entries named in BOTH lexicons could not be studied as one
   set. This guarded module adds one quiet "In both Nighantus"
   toggle pill beside the filters: on, only entries whose
   stored references name both the Bhavaprakasha Nighantu and
   the Dhanvantari Nighantu remain; off, the shelf is unchanged.
   Matched ONLY from the stored refs, exactly as written.
   Session-only; Clear filters and empty-state Clear all reset
   it; no counts shown; no entry text, warning badge or saved
   data touched; educational only, no dosage, preparation or
   treatment advice, and being named in a lexicon is no promise
   of suitability. */
(function () {
  "use strict";
  if (window.__dgHerbNighantu) return;
  window.__dgHerbNighantu = true;
  var state = { on: false };
  var TEXTS = ["Bhavaprakasha Nighantu", "Dhanvantari Nighantu"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function isNighantu(h) {
    var refs = (h && h.refs) || [];
    if (!Array.isArray(refs)) return false;
    return TEXTS.every(function (t) { return refs.indexOf(t) !== -1; });
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgNighantu) {
    var _herbSortedNighantu = herbSorted;
    herbSorted = function () {
      var list = _herbSortedNighantu.apply(this, arguments);
      if (!state.on) return list;
      return list.filter(function (x) { return isNighantu(x.h); });
    };
    herbSorted.__dgNighantu = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbNighantuNote");
    if (!state.on) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbNighantuNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing entries named in both classical lexicons of " +
        "medicinal substances — the Bhavaprakasha Nighantu " +
        "and the Dhanvantari Nighantu. This is a study " +
        "grouping only; " +
        "being named in a lexicon is no promise that any entry " +
        "suits any person: educational only, not medical " +
        "advice — read every entry's own caution and never " +
        "self-medicate.",
      "दोनों शास्त्रीय कोशों में नामित प्रविष्टियाँ दिख रही " +
        "हैं — भावप्रकाश निघण्टु और धन्वन्तरि निघण्टु। यह केवल " +
        "अध्ययन-समूह है; कोश में नाम होना किसी के लिए उपयुक्त " +
        "होने का वादा नहीं: केवल शैक्षणिक, चिकित्सा सलाह " +
        "नहीं — हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं " +
        "औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function paintBtn() {
    var btn = document.getElementById("dgHerbNighantuBtn");
    if (!btn) return;
    var label = L("In both Nighantus", "दोनों निघण्टुओं में");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-pressed", state.on ? "true" : "false");
    btn.setAttribute("aria-label", L(
      "Show only entries whose references name both the " +
        "Bhavaprakasha Nighantu and the Dhanvantari Nighantu",
      "केवल वे प्रविष्टियाँ दिखाएँ जिनके संदर्भ भावप्रकाश " +
        "निघण्टु और धन्वन्तरि निघण्टु दोनों का नाम देते हैं"));
    btn.style.background = state.on ? "#173D2C" : "transparent";
    btn.style.color = state.on ? "#F5EEDC" : "var(--ink,#222)";
  }
  function refresh() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintBtn();
    paintNote();
  }
  function reset() {
    state.on = false;
    paintBtn();
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var btn = document.getElementById("dgHerbNighantuBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbNighantuBtn";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        state.on = !state.on;
        refresh();
      });
      var anchor = document.getElementById("dgHerbTrayiBtn") ||
        document.getElementById("dgHerbTridoshaBtn") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(btn, anchor.nextSibling);
      else tools.appendChild(btn);
    }
    paintBtn();
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgNighantuBound) {
      clear.dataset.dgNighantuBound = "1";
      clear.addEventListener("click", function () {
        if (!state.on) return;
        reset();
        refresh();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgNighantu) {
    var _clearAllNighantu = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllNighantu.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgNighantu = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbNighantuDebug = {
    state: function () { return { on: state.on }; },
    isNighantu: isNighantu, inject: inject, reset: reset
  };
})();

/* ---------- Books: Not started first sort (z251) ----------
   Research: Kindle's Library filter offers Read / Unread so
   books not yet begun are easy to find when choosing what to
   read next (searched this run). Gurukul's reading-state
   filter can hide everything else, but the full shelf could
   not bring never-opened granthas to the front while keeping
   every grantha in view. This adds one quiet "Not started
   first" option after Offline first in the existing Books
   Sort select: granthas with no read pages first, then those
   in progress, then finished; within each group the existing
   shelf order is kept. It only reorders rendered cards, reads
   existing on-device progress, writes nothing new (the sort
   choice uses the existing dgBookSortV1), and shows no
   counts. Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookNotStartedSort) return;
  window.__dgBookNotStartedSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "शुरू न किए पहले" : "Not started first";
  }
  function progressOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function" ||
          typeof readPages === "undefined") return 0;
      var b = null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) { b = BOOKS[i]; break; }
      if (!b) return 0;
      var n = bookChapters(b).length;
      if (!n) return 0;
      var read = Object.keys(readPages[id] || {}).length;
      return Math.min(1, read / n);
    } catch (e) { return 0; }
  }
  function tier(p) { return p <= 0 ? 0 : (p < 1 ? 1 : 2); }
  function compare(a, b) {
    return tier(progressOf(a)) - tier(progressOf(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "not-started-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="not-started-first"]');
    var near = sel.querySelector('option[value="offline-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "not-started-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "not-started-first")
      sel.value = "not-started-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "not-started-first" &&
        typeof bookSort !== "undefined")
      bookSort = "not-started-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgNotStartedSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgNotStartedSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookNotStartedSortDebug = {
    progressOf: progressOf, tier: tier, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Not yet studied first sort (z252) ----------
   Research: learning apps treat never-studied material as its
   own state — Anki separates "New" cards (never studied
   before) from learning and review cards, so a session can
   begin with what is still unseen (Anki manual, searched this
   run). Gurukul's calm equivalent has no score, streak or
   timer: a reader can already mark an aushadhi as studied on
   this device (dgHerbStudiedV1) and narrow the shelf to not
   yet studied only, but the full shelf could not bring the
   still-unstudied entries to the front while keeping every
   entry in view. This adds one quiet "Not yet studied first"
   option after Recently viewed first in the existing Sort
   select: entries not marked studied come first in entry-name
   order, then studied entries in the studied list's own order
   (most recently marked first) for revision. It wraps
   herbSorted(), so search, filters, Show-more and
   Previous/Next follow; choice remembered via existing
   dgHerbSortV1, Clear filters keeps it like every sort, no
   counts. It only reads the existing studied list — no entry
   text, caution, safety note or saved data touched; no
   dosage, preparation or treatment advice added. */
(function () {
  "use strict";
  if (window.__dgHerbNotStudiedSort) return;
  window.__dgHerbNotStudiedSort = true;
  var KEY = "dgHerbSortV1";
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function active() {
    try { return localStorage.getItem(KEY) === "not-studied-first"; }
    catch (e) { return false; }
  }
  function label() {
    return hi() ? "अभी अध्ययन नहीं किया पहले" : "Not yet studied first";
  }
  function studiedOrder() {
    var out = {};
    try {
      var d = JSON.parse(localStorage.getItem("dgHerbStudiedV1") || "[]");
      if (Array.isArray(d)) d.forEach(function (name, i) {
        if (typeof name === "string" && name && !(name in out))
          out[name] = i;
      });
    } catch (e) {}
    return out;
  }
  function compare(a, b, order) {
    order = order || studiedOrder();
    var na = String((a.h && a.h.n) || ""), nb = String((b.h && b.h.n) || "");
    var ia = (na in order) ? order[na] : -1;
    var ib = (nb in order) ? order[nb] : -1;
    if (ia < 0 && ib >= 0) return -1;
    if (ia >= 0 && ib < 0) return 1;
    if (ia >= 0 && ib >= 0) return ia - ib;
    return na.localeCompare(nb, "en");
  }
  if (typeof herbSorted === "function" && !herbSorted.__dgNotStudiedSort) {
    var _herbSortedNotStudied = herbSorted;
    herbSorted = function () {
      var list = _herbSortedNotStudied.apply(this, arguments);
      if (!active()) return list;
      var order = studiedOrder();
      return list.slice().sort(function (a, b) {
        return compare(a, b, order);
      });
    };
    herbSorted.__dgNotStudiedSort = true;
  }
  var appliedOnce = false;
  function inject() {
    var sel = document.getElementById("dgHerbSort");
    if (!sel) return;
    var opt = sel.querySelector('option[value="not-studied-first"]');
    var near = sel.querySelector('option[value="recent-first"]') ||
      sel.querySelector('option[value="studied-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "not-studied-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "not-studied-first")
      sel.value = "not-studied-first";
    /* A remembered choice must order the shelf on arrival too,
       not only after the reader touches the select. */
    if (active() && !appliedOnce &&
        document.querySelector("#herbGrid .herbCard")) {
      appliedOnce = true;
      if (typeof renderHerbs === "function") {
        try { renderHerbs(); } catch (e) {}
      }
    }
  }
  setInterval(function () { try { inject(); } catch (e) {} }, 800);
  setTimeout(function () { try { inject(); } catch (e) {} }, 500);
  window.dgHerbNotStudiedSortDebug = {
    active: active, compare: compare, inject: inject,
    label: label, studiedOrder: studiedOrder
  };
})();

/* ---------- Books: In progress first sort (z254) ----------
   Research: Kindle separates books already read from those
   still in progress or not yet started, so a reader can find
   what they are midway through (Amazon help, searched this
   run). Gurukul could bring not-started (z251) or finished
   (z227) granthas first, but not the ones actually being
   read. This adds one quiet "In progress first" option after
   Not started first in the existing Books Sort select:
   granthas partly read first, then not started, then
   finished; within each group the existing shelf order is
   kept. It only reorders rendered cards, reads existing
   on-device progress, writes nothing new (the sort choice
   uses the existing dgBookSortV1), and shows no counts.
   Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookInProgressSort) return;
  window.__dgBookInProgressSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "पढ़ रहे ग्रन्थ पहले" : "In progress first";
  }
  function progressOf(id) {
    try {
      if (typeof BOOKS === "undefined" ||
          typeof bookChapters !== "function" ||
          typeof readPages === "undefined") return 0;
      var b = null;
      for (var i = 0; i < BOOKS.length; i++)
        if (BOOKS[i].id === id) { b = BOOKS[i]; break; }
      if (!b) return 0;
      var n = bookChapters(b).length;
      if (!n) return 0;
      var read = Object.keys(readPages[id] || {}).length;
      return Math.min(1, read / n);
    } catch (e) { return 0; }
  }
  function tier(p) { return (p > 0 && p < 1) ? 0 : (p <= 0 ? 1 : 2); }
  function compare(a, b) {
    return tier(progressOf(a)) - tier(progressOf(b));
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "in-progress-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="in-progress-first"]');
    var near = sel.querySelector('option[value="not-started-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "in-progress-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "in-progress-first")
      sel.value = "in-progress-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "in-progress-first" &&
        typeof bookSort !== "undefined")
      bookSort = "in-progress-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgInProgressSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgInProgressSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookInProgressSortDebug = {
    progressOf: progressOf, tier: tier, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Triphala study grouping (z255) ----------
   Research: Triphala, literally "three fruits", is the classical
   grouping of Haritaki, Bibhitaki and Amalaki, described in the
   Charaka Samhita and Ashtanga Hridayam and studied together as
   one set (searched this run). Gurukul holds all three entries,
   but a student could not bring just this classical trio
   together to compare their rasa, guna, virya and vipaka side
   by side. This guarded module adds one quiet "Triphala"
   toggle pill beside the filters: on, only the three named
   entries remain, in the classical naming order Haritaki,
   Bibhitaki, Amalaki; off, the shelf is unchanged. Matched
   ONLY by the stored entry name, exactly as written.
   Session-only; Clear filters and empty-state Clear all reset
   it; no counts shown; no entry text, warning badge or saved
   data touched; educational only, no dosage, preparation or
   treatment advice, and being one of the three fruits is no
   promise of suitability. */
(function () {
  "use strict";
  if (window.__dgHerbTriphala) return;
  window.__dgHerbTriphala = true;
  var state = { on: false };
  var NAMES = ["Haritaki", "Bibhitaki", "Amalaki"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function rank(h) {
    if (!h || typeof h.n !== "string") return -1;
    return NAMES.indexOf(h.n);
  }
  function isTriphala(h) { return rank(h) !== -1; }
  if (typeof herbSorted === "function" && !herbSorted.__dgTriphala) {
    var _herbSortedTriphala = herbSorted;
    herbSorted = function () {
      var list = _herbSortedTriphala.apply(this, arguments);
      if (!state.on) return list;
      return list.filter(function (x) { return isTriphala(x.h); })
        .sort(function (a, b) { return rank(a.h) - rank(b.h); });
    };
    herbSorted.__dgTriphala = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbTriphalaNote");
    if (!state.on) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbTriphalaNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing the three fruits of Triphala — Haritaki, " +
        "Bibhitaki and Amalaki — studied together as one " +
        "classical set. This is a study grouping only; " +
        "being one of the three fruits is no promise that " +
        "any entry suits any person: educational only, not " +
        "medical advice — read every entry's own caution and " +
        "never self-medicate.",
      "त्रिफला के तीन फल दिख रहे हैं — हरीतकी, बिभीतकी और " +
        "आमलकी — एक शास्त्रीय समूह के रूप में साथ अध्ययन के " +
        "लिए। यह केवल अध्ययन-समूह है; तीन फलों में से एक " +
        "होना किसी के लिए उपयुक्त होने का वादा नहीं: केवल " +
        "शैक्षणिक, चिकित्सा सलाह नहीं — हर प्रविष्टि की " +
        "अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function paintBtn() {
    var btn = document.getElementById("dgHerbTriphalaBtn");
    if (!btn) return;
    var label = L("Triphala", "त्रिफला");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-pressed", state.on ? "true" : "false");
    btn.setAttribute("aria-label", L(
      "Show only Haritaki, Bibhitaki and Amalaki, the three " +
        "fruits of Triphala",
      "केवल हरीतकी, बिभीतकी और आमलकी दिखाएँ, त्रिफला के " +
        "तीन फल"));
    btn.style.background = state.on ? "#173D2C" : "transparent";
    btn.style.color = state.on ? "#F5EEDC" : "var(--ink,#222)";
  }
  function refresh() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintBtn();
    paintNote();
  }
  function reset() {
    state.on = false;
    paintBtn();
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var btn = document.getElementById("dgHerbTriphalaBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbTriphalaBtn";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        state.on = !state.on;
        refresh();
      });
      var anchor = document.getElementById("dgHerbNighantuBtn") ||
        document.getElementById("dgHerbTrayiBtn") ||
        document.getElementById("dgHerbTridoshaBtn") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(btn, anchor.nextSibling);
      else tools.appendChild(btn);
    }
    paintBtn();
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgTriphalaBound) {
      clear.dataset.dgTriphalaBound = "1";
      clear.addEventListener("click", function () {
        if (!state.on) return;
        reset();
        refresh();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgTriphala) {
    var _clearAllTriphala = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllTriphala.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgTriphala = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbTriphalaDebug = {
    state: function () { return { on: state.on }; },
    isTriphala: isTriphala, rank: rank, inject: inject, reset: reset
  };
})();

/* ---------- Books: Most pages read first sort (z257) ----------
   Research: Kindle's Library sort (Recent, Title, Author)
   surfaces what a reader actually spends time with, and its
   covers show how far each book has been read (searched this
   run). Gurukul could bring recently read (z239), nearly
   finished (z173) or in-progress (z254) granthas first, but
   not the granthas a reader has read the most pages of —
   the ones they return to again and again. This adds one
   quiet "Most pages read first" option after In progress
   first in the existing Books Sort select: granthas ordered
   by pages read on this device, most first, existing shelf
   order kept on ties. It only reorders rendered cards,
   reads existing on-device progress, writes nothing new
   (the sort choice uses the existing dgBookSortV1), and
   shows no counts. Default shelf order is unchanged. */
(function () {
  "use strict";
  if (window.__dgBookMostReadSort) return;
  window.__dgBookMostReadSort = true;
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function label() {
    return hi() ? "सबसे अधिक पढ़े पृष्ठ पहले" : "Most pages read first";
  }
  function pagesRead(id) {
    try {
      if (!id || typeof readPages === "undefined") return 0;
      return Object.keys(readPages[id] || {}).length;
    } catch (e) { return 0; }
  }
  function compare(a, b) {
    return pagesRead(b) - pagesRead(a);
  }
  function cardId(card) {
    var dl = card.querySelector('button[onclick^="openBookDownload("]');
    if (!dl) return null;
    var m = /openBookDownload\('([^']+)'\)/
      .exec(dl.getAttribute("onclick") || "");
    return m ? m[1] : null;
  }
  function active() {
    return typeof bookSort !== "undefined" &&
      bookSort === "most-pages-read-first";
  }
  function injectOption() {
    var sel = document.getElementById("bookSort");
    if (!sel) return false;
    var opt = sel.querySelector('option[value="most-pages-read-first"]');
    var near = sel.querySelector('option[value="in-progress-first"]');
    if (!opt) {
      opt = document.createElement("option");
      opt.value = "most-pages-read-first";
      if (near && near.nextSibling)
        sel.insertBefore(opt, near.nextSibling);
      else sel.appendChild(opt);
    } else if (near && opt.previousSibling !== near) {
      sel.insertBefore(opt, near.nextSibling);
    }
    if (opt.textContent !== label()) opt.textContent = label();
    if (active() && sel.value !== "most-pages-read-first")
      sel.value = "most-pages-read-first";
    return true;
  }
  function apply() {
    injectOption();
    if (!active()) return 0;
    var shelf = document.getElementById("shelf");
    if (!shelf) return 0;
    var moved = 0;
    var groups = shelf.querySelectorAll(":scope > .shelf");
    if (groups.length > 1 && typeof renderBooks === "function" &&
        !apply.__rerendering) {
      apply.__rerendering = true;
      try { renderBooks(); } catch (e) {}
      apply.__rerendering = false;
      groups = shelf.querySelectorAll(":scope > .shelf");
    }
    var hosts = groups.length ? groups : [shelf];
    hosts.forEach(function (group) {
      var cards = Array.prototype.slice.call(
        group.querySelectorAll(":scope > .dg2Card"));
      if (cards.length < 2) return;
      var sorted = cards.slice().sort(function (x, y) {
        return compare(cardId(x) || "", cardId(y) || "");
      });
      var same = cards.every(function (c, i) { return c === sorted[i]; });
      if (same) return;
      sorted.forEach(function (c) { group.appendChild(c); moved++; });
    });
    return moved;
  }
  try {
    if (localStorage.getItem("dgBookSortV1") === "most-pages-read-first" &&
        typeof bookSort !== "undefined")
      bookSort = "most-pages-read-first";
  } catch (e) {}
  if (typeof renderBooks === "function" &&
      !renderBooks.__dgMostReadSort) {
    var _renderBooks = renderBooks;
    renderBooks = function () {
      var r = _renderBooks.apply(this, arguments);
      try { apply(); } catch (e) {}
      return r;
    };
    renderBooks.__dgMostReadSort = true;
  }
  setInterval(function () { try { apply(); } catch (e) {} }, 800);
  setTimeout(function () { try { apply(); } catch (e) {} }, 500);
  window.dgBookMostReadSortDebug = {
    pagesRead: pagesRead, compare: compare,
    apply: apply, injectOption: injectOption, active: active
  };
})();

/* ---------- Aushadhi: Trikatu study grouping (z258) ----------
   Research: Trikatu, literally "three pungents", is the
   classical grouping of Shunthi (dried ginger), Maricha and
   Pippali, recognised in the Sushruta Samhita's Mishraka Gana
   and studied together as one set (searched this run).
   Gurukul holds all three entries, but a student could not
   bring just this classical trio together to compare their
   rasa, guna, virya and vipaka side by side. This guarded
   module adds one quiet "Trikatu" toggle pill beside the
   filters: on, only the three named entries remain, in the
   classical naming order Shunthi, Maricha, Pippali; off, the
   shelf is unchanged. Matched ONLY by the stored entry name,
   exactly as written ("Shunthi / Ardraka" is the stored
   ginger entry). Session-only; Clear filters and empty-state
   Clear all reset it; no counts shown; no entry text,
   warning badge or saved data touched; educational only, no
   dosage, preparation or treatment advice, and being one of
   the three pungents is no promise of suitability. */
(function () {
  "use strict";
  if (window.__dgHerbTrikatu) return;
  window.__dgHerbTrikatu = true;
  var state = { on: false };
  var NAMES = ["Shunthi / Ardraka", "Maricha", "Pippali"];
  function hi() { return (typeof lang !== "undefined" && lang === "hi"); }
  function L(en, h) { return hi() ? h : en; }
  function rank(h) {
    if (!h || typeof h.n !== "string") return -1;
    return NAMES.indexOf(h.n);
  }
  function isTrikatu(h) { return rank(h) !== -1; }
  if (typeof herbSorted === "function" && !herbSorted.__dgTrikatu) {
    var _herbSortedTrikatu = herbSorted;
    herbSorted = function () {
      var list = _herbSortedTrikatu.apply(this, arguments);
      if (!state.on) return list;
      return list.filter(function (x) { return isTrikatu(x.h); })
        .sort(function (a, b) { return rank(a.h) - rank(b.h); });
    };
    herbSorted.__dgTrikatu = true;
  }
  function paintNote() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || !tools.parentNode) return;
    var note = document.getElementById("dgHerbTrikatuNote");
    if (!state.on) {
      if (note) note.remove();
      return;
    }
    if (!note) {
      note = document.createElement("p");
      note.id = "dgHerbTrikatuNote";
      note.className = "note";
      note.setAttribute("role", "note");
      tools.parentNode.insertBefore(note, tools.nextSibling);
    }
    var text = L(
      "Showing the three pungents of Trikatu — Shunthi " +
        "(dried ginger), Maricha and Pippali — studied " +
        "together as one classical set. This is a study " +
        "grouping only; being one of the three pungents is " +
        "no promise that any entry suits any person: " +
        "educational only, not medical advice — read every " +
        "entry's own caution and never self-medicate.",
      "त्रिकटु के तीन कटु द्रव्य दिख रहे हैं — शुण्ठी (सूखी " +
        "अदरक), मरिच और पिप्पली — एक शास्त्रीय समूह के रूप " +
        "में साथ अध्ययन के लिए। यह केवल अध्ययन-समूह है; तीन " +
        "कटु द्रव्यों में से एक होना किसी के लिए उपयुक्त होने " +
        "का वादा नहीं: केवल शैक्षणिक, चिकित्सा सलाह नहीं — " +
        "हर प्रविष्टि की अपनी चेतावनी पढ़ें और स्वयं औषधि न लें।");
    if (note.textContent !== text) note.textContent = text;
  }
  function paintBtn() {
    var btn = document.getElementById("dgHerbTrikatuBtn");
    if (!btn) return;
    var label = L("Trikatu", "त्रिकटु");
    if (btn.textContent !== label) btn.textContent = label;
    btn.setAttribute("aria-pressed", state.on ? "true" : "false");
    btn.setAttribute("aria-label", L(
      "Show only Shunthi, Maricha and Pippali, the three " +
        "pungents of Trikatu",
      "केवल शुण्ठी, मरिच और पिप्पली दिखाएँ, त्रिकटु के " +
        "तीन कटु द्रव्य"));
    btn.style.background = state.on ? "#173D2C" : "transparent";
    btn.style.color = state.on ? "#F5EEDC" : "var(--ink,#222)";
  }
  function refresh() {
    if (typeof herbLimit !== "undefined") herbLimit = 24;
    if (typeof renderHerbs === "function") renderHerbs();
    paintBtn();
    paintNote();
  }
  function reset() {
    state.on = false;
    paintBtn();
    paintNote();
  }
  function inject() {
    var tools = document.querySelector("#ayurveda .herbTools");
    if (!tools || typeof HERBS === "undefined") return;
    var btn = document.getElementById("dgHerbTrikatuBtn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "dgHerbTrikatuBtn";
      btn.style.cssText =
        "min-height:44px;padding:8px 16px;border-radius:999px;" +
        "border:1px solid #C5A15A;background:transparent;" +
        "color:var(--ink,#222);font-weight:700;cursor:pointer";
      btn.addEventListener("click", function () {
        state.on = !state.on;
        refresh();
      });
      var anchor = document.getElementById("dgHerbTriphalaBtn") ||
        document.getElementById("dgHerbNighantuBtn") ||
        document.getElementById("dgHerbTrayiBtn") ||
        document.getElementById("dgHerbTridoshaBtn") ||
        document.getElementById("herbClear");
      if (anchor && anchor.parentNode === tools && anchor.nextSibling)
        tools.insertBefore(btn, anchor.nextSibling);
      else tools.appendChild(btn);
    }
    paintBtn();
    var clear = document.getElementById("herbClear");
    if (clear && !clear.dataset.dgTrikatuBound) {
      clear.dataset.dgTrikatuBound = "1";
      clear.addEventListener("click", function () {
        if (!state.on) return;
        reset();
        refresh();
      });
    }
    paintNote();
  }
  if (typeof window.dgHerbClearAll === "function" &&
      !window.dgHerbClearAll.__dgTrikatu) {
    var _clearAllTrikatu = window.dgHerbClearAll;
    window.dgHerbClearAll = function () {
      reset();
      return _clearAllTrikatu.apply(this, arguments);
    };
    window.dgHerbClearAll.__dgTrikatu = true;
  }
  setInterval(inject, 800);
  setTimeout(inject, 500);
  window.dgHerbTrikatuDebug = {
    state: function () { return { on: state.on }; },
    isTrikatu: isTrikatu, rank: rank, inject: inject, reset: reset
  };
})();
