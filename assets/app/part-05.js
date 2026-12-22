

(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiTxt){if(hi())return hiTxt;return dgUIT(en)||en}


var YOGA_MATS={ "yoga-mat":1 };
var YOGA_CLOTHES={ "yoga-kurta":1,"dhoti":1,"yoga-pants":1,"meditation-shawl":1,"angavastram":1 };
function yogaSubOf(p){return YOGA_MATS[p.id]?"mats":YOGA_CLOTHES[p.id]?"clothes":"accessories"}
window.dg45YogaSub=function(sub){ST.yogaSub=sub;renderStore()};
if(typeof filteredProducts==="function"){
 var _filtered=filteredProducts;
 filteredProducts=function(){
  var list=_filtered();
  if(ST.cat==="yoga"&&ST.yogaSub&&ST.yogaSub!=="all")
   list=list.filter(function(p){return yogaSubOf(p)===ST.yogaSub});
  return list;
 };
}
function catCount(id){
 var sellable=PRODUCTS.filter(function(p){return typeof dgSellable==="function"&&dgSellable(p)});
 if(id==="all")return sellable.length;
 if(id==="wish")return Object.keys(ST.wish).length;
 return sellable.filter(function(p){return p.cat===id}).length;
}
if(typeof renderStore==="function"){
 var _renderStore=renderStore;
 renderStore=function(){
  _renderStore();
  
  var chips=document.querySelectorAll("#storeCats .st-cat");
  ST_CATS.forEach(function(c,i){
   if(chips[i]){var sm=chips[i].querySelector("small");
    if(sm&&!sm.querySelector(".dg45Count"))sm.innerHTML=esc(su(c))+' <span class="dg45Count">('+catCount(c.id)+')</span>';}
  });
  
  var cartBtn=document.getElementById("storeCartBtn");
  if(cartBtn&&!document.getElementById("dg45WishBtn")){
   var wb=document.createElement("button");
   wb.type="button";wb.id="dg45WishBtn";wb.className="st-cartBtn";
   wb.addEventListener("click",function(){setStoreCat("wish");
    var sec=document.getElementById("store");if(sec)sec.scrollIntoView({behavior:"smooth"});});
   cartBtn.parentNode.insertBefore(wb,cartBtn);
  }
  var wishBtn=document.getElementById("dg45WishBtn");
  if(wishBtn)wishBtn.innerHTML="♥ "+esc(T("Wishlist","पसंदीदा"))+
   ' <span class="st-badge"'+(catCount("wish")?"":" hidden")+">"+catCount("wish")+"</span>";
  
  var catsEl=document.getElementById("storeCats");
  var subs=document.getElementById("dg45Subs");
  if(ST.cat==="yoga"){
   if(!subs){subs=document.createElement("div");subs.id="dg45Subs";subs.className="dg45Subs";
    subs.setAttribute("role","tablist");subs.setAttribute("aria-label",T("Yoga sub-categories","योग उप-श्रेणियाँ"));
    catsEl.parentNode.insertBefore(subs,catsEl.nextSibling);}
   var defs=[["all",T("All Yoga","समस्त योग")],["mats",T("Yoga Mats","योग मैट")],
             ["clothes",T("Yoga Clothes","योग वस्त्र")],["accessories",T("Accessories","सहायक वस्तुएँ")]];
   subs.innerHTML=defs.map(function(d){
    var n=d[0]==="all"?catCount("yoga"):PRODUCTS.filter(function(p){return typeof dgSellable==="function"&&dgSellable(p)&&p.cat==="yoga"&&yogaSubOf(p)===d[0]}).length;
    return '<button type="button" role="tab" aria-selected="'+(ST.yogaSub===d[0])+'" class="dg45Sub'+(ST.yogaSub===d[0]?" on":"")+'" onclick="dg45YogaSub(\''+d[0]+'\')">'+esc(d[1])+' <span class="dg45Count">('+n+')</span></button>';
   }).join("");
   subs.hidden=false;
  }else if(subs){subs.hidden=true}
  
  var filtering=ST.cat!=="all"||!!ST.q;
  var anySellable=PRODUCTS.some(function(p){return typeof dgSellable==="function"&&dgSellable(p)});
  var deals=document.getElementById("storeDeals");
  var dealsHead=document.querySelector("#store .st-dealsHead");
  if(deals)deals.style.display=(filtering||!anySellable)?"none":"";
  if(dealsHead)dealsHead.style.display=(filtering||!anySellable)?"none":"";
  var subsEl=document.getElementById("dg45Subs");if(subsEl&&!anySellable)subsEl.hidden=true;
  
  var grid=document.getElementById("storeGrid");
  if(grid){
   var line=document.getElementById("dg45Results");
   if(!line){line=document.createElement("div");line.id="dg45Results";line.className="dg45Results";
    grid.parentNode.insertBefore(line,grid);}
   var n=filteredProducts().length;
   line.style.display=anySellable?"":"none";
   var catObj=ST_CATS.filter(function(c){return c.id===ST.cat})[0];
   line.innerHTML="<span><b>"+n+"</b> "+esc(T(n===1?"product":"products","वस्तुएँ"))+
    (catObj&&ST.cat!=="all"?" · "+esc(su(catObj)):"")+
    (ST.cat==="yoga"&&ST.yogaSub!=="all"?" · "+esc(ST.yogaSub==="mats"?T("Yoga Mats","योग मैट"):ST.yogaSub==="clothes"?T("Yoga Clothes","योग वस्त्र"):T("Accessories","सहायक वस्तुएँ")):"")+
    (ST.q?" · “"+esc(ST.q)+"”":"")+" · "+esc(T("indicative prices — final price on partner site","सांकेतिक मूल्य — अंतिम मूल्य साझेदार साइट पर"))+"</span>"+
    (filtering?'<button type="button" onclick="clearStoreFilters()">'+esc(T("Clear filters","फ़िल्टर हटाएँ"))+"</button>":"");
  }
 };
}
if(typeof clearStoreFilters==="function"){
 var _clear=clearStoreFilters;
 clearStoreFilters=function(){ST.yogaSub="all";_clear()};
}

