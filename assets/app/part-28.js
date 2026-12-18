/* The Divine Gurukul — homepage "best of all" layer (bundle z105, 2026-12-18).
   Sachait ordered every free builder used with only content/idea, then
   "jo jo tagda lagega usse lga dena". Strongest ideas, improved our way:
   AI Studio: Sanskrit marquee, arch Begin-here, invitation band.
   Bolt: search try-chips, deep-green Today card, सर्वे भवन्तु सुखिनः footer.
   v0: "Six doorways", "One river, many ghats" streams strip.
   Lovable: full hero line भारत का अपना ज्ञान का गुरुकुल, Today copy button.
   No code/photos/branding copied; real routes and real Daily Wisdom only.
   Homepage layer only — books, reader, Store, login, Aushadhi untouched. */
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

  /* ---- Hero eyebrow + Bharat line (static hero markup, enhance once) ---- */
  function mountHero() {
    var heroIn = document.querySelector(".hero .heroIn");
    if (!heroIn || heroIn.querySelector(".dgHeroEyebrow")) return;
    var h1 = heroIn.querySelector("h1");
    if (!h1) return;
    var eye = document.createElement("p");
    eye.className = "dgHeroEyebrow";
    eye.setAttribute("data-no-translate", "");
    eye.textContent = "॥ तमसो मा ज्योतिर्गमय ॥";
    h1.parentNode.insertBefore(eye, h1);
    var sub = document.createElement("p");
    sub.className = "dgHeroSub";
    sub.textContent = A("Bharat ka apna gyaan ka Gurukul", "भारत का अपना ज्ञान का गुरुकुल");
    var trans = heroIn.querySelector(".heroTrans");
    if (trans && trans.nextSibling) trans.parentNode.insertBefore(sub, trans.nextSibling);
    else h1.parentNode.insertBefore(sub, h1.nextSibling);
  }

  /* ---- Search chips wired to the real global search ---- */
  function openSearchWith(q) {
    var b = document.getElementById("globalSearchBtn");
    if (b) b.click();
    setTimeout(function () {
      var gi = document.getElementById("gInput");
      if (!gi) return;
      gi.value = q;
      gi.dispatchEvent(new Event("input", { bubbles: true }));
      gi.focus();
    }, 60);
  }
  function chipsHTML() {
    var chips = ["Gita", "Tulsi", "2.47", "Pranayama", "Upanishad", "Sanskrit"];
    return '<div class="dgTryRow" id="dgTryRow"><span class="dgTryLabel">'
      + escA(A("Try:", "आज़माएँ:")) + "</span>"
      + chips.map(function (c) {
          return '<button type="button" class="dgTryChip" data-dgq="' + escA(c) + '">' + escA(c) + "</button>";
        }).join("") + "</div>";
  }

  function marqueeHTML() {
    var words = ["सत्यम्", "ज्ञानम्", "ऋतम्", "योगः", "शान्तिः", "धर्मः", "विद्या", "करुणा", "तपः", "आत्मा"];
    var seq = words.map(function (w) { return "<span>" + w + "</span><i>॥</i>"; }).join("");
    return '<div class="dgMarquee" aria-hidden="true"><div class="dgMarqueeTrack">'
      + seq + seq + "</div></div>";
  }

  function streamsHTML() {
    var items = [
      ["/scriptures", "वेद", "Vedas"], ["/books/gita", "गीता", "Gita"],
      ["/scriptures", "उपनिषद्", "Upanishads"], ["/ayurveda", "आयुर्वेद", "Ayurveda"],
      ["/yoga", "योग", "Yoga"], ["/scriptures", "संस्कृत", "Sanskrit"],
      ["/kalas", "६४ कलाएँ", "64 Kalas"]
    ];
    return '<section class="dgStreams" id="dgStreams"><h3>'
      + escA(A("One river, many ghats", "एक नदी, अनेक घाट")) + "</h3>"
      + '<p class="dgStreamsDeva">' + escA(A("Every stream of Bharatiya knowledge, one Gurukul",
          "भारतीय ज्ञान की हर धारा, एक गुरुकुल")) + "</p>"
      + '<div class="dgStreamRow">' + items.map(function (it) {
          return '<a href="' + it[0] + '">' + it[1] + "<small>" + escA(it[2]) + "</small></a>";
        }).join("") + "</div></section>";
  }

  function inviteHTML() {
    return '<section class="dgInvite" id="dgInvite">'
      + '<img class="dgBandBg" src="assets/granthagar.webp?v=20261218z109" srcset="assets/granthagar-800.webp?v=20261218z109 800w, assets/granthagar.webp?v=20261218z109 1600w" sizes="100vw" width="1600" height="914" loading="lazy" decoding="async" alt="'
      + escA(A("Ancient granthagar library, a student reading a grantha by diya light", "प्राचीन ग्रंथागार, दीये की रोशनी में ग्रंथ पढ़ता विद्यार्थी")) + '">'
      + '<h3>'
      + escA(A("The gurukul doors are open", "गुरुकुल के द्वार खुले हैं")) + "</h3><p>"
      + escA(A("Reading is free for every seeker, and your first download is free too. Begin with the Gita — verse by verse, in your language.",
               "हर साधक हेतु पढ़ना मुफ़्त है, और पहला डाउनलोड भी मुफ़्त। गीता से आरंभ करें — श्लोक दर श्लोक, आपकी भाषा में।"))
      + '</p><a class="dgInviteBtn" href="/books/gita">'
      + escA(A("Read the Gita, free", "गीता पढ़ें, मुफ़्त")) + " →</a></section>";
  }

  function mountHomeBest() {
    var layer = document.getElementById("homeLayer");
    if (!layer) return;
    /* Sanskrit marquee: first thing under the hero, above the PW carousel */
    if (!layer.querySelector(".dgMarquee")) {
      var mq = document.createElement("div");
      mq.innerHTML = marqueeHTML();
      layer.insertBefore(mq.firstChild, layer.firstChild);
    }
    /* Try chips right under the real search pill */
    var searchBtn = layer.querySelector("#homeSearchBtn");
    if (searchBtn && !layer.querySelector("#dgTryRow")) {
      var wrap = document.createElement("div");
      wrap.innerHTML = chipsHTML();
      var row = wrap.firstChild;
      searchBtn.parentNode.insertBefore(row, searchBtn.nextSibling);
      row.querySelectorAll(".dgTryChip").forEach(function (chip) {
        chip.addEventListener("click", function () { openSearchWith(chip.getAttribute("data-dgq")); });
      });
    }
    /* Most read: visible heading + chip styling (nav already real links) */
    var most = layer.querySelector('nav[aria-label="Most read"], nav[aria-label="सबसे अधिक पढ़ा जाने वाला"]');
    if (most && !layer.querySelector(".dgMostHead")) {
      most.classList.add("dgMostRead");
      var head = document.createElement("p");
      head.className = "dgMostHead";
      head.innerHTML = escA(A("Most read", "सर्वाधिक पठित")) + " <span>·</span> "
        + (curLang() === "hi" ? "Most read" : "सर्वाधिक पठित");
      most.parentNode.insertBefore(head, most);
    }
    /* Explore doorways line under the section heading */
    var heads = layer.querySelectorAll(".homeSecHead");
    if (heads.length && !layer.querySelector(".dgDoorLine")) {
      var dl = document.createElement("p");
      dl.className = "dgDoorLine";
      dl.textContent = A("Six doorways into the Gurukul · ज्ञान के द्वार",
                         "ज्ञान के द्वार · Six doorways into the Gurukul");
      heads[0].appendChild(dl);
    }
    /* Streams strip after the category cards */
    var grid = layer.querySelector(".catGrid");
    if (grid && !layer.querySelector("#dgStreams")) {
      var sw = document.createElement("div");
      sw.innerHTML = streamsHTML();
      grid.parentNode.insertBefore(sw.firstChild, grid.nextSibling);
    }
    /* Copy button on the real Today / Daily Wisdom strip */
    var today = layer.querySelector(".todayStrip");
    if (today && !today.querySelector(".dgBandBg")) {
      var timg = document.createElement("img");
      timg.className = "dgBandBg";
      timg.src = "assets/himalaya-ashram.webp?v=20261218z109";
      timg.srcset = "assets/himalaya-ashram-800.webp?v=20261218z109 800w, assets/himalaya-ashram.webp?v=20261218z109 1600w";
      timg.sizes = "100vw"; timg.width = 1600; timg.height = 914;
      timg.loading = "lazy"; timg.decoding = "async";
      timg.alt = A("Himalayan ashram at sunrise above the clouds", "बादलों के ऊपर सूर्योदय में हिमालय का आश्रम");
      today.insertBefore(timg, today.firstChild);
    }
    if (today && !today.querySelector(".dgCopyBtn")) {
      var host = today.querySelector(".todayIn") || today;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dgCopyBtn";
      btn.textContent = A("Copy today's shloka", "आज का श्लोक कॉपी करें");
      btn.addEventListener("click", function () {
        var sh = today.querySelector(".todayShloka");
        var me = today.querySelector(".todayMeaning");
        var text = ((sh && sh.textContent) || "") + "\n" + ((me && me.textContent) || "")
          + "\n— The Divine Gurukul · thedivinegurukul.in";
        function done() {
          btn.textContent = A("Copied ✓", "कॉपी हो गया ✓");
          setTimeout(function () {
            btn.textContent = A("Copy today's shloka", "आज का श्लोक कॉपी करें");
          }, 2200);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        }
      });
      host.appendChild(btn);
    }
    /* Invitation band before the stats slot / end of home layer */
    if (!layer.querySelector("#dgInvite")) {
      var iw = document.createElement("div");
      iw.innerHTML = inviteHTML();
      var slot = layer.querySelector("#homeStatsSlot");
      if (slot) layer.insertBefore(iw.firstChild, slot);
      else layer.appendChild(iw.firstChild);
    }
  }

  /* ---- Footer blessing (Bolt/Lovable) under तमसो मा ज्योतिर्गमय ---- */
  function mountFooter() {
    var dev = document.querySelector("footer .dev");
    if (!dev || document.querySelector(".dgFooterBless")) return;
    var p = document.createElement("p");
    p.className = "dgFooterBless";
    p.setAttribute("data-no-translate", "");
    p.textContent = "॥ सर्वे भवन्तु सुखिनः ॥";
    dev.parentNode.insertBefore(p, dev.nextSibling);
  }

  function mountAll() {
    try { mountHero(); } catch (e) {}
    try { mountHomeBest(); } catch (e) {}
    try { mountFooter(); } catch (e) {}
  }
  mountAll();
  /* Home layer re-renders on navigation/language: keep the layer mounted. */
  if (window.MutationObserver) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(mountAll, 180);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
