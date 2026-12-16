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
    back.textContent = "⏪ 15s";
    back.setAttribute("aria-label", A("Back 15 seconds", "15 सेकंड पीछे"));
    back.addEventListener("click", function () { skipBy(-15); });
    var fwd = document.createElement("button");
    fwd.type = "button"; fwd.className = "tab dgSkipFwd";
    fwd.textContent = "30s ⏩";
    fwd.setAttribute("aria-label", A("Forward 30 seconds", "30 सेकंड आगे"));
    fwd.addEventListener("click", function () { skipBy(30); });
    if (play && play.parentNode === controls) {
      controls.insertBefore(back, play);
      if (play.nextSibling) controls.insertBefore(fwd, play.nextSibling);
      else controls.appendChild(fwd);
    } else {
      controls.appendChild(back); controls.appendChild(fwd);
    }
    var sleepWrap = document.createElement("span");
    sleepWrap.className = "dgSleepWrap";
    sleepWrap.setAttribute("role", "group");
    sleepWrap.setAttribute("aria-label", A("Sleep timer", "स्लीप टाइमर"));
    sleepWrap.innerHTML = '<span class="dgSleepLabel">🌙 '
      + escA(A("Sleep", "निद्रा")) + "</span>"
      + [15, 30, 60].map(function (m) {
          return '<button type="button" class="chip dgSleepBtn" data-sleep="' + m
            + '" aria-pressed="false">' + m + "m</button>";
        }).join("")
      + '<button type="button" class="chip dgSleepBtn" data-sleep="0" aria-pressed="false">'
      + escA(A("Off", "बंद")) + "</button>";
    controls.appendChild(sleepWrap);
    sleepWrap.querySelectorAll(".dgSleepBtn").forEach(function (b) {
      b.addEventListener("click", function () {
        setSleep(parseInt(b.getAttribute("data-sleep"), 10) || 0, b);
      });
    });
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
    }).observe(document.body, { childList: true, subtree: false });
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
     ["herbPart", A("part", "भाग")], ["herbVirya", "Virya"], ["herbRasa", "Rasa"]]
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
