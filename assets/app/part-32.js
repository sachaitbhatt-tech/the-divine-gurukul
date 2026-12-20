/* z113: Lovable ditto — Sachait 2026-12-18 "Lovable vali he bnao bilkul same dito".
   Own code/photos only; real routes, real Daily Wisdom, real search/auth.
   Homepage = Header -> Hero+search -> Begin here -> Explore -> Today ->
   Most read -> Footer, nothing else. App mode same look. */
(function () {
  "use strict";
  var LOTUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5c1.9 2.3 2.8 4.6 2.8 6.9 0 2.9-1.2 5.1-2.8 6.6-1.6-1.5-2.8-3.7-2.8-6.6 0-2.3.9-4.6 2.8-6.9Z"/><path d="M3.8 10.2c2.9.2 5.2 1.2 7 2.9M20.2 10.2c-2.9.2-5.2 1.2-7 2.9"/><path d="M3.2 16.8c2.5 2.1 5.5 3.1 8.8 3.1s6.3-1 8.8-3.1"/></svg>';
  var DIYA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c1.1 1.5 1.7 2.7 1.7 3.9a1.7 1.7 0 1 1-3.4 0c0-1.2.6-2.4 1.7-3.9Z" fill="currentColor" stroke="none"/><path d="M3.5 13.5h17c-.7 3.6-4 6-8.5 6s-7.8-2.4-8.5-6Z"/></svg>';
  var MAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
  /* z135: distinct Begin-here icons (Sachait: "Symbols same hai") */
  function ico(paths){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';}
  var BEGIN_ICONS = [
    ico('<path d="M12 6.2C10 4.7 7.5 4.2 4 4.2v13.6c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4.2c-3.5 0-6 .5-8 2Z"/><path d="M12 6.2v13.6"/>'),
    ico('<path d="M20 4c-6.2 0-12 4.2-13.6 11L4 20l2.4-2.4C8 11 13.8 5.6 20 4Z"/><path d="M4 20c3-6 8-11 14-14"/>'),
    ico('<path d="M5 19C5 10.5 10.5 5 19.5 4.5 19 13.5 13.5 19 5 19Z"/><path d="M5 19c2-6 6-10.5 11.5-12.5"/>'),
    ico('<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>'),
    ico('<path d="M12 3.2c1.1 1.5 1.7 2.7 1.7 3.9a1.7 1.7 0 1 1-3.4 0c0-1.2.6-2.4 1.7-3.9Z"/><path d="M3.5 13.5h17c-.7 3.6-4 6-8.5 6s-7.8-2.4-8.5-6Z"/>'),
    ico('<circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.6v6.8l5.8-3.4Z"/>')
  ];
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hi() { return typeof lang !== "undefined" && lang === "hi"; }

  /* ---------- header: logo + name, Login outline pill, Register gold pill ---------- */
  function authTab(mode) {
    setTimeout(function () {
      var t = document.querySelector('[data-auth-tab="' + mode + '"]');
      if (t && t.getAttribute("aria-selected") !== "true") t.click();
    }, 40);
  }
  function mountHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    var brandB = header.querySelector(".brand b");
    if (brandB && brandB.textContent !== "The Divine Gurukul") {
      brandB.textContent = "The Divine Gurukul";
    }
    if (brandB) brandB.setAttribute("data-no-translate", "");
    var small = header.querySelector(".brand small");
    if (small && small.textContent !== "द डिवाइन गुरुकुल") {
      small.textContent = "द डिवाइन गुरुकुल";
      small.setAttribute("data-no-translate", "");
      small.dataset.dgDev = "द डिवाइन गुरुकुल";
    }
    var btn = document.getElementById("dgAuthBtn");
    if (!btn) return;
    var loggedIn = /^(Account|खाता)/.test(btn.getAttribute("aria-label") || "");
    if (!loggedIn && !btn.querySelector(".dgLoginTxt")) {
      btn.innerHTML = '<span class="dgLoginTxt">Login<span class="dgAuthHi"> · लॉगिन</span></span>';
    }
    var reg = document.getElementById("dgRegisterBtn");
    if (!reg) {
      reg = document.createElement("button");
      reg.type = "button";
      reg.id = "dgRegisterBtn";
      reg.className = "dgRegisterBtn";
      reg.innerHTML = 'Register<span class="dgAuthHi"> · पंजीकरण</span>';
      reg.setAttribute("aria-label", "Register · पंजीकरण");
      btn.parentNode.insertBefore(reg, btn.nextSibling);
    }
    if (!reg.dataset.wired) {
      reg.dataset.wired = "1";
      reg.addEventListener("click", function () { btn.click(); authTab("register"); });
      btn.addEventListener("click", function () { authTab("login"); });
    }
    reg.hidden = loggedIn;
    /* Search stays reachable on phones through the menu. */
    var menu = document.getElementById("mobileMenu");
    if (menu && !menu.querySelector(".dgMenuSearch")) {
      var ms = document.createElement("button");
      ms.type = "button";
      ms.className = "dgMenuSearch";
      ms.textContent = "खोजें · Search";
      ms.addEventListener("click", function () {
        var b = document.getElementById("globalSearchBtn");
        var burger = document.getElementById("burger");
        if (burger && burger.getAttribute("aria-expanded") === "true") burger.click();
        if (b) setTimeout(function () { b.click(); }, 60);
      });
      menu.insertBefore(ms, menu.firstChild);
    }
  }

  /* ---------- hero: badge, exact text order, search + Try chips inside ---------- */
  function mountHero() {
    var heroIn = document.querySelector(".hero .heroIn");
    if (!heroIn) return;
    var eye = heroIn.querySelector(".dgHeroEyebrow");
    if (eye && !eye.querySelector(".dgBadgeTxt")) {
      eye.innerHTML = DIYA + '<span class="dgBadgeTxt">तमसो मा ज्योतिर्गमय'
        + '<span class="dgBadgeEn"> · Lead me from darkness to light</span></span>';
    }
    var sub = heroIn.querySelector(".dgHeroSub");
    if (sub && sub.textContent !== "भारत का अपना ज्ञान का गुरुकुल") {
      sub.textContent = "भारत का अपना ज्ञान का गुरुकुल";
      sub.setAttribute("data-no-translate", "");
    }
    var desc = heroIn.querySelector(":scope > p:not(.dgHeroEyebrow):not(.dgHeroSub)");
    if (desc && !desc.classList.contains("dgHeroDesc")) {
      desc.classList.add("dgHeroDesc");
      desc.removeAttribute("data-i18n");
      desc.textContent = "Bharat's own gurukul of knowledge — open to everyone, in Hindi and English.";
    }
    /* Move the real search pill + Try chips into the hero, Lovable order. */
    var search = document.getElementById("homeSearchBtn");
    var chips = document.getElementById("dgTryRow");
    if (search && search.parentNode !== heroIn) heroIn.appendChild(search);
    if (search && !search.querySelector(".dgSearchGo")) {
      search.innerHTML = MAG
        + '<span class="dgSearchPh">खोजें · Search a granth, herb or shloka</span>'
        + '<span class="dgSearchGo">खोजें<span class="dgSearchGoEn"> · Search</span></span>';
      search.setAttribute("aria-label", "खोजें · Search a granth, herb or shloka");
    }
    if (chips) {
      if (chips.parentNode !== heroIn) heroIn.appendChild(chips);
      var label = chips.querySelector(".dgTryLabel");
      if (label && label.textContent !== "Try · आज़माएँ") label.textContent = "Try · आज़माएँ";
      chips.querySelectorAll(".dgTryChip").forEach(function (c) {
        if (["Gita", "Tulsi", "2.47"].indexOf(c.getAttribute("data-dgq")) < 0) c.remove();
      });
    }
  }

  /* ---------- homepage sections, ditto order ---------- */
  function head(eyebrow, title) {
    return '<div class="dgSecHead"><p class="dgEyebrow" data-no-translate>' + eyebrow + "</p>"
      + "<h2>" + title + '</h2><div class="dgDivider" aria-hidden="true"><i></i>'
      + LOTUS + "<i></i></div></div>";
  }
  var BEGIN = [
    ["/books/gita", "गीता से शुरू करें", "New to the Gita?", "One shloka at a time, with Hindi meaning."],
    ["/pathshala", "संस्कृत सीखें", "Learn Sanskrit", "Begin from the varnamala."],
    ["/ayurveda", "घर की औषधि", "Herbs at home", "Tulsi, haldi, giloy and more."],
    ["/yoga", "प्रातः योग", "Morning yoga", "A gentle start to the day."],
    ["/pathshala", "बच्चों के लिए", "For children", "Simple lessons and stories."],
    ["/lectures", "प्रवचन सुनें", "Just listen", "Sit back with a pravachan."]
  ];
  var EXPLORE = [
    ["/books", "Books", "ग्रंथ", "assets/granthagar-800.webp",
     "Wooden granthagar library with bound granths and a brass lamp",
     "Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.",
     ["वेद", "गीता", "उपनिषद्"]],
    ["/lectures", "Lectures", "प्रवचन", "assets/explore-lectures-640.webp",
     "Guru in saffron teaching seated students under a banyan tree",
     "Guided lectures — watch as video or read, episode by episode.",
     ["गीता प्रवचन"]],
    ["/ayurveda", "Ayurveda", "आयुर्वेद", "assets/explore-ayurveda-640.webp",
     "Tulsi, turmeric and giloy beside a stone mortar",
     "Aushadhi plants with photos, dosha and the classical texts.",
     ["तुलसी", "हल्दी", "गिलोय"]],
    ["/daily-wisdom", "Yoga", "योग", "assets/explore-yoga-640.webp",
     "Surya Namaskar on a river ghat at sunrise",
     "Daily wisdom, meditation timer, pranayama and the 64 Kalas.",
     ["सूर्य नमस्कार", "प्राणायाम"]],
    ["/pathshala", "Pathshala", "पाठशाला", "assets/explore-pathshala-640.webp",
     "Children with wooden slates in a pathshala veranda",
     "Annual batches, courses, live classes, study material and tests.",
     ["संस्कृत", "६४ कला"]],
    ["/store", "Store", "भण्डार", "assets/media-007-768.webp",
     "Printed granths stacked beside a lit diya and mala",
     "Printed granth, living plants, yoga and puja essentials.",
     ["भण्डार देखें"]]
  ];
  var MOST = [
    ["/books/gita", "गीता — हिंदी अर्थ सहित", "Bhagavad Gita with Hindi meaning"],
    ["/scriptures", "उपनिषद्", "The Upanishads"],
    ["/books/sundarkand", "सुन्दरकाण्ड", "Sundarkand"],
    ["/books/mahabharata", "महाभारत", "Mahabharata"],
    ["/kalas", "चौंसठ कलाएँ", "The 64 Kalas"],
    ["/ayurveda", "औषधि", "Aushadhi herbs"],
    ["/autobiographies", "आत्मकथाएँ", "Autobiographies"],
    ["/daily-wisdom", "दैनिक ज्ञान", "Daily Wisdom"]
  ];
  function todayHTML() {
    if (typeof WISDOM === "undefined" || !WISDOM.length) return "";
    var now = new Date();
    var day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
    var w = WISDOM[day % WISDOM.length];
    var lesson = w.lesson ? (hi() ? w.lesson.hi : w.lesson.en) : "";
    return '<section class="dgToday" id="dgToday">'
      + '<img class="dgTodayBg" src="assets/himalaya-ashram-800.webp?v=20261218z113" '
      + 'srcset="assets/himalaya-ashram-800.webp?v=20261218z113 800w, assets/himalaya-ashram.webp?v=20261218z113 1600w" '
      + 'sizes="100vw" width="1600" height="914" loading="lazy" decoding="async" '
      + 'alt="Himalayan ashram among pine trees below snow peaks at dawn">'
      + '<div class="dgTodayShade" aria-hidden="true"></div>'
      + '<div class="dgWrap">' + head("आज गुरुकुल में", "Today at the Gurukul")
      + '<article class="dgTodayPanel"><div class="dgDiya" aria-hidden="true">' + DIYA + "</div>"
      + '<p class="dgTodayKicker">दैनिक ज्ञान · DAILY WISDOM</p>'
      + '<p class="dgTodayShloka" data-no-translate>' + esc(w.shloka) + "</p>"
      + (w.gita ? '<p class="dgTodaySource" data-no-translate>श्रीमद्भगवद्गीता · ' + esc(w.gita) + "</p>" : "")
      + '<p class="dgTodayHi" data-no-translate>' + esc(w.hi) + "</p>"
      + '<p class="dgTodayEn">' + esc(w.en) + "</p>"
      + (lesson ? '<p class="dgTodayPractice"><b>' + (hi() ? "आज का अभ्यास" : "Today's practice")
          + ":</b> " + esc(lesson) + "</p>" : "")
      + '<div class="dgTodayBtns">'
      + '<button type="button" class="dgCopyShloka">Copy shloka · श्लोक कॉपी करें</button>'
      + '<a class="dgReadMeaning" href="/daily-wisdom">Read with meaning · अर्थ सहित</a>'
      + "</div></article></div></section>";
  }
  function mountHome() {
    var layer = document.getElementById("homeLayer");
    if (!layer || layer.querySelector(".dgDittoHome")) return;
    var begin = BEGIN.map(function (b, i) {
      return '<a class="dgBeginCard" href="' + b[0] + '"><span class="dgBeginIco" aria-hidden="true">'
        + BEGIN_ICONS[i] + '</span><span class="dgBeginHi" data-no-translate>' + b[1] + "</span>"
        + '<span class="dgBeginEn">' + b[2] + '</span><span class="dgBeginSub">' + b[3] + "</span></a>";
    }).join("");
    var explore = EXPLORE.map(function (e) {
      return '<a class="dgExploreCard" href="' + e[0] + '">'
        + '<span class="dgExplorePhoto"><img src="' + e[3] + '?v=20261218z113" alt="' + esc(e[4])
        + '" loading="lazy" decoding="async">'
        + '<span class="dgExploreBadge" aria-hidden="true">' + LOTUS + "</span></span>"
        + '<span class="dgExploreIn"><span class="dgExploreTitle">' + e[1]
        + ' <span data-no-translate>' + e[2] + '</span></span>'
        + '<span class="dgExploreSub">' + e[5] + "</span>"
        + '<span class="dgExploreChips">' + e[6].map(function (c) {
            return "<i data-no-translate>" + c + "</i>";
          }).join("") + "</span></span></a>";
    }).join("");
    var most = MOST.map(function (m) {
      return '<a class="dgMostItem" href="' + m[0] + '"><span class="dgMostIco" aria-hidden="true">'
        + LOTUS + '</span><span class="dgMostTxt"><b data-no-translate>' + m[1] + "</b>"
        + "<small>" + m[2] + '</small></span><span class="dgMostArrow" aria-hidden="true">↗</span></a>';
    }).join("");
    var wrap = document.createElement("div");
    wrap.className = "dgDittoHome";
    wrap.innerHTML =
      '<section class="dgBegin" id="dgBegin"><div class="dgWrap">'
      + head("यहाँ से शुरू करें", "Begin here")
      + '<p class="dgBeginLine">First time here? Pick whatever feels close to your heart. '
      + '<span data-no-translate>नए हैं? जो मन को भाए, वहीं से आरम्भ करें।</span></p>'
      + '<div class="dgBeginGrid">' + begin + "</div>"
      + '<div class="dgInstallSlot"></div></div></section>'
      + '<section class="dgExplore" id="dgExplore"><div class="dgWrap">'
      + head("ज्ञान के द्वार", "Explore Knowledge")
      + '<div class="dgExploreGrid">' + explore + "</div></div></section>"
      + todayHTML()
      + '<section class="dgMost" id="dgMost"><div class="dgWrap">'
      + head("सबसे अधिक पढ़ा गया", "Most read")
      + '<nav class="dgMostPanel" aria-label="Most read">' + most + "</nav></div></section>";
    layer.appendChild(wrap);
    /* Install App: small, clean, website visitors only (CSS hides it in app). */
    var install = layer.querySelector(".heroQuick .dgInstallHome")
      || document.querySelector(".hero .dgInstallHome");
    var slot = wrap.querySelector(".dgInstallSlot");
    if (install && slot) slot.appendChild(install);
    /* Copy shloka really copies the real Daily Wisdom. */
    var copyBtn = wrap.querySelector(".dgCopyShloka");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      var sh = wrap.querySelector(".dgTodayShloka");
      var hiEl = wrap.querySelector(".dgTodayHi");
      var enEl = wrap.querySelector(".dgTodayEn");
      var text = [(sh && sh.textContent) || "", (hiEl && hiEl.textContent) || "",
        (enEl && enEl.textContent) || "", "— The Divine Gurukul · thedivinegurukul.in"]
        .filter(Boolean).join("\n");
      function done() {
        copyBtn.textContent = "Copied ✓ · कॉपी हो गया";
        setTimeout(function () {
          copyBtn.textContent = "Copy shloka · श्लोक कॉपी करें";
        }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  }

  /* ---------- footer: Lovable look, operated-by + legal kept clean ---------- */
  function mountFooter() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".dgFooterTop")) return;
    var top = document.createElement("div");
    top.className = "dgFooterTop";
    top.innerHTML =
      '<div class="dgFooterBrand"><img class="dgFooterLogo" src="/icons/logo-96-v4.webp" '
      + 'srcset="/icons/logo-96-v4.webp 96w, /icons/logo-192-v4.webp 192w" sizes="52px" '
      + 'width="52" height="52" alt="The Divine Gurukul logo — golden Om above an open book" loading="lazy" decoding="async">'
      + '<div><p class="dgFooterName">The Divine Gurukul</p>'
      + '<p class="dgFooterTag" data-no-translate>भारत का अपना ज्ञान का गुरुकुल</p>'
      + '<p class="dgFooterWrite">Write to us · <span data-no-translate>हमें लिखें</span><br>'
      + '<a href="mailto:contact@thedivinegurukul.in">contact@thedivinegurukul.in</a></p></div></div>'
      + '<nav class="dgFooterLinks" aria-label="Homepage sections">'
      + '<a href="#dgBegin">Begin here · <span data-no-translate>आरम्भ</span></a>'
      + '<a href="#dgExplore">Explore · <span data-no-translate>ज्ञान</span></a>'
      + '<a href="#dgToday">Today · <span data-no-translate>आज</span></a>'
      + '<a href="#dgMost">Most read · <span data-no-translate>लोकप्रिय</span></a></nav>';
    footer.insertBefore(top, footer.firstChild);
    var bless = document.createElement("div");
    bless.className = "dgFooterBlessWrap";
    bless.innerHTML = '<p class="dgFooterBless2" data-no-translate>॥ सर्वे भवन्तु सुखिनः ॥</p>'
      + '<p class="dgFooterHappy">May all be happy · thedivinegurukul.in</p>'
      + '<div class="dgFooterLegal"></div>';
    footer.appendChild(bless);
    var legal = bless.querySelector(".dgFooterLegal");
    footer.querySelectorAll("p").forEach(function (p) {
      if (/Operated by Sachait Bhatt/.test(p.textContent)) {
        p.classList.add("dgOperatedBy");
        legal.appendChild(p);
      }
    });
    var policy = footer.querySelector(".dgPolicyLinks");
    if (policy) legal.appendChild(policy);
    var credits = footer.querySelector(".st-linkBtn");
    if (credits) legal.appendChild(credits);
    var installF = footer.querySelector(".dgInstallFooter");
    if (installF) legal.appendChild(installF);
  }

  /* ---------- app home hero, same Lovable look ---------- */
  function mountApp() {
    var hero = document.querySelector("#dgAppHome .dgAppHero .dgAppHeroIn");
    if (!hero || hero.querySelector(".dgAppBadge")) return;
    var k = hero.querySelector(".k");
    if (k) {
      k.classList.add("dgAppBadge");
      k.innerHTML = DIYA + "<span>तमसो मा ज्योतिर्गमय</span>";
    }
    var p = hero.querySelector("p");
    if (p && !hero.querySelector(".dgAppHeroEn")) {
      var en = document.createElement("p");
      en.className = "dgAppHeroEn";
      en.textContent = "Knowledge is the supreme strength";
      p.parentNode.insertBefore(en, p);
    }
  }

  function mountAll() {
    try { mountHeader(); } catch (e) {}
    try { mountHero(); } catch (e) {}
    try { mountHome(); } catch (e) {}
    try { mountFooter(); } catch (e) {}
    try { mountApp(); } catch (e) {}
  }
  mountAll();
  if (window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(mountAll, 160);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
