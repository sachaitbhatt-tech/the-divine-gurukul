/* Divine Gurukul video controls z175
   YouTube/PW style: -5s/+5s, centre play, seek, time, mute, speed,
   fullscreen; auto-hide after 2.5s idle while playing, tap to show.
   Minimal overlay so the screen never looks cluttered. */
(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function L(en,hn){return hi()?hn:en}
var ICON={
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L6 7l6 6V9a6 6 0 1 1-6 6H4a8 8 0 1 0 8-10z"/></svg>',
 fwd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1l6 6-6 6V9a6 6 0 1 0 6 6h2a8 8 0 1 1-8-10z"/></svg>',
 vol:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
 mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7z"/></svg>',
 full:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>'
};
function fmt(s){
 if(!isFinite(s)||s<0)s=0;
 s=Math.floor(s);
 var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
 return (h?h+":"+(m<10?"0":""):"")+m+":"+(x<10?"0":"")+x;
}
function enhance(v){
 if(!v||v.dataset.dgVid||v.hasAttribute("data-dg-no-controls"))return;
 v.dataset.dgVid="1";
 v.removeAttribute("controls");
 var wrap=document.createElement("div");
 wrap.className="dgVidWrap";wrap.tabIndex=0;
 wrap.setAttribute("role","group");
 wrap.setAttribute("aria-label",L("Video player","वीडियो प्लेयर"));
 v.parentNode.insertBefore(wrap,v);wrap.appendChild(v);

 var ui=document.createElement("div");ui.className="dgVidUI";
 ui.innerHTML=
  '<div class="dgVidFlash dgL" aria-hidden="true">−5s</div>'
 +'<div class="dgVidFlash dgR" aria-hidden="true">+5s</div>'
 +'<div class="dgVidCentre">'
 + '<button type="button" class="dgVidBtn dgVidSkip dgBack" aria-label="'+L("Back 5 seconds","5 सेकंड पीछे")+'">'+ICON.back+'<span>5</span></button>'
 + '<button type="button" class="dgVidBtn dgVidMain" aria-label="'+L("Play","चलाएँ")+'">'+ICON.play+'</button>'
 + '<button type="button" class="dgVidBtn dgVidSkip dgFwd" aria-label="'+L("Forward 5 seconds","5 सेकंड आगे")+'">'+ICON.fwd+'<span>5</span></button>'
 +'</div>'
 +'<div class="dgVidBar"><div class="dgVidSeekRow">'
 + '<button type="button" class="dgVidBtn dgMute" aria-label="'+L("Mute","आवाज़ बंद करें")+'">'+ICON.vol+'</button>'
 + '<input class="dgVidVol" type="range" min="0" max="1" step="0.05" value="1" aria-label="'+L("Volume","आवाज़")+'">'
 + '<span class="dgVidTime">0:00 / 0:00</span>'
 + '<input class="dgVidSeek" type="range" min="0" max="1000" value="0" aria-label="'+L("Seek","आगे-पीछे करें")+'">'
 + '<button type="button" class="dgVidBtn dgVidSpeed" aria-label="'+L("Playback speed","चलने की गति")+'">1×</button>'
 + '<button type="button" class="dgVidBtn dgFull" aria-label="'+L("Fullscreen","पूरी स्क्रीन")+'">'+ICON.full+'</button>'
 +'</div></div>';
 wrap.appendChild(ui);

 var main=ui.querySelector(".dgVidMain"),seek=ui.querySelector(".dgVidSeek"),
     time=ui.querySelector(".dgVidTime"),mute=ui.querySelector(".dgMute"),
     vol=ui.querySelector(".dgVidVol"),speed=ui.querySelector(".dgVidSpeed"),
     flashL=ui.querySelector(".dgL"),flashR=ui.querySelector(".dgR");
 var hideTimer=null,seeking=false,speeds=[0.75,1,1.25,1.5,2],si=1;

 function show(){
  wrap.classList.remove("dgVidHide");
  clearTimeout(hideTimer);
  if(!v.paused&&!v.ended)hideTimer=setTimeout(hide,2500);
 }
 function hide(){if(!v.paused&&!v.ended&&!seeking)wrap.classList.add("dgVidHide")}
 function sync(){
  main.innerHTML=v.paused?ICON.play:ICON.pause;
  main.setAttribute("aria-label",v.paused?L("Play","चलाएँ"):L("Pause","रोकें"));
  var d=v.duration||0;
  time.textContent=fmt(v.currentTime)+" / "+fmt(d);
  if(!seeking&&d){seek.value=Math.round(v.currentTime/d*1000)}
  seek.style.setProperty("--dgp",(d?v.currentTime/d*100:0)+"%");
  mute.innerHTML=(v.muted||v.volume===0)?ICON.mute:ICON.vol;
  mute.setAttribute("aria-label",(v.muted||v.volume===0)?L("Unmute","आवाज़ चालू करें"):L("Mute","आवाज़ बंद करें"));
 }
 function toggle(){if(v.paused){v.play().catch(function(){})}else{v.pause()}show()}
 function jump(sec){
  var d=v.duration||0;
  v.currentTime=Math.max(0,Math.min(d||1e9,v.currentTime+sec));
  var f=sec<0?flashL:flashR;
  f.classList.remove("dgOn");void f.offsetWidth;f.classList.add("dgOn");
  sync();show();
 }
 main.addEventListener("click",function(e){e.stopPropagation();toggle()});
 ui.querySelector(".dgBack").addEventListener("click",function(e){e.stopPropagation();jump(-5)});
 ui.querySelector(".dgFwd").addEventListener("click",function(e){e.stopPropagation();jump(5)});
 mute.addEventListener("click",function(e){e.stopPropagation();v.muted=!v.muted;sync();show()});
 vol.addEventListener("input",function(){v.volume=+vol.value;v.muted=v.volume===0;sync();show()});
 vol.addEventListener("click",function(e){e.stopPropagation()});
 speed.addEventListener("click",function(e){
  e.stopPropagation();si=(si+1)%speeds.length;v.playbackRate=speeds[si];
  speed.textContent=speeds[si]+"×";show();
 });
 ui.querySelector(".dgFull").addEventListener("click",function(e){
  e.stopPropagation();
  if(document.fullscreenElement){document.exitFullscreen()}
  else if(wrap.requestFullscreen){wrap.requestFullscreen().catch(function(){})}
  else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen()}
  show();
 });
 seek.addEventListener("pointerdown",function(){seeking=true;show()});
 seek.addEventListener("input",function(){
  var d=v.duration||0;if(d)v.currentTime=seek.value/1000*d;sync();show();
 });
 seek.addEventListener("change",function(){seeking=false;show()});
 seek.addEventListener("click",function(e){e.stopPropagation()});

 /* Tap screen: show controls; double-tap left/right = -/+5s (YouTube). */
 var lastTap=0,lastX=0;
 wrap.addEventListener("click",function(e){
  if(e.target.closest("button,input"))return;
  var now=Date.now(),r=wrap.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
  if(now-lastTap<320&&Math.abs(x-lastX)<0.35){
   lastTap=0;
   if(x<0.4)jump(-5);else if(x>0.6)jump(5);else toggle();
   return;
  }
  lastTap=now;lastX=x;
  if(wrap.classList.contains("dgVidHide"))show();
  else if(!v.paused){/* wait briefly: a second tap may be a double-tap seek */
   setTimeout(function(){if(Date.now()-lastTap>=300)hide()},320);
  }else show();
 });
 ["mousemove","touchstart"].forEach(function(ev){
  wrap.addEventListener(ev,function(){if(!wrap.classList.contains("dgVidHide"))show()},{passive:true});
 });
 wrap.addEventListener("mouseleave",hide);
 wrap.addEventListener("keydown",function(e){
  if(e.target.tagName==="INPUT")return;
  if(e.key===" "||e.key==="k"){e.preventDefault();toggle()}
  else if(e.key==="ArrowLeft"){e.preventDefault();jump(-5)}
  else if(e.key==="ArrowRight"){e.preventDefault();jump(5)}
  else if(e.key==="f"){ui.querySelector(".dgFull").click()}
  else if(e.key==="m"){v.muted=!v.muted;sync();show()}
 });
 ["play","pause","timeupdate","loadedmetadata","durationchange","volumechange","ended","seeked"]
  .forEach(function(ev){v.addEventListener(ev,function(){sync();if(ev==="play")show();if(ev==="pause"||ev==="ended")show()})});
 sync();show();
}
function scan(){document.querySelectorAll("video").forEach(enhance)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else scan();
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
window.dgEnhanceVideo=enhance;
})();
