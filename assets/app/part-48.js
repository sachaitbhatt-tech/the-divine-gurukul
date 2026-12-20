/* z188 Speed: page DOM halka (CEO audit 2026-12-20).
   Har page par 223 images / 13 videos / ~10,000 DOM nodes the,
   kyunki saare sections ek saath DOM mein bane rehte hain, chahe
   dikh sirf ek raha ho. Ab jo section nahi dikh raha, woh DOM se
   park (detach) ho jata hai — nodes waise ke waise bache rehte
   hain, listeners/state sath — aur navigation par showPage se
   pehle wapas aa jata hai. Parked section ki images/videos load
   bhi nahi hoti. Language/search par sab wapas aakar phir park
   hota hai, taaki koi module khali DOM na dekhe. */
(function(){
"use strict";
var parked={};            /* id -> {el, marker} */
var parkTimer=null;
var stats={parked:0,restored:0,nodesParked:0};

function sections(){
  return Array.prototype.slice.call(
    document.querySelectorAll("main>section[id],main>#homeLayer"));
}
function isShown(el){
  return el.classList.contains("layerOn");
}
function busy(el){
  if(el.contains(document.activeElement)&&document.activeElement!==document.body)return true;
  var vids=el.querySelectorAll("video");
  for(var i=0;i<vids.length;i++){if(!vids[i].paused&&!vids[i].ended)return true;}
  return false;
}
function park(el){
  if(!el||!el.parentNode||parked[el.id])return;
  if(isShown(el)||busy(el))return;
  if(getComputedStyle(el).display!=="none")return;
  var marker=document.createComment("dg-park:"+el.id);
  el.parentNode.insertBefore(marker,el);
  stats.nodesParked+=el.querySelectorAll("*").length+1;
  parked[el.id]={el:el,marker:marker};
  el.remove();
  stats.parked++;
}
function restore(id){
  var p=parked[id];if(!p)return false;
  delete parked[id];
  if(p.marker.parentNode)p.marker.parentNode.insertBefore(p.el,p.marker);
  p.marker.remove();
  stats.restored++;
  return true;
}
function restoreAll(){
  Object.keys(parked).forEach(restore);
}
function parkHidden(){
  sections().forEach(park);
}
function schedulePark(ms){
  if(parkTimer)clearTimeout(parkTimer);
  parkTimer=setTimeout(function(){
    parkTimer=null;
    if("requestIdleCallback" in window)
      requestIdleCallback(parkHidden,{timeout:1500});
    else parkHidden();
  },ms==null?600:ms);
}

/* navigation: chunk-08 showPage hook se target sections pehle wapas */
var PAGE_SECS={
 home:[],books:["books","scriptures","library"],
 autobiographies:["autobiographies"],lectures:["lectures"],
 pathshala:["adhyayan","guru-gyaan","courses","live","material","tests","paths"],
 ayurveda:["ayurveda"],yoga:["wisdom","yoga","kalas","gurukul"],
 store:["store"],about:["about","photoCredits","terms","privacy","refund","contact"]
};
var PATH_PAGE={"/":"home","/books":"books","/autobiographies":"autobiographies",
 "/scriptures":"books","/library":"books","/pathshala":"pathshala",
 "/ayurveda":"ayurveda","/yoga":"yoga","/kalas":"yoga","/store":"store",
 "/about":"about","/privacy":"about","/photo-credits":"about"};
window.dgRestorePage=function(page,sectionId){
  (PAGE_SECS[page]||[]).forEach(restore);
  if(page==="home")restore("homeLayer");
  if(sectionId)restore(sectionId);
  schedulePark(900);
};
window.dgSchedulePark=schedulePark;
/* belt: internal link click capture — router se pehle restore */
document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;
  if(!a)return;
  var path=(a.getAttribute("href")||"").split(/[?#]/)[0].replace(/\/+$/,"")||"/";
  var page=PATH_PAGE[path];
  if(page)window.dgRestorePage(page,null);
  else if(/^\/books\//.test(path))window.dgRestorePage("books",null);
  else if(/^\/ayurveda\//.test(path))window.dgRestorePage("ayurveda",null);
  else if(/^\/autobiographies\//.test(path))window.dgRestorePage("autobiographies",null);
},true);

/* language badalna / global search: modules poora DOM dekhte hain,
   isliye sab wapas lao, kaam ho jaye toh phir park kar do */
document.addEventListener("click",function(e){
  var t=e.target;
  if(!t||!t.closest)return;
  if(t.closest("#dgLangPill,.dgLangPop,#globalSearchBtn,[data-lang]")){
    restoreAll();
    schedulePark(4000);
  }
},true);

/* homepage ke neeche wale hisse: screen ke paas aane par hi layout */
var st=document.createElement("style");
st.textContent=
 "#homeLayer>*:nth-child(n+3){content-visibility:auto;contain-intrinsic-size:auto 640px}"+
 "main>section .dgGrid,main>section .cr-grid{content-visibility:auto;contain-intrinsic-size:auto 800px}";
document.head.appendChild(st);

window.dgParkStats=function(){
  return {parkedNow:Object.keys(parked),parkedTotal:stats.parked,
    restoredTotal:stats.restored,nodesParked:stats.nodesParked,
    domNodes:document.querySelectorAll("*").length,
    imgs:document.images.length,
    vids:document.querySelectorAll("video").length};
};
window.dgRestoreAll=restoreAll;

/* pehla park: load ke baad idle mein, taaki first paint na ruke */
if(document.readyState==="complete")schedulePark(1200);
else window.addEventListener("load",function(){schedulePark(1200)});
})();
