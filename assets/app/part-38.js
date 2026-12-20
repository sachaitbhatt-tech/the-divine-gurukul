/* Divine Gurukul tidy filter folds z176
   Sachait: "store mein bhi filter ko dabate hi option khule, mess create
   mat karo; jahan aisi cheezein ho sakti hain wahan aise hi option banao."
   Always-open option blocks become one clean tap-to-open fold; the chosen
   option stays visible on the closed fold. Search boxes stay outside.
   Ayurveda filters, lecture settings, reader Aa and hub panels were
   already tap-to-open; Ayurveda fold gains the chosen-option summary. */
(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function L(en,hn){return hi()?hn:en}
var css=document.createElement("style");
css.textContent=
".dgFold176{margin:10px 0 14px;border:1px solid rgba(197,161,90,.5);border-radius:14px;padding:4px 14px;background:rgba(197,161,90,.07)}"+
".dgFold176>summary{cursor:pointer;font-weight:600;list-style:none;display:flex;align-items:center;gap:10px;min-height:48px;padding:6px 2px}"+
".dgFold176>summary::-webkit-details-marker{display:none}"+
".dgFold176>summary .dgFoldLbl{white-space:nowrap}"+
".dgFold176>summary .dgFoldSel{margin-left:auto;font-weight:500;font-size:.85em;color:#8a6d2f;background:rgba(197,161,90,.18);border:1px solid rgba(197,161,90,.45);border-radius:999px;padding:3px 12px;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".dgFold176>summary .dgFoldSel:empty{display:none}"+
".dgFold176>summary::after{content:'▾';color:#C5A15A;font-size:1.05em}"+
".dgFold176[open]>summary::after{content:'▴'}"+
".dgFold176>.dgFoldBody{padding:2px 0 12px}"+
"#store .st-layout{grid-template-columns:1fr}"+
".dgFold176 .st-filters{position:static;margin-top:10px}"+
".dgFold176 .tools{display:block}"+
"html[data-theme=dark] .dgFold176{background:rgba(197,161,90,.10)}"+
"html[data-theme=dark] .dgFold176>summary .dgFoldSel{color:#e8cf9a}";
document.head.appendChild(css);

function clean(t){return (t||"").replace(/\s+/g," ").replace(/\s*\(\d+\)\s*$/,"").trim()}
function selectedText(root){
  var parts=[];
  root.querySelectorAll(".on,.active,[aria-selected='true'],[aria-pressed='true']").forEach(function(e){
    if(e.tagName==="SUMMARY")return;
    var t=clean(e.textContent);
    if(t&&t.length<42&&parts.indexOf(t)<0&&!/^all$/i.test(t))parts.push(t);
  });
  root.querySelectorAll("select").forEach(function(s){
    var o=s.options[s.selectedIndex];
    if(!o)return;
    var t=clean(o.textContent);
    /* skip the plain default choices so the summary stays quiet */
    if(t&&!/^(all\b|show all|sort:? ?shelf order|shelf order|popularity|sort: popularity|name a|normal$|default|any\b|none\b)/i.test(t)
       &&parts.indexOf(t)<0)parts.push(t.replace(/^sort:\s*/i,""));
  });
  root.querySelectorAll("input[type=checkbox]:checked,input[type=radio]:checked").forEach(function(c){
    var lab=c.closest("label"),t=lab?clean(lab.textContent):"";
    if(t&&t.length<42&&!/^all\b/i.test(t)&&parts.indexOf(t)<0)parts.push(t);
  });
  return parts.slice(0,3).join(" · ");
}
function refresh(d){
  var sel=d.querySelector(":scope>summary .dgFoldSel");
  if(sel)sel.textContent=selectedText(d);
}
function fold(nodes,labelEn,labelHi,anchor,closedAlways){
  nodes=nodes.filter(function(n){return n&&!n.closest(".dgFold176")});
  if(!nodes.length||!anchor||!anchor.parentNode)return null;
  var d=document.createElement("details");
  d.className="dgFilterFold dgFold176";
  /* z184 Sachait: Store filter pehle se khula nahi — desktop+mobile
     band rahe, tap par khule. Baaki folds badi screen par khule. */
  if(!closedAlways&&window.innerWidth>900)d.open=true;
  var sum=document.createElement("summary");
  sum.innerHTML='<span class="dgFoldLbl"></span><span class="dgFoldSel"></span>';
  sum.querySelector(".dgFoldLbl").textContent=L(labelEn,labelHi);
  d.appendChild(sum);
  var body=document.createElement("div");body.className="dgFoldBody";
  d.appendChild(body);
  anchor.parentNode.insertBefore(d,anchor);
  nodes.forEach(function(n){body.appendChild(n)});
  d.addEventListener("click",function(){setTimeout(function(){refresh(d)},60)});
  d.addEventListener("change",function(){setTimeout(function(){refresh(d)},60)});
  refresh(d);
  return d;
}
function q(s,r){return (r||document).querySelector(s)}
function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}

