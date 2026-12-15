

(function(){
"use strict";
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var ENH={
 en:{skip:"Skip to content",search:"Search",statBooks:"granthas to open",statVerses:"Gita verses, complete",statLec:"guided lectures",statLang:"languages",beginHere:"Begin here",openGita:"Open the Bhagavad Gita",todayWisdom:"Today’s wisdom",lectureTheatre:"Lecture Theatre",meditate:"Meditate",home:"Home",searchHint:"Books, lectures, courses, store, Aushadhi herbs and sections — or jump straight to a Gita verse like 2.47. Use ↑ ↓ and Enter.",searchPh:"Search books, lectures, courses, store, herbs…  (try 2.47)",popular:"Popular right now",noRes:"Nothing found. Try “Gita”, “Tulsi”, “Karma” — or a verse like 2.47.",book:"Book",lecture:"Lecture",section:"Section",herb:"Aushadhi",verse:"Gita verse",course:"Course",store:"Store",copy:"⧉ Copy today’s shloka",copied:"✓ Copied",backTop:"Back to top"},
 hi:{skip:"मुख्य सामग्री पर जाएँ",search:"खोजें",statBooks:"ग्रन्थ खोलने के लिए",statVerses:"गीता श्लोक, संपूर्ण",statLec:"निर्देशित व्याख्यान",statLang:"भाषाएँ",beginHere:"यहाँ से शुरू करें",openGita:"भगवद्गीता खोलें",todayWisdom:"आज का ज्ञान",lectureTheatre:"व्याख्यान रंगमंच",meditate:"ध्यान करें",home:"मुख्य पृष्ठ",searchHint:"पुस्तकें, व्याख्यान, कोर्स, स्टोर, औषधि और खंड खोजें — या सीधे 2.47 जैसे गीता श्लोक पर जाएँ। ↑ ↓ और Enter उपयोग करें।",searchPh:"पुस्तक, व्याख्यान, कोर्स, स्टोर, औषधि खोजें…  (2.47 आज़माएँ)",popular:"अभी लोकप्रिय",noRes:"कुछ नहीं मिला। “गीता”, “तुलसी”, “कर्म” — या 2.47 जैसा श्लोक आज़माएँ।",book:"पुस्तक",lecture:"व्याख्यान",section:"खंड",herb:"औषधि",verse:"गीता श्लोक",course:"कोर्स",store:"स्टोर",copy:"⧉ आज का श्लोक कॉपी करें",copied:"✓ कॉपी हो गया",backTop:"ऊपर जाएँ"}
};
function e(k){var u=dgUIT(ENH.en[k]);if(u)return u;var d=ENH[lang]||ENH.en;return d[k]||ENH.en[k]||k}
function applyEnhLabels(){
 $$("[data-enh]").forEach(function(el){el.textContent=e(el.getAttribute("data-enh"))});
 var gi=$("#gInput");if(gi){gi.placeholder=e("searchPh");gi.setAttribute("aria-label",e("searchPh"))}
 var bt=$("#backTop");if(bt)bt.setAttribute("aria-label",e("backTop"));
 var gs=$("#gSearch");if(gs)gs.setAttribute("aria-label",e("search"));
}
var _applyLang=applyLang;
applyLang=function(code){_applyLang(code);applyEnhLabels();enhanceDynamic()};


var header=$("#siteHeader"),prog=$("#scrollProg"),backTop=$("#backTop"),tick=false;
function onScroll(){
 var y=window.scrollY||0,h=document.documentElement.scrollHeight-window.innerHeight;
 if(header)header.classList.toggle("scrolled",y>40);
 if(prog)prog.style.width=(h>0?Math.min(100,y/h*100):0)+"%";
 if(backTop)backTop.classList.toggle("show",y>900);
 tick=false;
}
window.addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
if(backTop)backTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"})});


var spyIds=["top","lectures","books","wisdom","scriptures","ayurveda","yoga","kalas","gurukul","library","paths","about"];
function setActive(id){
 $$("nav.main a").forEach(function(a){
  var on=a.getAttribute("href")==="#"+id;
  a.classList.toggle("active",on);
  if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");
 });
 $$("#bottomNav a").forEach(function(a){
  var on=a.getAttribute("data-sec")===id;
  a.classList.toggle("active",on);
  if(on)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");
 });
}
if("IntersectionObserver" in window){
 var spy=new IntersectionObserver(function(entries){
  entries.forEach(function(en){if(en.isIntersecting)setActive(en.target.id)});
 },{rootMargin:"-38% 0px -55% 0px"});
 spyIds.forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el)});
 
 var rev=new IntersectionObserver(function(entries){
  entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");rev.unobserve(en.target)}});
 },{threshold:.1});
 if(!reduced)$$(".secHead,.split>img,#about .card").forEach(function(el){el.classList.add("reveal");rev.observe(el)});
}
setActive("top");


