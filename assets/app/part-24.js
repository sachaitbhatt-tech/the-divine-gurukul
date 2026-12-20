/* The Divine Gurukul — app code part 77 of 78 (original order).
   Split out of index.html so the shell/splash paint first; loaded with defer.
   One file per original script on purpose: merging them changes function
   hoisting and breaks boot. Keep order; bump ?v= in index.html + sw.js together. */

(function(){
  "use strict";
  /* --- Service worker: /sw.js on the live domain (root scope), the
         assets/pwa copy elsewhere. Registration failure never breaks the page. */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function(){
      var host = location.hostname;
      var onLiveDomain = /(^|\.)thedivinegurukul\.in$/.test(host) || /\.pages\.dev$/.test(host);
      var register = function(url, scope){
        return navigator.serviceWorker.register(url, scope ? {scope: scope} : undefined);
      };
      var attempt = onLiveDomain
        ? register("/sw.js", "/").catch(function(){ return register("/assets/pwa/sw.js", "/"); })
        : register("/assets/pwa/sw.js", "/");
      attempt.catch(function(){ /* offline support is an enhancement only */ });
    });
  }

  /* --- Install prompt: only when the browser says install is possible
         (beforeinstallprompt), or on iPhone/iPad where Apple requires the
         Share -> Add to Home Screen steps. Dismissal is remembered. */
  var DISMISS_KEY = "dgInstallDismissedAt";
  var DISMISS_DAYS = 30;
  var banner = document.getElementById("dgInstall");
  var btn = document.getElementById("dgInstallBtn");
  var closeBtn = document.getElementById("dgInstallClose");
  var msg = document.getElementById("dgInstallMsg");
  if (!banner || !btn || !closeBtn) return;

  function alreadyInstalled(){
    if (window.dgAppMode) return true;
    if (window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches
        || window.matchMedia("(display-mode: fullscreen)").matches
        || window.matchMedia("(display-mode: minimal-ui)").matches)) return true;
    return window.navigator.standalone === true
        || (document.referrer || "").indexOf("android-app://") === 0;
  }
  function dismissedRecently(){
    try {
      var at = parseInt(localStorage.getItem(DISMISS_KEY) || "0", 10);
      return at > 0 && (Date.now() - at) < DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch (e) { return false; }
  }
  function rememberDismissal(){
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch (e) {}
  }
  function show(){
    if (alreadyInstalled() || dismissedRecently()) return;
    banner.hidden = false;
    requestAnimationFrame(function(){ banner.classList.add("show"); });
  }
  function hide(){
    banner.classList.remove("show");
    setTimeout(function(){ banner.hidden = true; }, 380);
  }
  closeBtn.addEventListener("click", function(){ rememberDismissal(); hide(); });

  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function(e){
    e.preventDefault();
    deferredPrompt = e;
    setTimeout(show, 1200);
  });
  window.addEventListener("appinstalled", function(){
    deferredPrompt = null;
    rememberDismissal();
    hide();
  });
  btn.addEventListener("click", function(){
    if (!deferredPrompt) { hide(); return; }
    deferredPrompt["prompt"]();
    deferredPrompt.userChoice.then(function(choice){
      if (!choice || choice.outcome !== "accepted") rememberDismissal();
      deferredPrompt = null;
      hide();
    }).catch(function(){ hide(); });
  });

  /* --- Always-visible Install App entries (Everything/mobile menu and
         footer), so install can be found even when the bottom banner is
         dismissed or the browser offers no prompt. The menu is re-rendered
         on language change, so the entry is re-added whenever it vanishes. */
  var help = document.getElementById("dgInstallHelp");
  var helpClose = document.getElementById("dgInstallHelpClose");
  var installedFlag = false;
  function entryLabel(){
    if (installedFlag || alreadyInstalled()) return "✓ App installed";
    return (typeof lang !== "undefined" && lang === "hi") ? "ऐप इंस्टॉल करें" : "Install App";
  }
  function syncEntries(){
    var done = installedFlag || alreadyInstalled();
    document.querySelectorAll(".dgInstallEntry").forEach(function(el){
      if (done) { el.remove(); return; }
      el.textContent = entryLabel();
      el.disabled = false;
      el.removeAttribute("aria-disabled");
    });
    if (done) { hide(); hideHelp(); }
  }
  function closeMenuIfOpen(){
    var menu = document.getElementById("mobileMenu");
    if (menu) menu.classList.remove("open");
    ["burger", "sabBtn"].forEach(function(id){
      var b = document.getElementById(id);
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  function showHelp(){
    if (!help) return;
    help.hidden = false;
    if (helpClose) helpClose.focus();
  }
  function hideHelp(){ if (help) help.hidden = true; }
  if (helpClose) helpClose.addEventListener("click", hideHelp);
  if (help) help.addEventListener("click", function(e){ if (e.target === help) hideHelp(); });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && help && !help.hidden) hideHelp();
  });
  function installFromEntry(){
    if (installedFlag || alreadyInstalled()) { syncEntries(); return; }
    closeMenuIfOpen();
    if (deferredPrompt) {
      var promptEvent = deferredPrompt;
      deferredPrompt = null;
      promptEvent["prompt"]();
      promptEvent.userChoice.then(function(choice){
        if (choice && choice.outcome === "accepted") {
          installedFlag = true;
          rememberDismissal();
          syncEntries();
        }
        hide();
      }).catch(function(){ showHelp(); });
    } else {
      showHelp();
    }
  }
  window.dgInstallApp = installFromEntry;
  function ensureMenuEntry(){
    if (installedFlag || alreadyInstalled()) { syncEntries(); return; }
    var menu = document.getElementById("mobileMenu");
    if (!menu) return;
    if (!menu.querySelector(".dgInstallMenu")) {
      var entry = document.createElement("button");
      entry.type = "button";
      entry.className = "dgInstallEntry dgInstallMenu";
      entry.textContent = entryLabel();
      entry.addEventListener("click", installFromEntry);
      menu.insertBefore(entry, menu.firstChild);
    }
    syncEntries();
  }
  document.querySelectorAll(".dgInstallEntry").forEach(function(el){
    el.addEventListener("click", installFromEntry);
  });
  ensureMenuEntry();
  var menuEl = document.getElementById("mobileMenu");
  if (menuEl && "MutationObserver" in window) {
    new MutationObserver(function(){ ensureMenuEntry(); })
      .observe(menuEl, {childList: true});
  }
  window.addEventListener("appinstalled", function(){
    installedFlag = true;
    hideHelp();
    syncEntries();
  });
  syncEntries();

  /* iPhone/iPad Safari has no install prompt event: show the short
     Add to Home Screen instruction instead (button becomes "Got it"). */
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/.test(ua)
           || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  if (isIOS && isSafari && !alreadyInstalled() && !dismissedRecently()) {
    msg.textContent = "Add the free app: tap Share, then “Add to Home Screen”.";
    btn.textContent = "Got it";
    btn.addEventListener("click", function(){ rememberDismissal(); hide(); });
    setTimeout(show, 2500);
  }
})();

