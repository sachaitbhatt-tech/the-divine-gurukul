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
    flipkart: { name: "Flipkart", url: "https://fktr.in/lme5xcx",
      en: "Books, yoga essentials and puja items from India's large online marketplace.",
      hi: "भारत के बड़े ऑनलाइन बाज़ार से पुस्तकें, योग आवश्यक वस्तुएँ व पूजा सामग्री।",
      buyEn: "Buy on Flipkart ↗", buyHi: "फ्लिपकार्ट पर खरीदें ↗" },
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
  /* Store honesty (Sachait, 2026-12-15): category-based partner guessing
     on product cards is removed. A product shows only when genuinely
     available with a verified product-level link (chunk-05 dgSellable),
     and its Buy button is rendered directly from that link. */
  function partnerCard(key) {
    var x = PARTNERS[key];
    return '<article class="dgPartnerCard"><h3>' + escA(x.name) + "</h3><p>"
      + escA(A(x.en, x.hi)) + '</p><a class="dgPartnerBtn" href="' + x.url
      + '" target="_blank" rel="sponsored nofollow noopener">' + escA(A(x.buyEn, x.buyHi)) + "</a></article>";
  }
  function mountPartners() {
    var store = document.getElementById("store");
    if (store && !document.getElementById("dgPartners")) {
      var sec = document.createElement("div");
      sec.id = "dgPartners"; sec.className = "dgPartners";
      sec.setAttribute("role", "region");
      sec.setAttribute("aria-label", A("Trusted partners", "विश्वसनीय साझेदार"));
      var anchor = document.getElementById("storeNote");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
      else store.appendChild(sec);
    }
    var box = document.getElementById("dgPartners");
    if (box) {
      box.innerHTML = "<h3>" + escA(A("Trusted partners", "विश्वसनीय साझेदार")) + "</h3>"
        + '<div class="dgPartnerGrid">' + partnerCard("flipkart") + partnerCard("kerala") + partnerCard("puja") + partnerCard("soul") + "</div>"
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
    /* Store note: only genuinely available products are shown. */
    var note = document.getElementById("storeNote");
    if (note) {
      var anySellable = (typeof PRODUCTS !== "undefined" && typeof dgSellable === "function")
        ? PRODUCTS.some(dgSellable) : false;
      note.textContent = anySellable ? A(
        "Only genuinely available products are shown here, each with a verified link. Add items to your cart, then confirm your order on each partner's site at payment time — ordering, payment and delivery happen there. Prices here are indicative; the final price is on the partner's site. We may earn a small commission at no extra cost to you, and the price you pay stays the same.",
        "यहाँ केवल वास्तव में उपलब्ध उत्पाद दिखाए जाते हैं, प्रत्येक सत्यापित लिंक के साथ। वस्तुएँ कार्ट में जोड़ें, फिर भुगतान के समय प्रत्येक साझेदार की साइट पर ऑर्डर की पुष्टि करें — ऑर्डर, भुगतान व डिलीवरी वहीं होती है। यहाँ के मूल्य सांकेतिक हैं; अंतिम मूल्य साझेदार की साइट पर है। आपको बिना अतिरिक्त मूल्य के हमें छोटा कमीशन मिल सकता है, और आपका मूल्य वही रहता है।")
      : A(
        "Only genuinely available products are shown here. Products are being added one by one with verified links; until then, shop directly with our trusted partners below. Ordering, payment and delivery happen on the partner's site — the price you pay there stays the same, and we may earn a small commission at no extra cost to you.",
        "यहाँ केवल वास्तव में उपलब्ध उत्पाद दिखाए जाते हैं। सत्यापित लिंक के साथ उत्पाद एक-एक करके जोड़े जा रहे हैं; तब तक नीचे हमारे विश्वसनीय साझेदारों से सीधे खरीदें। ऑर्डर, भुगतान व डिलीवरी साझेदार की साइट पर होती है — वहाँ आपका मूल्य वही रहता है, और आपको बिना किसी अतिरिक्त मूल्य के हमें छोटा कमीशन मिल सकता है।");
    }
  }
  if (typeof renderStore === "function") {
    var _rs81 = renderStore;
    window.renderStore = function () { _rs81(); try { mountPartners(); } catch (e) {} };
  }

  /* ================= PW-style homepage ================= */
  var SLIDES = [
    { img: "assets/slide-gita.webp?v=20261217z52", alt: "Krishna teaching Arjuna, with their chariot, white horses and armies behind",
      hEn: "Read the Bhagavad Gita, verse by verse", hHi: "भगवद्गीता पढ़ें, श्लोक दर श्लोक",
      sEn: "Sanskrit, transliteration and meaning — free to read, in your language.",
      sHi: "संस्कृत, लिप्यंतरण व अर्थ — आपकी भाषा में, मुफ़्त पढ़ने हेतु।",
      bEn: "Open the Books", bHi: "किताबें खोलें", href: "#books" },
    { img: "assets/slide-lectures.webp?v=20261217z52", alt: "A guru teaching students under a banyan tree at a forest gurukul",
      hEn: "Lectures that explain, in your language", hHi: "आपकी भाषा में समझाने वाले व्याख्यान",
      sEn: "Watch with clear narration, or read the transcript at your pace.",
      sHi: "स्पष्ट वाचन के साथ देखें, या अपनी गति से पढ़ें।",
      bEn: "Watch Lectures", bHi: "व्याख्यान देखें", href: "#lectures" },
    { img: "assets/slide-pathshala.webp?v=20261217z52", alt: "Students with books arriving at the gurukul pathshala at sunrise",
      hEn: "Pathshala — learn in a proper order", hHi: "पाठशाला — सही क्रम में सीखें",
      sEn: "Annual batches, courses, live classes, study material and tests.",
      sHi: "वार्षिक बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।",
      bEn: "Enter Pathshala", bHi: "पाठशाला में प्रवेश करें", href: "#adhyayan" },
    { img: "assets/slide-store.webp?v=20261217z52", alt: "Ayurvedic herbs, tulsi and brass bowls with a lit diya",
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
            + '<img src="' + s.img + '" srcset="' + s.img.replace('.webp?', '-768.webp?') + ' 800w, ' + s.img + ' 1600w" sizes="100vw" alt="' + escA(s.alt) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">'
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
      /* fade: exactly one slide visible, no overlapping text */
      track.style.transform = "";
      dots.forEach(function (d, j) { d.classList.toggle("on", j === idx); });
      slides.forEach(function (sl, j) {
        var on = j === idx;
        sl.classList.toggle("active", on);
        sl.setAttribute("aria-hidden", String(!on));
        var link = sl.querySelector(".dgCarBtn");
        if (link) link.tabIndex = on ? 0 : -1;
      });
    }
    var paused = false;
    function auto() {
      clearInterval(timer);
      if (!reduced && !paused) timer = setInterval(function () {
        if (!document.hidden) go(idx + 1);
      }, 5200);
    }
    function setPaused(v) { paused = v; auto(); }
    root.addEventListener("mouseenter", function () { setPaused(true); });
    root.addEventListener("mouseleave", function () { setPaused(false); });
    root.addEventListener("focusin", function () { setPaused(true); });
    root.addEventListener("focusout", function () { setPaused(false); });
    root.querySelector(".dgCarPrev").addEventListener("click", function () { go(idx - 1); auto(); });
    root.querySelector(".dgCarNext").addEventListener("click", function () { go(idx + 1); auto(); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { go(parseInt(d.dataset.slide, 10) || 0); auto(); });
    });
    var startX = null;
    root.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; setPaused(true); }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
      startX = null; setPaused(false);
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
    document.querySelectorAll(".readTools button").forEach(function (b) {
      var d = +b.getAttribute("data-font");
      b.classList.toggle("on", (d === 0 && settings.readScale === 1) ||
        (d < 0 && settings.readScale < 1) || (d > 0 && settings.readScale > 1));
    });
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
      + libRows
      + linkRow(ICON.shield, A("Sync across devices", "सभी डिवाइस पर सिंक"),
          A("Bookmarks & Continue Reading with your account", "खाते के साथ बुकमार्क व Continue Reading"),
          null, "syncAccount")
      + "</div>";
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
      + linkRow(ICON.shield, A("Privacy Policy", "गोपनीयता नीति"), "", "/privacy")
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
    else if (attr === "syncAccount") {
      closeSettings();
      dgRequireLogin("sync", function () {
        toast(A("You are logged in — your library stays with your account.",
                "आप लॉगिन हैं — आपका पुस्तकालय आपके खाते के साथ रहता है।"));
      });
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
          var err = new Error(msg); err.status = r.status;
          err.code = (data && (data.error_code || data.code)) || "";
          throw err;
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
  var authEl = null, authMode = "login", authReturn = "", authBusy = false;
  var otpCtx = null, otpTimer = null; /* {email,type:signup|email|recovery} */
  var authReasonKey = "", authPending = null;
  /* Sachait, 2026-12-16: login is asked ONLY at these five actions.
     Reading is always free; opening a book never shows a wall. */
  var AUTH_REASONS = {
    "download-pack": ["Login to get unlimited downloads for just ₹10 — credited to your account, so they stay yours on every device. Reading is always free.",
                      "सिर्फ़ ₹10 में असीमित डाउनलोड हेतु लॉगिन करें — आपके खाते में जमा होंगे, ताकि हर डिवाइस पर आपके रहें। पढ़ना हमेशा मुफ़्त है।"],
    "sync": ["Login to keep your bookmarks and Continue Reading on all your devices. On this device they already work without login, and reading is always free.",
             "अपने बुकमार्क व Continue Reading सभी डिवाइस पर रखने हेतु लॉगिन करें। इस डिवाइस पर ये बिना लॉगिन भी चलते हैं, और पढ़ना हमेशा मुफ़्त है।"],
    "course": ["Login to save your course progress and test results in your account. Reading and lectures stay free without login.",
               "अपनी कोर्स प्रगति व परीक्षा परिणाम खाते में सहेजने हेतु लॉगिन करें। पढ़ना व व्याख्यान बिना लॉगिन मुफ़्त रहते हैं।"],
    "vamsha": ["Your Vamsha family tree is private, so login is needed to open it. Everything else — reading included — stays free without login.",
               "आपका वंश-वृक्ष निजी है, इसलिए उसे खोलने हेतु लॉगिन चाहिए। बाकी सब — पढ़ना सहित — बिना लॉगिन मुफ़्त रहता है।"],
    "daan": ["Login so your Daan receipt can be saved to your account and sent to you. Reading is always free.",
             "लॉगिन करें ताकि आपकी दान-रसीद खाते में सहेजी व आपको भेजी जा सके। पढ़ना हमेशा मुफ़्त है।"]
  };
  function dgRequireLogin(reasonKey, after) {
    var sess = authSession();
    if (sess && sess.user && sess.user.email) { if (after) after(); return true; }
    authPending = after || null;
    authMode = "login";
    openAuth(reasonKey);
    return false;
  }
  window.dgRequireLogin = dgRequireLogin;
  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3.2"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16"/><path d="M9.9 6.2A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 3.5M6 8.5A16.4 16.4 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.3 3.3-.7"/><path d="M9.9 9.9a3.2 3.2 0 0 0 4.2 4.2"/></svg>';
  function authHead(subEn, subHi) {
    return '<div class="dgAuthHead"><img class="dgAuthLogo" src="/icons/logo-96-v4.webp" alt="" aria-hidden="true" onerror="this.outerHTML=\'<span class=&quot;dgAuthOm&quot; aria-hidden=&quot;true&quot;>ॐ</span>\'">'
      + '<div><p class="dgAuthBrand">The Divine Gurukul</p>'
      + '<p class="dgAuthSub">' + escA(A(subEn, subHi)) + "</p></div></div>";
  }
  var GOOGLE_G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.6 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
  /* Sachait, 2026-12-17: Resend-style "Already have an account? Log in"
     line under the heading + Continue with Google on both boxes. */
  function authSwitchGoogle(login) {
    return '<p class="dgAuthSwitch">' + escA(login
        ? A("New to The Divine Gurukul?", "द डिवाइन गुरुकुल में नए हैं?")
        : A("Already have an account?", "पहले से खाता है?"))
      + ' <button type="button" id="dgAuthSwitch">'
      + escA(login ? A("Create account", "खाता बनाएँ") : A("Log in", "लॉगिन करें"))
      + "</button></p>"
      + '<button type="button" class="dgAuthGoogle" id="dgAuthGoogle">' + GOOGLE_G
      + escA(A("Continue with Google", "Google से जारी रखें")) + "</button>"
      + '<div class="dgAuthOr" aria-hidden="true"><span>' + escA(A("or", "या")) + "</span></div>";
  }
  function googleNotReady() {
    setAuthMsg(A("Google login is coming soon — please log in with your email for now.",
                 "Google लॉगिन जल्द आ रहा है — कृपया अभी ईमेल से लॉगिन करें।"), "info");
  }
  function signInWithGoogle(btn) {
    if (authBusy) return;
    authBusy = true; btn.disabled = true;
    setAuthMsg(A("Connecting to Google…", "Google से जोड़ा जा रहा है…"), "info");
    /* Check first: if the Google provider is not enabled in Supabase yet,
       say so honestly instead of stranding the seeker on an error page. */
    sbFetch("/auth/v1/settings", { method: "GET" }).then(function (cfg) {
      if (!cfg || !cfg.external || !cfg.external.google) {
        authBusy = false; btn.disabled = false; googleNotReady(); return;
      }
      var ret = authReturn || location.pathname;
      try { sessionStorage.setItem("dgAuthReturnV1", ret); } catch (e) {}
      var retPath = ret.split("#")[0] || "/";
      /* signInWithOAuth({provider:"google", redirectTo: origin + return path}) */
      location.assign(SB_URL + "/auth/v1/authorize?provider=google&redirect_to="
        + encodeURIComponent(location.origin + retPath));
    }).catch(function () {
      authBusy = false; btn.disabled = false; googleNotReady();
    });
  }
  function setAuthMsg(text, kind) {
    var msg = document.getElementById("dgAuthMsg");
    if (!msg) return;
    msg.textContent = text || "";
    msg.className = "dgAuthMsg" + (kind ? " dgAuthMsg-" + kind : "");
    msg.hidden = !text;
  }
  function friendlyAuthError(err, login) {
    var m = String((err && err.message) || "").toLowerCase();
    var code = String((err && err.code) || "").toLowerCase();
    if (m.indexOf("invalid login credentials") >= 0 || code === "invalid_credentials")
      return A("That email and password do not match. Please check and try again — or use “Forgot password?” below.",
               "यह ईमेल व पासवर्ड मेल नहीं खाते। जाँचकर फिर प्रयास करें — या नीचे “पासवर्ड भूल गए?” चुनें।");
    if (m.indexOf("already registered") >= 0 || m.indexOf("already exists") >= 0 || code === "user_already_exists")
      return A("This email is already registered. Please log in instead — or use “Forgot password?” if you do not remember it.",
               "यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें — पासवर्ड याद न हो तो “पासवर्ड भूल गए?” चुनें।");
    if (m.indexOf("password") >= 0 && (m.indexOf("least") >= 0 || m.indexOf("weak") >= 0 || m.indexOf("short") >= 0))
      return A("Please choose a stronger password — at least 6 characters, with letters and numbers.",
               "कृपया मज़बूत पासवर्ड चुनें — कम से कम 6 अक्षर, अक्षरों व अंकों के साथ।");
    if (m.indexOf("email not confirmed") >= 0 || code === "email_not_confirmed")
      return A("Please confirm your email first — open the confirmation link we sent to your inbox, then log in.",
               "कृपया पहले ईमेल पुष्टि करें — इनबॉक्स में भेजा पुष्टि लिंक खोलें, फिर लॉगिन करें।");
    if (m.indexOf("invalid email") >= 0 || m.indexOf("unable to validate email") >= 0)
      return A("That email address does not look right. Please check it and try again.",
               "यह ईमेल पता सही नहीं लगता। जाँचकर फिर प्रयास करें।");
    if (m.indexOf("rate limit") >= 0 || (err && err.status === 429))
      return A("Too many attempts just now. Please wait a minute and try again.",
               "अभी बहुत अधिक प्रयास हुए हैं। कृपया एक मिनट प्रतीक्षा करके फिर प्रयास करें।");
    if (m.indexOf("failed to fetch") >= 0 || m.indexOf("network") >= 0)
      return A("No connection right now. Please check your internet and try again.",
               "अभी कनेक्शन नहीं है। कृपया इंटरनेट जाँचकर फिर प्रयास करें।");
    if (m.indexOf("otp") >= 0 || m.indexOf("token has expired") >= 0 || code.indexOf("otp") >= 0)
      return A("That OTP is wrong or has expired. Please check the latest code in your email, or tap Resend OTP.",
               "यह OTP गलत है या समाप्त हो गया है। ईमेल का सबसे नया कोड देखें, या OTP फिर भेजें दबाएँ।");
    if (m.indexOf("signups not allowed") >= 0)
      return A("New registrations are paused right now. Please try again later.",
               "नए पंजीकरण अभी रुके हैं। कृपया बाद में प्रयास करें।");
    return (err && err.message) || A("Something went wrong. Please try again.",
      "कुछ गलत हुआ। कृपया फिर प्रयास करें।");
  }
  function passStrength(pw) {
    var score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score; /* 0..5 */
  }
  function buildAuth() {
    if (authEl) return authEl;
    authEl = document.createElement("div");
    authEl.id = "dgAuth";
    authEl.setAttribute("role", "dialog");
    authEl.setAttribute("aria-modal", "true");
    authEl.setAttribute("aria-label", A("Login or Register", "लॉगिन या रजिस्टर करें"));
    authEl.hidden = true;
    document.body.appendChild(authEl);
    authEl.addEventListener("click", function (e) { if (e.target === authEl && !authBusy) closeAuth(); });
    document.addEventListener("keydown", function (e) {
      if (!authEl || authEl.hidden) return;
      if (e.key === "Escape" && !authBusy) closeAuth();
      if (e.key === "Tab") { /* keep focus inside the card */
        var f = authEl.querySelectorAll("button:not([disabled]), input:not([disabled]), a[href]");
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    return authEl;
  }

  function injectAuthCss() {
    if (document.getElementById("dgAuthOtpCss")) return;
    var st = document.createElement("style"); st.id = "dgAuthOtpCss";
    st.textContent = ".dgAuthLogo{flex:none;width:52px;height:52px;border-radius:50%;object-fit:cover;border:1.5px solid #c5a15a;background:#173d2c}"
      + ".dgOtpBoxes{display:flex;gap:8px;justify-content:space-between;margin:4px 0 16px}"
      + ".dgOtpBoxes input{flex:1;min-width:0;height:58px;text-align:center;font:800 1.45rem Inter,system-ui,sans-serif;padding:0}"
      + ".dgAuthBack{background:none;border:0;color:#9a6a1f;font-weight:700;cursor:pointer;padding:8px 4px;min-height:44px;font-size:.94rem}"
      + ".dgAuthCenter{text-align:center}.dgAuthRow2{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}"
      + ".dgAuthSwitch{text-align:center;color:var(--muted);font-size:.94rem;margin:-8px 0 16px}"
      + ".dgAuthSwitch button{background:none;border:0;color:#9a6a1f;font:700 .94rem Inter,system-ui,sans-serif;cursor:pointer;padding:6px 2px;min-height:36px}"
      + ".dgAuthSwitch button:hover{text-decoration:underline}"
      + ".dgAuthGoogle{width:100%;min-height:52px;display:flex;align-items:center;justify-content:center;gap:11px;background:#fff;color:#1f1f1f;border:1.5px solid #dadce0;border-radius:999px;font:700 .98rem Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(23,61,44,.10)}"
      + ".dgAuthGoogle:hover{background:#f8f9fa;border-color:#c5a15a}"
      + ".dgAuthGoogle[disabled]{opacity:.6;cursor:wait}"
      + ".dgAuthGoogle svg{width:20px;height:20px;flex:none}"
      + ".dgAuthOr{display:flex;align-items:center;gap:14px;color:var(--muted);font-size:.88rem;margin:16px 0}"
      + ".dgAuthOr:before,.dgAuthOr:after{content:'';flex:1;border-top:1px solid #c5a15a55}"
      + "@media(max-width:640px){.dgAuthLogo{width:46px;height:46px}.dgOtpBoxes{gap:6px}.dgOtpBoxes input{height:52px;font-size:1.25rem}}";
    document.head.appendChild(st);
  }
  function finishLogin(data, welcomeEn, welcomeHi) {
    saveAuth(data); closeAuth();
    if (authReturn && (location.pathname + location.hash) !== authReturn && authReturn.charAt(0) === "/") {
      history.replaceState(null, "", authReturn);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
    var pending = authPending; authPending = null; authReasonKey = ""; otpCtx = null;
    if (pending) setTimeout(pending, 80);
    var nm = data.user && data.user.user_metadata && data.user.user_metadata.full_name;
    toast(nm ? A("Welcome, " + nm + ".", "स्वागत है, " + nm + "।")
             : A(welcomeEn || "Welcome to The Divine Gurukul.", welcomeHi || "द डिवाइन गुरुकुल में स्वागत है।"));
  }
  function sendOtp(email, type) {
    if (type === "signup") return sbFetch("/auth/v1/resend", { method: "POST",
      body: JSON.stringify({ type: "signup", email: email }) });
    if (type === "recovery") return sbFetch("/auth/v1/recover?redirect_to="
      + encodeURIComponent(location.origin + location.pathname),
      { method: "POST", body: JSON.stringify({ email: email }) });
    return sbFetch("/auth/v1/otp", { method: "POST",
      body: JSON.stringify({ email: email, create_user: false }) });
  }
  function renderOtp() {
    buildAuth(); injectAuthCss();
    var em = otpCtx.email;
    var title = otpCtx.type === "recovery" ? ["Reset your password", "पासवर्ड रीसेट करें"]
      : otpCtx.type === "signup" ? ["Verify your email", "ईमेल सत्यापित करें"]
      : ["Login with OTP", "OTP से लॉगिन"];
    authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
      + escA(A("Close", "बंद करें")) + '">✕</button>'
      + authHead(title[0], title[1])
      + '<p class="dgAuthReason">' + escA(A(
          "We sent a 6-digit OTP to " + em + ". Enter it below — it expires soon. Check spam if you do not see it.",
          em + " पर 6 अंकों का OTP भेजा गया है। नीचे लिखें — यह शीघ्र समाप्त होता है। न दिखे तो स्पैम देखें।")) + "</p>"
      + '<form id="dgOtpForm" novalidate><div class="dgOtpBoxes" id="dgOtpBoxes">'
      + [0,1,2,3,4,5].map(function (i) {
          return '<input type="text" inputmode="numeric" autocomplete="'
            + (i === 0 ? "one-time-code" : "off") + '" maxlength="1" pattern="[0-9]" aria-label="OTP '
            + (i + 1) + '">';
        }).join("") + "</div>"
      + '<p class="dgAuthMsg" id="dgAuthMsg" role="status" aria-live="polite" hidden></p>'
      + '<button type="submit" class="dgAuthSubmit" id="dgOtpSubmit">'
      + escA(A("Verify OTP", "OTP सत्यापित करें")) + "</button></form>"
      + '<div class="dgAuthRow2"><button type="button" class="dgAuthBack" id="dgOtpBack">← '
      + escA(A("Back", "वापस")) + '</button>'
      + '<button type="button" class="dgAuthLink" id="dgOtpResend" disabled></button></div></div>';
    authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
    document.getElementById("dgOtpBack").addEventListener("click", function () {
      clearInterval(otpTimer); authMode = "login"; renderAuth(em);
    });
    var boxes = Array.prototype.slice.call(document.querySelectorAll("#dgOtpBoxes input"));
    boxes.forEach(function (b, i) {
      b.addEventListener("input", function () {
        b.value = b.value.replace(/\D/g, "").slice(-1);
        if (b.value && i < 5) boxes[i + 1].focus();
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !b.value && i > 0) boxes[i - 1].focus();
      });
      b.addEventListener("paste", function (e) {
        e.preventDefault();
        var t = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/\D/g, "").slice(0, 6);
        t.split("").forEach(function (d, j) { if (boxes[j]) boxes[j].value = d; });
        if (t.length) boxes[Math.min(t.length, 5)].focus();
      });
    });
    setTimeout(function () { boxes[0].focus(); }, 60);
    var resend = document.getElementById("dgOtpResend"), left = 45;
    function tick() {
      if (!document.body.contains(resend)) { clearInterval(otpTimer); return; }
      if (left > 0) {
        resend.disabled = true;
        resend.textContent = A("Resend OTP in " + left + "s", left + " सेकंड में OTP फिर भेजें");
        left--;
      } else {
        clearInterval(otpTimer); resend.disabled = false;
        resend.textContent = A("Resend OTP", "OTP फिर भेजें");
      }
    }
    clearInterval(otpTimer); tick(); otpTimer = setInterval(tick, 1000);
    resend.addEventListener("click", function () {
      if (authBusy) return; authBusy = true; resend.disabled = true;
      setAuthMsg(A("Sending a new OTP…", "नया OTP भेजा जा रहा है…"), "info");
      sendOtp(em, otpCtx.type).then(function () {
        setAuthMsg(A("New OTP sent to " + em + ".", em + " पर नया OTP भेजा गया।"), "success");
        left = 45; clearInterval(otpTimer); tick(); otpTimer = setInterval(tick, 1000);
      }).catch(function (err) {
        setAuthMsg(friendlyAuthError(err, true), "error"); resend.disabled = false;
      }).then(function () { authBusy = false; });
    });
    document.getElementById("dgOtpForm").addEventListener("submit", function (e) {
      e.preventDefault(); if (authBusy) return;
      var code = boxes.map(function (b) { return b.value; }).join("");
      if (code.length !== 6) {
        setAuthMsg(A("Please enter the full 6-digit OTP.", "कृपया पूरा 6 अंकों का OTP लिखें।"), "error");
        boxes[code.length].focus(); return;
      }
      var submit = document.getElementById("dgOtpSubmit"), label = submit.textContent;
      authBusy = true; submit.disabled = true;
      submit.innerHTML = '<span class="dgAuthSpin" aria-hidden="true"></span>'
        + escA(A("Verifying…", "सत्यापित हो रहा है…"));
      setAuthMsg("", "");
      sbFetch("/auth/v1/verify", { method: "POST",
        body: JSON.stringify({ type: otpCtx.type, email: em, token: code }) })
      .then(function (data) {
        authBusy = false; clearInterval(otpTimer);
        if (otpCtx.type === "recovery") { saveAuth(data); renderNewPass(); return; }
        finishLogin(data);
      }).catch(function (err) {
        authBusy = false; submit.disabled = false; submit.textContent = label;
        setAuthMsg(friendlyAuthError(err, true), "error");
        boxes.forEach(function (b) { b.value = ""; }); boxes[0].focus();
      });
    });
  }
  function renderForgot(keepEmail) {
    buildAuth(); injectAuthCss();
    authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
      + escA(A("Close", "बंद करें")) + '">✕</button>'
      + authHead("Forgot password?", "पासवर्ड भूल गए?")
      + '<p class="dgAuthReason">' + escA(A(
          "Enter your email — we will send a 6-digit OTP. Enter the OTP, then set a new password.",
          "अपना ईमेल लिखें — 6 अंकों का OTP भेजेंगे। OTP लिखकर नया पासवर्ड बनाएँ।")) + "</p>"
      + '<form id="dgForgotForm" novalidate>'
      + '<label class="dgAuthField"><span>' + escA(A("Email", "ईमेल")) + "</span>"
      + '<input type="email" id="dgAuthEmail" required autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" placeholder="you@example.com" value="'
      + escA(keepEmail || "") + '"></label>'
      + '<p class="dgAuthMsg" id="dgAuthMsg" role="status" aria-live="polite" hidden></p>'
      + '<button type="submit" class="dgAuthSubmit" id="dgForgotSubmit">'
      + escA(A("Send OTP", "OTP भेजें")) + "</button></form>"
      + '<button type="button" class="dgAuthBack" id="dgForgotBack">← '
      + escA(A("Back to login", "लॉगिन पर वापस")) + "</button></div>";
    authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
    document.getElementById("dgForgotBack").addEventListener("click", function () {
      authMode = "login"; renderAuth(keepEmail || "");
    });
    document.getElementById("dgForgotForm").addEventListener("submit", function (e) {
      e.preventDefault(); if (authBusy) return;
      var em = document.getElementById("dgAuthEmail").value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        setAuthMsg(A("Please enter a valid email address.", "कृपया सही ईमेल पता लिखें।"), "error"); return;
      }
      var submit = document.getElementById("dgForgotSubmit"), label = submit.textContent;
      authBusy = true; submit.disabled = true;
      submit.innerHTML = '<span class="dgAuthSpin" aria-hidden="true"></span>'
        + escA(A("Sending OTP…", "OTP भेजा जा रहा है…"));
      sendOtp(em, "recovery").then(function () {
        authBusy = false; otpCtx = { email: em, type: "recovery" }; renderOtp();
      }).catch(function (err) {
        authBusy = false; submit.disabled = false; submit.textContent = label;
        setAuthMsg(friendlyAuthError(err, true), "error");
      });
    });
    setTimeout(function () { var em = document.getElementById("dgAuthEmail"); if (em && !em.value) em.focus(); }, 60);
  }
  function renderNewPass() {
    buildAuth(); injectAuthCss();
    authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
      + escA(A("Close", "बंद करें")) + '">✕</button>'
      + authHead("Set a new password", "नया पासवर्ड बनाएँ")
      + '<form id="dgNewPassForm" novalidate>'
      + '<label class="dgAuthField"><span>' + escA(A("New password", "नया पासवर्ड")) + "</span>"
      + '<span class="dgAuthPassWrap"><input type="password" id="dgAuthPass" required minlength="6" autocomplete="new-password" placeholder="'
      + escA(A("At least 6 characters", "कम से कम 6 अक्षर")) + '">'
      + '<button type="button" class="dgAuthEye" id="dgAuthEye" aria-label="'
      + escA(A("Show password", "पासवर्ड दिखाएँ")) + '" aria-pressed="false">' + EYE + "</button></span></label>"
      + '<div class="dgAuthStrength" id="dgAuthStrength" hidden><span class="dgAuthStrengthBar"><i></i></span><span id="dgAuthStrengthTxt"></span></div>'
      + '<label class="dgAuthField"><span>' + escA(A("Confirm new password", "नया पासवर्ड फिर लिखें")) + "</span>"
      + '<input type="password" id="dgAuthPass2" required minlength="6" autocomplete="new-password"></label>'
      + '<p class="dgAuthMsg" id="dgAuthMsg" role="status" aria-live="polite" hidden></p>'
      + '<button type="submit" class="dgAuthSubmit" id="dgNewPassSubmit">'
      + escA(A("Save new password", "नया पासवर्ड सहेजें")) + "</button></form></div>";
    authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
    var passEl = document.getElementById("dgAuthPass"), eye = document.getElementById("dgAuthEye");
    eye.addEventListener("click", function () {
      var show = passEl.type === "password";
      passEl.type = show ? "text" : "password";
      eye.innerHTML = show ? EYE_OFF : EYE;
      eye.setAttribute("aria-pressed", String(show)); passEl.focus();
    });
    passEl.addEventListener("input", function () {
      var box = document.getElementById("dgAuthStrength"), pw = passEl.value;
      if (!pw) { box.hidden = true; return; }
      box.hidden = false;
      var sc = passStrength(pw), bar = box.querySelector(".dgAuthStrengthBar i");
      bar.style.width = Math.max(12, sc * 20) + "%";
      bar.className = sc <= 1 ? "weak" : sc <= 3 ? "ok" : "strong";
      document.getElementById("dgAuthStrengthTxt").textContent =
        sc <= 1 ? A("Weak — add letters and numbers", "कमज़ोर — अक्षर व अंक जोड़ें")
        : sc <= 3 ? A("Good", "अच्छा") : A("Strong", "मज़बूत");
    });
    document.getElementById("dgNewPassForm").addEventListener("submit", function (e) {
      e.preventDefault(); if (authBusy) return;
      var pw = passEl.value, pw2 = document.getElementById("dgAuthPass2").value;
      if (pw.length < 6) { setAuthMsg(A("Password must be at least 6 characters.", "पासवर्ड कम से कम 6 अक्षरों का हो।"), "error"); return; }
      if (pw !== pw2) { setAuthMsg(A("Both passwords do not match. Please check.", "दोनों पासवर्ड मेल नहीं खाते। कृपया जाँचें।"), "error"); return; }
      var sess = authSession();
      if (!sess || !sess.access_token) {
        setAuthMsg(A("Session expired. Please start Forgot password again.", "सत्र समाप्त हो गया। कृपया पासवर्ड भूल गए फिर से शुरू करें।"), "error"); return;
      }
      var submit = document.getElementById("dgNewPassSubmit"), label = submit.textContent;
      authBusy = true; submit.disabled = true;
      submit.innerHTML = '<span class="dgAuthSpin" aria-hidden="true"></span>'
        + escA(A("Saving…", "सहेजा जा रहा है…"));
      sbFetch("/auth/v1/user", { method: "PUT",
        headers: { Authorization: "Bearer " + sess.access_token },
        body: JSON.stringify({ password: pw }) })
      .then(function (user) {
        authBusy = false; sess.user = user; finishLogin(sess,
          "Password changed — you are logged in.", "पासवर्ड बदल गया — आप लॉगिन हैं।");
      }).catch(function (err) {
        authBusy = false; submit.disabled = false; submit.textContent = label;
        setAuthMsg(friendlyAuthError(err, true), "error");
      });
    });
    setTimeout(function () { passEl.focus(); }, 60);
  }
  function renderAuth(keepEmail) {
    injectAuthCss();
    buildAuth();
    var s = authSession();
    var email = s && s.user && s.user.email;
    if (email) {
      var meta = (s.user && s.user.user_metadata) || {};
      var name = meta.full_name || meta.name || "";
      var initial = (name || email).trim().charAt(0).toUpperCase();
      var since = "";
      if (s.user.created_at) {
        try { since = new Date(s.user.created_at).toLocaleDateString(
          curLang() === "hi" ? "hi-IN" : "en-IN", { month: "long", year: "numeric" }); } catch (e) {}
      }
      authEl.innerHTML = '<div class="dgAuthBox"><button type="button" class="dgAuthClose" aria-label="'
        + escA(A("Close", "बंद करें")) + '">✕</button>'
        + authHead("Your account", "आपका खाता")
        + '<div class="dgAuthWho"><span class="dgAuthAvatar" aria-hidden="true">' + escA(initial) + "</span>"
        + "<div>" + (name ? "<b>" + escA(name) + "</b>" : "")
        + '<p class="dgAuthWhoMail">' + escA(email) + "</p>"
        + (since ? '<p class="dgAuthWhoSince">' + escA(A("Seeker since", "साधक")) + " " + escA(since) + "</p>" : "")
        + "</div></div>"
        + '<button type="button" class="dgAuthSubmit" id="dgAuthContinue">'
        + escA(A("Continue reading", "पढ़ना जारी रखें")) + "</button>"
        + '<button type="button" class="dgAuthGhost" id="dgAuthLogout">'
        + escA(A("Log out", "लॉग आउट")) + "</button></div>";
      authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
      document.getElementById("dgAuthContinue").addEventListener("click", closeAuth);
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
      + escA(A("Close", "बंद करें")) + '">✕</button>'
      + authHead(login ? "Welcome back, seeker" : "Begin your journey",
                 login ? "पुनः स्वागत है, साधक" : "अपनी यात्रा शुरू करें")
      + authSwitchGoogle(login)
      + '<div class="dgAuthTabs" role="tablist" aria-label="' + escA(A("Login or Register", "लॉगिन या रजिस्टर")) + '">'
      + '<button type="button" role="tab" aria-selected="' + login + '" class="' + (login ? "on" : "")
      + '" data-auth-tab="login">' + escA(A("Login", "लॉगिन")) + "</button>"
      + '<button type="button" role="tab" aria-selected="' + (!login) + '" class="' + (login ? "" : "on")
      + '" data-auth-tab="register">' + escA(A("Register", "रजिस्टर")) + "</button></div>"
      + (authReasonKey && AUTH_REASONS[authReasonKey]
          ? '<p class="dgAuthReason">' + escA(A(AUTH_REASONS[authReasonKey][0], AUTH_REASONS[authReasonKey][1])) + "</p>" : "")
      + '<form id="dgAuthForm" novalidate>'
      + (login ? "" : '<label class="dgAuthField"><span>' + escA(A("Your name", "आपका नाम"))
          + ' <small>(' + escA(A("optional", "वैकल्पिक")) + ')</small></span>'
          + '<input type="text" id="dgAuthName" autocomplete="name" maxlength="60" placeholder="'
          + escA(A("e.g. Aarav Sharma", "जैसे आरव शर्मा")) + '"></label>')
      + '<label class="dgAuthField"><span>' + escA(A("Email", "ईमेल")) + "</span>"
      + '<input type="email" id="dgAuthEmail" required autocomplete="email" inputmode="email"'
      + ' autocapitalize="none" spellcheck="false" placeholder="you@example.com" value="'
      + escA(keepEmail || "") + '"></label>'
      + '<label class="dgAuthField"><span>' + escA(A("Password", "पासवर्ड")) + "</span>"
      + '<span class="dgAuthPassWrap"><input type="password" id="dgAuthPass" required minlength="6" autocomplete="'
      + (login ? "current-password" : "new-password") + '" placeholder="'
      + escA(login ? A("Your password", "आपका पासवर्ड") : A("At least 6 characters", "कम से कम 6 अक्षर")) + '">'
      + '<button type="button" class="dgAuthEye" id="dgAuthEye" aria-label="'
      + escA(A("Show password", "पासवर्ड दिखाएँ")) + '" aria-pressed="false">' + EYE + "</button></span></label>"
      + (login ? "" : '<div class="dgAuthStrength" id="dgAuthStrength" hidden>'
          + '<span class="dgAuthStrengthBar"><i></i></span><span id="dgAuthStrengthTxt"></span></div>')
      + '<p class="dgAuthCaps" id="dgAuthCaps" hidden>'
      + escA(A("Caps Lock is on.", "Caps Lock चालू है।")) + "</p>"
      + '<p class="dgAuthMsg" id="dgAuthMsg" role="status" aria-live="polite" hidden></p>'
      + '<button type="submit" class="dgAuthSubmit" id="dgAuthSubmit">'
      + escA(login ? A("Login", "लॉगिन") : A("Create my account", "मेरा खाता बनाएँ")) + "</button></form>"
      + (login ? '<div class="dgAuthRow2"><button type="button" class="dgAuthLink" id="dgAuthOtpLogin">'
          + escA(A("Login with OTP", "OTP से लॉगिन")) + '</button>'
          + '<button type="button" class="dgAuthLink" id="dgAuthForgot">'
          + escA(A("Forgot password?", "पासवर्ड भूल गए?")) + "</button></div>" : "")
      + "</div>";
    authEl.querySelector(".dgAuthClose").addEventListener("click", closeAuth);
    authEl.querySelectorAll("[data-auth-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (authBusy) return;
        var em = document.getElementById("dgAuthEmail");
        authMode = b.dataset.authTab;
        renderAuth(em ? em.value.trim() : "");
        var em2 = document.getElementById("dgAuthEmail");
        if (em2 && !em2.value) em2.focus();
      });
    });
    var switchBtn = document.getElementById("dgAuthSwitch");
    if (switchBtn) switchBtn.addEventListener("click", function () {
      if (authBusy) return;
      var em = document.getElementById("dgAuthEmail");
      authMode = login ? "register" : "login";
      renderAuth(em ? em.value.trim() : "");
      var em2 = document.getElementById("dgAuthEmail");
      if (em2 && !em2.value) em2.focus();
    });
    var googleBtn = document.getElementById("dgAuthGoogle");
    if (googleBtn) googleBtn.addEventListener("click", function () { signInWithGoogle(googleBtn); });
    var eye = document.getElementById("dgAuthEye");
    var passEl = document.getElementById("dgAuthPass");
    eye.addEventListener("click", function () {
      var show = passEl.type === "password";
      passEl.type = show ? "text" : "password";
      eye.innerHTML = show ? EYE_OFF : EYE;
      eye.setAttribute("aria-pressed", String(show));
      eye.setAttribute("aria-label", show ? A("Hide password", "पासवर्ड छिपाएँ")
                                         : A("Show password", "पासवर्ड दिखाएँ"));
      passEl.focus();
    });
    passEl.addEventListener("keyup", function (e) {
      var caps = document.getElementById("dgAuthCaps");
      if (caps && e.getModifierState) caps.hidden = !e.getModifierState("CapsLock");
    });
    if (!login) {
      passEl.addEventListener("input", function () {
        var box = document.getElementById("dgAuthStrength");
        var pw = passEl.value;
        if (!pw) { box.hidden = true; return; }
        box.hidden = false;
        var sc = passStrength(pw);
        var bar = box.querySelector(".dgAuthStrengthBar i");
        bar.style.width = Math.max(12, sc * 20) + "%";
        bar.className = sc <= 1 ? "weak" : sc <= 3 ? "ok" : "strong";
        document.getElementById("dgAuthStrengthTxt").textContent =
          sc <= 1 ? A("Weak — add letters and numbers", "कमज़ोर — अक्षर व अंक जोड़ें")
          : sc <= 3 ? A("Good", "अच्छा") : A("Strong", "मज़बूत");
      });
    }
    var forgot = document.getElementById("dgAuthForgot");
    if (forgot) forgot.addEventListener("click", function () {
      if (authBusy) return;
      renderForgot(document.getElementById("dgAuthEmail").value.trim());
    });
    var otpLogin = document.getElementById("dgAuthOtpLogin");
    if (otpLogin) otpLogin.addEventListener("click", function () {
      if (authBusy) return;
      var em = document.getElementById("dgAuthEmail").value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        setAuthMsg(A("Enter your email above first, then tap \u201cLogin with OTP\u201d.",
                     "पहले ऊपर अपना ईमेल लिखें, फिर \u201cOTP से लॉगिन\u201d दबाएँ।"), "error");
        document.getElementById("dgAuthEmail").focus(); return;
      }
      authBusy = true; otpLogin.disabled = true;
      setAuthMsg(A("Sending OTP…", "OTP भेजा जा रहा है…"), "info");
      sendOtp(em, "email").then(function () {
        authBusy = false; otpCtx = { email: em, type: "email" }; renderOtp();
      }).catch(function (err) {
        authBusy = false; otpLogin.disabled = false;
        setAuthMsg(friendlyAuthError(err, true), "error");
      });
    });
    document.getElementById("dgAuthForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (authBusy) return;
      var em = document.getElementById("dgAuthEmail").value.trim().toLowerCase();
      var pw = passEl.value;
      var nameEl = document.getElementById("dgAuthName");
      var nm = nameEl ? nameEl.value.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        setAuthMsg(A("Please enter a valid email address.", "कृपया सही ईमेल पता लिखें।"), "error");
        document.getElementById("dgAuthEmail").focus(); return;
      }
      if (!pw) {
        setAuthMsg(A("Please enter your password.", "कृपया अपना पासवर्ड लिखें।"), "error");
        passEl.focus(); return;
      }
      if (!login && pw.length < 6) {
        setAuthMsg(A("Password must be at least 6 characters — letters and numbers make it stronger.",
                     "पासवर्ड कम से कम 6 अक्षरों का हो — अक्षर व अंक उसे मज़बूत बनाते हैं।"), "error");
        passEl.focus(); return;
      }
      var submit = document.getElementById("dgAuthSubmit");
      var submitLabel = submit.textContent;
      authBusy = true;
      submit.disabled = true;
      submit.innerHTML = '<span class="dgAuthSpin" aria-hidden="true"></span>'
        + escA(login ? A("Logging in…", "लॉगिन हो रहा है…") : A("Creating account…", "खाता बन रहा है…"));
      setAuthMsg("", "");
      var back = location.origin + location.pathname;
      var req = login
        ? sbFetch("/auth/v1/token?grant_type=password", { method: "POST",
            body: JSON.stringify({ email: em, password: pw }) })
        : sbFetch("/auth/v1/signup?redirect_to=" + encodeURIComponent(back), { method: "POST",
            body: JSON.stringify({ email: em, password: pw,
              data: nm ? { full_name: nm } : {} }) });
      req.then(function (data) {
        authBusy = false;
        if (data && data.access_token) {
          saveAuth(data);
          closeAuth();
          /* Stay exactly where the seeker was reading. */
          if (authReturn && (location.pathname + location.hash) !== authReturn
              && authReturn.charAt(0) === "/") {
            history.replaceState(null, "", authReturn);
            window.dispatchEvent(new HashChangeEvent("hashchange"));
          }
          var pending = authPending; authPending = null; authReasonKey = "";
          if (pending) setTimeout(pending, 80);
          var nm2 = data.user && data.user.user_metadata && data.user.user_metadata.full_name;
          toast(nm2 ? A("Welcome, " + nm2 + ".", "स्वागत है, " + nm2 + "।")
                    : A("Welcome to The Divine Gurukul.", "द डिवाइन गुरुकुल में स्वागत है।"));
        } else if (data && data.user && Array.isArray(data.user.identities)
                   && data.user.identities.length === 0) {
          /* Supabase hides duplicate signups: no identity means already registered. */
          submit.disabled = false; submit.textContent = submitLabel;
          setAuthMsg(A("This email is already registered. Please log in instead — or use “Forgot password?” after switching to Login.",
                       "यह ईमेल पहले से पंजीकृत है। कृपया लॉगिन करें — पासवर्ड याद न हो तो लॉगिन में “पासवर्ड भूल गए?” चुनें।"), "error");
        } else {
          otpCtx = { email: em, type: "signup" };
          renderOtp();
        }
      }).catch(function (err) {
        authBusy = false;
        submit.disabled = false;
        submit.textContent = submitLabel;
        setAuthMsg(friendlyAuthError(err, login), "error");
      });
    });
  }
  function openAuth(reasonKey) {
    authReasonKey = (typeof reasonKey === "string" && AUTH_REASONS[reasonKey]) ? reasonKey : "";
    if (!authReasonKey) authPending = null;
    authReturn = location.pathname + location.hash;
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
    var btn = document.getElementById("dgAuthBtn");
    if (btn) btn.focus();
  }
  window.dgOpenAuth = openAuth;
  /* Email-confirmation links return with tokens in the hash: accept the
     session quietly (no card opens), then clean the URL for routing. */
  (function acceptAuthHash() {
    var h = window.location.hash || "";
    if (h.indexOf("error=") >= 0 && h.indexOf("access_token=") < 0) {
      /* OAuth provider error return: clean URL, honest message, no breakage. */
      try { sessionStorage.removeItem("dgAuthReturnV1"); } catch (e) {}
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setTimeout(function () { toast(A("Google login could not finish — please log in with your email.",
        "Google लॉगिन पूरा नहीं हुआ — कृपया ईमेल से लॉगिन करें।")); }, 600);
      return;
    }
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
      var ret = "";
      try { ret = sessionStorage.getItem("dgAuthReturnV1") || ""; sessionStorage.removeItem("dgAuthReturnV1"); } catch (e) {}
      if (ret && ret.charAt(0) === "/" && ret !== window.location.pathname + window.location.hash) {
        history.replaceState(null, "", ret);
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      } else {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    } catch (e) {}
  })();

  /* ================= boot / language ================= */
  function boot81() {
    mountPartners();
    mountHome();
    mountSettingsEntries();
    renderAuthBtn();
    /* Gate 1: download-pack purchase asks login first, then continues
       to the same purchase step. First/free download and reading: no gate. */
    if (typeof window.dg9Unlock === "function" && !window.dg9Unlock._dgGated) {
      var _unlock = window.dg9Unlock;
      window.dg9Unlock = function () { dgRequireLogin("download-pack", _unlock); };
      window.dg9Unlock._dgGated = true;
    }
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
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-dg-gate]") : null;
    if (!el || el._dgGatePass) return;
    var sess = authSession();
    if (sess && sess.user && sess.user.email) return;
    e.preventDefault(); e.stopPropagation();
    dgRequireLogin(el.getAttribute("data-dg-gate"), function () {
      el._dgGatePass = true; el.click(); el._dgGatePass = false;
    });
  }, true);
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