var burger=$("#burger"),menu=$("#mobileMenu");
if(burger&&menu){
 burger.addEventListener("click",function(){burger.setAttribute("aria-expanded",menu.classList.contains("open")?"true":"false")});
 $$("#mobileMenu a").forEach(function(a){a.addEventListener("click",function(){burger.setAttribute("aria-expanded","false")})});
}


var scales=[.92,1,1.12,1.26],scaleIdx=1;
function setScale(i,persist){
 scaleIdx=Math.max(0,Math.min(scales.length-1,i));
 document.documentElement.style.setProperty("--readScale",scales[scaleIdx]);
 if(persist){try{var st=JSON.parse(localStorage.getItem("dgSettingsV1")||"{}")||{};st.readScale=scales[scaleIdx];localStorage.setItem("dgSettingsV1",JSON.stringify(st))}catch(e){}}
 $$(".readTools button").forEach(function(b){
  var d=+b.getAttribute("data-font");
  b.classList.toggle("on",(d===0&&scaleIdx===1)||(d<0&&scaleIdx<1)||(d>0&&scaleIdx>1));
 });
}
$$(".readTools button").forEach(function(b){
 b.addEventListener("click",function(){
  var d=+b.getAttribute("data-font");
  setScale(d===0?1:scaleIdx+d,true);
 });
});
(function(){var idx=1;try{var v=parseFloat((JSON.parse(localStorage.getItem("dgSettingsV1")||"{}")||{}).readScale);if(v>0){var best=1e9;scales.forEach(function(x,i){if(Math.abs(x-v)<best){best=Math.abs(x-v);idx=i}})}}catch(e){}setScale(idx)})();