if(typeof renderCart==="function"){
 var _renderCart=renderCart;
 renderCart=function(){
  _renderCart();
  var d=document.getElementById("stCartDrawer");
  if(!d||!cartCount())return;
  var t=cartTotals();
  var bar=document.createElement("div");bar.className="dg45CartBar";
  bar.innerHTML='<span class="sum">'+fmtRs(t.total)+"<small>"+esc(T("Total · indicative prices","कुल · सांकेतिक मूल्य"))+"</small></span>"+
   '<button type="button" class="st-buy" onclick="showCartList()">'+esc(T("Copy list","सूची कॉपी करें"))+"</button>";
  d.appendChild(bar);
 };
}


function crumbHTML(parts){
 return '<nav class="dg45Crumb" aria-label="Breadcrumb">'+parts.map(function(p,i){
  if(i===parts.length-1)return "<b>"+esc(p[0])+"</b>";
  return '<button type="button" onclick="closeDetail();document.getElementById(\''+p[1]+'\').scrollIntoView({behavior:\'smooth\'})">'+esc(p[0])+'</button><span aria-hidden="true">›</span>';
 }).join("")+"</nav>";
}
function insertCrumb(html){
 var sheet=document.getElementById("stDetailSheet");if(!sheet)return;
 var close=sheet.querySelector(".closeX");
 if(close)close.insertAdjacentHTML("afterend",html);
 else sheet.insertAdjacentHTML("afterbegin",html);
}


