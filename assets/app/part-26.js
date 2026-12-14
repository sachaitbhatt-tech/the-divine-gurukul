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
