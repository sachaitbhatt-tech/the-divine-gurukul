

(function(){
"use strict";
var PAGES={
 home:{secs:[],nav:"/"},
 books:{secs:["books","scriptures","library"],nav:"/books"},
 autobiographies:{secs:["autobiographies"],nav:"/books"},
 lectures:{secs:["lectures"],nav:"/lectures"},
 pathshala:{secs:["adhyayan","guru-gyaan","courses","live","material","tests","paths"],nav:"/pathshala"},
 ayurveda:{secs:["ayurveda"],nav:null},
 yoga:{secs:["wisdom","yoga","kalas","gurukul"],nav:null},
 store:{secs:["store"],nav:"/store"},
 about:{secs:["about","photoCredits","terms","privacy","refund","contact"],nav:null}
};
var SEC2PAGE={};Object.keys(PAGES).forEach(function(p){PAGES[p].secs.forEach(function(id){SEC2PAGE[id]=p})});

/* ===== Clean-URL routing (SEO migration, 2026-12-15) =====
   Pathname is the canonical route; every legacy #hash route keeps
   working forever and is normalised to its clean URL on arrival.
   /terms /refund /contact /shipping are static policy files served
   by Cloudflare Pages before the SPA fallback, so the router never
   intercepts those links; /privacy is an in-app section. */
var ROUTES={
 "/":["home",null],
 "/books":["books","books"],
 "/autobiographies":["autobiographies","autobiographies"],
 "/scriptures":["books","scriptures"],
 "/library":["books","library"],
 "/lectures":["lectures","lectures"],
 "/pathshala":["pathshala","adhyayan"],
 "/pathshala/guru-gyaan":["pathshala","guru-gyaan"],
 "/courses":["pathshala","courses"],
 "/pathshala/live":["pathshala","live"],
 "/pathshala/material":["pathshala","material"],
 "/pathshala/tests":["pathshala","tests"],
 "/paths":["pathshala","paths"],
 "/ayurveda":["ayurveda","ayurveda"],
 "/daily-wisdom":["yoga","wisdom"],
 "/yoga":["yoga","yoga"],
 "/kalas":["yoga","kalas"],
 "/gurukul":["yoga","gurukul"],
 "/store":["store","store"],
 "/about":["about","about"],
 "/photo-credits":["about","photoCredits"],
 "/terms":["about","terms"],
 "/privacy":["about","privacy"],
 "/refund":["about","refund"],
 "/contact":["about","contact"]
};
var SEC2PATH={top:"/",photoCredits:"/photo-credits"};
Object.keys(ROUTES).forEach(function(path){
 var sec=ROUTES[path][1];
 if(sec&&!SEC2PATH[sec])SEC2PATH[sec]=path;
});
SEC2PATH["photo-credits"]="/photo-credits";
var STATIC_POLICY={"/terms":1,"/refund":1,"/contact":1,"/shipping":1,"/privacy":1};
var ROUTE_META={
 
 "/books":["Grantha Library — Gita, Upanishad, Veda Hindi Arth Sahit","ग्रन्थालय — गीता, उपनिषद, वेद हिन्दी अर्थ सहित","Read Bhagavad Gita Hindi arth sahit, Upanishad Hindi, char Ved, Ramayana, Mahabharata saar, Sundarkand path and Puranas — free, Sanskrit with Hindi and English meaning.","भगवद्गीता हिन्दी अर्थ सहित, उपनिषद हिन्दी, चार वेद, रामायण, महाभारत सार, सुंदरकांड पाठ व पुराण पढ़ें — निःशुल्क, संस्कृत सहित हिन्दी-अंग्रेज़ी अर्थ।"],
 "/scriptures":["Scriptures — Upanishad Hindi, Char Ved, Gita Arth Sahit","शास्त्र — उपनिषद हिन्दी, चार वेद, गीता अर्थ सहित","Upanishad Hindi arth sahit, char Ved (Rigveda, Yajurveda, Samaveda, Atharvaveda), Bhagavad Gita chapter-wise and Gayatri mantra arth — open to read free.","उपनिषद हिन्दी अर्थ सहित, चार वेद (ऋग्वेद, यजुर्वेद, सामवेद, अथर्ववेद), अध्यायवार भगवद्गीता व गायत्री मंत्र अर्थ — निःशुल्क पढ़ें।"],
 "/library":["Library — Grantha, Gita, Upanishad, Purana Hindi Arth","पुस्तकालय — ग्रन्थ, गीता, उपनिषद, पुराण हिन्दी अर्थ","The Divine Gurukul digital library — search granthas by scripture, subject or theme and read free with Hindi and English meaning.","दिव्य गुरुकुल डिजिटल ग्रंथालय — शास्त्र, विषय या भाव से ग्रन्थ खोजें व हिन्दी-अंग्रेज़ी अर्थ सहित निःशुल्क पढ़ें।"],
 "/autobiographies":["Autobiographies — Shankaracharya, Vivekananda, Yogananda, Maharana Pratap","आत्मकथाएँ — शंकराचार्य, विवेकानंद, योगानंद, महाराणा प्रताप","Autobiographies and lives of saints, rishis, gurus and the brave — Adi Shankaracharya, Swami Vivekananda, Dayanand Saraswati, Ashtavakra, Guru Gobind Singh Ji, Maharana Pratap, Maharshi Valmiki and Paramahansa Yogananda, free to read.","आत्मकथाएँ और संत, ऋषि, गुरु व वीरों के जीवन — आदि शंकराचार्य, स्वामी विवेकानंद, दयानंद सरस्वती, अष्टावक्र, गुरु गोबिंद सिंह जी, महाराणा प्रताप, महर्षि वाल्मीकि और परमहंस योगानंद, मुफ़्त पढ़ें।"],
 "/lectures":["Lectures","व्याख्यान","Guided lectures on scripture, yoga and Bharatiya knowledge — watch or read, episode by episode.","शास्त्र, योग व भारतीय ज्ञान पर निर्देशित व्याख्यान — देखें या पढ़ें, एक-एक एपिसोड।"],
 "/pathshala":["Pathshala","पाठशाला","Pathshala — batches, courses, live classes, study material and tests at The Divine Gurukul.","पाठशाला — दिव्य गुरुकुल में बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।"],
 "/pathshala/guru-gyaan":["Batches","बैच","Annual learning batches at The Divine Gurukul Pathshala.","दिव्य गुरुकुल पाठशाला के वार्षिक अध्ययन बैच।"],
 "/courses":["Courses","कोर्स","Courses in scripture, Sanskrit, yoga and Ayurveda at The Divine Gurukul.","दिव्य गुरुकुल में शास्त्र, संस्कृत, योग व आयुर्वेद के कोर्स।"],
 "/pathshala/live":["Live Classes","लाइव कक्षाएँ","Live classes at The Divine Gurukul Pathshala.","दिव्य गुरुकुल पाठशाला की लाइव कक्षाएँ।"],
 "/pathshala/material":["Study Material","अध्ययन सामग्री","Study material for Pathshala learners at The Divine Gurukul.","दिव्य गुरुकुल के पाठशाला विद्यार्थियों हेतु अध्ययन सामग्री।"],
 "/pathshala/tests":["Tests","परीक्षाएँ","Tests and quizzes to check your learning at The Divine Gurukul.","दिव्य गुरुकुल में अपने अध्ययन की जाँच हेतु परीक्षाएँ व प्रश्नोत्तरी।"],
 "/paths":["Learning Paths","अध्ययन मार्ग","Guided learning paths and quizzes — choose your path through Bharatiya knowledge.","निर्देशित अध्ययन मार्ग व प्रश्नोत्तरी — भारतीय ज्ञान में अपना मार्ग चुनें।"],
 "/ayurveda":["Ayurveda & Aushadhi Pehchan — Classical Medicinal Plants","आयुर्वेद व औषधि पहचान — शास्त्रीय औषधीय पौधे","Aushadhi pehchan with photos — classical medicinal plants, Sanskrit-Hindi-English names, dosha and Charaka-Sushruta tradition. Educational only, not medical advice.","तस्वीरों सहित औषधि पहचान — शास्त्रीय औषधीय पौधे, संस्कृत-हिन्दी-अंग्रेज़ी नाम, दोष व चरक-सुश्रुत परंपरा। केवल शैक्षणिक जानकारी, चिकित्सा सलाह नहीं।"],
 "/daily-wisdom":["Aaj Ka Shlok — Daily Wisdom with Meaning","आज का श्लोक — दैनिक ज्ञान अर्थ सहित","Aaj ka shlok with Hindi and English meaning — daily wisdom, a small practice and today\u2019s lecture at The Divine Gurukul.","आज का श्लोक हिन्दी-अंग्रेज़ी अर्थ सहित — दैनिक ज्ञान, एक छोटा अभ्यास व आज का व्याख्यान, दिव्य गुरुकुल में।"],
 "/yoga":["Yoga & Daily Life","योग व दैनिक जीवन","Yoga and daily life — asana, pranayama, meditation and the eight limbs.","योग व दैनिक जीवन — आसन, प्राणायाम, ध्यान व अष्टांग योग।"],
 "/kalas":["64 Kala Suchi — The Sixty-Four Arts of Bharat","64 कला सूची — भारत की चौंसठ कलाएँ","64 kala suchi — each of the sixty-four classical arts explained: music, dance, painting, poetry, craft, games and nature knowledge.","64 कला सूची — चौंसठ शास्त्रीय कलाओं में प्रत्येक का परिचय: संगीत, नृत्य, चित्रकला, काव्य, शिल्प, खेल व प्रकृति-ज्ञान।"],
 "/gurukul":["Gurukul Life","गुरुकुल जीवन","Gurukul life — the daily rhythm of learning, practice and seva.","गुरुकुल जीवन — अध्ययन, साधना व सेवा की दैनिक लय।"],
 "/store":["Store","स्टोर","The Divine Gurukul Store — printed granth, plants, yoga and puja essentials from trusted partners.","दिव्य गुरुकुल स्टोर — विश्वस्त साझेदारों से मुद्रित ग्रन्थ, पौधे, योग व पूजा आवश्यक वस्तुएँ।"],
 "/about":["About","परिचय","About The Divine Gurukul — a living library of Bharatiya knowledge, free to read.","दिव्य गुरुकुल का परिचय — भारतीय ज्ञान का जीवंत ग्रंथालय, पढ़ने के लिए निःशुल्क।"],
 "/photo-credits":["Photo Credits","तस्वीर श्रेय","Photo credits and licences for images used at The Divine Gurukul.","दिव्य गुरुकुल में प्रयुक्त तस्वीरों का श्रेय व लाइसेंस।"],
 "/terms":["Terms and Conditions","नियम व शर्तें","Terms and conditions of The Divine Gurukul.","दिव्य गुरुकुल के नियम व शर्तें।"],
 "/privacy":["Privacy Policy","गोपनीयता नीति","Privacy policy of The Divine Gurukul — reading is free and your data stays yours.","दिव्य गुरुकुल की गोपनीयता नीति — पढ़ना निःशुल्क है और आपका डेटा आपका ही रहता है।"],
 "/refund":["Refund and Cancellation Policy","वापसी व रद्द नीति","Refund and cancellation policy of The Divine Gurukul.","दिव्य गुरुकुल की वापसी व रद्द नीति।"],
 "/contact":["Contact Us","संपर्क करें","Contact The Divine Gurukul — contact@thedivinegurukul.in.","दिव्य गुरुकुल से संपर्क करें — contact@thedivinegurukul.in।"]
};
function pathForSection(sec){return SEC2PATH[sec]||"/"}
function hrefForHash(h){
 var id=(h||"").replace(/^#/,"");
 return SEC2PATH[id]||h;
}

var LBL={
 en:{home:"Home",books:"Books",lectures:"Lectures",pathshala:"Pathshala",store:"Store",sab:"Everything",ayurveda:"Ayurveda & Aushadhi",yoga:"Yoga & Daily Life",about:"About",open:"Open",searchBig:"Search granth, lecture, aushadhi…",searchTry:"try “Gita”, “Tulsi” or 2.47",paths:"Learning Paths & Quiz",kalas:"64 Kalas",gurukulLife:"Gurukul Life",credits:"Photo credits",cart:"Cart",today:"Today at the Gurukul",shlokaDay:"Shloka of the day",practice:"Today’s practice",openWisdom:"Open Daily Wisdom",continueReading:"Continue Reading",beginReading:"Begin reading",explore:"Explore Knowledge",exploreSub:"Lectures, books and scriptures — choose your path.",autobiographies:"Autobiographies"},
 hi:{home:"मुख्य",books:"किताबें",lectures:"व्याख्यान",pathshala:"पाठशाला",store:"स्टोर",sab:"सब कुछ",ayurveda:"आयुर्वेद व औषधि",yoga:"योग व दैनिक जीवन",about:"परिचय",open:"खोलें",searchBig:"ग्रन्थ, व्याख्यान, औषधि खोजें…",searchTry:"“गीता”, “तुलसी” या 2.47 आज़माएँ",paths:"अध्ययन मार्ग व प्रश्नोत्तरी",kalas:"64 कलाएँ",gurukulLife:"गुरुकुल जीवन",credits:"तस्वीर श्रेय",cart:"कार्ट",today:"आज गुरुकुल में",shlokaDay:"आज का श्लोक",practice:"आज का अभ्यास",openWisdom:"दैनिक ज्ञान खोलें",continueReading:"पढ़ना जारी रखें",beginReading:"पढ़ना शुरू करें",explore:"ज्ञान खोजें",exploreSub:"व्याख्यान, पुस्तकें व शास्त्र — अपना मार्ग चुनें।",autobiographies:"आत्मकथाएँ"}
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
 {page:"books",href:"/books",img:"/assets/img/8989e2dbda4e7c264e77.webp",alt:"Ancient Sanskrit inscription carved in stone at Nanaghat, Maharashtra",
  en:"Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.",
  hi:"गीता, वेद, रामायण, महाभारत, पुराण और अधिक, पढ़ने के लिए खुले।"},
 {page:"lectures",href:"/lectures",img:"/assets/img/670f4ee734048e50f0e8.webp",alt:"A great banyan tree at dawn",
  en:"Guided lectures — watch as video or read, episode by episode.",
  hi:"निर्देशित व्याख्यान — वीडियो देखें या पढ़ें, एक-एक एपिसोड।"},
 {page:"ayurveda",href:"/ayurveda",img:"/assets/img/bc6cb92a054dba929d66.webp",alt:"Ayurvedic herb garden with rows of medicinal plants",
  en:"Aushadhi plants with photos, dosha and the classical texts.",
  hi:"तस्वीरों सहित औषधि पौधे, दोष व शास्त्रीय ग्रन्थ।"},
 {page:"yoga",href:"/daily-wisdom",img:"/assets/img/c40a04286208dc572b5b.webp",alt:"Sunrise over the Ganga at the ghats of Varanasi",
  en:"Daily wisdom, meditation timer, pranayama and the 64 Kalas.",
  hi:"दैनिक ज्ञान, ध्यान टाइमर, प्राणायाम व 64 कलाएँ।"},
 {page:"pathshala",href:"/pathshala",img:"/assets/img/c47e8d476803d1eb48b4.webp",alt:"Excavated ruins of Nalanda University, Bihar",
  en:"Annual batches, courses, live classes, study material and tests.",
  hi:"वार्षिक बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।"},
 {page:"store",href:"/store",img:"/assets/img/f673b74105947a74391e.webp",alt:"A lit brass diya",
  en:"Printed granth, living plants, yoga and puja essentials.",
  hi:"मुद्रित ग्रन्थ, जीवित पौधे, योग व पूजा आवश्यक वस्तुएँ।"},
 {page:"about",href:"/about",img:"/assets/media-007.webp",alt:"Palm-leaf manuscript library with brass lamp",
  en:"A living library of Bharatiya knowledge — our purpose and people.",
  hi:"भारतीय ज्ञान का जीवंत ग्रंथालय — हमारा उद्देश्य व लोग।"},
];
var SUBS={
 books:[["books","navBooks"],["autobiographies","@autobiographies"],["scriptures","navScriptures"],["library","navLibrary"]],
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
  +'<a class="todayLink" href="/daily-wisdom">'+esc(lb("openWisdom"))+'</a></div>'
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
  +'<nav aria-label="'+(lang==="hi"?"सबसे अधिक पढ़ा जाने वाला":"Most read")+'" style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px">'
  +[["/books/gita",lang==="hi"?"गीता हिन्दी अर्थ सहित":"Gita Hindi arth sahit"],["/scriptures",lang==="hi"?"उपनिषद हिन्दी":"Upanishad Hindi"],["/books/sundarkand",lang==="hi"?"सुंदरकांड पाठ":"Sundarkand path"],["/books/mahabharata",lang==="hi"?"महाभारत सार":"Mahabharata saar"],["/kalas","64 "+(lang==="hi"?"कला सूची":"kala suchi")],["/ayurveda",lang==="hi"?"औषधि पहचान":"Aushadhi pehchan"],["/autobiographies",lang==="hi"?"आत्मकथाएँ":"Autobiographies"],["/daily-wisdom",lang==="hi"?"आज का श्लोक":"Aaj ka shlok"]].map(function(l){return '<a href="'+l[0]+'" style="border:1px solid #c5a15a88;border-radius:999px;padding:7px 14px;text-decoration:none;font-size:.9rem">'+l[1]+'</a>'}).join("")
  +'</nav>'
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
   return '<a href="'+pathForSection(x[0])+'">'+subLabel(x[1])+'</a>';
  }).join("");
  crumbBars[p].innerHTML='<nav class="crumbs" aria-label="Breadcrumb"><a href="/">'+lb("home")+'</a>'
   +'<span aria-hidden="true">›</span><b>'+pageTitle(p)+'</b></nav>'
   +(subs?'<div class="subChips">'+subs+'</div>':"");
 });
}