function crumbHTML(parts){
 return '<p class="crumb" aria-label="Breadcrumb">'+parts.map(function(x,i){
  return (i?'<span aria-hidden="true">›</span>':'')+(i===parts.length-1?'<b>'+esc(x)+'</b>':'<span>'+esc(x)+'</span>');
 }).join("")+"</p>";
}
function enhanceBook(){
 var shell=$("#bookShell");if(!shell||typeof curBook==="undefined"||!curBook)return;
 var page=shell.querySelector(".pageIn");
 if(page&&!page.querySelector(".crumb")){
  var where;
  if(curPage<0)where=t("coverWord");
  else if(curBook.id==="gita")where=t("chapterWord")+" "+(gitaCh+1)+" · "+gitaChapterName(gitaCh);
  else if(curBook.id==="hatha-pradipika")where=t("upadeshaWord")+" "+(hathaUp+1)+" · "+hathaUpName(hathaUp);
   else if(curBook.id==="yoga-sutras")where=t("padaWord")+" "+(yogaPada+1)+" · "+yogaPadaName(yogaPada);
   else where=t("pageWord")+" "+(curPage+1)+" / "+bookChapters(curBook).length;
  page.insertAdjacentHTML("afterbegin",crumbHTML([t("navBooks"),L(curBook.t),where]));
 }
 var bar=$("#readProgBar");
 if(bar){
  var pct;
  if(curBook.id==="gita")pct=curPage<0?2:Math.max(4,Math.round((gitaCh+1)/18*100));
   else if(curBook.id==="hatha-pradipika")pct=curPage<0?2:Math.max(4,hathaProgress().pct);
   else if(curBook.id==="yoga-sutras")pct=curPage<0?2:Math.max(4,yogaProgress().pct);
  else{var n=bookChapters(curBook).length;pct=curPage<0?2:Math.round((curPage+1)/Math.max(1,n)*100)}
  bar.style.width=pct+"%";
 }
 var reader=$("#bookReader");if(reader)reader.setAttribute("aria-label",L(curBook.t));
 
 var on=shell.querySelector(".tocBtn.on"),wrap=shell.querySelector(".tocWrap");
 if(on&&wrap&&wrap.scrollWidth>wrap.clientWidth){
  wrap.scrollLeft=Math.max(0,on.offsetLeft-16);
 }
}
function enhanceSheet(){
 var sheet=$("#sheet");if(!sheet||typeof curLec==="undefined"||!curLec)return;
 if(!sheet.querySelector(".crumb")){
  var l=LECTURES.filter(function(x){return x.id===curLec})[0];
  if(l)sheet.insertAdjacentHTML("afterbegin",crumbHTML([t("navLectures"),l.cat,L(l.title)]));
 }
 var reader=$("#reader");if(reader)reader.setAttribute("aria-label",t("navLectures"));
}
function enhanceRails(){
 $$("#rails .railHead").forEach(function(head){
  if(head.querySelector(".railBtns"))return;
  var rail=head.nextElementSibling;
  if(!rail||!rail.classList.contains("rail"))return;
  var box=document.createElement("div");box.className="railBtns";
  box.innerHTML='<button type="button" aria-label="Scroll back">‹</button><button type="button" aria-label="Scroll forward">›</button>';
  var btns=box.querySelectorAll("button");
  btns[0].addEventListener("click",function(){rail.scrollBy({left:-520,behavior:reduced?"auto":"smooth"})});
  btns[1].addEventListener("click",function(){rail.scrollBy({left:520,behavior:reduced?"auto":"smooth"})});
  head.appendChild(box);
 });
 $$("#rails .poster img").forEach(function(img){img.loading="lazy";img.decoding="async"});
}
function enhanceChips(){
 $$("#chips .chip,#bookChips .chip,#scrTabs .tab").forEach(function(b){
  b.setAttribute("aria-pressed",b.classList.contains("on")?"true":"false");
 });
}
function enhanceWisdom(){
 var card=$("#wisdomGrid .wCard");if(!card||card.querySelector(".copyBtn"))return;
 var btn=document.createElement("button");
 btn.type="button";btn.className="copyBtn";btn.textContent=e("copy");
 btn.addEventListener("click",function(){
  var clone=card.cloneNode(true),b2=clone.querySelector(".copyBtn");if(b2)b2.remove();
  var text=clone.innerText.replace(/\n{2,}/g,"\n").trim()+"\n— Divine Gurukul";
  function done(){btn.textContent=e("copied");setTimeout(function(){btn.textContent=e("copy")},2200)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,done);
  else{var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand("copy")}catch(err){}ta.remove();done()}
 });
 card.appendChild(btn);
}
var enhancing=false;
function enhanceDynamic(){
 if(enhancing)return;enhancing=true;
 try{enhanceBook();enhanceSheet();enhanceRails();enhanceChips();enhanceWisdom()}catch(err){}
 enhancing=false;
}
if("MutationObserver" in window){
 var mo=new MutationObserver(function(){enhanceDynamic()});
 ["bookShell","sheet","rails","wisdomGrid","chips","bookChips","scrTabs"].forEach(function(id){
  var el=document.getElementById(id);if(el)mo.observe(el,{childList:true});
 });
}


