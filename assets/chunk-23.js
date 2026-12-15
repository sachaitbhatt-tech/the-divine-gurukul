
/* Final layer: compliance-page routing, reader contents window with a
   single page scroll, lazy UI-translation loading, live grantha count
   in the books introduction. No content or feature is removed. */
(function(){
 "use strict";
 var POLICIES=["terms","privacy","refund","contact"];
 function syncPolicies(scroll){
  var h=(location.hash||"").replace(/^#/,"");
  if(POLICIES.indexOf(h)<0){
   var pp=(location.pathname||"").replace(/^\//,"").replace(/\/$/,"");
   if(POLICIES.indexOf(pp)>=0)h=pp;
  }
  var isPolicy=POLICIES.indexOf(h)>=0;
  POLICIES.forEach(function(id){
   var el=document.getElementById(id);
   if(el)el.hidden=(id!==h);
  });
  document.querySelectorAll(".dgPolicy .dgEn").forEach(function(el){el.hidden=(typeof lang!=="undefined"&&lang==="hi")});
  document.querySelectorAll(".dgPolicy .dgHi").forEach(function(el){el.hidden=!(typeof lang!=="undefined"&&lang==="hi")});
  if(isPolicy&&scroll){
   var target=document.getElementById(h);
   if(target)setTimeout(function(){
    var y=target.getBoundingClientRect().top+window.scrollY-72;
    window.scrollTo({top:Math.max(0,y),behavior:"auto"});
   },60);
  }
  return isPolicy;
 }
 document.addEventListener("click",function(ev){
  var a=ev.target.closest?ev.target.closest("a[href]"):null;
  if(!a)return;
  var href=a.getAttribute("href")||"";
  var id=href.charAt(0)==="#"?href.slice(1):href.replace(/^\//,"").split(/[?#]/)[0];
  if(POLICIES.indexOf(id)>=0)setTimeout(function(){syncPolicies(true)},30);
  else if(id)setTimeout(function(){syncPolicies(false)},30);
 });
 window.addEventListener("hashchange",function(){syncPolicies(true)});
 window.addEventListener("popstate",function(){setTimeout(function(){syncPolicies(true)},30)});

 function fixBooksDesc(){
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(!bd||typeof BOOKS==="undefined")return;
  var n=BOOKS.length;
  var txt=bd.textContent;
  if(typeof lang!=="undefined"&&lang==="hi"){
   txt=txt.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+n+" ग्रन्थ")
          .replace("ब्रह्म, नारद और मार्कण्डेय पुराण","ब्रह्म, विष्णु, शिव, भागवत, नारद, मार्कण्डेय, अग्नि, लिङ्ग, वराह और वामन पुराण");
  }else if(typeof lang==="undefined"||lang==="en"){
   txt=txt.replace(/^Ninety-two granthas/,n+" granthas")
          .replace("the Brahma, Narada and Markandeya Puranas complete","the Brahma, Vishnu, Shiva, Bhagavata, Narada, Markandeya, Agni, Linga, Varaha and Vamana Puranas complete");
  }else{
   txt=txt.replace(/^\d+/,String(n));
  }
  if(txt!==bd.textContent)bd.textContent=txt;
 }

 /* Lazy UI translations: /assets/js/fe9159030f6473763134.js loads only when a language
    beyond English/Hindi is chosen; English and Hindi never wait for it. */
 var langUiState=window.__dgUI?"ready":"idle";
 function loadLangUi(done){
  if(window.__dgUI){langUiState="ready";done&&done();return}
  if(langUiState==="loading"){setTimeout(function(){loadLangUi(done)},120);return}
  langUiState="loading";
  var sc=document.createElement("script");
  sc.src="/assets/js/fe9159030f6473763134.js";
  sc.onload=function(){langUiState="ready";done&&done()};
  sc.onerror=function(){langUiState="idle";done&&done()};
  document.head.appendChild(sc);
 }
 if(typeof window.applyLang==="function"){
  var _applyLangFinal=window.applyLang;
  window.applyLang=function(code){
   if(code&&code!=="en"&&code!=="hi"&&!window.__dgUI){
    var sel=document.getElementById("langSel");if(sel)sel.value=code;
    loadLangUi(function(){_applyLangFinal(code);fixBooksDesc();syncPolicies(false)});
    return;
   }
   _applyLangFinal(code);
   fixBooksDesc();syncPolicies(false);
  };
 }
 if(typeof lang!=="undefined"&&lang!=="en"&&lang!=="hi"&&!window.__dgUI){
  loadLangUi(function(){if(typeof window.applyLang==="function")window.applyLang(lang)});
 }

 /* Reader: contents window around the open chapter, expandable in
    place; the reader itself is the only scroll container. */
 var shell=document.getElementById("bookShell");
 var reader=document.getElementById("bookReader");
 var wantTop=false;
 function tocLabels(){
  var hi=(typeof lang!=="undefined"&&lang==="hi");
  return hi?{all:function(n){return "सभी "+n+" अध्याय देखें"},less:"कम देखें"}
           :{all:function(n){return "Show all "+n+" contents"},less:"Show fewer contents"};
 }
 function normalizeReader(){
  if(!shell)return;
  shell.querySelectorAll(".coverPage .fullBadge,.coverPage .selBadge").forEach(function(badge){
   var wrap=badge.parentElement;
   if(wrap&&wrap.parentElement&&wrap.parentElement.classList.contains("coverPage"))wrap.classList.add("dgBadgeWrap");
  });
  shell.querySelectorAll(".coverPage > div").forEach(function(div){
   if(!div.textContent.trim()&&!div.children.length)div.style.display="none";
  });
  var panels=shell.querySelectorAll(".dlPanel");
  for(var pi=1;pi<panels.length;pi++)panels[pi].remove();
  var side=shell.querySelector(".bookSide");
  var toc=side?side.querySelector(".tocWrap"):null;
  if(toc&&!toc.dataset.dgWindow){
   var items=Array.prototype.slice.call(toc.querySelectorAll(".tocBtn"));
   var room=Math.max(8,Math.min(22,Math.floor((window.innerHeight-540)/48)));
   if(items.length>room+2){
    toc.dataset.dgWindow="1";
    var active=0;
    items.forEach(function(btn,i){if(btn.classList.contains("on"))active=i});
    var start=Math.max(1,Math.min(active-Math.floor(room/2),items.length-room));
    var end=Math.min(items.length,start+room);
    var labels=tocLabels();
    var toggle=document.createElement("button");
    toggle.type="button";toggle.className="dgTocToggle";
    toggle.setAttribute("aria-expanded","false");
    toggle.textContent=labels.all(items.length);
    function paint(open){
     items.forEach(function(btn,i){
      btn.style.display=(open||i===0||(i>=start&&i<end))?"":"none";
     });
     toggle.textContent=open?labels.less:labels.all(items.length);
     toggle.setAttribute("aria-expanded",open?"true":"false");
     if(side)side.classList.toggle("dgTocOpen",open);
    }
    toggle.addEventListener("click",function(){
     paint(toggle.getAttribute("aria-expanded")!=="true");
    });
    toc.appendChild(toggle);
    paint(false);
   }
  }
  if(wantTop&&reader){wantTop=false;reader.scrollTop=0}
 }
 if(shell&&reader){
  shell.addEventListener("click",function(ev){
   var btn=ev.target.closest?ev.target.closest(".tocBtn"):null;
   if(btn)wantTop=true;
  },true);
  if("MutationObserver" in window){
   var mo=new MutationObserver(function(){normalizeReader()});
   mo.observe(shell,{childList:true});
  }
  normalizeReader();
 }
 fixBooksDesc();
 syncPolicies(true);
})();