function run(){
  /* Store: category tiles + filter panel were ~1600px of always-open mess */
  var cats=q("#storeCats"),filt=q("#storeFilters");
  if(cats&&filt)fold([cats,filt],"Filters · Categories","छाँटें · श्रेणियाँ",cats,true);
  /* Books: search stays; category chips, sort, view, reading-state fold */
  var chips=q("#bookChips");
  if(chips){
    var tools=chips.closest(".tools")||chips.parentNode;
    var nodes=[chips].concat(qa(".dg2SortWrap,.dgBookViewBtn",tools));
    fold(nodes,"Filters · Sort","छाँटें · क्रम",chips);
  }
  /* Pathshala/Courses: level + category selects fold, search stays */
  var lvl=q("#courseLevel"),cat=q("#courseCat");
  if(lvl&&cat&&!lvl.closest(".dgFold176")){
    var bar=lvl.closest(".st-toolbar")||lvl.parentNode;
    var d=fold([lvl,cat],"Filters","छाँटें",lvl);
    if(d&&bar&&bar.parentNode&&bar!==d.parentNode)bar.parentNode.insertBefore(d,bar.nextSibling);
  }
  /* Kalas / Yoga / Darshana chip groups (4+ chips) */
  qa(".dg68Chips").forEach(function(g){
    if(g.children.length>=4&&!g.closest(".dgFold176"))
      fold([g],"Filters","छाँटें",g);
  });
  /* Ayurveda fold already exists: add chosen-option summary to it */
  qa(".dgFilterFold:not(.dgFold176)").forEach(function(d){
    var sum=d.querySelector(":scope>summary");
    if(!sum||sum.querySelector(".dgFoldSel"))return;
    d.classList.add("dgFold176");
    var lbl=document.createElement("span");lbl.className="dgFoldLbl";
    lbl.textContent=clean(sum.textContent);sum.textContent="";
    var sel=document.createElement("span");sel.className="dgFoldSel";
    sum.appendChild(lbl);sum.appendChild(sel);
    d.addEventListener("change",function(){setTimeout(function(){refresh(d)},60)});
    d.addEventListener("click",function(){setTimeout(function(){refresh(d)},60)});
    refresh(d);
  });
  qa(".dgFold176").forEach(refresh);
}
var busy=false,timer=null;
function schedule(){
  if(busy)return;
  clearTimeout(timer);
  timer=setTimeout(function(){
    busy=true;
    try{run()}catch(e){}
    busy=false;
  },250);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule);
else schedule();
/* SPA sections re-render: re-fold gently, never fight the reader */
try{
  new MutationObserver(function(muts){
    for(var i=0;i<muts.length;i++){
      var t=muts[i].target;
      if(t&&t.closest&&t.closest(".dgFold176"))continue;
      schedule();return;
    }
  }).observe(document.body,{childList:true,subtree:true});
}catch(e){}
})();
