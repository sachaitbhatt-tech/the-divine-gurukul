/* z166 polish layer: speed, safety, sharing, update notice.
   No tracking, no new toggles, no content changes. */
(function () {
  "use strict";
  var hindi = function () {
    try { return (localStorage.getItem("dgLang") || document.documentElement.lang || "").indexOf("hi") === 0; }
    catch (e) { return false; }
  };

  /* --- Toast (app update / connection) --- */
  var toast, toastTimer;
  function showToast(msg, actionLabel, action) {
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "dgPolishToast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = "";
    var span = document.createElement("span");
    span.textContent = msg;
    toast.appendChild(span);
    if (actionLabel && action) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = actionLabel;
      b.addEventListener("click", action);
      toast.appendChild(b);
    }
    requestAnimationFrame(function () { toast.classList.add("on"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("on"); }, action ? 12000 : 4500);
  }

  /* --- Service-worker update: tell the reader, never force a reload --- */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) return;
      reg.addEventListener("updatefound", function () {
        var sw = reg.installing;
        if (!sw) return;
        sw.addEventListener("statechange", function () {
          if (sw.state === "installed" && navigator.serviceWorker.controller) {
            showToast(
              hindi() ? "Gurukul ka naya roop taiyaar hai." : "A fresher Gurukul is ready.",
              hindi() ? "Refresh karein" : "Refresh",
              function () { location.reload(); }
            );
          }
        });
      });
    }).catch(function () {});
  }

  /* --- Connection changes: honest, brief --- */
  window.addEventListener("offline", function () {
    showToast(hindi() ? "Internet band hai — khuli hui kitaabein offline padh sakte hain."
                       : "You are offline — books you have opened can still be read.");
  });
  window.addEventListener("online", function () {
    showToast(hindi() ? "Internet wapas aa gaya." : "Back online.");
  });

  /* --- Speculation rules: gentle prefetch of same-site pages (Chromium) --- */
  try {
    if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
      var spec = document.createElement("script");
      spec.type = "speculationrules";
      spec.textContent = JSON.stringify({
        prefetch: [{
          source: "document",
          where: { and: [
            { href_matches: "/*" },
            { not: { href_matches: ["/login*", "/register*", "/store*", "/*.html", "/*\\?*"] } },
            { not: { selector_matches: "[download],[rel~=nofollow],[rel~=sponsored]" } }
          ]},
          eagerness: "moderate"
        }]
      });
      document.head.appendChild(spec);
    }
  } catch (e) {}

  /* --- Dynamic media + links: lazy below-fold images, safe external links --- */
  var AFFILIATE = /(^|\.)(earnkaro\.com|bitli\.in|fktr\.in|flipkart\.com|amazon\.[a-z.]+)$/i;
  function polish(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("img:not([data-dg-polished])").forEach(function (img) {
      img.dataset.dgPolished = "1";
      if (!img.hasAttribute("decoding")) img.decoding = "async";
      var r = img.getBoundingClientRect();
      var hero = img.classList.contains("bg") || img.closest("header") || r.top < innerHeight * 0.6;
      if (!hero && !img.hasAttribute("loading")) {
        img.loading = "lazy";
        if (!img.hasAttribute("fetchpriority")) img.fetchPriority = "low";
      }
    });
    root.querySelectorAll('a[target="_blank"]:not([data-dg-polished])').forEach(function (a) {
      a.dataset.dgPolished = "1";
      var rel = new Set((a.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
      rel.add("noopener");
      try { if (AFFILIATE.test(new URL(a.href).hostname)) { rel.add("sponsored"); rel.add("nofollow"); } } catch (e) {}
      a.setAttribute("rel", Array.from(rel).join(" "));
    });
    root.querySelectorAll('input[type="search"]:not([data-dg-polished])').forEach(function (i) {
      i.dataset.dgPolished = "1";
      i.setAttribute("enterkeyhint", "search");
      i.setAttribute("autocapitalize", "off");
      i.setAttribute("spellcheck", "false");
    });
    root.querySelectorAll('input[type="email"]:not([data-dg-polished])').forEach(function (i) {
      i.dataset.dgPolished = "1";
      i.setAttribute("enterkeyhint", "next");
    });
  }
  polish(document);
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    (window.requestIdleCallback || function (f) { setTimeout(f, 120); })(function () {
      queued = false;
      polish(document);
      syncShareMeta();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* --- Sharing meta follows the open page (SPA routes) --- */
  var lastUrl = "";
  function setMeta(sel, val) {
    var m = document.querySelector(sel);
    if (m && val) m.setAttribute("content", val);
  }
  function syncShareMeta() {
    var url = location.origin + location.pathname;
    if (url === lastUrl) return;
    lastUrl = url;
    var title = document.title || "The Divine Gurukul";
    var desc = (document.querySelector('meta[name="description"]') || {}).content || "";
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute("href", url);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[name="twitter:title"]', title);
    if (desc) {
      setMeta('meta[property="og:description"]', desc);
      setMeta('meta[name="twitter:description"]', desc);
    }
  }
  syncShareMeta();
  window.addEventListener("popstate", syncShareMeta);

  /* --- "/" opens search, like every good library --- */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
    var input = document.getElementById("gInput");
    var btn = document.querySelector(".searchBtn,[data-open-search]");
    if (input && input.offsetParent) { e.preventDefault(); input.focus(); }
    else if (btn) { e.preventDefault(); btn.click(); }
  });
})();
