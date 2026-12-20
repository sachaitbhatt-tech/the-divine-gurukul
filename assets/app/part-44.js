/* z183: Lecture section removed (Sachait order). Courses keep guru videos + narration. */
(function(){
"use strict";
function isLecturesPath(p){return p==="/lectures"||p.indexOf("/lectures/")===0||p==="#lectures"||p.indexOf("#lectures")===0;}
function redirect(){
  if(isLecturesPath(location.pathname)||isLecturesPath(location.hash)){
    try{history.replaceState(null,"","/pathshala");}catch(e){}
    if(typeof window.dgGo==="function"){window.dgGo("/pathshala");}
    else{window.dispatchEvent(new PopStateEvent("popstate"));}
  }
}
var css=document.createElement("style");
css.textContent=[
'a[href="/lectures"],a[href^="/lectures?"],a[href^="/lectures#"],a[href="#lectures"]{display:none!important}',
'[data-route="lectures"],[data-page="lectures"],[data-nav="lectures"]{display:none!important}'
].join("\n");
document.head.appendChild(css);
function clean(){
  document.querySelectorAll('a[href="/lectures"],a[href^="/lectures?"],a[href^="/lectures#"]').forEach(function(a){
    var li=a.closest("li"); (li||a).style.display="none";
  });
  /* bottom nav / menu items labelled exactly Lectures / Pravachan */
  document.querySelectorAll("nav a,nav button,.bottomNav a,.bottom-nav a,[class*=bottom] a").forEach(function(a){
    var t=(a.textContent||"").trim();
    if(t==="Lectures"||t==="प्रवचन"||t==="Lecture"){a.style.display="none";}
  });
  /* homepage/hub cards that only link to lectures */
  document.querySelectorAll("a").forEach(function(a){
    var h=a.getAttribute("href")||"";
    if(h==="/lectures"||h.indexOf("/lectures?")===0){
      var card=a.closest("[class*=card],[class*=Card],li,article");
      if(card&&card.querySelectorAll("a").length<=2){card.style.display="none";}
    }
  });
}
redirect();
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",function(){redirect();clean();});}
else{clean();}
new MutationObserver(function(){redirect();clean();}).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("popstate",redirect);
})();
