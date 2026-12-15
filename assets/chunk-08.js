

(function(){
"use strict";
var PAGES={
 home:{secs:[],nav:"#top"},
 books:{secs:["books","scriptures","library"],nav:"#books"},
 lectures:{secs:["lectures"],nav:"#lectures"},
 pathshala:{secs:["adhyayan","guru-gyaan","courses","live","material","tests","paths"],nav:"#adhyayan"},
 ayurveda:{secs:["ayurveda"],nav:null},
 yoga:{secs:["wisdom","yoga","kalas","gurukul"],nav:null},
 store:{secs:["store"],nav:"#store"},
 about:{secs:["about","photoCredits","terms","privacy","refund","contact"],nav:null}
};
var SEC2PAGE={};Object.keys(PAGES).forEach(function(p){PAGES[p].secs.forEach(function(id){SEC2PAGE[id]=p})});
var LBL={
 en:{home:"Home",books:"Books",lectures:"Lectures",pathshala:"Pathshala",store:"Store",sab:"Everything",ayurveda:"Ayurveda & Aushadhi",yoga:"Yoga & Daily Life",about:"About",open:"Open",searchBig:"Search granth, lecture, aushadhi…",searchTry:"try “Gita”, “Tulsi” or 2.47",paths:"Learning Paths & Quiz",kalas:"64 Kalas",gurukulLife:"Gurukul Life",credits:"Photo credits",cart:"Cart",today:"Today at the Gurukul",shlokaDay:"Shloka of the day",practice:"Today’s practice",openWisdom:"Open Daily Wisdom",continueReading:"Continue Reading",beginReading:"Begin reading",explore:"Explore Knowledge",exploreSub:"Lectures, books and scriptures — choose your path."},
 hi:{home:"मुख्य",books:"किताबें",lectures:"व्याख्यान",pathshala:"पाठशाला",store:"स्टोर",sab:"सब कुछ",ayurveda:"आयुर्वेद व औषधि",yoga:"योग व दैनिक जीवन",about:"परिचय",open:"खोलें",searchBig:"ग्रन्थ, व्याख्यान, औषधि खोजें…",searchTry:"“गीता”, “तुलसी” या 2.47 आज़माएँ",paths:"अध्ययन मार्ग व प्रश्नोत्तरी",kalas:"64 कलाएँ",gurukulLife:"गुरुकुल जीवन",credits:"तस्वीर श्रेय",cart:"कार्ट",today:"आज गुरुकुल में",shlokaDay:"आज का श्लोक",practice:"आज का अभ्यास",openWisdom:"दैनिक ज्ञान खोलें",continueReading:"पढ़ना जारी रखें",beginReading:"पढ़ना शुरू करें",explore:"ज्ञान खोजें",exploreSub:"व्याख्यान, पुस्तकें व शास्त्र — अपना मार्ग चुनें।"}
};
var IKEY={books:"navBooks",lectures:"navLectures",store:"navStore",ayurveda:"navAyurveda",yoga:"navYoga",about:"navAbout"};
function lb(k){
 if(lang==="hi")return LBL.hi[k]||LBL.en[k]||k;
 var u=dgUIT(LBL.en[k]);if(u)return u;
 if(lang!=="en"&&IKEY[k]&&typeof t==="function"){var v=t(IKEY[k]);if(v&&v!==IKEY[k])return v}
 return LBL.en[k]||k;
}
function pageTitle(p){return p==="home"?lb("home"):lb(p==="books"?"books":p)}
var CATS=[
 {page:"books",href:"#books",img:"/assets/img/8989e2dbda4e7c264e77.webp",alt:"Ancient Sanskrit inscription carved in stone at Nanaghat, Maharashtra",
  en:"Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.",
  hi:"गीता, वेद, रामायण, महाभारत, पुराण और अधिक, पढ़ने के लिए खुले।"},
 {page:"lectures",href:"#lectures",img:"/assets/img/670f4ee734048e50f0e8.webp",alt:"A great banyan tree at dawn",
  en:"Guided lectures — watch as video or read, episode by episode.",
  hi:"निर्देशित व्याख्यान — वीडियो देखें या पढ़ें, एक-एक एपिसोड।"},
 {page:"ayurveda",href:"#ayurveda",img:"/assets/img/bc6cb92a054dba929d66.webp",alt:"Ayurvedic herb garden with rows of medicinal plants",
  en:"Aushadhi plants with photos, dosha and the classical texts.",
  hi:"तस्वीरों सहित औषधि पौधे, दोष व शास्त्रीय ग्रन्थ।"},
 {page:"yoga",href:"#wisdom",img:"/assets/img/c40a04286208dc572b5b.webp",alt:"Sunrise over the Ganga at the ghats of Varanasi",
  en:"Daily wisdom, meditation timer, pranayama and the 64 Kalas.",
  hi:"दैनिक ज्ञान, ध्यान टाइमर, प्राणायाम व 64 कलाएँ।"},
 {page:"pathshala",href:"#adhyayan",img:"/assets/img/c47e8d476803d1eb48b4.webp",alt:"Excavated ruins of Nalanda University, Bihar",
  en:"Annual batches, courses, live classes, study material and tests.",
  hi:"वार्षिक बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।"},
 {page:"store",href:"#store",img:"/assets/img/f673b74105947a74391e.webp",alt:"A lit brass diya",
  en:"Printed granth, living plants, yoga and puja essentials.",
  hi:"मुद्रित ग्रन्थ, जीवित पौधे, योग व पूजा आवश्यक वस्तुएँ।"},
 {page:"about",href:"#about",img:"/assets/media-007.webp",alt:"Palm-leaf manuscript library with brass lamp",
  en:"A living library of Bharatiya knowledge — our purpose and people.",
  hi:"भारतीय ज्ञान का जीवंत ग्रंथालय — हमारा उद्देश्य व लोग।"},
];
var SUBS={
 books:[["books","navBooks"],["scriptures","navScriptures"],["library","navLibrary"]],
 pathshala:[["adhyayan","navAdhyayan"],["guru-gyaan","navBatches"],["courses","navCourses"],["live","navLive"],["material","navMaterial"],["tests","navTests"],["paths","@paths"]],
 yoga:[["wisdom","navWisdom"],["yoga","navYoga"],["kalas","@kalas"],["gurukul","@gurukulLife"]],
 about:[["about","navAbout"]]
};
function subLabel(k){return k.charAt(0)==="@"?lb(k.slice(1)):t(k)}


var hero=document.querySelector(".hero");
var homeLayer=document.createElement("div");
homeLayer.className="layerHome";homeLayer.id="homeLayer";
hero.parentNode.insertBefore(homeLayer,hero.nextSibling);
var quickNode=document.querySelector(".heroQuick"),statsNode=document.querySelector(".heroStats");
function liveCounts(){
 return {
  books:(typeof BOOKS!=="undefined"&&BOOKS.length)||70,
  lectures:(typeof LECTURES!=="undefined"&&LECTURES.length)||12,
  herbs:(typeof HERBS!=="undefined"&&HERBS.length)||143,
  gita:(typeof GITA_TOTAL!=="undefined"&&GITA_TOTAL)||701,
  langs:(typeof LANGS!=="undefined"&&LANGS.length)||11
 };
}
function todayStripHTML(){
 if(typeof WISDOM==="undefined"||!WISDOM.length)return "";
 var now=new Date();
 var day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
 var w=WISDOM[day%WISDOM.length];
 var bcp=(window.dgMeta&&window.dgMeta[lang]&&window.dgMeta[lang].bcp)||(lang==="hi"?"hi-IN":"en-IN");
 var dateTxt="";
 try{dateTxt=now.toLocaleDateString(bcp,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}catch(e){}
 var lesson=(typeof L==="function")?L(w.lesson):(w.lesson&&w.lesson.en)||"";
 
 var lastId=(typeof curBook!=="undefined"&&curBook&&curBook.id)||null;
 if(!lastId&&typeof visitBooks!=="undefined"){
  var opened=Object.keys(visitBooks);
  if(opened.length)lastId=opened[opened.length-1];
 }
 var beginBtn="";
 if(typeof BOOKS!=="undefined"){
  var target=lastId?BOOKS.filter(function(b){return b.id===lastId})[0]:null;
  var gita=BOOKS.filter(function(b){return b.id==="gita"})[0];
  var book=target||gita;
  if(book){
   var title=(typeof L==="function")?L(book.t):book.t.en;
   beginBtn='<button type="button" class="todayBtn" onclick="openBook(\''+book.id+'\')">'
    +esc(target?lb("continueReading"):lb("beginReading"))+' · '+esc(title)+' →</button>';
  }
 }
 var note=(typeof eg==="function")?eg("visitNote"):"";
 var lecLine="";
 if(typeof LECTURES!=="undefined"&&LECTURES.length){
  var lec=LECTURES[day%LECTURES.length];
  var lecTitle=(typeof L==="function")?L(lec.title):lec.title.en;
  lecLine='<p class="todayPractice"><b>'+esc(lang==="hi"?"आज का व्याख्यान":"Today's lecture")+':</b> '+esc(lecTitle)
   +' · '+lec.mins+' '+esc(lang==="hi"?"मिनट":"min")+'</p>';
  beginBtn+='<button type="button" class="todayBtn" onclick="openLectureVideo('+lec.id+')">▶ '
   +esc(lang==="hi"?"आज का व्याख्यान देखें":"Watch today's lecture")+'</button>';
 }
 return '<article class="todayStrip" aria-label="'+esc(lb("today"))+'">'
  +'<img loading="lazy" src="/assets/img/f71baec3d87825a04a72.webp" alt="Lotus flower in bloom" decoding="async">'
  +'<div class="todayIn"><div class="todayTop"><span class="tag">'+esc(lb("today"))+' · '+esc(lb("shlokaDay"))+'</span>'
  +(dateTxt?'<span class="todayDate">'+esc(dateTxt)+'</span>':"")+'</div>'
  +'<p class="todayShloka" data-no-translate>'+esc(w.shloka)+'</p>'
  +'<p class="todayMeaning">'+esc(lang==="hi"?w.hi:w.en)+'</p>'
  +(window.dgTithiLineHTML?window.dgTithiLineHTML():"")
  +(lesson?'<p class="todayPractice"><b>'+esc(lb("practice"))+':</b> '+esc(lesson)+'</p>':"")+lecLine
  +'<div class="todayActions">'+beginBtn
  +'<a class="todayLink" href="#wisdom">'+esc(lb("openWisdom"))+'</a></div>'
  +(note?'<p class="todayNote">'+esc(note)+'</p>':"")
  +'</div></article>';
}
function renderHome(){
 var counts=liveCounts();
 var cards=CATS.map(function(c){
  var desc=lang==="hi"?c.hi:(dgUIT(c.en)||c.en);
  var n=c.page==="books"?counts.books:c.page==="lectures"?counts.lectures:c.page==="ayurveda"?counts.herbs:null;
   if(n!==null){var on=(c.en.match(/^\d+/)||[])[0];if(on)desc=desc.replace(on,String(n))}
  return '<a class="catCard" href="'+c.href+'"><img loading="lazy" src="'+c.img+'" alt="'+c.alt+'" decoding="async">'
   +'<div class="catIn"><h3>'+lb(c.page)+'</h3><p>'+desc+'</p>'
   +'<span class="catGo">'+lb("open")+' →</span></div></a>';
 }).join("");
 homeLayer.innerHTML='<button type="button" class="homeSearch" id="homeSearchBtn" aria-haspopup="dialog">'
  +'<span class="hsIco" aria-hidden="true">⌕</span><span><b>'+lb("searchBig")+'</b> '+lb("searchTry")+'</span><kbd>/</kbd></button>'
  +'<div id="homeQuickSlot"></div>'
  +'<div class="homeSecHead"><span class="kicker">01 · '+lb("explore")+'</span><h2>'+lb("explore")+'</h2><p>'+lb("exploreSub")+'</p></div>'
  +'<div class="catGrid">'+cards+'</div>'
  +'<div class="homeSecHead"><span class="kicker">02 · '+lb("today")+'</span></div>'
  +todayStripHTML()+'<div id="homeStatsSlot"></div>';
 if(quickNode)homeLayer.querySelector("#homeQuickSlot").appendChild(quickNode);
 if(statsNode){
  var nums=statsNode.querySelectorAll("b");
  var vals=[counts.books,counts.gita,counts.lectures,counts.langs];
  vals.forEach(function(v,i){if(nums[i])nums[i].textContent=String(v)});
  homeLayer.querySelector("#homeStatsSlot").appendChild(statsNode);
 }
 homeLayer.querySelector("#homeSearchBtn").addEventListener("click",function(){
  var b=document.getElementById("globalSearchBtn");if(b)b.click();
 });
}


Object.keys(PAGES).forEach(function(p){
 var secs=PAGES[p].secs.map(function(id){return document.getElementById(id)}).filter(Boolean);
 if(secs.length<2)return;
 var marker=document.createComment("layer:"+p);
 secs[0].parentNode.insertBefore(marker,secs[0]);
 secs.forEach(function(sec){marker.parentNode.insertBefore(sec,marker)});
 marker.remove();
});


var crumbBars={};
Object.keys(PAGES).forEach(function(p){
 if(p==="home")return;
 var first=document.getElementById(PAGES[p].secs[0]);if(!first)return;
 var bar=document.createElement("div");bar.className="crumbBar";bar.setAttribute("data-page",p);
 first.parentNode.insertBefore(bar,first);crumbBars[p]=bar;
});
function renderCrumbs(){
 Object.keys(crumbBars).forEach(function(p){
  var subs=(SUBS[p]||[]).map(function(x){
   return '<a href="#'+x[0]+'">'+subLabel(x[1])+'</a>';
  }).join("");
  crumbBars[p].innerHTML='<nav class="crumbs" aria-label="Breadcrumb"><a href="#top">'+lb("home")+'</a>'
   +'<span aria-hidden="true">›</span><b>'+pageTitle(p)+'</b></nav>'
   +(subs?'<div class="subChips">'+subs+'</div>':"");
 });
}


var mainNav=document.querySelector("nav.main");
function renderTopNav(){
 if(!mainNav)return;
 mainNav.innerHTML='<a href="#top">'+lb("home")+'</a><a href="#books">'+lb("books")+'</a>'
  +'<a href="#lectures">'+lb("lectures")+'</a><a href="#adhyayan">'+lb("pathshala")+'</a>'
  +'<a href="#store">'+lb("store")+'</a>'
  +'<button type="button" class="sabBtn" id="sabBtn" aria-haspopup="true" aria-expanded="false" aria-controls="mobileMenu">'+lb("sab")+' ▾</button>';
 var sb=document.getElementById("sabBtn");
 sb.addEventListener("click",function(){toggleMenu()});
 markActive();
}


var menu=document.getElementById("mobileMenu"),burger=document.getElementById("burger");
var langGrid=document.getElementById("langGrid");
var MENU=[
 ["books",[["#books","navBooks"],["#scriptures","navScriptures"],["#library","navLibrary"]]],
 ["lectures",[["#lectures","navLectures"]]],
 ["pathshala",[["#adhyayan","navAdhyayan"],["#guru-gyaan","navBatches"],["#courses","navCourses"],["#live","navLive"],["#material","navMaterial"],["#tests","navTests"],["#paths","@paths"]]],
 ["ayurveda",[["#ayurveda","navAyurveda"]]],
 ["yoga",[["#wisdom","navWisdom"],["#yoga","navYoga"],["#kalas","@kalas"],["#gurukul","@gurukulLife"]]],
 ["store",[["#store","navStore"]]],
 ["about",[["#about","navAbout"]]]
];
function renderMenu(){
 if(!menu)return;
 var html='<h4>'+lb("home")+'</h4><div class="mmGrid"><a href="#top">'+lb("home")+'</a></div>';
 MENU.forEach(function(g){
  html+='<h4>'+lb(g[0])+'</h4><div class="mmGrid">'
   +g[1].map(function(x){return '<a href="'+x[0]+'">'+subLabel(x[1])+'</a>'}).join("")
   +(g[0]==="store"?'<a href="#store" data-cart="1">🧺 '+lb("cart")+'</a>':"")
   +(g[0]==="about"?'<button type="button" class="st-linkBtn" style="color:#e9dec4;text-align:left;padding:11px 6px" onclick="toggleCredits()">'+lb("credits")+'</button>':"")
   +'</div>';
 });
 menu.innerHTML=html;
 if(langGrid)menu.appendChild(langGrid);
 menu.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click",function(){
   closeMenu();
   if(a.getAttribute("data-cart")&&typeof openCart==="function")setTimeout(openCart,60);
  });
 });
}
function toggleMenu(){
 if(!menu)return;
 var open=menu.classList.toggle("open");
 if(burger)burger.setAttribute("aria-expanded",open?"true":"false");
 var sb=document.getElementById("sabBtn");if(sb)sb.setAttribute("aria-expanded",open?"true":"false");
}
function closeMenu(){
 if(!menu)return;menu.classList.remove("open");
 if(burger)burger.setAttribute("aria-expanded","false");
 var sb=document.getElementById("sabBtn");if(sb)sb.setAttribute("aria-expanded","false");
}
document.addEventListener("click",function(ev){
 if(menu&&menu.classList.contains("open")&&!menu.contains(ev.target)
   &&!(burger&&burger.contains(ev.target))
   &&!(ev.target.closest&&ev.target.closest("#sabBtn")))closeMenu();
});