var mainNav=document.querySelector("nav.main");
function renderTopNav(){
 if(!mainNav)return;
 mainNav.innerHTML='<a href="/">'+lb("home")+'</a><a href="/books">'+lb("books")+'</a>'
  +'<a href="/lectures">'+lb("lectures")+'</a><a href="/pathshala">'+lb("pathshala")+'</a>'
  +'<a href="/store">'+lb("store")+'</a>'
  +'<button type="button" class="sabBtn" id="sabBtn" aria-haspopup="true" aria-expanded="false" aria-controls="mobileMenu">'+lb("sab")+' ▾</button>';
 var sb=document.getElementById("sabBtn");
 sb.addEventListener("click",function(){toggleMenu()});
 markActive();
}


var menu=document.getElementById("mobileMenu"),burger=document.getElementById("burger");
var langGrid=document.getElementById("langGrid");
var MENU=[
 ["books",[["#books","navBooks"],["#autobiographies","@autobiographies"],["#scriptures","navScriptures"],["#library","navLibrary"]]],
 ["lectures",[["#lectures","navLectures"]]],
 ["pathshala",[["#adhyayan","navAdhyayan"],["#guru-gyaan","navBatches"],["#courses","navCourses"],["#live","navLive"],["#material","navMaterial"],["#tests","navTests"],["#paths","@paths"]]],
 ["ayurveda",[["#ayurveda","navAyurveda"]]],
 ["yoga",[["#wisdom","navWisdom"],["#yoga","navYoga"],["#kalas","@kalas"],["#gurukul","@gurukulLife"]]],
 ["store",[["#store","navStore"]]],
 ["about",[["#about","navAbout"]]]
];
function renderMenu(){
 if(!menu)return;
 var html='<h4>'+lb("home")+'</h4><div class="mmGrid"><a href="/">'+lb("home")+'</a></div>';
 MENU.forEach(function(g){
  html+='<h4>'+lb(g[0])+'</h4><div class="mmGrid">'
   +g[1].map(function(x){return '<a href="'+hrefForHash(x[0])+'">'+subLabel(x[1])+'</a>'}).join("")
   +(g[0]==="store"?'<a href="/store" data-cart="1">🧺 '+lb("cart")+'</a>':"")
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
  '<a href="/" data-page="home"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 9.8V20h12V9.8"/><path d="M10 20v-5h4v5"/></svg></span><span>'+lb("home")+'</span></a>'
 +'<a href="/books" data-page="books"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.2C10 4.7 7.5 4.2 4 4.2v13.6c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4.2c-3.5 0-6 .5-8 2Z"/><path d="M12 6.2v13.6"/></svg></span><span>'+lb("books")+'</span></a>'
 +'<a href="/lectures" data-page="lectures"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.6v6.8l5.8-3.4Z"/></svg></span><span>'+lb("lectures")+'</span></a>'
 +'<a href="/pathshala" data-page="pathshala"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c1.1 1.5 1.7 2.7 1.7 3.9a1.7 1.7 0 1 1-3.4 0c0-1.2.6-2.4 1.7-3.9Z"/><path d="M3.5 13.5h17c-.7 3.6-4 6-8.5 6s-7.8-2.4-8.5-6Z"/></svg></span><span>'+lb("pathshala")+'</span></a>'
 +'<a href="/store" data-page="store"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg></span><span>'+lb("store")+'</span></a>';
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

var SITE="https://thedivinegurukul.in";
var HOME_DESC=(document.querySelector('meta[name="description"]')||{}).content||"";
var curPath="/",bookRouteId=null,bookPushed=false,routingBook=false,popClosingBook=false,pendingBook=null;
var herbRouteId=null,herbPushed=false,routingHerb=false,popClosingHerb=false,pendingHerb=null;
function setMetaTag(sel,attr,val){
 var el=document.querySelector(sel);
 if(el)el.setAttribute(attr,val);
}
function applyMeta(path,title,desc,type){
 var url=SITE+(path==="/"?"":path);
 if(path==="/")url=SITE+"/";
 document.title=title;
 document.documentElement.lang=(typeof lang!=="undefined"&&lang==="hi")?"hi":"en";
 setMetaTag('meta[name="description"]',"content",desc);
 setMetaTag('link[rel="canonical"]',"href",url);
 setMetaTag('meta[property="og:url"]',"content",url);
 setMetaTag('meta[property="og:type"]',"content",type||"website");
 setMetaTag('meta[property="og:title"]',"content",title);
 setMetaTag('meta[property="og:description"]',"content",desc);
 setMetaTag('meta[name="twitter:title"]',"content",title);
 setMetaTag('meta[name="twitter:description"]',"content",desc);
 /* Honest hreflang: same clean URL, language chosen by ?lang= (en/hi
    are the two fully written meta languages; x-default = clean URL). */
 [["en",url+"?lang=en"],["hi",url+"?lang=hi"],["x-default",url]].forEach(function(h){
  var el=document.querySelector('link[rel="alternate"][hreflang="'+h[0]+'"]');
  if(!el){el=document.createElement("link");el.rel="alternate";el.hreflang=h[0];document.head.appendChild(el)}
  el.href=h[1];
 });
}
function metaForPath(path){
 if(path==="/"||!ROUTE_META[path]){
  var hiHome=(typeof lang!=="undefined"&&lang==="hi");
  if(hiHome)applyMeta("/","दिव्य गुरुकुल — भगवद्गीता हिन्दी अर्थ सहित, उपनिषद, वेद, 64 कला","भगवद्गीता हिन्दी अर्थ सहित अध्यायवार, उपनिषद हिन्दी, सुंदरकांड पाठ अर्थ सहित, चार वेद, 64 कला सूची, औषधि पहचान व आज का श्लोक — दिव्य गुरुकुल में निःशुल्क पढ़ें।");
  else applyMeta("/",HOME_TITLE,HOME_DESC);
  syncFaqLd(path);return;
 }
 var m=ROUTE_META[path];
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 applyMeta(path,(hi?m[1]:m[0])+" · The Divine Gurukul",hi?m[3]:m[2]);
 syncFaqLd(path);
}

/* ===== Honest on-page FAQ (Gita/Upanishad on /scriptures, 64 Kala on
   /kalas) + matching FAQPage schema only while that page is shown. ===== */
var DG_FAQ={
 "/scriptures":[
  ["How can I read the Bhagavad Gita in Hindi, chapter by chapter?","गीता हिन्दी अर्थ सहित अध्यायवार कैसे पढ़ें?",
   "Open the Bhagavad Gita here — all 18 chapters with Sanskrit, transliteration and Hindi-English meaning, verse by verse. Search any verse directly, for example Gita shlok 2.47 arth.",
   "यहाँ भगवद्गीता खोलें — सभी 18 अध्याय, संस्कृत, लिप्यंतरण व हिन्दी-अंग्रेज़ी अर्थ सहित, श्लोक-दर-श्लोक। कोई भी श्लोक सीधे खोजें, जैसे गीता श्लोक 2.47 अर्थ।"],
  ["Which Upanishads can I read in Hindi here?","यहाँ कौन से उपनिषद हिन्दी में पढ़ सकते हैं?",
   "The principal Upanishads — Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya and Brihadaranyaka — with Sanskrit and Hindi-English meaning.",
   "मुख्य उपनिषद — ईश, केन, कठ, प्रश्न, मुण्डक, माण्डूक्य, तैत्तिरीय, ऐतरेय, छान्दोग्य व बृहदारण्यक — संस्कृत व हिन्दी-अंग्रेज़ी अर्थ सहित।"],
  ["What are the four Vedas (char Ved)?","चार वेद कौन से हैं?",
   "Rigveda, Yajurveda, Samaveda and Atharvaveda. Each is open to read here; the Gayatri mantra (Rigveda 3.62.10) is given with its meaning in the Rigveda.",
   "ऋग्वेद, यजुर्वेद, सामवेद व अथर्ववेद। चारों यहाँ पढ़ने के लिए खुले हैं; गायत्री मंत्र (ऋग्वेद 3.62.10) अर्थ सहित ऋग्वेद में दिया है।"]],
 "/kalas":[
  ["What are the 64 Kalas?","64 कलाएँ क्या हैं?",
   "The sixty-four classical arts and skills of Bharat — from music, dance, painting and poetry to craft, games, cooking and nature knowledge. The full 64 kala suchi is listed above, each kala explained.",
   "भारत की चौंसठ शास्त्रीय कलाएँ व विद्याएँ — संगीत, नृत्य, चित्रकला व काव्य से लेकर शिल्प, खेल, पाक-कला व प्रकृति-ज्ञान तक। पूरी 64 कला सूची ऊपर दी है, प्रत्येक कला के परिचय सहित।"],
  ["Where are the 64 Kalas mentioned in classical texts?","64 कलाओं का उल्लेख किन शास्त्रीय ग्रन्थों में है?",
   "Lists of the sixty-four kalas appear in texts such as the Kamasutra tradition and later classical literature, as part of a complete education of the whole person.",
   "चौंसठ कलाओं की सूचियाँ कामसूत्र-परंपरा व बाद के शास्त्रीय साहित्य में मिलती हैं — सम्पूर्ण व्यक्तित्व की शिक्षा के अंग के रूप में।"]]
};
function renderFaq(){
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 [["scriptures","/scriptures"],["kalas","/kalas"]].forEach(function(pair){
  var sec=document.getElementById(pair[0]);if(!sec)return;
  var box=sec.querySelector(".dgFaq");
  if(!box){box=document.createElement("div");box.className="dgFaq";box.style.cssText="max-width:860px;margin:36px auto 8px;padding:0 18px;text-align:left";sec.appendChild(box)}
  box.innerHTML='<h3 style="font-family:Cormorant Garamond,serif;font-size:1.6rem;margin:0 0 10px">'+(hi?"सामान्य प्रश्न":"Common questions")+'</h3>'
   +DG_FAQ[pair[1]].map(function(f){
     return '<details style="border-top:1px solid #c5a15a55;padding:10px 2px"><summary style="cursor:pointer;font-weight:600">'+esc(hi?f[1]:f[0])+'</summary><p style="margin:8px 0 2px;line-height:1.65">'+esc(hi?f[3]:f[2])+'</p></details>';
    }).join("");
 });
}
function syncFaqLd(path){
 var old=document.getElementById("dgFaqLd");if(old)old.remove();
 var faq=DG_FAQ[path];if(!faq)return;
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 var ld=document.createElement("script");ld.type="application/ld+json";ld.id="dgFaqLd";
 ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","inLanguage":hi?"hi":"en",
  "mainEntity":faq.map(function(f){return {"@type":"Question","name":hi?f[1]:f[0],
   "acceptedAnswer":{"@type":"Answer","text":hi?f[3]:f[2]}}})});
 document.head.appendChild(ld);
}
function removeBookLd(){
 var el=document.getElementById("dgBookLd");
 if(el)el.remove();
}
function bookByIdRoute(id){
 if(typeof BOOKS==="undefined")return null;
 return BOOKS.filter(function(b){return b.id===id})[0]||null;
}

/* Keyword-true book titles/descriptions for the winnable Hindi
   long-tail searches; every other book gets the honest generic form. */
var BOOK_SEO={
 "gita":["Bhagavad Gita Hindi Arth Sahit — All 18 Chapters, Shlok by Shlok","भगवद्गीता हिन्दी अर्थ सहित — सभी 18 अध्याय, श्लोक-दर-श्लोक","Bhagavad Gita Hindi arth sahit, chapter-wise: Sanskrit shlok, transliteration and Hindi-English meaning for every verse — including Gita shlok 2.47 arth. Free to read.","भगवद्गीता हिन्दी अर्थ सहित अध्यायवार: प्रत्येक श्लोक का संस्कृत पाठ, लिप्यंतरण व हिन्दी-अंग्रेज़ी अर्थ — गीता श्लोक 2.47 अर्थ सहित। निःशुल्क पढ़ें।"],
 "sundarkand":["Sundarkand Path Hindi Arth Sahit — Ramcharitmanas","सुंदरकांड पाठ हिन्दी अर्थ सहित — रामचरितमानस","Sundarkand path arth sahit — Hanuman ji\u2019s journey to Lanka from the Ramcharitmanas, with Hindi and English meaning. Free to read.","सुंदरकांड पाठ अर्थ सहित — रामचरितमानस से हनुमान जी की लंका-यात्रा, हिन्दी-अंग्रेज़ी अर्थ सहित। निःशुल्क पढ़ें।"],
 "mahabharata":["Mahabharata Saar — 18 Parv Summary with Meaning","महाभारत सार — 18 पर्व का सार अर्थ सहित","Mahabharata saar, parv by parv — the story of the Kurus, the Gita\u2019s setting and Bhishma\u2019s teaching, with Hindi and English meaning.","महाभारत सार, पर्व-दर-पर्व — कुरु-वंश की कथा, गीता की पृष्ठभूमि व भीष्म-उपदेश, हिन्दी-अंग्रेज़ी अर्थ सहित।"],
 "rigveda":["Rigveda Hindi Arth Sahit — Gayatri Mantra Arth","ऋग्वेद हिन्दी अर्थ सहित — गायत्री मंत्र अर्थ","Rigveda with Hindi-English meaning — including Gayatri mantra arth (3.62.10), Agni Sukta and Nasadiya Sukta. One of the char Ved, free to read.","ऋग्वेद हिन्दी-अंग्रेज़ी अर्थ सहित — गायत्री मंत्र अर्थ (3.62.10), अग्नि सूक्त व नासदीय सूक्त सहित। चार वेदों में प्रथम, निःशुल्क पढ़ें।"],
 "yajurveda":["Yajurveda Hindi Arth Sahit — Char Ved","यजुर्वेद हिन्दी अर्थ सहित — चार वेद","Yajurveda with Hindi-English meaning — the Veda of yajna formulas, one of the char Ved. Free to read.","यजुर्वेद हिन्दी-अंग्रेज़ी अर्थ सहित — यज्ञ-मंत्रों का वेद, चार वेदों में से एक। निःशुल्क पढ़ें।"],
 "samaveda":["Samaveda Hindi Arth Sahit — Char Ved","सामवेद हिन्दी अर्थ सहित — चार वेद","Samaveda with Hindi-English meaning — verses set to melody, root of Indian music, one of the char Ved. Free to read.","सामवेद हिन्दी-अंग्रेज़ी अर्थ सहित — गान में ढली ऋचाएँ, भारतीय संगीत की जड़, चार वेदों में से एक। निःशुल्क पढ़ें।"],
 "atharvaveda":["Atharvaveda Hindi Arth Sahit — Char Ved","अथर्ववेद हिन्दी अर्थ सहित — चार वेद","Atharvaveda with Hindi-English meaning — healing, home, plants and wellbeing, one of the char Ved. Free to read.","अथर्ववेद हिन्दी-अंग्रेज़ी अर्थ सहित — उपचार, गृह, वनस्पति व कल्याण, चार वेदों में से एक। निःशुल्क पढ़ें।"],
 "ramayana":["Ramayana Hindi Arth Sahit — Seven Kandas","रामायण हिन्दी अर्थ सहित — सात काण्ड","Ramayana with Hindi-English meaning — Shri Rama\u2019s journey through seven kandas, from Ayodhya to Lanka and back. Free to read.","रामायण हिन्दी-अंग्रेज़ी अर्थ सहित — सात काण्डों में श्रीराम की यात्रा, अयोध्या से लंका व वापसी। निःशुल्क पढ़ें।"],
 "hanuman-chalisa":["Hanuman Chalisa Hindi Arth Sahit","हनुमान चालीसा हिन्दी अर्थ सहित","Hanuman Chalisa with Hindi and English meaning, chaupai by chaupai. Free to read.","हनुमान चालीसा हिन्दी-अंग्रेज़ी अर्थ सहित, चौपाई-दर-चौपाई। निःशुल्क पढ़ें।"]
};
function bookSeo(id,b,title){
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 var o=BOOK_SEO[id];
 if(o)return {title:(hi?o[1]:o[0])+" · The Divine Gurukul",desc:hi?o[3]:o[2]};
 var en=(b.t&&b.t.en)||title, hn=(b.t&&b.t.hi)||title;
 var isUp=id.indexOf("up-")===0;
 var about=(b.about&&((hi&&b.about.hi)||b.about.en))||"";
 if(isUp)return {title:(hi?hn+" हिन्दी अर्थ सहित — उपनिषद हिन्दी":en+" Hindi Arth Sahit — Upanishad in Hindi")+" · The Divine Gurukul",
  desc:(hi?"उपनिषद हिन्दी अर्थ सहित: ":"Upanishad Hindi arth sahit: ")+about};
 return {title:(hi?hn+" हिन्दी अर्थ सहित":en+" — Hindi Arth Sahit, with English Meaning")+" · The Divine Gurukul",desc:about};
}
function applyBookMeta(id){
 var b=bookByIdRoute(id);if(!b)return false;
 var title=(typeof L==="function"&&b.t)?L(b.t):((b.t&&b.t.en)||id);
 var seo=bookSeo(id,b,title),desc=seo.desc;
 if(desc.length>300)desc=desc.slice(0,297).replace(/\s+\S*$/,"")+"…";
 syncFaqLd(null);
 applyMeta("/books/"+id,seo.title,desc,"book");
 removeBookLd();
 var ld=document.createElement("script");
 ld.type="application/ld+json";ld.id="dgBookLd";
 ld.textContent=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Book","@id":SITE+"/books/"+id+"#book","name":(b.t&&b.t.en)||title,
   "alternateName":b.dev||undefined,"description":desc,
   "url":SITE+"/books/"+id,"inLanguage":["sa","hi","en"],
   "isPartOf":{"@id":SITE+"/#website"},
   "publisher":{"@id":SITE+"/#organization"}},
  {"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},
   {"@type":"ListItem","position":2,"name":"Books","item":SITE+"/books"},
   {"@type":"ListItem","position":3,"name":(b.t&&b.t.en)||title,"item":SITE+"/books/"+id}]}
 ]});
 document.head.appendChild(ld);
 return true;
}
function readerIsOpen(){
 var br=document.getElementById("bookReader");
 return !!(br&&br.classList.contains("open"));
}