window.dg45Notes={};
window.dg45NoteInput=function(id,val){
 window.dg45Notes[id]=val;
 var st=document.getElementById("dg45NoteState");
 if(st)st.textContent=val.trim()?T("Kept for this visit · ","इस यात्रा के लिए रखा गया · ")+val.trim().length+T(" characters"," अक्षर")
   :T("Nothing written yet.","अभी कुछ नहीं लिखा।");
};
window.dg45DownloadNotes=function(id){
 var c=courseById(id);if(!c)return;
 var text="Divine Gurukul — "+c.en+" / "+c.hi+"\n\n"+T("Notes for this visit","इस यात्रा के नोट्स")+":\n"+
  (window.dg45Notes[id]||"").trim()+"\n\nॐ तत् सत्";
 downloadText(id+"-notes.txt",text);toast(T("Notes downloaded","नोट्स डाउनलोड हुए"));
};
if(typeof openCourse==="function"){
 var _openCourse=openCourse;
 openCourse=function(id){
  _openCourse(id);
  var c=courseById(id);if(!c)return;
  insertCrumb(crumbHTML([[T("Pathshala","पाठशाला"),"adhyayan"],[T("Courses","कोर्स"),"courses"],[hi()?c.hi:c.en]]));
  var sheet=document.getElementById("stDetailSheet");if(!sheet)return;
  var box=document.createElement("section");box.className="dg45Notes";
  box.setAttribute("aria-label",T("Course notes for this visit","इस यात्रा के कोर्स नोट्स"));
  var val=window.dg45Notes[id]||"";
  box.innerHTML="<h3 style=\"font-family:Cormorant Garamond,serif;font-size:1.6rem;margin:0 0 4px\">"+
   esc(T("Notes for this visit","इस यात्रा के नोट्स"))+"</h3><p class=\"st-hi\">"+
   esc(T("Write your understanding in your own words. Notes stay in this visit only — download them to keep them.",
         "अपनी समझ अपने शब्दों में लिखें। नोट्स केवल इस यात्रा में रहते हैं — रखने के लिए डाउनलोड करें।"))+"</p>"+
   '<textarea id="dg45NoteText" aria-label="'+esc(T("Notes for this visit: ","इस यात्रा के नोट्स: ")+(hi()?c.hi:c.en))+
   '" placeholder="'+esc(T("Today's key point…","आज का सबसे बड़ा बिंदु…"))+'"></textarea>'+
   '<div class="row"><button type="button" class="st-add" onclick="dg45DownloadNotes(\''+id+'\')">'+
   esc(T("Download my notes","मेरे नोट्स डाउनलोड करें"))+'</button><span class="st-hi" id="dg45NoteState"></span></div>';
  sheet.appendChild(box);
  var ta=box.querySelector("#dg45NoteText");ta.value=val;
  ta.addEventListener("input",function(){dg45NoteInput(id,ta.value)});
  dg45NoteInput(id,val);
 };
}
if(typeof openBatch==="function"){
 var _openBatch=openBatch;
 openBatch=function(cls){
  _openBatch(cls);
  insertCrumb(crumbHTML([[T("Pathshala","पाठशाला"),"adhyayan"],
   [T("Guru Gyaan Batches","गुरु ज्ञान बैच"),"guru-gyaan"],
   [T("Class ","कक्षा ")+cls]]));
 };
}


var dg45Test={id:null,left:0,timer:null};
function dg45StopTimer(){if(dg45Test.timer){clearInterval(dg45Test.timer);dg45Test.timer=null}}
function dg45Fmt(sec){sec=Math.max(0,sec);return Math.floor(sec/60)+":"+("0"+(sec%60)).slice(-2)}
if(typeof openTest==="function"){
 var _openTest=openTest;
 openTest=function(id){
  dg45StopTimer();
  _openTest(id);
  var t=TESTS.filter(function(x){return x.id===id})[0];if(!t)return;
  insertCrumb(crumbHTML([[T("Pathshala","पाठशाला"),"adhyayan"],
   [T("Test Series","परीक्षा शृंखला"),"tests"],[hi()?t.hi:t.en]]));
  var qs=testQuestions(t);
  dg45Test.id=id;dg45Test.left=qs.length*120;
  var sheet=document.getElementById("stDetailSheet");if(!sheet)return;
  var bar=document.createElement("div");bar.className="dg45Timer";bar.id="dg45TimerBar";
  bar.innerHTML="<span>⏱ "+esc(T("Time left","शेष समय"))+'</span><span class="t" role="timer" id="dg45Timer">'+
   dg45Fmt(dg45Test.left)+"</span><span>"+qs.length+" "+esc(T("questions","प्रश्न"))+"</span>";
  var crumb=sheet.querySelector(".dg45Crumb");
  if(crumb)crumb.insertAdjacentElement("afterend",bar);else sheet.insertAdjacentElement("afterbegin",bar);
  dg45Test.timer=setInterval(function(){
   dg45Test.left--;
   var el=document.getElementById("dg45Timer");
   if(!el){dg45StopTimer();return}
   el.textContent=dg45Fmt(dg45Test.left);
   var b=document.getElementById("dg45TimerBar");
   if(b)b.classList.toggle("low",dg45Test.left<=30);
   if(dg45Test.left<=0){
    dg45StopTimer();
    toast(T("Time up — answers submitted","समय समाप्त — उत्तर जमा हुए"));
    submitTest(id);
   }
  },1000);
 };
}
if(typeof submitTest==="function"){
 var _submitTest=submitTest;
 submitTest=function(id){
  dg45StopTimer();
  _submitTest(id);
  var el=document.getElementById("dg45Timer");
  if(el)el.textContent=dg45Fmt(dg45Test.left)+" ✓";
  var sheet=document.getElementById("stDetailSheet");
  if(sheet)sheet.querySelectorAll(".cr-quizOpt").forEach(function(b){b.disabled=true});
 };
}
if(typeof closeDetail==="function"){
 var _closeDetail=closeDetail;
 closeDetail=function(){dg45StopTimer();_closeDetail()};
}


