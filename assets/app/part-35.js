/* Roz ka Shlok share card v2 z168 (Sachait: "Share card ko or achaa bnaye"
   + professional wording: "दैनिक ज्ञान · Daily Wisdom", no "Aaj ka shlok").
   Canvas 1080x1350, 3 styles: hara (Hara-Sunehra), subah (Sunrise),
   raat (Night). Verified Daily Wisdom data (WISDOM, same day-pick part-32).
   Share Web Share API / WhatsApp / PNG download / copy link. */
(function () {
  "use strict";
  function hi() { return typeof lang !== "undefined" && lang === "hi"; }
  function t(en, h) { return hi() ? h : en; }
  var LINK = "https://thedivinegurukul.in/books/gita";
  var STYLES = ["hara", "subah", "raat"];
  var style = "hara";
  try { var sv = localStorage.getItem("dgShareStyleV2"); if (STYLES.indexOf(sv) > -1) style = sv; } catch (e) {}


  /* Curated popular, well-known verified shlokas (share-card rotation).
     Arth in own words; source checked against standard editions. */
  var POPULAR = [
    { shloka: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।", source: "श्रीमद्भगवद्गीता · 2.47",
      hi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फल में कभी नहीं।",
      en: "Your right is to action alone, never to its fruits." },
    { shloka: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय।", source: "श्रीमद्भगवद्गीता · 2.48",
      hi: "हे धनञ्जय, आसक्ति छोड़कर समत्व में स्थित होकर कर्म करो।",
      en: "Established in equanimity, perform your actions, abandoning attachment." },
    { shloka: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।", source: "श्रीमद्भगवद्गीता · 4.7",
      hi: "हे भारत, जब-जब धर्म की हानि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ।",
      en: "Whenever dharma declines, O Bharata, I manifest Myself." },
    { shloka: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।", source: "श्रीमद्भगवद्गीता · 6.5",
      hi: "मनुष्य स्वयं अपना उद्धार करे, स्वयं को पतन की ओर न ले जाए।",
      en: "Let one raise oneself by oneself; let one not degrade oneself." },
    { shloka: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।", source: "श्रीमद्भगवद्गीता · 18.66",
      hi: "सब धर्मों को छोड़कर केवल मेरी शरण में आओ; मैं तुम्हें सब पापों से मुक्त करूँगा।",
      en: "Abandoning all dharmas, take refuge in Me alone; I shall free you from all sins." },
    { shloka: "न जायते म्रियते वा कदाचिन्।", source: "श्रीमद्भगवद्गीता · 2.20",
      hi: "आत्मा न कभी जन्म लेता है, न कभी मरता है।",
      en: "The Self is never born, nor does it ever die." },
    { shloka: "योगः कर्मसु कौशलम्।", source: "श्रीमद्भगवद्गीता · 2.50",
      hi: "कर्मों में कुशलता ही योग है।",
      en: "Yoga is excellence in action." },
    { shloka: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते।", source: "श्रीमद्भगवद्गीता · 4.38",
      hi: "इस संसार में ज्ञान के समान पवित्र करने वाला और कुछ नहीं है।",
      en: "There is nothing in this world as purifying as knowledge." },
    { shloka: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते।", source: "श्रीमद्भगवद्गीता · 9.22",
      hi: "जो भक्त अनन्य भाव से मेरा चिन्तन करते हुए मेरी उपासना करते हैं, उनका योग-क्षेम मैं स्वयं वहन करता हूँ।",
      en: "For those who worship Me with single-minded devotion, I personally carry what they need and preserve what they have." },
    { shloka: "ममैवांशो जीवलोके जीवभूतः सनातनः।", source: "श्रीमद्भगवद्गीता · 15.7",
      hi: "इस जीवलोक में जीव बना हुआ सनातन अंश मेरा ही अंश है।",
      en: "The eternal soul in this world of life is a part of Me." },
    { shloka: "सत्यमेव जयते नानृतम्।", source: "मुण्डक उपनिषद् · 3.1.6",
      hi: "सत्य की ही विजय होती है, असत्य की नहीं।",
      en: "Truth alone triumphs, not falsehood." },
    { shloka: "तमसो मा ज्योतिर्गमय।", source: "बृहदारण्यक उपनिषद् · 1.3.28",
      hi: "मुझे अन्धकार से प्रकाश की ओर ले चलो।",
      en: "Lead me from darkness to light." },
    { shloka: "असतो मा सद्गमय।", source: "बृहदारण्यक उपनिषद् · 1.3.28",
      hi: "मुझे असत् से सत् की ओर ले चलो।",
      en: "Lead me from the unreal to the Real." },
    { shloka: "अहं ब्रह्मास्मि।", source: "बृहदारण्यक उपनिषद् · 1.4.10",
      hi: "मैं ब्रह्म हूँ।",
      en: "I am Brahman." },
    { shloka: "तत्त्वमसि।", source: "छान्दोग्य उपनिषद् · 6.8.7",
      hi: "वह तुम ही हो।",
      en: "That thou art." },
    { shloka: "ईशावास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्।", source: "ईश उपनिषद् · 1",
      hi: "इस जगत में जो कुछ भी है, वह सब ईश्वर से व्याप्त है।",
      en: "All this, whatever moves in this world, is pervaded by the Lord." },
    { shloka: "उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत।", source: "कठ उपनिषद् · 1.3.14",
      hi: "उठो, जागो, और श्रेष्ठ जनों के पास जाकर ज्ञान प्राप्त करो।",
      en: "Arise, awake, and learn by approaching the wise." },
    { shloka: "मन एव मनुष्याणां कारणं बन्धमोक्षयोः।", source: "अमृतबिन्दु उपनिषद् · 2",
      hi: "मन ही मनुष्यों के बन्धन और मोक्ष का कारण है।",
      en: "The mind alone is the cause of bondage and liberation for human beings." }
  ];

  function todayWisdom() {
    var now = new Date();
    var day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
    return POPULAR[day % POPULAR.length];
  }
  function shareText(w) {
    return "🙏 दैनिक ज्ञान · Daily Wisdom\n" + w.shloka + "\n" + (w.source ? w.source + "\n" : "")
      + w.hi + "\n" + w.en + "\n— The Divine Gurukul\n" + LINK;
  }

  var PAL = {
    hara: { bg: ["#24573d", "#173D2C", "#0c2418"], glow: "rgba(232,164,65,.38)",
      ink: "#F7F2E7", soft: "#F2E7CF", faint: "rgba(247,242,231,.86)",
      gold: "#C5A15A", goldL: "#E8C987", accent: "#E8A441", hill: "rgba(8,30,20,.55)",
      hill2: "rgba(8,30,20,.35)", pill: "rgba(197,161,90,.16)" },
    subah: { bg: ["#fdf6e3", "#f7e8c3", "#eec98a"], glow: "rgba(232,140,40,.45)",
      ink: "#173D2C", soft: "#2c4a38", faint: "rgba(44,74,56,.9)",
      gold: "#a97f35", goldL: "#8a6524", accent: "#c96a12", hill: "rgba(23,61,44,.28)",
      hill2: "rgba(23,61,44,.16)", pill: "rgba(169,127,53,.14)" },
    raat: { bg: ["#16283f", "#0e1d2e", "#071220"], glow: "rgba(232,201,135,.30)",
      ink: "#F7F2E7", soft: "#EDE3CB", faint: "rgba(247,242,231,.85)",
      gold: "#C5A15A", goldL: "#E8C987", accent: "#E8A441", hill: "rgba(4,12,20,.6)",
      hill2: "rgba(4,12,20,.4)", pill: "rgba(197,161,90,.15)" }
  };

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
  function arch(x, cx, top, w, h, r) {
    x.beginPath();
    x.moveTo(cx - w / 2, top + h);
    x.lineTo(cx - w / 2, top + r);
    x.quadraticCurveTo(cx - w / 2, top, cx, top);
    x.quadraticCurveTo(cx + w / 2, top, cx + w / 2, top + r);
    x.lineTo(cx + w / 2, top + h);
    x.closePath();
  }
  function petal(x, cx, cy, len, wid, ang, color) {
    x.save(); x.translate(cx, cy); x.rotate(ang); x.fillStyle = color;
    x.beginPath(); x.moveTo(0, 0);
    x.quadraticCurveTo(wid, -len * .55, 0, -len);
    x.quadraticCurveTo(-wid, -len * .55, 0, 0); x.fill(); x.restore();
  }
  function lotus(x, cx, cy, s, p) {
    petal(x, cx, cy, 52 * s, 20 * s, -.85, p.gold);
    petal(x, cx, cy, 52 * s, 20 * s, .85, p.gold);
    petal(x, cx, cy, 66 * s, 24 * s, -.42, p.accent);
    petal(x, cx, cy, 66 * s, 24 * s, .42, p.accent);
    petal(x, cx, cy, 78 * s, 27 * s, 0, p.goldL);
    x.fillStyle = p.gold;
    x.beginPath(); x.ellipse(cx, cy + 8 * s, 58 * s, 15 * s, 0, 0, Math.PI); x.fill();
  }
  function diya(x, cx, cy, s, p) {
    var g = x.createRadialGradient(cx, cy - 26 * s, 4, cx, cy - 26 * s, 95 * s);
    g.addColorStop(0, "rgba(255,190,80,.75)"); g.addColorStop(1, "rgba(255,190,80,0)");
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy - 26 * s, 95 * s, 0, 7); x.fill();
    x.fillStyle = "#ffb84d";
    x.beginPath(); x.ellipse(cx, cy - 30 * s, 13 * s, 30 * s, 0, 0, 7); x.fill();
    x.fillStyle = "#fff3d6";
    x.beginPath(); x.ellipse(cx, cy - 22 * s, 6 * s, 16 * s, 0, 0, 7); x.fill();
    x.fillStyle = p.gold;
    x.beginPath(); x.ellipse(cx, cy, 52 * s, 17 * s, 0, 0, Math.PI); x.fill();
    x.fillRect(cx - 52 * s, cy - 3 * s, 104 * s, 5 * s);
  }
  function hills(x, W, H, p) {
    x.fillStyle = p.hill2; x.beginPath(); x.moveTo(0, H - 210);
    x.quadraticCurveTo(W * .28, H - 330, W * .55, H - 225);
    x.quadraticCurveTo(W * .8, H - 140, W, H - 240); x.lineTo(W, H); x.lineTo(0, H); x.fill();
    x.fillStyle = p.hill; x.beginPath(); x.moveTo(0, H - 120);
    x.quadraticCurveTo(W * .35, H - 215, W * .68, H - 130);
    x.quadraticCurveTo(W * .88, H - 80, W, H - 140); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  }
  function stars(x, W, H, n, seed) {
    var s = seed;
    function rnd() { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }
    for (var i = 0; i < n; i++) {
      x.fillStyle = "rgba(247,242,231," + (.25 + rnd() * .6) + ")";
      x.beginPath(); x.arc(70 + rnd() * (W - 140), 70 + rnd() * (H - 320), 1.4 + rnd() * 2.4, 0, 7); x.fill();
    }
  }

  function drawCard(canvas, w, st) {
    st = STYLES.indexOf(st) > -1 ? st : style;
    var p = PAL[st], W = 1080, H = 1350;
    canvas.width = W; canvas.height = H;
    var x = canvas.getContext("2d");
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, p.bg[0]); g.addColorStop(.55, p.bg[1]); g.addColorStop(1, p.bg[2]);
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    var rg = x.createRadialGradient(W / 2, 330, 50, W / 2, 330, 680);
    rg.addColorStop(0, p.glow); rg.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = rg; x.fillRect(0, 0, W, H);
    if (st === "raat") {
      stars(x, W, H, 130, 42);
      x.fillStyle = "#F2E7CF"; x.beginPath(); x.arc(W - 185, 190, 46, 0, 7); x.fill();
      x.fillStyle = p.bg[0]; x.beginPath(); x.arc(W - 158, 172, 42, 0, 7); x.fill();
    }
    if (st === "subah") {
      var sg = x.createRadialGradient(W / 2, 330, 30, W / 2, 330, 300);
      sg.addColorStop(0, "rgba(255,205,110,.95)"); sg.addColorStop(.35, "rgba(255,170,70,.55)");
      sg.addColorStop(1, "rgba(255,170,70,0)");
      x.fillStyle = sg; x.beginPath(); x.arc(W / 2, 330, 300, 0, 7); x.fill();
      x.strokeStyle = "rgba(201,106,18,.35)"; x.lineWidth = 3;
      for (var i = 0; i < 12; i++) {
        var a = i * Math.PI / 6;
        x.beginPath();
        x.moveTo(W / 2 + Math.cos(a) * 185, 330 + Math.sin(a) * 185);
        x.lineTo(W / 2 + Math.cos(a) * 235, 330 + Math.sin(a) * 235); x.stroke();
      }
    }
    hills(x, W, H, p);
    /* arch frame, double gold */
    x.strokeStyle = p.gold; x.lineWidth = 5;
    arch(x, W / 2, 46, W - 92, H - 92, 330); x.stroke();
    x.lineWidth = 1.7; x.strokeStyle = p.goldL;
    arch(x, W / 2, 68, W - 136, H - 136, 310); x.stroke();
    /* corner lotus */
    lotus(x, 128, H - 118, .62, p); lotus(x, W - 128, H - 118, .62, p);
    /* mandala behind Om */
    x.save(); x.translate(W / 2, 252);
    x.strokeStyle = p.gold; x.globalAlpha = .5; x.lineWidth = 2;
    [118, 96].forEach(function (r) {
      x.setLineDash([3, 9]); x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke();
    });
    x.setLineDash([]); x.globalAlpha = .85;
    for (var j = 0; j < 16; j++) petal(x, Math.cos(j * Math.PI / 8) * 110, Math.sin(j * Math.PI / 8) * 110 + 22, 24, 8, j * Math.PI / 8 + Math.PI / 2, p.gold);
    x.restore();
    x.textAlign = "center"; x.textBaseline = "middle";
    var serif = "Georgia,'Noto Serif Devanagari','Tiro Devanagari Sanskrit',serif";
    x.fillStyle = p.goldL; x.font = "104px " + serif;
    x.shadowColor = "rgba(0,0,0,.25)"; x.shadowBlur = 14; x.shadowOffsetY = 4;
    x.fillText("ॐ", W / 2, 258);
    x.shadowBlur = 0; x.shadowOffsetY = 0;
    /* professional kicker pill */
    var kick = "दैनिक ज्ञान  ·  DAILY WISDOM";
    x.font = "600 33px " + serif;
    var kw = x.measureText(kick).width + 76;
    x.fillStyle = p.pill;
    x.beginPath();
    if (x.roundRect) x.roundRect(W / 2 - kw / 2, 386, kw, 62, 31); else x.rect(W / 2 - kw / 2, 386, kw, 62);
    x.fill(); x.strokeStyle = p.gold; x.lineWidth = 1.6; x.stroke();
    x.fillStyle = p.accent === "#c96a12" ? "#9a5208" : p.goldL;
    x.fillText(kick, W / 2, 419);
    var dateStr = new Date().toLocaleDateString(hi() ? "hi-IN" : "en-IN",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    x.fillStyle = p.faint; x.font = "29px " + serif;
    x.fillText(dateStr, W / 2, 486);

    var blocks = [];
    function block(text, font, color, lh, maxW, gap, label) {
      if (label) blocks.push({ label: label, lh: 40, gap: 6 });
      x.font = font;
      blocks.push({ lines: wrap(x, text, maxW), font: font, color: color, lh: lh, gap: gap || 0 });
    }
    block(w.shloka, "600 66px " + serif, p.ink, 94, W - 250, 18);
    blocks.push({ divider: true, lh: 74, gap: 16 });
    block(w.hi, "45px " + serif, p.soft, 64, W - 260, 22, "अर्थ");
    block(w.en, "italic 41px " + serif, p.faint, 57, W - 280, 24, "MEANING");
    if (w.source) block(w.source, "37px " + serif, p.goldL, 52, W - 260, 0, "स्रोत · SOURCE");
    var total = blocks.reduce(function (a, b) {
      return a + (b.divider || b.label ? b.lh : b.lines.length * b.lh) + b.gap;
    }, 0);
    var y = 528 + Math.max(0, (1088 - 528 - total) / 2);
    blocks.forEach(function (b) {
      if (b.label) {
        x.font = "600 25px " + serif; x.fillStyle = p.accent === "#c96a12" ? "#9a5208" : p.gold;
        x.fillText("—  " + b.label + "  —", W / 2, y + 20); y += b.lh + b.gap; return;
      }
      if (b.divider) { lotus(x, W / 2, y + 58, .8, p); y += b.lh + b.gap; return; }
      x.font = b.font; x.fillStyle = b.color;
      x.shadowColor = st === "subah" ? "rgba(255,255,255,.4)" : "rgba(0,0,0,.3)";
      x.shadowBlur = 8; x.shadowOffsetY = 2;
      b.lines.forEach(function (ln) { x.fillText(ln, W / 2, y + b.lh / 2); y += b.lh; });
      x.shadowBlur = 0; x.shadowOffsetY = 0; y += b.gap;
    });
    diya(x, W / 2, H - 196, .9, p);
    x.fillStyle = st === "subah" ? "#173D2C" : p.goldL;
    x.font = "600 42px " + serif;
    x.fillText("The Divine Gurukul", W / 2, H - 122);
    x.fillStyle = p.faint; x.font = "31px " + serif;
    x.fillText("thedivinegurukul.in", W / 2, H - 76);
    return canvas;
  }

  function cardBlob(cb) {
    var w = todayWisdom(); if (!w) return cb(null);
    var c = drawCard(document.createElement("canvas"), w, style);
    if (c.toBlob) c.toBlob(cb, "image/png"); else cb(null);
  }

  var modal = null;
  function openModal() {
    var w = todayWisdom(); if (!w) return;
    if (modal) modal.remove();
    modal = document.createElement("div");
    modal.className = "dgShareWrap"; modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", t("Share Daily Wisdom card", "दैनिक ज्ञान कार्ड साझा करें"));
    var names = { hara: t("Hara · Sunehra", "हरा · सुनहरा"),
      subah: t("Subah · Sunrise", "सुबह · Sunrise"), raat: t("Raat · Night", "रात · Night") };
    modal.innerHTML =
      '<div class="dgShareBox">'
      + '<button type="button" class="dgShareClose" aria-label="' + t("Close", "बंद करें") + '">×</button>'
      + "<h3>" + t("Daily Wisdom Card", "दैनिक ज्ञान कार्ड") + "</h3>"
      + '<div class="dgShareStyles" role="group" aria-label="' + t("Card style", "कार्ड शैली") + '">'
      + STYLES.map(function (s) {
          return '<button type="button" class="dgShareStyle dgShareStyle-' + s
            + (s === style ? " on" : "") + '" data-style="' + s + '" aria-pressed="'
            + (s === style) + '"><i></i>' + names[s] + "</button>";
        }).join("")
      + "</div>"
      + '<canvas class="dgShareCanvas" width="1080" height="1350"></canvas>'
      + '<div class="dgShareBtns">'
      + '<button type="button" class="dgBigBtn" id="dgShareNow">' + t("Share card", "कार्ड साझा करें") + "</button>"
      + '<a class="dgBigBtn dgShareWa" target="_blank" rel="noopener" href="https://wa.me/?text='
      + encodeURIComponent(shareText(w)) + '">WhatsApp</a>'
      + '<button type="button" class="dgBigBtn ghost" id="dgShareDl">' + t("Download image", "छवि डाउनलोड करें") + "</button>"
      + '<button type="button" class="dgBigBtn ghost" id="dgShareCopy">' + t("Copy link", "लिंक कॉपी करें") + "</button>"
      + "</div>"
      + '<p class="dgShareNote" id="dgShareMsg" role="status">'
      + t("Download the image to post it as your WhatsApp Status.",
          "WhatsApp Status पर लगाने के लिए छवि डाउनलोड करें।") + "</p></div>";
    document.body.appendChild(modal);
    var canvas = modal.querySelector(".dgShareCanvas");
    drawCard(canvas, w, style);
    modal.querySelectorAll(".dgShareStyle").forEach(function (b) {
      b.addEventListener("click", function () {
        style = b.getAttribute("data-style");
        try { localStorage.setItem("dgShareStyleV2", style); } catch (e) {}
        modal.querySelectorAll(".dgShareStyle").forEach(function (o) {
          var on = o === b; o.classList.toggle("on", on); o.setAttribute("aria-pressed", on);
        });
        drawCard(canvas, w, style);
      });
    });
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
          ? new File([blob], "divine-gurukul-daily-wisdom.png", { type: "image/png" }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: shareText(w), title: "Daily Wisdom · The Divine Gurukul" })
            .catch(function () {});
        } else if (navigator.share) {
          navigator.share({ title: "Daily Wisdom · The Divine Gurukul", text: shareText(w), url: LINK }).catch(function () {});
        } else copyText(shareText(w), say);
      });
    });
    modal.querySelector("#dgShareDl").addEventListener("click", function () {
      cardBlob(function (blob) {
        if (!blob) { say(t("Image could not be made on this device.", "इस डिवाइस पर छवि नहीं बन सकी।")); return; }
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "divine-gurukul-daily-wisdom.png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        say(t("Image downloaded — ready for your Status. 🙏", "छवि डाउनलोड हो गई — Status के लिए तैयार है। 🙏"));
      });
    });
    modal.querySelector("#dgShareCopy").addEventListener("click", function () { copyText(LINK, say); });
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
          + t("Daily Wisdom Card", "दैनिक ज्ञान कार्ड") + "</b><span>"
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
  window.dgShareCard = { open: openModal, draw: drawCard, today: todayWisdom,
    setStyle: function (s) { if (STYLES.indexOf(s) > -1) style = s; } };
})();
