/* The Divine Gurukul — app code part 81 (deployed as assets/app/part-27.js).
   Sachait's orders, 2026-12-15:
   - PW-style homepage structure (banner carousel + big headline +
     Get Started), Gurukul content/design, website + app, no login wall.
   - Settings section in the app (More tab top + app-bar gear): every
     row works — language, reading size/spacing/theme, lecture voice,
     Daily Wisdom notifications, downloads & offline, My Library,
     privacy/data, about, share. Persisted on this device.
   - Login/Register button at the top (website + app) using the real
     Supabase email auth. Never auto-opens; no Guest option; reading
     stays open without login.
   - Partner affiliate links (EarnKaro, generated in Sachait's account):
     Kerala Ayurveda, Art of Puja, Soulflower — real Buy buttons in the
     Store/Aushadhi, disclosure kept, no fake prices/orders/claims.
     Where a real selling route exists, no "not available" wording. */
(function () {
  "use strict";
  function curLang() { return (typeof lang !== "undefined" && lang) || "en"; }
  function A(en, hi) {
    if (curLang() === "hi" && hi) return hi;
    if (typeof T === "function") return T(en, hi || en);
    return en;
  }
  function escA(s) {
    return (typeof esc === "function") ? esc(s)
      : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function toast(msg) { if (window.dgToast) dgToast(msg); }

  /* ================= partners ================= */
  var PARTNERS = {
    kerala: { name: "Kerala Ayurveda", url: "https://bitli.in/cD1T03G",
      en: "Classical Ayurvedic essentials and aushadhi preparations from a trusted Ayurveda house.",
      hi: "विश्वसनीय आयुर्वेद संस्थान से शास्त्रीय आयुर्वेदिक आवश्यक वस्तुएँ व औषधि उत्पाद।",
      buyEn: "Buy on Kerala Ayurveda ↗", buyHi: "केरल आयुर्वेद पर खरीदें ↗" },
    puja: { name: "Art of Puja", url: "https://bitli.in/NPpJmj6",
      en: "Puja samagri, diyas, murtis and home-temple essentials for daily worship.",
      hi: "दैनिक पूजा हेतु पूजा सामग्री, दीये, मूर्तियाँ व गृह-मंदिर आवश्यक वस्तुएँ।",
      buyEn: "Buy on Art of Puja ↗", buyHi: "आर्ट ऑफ़ पूजा पर खरीदें ↗" },
    soul: { name: "Soulflower", url: "https://bitli.in/KVU1iOq",
      en: "Aroma and wellness essentials — essential oils, attars and natural fragrance for a calm home.",
      hi: "सुगंध व कल्याण आवश्यक वस्तुएँ — शांत घर हेतु एसेंशियल ऑयल, इत्र व प्राकृतिक सुगंध।",
      buyEn: "Buy on Soulflower ↗", buyHi: "सोलफ़्लावर पर खरीदें ↗" }
  };
  var FK_URL = "https://fktr.in/lme5xcx";
  function disclosure() {
    return A("Affiliate disclosure: these are affiliate links — if you buy through them, The Divine Gurukul may earn a small commission at no extra cost to you. The price you pay stays the same, and ordering, payment and delivery happen on the partner's site.",
             "एफिलिएट घोषणा: ये एफिलिएट लिंक हैं — इनसे खरीदने पर द डिवाइन गुरुकुल को छोटा कमीशन मिल सकता है, आपको कोई अतिरिक्त मूल्य नहीं देना पड़ता। आपका मूल्य वही रहता है, और ऑर्डर, भुगतान व डिलीवरी साझेदार की साइट पर होती है।");
  }
  function partnerFor(p) {
    if (!p) return null;
    if (p.id === "attar" || p.id === "incense-holder" || p.id === "eye-pillow") return PARTNERS.soul;
    if (p.cat === "plants" || p.cat === "essentials") return PARTNERS.kerala;
    if (p.cat === "puja") return PARTNERS.puja;
    if (p.cat === "art") return { name: "Flipkart", url: FK_URL,
      buyEn: "Buy on Flipkart ↗", buyHi: "फ्लिपकार्ट पर खरीदें ↗" };
    return null; /* books/yoga already carry the Flipkart button (part 25) */
  }
  /* Real Buy buttons on every sellable product; no "not available". */
  if (typeof productCard === "function") {
    var _card81 = productCard;
    window.productCard = function (p) {
      var html = _card81(p);
      var partner = partnerFor(p);
      if (!partner) return html;
      var btn = '<a class="st-buy dgPartnerBuy" href="' + partner.url
        + '" target="_blank" rel="sponsored noopener">'
        + escA(A(partner.buyEn, partner.buyHi)) + "</a>";
      html = html.replace(/<button type="button" class="st-buy" onclick="sevaNotice\('store'\)">[\s\S]*?<\/button>/, btn);
      html = html.replace(/<a class="st-buy dgFkBuy"[^>]*>[\s\S]*?<\/a>/, btn);
      return html;
    };
  }
  if (typeof openProduct === "function") {
    var _open81 = openProduct;
    window.openProduct = function (id, keep) {
      _open81(id, keep);
      try {
        var p = (typeof prodById === "function") ? prodById(id) : null;
        var partner = partnerFor(p);
        var sheet = document.getElementById("stDetailSheet");
        if (!partner || !sheet || sheet.querySelector(".dgPartnerBox")) return;
        sheet.querySelectorAll("button.st-buy, a.st-buy").forEach(function (b) {
          if (b.closest && b.closest(".st-related")) return;
          var a = document.createElement("a");
          a.className = "st-buy dgPartnerBuy";
          a.href = partner.url; a.target = "_blank"; a.rel = "sponsored noopener";
          a.textContent = A(partner.buyEn, partner.buyHi);
          b.parentNode.replaceChild(a, b);
        });
        var box = document.createElement("div");
        box.className = "dgPartnerBox";
        box.innerHTML = "<p>" + escA(A(
          "Ordering, payment and delivery happen on " + partner.name + ". Prices shown here are indicative only — please check the live price there.",
          "ऑर्डर, भुगतान व डिलीवरी " + partner.name + " पर होती है। यहाँ के मूल्य केवल सांकेतिक हैं — वास्तविक मूल्य वहीं देखें।"))
          + '</p><p class="dgFkDisc">' + escA(disclosure()) + "</p>";
        var bar = sheet.querySelector(".st-stickyBar");
        if (bar && bar.parentNode) bar.parentNode.insertBefore(box, bar);
        else sheet.appendChild(box);
      } catch (e) {}
    };
  }
  function partnerCard(key) {
    var x = PARTNERS[key];
    return '<article class="dgPartnerCard"><h3>' + escA(x.name) + "</h3><p>"
      + escA(A(x.en, x.hi)) + '</p><a class="dgPartnerBtn" href="' + x.url
      + '" target="_blank" rel="sponsored noopener">' + escA(A(x.buyEn, x.buyHi)) + "</a></article>";
  }
  function mountPartners() {
    var store = document.getElementById("store");
    if (store && !document.getElementById("dgPartners")) {
      var sec = document.createElement("div");
      sec.id = "dgPartners"; sec.className = "dgPartners";
      sec.setAttribute("role", "region");
      sec.setAttribute("aria-label", A("Trusted partners", "विश्वसनीय साझेदार"));
      var anchor = document.getElementById("dgFkSection") || document.getElementById("storeNote");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
      else store.appendChild(sec);
    }
    var box = document.getElementById("dgPartners");
    if (box) {
      box.innerHTML = "<h3>" + escA(A("Trusted partners", "विश्वसनीय साझेदार")) + "</h3>"
        + '<div class="dgPartnerGrid">' + partnerCard("kerala") + partnerCard("puja") + partnerCard("soul") + "</div>"
        + '<p class="dgFkDisc">' + escA(disclosure()) + "</p>";
    }
    var ayu = document.getElementById("ayurveda");
    if (ayu && !document.getElementById("dgAyuPartner")) {
      var wrap = document.createElement("div");
      wrap.id = "dgAyuPartner"; wrap.className = "dgPartners";
      var tools = ayu.querySelector(".herbTools");
      if (tools && tools.parentNode) tools.parentNode.insertBefore(wrap, tools);
      else ayu.appendChild(wrap);
    }
    var abox = document.getElementById("dgAyuPartner");
    if (abox) {
      abox.innerHTML = '<div class="dgPartnerGrid dgPartnerGrid1">' + partnerCard("kerala") + "</div>"
        + '<p class="dgFkDisc">' + escA(disclosure()) + "</p>";
    }
    /* Store note: real selling routes exist now — no "no orders" wording. */
    var note = document.getElementById("storeNote");
    if (note) {
      note.textContent = A(
        "Buy through our trusted partners — Flipkart, Kerala Ayurveda, Art of Puja and Soulflower. Every product carries a real Buy button that opens the partner's site in a new tab, where ordering, payment and delivery happen. Prices shown here are indicative only; please check the live price on the partner's site. We may earn a small commission at no extra cost to you.",
        "हमारे विश्वसनीय साझेदारों से खरीदें — फ्लिपकार्ट, केरल आयुर्वेद, आर्ट ऑफ़ पूजा व सोलफ़्लावर। प्रत्येक उत्पाद पर वास्तविक खरीद बटन है जो साझेदार की साइट नए टैब में खोलता है, जहाँ ऑर्डर, भुगतान व डिलीवरी होती है। यहाँ के मूल्य केवल सांकेतिक हैं; वास्तविक मूल्य साझेदार की साइट पर देखें। आपको बिना अतिरिक्त मूल्य के हमें छोटा कमीशन मिल सकता है।");
    }
  }
  if (typeof renderStore === "function") {
    var _rs81 = renderStore;
    window.renderStore = function () { _rs81(); try { mountPartners(); } catch (e) {} };
  }

  /* ================= PW-style homepage ================= */
  var SLIDES = [
    { img: "assets/media-007.webp?v=20261215h", alt: "Palm-leaf manuscript library with brass lamp",
      hEn: "Read the Bhagavad Gita, verse by verse", hHi: "भगवद्गीता पढ़ें, श्लोक दर श्लोक",
      sEn: "Sanskrit, transliteration and meaning — free to read, in your language.",
      sHi: "संस्कृत, लिप्यंतरण व अर्थ — आपकी भाषा में, मुफ़्त पढ़ने हेतु।",
      bEn: "Open the Books", bHi: "किताबें खोलें", href: "#books" },
    { img: "assets/media-002.webp?v=20261215h", alt: "Ancient gurukul temple beside a forest river at dawn",
      hEn: "Lectures that explain, in your language", hHi: "आपकी भाषा में समझाने वाले व्याख्यान",
      sEn: "Watch with clear narration, or read the transcript at your pace.",
      sHi: "स्पष्ट वाचन के साथ देखें, या अपनी गति से पढ़ें।",
      bEn: "Watch Lectures", bHi: "व्याख्यान देखें", href: "#lectures" },
    { img: "assets/media-006.webp?v=20261215g", alt: "Excavated ruins of Nalanda University, Bihar",
      hEn: "Pathshala — learn in a proper order", hHi: "पाठशाला — सही क्रम में सीखें",
      sEn: "Annual batches, courses, live classes, study material and tests.",
      sHi: "वार्षिक बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।",
      bEn: "Enter Pathshala", bHi: "पाठशाला में प्रवेश करें", href: "#adhyayan" },
    { img: "assets/media-005.webp?v=20261215h", alt: "Ayurvedic herb garden with brass bowls",
      hEn: "Gurukul Store — sadhana essentials", hHi: "गुरुकुल स्टोर — साधना आवश्यक वस्तुएँ",
      sEn: "Granth, aushadhi, puja and yoga essentials from trusted partners.",
      sHi: "विश्वसनीय साझेदारों से ग्रन्थ, औषधि, पूजा व योग आवश्यक वस्तुएँ।",
      bEn: "Visit the Store", bHi: "स्टोर देखें", href: "#store" }
  ];
  function carouselHTML(id) {
    return '<div class="dgCarousel" id="' + id + '" role="region" aria-roledescription="carousel" aria-label="'
      + escA(A("Highlights", "मुख्य आकर्षण")) + '"><div class="dgCarTrack">'
      + SLIDES.map(function (s, i) {
          return '<article class="dgCarSlide" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + SLIDES.length + '">'
            + '<img src="' + s.img + '" srcset="' + s.img.replace('.webp?', '-768.webp?') + ' 768w, ' + s.img + ' 1280w" sizes="100vw" alt="' + escA(s.alt) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">'
            + '<div class="dgCarIn"><h2>' + escA(A(s.hEn, s.hHi)) + "</h2><p>" + escA(A(s.sEn, s.sHi)) + "</p>"
            + '<a class="dgCarBtn" href="' + s.href + '">' + escA(A(s.bEn, s.bHi)) + " →</a></div></article>";
        }).join("")
      + '</div><button type="button" class="dgCarArrow dgCarPrev" aria-label="'
      + escA(A("Previous", "पिछला")) + '">‹</button>'
      + '<button type="button" class="dgCarArrow dgCarNext" aria-label="'
      + escA(A("Next", "अगला")) + '">›</button>'
      + '<div class="dgCarDots">' + SLIDES.map(function (s, i) {
          return '<button type="button" class="dgCarDot' + (i ? "" : " on") + '" data-slide="' + i
            + '" aria-label="' + escA(A("Slide", "स्लाइड")) + " " + (i + 1) + '"></button>';
        }).join("") + "</div></div>";
  }
  function headlineHTML() {
    return '<section class="dgHeadline"><div class="dgHeadIn"><div class="dgHeadText">'
      + "<h2>" + escA(A("Bharat ka apna gyaan ka Gurukul", "भारत का अपना ज्ञान का गुरुकुल")) + "</h2>"
      + "<p>" + escA(A("Vedas, Upanishads, Gita, Puranas, Ayurveda, Yoga and Sanskrit — read, listen and learn, free for every seeker.",
                       "वेद, उपनिषद, गीता, पुराण, आयुर्वेद, योग व संस्कृत — पढ़ें, सुनें व सीखें, हर साधक हेतु मुफ़्त।")) + "</p>"
      + '<a class="dgGetStarted" href="#books">' + escA(A("Get Started", "शुरू करें")) + " →</a></div>"
      + '<img src="assets/hero.webp?v=20261215h" srcset="assets/hero-768.webp?v=20261215h 768w, assets/hero.webp?v=20261215h 1280w" sizes="(max-width:760px) 100vw, 46vw" alt="'
      + escA(A("Ancient gurukul buildings beside a river in Himalayan foothills at sunrise",
               "हिमालय की तलहटी में नदी किनारे प्राचीन गुरुकुल भवन, सूर्योदय")) + '" loading="lazy" decoding="async">'
      + "</div></section>";
  }
  function wireCarousel(root) {
    if (!root || root.dataset.wired) return;
    root.dataset.wired = "1";
    var track = root.querySelector(".dgCarTrack");
    var dots = root.querySelectorAll(".dgCarDot");
    var idx = 0, timer = null;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var slides = root.querySelectorAll(".dgCarSlide");
    function go(i) {
      idx = (i + SLIDES.length) % SLIDES.length;
      track.style.transform = "translateX(-" + (idx * 100) + "%)";
      dots.forEach(function (d, j) { d.classList.toggle("on", j === idx); });
      slides.forEach(function (sl, j) {
        var on = j === idx;
        sl.classList.toggle("active", on);
        sl.setAttribute("aria-hidden", String(!on));
        var link = sl.querySelector(".dgCarBtn");
        if (link) link.tabIndex = on ? 0 : -1;
      });
    }
    function auto() {
      clearInterval(timer);
      if (!reduced) timer = setInterval(function () { go(idx + 1); }, 5200);
    }
    root.querySelector(".dgCarPrev").addEventListener("click", function () { go(idx - 1); auto(); });
    root.querySelector(".dgCarNext").addEventListener("click", function () { go(idx + 1); auto(); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { go(parseInt(d.dataset.slide, 10) || 0); auto(); });
    });
    var startX = null;
    root.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 42) { go(idx + (dx < 0 ? 1 : -1)); auto(); }
      startX = null;
    }, { passive: true });
    go(0); auto();
  }
  function mountHome() {
    var layer = document.getElementById("homeLayer");
    if (layer && !layer.querySelector(".dgPwHome")) {
      var wrap = document.createElement("div");
      wrap.className = "dgPwHome";
      wrap.innerHTML = carouselHTML("dgCarouselWeb") + headlineHTML();
      layer.insertBefore(wrap, layer.firstChild);
      wireCarousel(wrap.querySelector(".dgCarousel"));
    }
    var appIn = document.querySelector("#dgAppHome .dgAppHomeIn");
    if (appIn && !appIn.querySelector(".dgPwHome")) {
      var awrap = document.createElement("div");
      awrap.className = "dgPwHome";
      awrap.innerHTML = carouselHTML("dgCarouselApp") + headlineHTML();
      var greet = appIn.querySelector(".dgGreetDate") || appIn.querySelector(".dgGreet");
      if (greet && greet.nextSibling) appIn.insertBefore(awrap, greet.nextSibling);
      else appIn.insertBefore(awrap, appIn.firstChild);
      wireCarousel(awrap.querySelector(".dgCarousel"));
    }
  }
  function refreshHome() {
    document.querySelectorAll(".dgPwHome").forEach(function (el) { el.remove(); });
    mountHome();
  }

  /* ================= settings (app) ================= */
  var SET_KEY = "dgSettingsV1";
  var settings = { readScale: 1, lineHeight: 1.8, notifWisdom: false, notifLast: "" };
  try {
    var savedSet = JSON.parse(localStorage.getItem(SET_KEY) || "null");
    if (savedSet) Object.keys(settings).forEach(function (k) {
      if (savedSet[k] !== undefined) settings[k] = savedSet[k];
    });
  } catch (e) {}
  function saveSettings() {
    try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function applyReading() {
    document.documentElement.style.setProperty("--readScale", settings.readScale);
    document.documentElement.style.setProperty("--readLineHeight", settings.lineHeight);
  }
  applyReading();

  function appState() {
    try { return JSON.parse(localStorage.getItem("dgAppStateV1") || "null") || {}; }
    catch (e) { return {}; }
  }
  function saveAppState(s) {
    try { localStorage.setItem("dgAppStateV1", JSON.stringify(s)); } catch (e) {}
  }
  function bookTitle(id) {
    if (typeof BOOKS !== "undefined") {
      var b = BOOKS.filter(function (x) { return x.id === id; })[0];
      if (b) return (typeof L === "function") ? L(b.t) : ((b.t && (b.t.en || b.t.hi)) || id);
    }
    return id;
  }
  function voicePrefs() {
    try { return JSON.parse(localStorage.getItem("dgVoicePrefsV1") || "null") || {}; }
    catch (e) { return {}; }
  }
  var ICON = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-1.8-1.6-4.2-2.3-7-2.3v14c2.8 0 5.2.7 7 2.3 1.8-1.6 4.2-2.3 7-2.3v-14c-2.8 0-5.2.7-7 2.3Z"/><path d="M12 6v14"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3.5L12 18.5v-13L7.5 10H4Z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4.5 19.5h15"/></svg>',
    shelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4v16M10 4v16M14.5 5.5l3.8 14.5"/><path d="M3.5 20h17"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 5 6v5.5c0 4.4 3 7.4 7 9 4-1.6 7-4.6 7-9V6Z"/><path d="m9 11.8 2.2 2.2 4-4.2"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.15" fill="currentColor" stroke="none"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="m8.3 10.8 7.4-3.6M8.3 13.2l7.4 3.6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>'
  };
  function segRow(icon, label, valueLabel, options, current, attr) {
    return '<div class="dgSetRow"><span class="dgSetIco">' + icon + '</span><span class="dgSetMain">'
      + "<b>" + escA(label) + '</b><span class="dgSetVal">' + escA(valueLabel) + "</span>"
      + '<span class="dgSeg" role="group" aria-label="' + escA(label) + '">'
      + options.map(function (o) {
          var on = String(o[0]) === String(current);
          return '<button type="button" class="' + (on ? "on" : "") + '" aria-pressed="' + on
            + '" data-set="' + attr + '" data-val="' + escA(o[0]) + '">' + escA(o[1]) + "</button>";
        }).join("") + "</span></span></div>";
  }
  function linkRow(icon, label, value, href, attr) {
    var inner = '<span class="dgSetIco">' + icon + '</span><span class="dgSetMain"><b>'
      + escA(label) + '</b><span class="dgSetVal">' + escA(value) + '</span></span><span class="dgChev">›</span>';
    if (href) return '<a class="dgSetRow dgSetLink" href="' + href + '">' + inner + "</a>";
    return '<button type="button" class="dgSetRow dgSetLink" data-set="' + attr + '">' + inner + "</button>";
  }
  function langOptions() {
    var sel = document.getElementById("langSel");
    if (!sel) return [["en", "English"], ["hi", "हिन्दी"]];
    return Array.prototype.map.call(sel.options, function (o) { return [o.value, o.textContent]; });
  }
  function langName(code) {
    var f = langOptions().filter(function (o) { return o[0] === code; })[0];
    return f ? f[1] : code;
  }
  function notifState() {
    if (!("Notification" in window)) return "unsupported";
    if (Notification.permission === "denied") return "blocked";
    if (settings.notifWisdom && Notification.permission === "granted") return "on";
    return "off";
  }
  function renderSettings() {
    var panel = document.getElementById("dgSettingsBody");
    if (!panel) return;
    var vp = voicePrefs();
    var narrCode = vp.narrLang || curLang();
    var gender = (vp.prefs && vp.prefs[narrCode] && vp.prefs[narrCode].gender) || "female";
    var quality = vp.quality || "clear";
    var speed = vp.speed || (typeof lecVid !== "undefined" && lecVid.speed) || 1;
    var theme = "";
    try { theme = localStorage.getItem("dgReadThemeV1") || ""; } catch (e) {}
    var st = appState();
    var dlIds = Object.keys(st.downloads || {});
    if (st.book && st.book.offline && dlIds.indexOf(st.book.id) < 0) dlIds.push(st.book.id);
    var favIds = Object.keys(st.favs || {}).filter(function (id) { return st.favs[id]; });
    var ns = notifState();
    var html = "";
    html += '<h3 class="dgSetGroup">' + escA(A("General", "सामान्य")) + "</h3><div class=\"dgSetCard\">"
      + '<div class="dgSetRow"><span class="dgSetIco">' + ICON.globe + '</span><span class="dgSetMain">'
      + "<b>" + escA(A("Language", "भाषा")) + '</b><span class="dgSetVal">' + escA(langName(curLang())) + "</span>"
      + '<select id="dgSetLang" aria-label="' + escA(A("Language", "भाषा")) + '">'
      + langOptions().map(function (o) {
          return '<option value="' + o[0] + '"' + (o[0] === curLang() ? " selected" : "") + ">" + escA(o[1]) + "</option>";
        }).join("") + "</select></span></div></div>";
    html += '<h3 class="dgSetGroup">' + escA(A("Reading", "पठन")) + '</h3><div class="dgSetCard">'
      + segRow(ICON.book, A("Font size", "अक्षर आकार"),
          settings.readScale <= 0.92 ? A("Small", "छोटा") : settings.readScale >= 1.26 ? A("Extra large", "अति बड़ा")
            : settings.readScale >= 1.12 ? A("Large", "बड़ा") : A("Default", "सामान्य"),
          [[0.92, "A−"], [1, "A"], [1.12, "A+"], [1.26, "A++"]], settings.readScale, "readScale")
      + segRow(ICON.book, A("Line spacing", "पंक्ति अंतर"),
          settings.lineHeight <= 1.6 ? A("Compact", "सघन") : settings.lineHeight >= 1.95 ? A("Relaxed", "विस्तृत") : A("Default", "सामान्य"),
          [[1.55, A("Compact", "सघन")], [1.8, A("Default", "सामान्य")], [2.05, A("Relaxed", "विस्तृत")]],
          settings.lineHeight, "lineHeight")
      + segRow(ICON.book, A("Reading theme", "पठन थीम"),
          theme === "sepia" ? A("Sepia", "सेपिया") : theme === "night" ? A("Night", "रात्रि") : A("Default", "सामान्य"),
          [["", A("Default", "सामान्य")], ["sepia", A("Sepia", "सेपिया")], ["night", A("Night", "रात्रि")]],
          theme, "readTheme")
      + "</div>";
    html += '<h3 class="dgSetGroup">' + escA(A("Lecture Voice", "व्याख्यान आवाज़")) + '</h3><div class="dgSetCard">'
      + segRow(ICON.voice, A("Voice", "आवाज़"),
          gender === "male" ? A("Men's voice", "पुरुष स्वर") : A("Women's voice", "महिला स्वर"),
          [["female", A("Women's", "महिला")], ["male", A("Men's", "पुरुष")]], gender, "voiceGender")
      + segRow(ICON.voice, A("Voice Quality", "आवाज़ गुणवत्ता"),
          quality === "normal" ? A("Normal", "सामान्य") : A("Clear", "स्पष्ट"),
          [["clear", A("Clear", "स्पष्ट")], ["normal", A("Normal", "सामान्य")]], quality, "voiceQuality")
      + segRow(ICON.voice, A("Speed", "गति"), speed + "×",
          [[0.75, "0.75×"], [1, "1×"], [1.25, "1.25×"], [1.5, "1.5×"], [2, "2×"]], speed, "voiceSpeed")
      + "</div>";
    html += '<h3 class="dgSetGroup">' + escA(A("Notifications", "सूचनाएँ")) + '</h3><div class="dgSetCard">'
      + '<div class="dgSetRow"><span class="dgSetIco">' + ICON.bell + '</span><span class="dgSetMain">'
      + "<b>" + escA(A("Daily Wisdom", "दैनिक ज्ञान")) + '</b><span class="dgSetVal">'
      + escA(ns === "on" ? A("On — today's shloka when you open the app each day", "चालू — हर दिन ऐप खोलने पर आज का श्लोक")
            : ns === "blocked" ? A("Blocked in phone settings", "फ़ोन सेटिंग में बंद")
            : ns === "unsupported" ? A("Not supported on this device", "इस डिवाइस पर उपलब्ध नहीं")
            : A("Off", "बंद")) + "</span>"
      + (ns === "unsupported" || ns === "blocked" ? ""
          : '<span class="dgSeg"><button type="button" class="' + (ns === "on" ? "on" : "")
            + '" data-set="notif" data-val="' + (ns === "on" ? "off" : "on") + '">'
            + escA(ns === "on" ? A("Turn off", "बंद करें") : A("Turn on", "चालू करें")) + "</button></span>")
      + "</span></div></div>";
    html += '<h3 class="dgSetGroup">' + escA(A("Downloads & Offline", "डाउनलोड व ऑफ़लाइन")) + '</h3><div class="dgSetCard">'
      + '<div class="dgSetRow"><span class="dgSetIco">' + ICON.down + '</span><span class="dgSetMain">'
      + "<b>" + escA(A("Offline books", "ऑफ़लाइन किताबें")) + '</b><span class="dgSetVal" id="dgSetStorage">'
      + escA(dlIds.length ? dlIds.length + " " + A("book(s) kept on this device", "किताब(ें) इस डिवाइस पर")
                          : A("No offline books yet — open or download a book and it stays readable offline.",
                              "अभी कोई ऑफ़लाइन किताब नहीं — किताब खोलें या डाउनलोड करें, वह ऑफ़लाइन पढ़ी जा सकेगी।"))
      + "</span></span></div>"
      + dlIds.map(function (id) {
          return '<div class="dgSetRow dgSetSub"><span class="dgSetMain"><b>' + escA(bookTitle(id))
            + '</b></span><button type="button" class="dgSetRemove" data-set="removeDl" data-val="'
            + escA(id) + '">' + escA(A("Remove", "हटाएँ")) + "</button></div>";
        }).join("")
      + (dlIds.length ? '<div class="dgSetRow dgSetSub"><button type="button" class="dgSetDanger" data-set="clearDl">'
          + escA(A("Remove all offline books", "सभी ऑफ़लाइन किताबें हटाएँ")) + "</button></div>" : "")
      + "</div>";
    var libRows = "";
    if (st.book && st.book.id) {
      libRows += linkRow(ICON.book, A("Continue Reading", "पढ़ना जारी रखें"),
        bookTitle(st.book.id) + (typeof st.book.page === "number" && st.book.page >= 0
          ? " · " + A("Chapter", "अध्याय") + " " + (st.book.page + 1) : ""), null, "openBook:" + st.book.id);
    }
    if (st.lecture && st.lecture.id) {
      var pct = st.lecture.total > 0 ? Math.min(100, Math.round(st.lecture.pos / st.lecture.total * 100)) : 0;
      libRows += linkRow(ICON.voice, A("Continue Listening", "सुनना जारी रखें"),
        (st.lecture.title || "") + (pct ? " · " + pct + "%" : ""), null, "openLecture:" + st.lecture.id);
    }
    favIds.forEach(function (id) {
      libRows += linkRow(ICON.shelf, A("Bookmark", "बुकमार्क"), bookTitle(id), null, "openBook:" + id);
    });
    if (!libRows) {
      libRows = '<div class="dgSetRow"><span class="dgSetIco">' + ICON.shelf
        + '</span><span class="dgSetMain"><b>' + escA(A("My Library", "मेरा पुस्तकालय"))
        + '</b><span class="dgSetVal">' + escA(A("Bookmarks and your reading place will appear here.",
          "बुकमार्क व आपका पठन-स्थान यहाँ दिखेगा।")) + "</span></span></div>";
    }
    html += '<h3 class="dgSetGroup">' + escA(A("My Library", "मेरा पुस्तकालय")) + '</h3><div class="dgSetCard">'
      + libRows + "</div>";
    html += '<h3 class="dgSetGroup">' + escA(A("Privacy & Data", "गोपनीयता व डेटा")) + '</h3><div class="dgSetCard">'
      + '<div class="dgSetRow"><span class="dgSetIco">' + ICON.shield + '</span><span class="dgSetMain">'
      + "<b>" + escA(A("Saved data on this device", "इस डिवाइस पर सहेजा डेटा")) + '</b><span class="dgSetVal">'
      + escA(A("Bookmarks, progress, downloads and settings stay on this device.",
               "बुकमार्क, प्रगति, डाउनलोड व सेटिंग इसी डिवाइस पर रहते हैं।")) + "</span>"
      + '<span class="dgSeg"><button type="button" class="dgSetDangerBtn" data-set="clearData">'
      + escA(A("Clear saved data", "सहेजा डेटा मिटाएँ")) + "</button></span></span></div></div>";
    html += '<h3 class="dgSetGroup">' + escA(A("About", "परिचय")) + '</h3><div class="dgSetCard">'
      + linkRow(ICON.info, A("About The Divine Gurukul", "द डिवाइन गुरुकुल के बारे में"),
          A("Version", "संस्करण") + " dg-pwa-v7", "#about")
      + linkRow(ICON.info, A("Contact", "संपर्क"), "contact@thedivinegurukul.in",
          "mailto:contact@thedivinegurukul.in")
      + linkRow(ICON.shield, A("Terms & Conditions", "नियम व शर्तें"), "", "#terms")
      + linkRow(ICON.shield, A("Privacy Policy", "गोपनीयता नीति"), "", "#privacy")
      + linkRow(ICON.shield, A("Refund/Cancellation Policy", "धनवापसी/रद्द नीति"), "", "#refund")
      + linkRow(ICON.share, A("Share App", "ऐप साझा करें"), "thedivinegurukul.in", null, "share")
      + "</div>";
    panel.innerHTML = html;
    var langSel = document.getElementById("dgSetLang");
    if (langSel) langSel.addEventListener("change", function () {
      if (typeof applyLang === "function") applyLang(langSel.value);
      setTimeout(renderSettings, 60);
    });
    panel.querySelectorAll("a.dgSetLink").forEach(function (a) {
      a.addEventListener("click", function () { closeSettings(); });
    });
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (est) {
        var el = document.getElementById("dgSetStorage");
        if (el && est && est.usage) {
          el.textContent += " · " + A("Storage used", "उपयोग स्थान") + ": "
            + (est.usage / 1048576).toFixed(1) + " MB";
        }
      }).catch(function () {});
    }
  }
  function todayWisdom() {
    if (typeof WISDOM === "undefined" || !WISDOM.length) return null;
    var now = new Date();
    var day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
    return WISDOM[day % WISDOM.length];
  }
  function showWisdomNotification() {
    var w = todayWisdom();
    if (!w || !("Notification" in window) || Notification.permission !== "granted") return;
    var title = A("Daily Wisdom", "दैनिक ज्ञान");
    var body = w.shloka + " — " + (curLang() === "hi" ? w.hi : w.en);
    var opts = { body: body, icon: "/icons/icon-192-v2.png", tag: "dg-daily-wisdom" };
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.showNotification) reg.showNotification(title, opts);
        else new Notification(title, opts);
      }).catch(function () { try { new Notification(title, opts); } catch (e) {} });
    } else {
      try { new Notification(title, opts); } catch (e) {}
    }
    settings.notifLast = new Date().toDateString();
    saveSettings();
  }
  function handleSetting(attr, val, btn) {
    if (attr === "readScale") { settings.readScale = parseFloat(val) || 1; saveSettings(); applyReading(); }
    else if (attr === "lineHeight") { settings.lineHeight = parseFloat(val) || 1.8; saveSettings(); applyReading(); }
    else if (attr === "readTheme") {
      document.documentElement.setAttribute("data-read-theme", val || "");
      try { localStorage.setItem("dgReadThemeV1", val || ""); } catch (e) {}
      document.querySelectorAll(".dgThemeBtn").forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-theme") === (val || ""));
      });
    }
    else if (attr === "voiceGender" && typeof dgSetVoiceGender === "function") dgSetVoiceGender(val);
    else if (attr === "voiceQuality" && typeof dgSetVoiceQuality === "function") dgSetVoiceQuality(val);
    else if (attr === "voiceSpeed" && typeof lecVidSetSpeed === "function") lecVidSetSpeed(val);
    else if (attr === "notif") {
      if (val === "off") { settings.notifWisdom = false; saveSettings(); renderSettings(); return; }
      if (!("Notification" in window)) return;
      Notification.requestPermission().then(function (perm) {
        if (perm === "granted") {
          settings.notifWisdom = true; saveSettings();
          showWisdomNotification();
          toast(A("Daily Wisdom notifications on.", "दैनिक ज्ञान सूचनाएँ चालू।"));
        } else {
          toast(A("Notifications were not allowed.", "सूचनाओं की अनुमति नहीं मिली।"));
        }
        renderSettings();
      }).catch(function () { renderSettings(); });
      return;
    }
    else if (attr === "removeDl" || attr === "clearDl") {
      var st = appState();
      var ids = attr === "clearDl" ? Object.keys(st.downloads || {}) : [val];
      ids.forEach(function (id) { if (st.downloads) delete st.downloads[id]; });
      if (st.book && ids.indexOf(st.book.id) >= 0) st.book.offline = false;
      saveAppState(st);
      if ("caches" in window && typeof LAZY_BOOK_FILES !== "undefined") {
        caches.open("dg-books-v1").then(function (cache) {
          ids.forEach(function (id) {
            var f = LAZY_BOOK_FILES[id];
            (Array.isArray(f) ? f : f ? [f] : []).forEach(function (u) { cache.delete(u); });
          });
          if (attr === "clearDl") cache.keys().then(function (keys) {
            keys.forEach(function (k) { cache.delete(k); });
          });
        }).catch(function () {});
      }
      toast(A("Removed from this device.", "इस डिवाइस से हटाया गया।"));
    }
    else if (attr && attr.indexOf("openBook:") === 0) {
      closeSettings();
      if (typeof openBook === "function") openBook(attr.slice(9));
      return;
    }
    else if (attr && attr.indexOf("openLecture:") === 0) {
      closeSettings();
      if (typeof openLectureVideo === "function") openLectureVideo(parseInt(attr.slice(12), 10));
      return;
    }
    else if (attr === "share") {
      var url = "https://thedivinegurukul.in/";
      var text = A("The Divine Gurukul — Ancient Wisdom. Eternal Knowledge. A Conscious Future.",
                   "द डिवाइन गुरुकुल — प्राचीन ज्ञान। शाश्वत विद्या। सचेत भविष्य।");
      if (navigator.share) navigator.share({ title: "The Divine Gurukul", text: text, url: url }).catch(function () {});
      else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast(A("App link copied.", "ऐप लिंक कॉपी हो गया।"));
        }).catch(function () {});
      }
      return;
    }
    else if (attr === "clearData") {
      if (btn && btn.dataset.armed !== "1") {
        btn.dataset.armed = "1";
        btn.textContent = A("Tap again to confirm — everything saved here will be cleared",
                            "पुष्टि हेतु फिर दबाएँ — यहाँ सहेजा सब मिट जाएगा");
        setTimeout(function () { renderSettings(); }, 5000);
        return;
      }
      try {
        Object.keys(localStorage).filter(function (k) { return k.indexOf("dg") === 0; })
          .forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) {}
      if ("caches" in window) {
        caches.keys().then(function (names) {
          names.forEach(function (n) { if (n.indexOf("dg-") === 0) caches.delete(n); });
        }).catch(function () {});
      }
      settings = { readScale: 1, lineHeight: 1.8, notifWisdom: false, notifLast: "" };
      applyReading();
      document.documentElement.setAttribute("data-read-theme", "");
      toast(A("Saved data cleared.", "सहेजा डेटा मिटा दिया गया।"));
    }
    renderSettings();
  }
  var settingsEl = null;
  function buildSettings() {
    if (settingsEl) return settingsEl;
    settingsEl = document.createElement("div");
    settingsEl.id = "dgSettings";
    settingsEl.setAttribute("role", "dialog");
    settingsEl.setAttribute("aria-modal", "true");
    settingsEl.setAttribute("aria-label", A("Settings", "सेटिंग"));
    settingsEl.hidden = true;
    settingsEl.innerHTML = '<div class="dgSetPanel"><div class="dgSetHead"><h2>'
      + escA(A("Settings", "सेटिंग")) + '</h2><button type="button" id="dgSetClose" aria-label="'
      + escA(A("Close settings", "सेटिंग बंद करें")) + '">✕</button></div>'
      + '<div id="dgSettingsBody"></div></div>';
    document.body.appendChild(settingsEl);
    settingsEl.addEventListener("click", function (e) {
      if (e.target === settingsEl) closeSettings();
      var btn = e.target.closest ? e.target.closest("[data-set]") : null;
      if (btn) handleSetting(btn.getAttribute("data-set"), btn.getAttribute("data-val"), btn);
    });
    document.getElementById("dgSetClose").addEventListener("click", closeSettings);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && settingsEl && !settingsEl.hidden) closeSettings();
    });
    return settingsEl;
  }
  function openSettings() {
    if (!window.dgAppMode) return;
    buildSettings();
    renderSettings();
    settingsEl.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeSettings() {
    if (!settingsEl) return;
    settingsEl.hidden = true;
    document.body.style.overflow = "";
  }
  window.dgOpenSettings = openSettings;
  function mountSettingsEntries() {
    if (!window.dgAppMode) return;
    var header = document.getElementById("siteHeader");
    if (header && !document.getElementById("dgGearBtn")) {
      var gear = document.createElement("button");
      gear.type = "button"; gear.id = "dgGearBtn";
      gear.setAttribute("aria-label", A("Settings", "सेटिंग"));
      gear.innerHTML = ICON.gear;
      gear.addEventListener("click", openSettings);
      header.appendChild(gear);
    }
    var panel = document.querySelector("#dgMoreSheet .dgMorePanel");
    if (panel && !document.getElementById("dgMoreSettings")) {
      var row = document.createElement("button");
      row.type = "button"; row.id = "dgMoreSettings"; row.className = "dgMoreSetRow";
      row.innerHTML = ICON.gear + "<span>" + escA(A("Settings", "सेटिंग")) + "</span>"
        + '<span class="dgChev">›</span>';
      row.addEventListener("click", function () {
        var sheet = document.getElementById("dgMoreSheet");
        if (sheet) sheet.classList.remove("open");
        openSettings();
      });
      var grid = document.getElementById("dgMoreGrid");
      if (grid && grid.parentNode === panel) panel.insertBefore(row, grid);
      else panel.appendChild(row);
    }
  }

  /* ================= login / register (Supabase) ================= */
  var SB_URL = "https://hbridtxnzthyfxbyxeod.supabase.co";
  var SB_KEY = "sb_publishable__ebkiWjIMqaBg0EaAlpNYw_K5KHsESR";
  var AUTH_KEY = "dgAuthSessionV1";
  function authSession() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch (e) { return null; }
  }
  function saveAuth(s) {
    try {
      if (s) localStorage.setItem(AUTH_KEY, JSON.stringify(s));
      else localStorage.removeItem(AUTH_KEY);
    } catch (e) {}
    renderAuthBtn();
  }
  function sbFetch(path, opts) {
    opts = opts || {};
    opts.headers = Object.assign({ apikey: SB_KEY, "Content-Type": "application/json" }, opts.headers || {});
    return fetch(SB_URL + path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (!r.ok) {
          var msg = (data && (data.msg || data.message || data.error_description || data.error)) || ("HTTP " + r.status);
          throw new Error(msg);
        }
        return data;
      });
    });
  }
  function renderAuthBtn() {
    var btn = document.getElementById("dgAuthBtn");
    if (!btn) return;
    var s = authSession();
    var email = s && s.user && s.user.email;
    btn.textContent = email ? email.split("@")[0]
      : (window.innerWidth && window.innerWidth < 640 ? A("Login", "लॉगिन") : A("Login / Register", "लॉगिन / रजिस्टर"));
    btn.setAttribute("aria-label", email
      ? A("Account", "खाता") + ": " + email
      : A("Login or Register", "लॉगिन या रजिस्टर करें"));
  }
  var authEl = null, authMode = "login";
  function buildAuth() {
    if (authEl) return authEl;
    authEl = document.createElement("div");
    authEl.id = "dgAuth";
    authEl.setAttribute("role", "dialog");
    authEl.setAttribute("aria-modal", "true");
    authEl.setAttribute("aria-label", A("Login or Register", "लॉगिन या रजिस्टर करें"));
    authEl.hidden = true;
    document.body.appendChild(authEl);
    authEl.addEventListener("click", function (e) { if (e.target === authEl) closeAuth(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && authEl && !authEl.hidden) closeAuth();
    });
    return authEl;
  }
  function renderAuth() {
    buildAuth();
    var s = authSession();
    var email = s && s.user && s.user.email;
    if (email) {
      authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
        + escA(A("Close", "बंद करें")) + '">✕</button><h2>' + escA(A("Your account", "आपका खाता")) + "</h2>"
        + '<p class="dgAuthNote">' + escA(A("Logged in as", "लॉगिन है")) + " <b>" + escA(email) + "</b></p>"
        + '<p class="dgAuthNote">' + escA(A("Reading stays open for everyone, with or without an account.",
          "पढ़ना सबके लिए खुला है, खाते के साथ या बिना।")) + "</p>"
        + '<button type="button" class="dgAuthSubmit" id="dgAuthLogout">'
        + escA(A("Log out", "लॉग आउट")) + "</button></div>";
      authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
      document.getElementById("dgAuthLogout").addEventListener("click", function () {
        var sess = authSession();
        var done = function () { saveAuth(null); closeAuth(); toast(A("Logged out.", "लॉग आउट हो गया।")); };
        if (sess && sess.access_token) {
          sbFetch("/auth/v1/logout", { method: "POST",
            headers: { Authorization: "Bearer " + sess.access_token } }).then(done).catch(done);
        } else done();
      });
      return;
    }
    var login = authMode === "login";
    authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
      + escA(A("Close", "बंद करें")) + '">✕</button><h2>'
      + escA(login ? A("Login", "लॉगिन") : A("Register", "रजिस्टर")) + "</h2>"
      + '<div class="dgSeg dgAuthTabs" role="group">'
      + '<button type="button" class="' + (login ? "on" : "") + '" data-auth-tab="login">'
      + escA(A("Login", "लॉगिन")) + '</button><button type="button" class="' + (login ? "" : "on")
      + '" data-auth-tab="register">' + escA(A("Register", "रजिस्टर")) + "</button></div>"
      + '<form id="dgAuthForm"><label>' + escA(A("Email", "ईमेल"))
      + '<input type="email" id="dgAuthEmail" required autocomplete="email" inputmode="email"></label>'
      + "<label>" + escA(A("Password", "पासवर्ड"))
      + '<input type="password" id="dgAuthPass" required minlength="6" autocomplete="'
      + (login ? "current-password" : "new-password") + '"></label>'
      + '<p class="dgAuthMsg" id="dgAuthMsg" role="status"></p>'
      + '<button type="submit" class="dgAuthSubmit" id="dgAuthSubmit">'
      + escA(login ? A("Login", "लॉगिन") : A("Create account", "खाता बनाएँ")) + "</button></form>"
      + (login ? '<button type="button" class="dgAuthLink" id="dgAuthForgot">'
          + escA(A("Forgot password?", "पासवर्ड भूल गए?")) + "</button>" : "")
      + '<p class="dgAuthNote">' + escA(A("Reading stays open for everyone — an account is only for your own saved place across devices.",
        "पढ़ना सबके लिए खुला है — खाता केवल आपके अपने सहेजे स्थान हेतु है।")) + "</p></div>";
    authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
    authEl.querySelectorAll("[data-auth-tab]").forEach(function (b) {
      b.addEventListener("click", function () { authMode = b.dataset.authTab; renderAuth(); });
    });
    var forgot = document.getElementById("dgAuthForgot");
    if (forgot) forgot.addEventListener("click", function () {
      var em = document.getElementById("dgAuthEmail").value.trim();
      var msg = document.getElementById("dgAuthMsg");
      if (!em) { msg.textContent = A("Enter your email first.", "पहले अपना ईमेल लिखें।"); return; }
      sbFetch("/auth/v1/recover", { method: "POST", body: JSON.stringify({ email: em }) })
        .then(function () { msg.textContent = A("Password reset email sent — check your inbox.", "पासवर्ड रीसेट ईमेल भेजा गया — इनबॉक्स देखें।"); })
        .catch(function (err) { msg.textContent = err.message; });
    });
    document.getElementById("dgAuthForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var em = document.getElementById("dgAuthEmail").value.trim();
      var pw = document.getElementById("dgAuthPass").value;
      var msg = document.getElementById("dgAuthMsg");
      var submit = document.getElementById("dgAuthSubmit");
      submit.disabled = true;
      msg.textContent = A("Please wait…", "कृपया प्रतीक्षा करें…");
      var req = login
        ? sbFetch("/auth/v1/token?grant_type=password", { method: "POST",
            body: JSON.stringify({ email: em, password: pw }) })
        : sbFetch("/auth/v1/signup", { method: "POST",
            body: JSON.stringify({ email: em, password: pw }) });
      req.then(function (data) {
        submit.disabled = false;
        if (data && data.access_token) {
          saveAuth(data);
          closeAuth();
          toast(A("Welcome to The Divine Gurukul.", "द डिवाइन गुरुकुल में स्वागत है।"));
        } else {
          authMode = "login";
          renderAuth();
          var m2 = document.getElementById("dgAuthMsg");
          if (m2) m2.textContent = A(
            "Account created — please confirm your email from the link we sent, then log in.",
            "खाता बन गया — भेजे गए लिंक से ईमेल पुष्टि करें, फिर लॉगिन करें।");
          var emEl = document.getElementById("dgAuthEmail");
          if (emEl) emEl.value = em;
        }
      }).catch(function (err) {
        submit.disabled = false;
        msg.textContent = err.message || A("Something went wrong. Please try again.",
          "कुछ गलत हुआ। कृपया फिर प्रयास करें।");
      });
    });
  }
  function openAuth() {
    renderAuth();
    authEl.hidden = false;
    document.body.style.overflow = "hidden";
    var em = document.getElementById("dgAuthEmail");
    if (em) setTimeout(function () { em.focus(); }, 60);
  }
  function closeAuth() {
    if (!authEl) return;
    authEl.hidden = true;
    document.body.style.overflow = "";
  }
  window.dgOpenAuth = openAuth;
  /* Email-confirmation links return with tokens in the hash: accept the
     session quietly (no card opens), then clean the URL for routing. */
  (function acceptAuthHash() {
    var h = window.location.hash || "";
    if (h.indexOf("access_token=") < 0) return;
    try {
      var params = new URLSearchParams(h.slice(1));
      var token = params.get("access_token");
      if (!token) return;
      sbFetch("/auth/v1/user", { headers: { Authorization: "Bearer " + token } })
        .then(function (user) {
          saveAuth({ access_token: token, refresh_token: params.get("refresh_token"),
                     token_type: "bearer", user: user });
          toast(A("Email confirmed — you are logged in.", "ईमेल पुष्टि हो गई — आप लॉगिन हैं।"));
        }).catch(function () {});
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {}
  })();

  /* ================= boot / language ================= */
  function boot81() {
    mountPartners();
    mountHome();
    mountSettingsEntries();
    renderAuthBtn();
    var authBtn = document.getElementById("dgAuthBtn");
    if (authBtn && !authBtn.dataset.wired) {
      authBtn.dataset.wired = "1";
      authBtn.addEventListener("click", openAuth);
    }
    /* Daily Wisdom notification once a day, on app open. */
    if (window.dgAppMode && settings.notifWisdom
        && settings.notifLast !== new Date().toDateString()
        && "Notification" in window && Notification.permission === "granted") {
      setTimeout(showWisdomNotification, 2500);
    }
  }
  boot81();
  var authResizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(authResizeTimer);
    authResizeTimer = setTimeout(renderAuthBtn, 180);
  });
  /* Home layers re-render on navigation/language: keep PW blocks mounted. */
  var homeTimer = null;
  if (window.MutationObserver) {
    new MutationObserver(function () {
      clearTimeout(homeTimer);
      homeTimer = setTimeout(function () { mountHome(); mountSettingsEntries(); }, 160);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (typeof applyLang === "function") {
    var _applyLang81 = applyLang;
    window.applyLang = function (code) {
      var out = _applyLang81.apply(this, arguments);
      setTimeout(function () {
        refreshHome(); mountPartners(); renderAuthBtn();
        var gear = document.getElementById("dgGearBtn");
        if (gear) gear.setAttribute("aria-label", A("Settings", "सेटिंग"));
        var row = document.getElementById("dgMoreSettings");
        if (row) row.querySelector("span").textContent = A("Settings", "सेटिंग");
        if (settingsEl && !settingsEl.hidden) renderSettings();
      }, 80);
      return out;
    };
  }
})();
