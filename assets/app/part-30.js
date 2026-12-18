/* z111 cleanup: remove presentation clutter, arrange sections.
   No content, data, routes or features removed. */
(function(){
"use strict";
function txt(e){return (e&&e.textContent||"").trim().replace(/\s+/g," ")}
function hide(e){if(e)e.classList.add("dgClutter")}

function dedupeButtons(){
  /* Duplicate visible buttons (Install App, Acharya, Wishlist…) keep first only.
     Skip cards/grids where repetition is real content. */
  var seen={},keep={ "install app":1,"acharya and contributors":1,"♥ wishlist":1,"wishlist":1,"photo credits":1 };
  document.querySelectorAll("button,a").forEach(function(e){
    if(e.closest(".catGrid,.grid,.herbGrid,.st-layout,.st-rail,.booksSec,.stream"))return;
    var cs=getComputedStyle(e);if(cs.display==="none"||cs.visibility==="hidden"||!e.getBoundingClientRect().height)return;
    var t=txt(e).toLowerCase();
    if(!keep[t])return;
    if(seen[t])hide(e); else seen[t]=1;
  });
}
function homeTidy(){
  /* Remove 01 · / 02 · numbering clutter from section heads */
  document.querySelectorAll(".homeSecHead").forEach(function(h){
    h.querySelectorAll("*").forEach(function(n){
      if(n.children.length===0&&/^\s*0\d\s*·/.test(n.textContent))
        n.textContent=n.textContent.replace(/^\s*0\d\s*·\s*/,"");
    });
  });
}
function lecturesTidy(){
  /* Top Picks repeats the same lectures shown in category rows below */
  document.querySelectorAll("section.stream .inner > div").forEach(function(d){
    if(/^Top Picks/.test(txt(d)))hide(d);
  });
}
function storeTidy(){
  /* "Available now" rail duplicates products already in the main grid */
  document.querySelectorAll(".st-dealsHead,.st-rail").forEach(hide);
}
function stripCounts(root){
  /* Sachait rule: no counts/stats displayed. Strip (143), (10), 119 aushadhis… */
  root.querySelectorAll("option,button,h2,h3,summary,span,div").forEach(function(e){
    if(e.children.length)return;
    var t=e.textContent,n=t.replace(/\s*\(\d+\)/g,"")
      .replace(/—\s*\d+\s+classical plants/i,"")
      .replace(/\s*\(\d+\s+aushadhis?\)/i,"");
    if(n!==t)e.textContent=n;
  });
}
function ayurvedaTidy(){
  var sec=document.querySelector("section.layerOn .herbTools");
  document.querySelectorAll("section").forEach(function(s){
    if(s.querySelector(".herbTools"))stripCounts(s);
  });
  /* Arrange: partner promo after the encyclopedia grid, not before it */
  document.querySelectorAll("section").forEach(function(s){
    var grid=s.querySelector(".herbGrid");if(!grid)return;
    s.querySelectorAll(":scope .dgPartners").forEach(function(p){
      if(p.compareDocumentPosition(grid)&Node.DOCUMENT_POSITION_FOLLOWING)
        grid.parentNode.insertBefore(p,grid.nextSibling);
    });
    /* Fold the many filter selects into one tidy "Filters" fold */
    var tools=s.querySelector(".herbTools");
    if(tools&&!tools.closest(".dgFilterFold")){
      var d=document.createElement("details");d.className="dgFilterFold";
      if(window.innerWidth>760)d.open=true;
      var sum=document.createElement("summary");
      sum.textContent=document.documentElement.lang==="hi"?"छाँटें · Filters":"Filters · छाँटें";
      d.appendChild(sum);tools.parentNode.insertBefore(d,tools);d.appendChild(tools);
    }
  });
}
var pathDone=false;
function pathshalaArrange(){if(pathDone)return;
  /* Clear order: Courses first, summary last. Nodes moved, content kept. */
  var secs=[].slice.call(document.querySelectorAll("section.layerOn")).filter(function(s){
    return /Courses — learn|Study summary|Gurukul batches|This week in the Gurukul|Notes & daily|Chapter tests|Choose your learning/.test(txt(s).slice(0,220));
  });
  if(secs.length<4)return;
  var order=["Courses — learn","Choose your learning","Gurukul batches","This week in the Gurukul","Notes & daily","Chapter tests","Study summary"];
  var parent=secs[0].parentNode,anchor=secs[secs.length-1].nextSibling;
  secs.sort(function(a,b){
    function rank(s){for(var i=0;i<order.length;i++)if(txt(s).indexOf(order[i])>-1)return i;return 99}
    return rank(a)-rank(b);
  }).forEach(function(s){parent.insertBefore(s,anchor)});pathDone=true;
}
function run(){
  try{dedupeButtons();homeTidy();lecturesTidy();storeTidy();ayurvedaTidy();pathshalaArrange()}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
/* SPA layer switches re-render parts; re-tidy gently */
var t,obs=new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){obs.disconnect();run();obs.observe(document.body,{childList:true,subtree:true})},400)});
  obs.observe(document.body,{childList:true,subtree:true});
})();