var gBox=$("#gSearch"),gInput=$("#gInput"),gResults=$("#gResults"),gItems=[],gActive=0,lastFocus=null;
var SECTIONS=[
 ["lectures","Lecture Theatre","व्याख्यान रंगमंच","▶","lectures stream episodes guided readings"],
 ["books","Books · Granthagara","पुस्तकें · ग्रन्थागार","📖","books grantha shelf read"],
 ["wisdom","Daily Wisdom","दैनिक ज्ञान","☀","daily wisdom shloka today word"],
 ["scriptures","Ancient Scriptures","प्राचीन ग्रन्थ","ॐ","vedas gita upanishads puranas sanskrit darshana varnamala"],
 ["ayurveda","Ayurveda & Aushadhi","आयुर्वेद और औषधि","🌿","ayurveda herbs dosha vata pitta kapha plants"],
 ["yoga","Yoga & Meditation","योग और ध्यान","🧘","yoga meditation pranayama breathing timer asana"],
 ["kalas","64 Kalas","64 कलाएँ","क","64 kalas arts music dance painting"],
 ["gurukul","Gurukul Life","गुरुकुल जीवन","गु","gurukul day life brahma muhurta timeline"],
 ["library","Knowledge Library","ज्ञान पुस्तकालय","📚","library granthagara search shelves"],
 ["paths","Learning Paths & Quiz","अध्ययन मार्ग और प्रश्नोत्तरी","प","learning path quiz beginner advanced"],
 ["guru-gyaan","Guru Gyaan Batches","गुरु ज्ञान बैच","🎓","batches annual syllabus class guru gyaan pathshala बैच पाठ्यक्रम"],
 ["courses","Courses","कोर्स","📚","courses pathshala learn कोर्स पाठशाला"],
 ["live","Live Classes","लाइव कक्षाएँ","▶","live classes timetable लाइव कक्षा समय"],
 ["material","Study Material & DPP","अध्ययन सामग्री व DPP","📝","study material notes dpp practice नोट्स अभ्यास सामग्री"],
 ["tests","Test Series","परीक्षा शृंखला","🧪","test series mock exam timer परीक्षा मॉक"],
 ["adhyayan","Adhyayan — Study Summary","अध्ययन-सार","🏠","study summary progress अध्ययन सार प्रगति"],
 ["store","Gurukul Store","गुरुकुल स्टोर","🛒","store shop cart wishlist yoga mat plant book स्टोर कार्ट खरीद"],
 ["about","About the Gurukul","गुरुकुल के बारे में","॥","about vision mission approach"]
];
function goSection(id){
 var el=document.getElementById(id);if(!el)return;
 el.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
 setActive(id==="top"?"top":id);
}
function buildIndex(){
 var idx=[];
 BOOKS.forEach(function(b){
  idx.push({type:e("book"),glyph:b.glyph,title:L(b.t),sub:b.dev+" · "+b.cat,
   kw:(b.t.en+" "+b.t.hi+" "+b.dev+" "+b.cat+" "+b.about.en).toLowerCase(),
   act:function(){openBook(b.id)}});
 });
 LECTURES.forEach(function(l){
  idx.push({type:e("lecture"),glyph:l.glyph,title:L(l.title),sub:l.cat+" · "+l.mins+" min",
   kw:(l.title.en+" "+l.title.hi+" "+l.cat+" "+l.desc.en).toLowerCase(),
   act:function(){goSection("lectures");setTimeout(function(){openLecture(l.id)},reduced?0:350)}});
 });
 HERBS.forEach(function(h,hi2){
  idx.push({type:e("herb"),glyph:h.sa.charAt(0),title:h.n+" · "+h.sa+" · "+h.hi,sub:h.en+" · "+h.s,
   kw:herbHay(h),
   act:function(){goSection("ayurveda");setTimeout(function(){openHerb(hi2)},reduced?0:350)}});
 });
 if(typeof COURSES!=="undefined")COURSES.forEach(function(c){
  idx.push({type:e("course"),glyph:"📚",title:lang==="hi"?c.hi:c.en,sub:(lang==="hi"?c.en:c.hi)+" · "+c.cat,
   kw:(c.en+" "+c.hi+" "+c.cat+" course pathshala कोर्स").toLowerCase(),
   act:function(){goSection("courses");setTimeout(function(){openCourse(c.id)},reduced?0:350)}});
 });
 if(typeof PRODUCTS!=="undefined")PRODUCTS.filter(function(p){return typeof dgSellable==="function"&&dgSellable(p)}).forEach(function(p){
  idx.push({type:e("store"),glyph:p.glyph,title:lang==="hi"?p.hi:p.en,sub:(lang==="hi"?p.en:p.hi),
   kw:(p.en+" "+p.hi+" "+p.desc.en+" "+p.desc.hi+" store स्टोर").toLowerCase(),
   act:function(){goSection("store");setTimeout(function(){openProduct(p.id)},reduced?0:350)}});
 });
 SECTIONS.forEach(function(x){
  idx.push({type:e("section"),glyph:x[3],title:lang==="hi"?x[2]:x[1],sub:"Divine Gurukul",
   kw:(x[1]+" "+x[2]+" "+x[4]).toLowerCase(),
   act:function(){goSection(x[0])}});
 });
 return idx;
}
function renderG(q){
 q=(q||"").trim().toLowerCase();
 var idx=buildIndex(),list=[];
 var m=q.match(/^(\d{1,2})[.:\s](\d{1,3})$/);
 if(m&&+m[1]>=1&&+m[1]<=18&&+m[2]>=1&&+m[2]<=GITA_COUNTS[+m[1]-1]){
  (function(ch,v){
   list.push({type:e("verse"),glyph:"गी",title:(lang==="hi"?"भगवद्गीता ":"Bhagavad Gita ")+ch+"."+v,
    sub:gitaChapterName(ch-1),kw:"",act:function(){openBook("gita",ch-1);setTimeout(function(){goGitaVerse(ch,v)},60)}});
  })(+m[1],+m[2]);
 }
 if(!q){
  var picks=["bhagavad gita","karma yoga","tulsi","daily wisdom","yoga meditation","rigveda"];
  picks.forEach(function(p){
   var hit=idx.filter(function(x){return x.kw.indexOf(p)>-1})[0];
   if(hit&&list.indexOf(hit)<0)list.push(hit);
  });
  gResults.innerHTML='<p class="gHint" style="padding:4px 8px 8px">'+esc(e("popular"))+"</p>";
 }else{
  list=list.concat(idx.filter(function(x){return x.kw.indexOf(q)>-1}).slice(0,14));
  gResults.innerHTML="";
 }
 gItems=list.slice(0,14);gActive=0;
 if(!gItems.length){gResults.innerHTML='<p class="gEmpty">'+esc(e("noRes"))+"</p>";return}
 gItems.forEach(function(x,i){
  var b=document.createElement("button");
  b.type="button";b.className="gItem"+(i===0?" on":"");b.setAttribute("role","option");
  b.setAttribute("aria-selected",i===0?"true":"false");
  b.innerHTML='<span class="gGlyph" aria-hidden="true">'+esc(x.glyph)+"</span><span><b>"+esc(x.title)+"</b><small>"+esc(x.sub)+'</small></span><span class="gType">'+esc(x.type)+"</span>";
  b.addEventListener("mouseenter",function(){setGActive(i)});
  b.addEventListener("click",function(){chooseG(i)});
  gResults.appendChild(b);
 });
}
function setGActive(i){
 gActive=Math.max(0,Math.min(gItems.length-1,i));
 $$("#gResults .gItem").forEach(function(el,j){
  el.classList.toggle("on",j===gActive);
  el.setAttribute("aria-selected",j===gActive?"true":"false");
  if(j===gActive)el.scrollIntoView({block:"nearest"});
 });
}
function chooseG(i){var x=gItems[i];if(!x)return;closeG();x.act()}
function openG(){
 if(!gBox||!gBox.hidden)return;
 lastFocus=document.activeElement;
 gBox.hidden=false;document.body.style.overflow="hidden";
 gInput.value="";renderG("");
 setTimeout(function(){gInput.focus()},30);
}
function closeG(){
 if(!gBox||gBox.hidden)return;
 gBox.hidden=true;document.body.style.overflow="";
 if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
if(gBox){
 $("#globalSearchBtn").addEventListener("click",openG);
 var bs=$("#bottomSearchBtn");if(bs)bs.addEventListener("click",openG);
 $("#gClose").addEventListener("click",closeG);
 gBox.addEventListener("click",function(ev){if(ev.target===gBox)closeG()});
 gInput.addEventListener("input",function(){renderG(gInput.value)});
 gInput.addEventListener("keydown",function(ev){
  if(ev.key==="ArrowDown"){ev.preventDefault();setGActive(gActive+1)}
  else if(ev.key==="ArrowUp"){ev.preventDefault();setGActive(gActive-1)}
  else if(ev.key==="Enter"){ev.preventDefault();chooseG(gActive)}
 });
 document.addEventListener("keydown",function(ev){
  var tag=(ev.target&&ev.target.tagName)||"";
  var typing=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||ev.target.isContentEditable;
  if(ev.key==="Escape"){
   if(!gBox.hidden)closeG();
   if(menu&&menu.classList.contains("open")){menu.classList.remove("open");if(burger)burger.setAttribute("aria-expanded","false")}
   return;
  }
  if(typing)return;
  if(typeof curBook!=="undefined"&&curBook)return;
  if((ev.key==="/"&&!ev.metaKey&&!ev.ctrlKey)||((ev.metaKey||ev.ctrlKey)&&ev.key.toLowerCase()==="k")){
   ev.preventDefault();openG();
  }
 });
}


if(reduced&&typeof bbTimer!=="undefined"&&bbTimer)clearInterval(bbTimer);
if(window.innerWidth<640){
 var dust=$("#dust");
 if(dust)Array.prototype.slice.call(dust.children).forEach(function(el,i){if(i%2)el.remove()});
}
applyEnhLabels();
enhanceDynamic();
})();