var bottomNav=document.getElementById("bottomNav");
function renderBottomNav(){
 if(!bottomNav)return;
 bottomNav.innerHTML=
  '<a href="#top" data-page="home"><span aria-hidden="true">ॐ</span><span>'+lb("home")+'</span></a>'
 +'<a href="#books" data-page="books"><span aria-hidden="true">📖</span><span>'+lb("books")+'</span></a>'
 +'<a href="#lectures" data-page="lectures"><span aria-hidden="true">▶</span><span>'+lb("lectures")+'</span></a>'
 +'<a href="#adhyayan" data-page="pathshala"><span aria-hidden="true">🎓</span><span>'+lb("pathshala")+'</span></a>'
 +'<a href="#store" data-page="store"><span aria-hidden="true">🛒</span><span>'+lb("store")+'</span></a>';
 markActive();
}


var curPage=null,HOME_TITLE=document.title;
function markActive(){
 if(mainNav)mainNav.querySelectorAll("a").forEach(function(a){
  var on=PAGES[curPage]&&a.getAttribute("href")===PAGES[curPage].nav;
  a.classList.toggle("active",!!on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
 var sb=document.getElementById("sabBtn");
 if(sb)sb.classList.toggle("active",!!(curPage&&!PAGES[curPage].nav&&curPage!=="home"));
 if(bottomNav)bottomNav.querySelectorAll("a").forEach(function(a){
  var on=a.getAttribute("data-page")===curPage;
  a.classList.toggle("active",on);
  if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
 });
}
function showPage(page,sectionId,smooth){
 if(!PAGES[page])page="home";
 curPage=page;
 if(page==="home")renderHome();
 document.body.classList.toggle("notHome",page!=="home");
 hero.style.display=page==="home"?"":"none";
 homeLayer.classList.toggle("layerOn",page==="home");
 Object.keys(PAGES).forEach(function(p){
  PAGES[p].secs.forEach(function(id){
   var el=document.getElementById(id);
   if(el)el.classList.toggle("layerOn",p===page);
  });
  if(crumbBars[p])crumbBars[p].classList.toggle("layerOn",p===page);
 });
 document.title=page==="home"?HOME_TITLE:pageTitle(page)+" · The Divine Gurukul";
 markActive();
 var target=sectionId&&document.getElementById(sectionId);
 if(target&&PAGES[page].secs.indexOf(sectionId)>0){
  var y=target.getBoundingClientRect().top+window.scrollY-72;
  window.scrollTo({top:Math.max(0,y),behavior:smooth?"smooth":"auto"});
 }else{
  window.scrollTo({top:0,behavior:"auto"});
 }
 if(!smooth)requestAnimationFrame(function(){
  if(curPage!==page)return;
  if(target&&PAGES[page].secs.indexOf(sectionId)>0){
   window.scrollTo({top:Math.max(0,target.getBoundingClientRect().top+window.scrollY-72),behavior:"auto"});
  }else window.scrollTo({top:0,behavior:"auto"});
 });
}

if(typeof closeBook==="function"){
 var _closeBookHome=closeBook;
 closeBook=function(){_closeBookHome();if(curPage==="home")renderHome()};
}
function routeFromHash(smooth){
 var h=(location.hash||"").replace(/^#/,"");
 if(!h||h==="top"){showPage("home",null,smooth);return}
 if(h==="photo-credits"){
  var pc=document.getElementById("photoCredits");if(pc)pc.hidden=false;
  showPage("about","photoCredits",smooth);return;
 }
 var page=SEC2PAGE[h];
 if(page)showPage(page,h,smooth);
 else showPage("home",null,smooth);
}
document.addEventListener("click",function(ev){
 var a=ev.target.closest?ev.target.closest('a[href^="#"]'):null;
 if(!a)return;
 var h=a.getAttribute("href");
 if(h.length<2)return;
 var id=h.slice(1);
 if(id!=="top"&&!SEC2PAGE[id]&&id!=="photo-credits")return;
 ev.preventDefault();closeMenu();
 var samePage=curPage===(id==="top"?"home":SEC2PAGE[id]);
 if(location.hash!==h)history.pushState(null,"",h);
 routeFromHash(samePage);
});
window.addEventListener("hashchange",function(){routeFromHash(false)});
window.addEventListener("popstate",function(){routeFromHash(false)});


var nativeScroll=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(opts){
 var sec=this.closest?this.closest("section[id]"):null;
 if(sec&&SEC2PAGE[sec.id]&&SEC2PAGE[sec.id]!==curPage){
  showPage(SEC2PAGE[sec.id],sec.id,false);
 }
 return nativeScroll.call(this,opts);
};

var skip=document.querySelector(".skipLink");if(skip)skip.setAttribute("href","#homeLayer");

function renderAll(){renderHome();renderCrumbs();renderTopNav();renderMenu();renderBottomNav();markActive()}
renderAll();
routeFromHash(false);


var _applyLang2=applyLang;
applyLang=function(code){_applyLang2(code);renderAll()};
})();
