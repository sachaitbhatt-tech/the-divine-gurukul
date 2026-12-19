/* Guru Parichay intro videos z138 — click to play only */
(function(){
var GURU_INTROS=[
 ["gita","Bhagavad Gita","भगवद्गीता"],
 ["vedas","Vedas","वेद"],
 ["upanishads","Upanishads & Darshana","उपनिषद व दर्शन"],
 ["ayurveda","Ayurveda & Aushadhi","आयुर्वेद व औषधि"],
 ["yoga","Yoga","योग"],
 ["sanskrit","Sanskrit","संस्कृत"],
 ["puranas","Puranas & Katha","पुराण व कथा"],
 ["kalas","64 Kalas","६४ कला"],
 ["pathshala","Pathshala","पाठशाला"]
];
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function build(){
 var rails=document.getElementById("rails");
 if(!rails||document.getElementById("guruIntro"))return;
 var sec=document.createElement("section");
 sec.id="guruIntro";sec.className="guruIntro";
 sec.setAttribute("aria-label","Guru Parichay");
 var cards=GURU_INTROS.map(function(g){
  var name=hi()?g[2]:g[1];
  var label=hi()?"गुरु परिचय · Intro":"Guru Parichay · Intro";
  return '<button type="button" class="guruCard" data-guru="'+g[0]+'" data-name="'+name+'" aria-label="'+label+': '+name+'">'
   +'<span class="guruThumb"><img loading="lazy" decoding="async" src="/assets/videos/guru-'+g[0]+'.jpg" alt=""><span class="guruPlay" aria-hidden="true">▶</span></span>'
   +'<span class="guruName">'+name+'</span>'
   +'<span class="guruLabel">'+label+'</span></button>';
 }).join("");
 sec.innerHTML='<div class="guruHead"><span class="guruEyebrow">'+(hi()?"गुरु परिचय":"Guru Parichay")+'</span>'
  +'<h3>'+(hi()?"हर विषय के गुरु से मिलिए":"Meet the guru of each subject")+'</h3>'
  +'<p>'+(hi()?"ये छोटे परिचय वीडियो हैं — विषय की शुरुआत, पूरा व्याख्यान नहीं।":"Short introduction videos — the beginning of each subject, not the full lecture.")+'</p></div>'
  +'<div class="guruGrid">'+cards+'</div>';
 var tools=rails.parentNode.querySelector(".tools");
 if(tools)tools.parentNode.insertBefore(sec,tools);else rails.parentNode.insertBefore(sec,rails);
 sec.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest(".guruCard"):null;
  if(b)openGuru(b.getAttribute("data-guru"),b.getAttribute("data-name"));
 });
}
function openGuru(id,name){
 closeGuru();
 var label=hi()?"गुरु परिचय · Intro":"Guru Parichay · Intro";
 var m=document.createElement("div");
 m.id="guruModal";m.className="guruModal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label",label+": "+name);
 m.innerHTML='<div class="guruBox"><div class="guruBoxHead"><div><span class="guruEyebrow">'+label+'</span><h3>'+name+'</h3></div>'
  +'<button type="button" class="guruClose" aria-label="Close">✕</button></div>'
  +'<video controls playsinline preload="none" poster="/assets/videos/guru-'+id+'.jpg" src="/assets/videos/guru-'+id+'.mp4"></video></div>';
 document.body.appendChild(m);
 m.querySelector(".guruClose").addEventListener("click",closeGuru);
 m.addEventListener("click",function(e){if(e.target===m)closeGuru()});
 document.addEventListener("keydown",escKey);
 var v=m.querySelector("video");
 v.play().catch(function(){});
 m.querySelector(".guruClose").focus();
}
function escKey(e){if(e.key==="Escape")closeGuru()}
function closeGuru(){
 var m=document.getElementById("guruModal");
 if(!m)return;
 var v=m.querySelector("video");
 if(v){v.pause();v.removeAttribute("src");v.load()}
 m.remove();
 document.removeEventListener("keydown",escKey);
}
window.dgCloseGuruIntro=closeGuru;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
new MutationObserver(function(){build()}).observe(document.documentElement,{childList:true,subtree:true});
})();
