/* Idea 1 z165 (Sachait: "Chalo 1. Bhi kardo") — Roz ka Shlok share card.
   Card is drawn on canvas from today's verified Daily Wisdom (WISDOM data,
   same day-pick as part-32). Share via Web Share API (image file where the
   phone allows), WhatsApp text link, PNG download, copy-link fallback. */
(function () {
  "use strict";
  function hi() { return typeof lang !== "undefined" && lang === "hi"; }
  function t(en, h) { return hi() ? h : en; }
  var LINK = "https://thedivinegurukul.in/books/gita";

  function todayWisdom() {
    if (typeof WISDOM === "undefined" || !WISDOM.length) return null;
    var now = new Date();
    var day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
    return WISDOM[day % WISDOM.length];
  }
  function shareText(w) {
    return "🙏 " + t("Today's shloka", "आज का श्लोक") + "\n" + w.shloka + "\n"
      + w.hi + "\n" + w.en + "\n— The Divine Gurukul\n" + LINK;
  }

  /* ---- canvas card 1080x1350 (WhatsApp Status / feed friendly) ---- */
  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = "";
    words.forEach(function (word) {
      var test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = word; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawCard(canvas, w) {
    var W = 1080, H = 1350;
    canvas.width = W; canvas.height = H;
    var x = canvas.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1d4a35"); g.addColorStop(0.55, "#173D2C"); g.addColorStop(1, "#0f2a1e");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    /* soft dawn glow */
    var rg = x.createRadialGradient(W / 2, 300, 60, W / 2, 300, 640);
    rg.addColorStop(0, "rgba(232,164,65,0.34)"); rg.addColorStop(1, "rgba(232,164,65,0)");
    x.fillStyle = rg; x.fillRect(0, 0, W, H);
    /* gold double border */
    x.strokeStyle = "#C5A15A"; x.lineWidth = 5; x.strokeRect(42, 42, W - 84, H - 84);
    x.lineWidth = 1.6; x.strokeRect(64, 64, W - 128, H - 128);
    x.textAlign = "center"; x.textBaseline = "middle";
    var serif = "Georgia,'Noto Serif Devanagari','Tiro Devanagari Sanskrit',serif";
    /* Om */
    x.fillStyle = "#E8C987"; x.font = "92px " + serif;
    x.fillText("ॐ", W / 2, 178);
    /* kicker + date */
    x.fillStyle = "#E8A441"; x.font = "600 34px " + serif;
    x.fillText(t("A A J   K A   S H L O K A", "आ ज   क ा   श ् ल ो क"), W / 2, 268);
    var dateStr = new Date().toLocaleDateString(hi() ? "hi-IN" : "en-IN",
      { day: "numeric", month: "long", year: "numeric" });
    x.fillStyle = "rgba(247,242,231,0.75)"; x.font = "30px " + serif;
    x.fillText(dateStr, W / 2, 316);
    /* content block, measured then centred between kicker and footer */
    var blocks = [];
    function block(text, font, color, lh, maxW, gapAfter) {
      x.font = font;
      blocks.push({ lines: wrap(x, text, maxW), font: font, color: color, lh: lh, gap: gapAfter || 0 });
    }
    block(w.shloka, "600 62px " + serif, "#F7F2E7", 90, W - 230, 26);
    blocks.push({ divider: true, lh: 46, gap: 30 });
    block(w.hi, "44px " + serif, "#F2E7CF", 62, W - 240, 20);
    block(w.en, "italic 40px " + serif, "rgba(247,242,231,0.88)", 56, W - 260, 26);
    if (w.gita) block("भगवद्गीता · " + w.gita, "36px " + serif, "#E8C987", 52, W - 240, 0);
    var total = blocks.reduce(function (a, b) {
      return a + (b.divider ? b.lh : b.lines.length * b.lh) + b.gap;
    }, 0);
    var y = 372 + Math.max(0, (1120 - 372 - total) / 2);
    blocks.forEach(function (b) {
      if (b.divider) {
        var dy = y + 16;
        x.strokeStyle = "#C5A15A"; x.lineWidth = 2;
        x.beginPath(); x.moveTo(W / 2 - 210, dy); x.lineTo(W / 2 - 42, dy);
        x.moveTo(W / 2 + 42, dy); x.lineTo(W / 2 + 210, dy); x.stroke();
        x.fillStyle = "#E8A441";
        x.beginPath(); x.ellipse(W / 2, dy - 4, 11, 19, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = "#C5A15A";
        x.beginPath(); x.ellipse(W / 2, dy + 20, 34, 10, 0, 0, Math.PI); x.fill();
        y += b.lh + b.gap; return;
      }
      x.font = b.font; x.fillStyle = b.color;
      b.lines.forEach(function (ln) { x.fillText(ln, W / 2, y + b.lh / 2); y += b.lh; });
      y += b.gap;
    });
    /* footer */
    x.fillStyle = "#C5A15A"; x.font = "600 40px " + serif;
    x.fillText("The Divine Gurukul", W / 2, H - 168);
    x.fillStyle = "rgba(247,242,231,0.8)"; x.font = "32px " + serif;
    x.fillText("thedivinegurukul.in/books/gita", W / 2, H - 116);
    return canvas;
  }

  function cardBlob(cb) {
    var w = todayWisdom(); if (!w) return cb(null);
    var c = drawCard(document.createElement("canvas"), w);
    if (c.toBlob) c.toBlob(cb, "image/png");
    else cb(null);
  }

  /* ---- modal ---- */
  var modal = null;
  function openModal() {
    var w = todayWisdom(); if (!w) return;
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.className = "dgShareWrap"; modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", t("Share today's shloka card", "आज का श्लोक कार्ड साझा करें"));
    modal.innerHTML =
      '<div class="dgShareBox">'
      + '<button type="button" class="dgShareClose" aria-label="' + t("Close", "बंद करें") + '">×</button>'
      + "<h3>" + t("Today's shloka card", "आज का श्लोक कार्ड") + "</h3>"
      + '<canvas class="dgShareCanvas" width="1080" height="1350"></canvas>'
      + '<div class="dgShareBtns">'
      + '<button type="button" class="dgBigBtn" id="dgShareNow">'
      + t("Share card", "कार्ड साझा करें") + "</button>"
      + '<a class="dgBigBtn dgShareWa" target="_blank" rel="noopener" href="https://wa.me/?text='
      + encodeURIComponent(shareText(w)) + '">WhatsApp</a>'
      + '<button type="button" class="dgBigBtn ghost" id="dgShareDl">'
      + t("Download image", "छवि डाउनलोड करें") + "</button>"
      + '<button type="button" class="dgBigBtn ghost" id="dgShareCopy">'
      + t("Copy link", "लिंक कॉपी करें") + "</button>"
      + "</div>"
      + '<p class="dgShareNote" id="dgShareMsg" role="status">'
      + t("Tip: download the image to post it as your WhatsApp Status.",
          "सुझाव: WhatsApp Status पर लगाने के लिए छवि डाउनलोड करें।") + "</p>"
      + "</div>";
    document.body.appendChild(modal);
    drawCard(modal.querySelector(".dgShareCanvas"), w);
    var msg = modal.querySelector("#dgShareMsg");
    function say(s) { msg.textContent = s; }
    function close() { modal.remove(); modal = null; }
    modal.querySelector(".dgShareClose").addEventListener("click", close);
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape" && modal) { close(); document.removeEventListener("keydown", esc); }
    });

    modal.querySelector("#dgShareNow").addEventListener("click", function () {
      cardBlob(function (blob) {
        var file = blob && typeof File !== "undefined"
          ? new File([blob], "divine-gurukul-shloka.png", { type: "image/png" }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: shareText(w),
            title: t("Today's shloka", "आज का श्लोक") })
            .catch(function () { /* user cancelled */ });
        } else if (navigator.share) {
          navigator.share({ title: t("Today's shloka", "आज का श्लोक"),
            text: shareText(w), url: LINK }).catch(function () {});
        } else {
          copyText(shareText(w), say);
        }
      });
    });
    modal.querySelector("#dgShareDl").addEventListener("click", function () {
      cardBlob(function (blob) {
        if (!blob) { say(t("Image could not be made on this device.", "इस डिवाइस पर छवि नहीं बन सकी।")); return; }
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "divine-gurukul-shloka.png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        say(t("Image downloaded — post it as your Status. 🙏",
              "छवि डाउनलोड हो गई — Status पर लगाएँ। 🙏"));
      });
    });
    modal.querySelector("#dgShareCopy").addEventListener("click", function () {
      copyText(LINK, say);
    });
  }
  function copyText(text, say) {
    function done() { say(t("Copied ✓ — paste it anywhere.", "कॉपी हो गया ✓ — कहीं भी चिपकाएँ।")); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(done, done);
    else {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); done();
    }
  }

  /* ---- entry points: Today panel button + Roz ka Abhyas card ---- */
  function mount() {
    var tries = 0;
    (function attempt() {
      var btns = document.querySelector(".dgTodayBtns");
      var grid = document.querySelector("#dgBig .dgBigGrid");
      if (btns && !btns.querySelector(".dgShareOpen")) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "dgShareOpen";
        b.textContent = t("Share card · कार्ड साझा करें", "कार्ड साझा करें · Share card");
        b.addEventListener("click", openModal);
        btns.appendChild(b);
      }
      if (grid && !grid.querySelector("[data-share-card]")) {
        var c = document.createElement("button");
        c.type = "button"; c.className = "dgBigCard"; c.setAttribute("data-share-card", "1");
        c.innerHTML = '<span class="dgBigIco" aria-hidden="true">🪔</span><b>'
          + t("Roz ka Shlok Card", "रोज़ का श्लोक कार्ड") + "</b><span>"
          + t("Share on WhatsApp / Status", "WhatsApp / Status पर साझा करें") + "</span>";
        c.addEventListener("click", openModal);
        grid.insertBefore(c, grid.firstChild);
      }
      if ((!btns || !grid) && ++tries < 40) setTimeout(attempt, 400);
    })();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.dgShareCard = { open: openModal, draw: drawCard, today: todayWisdom };
})();