function showPage(page,sectionId,smooth){
 if(!PAGES[page])page="home";
 if(window.dgRestorePage)window.dgRestorePage(page,sectionId); /* z188 parked sections wapas */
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
 curPath=page==="home"?"/":pathForSection(sectionId||PAGES[page].secs[0]);
 if(!bookRouteId&&!herbRouteId)metaForPath(curPath);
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

/* Book reader URL sync. This wrapper is innermost: chunk-11 and the
   app layer (chunk-30) wrap around it, so the clean URL is pushed
   exactly once and app back-button handling stays in chunk-30. */
function injectShareBtn(id){
 var shell=document.getElementById("bookShell");if(!shell)return;
 if(shell.querySelector(".dgShareBookBtn"))return;
 var close=shell.querySelector(".closeX");if(!close)return;
 var btn=document.createElement("button");
 btn.type="button";btn.className="dgShareBookBtn";
 btn.textContent=(typeof lang!=="undefined"&&lang==="hi")?"\u2197 \u0915\u093f\u0924\u093e\u092c \u0938\u093e\u091d\u093e \u0915\u0930\u0947\u0902":"\u2197 Share book";
 btn.setAttribute("aria-label",btn.textContent);
 btn.style.cssText="float:right;margin:2px 10px 0 0;background:transparent;color:var(--gold,#c9a227);border:1px solid var(--gold,#c9a227);border-radius:999px;padding:8px 14px;font-size:14px;cursor:pointer;max-width:60%";
 btn.addEventListener("click",function(){if(typeof shareBook==="function")shareBook(id)});
 close.parentNode.insertBefore(btn,close);
}
if(typeof openBook==="function"){
 var _openBookRoute=openBook;
 openBook=function(id,page){
  var out=_openBookRoute.apply(this,arguments);
  if(typeof curBook!=="undefined"&&curBook&&curBook.id===id){
   bookRouteId=id;
   applyBookMeta(id);
   injectShareBtn(id);
   if(!routingBook&&location.pathname!=="/books/"+id){
    try{history.pushState({dgBook:id},"","/books/"+id+location.search);bookPushed=true}catch(e){}
   }
  }
  return out;
 };
}
if(typeof closeBook==="function"){
 var _closeBookHome=closeBook;
 closeBook=function(){
  var wasBook=bookRouteId;
  _closeBookHome();
  if(curPage==="home")renderHome();
  if(!wasBook)return;
  bookRouteId=null;removeBookLd();
  if(popClosingBook){bookPushed=false;metaForPath(curPath);return}
  if(bookPushed){
   bookPushed=false;
   try{history.back();return}catch(e){}
  }
  if(location.pathname==="/books/"+wasBook){
   try{history.replaceState(null,"","/books"+location.search)}catch(e){}
   showPage("books","books",false);
  }else metaForPath(curPath);
 };
}

/* ===== Aushadhi herb URL sync (2026-12-15) =====
   Every herb monograph gets a stable shareable URL /ayurveda/<slug>
   (slug from the Sanskrit name, e.g. tulsi, vatsanabha), the same
   pattern books use at /books/<id> and herb references use for each
   monograph (Kew POWO taxon pages, DRAVYA). Opening a herb pushes
   the URL once; prev/next/related replace it so one Back always
   returns to the list; closing restores /ayurveda. Share text is
   educational-only and carries the safety line, never dosage or
   cure claims. */
function herbSlug(h){
 return String((h&&h.n)||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
}
function herbIndexBySlug(slug){
 if(typeof HERBS==="undefined")return -1;
 for(var i=0;i<HERBS.length;i++)if(herbSlug(HERBS[i])===slug)return i;
 return -1;
}
function herbReaderIsOpen(){
 var hr=document.getElementById("herbReader");
 return !!(hr&&hr.classList.contains("open"));
}
function removeHerbLd(){
 var el=document.getElementById("dgHerbLd");
 if(el)el.remove();
}
function applyHerbMeta(slug){
 var i=herbIndexBySlug(slug);if(i<0)return false;
 var h=HERBS[i],hi=(typeof lang!=="undefined"&&lang==="hi");
 var name=hi?(h.n+" · "+h.sa):(h.n+" ("+h.en+")");
 var desc=(h.u&&((hi&&h.u.hi)||h.u.en))||"";
 desc=desc+(hi?" शैक्षणिक जानकारी मात्र — चिकित्सा सलाह नहीं।":" Educational information only — not medical advice.");
 if(desc.length>300)desc=desc.slice(0,297).replace(/\s+\S*$/,"")+"…";
 syncFaqLd(null);applyMeta("/ayurveda/"+slug,(hi?name+" — औषधि पहचान":name+" — Aushadhi Pehchan")+" · "+(hi?"आयुर्वेद व औषधि":"Ayurveda & Aushadhi")+" · The Divine Gurukul",desc);
 removeHerbLd();
 var ld=document.createElement("script");
 ld.type="application/ld+json";ld.id="dgHerbLd";
 ld.textContent=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"WebPage","@id":SITE+"/ayurveda/"+slug+"#herb",
   "name":h.n+" · "+h.sa,"alternateName":[h.en,h.s],
   "description":desc,"url":SITE+"/ayurveda/"+slug,
   "inLanguage":["sa","hi","en"],"isPartOf":{"@id":SITE+"/#website"},
   "publisher":{"@id":SITE+"/#organization"}},
  {"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},
   {"@type":"ListItem","position":2,"name":"Ayurveda & Aushadhi","item":SITE+"/ayurveda"},
   {"@type":"ListItem","position":3,"name":h.n,"item":SITE+"/ayurveda/"+slug}]}
 ]});
 document.head.appendChild(ld);
 return true;
}
function shareHerb(slug,btn){
 var i=herbIndexBySlug(slug);if(i<0)return;
 var h=HERBS[i],hi=(typeof lang!=="undefined"&&lang==="hi");
 var url=SITE+"/ayurveda/"+slug;
 var safety=hi?"शैक्षणिक जानकारी मात्र — यह चिकित्सा सलाह नहीं है; उपयोग से पहले योग्य चिकित्सक से सलाह लें।"
  :"Educational information only — not medical advice; consult a qualified practitioner before use.";
 if(h.toxic)safety=(hi?"⚠ विषैला पौधा — केवल ऐतिहासिक जानकारी; घर पर प्रयोग न करें। ":"⚠ Poisonous plant — historical knowledge only; do not use at home. ")+safety;
 var text=h.n+" · "+h.sa+" ("+h.s+")\n"+((h.u&&((hi&&h.u.hi)||h.u.en))||"")
  +"\n"+safety+"\n— The Divine Gurukul · "+(hi?"आयुर्वेद व औषधि":"Ayurveda & Aushadhi")+"\n"+url;
 if(navigator.share){navigator.share({title:h.n+" · "+h.sa,text:text,url:url}).catch(function(){})}
 else if(typeof copyText==="function"){
  copyText(text,btn||(hi?"लिंक कॉपी हो गया":"Link copied"));
  if(btn){var old=btn.textContent;btn.textContent=hi?"लिंक कॉपी हो गया ✓":"Link copied ✓";
   setTimeout(function(){btn.textContent=old},1800)}
 }
}
function injectHerbShareBtn(slug){
 var sheet=document.getElementById("herbSheet");if(!sheet)return;
 if(sheet.querySelector(".dgShareHerbBtn"))return;
 var close=sheet.querySelector(".closeX");if(!close)return;
 var btn=document.createElement("button");
 btn.type="button";btn.className="dgShareHerbBtn";
 btn.textContent=(typeof lang!=="undefined"&&lang==="hi")?"↗ औषधि साझा करें":"↗ Share herb";
 btn.setAttribute("aria-label",btn.textContent);
 btn.style.cssText="float:right;margin:2px 10px 0 0;background:transparent;color:var(--gold,#c9a227);border:1px solid var(--gold,#c9a227);border-radius:999px;padding:8px 14px;font-size:14px;cursor:pointer;max-width:60%";
 btn.addEventListener("click",function(){shareHerb(slug,btn)});
 close.parentNode.insertBefore(btn,close);
}
if(typeof renderHerbDetail==="function"){
 var _renderHerbDetailRoute=renderHerbDetail;
 renderHerbDetail=function(){
  _renderHerbDetailRoute();
  if(typeof curHerb!=="undefined"&&curHerb!==null&&typeof HERBS!=="undefined"&&HERBS[curHerb])
   injectHerbShareBtn(herbSlug(HERBS[curHerb]));
 };
}
if(typeof openHerb==="function"){
 var _openHerbRoute=openHerb;
 openHerb=function(i){
  var wasOpen=herbReaderIsOpen();
  var out=_openHerbRoute.apply(this,arguments);
  if(typeof HERBS!=="undefined"&&HERBS[i]){
   var slug=herbSlug(HERBS[i]);
   herbRouteId=slug;
   applyHerbMeta(slug);
   injectHerbShareBtn(slug);
   if(!routingHerb&&location.pathname!=="/ayurveda/"+slug){
    try{
     if(wasOpen||herbPushed)history.replaceState({dgHerb:slug},"","/ayurveda/"+slug+location.search);
     else{history.pushState({dgHerb:slug},"","/ayurveda/"+slug+location.search);herbPushed=true}
    }catch(e){}
   }
  }
  return out;
 };
}
if(typeof closeHerb==="function"){
 var _closeHerbRoute=closeHerb;
 closeHerb=function(){
  var wasHerb=herbRouteId;
  _closeHerbRoute();
  if(!wasHerb)return;
  herbRouteId=null;removeHerbLd();herbPushed=false;
  if(popClosingHerb){metaForPath(curPath);return}
  if(location.pathname==="/ayurveda/"+wasHerb){
   /* replaceState, not history.back(): closeHerbIfOpen() is followed
      synchronously by openBook() for the Brihat Trayi links, and a
      queued back() would pop the book URL it just pushed. */
   try{history.replaceState(null,"","/ayurveda"+location.search)}catch(e){}
   curPath="/ayurveda";metaForPath("/ayurveda");
  }else metaForPath(curPath);
 };
}
function openHerbRoute(slug){
 /* Direct deep link, same approach as books: HERBS is defined by a
    sync chunk before this router, but poll briefly anyway and only
    judge a slug unknown once the document has finished loading. */
 pendingHerb=slug;
 var tries=0;
 var go=function(){
  if(pendingHerb!==slug)return;
  var i=herbIndexBySlug(slug);
  if(i>=0&&typeof openHerb==="function"){
   pendingHerb=null;
   herbRouteId=slug;applyHerbMeta(slug);
   routingHerb=true;
   try{openHerb(i)}finally{routingHerb=false}
   return;
  }
  if(document.readyState!=="loading"||++tries>600){
   pendingHerb=null;
   herbRouteId=null;removeHerbLd();
   try{history.replaceState(null,"","/ayurveda"+location.search)}catch(e){}
   showPage("ayurveda","ayurveda",false);
   return;
  }
  setTimeout(go,100);
 };
 go();
}
function openBookRoute(id){
 /* Direct deep link: open as soon as this book is in the catalogue.
    Waiting for DOMContentLoaded meant waiting for every deferred
    script (10-20s on a slow phone), so the reader appeared broken
    and visitors/Google saw only the Books list. BOOKS grows as
    later chunks push into it, so poll briefly; an id is only
    judged unknown once the document has finished loading (all
    chunks in) — then fall back to /books. Mahabharata additionally
    waits for its special reader (chunk-11, dgMb) so it does not
    open in the generic reader. */
 pendingBook=id;
 var tries=0;
 var go=function(){
  if(pendingBook!==id)return;
  var ready=!!bookByIdRoute(id)&&(id!=="mahabharata"||typeof dgMb!=="undefined");
  if(ready){
   pendingBook=null;
   bookRouteId=id;applyBookMeta(id);
   routingBook=true;
   try{openBook(id)}finally{routingBook=false}
   return;
  }
  if(document.readyState!=="loading"||++tries>600){
   pendingBook=null;
   if(bookByIdRoute(id)){go2()}else{
    bookRouteId=null;removeBookLd();
    try{history.replaceState(null,"","/books"+location.search)}catch(e){}
    showPage("books","books",false);
   }
   return;
  }
  setTimeout(go,100);
 };
 var go2=function(){ /* catalogue has it but special reader never came */
  bookRouteId=id;applyBookMeta(id);
  routingBook=true;
  try{openBook(id)}finally{routingBook=false}
 };
 go();
}
var autoLoaded=false,autoLoading=false;
function loadAuto(id){
 if(autoLoaded){if(window.dgAutoRoute)window.dgAutoRoute(id);return}
 if(autoLoading)return;autoLoading=true;
 var s=document.createElement("script");
 s.src="/assets/autobiographies.js?v=20261219z130";s.defer=true;
 s.onload=function(){autoLoaded=true;autoLoading=false;
  var m=(location.pathname||"").match(/^\/autobiographies\/([a-z0-9-]+)$/);
  if(window.dgAutoRoute)window.dgAutoRoute(m?m[1]:null);};
 s.onerror=function(){autoLoading=false};
 document.body.appendChild(s);
}
function route(smooth){
 var path=(location.pathname||"/").replace(/\/+$/,"")||"/";
 if(path==="/index.html")path="/";
 var bookMatch=path.match(/^\/books\/([a-z0-9-]+)$/);
 if(bookMatch){
  var id=bookMatch[1];
  if(bookRouteId===id&&readerIsOpen())return;
  if(herbReaderIsOpen()&&typeof closeHerb==="function"){
   popClosingHerb=true;try{closeHerb()}finally{popClosingHerb=false}
  }
  herbRouteId=null;removeHerbLd();herbPushed=false;
  showPage("books","books",false);
  bookRouteId=id;applyBookMeta(id);
  openBookRoute(id);
  return;
 }
 var autoMatch=path.match(/^\/autobiographies\/([a-z0-9-]+)$/);
 if(autoMatch){
  if(readerIsOpen()&&typeof closeBook==="function"){
   popClosingBook=true;try{closeBook()}finally{popClosingBook=false}
  }
  showPage("autobiographies","autobiographies",false);
  loadAuto(autoMatch[1]);
  return;
 }
 if(path==="/autobiographies"){showPage("autobiographies","autobiographies",smooth);loadAuto(null);return}
 var herbMatch=path.match(/^\/ayurveda\/([a-z0-9-]+)$/);
 if(herbMatch){
  var hslug=herbMatch[1];
  if(herbRouteId===hslug&&herbReaderIsOpen())return;
  if(readerIsOpen()&&typeof closeBook==="function"){
   popClosingBook=true;try{closeBook()}finally{popClosingBook=false}
  }
  bookRouteId=null;removeBookLd();
  showPage("ayurveda","ayurveda",false);
  herbRouteId=hslug;applyHerbMeta(hslug);
  openHerbRoute(hslug);
  return;
 }
 var h=(location.hash||"").replace(/^#/,"");
 var hashHerb=h.match(/^(?:herb|ayurveda)\/([a-z0-9-]+)$/);
 if(hashHerb){
  /* #herb/<slug> share form: normalise to /ayurveda/<slug>
     (invalid slugs fall back to /ayurveda in openHerbRoute). */
  try{history.replaceState(null,"","/ayurveda/"+hashHerb[1]+location.search)}catch(e){}
  route(smooth);return;
 }
 var hashBook=h.match(/^book\/([a-z0-9-]+)$/);
 if(hashBook){
  /* #book/<id> share form: normalise to the clean /books/<id> URL
     (invalid ids fall back to /books inside openBookRoute). */
  try{history.replaceState(null,"","/books/"+hashBook[1]+location.search)}catch(e){}
  route(smooth);return;
 }
 var hashPath=(h&&SEC2PATH[h])||null;
 if(hashPath){
  /* Legacy hash link: show its section, normalise URL to clean. */
  if(hashPath==="/photo-credits"){
   var pc=document.getElementById("photoCredits");if(pc)pc.hidden=false;
  }
  var hr=ROUTES[hashPath];
  try{history.replaceState(null,"",hashPath+location.search)}catch(e){}
  if(readerIsOpen()&&typeof closeBook==="function"){
   popClosingBook=true;try{closeBook()}finally{popClosingBook=false}
  }
  if(herbReaderIsOpen()&&typeof closeHerb==="function"){
   popClosingHerb=true;try{closeHerb()}finally{popClosingHerb=false}
  }
  herbRouteId=null;removeHerbLd();herbPushed=false;
  showPage(hr[0],hr[1],smooth);
  if(hashPath==="/autobiographies")loadAuto(null);
  return;
 }
 var r=ROUTES[path];
 if(readerIsOpen()&&typeof closeBook==="function"){
  popClosingBook=true;try{closeBook()}finally{popClosingBook=false}
 }
 if(herbReaderIsOpen()&&typeof closeHerb==="function"){
  popClosingHerb=true;try{closeHerb()}finally{popClosingHerb=false}
 }
 bookRouteId=null;removeBookLd();
 herbRouteId=null;removeHerbLd();herbPushed=false;
 if(path==="/photo-credits"){
  var pc2=document.getElementById("photoCredits");if(pc2)pc2.hidden=false;
 }
 if(r)showPage(r[0],r[1],smooth);
 else showPage("home",null,smooth);
}
function routeFromHash(smooth){route(smooth)}
document.addEventListener("click",function(ev){
 if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
 var a=ev.target.closest?ev.target.closest("a[href]"):null;
 if(!a||a.target==="_blank"||a.hasAttribute("download"))return;
 var href=a.getAttribute("href")||"";
 var path=null;
 if(href.charAt(0)==="#"){
  if(href.length<2)return;
  path=SEC2PATH[href.slice(1)];
  if(!path){
   /* In-page anchor (skip link): <base> would otherwise turn it
      into a navigation to /#id from a clean route. */
   var el=document.getElementById(href.slice(1));
   if(el){ev.preventDefault();el.scrollIntoView()}
   return;
  }
 }else if(href.charAt(0)==="/"&&href.charAt(1)!=="/"){
  path=href.split(/[?#]/)[0].replace(/\/+$/,"")||"/";
  if(STATIC_POLICY[path])return; /* static policy file: real load */
  if(!ROUTES[path]&&!/^\/books\/[a-z0-9-]+$/.test(path)&&!/^\/ayurveda\/[a-z0-9-]+$/.test(path)&&!/^\/autobiographies\/[a-z0-9-]+$/.test(path))return;
 }else return;
 ev.preventDefault();closeMenu();
 var samePage=false;
 var r=ROUTES[path];
 if(r)samePage=curPage===r[0]&&!bookRouteId&&!herbRouteId;
 var url=path+location.search;
 if(location.pathname+location.search!==url){
  try{history.pushState(null,"",url)}catch(e){}
 }
 route(samePage);
});
window.addEventListener("hashchange",function(){route(false)});
window.addEventListener("popstate",function(){route(false)});

var nativeScroll=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(opts){
 var sec=this.closest?this.closest("section[id]"):null;
 if(sec&&SEC2PAGE[sec.id]&&SEC2PAGE[sec.id]!==curPage){
  showPage(SEC2PAGE[sec.id],sec.id,false);
 }
 return nativeScroll.call(this,opts);
};

var skip=document.querySelector(".skipLink");if(skip)skip.setAttribute("href","#homeLayer");

function renderAll(){renderHome();renderCrumbs();renderTopNav();renderMenu();renderBottomNav();markActive();renderFaq()}
renderAll();
/* ?lang=hi|en (hreflang target) and ?q= (SearchAction target) */
try{
 var _qp=new URLSearchParams(location.search),_ql=_qp.get("lang");
 if((_ql==="hi"||_ql==="en")&&typeof lang!=="undefined"&&lang!==_ql&&typeof applyLang==="function")applyLang(_ql);
 var _qq=_qp.get("q");
 if(_qq){var _bs=document.getElementById("bookSearch");if(_bs){_bs.value=_qq;_bs.dispatchEvent(new Event("input",{bubbles:true}))}}
}catch(e){}
route(false);


var _applyLang2=applyLang;
applyLang=function(code){if(window.dgRestoreAll)window.dgRestoreAll();_applyLang2(code);renderAll();if(window.dgSchedulePark)window.dgSchedulePark(4000);if(window.dgAutoRerender&&(location.pathname||"").indexOf("/autobiographies")===0)window.dgAutoRerender();if(bookRouteId)applyBookMeta(bookRouteId);else if(herbRouteId)applyHerbMeta(herbRouteId);else metaForPath(curPath)};
})();
