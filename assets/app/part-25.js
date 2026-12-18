/* The Divine Gurukul — app code part 79.
   App-feel + voice + books polish, layered as wrappers/observers so the
   proven engines underneath (zero-air-gap narration in part 76, book
   download in part 06, app home in part 78) keep their exact behaviour:
   - lecture voice: device voices warmed up early so the first Play is
     instant; lock-screen / notification controls (Media Session) and a
     screen wake-lock while a lecture plays, so listening in the app
     feels like a real audio app. Pitch is never touched here.
   - books: downloaded books carry an "Offline" badge on their card and
     appear in a "Your library" row on the app home; swipe left/right
     turns the page in the reader; small toast confirmations for
     bookmark / download actions.
   - app: gentle haptic tap on the tab bar, swipe-down closes the More
     sheet, theme colour follows light/dark.
   Everything is guarded: on a browser without these APIs the page simply
   behaves as before. */

(function () {
  "use strict";

  function curLang() { return (typeof lang !== "undefined" && lang) || "en"; }
  function A(en, hi) { return curLang() === "hi" && hi ? hi : en; }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  /* ---------- toast (quiet confirmation, app + website) ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!msg) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "dgToast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }
  window.dgToast = toast;

  /* ---------- voice warm-up: voices ready before the first Play ---------- */
  if (window.speechSynthesis) {
    try { speechSynthesis.getVoices(); } catch (e) {}
    var warm = function () {
      try { speechSynthesis.getVoices(); } catch (e) {}
    };
    if (speechSynthesis.addEventListener) {
      speechSynthesis.addEventListener("voiceschanged", warm);
    }
    /* Some phones only unlock speech after a user gesture; a silent
       resume on first touch makes the first lecture start at once. */
    document.addEventListener("pointerdown", function once() {
      document.removeEventListener("pointerdown", once);
      try {
        if (!speechSynthesis.speaking && !speechSynthesis.pending) {
          speechSynthesis.resume();
        }
        speechSynthesis.getVoices();
      } catch (e) {}
    }, { passive: true });
  }

  /* ---------- lecture: Media Session + wake lock while playing ---------- */
  var wakeLock = null, wakeWanted = false;
  function requestWake() {
    if (!("wakeLock" in navigator) || wakeLock) return;
    navigator.wakeLock.request("screen").then(function (lock) {
      wakeLock = lock;
      lock.addEventListener("release", function () { wakeLock = null; });
      if (!wakeWanted) releaseWake();
    }).catch(function () {});
  }
  function releaseWake() {
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && wakeWanted) requestWake();
  });

  function lectureTitle() {
    if (typeof LECTURES === "undefined" || typeof lecVid === "undefined") return "";
    var l = LECTURES.filter(function (x) { return x.id === lecVid.id; })[0];
    if (!l) return "";
    return (typeof L === "function") ? L(l.title) : ((l.title && l.title.en) || "");
  }
  var lastPlaying = null, lastLecId = null;
  function syncLectureChrome() {
    if (typeof lecVid === "undefined") return;
    var playing = !!lecVid.playing;
    wakeWanted = playing;
    if (playing) requestWake(); else releaseWake();
    if (!("mediaSession" in navigator)) return;
    if (lecVid.id && (lecVid.id !== lastLecId || playing !== lastPlaying)) {
      lastLecId = lecVid.id; lastPlaying = playing;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: lectureTitle() || "The Divine Gurukul",
          artist: "The Divine Gurukul",
          album: A("Lectures", "व्याख्यान"),
          artwork: [
            { src: "assets/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "assets/pwa/icon-512.png", sizes: "512x512", type: "image/png" }
          ]
        });
        navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      } catch (e) {}
    }
    /* Position state gives the lock screen / notification a real
       scrubber with elapsed time (podcast-app pattern). Values are
       clamped: setPositionState throws if position passes duration
       or the rate is zero. */
    if (lecVid.id && lecVid.total > 0 &&
        typeof navigator.mediaSession.setPositionState === "function") {
      try {
        navigator.mediaSession.setPositionState({
          duration: lecVid.total,
          playbackRate: lecVid.speed || 1,
          position: Math.min(Math.max(lecVid.t || 0, 0), lecVid.total)
        });
      } catch (e) {}
    }
  }
  function seekLectureTo(sec) {
    if (typeof lecVidSeek !== "function" ||
        typeof lecVid === "undefined" || !lecVid.total) return;
    var target = Math.min(Math.max(sec || 0, 0), lecVid.total);
    lecVidSeek(target / lecVid.total * 1000);
  }
  if ("mediaSession" in navigator) {
    var act = function (name, fn) {
      try { navigator.mediaSession.setActionHandler(name, fn); } catch (e) {}
    };
    act("play", function () {
      if (typeof lecVid !== "undefined" && !lecVid.playing &&
          typeof lecVidPlayPause === "function") lecVidPlayPause();
    });
    act("pause", function () {
      if (typeof lecVid !== "undefined" && lecVid.playing &&
          typeof lecVidPlayPause === "function") lecVidPlayPause();
    });
    act("previoustrack", function () {
      if (typeof lecVidSeek === "function" && typeof lecVid !== "undefined" && lecVid.total) {
        lecVidSeek(Math.max(0, (lecVid.t - 10) / lecVid.total * 1000));
      }
    });
    act("nexttrack", function () {
      if (typeof lecVidSeek === "function" && typeof lecVid !== "undefined" && lecVid.total) {
        lecVidSeek(Math.min(1000, (lecVid.t + 10) / lecVid.total * 1000));
      }
    });
    /* Headset / lock-screen seek: the system sends its own offset
       (usually 10s); seekto carries the scrubber's absolute time.
       Without these handlers the buttons are simply not offered. */
    act("seekbackward", function (details) {
      if (typeof lecVid !== "undefined") {
        seekLectureTo((lecVid.t || 0) - ((details && details.seekOffset) || 10));
      }
    });
    act("seekforward", function (details) {
      if (typeof lecVid !== "undefined") {
        seekLectureTo((lecVid.t || 0) + ((details && details.seekOffset) || 10));
      }
    });
    act("seekto", function (details) {
      if (details && typeof details.seekTime === "number") {
        seekLectureTo(details.seekTime);
      }
    });
    act("stop", function () {
      if (typeof lecVid !== "undefined" && lecVid.playing &&
          typeof lecVidPlayPause === "function") lecVidPlayPause();
    });
  }
  setInterval(syncLectureChrome, 1000);

  /* ---------- books: offline badge on downloaded cards ---------- */
  function downloadedIds() {
    try {
      var s = JSON.parse(localStorage.getItem("dgAppStateV1") || "null");
      return (s && s.downloads) || {};
    } catch (e) { return {}; }
  }
  var badgeBusy = false;
  function markDownloadedCards() {
    if (badgeBusy) return;
    var shelf = document.getElementById("shelf");
    if (!shelf) return;
    var dl = downloadedIds();
    if (!Object.keys(dl).length) return;
    badgeBusy = true;
    shelf.querySelectorAll(".dg2Card").forEach(function (card) {
      var btn = card.querySelector("[onclick*='openBookDownload']");
      if (!btn) return;
      var m = /openBookDownload\('([^']+)'\)/.exec(btn.getAttribute("onclick") || "");
      if (!m || !dl[m[1]]) return;
      if (card.querySelector(".dgOfflineCard")) return;
      var meta = card.querySelector(".bookMeta");
      if (!meta) return;
      var badge = document.createElement("span");
      badge.className = "dgOfflineCard";
      badge.textContent = "✓ " + A("Offline", "ऑफ़लाइन");
      meta.appendChild(document.createElement("br"));
      meta.appendChild(badge);
    });
    badgeBusy = false;
  }
  var shelfEl = document.getElementById("shelf");
  if (shelfEl && window.MutationObserver) {
    var shelfTimer = null;
    new MutationObserver(function () {
      clearTimeout(shelfTimer);
      shelfTimer = setTimeout(markDownloadedCards, 120);
    }).observe(shelfEl, { childList: true });
  }
  setTimeout(markDownloadedCards, 800);

  /* ---------- books: swipe to turn the page in the reader ---------- */
  var readerEl = document.getElementById("bookReader");
  if (readerEl) {
    var tx = 0, ty = 0, tracking = false;
    readerEl.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tx = e.touches[0].clientX; ty = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    readerEl.addEventListener("touchend", function (e) {
      if (!tracking || !readerEl.classList.contains("open")) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - tx, dy = t.clientY - ty;
      if (Math.abs(dx) < 72 || Math.abs(dy) > 56) return;
      if (window.getSelection && String(window.getSelection())) return;
      var target = e.target;
      if (target && target.closest &&
          target.closest("button,a,input,select,textarea,.tocWrap,.readTools")) return;
      if (typeof curBook === "undefined" || !curBook ||
          typeof goPage !== "function" || typeof curPage === "undefined") return;
      var total = 0;
      try { total = bookChapters(curBook).length; } catch (err) {}
      if (dx < 0 && curPage < total - 1) goPage(curPage + 1);       /* swipe left: next */
      else if (dx > 0 && curPage > -1) goPage(curPage - 1);          /* swipe right: back */
    }, { passive: true });
  }

  /* ---------- confirmations for bookmark / download ---------- */
  if (typeof toggleFavBook === "function") {
    var _toggleFav = toggleFavBook;
    window.toggleFavBook = function (id) {
      var out = _toggleFav.apply(this, arguments);
      var saved = (typeof favBooks !== "undefined" && favBooks[id]);
      toast(saved
        ? A("Bookmarked — find it on the app home.", "बुकमार्क हो गया — ऐप होम पर मिलेगा।")
        : A("Bookmark removed.", "बुकमार्क हट गया।"));
      return out;
    };
  }
  if (typeof startBookDownload === "function") {
    var _startDl = startBookDownload;
    window.startBookDownload = function () {
      var out = _startDl.apply(this, arguments);
      toast(A("Preparing your book… it will also stay readable offline in the app.",
              "आपकी पुस्तक तैयार हो रही है… ऐप में ऑफ़लाइन भी पढ़ सकेंगे।"));
      setTimeout(markDownloadedCards, 4000);
      return out;
    };
  }

  /* ---------- app home: "Your library" row (downloaded books) ---------- */
  var libBusy = false;
  function renderLibraryRow() {
    if (libBusy || !window.dgAppMode) return;
    var home = document.getElementById("dgAppHome");
    if (!home || !home.querySelector(".dgAppHomeIn")) return;
    if (home.querySelector(".dgLibraryRow")) return;
    var dl = downloadedIds();
    var ids = Object.keys(dl).filter(function (id) {
      return typeof BOOKS !== "undefined" &&
        BOOKS.some(function (b) { return b.id === id; });
    });
    if (!ids.length) return;
    libBusy = true;
    var wrap = document.createElement("div");
    wrap.className = "dgExplore dgLibraryRow";
    wrap.innerHTML = "<h2>" + escA(A("Your library — offline", "आपका पुस्तकालय — ऑफ़लाइन")) + "</h2>"
      + '<div class="dgBookmarks">'
      + ids.map(function (id) {
          var b = BOOKS.filter(function (x) { return x.id === id; })[0];
          var title = (typeof L === "function") ? L(b.t) : ((b.t && b.t.en) || id);
          return '<button type="button" data-lib-book="' + escA(id) + '">'
            + escA(title) + "</button>";
        }).join("")
      + "</div>";
    var explore = home.querySelector(".dgExplore");
    if (explore) explore.parentNode.insertBefore(wrap, explore);
    else home.querySelector(".dgAppHomeIn").appendChild(wrap);
    wrap.querySelectorAll("[data-lib-book]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof openBook === "function") openBook(btn.getAttribute("data-lib-book"));
      });
    });
    libBusy = false;
  }
  var appHomeEl = document.getElementById("dgAppHome");
  if (appHomeEl && window.MutationObserver) {
    var libTimer = null;
    new MutationObserver(function () {
      clearTimeout(libTimer);
      libTimer = setTimeout(renderLibraryRow, 150);
    }).observe(appHomeEl, { childList: true });
  }
  setTimeout(renderLibraryRow, 900);

  /* ---------- app chrome: haptics, sheet swipe-down, theme colour ---------- */
  document.querySelectorAll("#dgTabBar a, #dgTabBar button").forEach(function (el) {
    el.addEventListener("click", function () {
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
    });
  });
  var sheet = document.getElementById("dgMoreSheet");
  if (sheet) {
    var sy = 0, sheetTracking = false;
    sheet.addEventListener("touchstart", function (e) {
      var panel = sheet.querySelector(".dgMorePanel");
      sheetTracking = !!(panel && panel.scrollTop <= 0 && e.touches.length === 1);
      if (sheetTracking) sy = e.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener("touchend", function (e) {
      if (!sheetTracking) return;
      sheetTracking = false;
      if (e.changedTouches[0].clientY - sy > 84) {
        var btn = document.getElementById("dgMoreBtn");
        sheet.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
        try { history.back(); } catch (err) {}
      }
    }, { passive: true });
  }
  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    meta.setAttribute("content", dark ? "#0d2118" : "#173D2C");
  }
  syncThemeColor();
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", syncThemeColor);
  }
})();
