/* Shim: the canonical worker is /sw.js (root scope). This fallback
   registration path simply imports it so there is one implementation. */
importScripts("/sw.js");