if(typeof renderAdhyayan==="function"){
 var _renderAdhyayan=renderAdhyayan;
 renderAdhyayan=function(){
  _renderAdhyayan();
  var box=document.getElementById("dashBox");if(!box)return;
  var links=[
   ["#guru-gyaan",T("Guru Gyaan Batches","गुरु ज्ञान बैच"),T("Annual syllabus, dincharya, timetable","वार्षिक पाठ्यक्रम, दिनचर्या, समय-सारणी")],
   ["#courses",T("Courses","कोर्स"),T("Courses · ₹199 each · All ₹499","कोर्स · प्रति कोर्स ₹199 · सभी ₹499")],
   ["#live",T("Live Classes","लाइव कक्षाएँ"),T("This week's timetable","इस सप्ताह की समय-सारणी")],
   ["#material",T("Study Material & DPP","अध्ययन सामग्री व DPP"),T("Notes and daily practice","नोट्स व दैनिक अभ्यास")],
   ["#tests",T("Test Series","परीक्षा शृंखला"),T("Timed tests with instant result","समयबद्ध परीक्षा, तुरंत परिणाम")],
   ["#store",T("Gurukul Store","गुरुकुल स्टोर"),T("Granth, plants, yoga essentials","ग्रन्थ, पौधे, योग आवश्यक")]
  ];
  var html='<nav class="dg45DashLinks" aria-label="'+esc(T("Pathshala sections","पाठशाला खण्ड"))+'">'+
   links.map(function(l){return '<a href="'+l[0]+'">'+esc(l[1])+"<small>"+esc(l[2])+"</small></a>"}).join("")+"</nav>";
  var inProg=COURSES.filter(function(c){var p=courseProgress(c);return p.done>0});
  if(inProg.length){
   html+='<div class="cr-mod"><b>'+esc(T("Continue learning","पढ़ना जारी रखें"))+"</b>"+
    inProg.map(function(c){var p=courseProgress(c);
     return '<p style="margin:8px 0">'+esc(hi()?c.hi:c.en)+" · "+p.done+"/"+p.total+" ("+p.pct+'%) '+
      '<button type="button" class="st-linkBtn" onclick="openCourse(\''+c.id+'\')">'+esc(T("Open","खोलें"))+" →</button></p>";
    }).join("")+"</div>";
  }
  var noted=Object.keys(window.dg45Notes).filter(function(k){return (window.dg45Notes[k]||"").trim()});
  html+='<div class="cr-mod"><b>'+esc(T("Course notes for this visit","इस यात्रा के कोर्स नोट्स"))+"</b><p class=\"st-hi\">"+
   (noted.length?esc(T("Notes written in ","नोट्स लिखे गए: ")+noted.length+T(" course(s) this visit — open the course to read or download them.",
     " कोर्स में, इस यात्रा में — पढ़ने या डाउनलोड करने हेतु कोर्स खोलें।"))
    :esc(T("No notes yet this visit. Open any course and write in your own words.",
     "इस यात्रा में अभी कोई नोट नहीं। कोई कोर्स खोलकर अपने शब्दों में लिखें।")))+"</p></div>";
  box.insertAdjacentHTML("beforeend",html);
 };
}


renderStore();
renderAdhyayan();
})();
