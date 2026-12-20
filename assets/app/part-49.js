/* z189 — Copilot safe suggestions: visibility-aware update polling +
   media lazy audit. No auth/CSP changes. */
(function () {
  "use strict";

  /* --- Service-worker update check: poll only while the tab is visible.
     Long-open tabs still learn about a fresher Gurukul (toast is part-36),
     hidden tabs do no network work at all. --- */
  if ("serviceWorker" in navigator) {
    var lastCheck = Date.now();
    function checkForUpdate() {
      if (document.hidden) return;               /* paused while hidden */
      if (Date.now() - lastCheck < 15 * 60 * 1000) return;
      lastCheck = Date.now();
      navigator.serviceWorker.getRegistration()
        .then(function (reg) { if (reg) reg.update(); })
        .catch(function () {});
    }
    setInterval(checkForUpdate, 60 * 60 * 1000);  /* hourly, visible only */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) checkForUpdate();     /* catch up on return */
    });
  }

  /* --- Media lazy audit: anything part-36's first pass raced past
     (images injected before layout settled, iframes, stray videos)
     gets lazy treatment. Hero/logo/header media is never touched. --- */
  function audit(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("img:not([data-dg-audited])").forEach(function (img) {
      img.dataset.dgAudited = "1";
      if (!img.hasAttribute("decoding")) img.decoding = "async";
      var r = img.getBoundingClientRect();
      var hero = img.classList.contains("bg") || img.closest("header") ||
                 img.classList.contains("dgLogo") || r.top < innerHeight * 0.6;
      if (!hero && !img.hasAttribute("loading")) img.loading = "lazy";
    });
    root.querySelectorAll("iframe:not([data-dg-audited])").forEach(function (f) {
      f.dataset.dgAudited = "1";
      if (!f.hasAttribute("loading")) f.loading = "lazy";
    });
    root.querySelectorAll("video:not([data-dg-audited])").forEach(function (v) {
      v.dataset.dgAudited = "1";
      /* Course-card autoplay (part-42) manages its own videos; only
         default stray videos to preload=none so nothing downloads early. */
      if (!v.hasAttribute("preload") && !v.closest("[data-dg-course-video]"))
        v.preload = "none";
    });
  }
  function run() { audit(document); }
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run);
  var queued = false;
  new MutationObserver(function () {
    if (queued || document.hidden) return;        /* no audit work hidden */
    queued = true;
    (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(function () {
      queued = false;
      run();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) run();                  /* settle after return */
  });
})();
