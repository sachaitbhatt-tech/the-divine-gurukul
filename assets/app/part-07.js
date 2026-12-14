
(function(){
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced)return;
 function ready(fn){if(document.readyState!=="loading")fn();else document.addEventListener("DOMContentLoaded",fn)}
 ready(function(){
  // scroll reveal (light, once)
  if("IntersectionObserver" in window){
   var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("dgIn");io.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -4% 0px"});
   document.querySelectorAll("section,.catCard").forEach(function(el,i){if(i<90){el.classList.add("dgReveal");io.observe(el)}});
   
  }
  // hero golden dust (very light)
  var hero=document.querySelector(".hero");
  if(hero&&window.innerWidth>320){
   if(getComputedStyle(hero).position==="static")hero.style.position="relative";
   var cv=document.createElement("canvas");cv.id="dgDust";cv.setAttribute("aria-hidden","true");hero.appendChild(cv);
   var ctx=cv.getContext("2d"),W,H,pts=[],run=true;
   function size(){W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight}
   size();window.addEventListener("resize",size,{passive:true});
   var N=Math.min(42,Math.floor(window.innerWidth/28));
   for(var i=0;i<N;i++)pts.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.7,s:.00012+Math.random()*.00035,o:.25+Math.random()*.6,ph:Math.random()*6.28});
   if("IntersectionObserver" in window)new IntersectionObserver(function(es){run=es[0].isIntersecting}).observe(hero);
   (function draw(ts){
     requestAnimationFrame(draw);if(!run||document.hidden)return;
     ctx.clearRect(0,0,W,H);
     pts.forEach(function(p){p.y-=p.s;if(p.y<-.02){p.y=1.02;p.x=Math.random()}
       var tw=.55+.45*Math.sin(ts/900+p.ph);
       ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.r,0,6.283);
       ctx.fillStyle="rgba(222,184,110,"+(p.o*tw).toFixed(3)+")";ctx.fill();});
   })(0);
  }
  // button ripple / press feedback
  document.addEventListener("pointerdown",function(e){
   var b=e.target.closest?e.target.closest("button,.cta,.tab,.chip,.catCard"):null;if(!b)return;
   var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height);
   var sp=document.createElement("span");sp.className="dgRipple";
   sp.style.width=sp.style.height=d+"px";
   sp.style.left=(e.clientX-r.left-d/2)+"px";sp.style.top=(e.clientY-r.top-d/2)+"px";
   b.appendChild(sp);setTimeout(function(){sp.remove()},600);
  },{passive:true});
  // reader page-turn-like transition on content change
  var shell=document.querySelector("#bookShell");
  if(shell&&"MutationObserver" in window){
   var last=0;
   new MutationObserver(function(){
     var now=Date.now();if(now-last<500)return;last=now;
     var inner=shell.firstElementChild;if(inner){inner.classList.remove("dgPageIn");void inner.offsetWidth;inner.classList.add("dgPageIn")}
   }).observe(shell,{childList:true});
  }
 });
})();
