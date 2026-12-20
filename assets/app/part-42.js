/* z181 Course card video autoplay — Sachait:
   desktop par cursor video ke upar le jane se video start ho,
   phone par jo course screen par hoga uski video chalegi.
   Card par koi option nahi: na aage-piche, na voice, na koi
   controls/overlay — sirf muted video chalegi. Full controls
   sirf lecture player mein (part-37 wahan waise hi rahega).
   Ek samay par ek hi video. Reduced-motion / data-saver par autoplay nahi. */
(function(){
"use strict";
var reduced=false,saveData=false,hoverable=false;
try{reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
try{
 var conn=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 if(conn&&(conn.saveData||/^(slow-)?2g$/.test(conn.effectiveType||'')))saveData=true;
}catch(e){}
try{hoverable=window.matchMedia('(hover: hover) and (pointer: fine)').matches}catch(e){}
var autoOK=!reduced&&!saveData;

var current=null;          /* video jo abhi preview chala raha hai */
var ratios=new Map();      /* video -> screen par dikhai dene ka hissa */

/* card video par controls/overlay bilkul nahi */
function stripControls(v){
 v.setAttribute('data-dg-no-controls','');
 v.removeAttribute('controls');
 v.muted=true;v.setAttribute('muted','');
 v.playsInline=true;v.setAttribute('playsinline','');
 v.loop=true;v.tabIndex=-1;
 v.style.pointerEvents='none';
 var wrap=v.closest('.dgVidWrap');
 if(wrap&&wrap.parentNode){
  wrap.parentNode.insertBefore(v,wrap);
  wrap.remove();
 }
 var box=v.closest('.dgCrVid');
 if(box)box.querySelectorAll('.dgVidUI,.dgCrSound').forEach(function(n){n.remove()});
}
function pauseAuto(v){
 if(!v||v.paused)return;
 v.pause();
 if(current===v)current=null;
}
function hydrate(v){
 if(v.dataset.dgPoster&&!v.getAttribute('poster'))v.poster=v.dataset.dgPoster;
 if(v.dataset.dgSrc&&!v.getAttribute('src')){v.src=v.dataset.dgSrc;}
}
function playPreview(v,how){
 if(!autoOK||!v)return;
 hydrate(v);
 if(current&&current!==v)pauseAuto(current);
 document.querySelectorAll('.dgCrVid video').forEach(function(o){
  if(o!==v&&!o.paused)pauseAuto(o);
 });
 stripControls(v);
 if(v.preload==='none')v.preload='metadata';
 v.dataset.dgMode=how;current=v;
 var p=v.play();if(p&&p.catch)p.catch(function(){});
}

/* phone: screen par sabse zyada dikhne wala course chalega */
var io=null;
function pickMostVisible(){
 if(hoverable||!autoOK)return;
 var best=null,bestR=0;
 ratios.forEach(function(r,v){
  if(!v.isConnected){ratios.delete(v);return}
  if(r>bestR){bestR=r;best=v}
 });
 if(best&&bestR>=0.55){
  if(best!==current||best.paused)playPreview(best,'scroll');
 }else if(current&&current.dataset.dgMode==='scroll'){
  pauseAuto(current);
 }
}
if('IntersectionObserver' in window){
 io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
   ratios.set(en.target,en.intersectionRatio);
   if(en.intersectionRatio===0&&!en.target.paused)pauseAuto(en.target);
  });
  pickMostVisible();
 },{threshold:[0,0.1,0.25,0.4,0.55,0.7,0.85,1]});
}

var nearIO=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
 es.forEach(function(en){if(en.isIntersecting){hydrate(en.target);nearIO.unobserve(en.target);}});
},{rootMargin:'500px 0px'}):null;
function wire(v){
 stripControls(v);
 if(nearIO)nearIO.observe(v);else hydrate(v);
 if(v.dataset.dgAuto181)return;
 v.dataset.dgAuto181='1';
 var box=v.closest('.dgCrVid')||v.parentElement;
 /* desktop: cursor upar = start, cursor hata = band */
 if(hoverable&&autoOK){
  box.addEventListener('mouseenter',function(){playPreview(v,'hover')});
  box.addEventListener('mouseleave',function(){
   if(v.dataset.dgMode==='hover')pauseAuto(v);
  });
 }
 if(io)io.observe(v);
 /* awaaz kabhi nahi — card sirf muted preview hai */
 v.addEventListener('volumechange',function(){
  if(!v.muted){v.muted=true;v.setAttribute('muted','')}
 });
 v.addEventListener('pause',function(){if(current===v)current=null});
}
function scan(){
 document.querySelectorAll('.dgCrVid video').forEach(wire);
 pickMostVisible();
}
document.addEventListener('visibilitychange',function(){
 if(document.hidden&&current)pauseAuto(current);
});
var mo=new MutationObserver(function(muts){
 for(var i=0;i<muts.length;i++){
  if(muts[i].addedNodes.length){scan();return}
 }
});
function start(){
 scan();
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
else start();
})();
