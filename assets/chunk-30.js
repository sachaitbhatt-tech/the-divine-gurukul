
(function(){
  "use strict";
  if(!window.dgAppMode){
    var sp=document.getElementById("dgSplash");
    if(sp)sp.remove();
    return;
  }

  /* ---------- on-device app state (this device only) ---------- */
  var KEY="dgAppStateV1";
  var state={book:null,books:{},lecture:null,favs:{},downloads:{},scroll:{}};
  try{
    var saved=JSON.parse(localStorage.getItem(KEY)||"null");
    if(saved&&typeof saved==="object"){
      state.book=saved.book||null;
      state.books=(saved.books&&typeof saved.books==='object')?saved.books:{};
      state.lecture=saved.lecture||null;
      state.favs=saved.favs||{};
      state.downloads=saved.downloads||{};
      state.scroll=saved.scroll||{};
    }
  }catch(e){}
  function save(){
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
  }

  /* ---------- small helpers ---------- */
  function escA(s){
    return (typeof esc==="function")?esc(s):String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  }
  function curLang(){return (typeof lang!=="undefined"&&lang)||"en"}
  function A(en,hi){
    var l=curLang();
    if(l==="hi"&&hi)return hi;
    if(l!=="en"&&typeof dgUIT==="function"){var u=dgUIT(en);if(u)return u}
    return en;
  }
  function T(key,en,hi){
    var l=curLang();
    if(l==="hi"&&hi)return hi;
    if(typeof t==="function"){var v=t(key);if(v&&v!==key)return v}
    return A(en,hi);
  }
  function bookById(id){
    if(typeof BOOKS==="undefined")return null;
    return BOOKS.filter(function(b){return b.id===id})[0]||null;
  }
  function lectureById(id){
    if(typeof LECTURES==="undefined")return null;
    return LECTURES.filter(function(l){return l.id===id})[0]||null;
  }
  function titleOf(obj){
    if(!obj)return "";
    var tt=obj.t||obj.title;
    if(typeof L==="function"&&tt)return L(tt);
    return (tt&&(tt.en||tt.hi))||"";
  }

  /* ---------- offline: ask the service worker to keep a book ---------- */
  function bookFiles(id){
    var files=[];
    if(typeof LAZY_BOOK_FILES!=="undefined"&&LAZY_BOOK_FILES[id]){
      var f=LAZY_BOOK_FILES[id];
      files=Array.isArray(f)?f.slice():[f];
    }
    if(id==="mahabharata")files.push("/assets/books/71d669e00e47f7c4e1a3.json");
    return files;
  }
  function swRegistration(){
    /* serviceWorker.ready only resolves when a worker's scope covers
       this page; on hosts where the worker lives under assets/pwa/ it
       would wait forever, so look the registration up directly too. */
    var byList=navigator.serviceWorker.getRegistrations
      ?navigator.serviceWorker.getRegistrations().then(function(regs){
          return regs.filter(function(r){return r.active})[0]||regs[0]||null;
        }).catch(function(){return null})
      :Promise.resolve(null);
    var byReady=Promise.race([
      navigator.serviceWorker.ready.catch(function(){return null}),
      new Promise(function(r){setTimeout(function(){r(null)},4000)})
    ]);
    return Promise.all([byList,byReady]).then(function(pair){
      return pair[0]||pair[1]||null;
    });
  }
  function cacheBookOffline(id){
    var files=bookFiles(id);
    if(!files.length)return Promise.resolve(true); /* text already in the app shell */
    if(!("serviceWorker" in navigator))return Promise.resolve(false);
    return swRegistration().then(function(reg){
      var worker=(reg&&reg.active)||navigator.serviceWorker.controller;
      if(!worker)return false;
      return new Promise(function(resolve){
        var done=false;
        var finish=function(ok){if(!done){done=true;resolve(!!ok)}};
        try{
          var channel=new MessageChannel();
          channel.port1.onmessage=function(ev){finish(ev.data&&ev.data.ok)};
          worker.postMessage({type:"dg-cache-urls",urls:files},[channel.port2]);
        }catch(e){finish(false)}
        setTimeout(function(){finish(false)},20000);
      });
    }).catch(function(){return false});
  }
  function markBookOffline(id){
    cacheBookOffline(id).then(function(ok){
      if(!ok)return;
      if(state.book&&state.book.id===id&&!state.book.offline){
        state.book.offline=true;save();renderAppHome();
      }
    });
  }

  /* ---------- app home ---------- */
  var appHome=document.getElementById("dgAppHome");
  var homeLayer=document.getElementById("homeLayer");
  if(appHome&&homeLayer&&homeLayer.parentNode){
    homeLayer.parentNode.insertBefore(appHome,homeLayer);
  }
  var ICONS={
    sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>',
    scroll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h11a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H7"/><path d="M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2"/><path d="M10 9h6M10 13h6"/></svg>',
    leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19C5 11 11 5 20 4c-.6 9.5-6 15-13.5 15"/><path d="M5 19c2.5-5.5 6-9.5 10.5-12"/></svg>',
    lotus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5c1.8 2.2 2.7 4.4 2.7 6.6 0 2.8-1.2 4.9-2.7 6.4-1.5-1.5-2.7-3.6-2.7-6.4C9.3 9.4 10.2 7.2 12 5Z"/><path d="M4 10.5c2.8.2 5 1.1 6.7 2.7M20 10.5c-2.8.2-5 1.1-6.7 2.7"/><path d="M3.5 16.5c2.4 2 5.3 3 8.5 3s6.1-1 8.5-3"/></svg>',
    bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8h13l-1.1 12.5H6.6Z"/><path d="M9 10.5V6.8a3 3 0 0 1 6 0v3.7"/></svg>',
    info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.15" fill="currentColor" stroke="none"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.5 8 6 8-6"/></svg>',
    cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 2.8 8.6 12 13.2l9.2-4.6Z"/><path d="M6.5 10.8V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.2"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M10.5 9.3v5.4l4.8-2.7Z" fill="currentColor" stroke="none"/></svg>',
    book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-1.8-1.6-4.2-2.3-7-2.3v14c2.8 0 5.2.7 7 2.3 1.8-1.6 4.2-2.3 7-2.3v-14c-2.8 0-5.2.7-7 2.3Z"/><path d="M12 6v14"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
    live:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></svg>',
    test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h9L19 7v13.5H6Z"/><path d="m9.5 14.5 2 2 3.5-4"/></svg>',
    kala:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>'
  };

  function greeting(){
    var h=new Date().getHours();
    if(h<5)return A("Shubh Ratri","शुभ रात्रि");
    if(h<12)return A("Suprabhat","सुप्रभात");
    if(h<17)return A("Namaste","नमस्ते");
    if(h<21)return A("Shubh Sandhya","शुभ संध्या");
    return A("Shubh Ratri","शुभ रात्रि");
  }
  function dateLine(){
    var bcp=(window.dgMeta&&window.dgMeta[curLang()]&&window.dgMeta[curLang()].bcp)
      ||(curLang()==="hi"?"hi-IN":"en-IN");
    try{
      return new Date().toLocaleDateString(bcp,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    }catch(e){return ""}
  }
  function wisdomCard(){
    if(typeof WISDOM==="undefined"||!WISDOM.length)return "";
    var now=new Date();
    var day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
    var w=WISDOM[day%WISDOM.length];
    var lesson=(typeof L==="function"&&w.lesson)?L(w.lesson):((w.lesson&&w.lesson.en)||"");
    return '<article class="dgWisdomCard">'
      +'<div class="dgWisTop"><span>'+escA(T("navWisdom","Daily Wisdom","दैनिक ज्ञान"))+'</span>'
      +'<span>'+escA(A("Shloka of the day","आज का श्लोक"))+'</span></div>'
      +'<p class="dgShloka" data-no-translate>'+escA(w.shloka)+'</p>'
      +'<p class="dgMeaning">'+escA(curLang()==="hi"?w.hi:w.en)+'</p>'
      +(lesson?'<p class="dgLesson"><b>'+escA(A("Today’s practice","आज का अभ्यास"))+':</b> '+escA(lesson)+'</p>':"")
      +'<a href="/daily-wisdom">'+escA(A("Open Daily Wisdom","दैनिक ज्ञान खोलें"))+' →</a></article>';
  }
  function continueBookCard(){
    var rec=state.book;
    var b=rec&&bookById(rec.id);
    if(!b){
      var gita=bookById("gita");
      if(!gita)return "";
      return '<article class="dgContinue"><div class="dgContTop">'+ICONS.book
        +'<span>'+escA(A("Begin reading","पढ़ना शुरू करें"))+'</span></div>'
        +'<h3>'+escA(titleOf(gita))+'</h3>'
        +'<p class="dgContMeta">'+escA(A("Start with the Gita — your place is saved on this device as you read.",
          "गीता से आरंभ करें — पढ़ते समय आपका स्थान इस डिवाइस पर सहेजा जाएगा।"))+'</p>'
        +'<button type="button" class="cta" data-app-open-book="gita">'
        +escA(A("Begin reading","पढ़ना शुरू करें"))+' →</button></article>';
    }
    var page=(typeof rec.page==="number")?rec.page:-1;
    var total=0;
    try{if(typeof bookChapters==="function")total=bookChapters(b).length}catch(e){}
    var pct=(total>0&&page>=0)?Math.min(100,Math.round(((page+1)/total)*100)):0;
    var meta=page>=0
      ?(A("Chapter","अध्याय")+" "+(page+1)+(total?" / "+total:""))
      :A("Cover","आवरण");
    var offline=rec.offline||state.downloads[rec.id];
    return '<article class="dgContinue"><div class="dgContTop">'+ICONS.book
      +'<span>'+escA(T("continueReading","Continue Reading","पढ़ना जारी रखें"))+'</span>'
      +(offline?'<span class="dgOfflineBadge">'+escA(A("Available offline","ऑफ़लाइन उपलब्ध"))+'</span>':"")
      +'</div><h3>'+escA(titleOf(b))+'</h3>'
      +'<p class="dgContMeta">'+escA(meta)+'</p>'
      +(pct?'<div class="dgContBar" aria-hidden="true"><i style="width:'+pct+'%"></i></div>':"")
      +'<button type="button" class="cta" data-app-open-book="'+escA(rec.id)+'" data-app-open-page="'+page+'">'
      +escA(A("Continue","जारी रखें"))+' →</button></article>';
  }
  function continueLectureCard(){
    var rec=state.lecture;
    var l=rec&&lectureById(rec.id);
    if(!l||!(rec.pos>5)){
      if(typeof LECTURES==="undefined"||!LECTURES.length)return "";
      var now=new Date();
      var day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
      var today=LECTURES[day%LECTURES.length];
      return '<article class="dgContinue"><div class="dgContTop">'+ICONS.play
        +'<span>'+escA(A("Today’s lecture","आज का व्याख्यान"))+'</span></div>'
        +'<h3>'+escA(titleOf(today))+'</h3>'
        +'<p class="dgContMeta">'+escA(today.mins+" "+A("min","मिनट"))+'</p>'
        +'<button type="button" class="cta" data-app-open-lecture="'+today.id+'">▶ '
        +escA(A("Watch today’s lecture","आज का व्याख्यान देखें"))+'</button></article>';
    }
    var pct=(rec.total>0)?Math.min(100,Math.round((rec.pos/rec.total)*100)):0;
    var left=Math.max(0,Math.round(((rec.total||0)-rec.pos)/60));
    return '<article class="dgContinue"><div class="dgContTop">'+ICONS.play
      +'<span>'+escA(A("Continue Listening","सुनना जारी रखें"))+'</span></div>'
      +'<h3>'+escA(titleOf(l))+'</h3>'
      +'<p class="dgContMeta">'+escA(left
        ?(left+" "+A("min left","मिनट शेष"))
        :A("Almost finished","लगभग पूर्ण"))+'</p>'
      +(pct?'<div class="dgContBar" aria-hidden="true"><i style="width:'+pct+'%"></i></div>':"")
      +'<button type="button" class="cta" data-app-open-lecture="'+rec.id+'">▶ '
      +escA(A("Continue","जारी रखें"))+'</button></article>';
  }
  function bookmarksRow(){
    var ids=Object.keys(state.favs).filter(function(id){return state.favs[id]&&bookById(id)});
    if(!ids.length)return "";
    return '<div class="dgExplore"><h2>'+escA(A("Your bookmarks","आपके बुकमार्क"))+'</h2>'
      +'<div class="dgBookmarks">'
      +ids.map(function(id){
          return '<button type="button" data-app-open-book="'+escA(id)+'">'
            +escA(titleOf(bookById(id)))+'</button>';
        }).join("")
      +'</div></div>';
  }
  function renderAppHome(){
    if(!appHome)return;
    appHome.innerHTML='<div class="dgAppHomeIn">'
      +'<h1 class="dgGreet">'+escA(greeting())+'</h1>'
      +'<p class="dgGreetDate">'+escA(dateLine())+'</p>'
      +'<button type="button" class="dgAppSearch" id="dgAppSearchBtn" aria-haspopup="dialog">'
      +ICONS.search+'<span>'+escA(A("Search granth, lecture, aushadhi…","ग्रन्थ, व्याख्यान, औषधि खोजें…"))+'</span></button>'
      +wisdomCard()
      +continueBookCard()
      +continueLectureCard()
      +bookmarksRow()
      +'<div class="dgBigCards">'
      +'<a class="dgBigCard" href="/books"><img loading="lazy" decoding="async" src="/assets/img/8989e2dbda4e7c264e77.webp" alt="Ancient Sanskrit inscription carved in stone">'
      +'<span class="dgBigIn"><h3>'+escA(T("navBooks","Books","किताबें"))+'</h3>'
      +'<p>'+escA(A("Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.",
        "गीता, वेद, रामायण, महाभारत, पुराण और अधिक, पढ़ने के लिए खुले।"))+'</p></span></a>'
      +'<a class="dgBigCard" href="/lectures"><img loading="lazy" decoding="async" src="/assets/img/670f4ee734048e50f0e8.webp" alt="A great banyan tree at dawn">'
      +'<span class="dgBigIn"><h3>'+escA(T("navLectures","Lectures","व्याख्यान"))+'</h3>'
      +'<p>'+escA(A("Guided lectures — watch as video or read, episode by episode.",
        "निर्देशित व्याख्यान — वीडियो देखें या पढ़ें, एक-एक एपिसोड।"))+'</p></span></a>'
      +'</div>'
      +'<div class="dgExplore"><h2>'+escA(A("Explore the Gurukul","गुरुकुल देखें"))+'</h2>'
      +'<a href="/pathshala">'+ICONS.cap+'<span>'+escA(A("Pathshala","पाठशाला"))+'</span><span class="dgChev">›</span></a>'
      +'<a href="/daily-wisdom">'+ICONS.sun+'<span>'+escA(T("navWisdom","Daily Wisdom","दैनिक ज्ञान"))+'</span><span class="dgChev">›</span></a>'
      +'<a href="/ayurveda">'+ICONS.leaf+'<span>'+escA(T("navAyurveda","Ayurveda & Aushadhi","आयुर्वेद व औषधि"))+'</span><span class="dgChev">›</span></a>'
      +'<a href="/yoga">'+ICONS.lotus+'<span>'+escA(T("navYoga","Yoga & Daily Life","योग व दैनिक जीवन"))+'</span><span class="dgChev">›</span></a>'
      +'<a href="/store">'+ICONS.bag+'<span>'+escA(T("navStore","Store","स्टोर"))+'</span><span class="dgChev">›</span></a>'
      +'</div></div>';
    var sb=document.getElementById("dgAppSearchBtn");
    if(sb)sb.addEventListener("click",function(){
      var b=document.getElementById("globalSearchBtn");
      if(b)b.click();
    });
    appHome.querySelectorAll("[data-app-open-book]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var page=parseInt(btn.getAttribute("data-app-open-page")||"-1",10);
        if(typeof openBook==="function")openBook(btn.getAttribute("data-app-open-book"),page);
      });
    });
    appHome.querySelectorAll("[data-app-open-lecture]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var id=parseInt(btn.getAttribute("data-app-open-lecture"),10);
        if(state.lecture&&state.lecture.id===id&&typeof lecPos!=="undefined"){
          lecPos[id]=state.lecture.pos||0;
        }
        if(typeof openLectureVideo==="function")openLectureVideo(id);
      });
    });
  }

  /* ---------- tab bar + More sheet ---------- */
  var MORE_LINKS=[
    ["/daily-wisdom","sun",function(){return T("navWisdom","Daily Wisdom","दैनिक ज्ञान")}],
    ["/scriptures","scroll",function(){return T("navScriptures","Scriptures","शास्त्र")}],
    ["/library","book",function(){return T("navLibrary","Library","पुस्तकालय")}],
    ["/autobiographies","book",function(){return A("Autobiographies","आत्मकथाएँ")}],
    ["/ayurveda","leaf",function(){return T("navAyurveda","Ayurveda","आयुर्वेद")}],
    ["/yoga","lotus",function(){return T("navYoga","Yoga","योग")}],
    ["/kalas","kala",function(){return A("64 Kalas","64 कलाएँ")}],
    ["/courses","cap",function(){return T("navCourses","Courses","कोर्स")}],
    ["/pathshala/guru-gyaan","cap",function(){return T("navBatches","Batches","बैच")}],
    ["/pathshala/live","live",function(){return T("navLive","Live Classes","लाइव कक्षाएँ")}],
    ["/pathshala/material","scroll",function(){return T("navMaterial","Study Material","अध्ययन सामग्री")}],
    ["/pathshala/tests","test",function(){return T("navTests","Tests","परीक्षाएँ")}],
    ["/store","bag",function(){return T("navStore","Store","स्टोर")}],
    ["/about","info",function(){return T("navAbout","About","परिचय")}],
    ["/contact","mail",function(){return A("Contact Us","संपर्क करें")}]
  ];
  function renderLabels(){
    var labels={
      home:A("Home","मुख्य"),
      books:T("navBooks","Books","किताबें"),
      lectures:T("navLectures","Lectures","व्याख्यान"),
      pathshala:A("Pathshala","पाठशाला"),
      more:A("More","और"),
      moreTitle:A("Everything at the Gurukul","गुरुकुल में सब कुछ")
    };
    document.querySelectorAll("[data-app-label]").forEach(function(el){
      var k=el.getAttribute("data-app-label");
      if(labels[k])el.textContent=labels[k];
    });
    var grid=document.getElementById("dgMoreGrid");
    if(grid){
      grid.innerHTML=MORE_LINKS.map(function(x){
        return '<a href="'+x[0]+'">'+ICONS[x[1]]+'<span>'+escA(x[2]())+'</span></a>';
      }).join("");
      grid.querySelectorAll("a").forEach(function(a){
        a.addEventListener("click",function(){closeMore(false)});
      });
    }
  }
  var TAB_FOR_HASH={
    "":"home","top":"home","homeLayer":"home",
    "books":"books","scriptures":"books","library":"books",
    "lectures":"lectures",
    "adhyayan":"pathshala","guru-gyaan":"pathshala","courses":"pathshala",
    "live":"pathshala","material":"pathshala","tests":"pathshala","paths":"pathshala"
  };
  var TAB_FOR_PATH={
    "/":"home","/books":"books","/scriptures":"books","/library":"books","/autobiographies":"books",
    "/lectures":"lectures","/pathshala":"pathshala","/courses":"pathshala",
    "/paths":"pathshala"
  };
  function currentTab(){
    var path=(location.pathname||"/").replace(/\/+$/,"")||"/";
    if(path.indexOf("/books/")===0||path.indexOf("/autobiographies")===0)return "books";
    if(path.indexOf("/pathshala")===0)return "pathshala";
    if(TAB_FOR_PATH[path])return TAB_FOR_PATH[path];
    var h=(location.hash||"").replace(/^#/,"");
    return TAB_FOR_HASH[h]||"more";
  }
  function routeKey(){
    return (location.pathname||"/")+(location.hash||"");
  }
  function markTabs(){
    var tab=currentTab();
    document.querySelectorAll("#dgTabBar [data-tab]").forEach(function(el){
      var on=el.getAttribute("data-tab")===tab;
      el.classList.toggle("active",on);
      if(on)el.setAttribute("aria-current","page");
      else el.removeAttribute("aria-current");
    });
  }

  var sheet=document.getElementById("dgMoreSheet");
  var moreBtn=document.getElementById("dgMoreBtn");
  var sheetPushed=false;
  function openMore(){
    if(!sheet||sheet.classList.contains("open"))return;
    sheet.classList.add("open");
    if(moreBtn)moreBtn.setAttribute("aria-expanded","true");
    try{history.pushState({dgAppSheet:1},"");sheetPushed=true}catch(e){}
  }
  function closeMore(fromPop){
    if(!sheet||!sheet.classList.contains("open"))return;
    sheet.classList.remove("open");
    if(moreBtn)moreBtn.setAttribute("aria-expanded","false");
    if(sheetPushed&&!fromPop){
      sheetPushed=false;
      try{history.back()}catch(e){}
    }else{
      sheetPushed=false;
    }
    markTabs();
  }
  if(moreBtn)moreBtn.addEventListener("click",openMore);
  if(sheet)sheet.addEventListener("click",function(ev){
    if(ev.target===sheet)closeMore(false);
  });
  document.addEventListener("keydown",function(ev){
    if(ev.key==="Escape")closeMore(false);
  });

  /* ---------- scroll position remembered per page ---------- */
  var scrollTimer=null;
  function readerOpen(){
    var br=document.getElementById("bookReader");
    var rd=document.getElementById("reader");
    return !!((br&&br.classList.contains("open"))||(rd&&rd.classList.contains("open")));
  }
  window.addEventListener("scroll",function(){
    if(readerOpen())return;
    if(scrollTimer)return;
    scrollTimer=setTimeout(function(){
      scrollTimer=null;
      var h=routeKey();
      state.scroll[h]=Math.round(window.scrollY||0);
      var keys=Object.keys(state.scroll);
      if(keys.length>24)delete state.scroll[keys[0]];
      save();
    },180);
  },{passive:true});
  function restoreScroll(){
    var h=routeKey();
    var y=state.scroll[h];
    if(typeof y!=="number"||y<=0)return;
    [60,180,420].forEach(function(ms){
      setTimeout(function(){
        if(!readerOpen())window.scrollTo({top:y,behavior:"auto"});
      },ms);
    });
  }
  /* Tab taps: same tab goes to top (app convention); another tab
     returns to where you left that page. */
  document.querySelectorAll("#dgTabBar a[data-tab]").forEach(function(a){
    a.addEventListener("click",function(){
      var href=a.getAttribute("href");
      if((location.pathname||"/")===href||(location.hash||"#top")===href){
        setTimeout(function(){window.scrollTo({top:0,behavior:"smooth"})},30);
      }else{
        setTimeout(function(){markTabs();restoreScroll()},40);
      }
    });
  });

  /* ---------- back behaviour: sheet and readers close first ---------- */
  var readerPushed=null;   /* "book" | "lecture" | null */
  var popClosing=false;
  window.addEventListener("popstate",function(){
    if(sheet&&sheet.classList.contains("open")){
      closeMore(true);
      restoreScroll();
      return;
    }
    var br=document.getElementById("bookReader");
    var rd=document.getElementById("reader");
    popClosing=true;
    if(br&&br.classList.contains("open")&&typeof closeBook==="function")closeBook();
    else if(rd&&rd.classList.contains("open")&&typeof closeReader==="function")closeReader();
    popClosing=false;
    readerPushed=null;
    markTabs();
    restoreScroll();
  });
  window.addEventListener("hashchange",function(){markTabs()});
  document.addEventListener("click",function(ev){
    if(ev.target.closest&&ev.target.closest("a[href]"))setTimeout(markTabs,30);
  });

  /* ---------- progress hooks (wrap, never replace behaviour) ---------- */
  function recordBook(id){
    var b=bookById(id);
    if(!b)return;
    var page=-1;
    if(typeof curBook!=="undefined"&&curBook&&curBook.id===id&&typeof curPage==="number"&&curPage>=0){
      if(typeof UP_DATA!=="undefined"&&UP_DATA[id]&&typeof upSec==="number")page=upSec;
      else if(id==="gita"&&typeof gitaCh==="number")page=gitaCh;
      else if(id==="yoga-sutras"&&typeof yogaPada==="number")page=yogaPada;
      else if(id==="hatha-pradipika"&&typeof hathaUp==="number")page=hathaUp;
      else if(id==="brahma-sutras"&&typeof brahmaPada==="number")page=brahmaPada;
      else if(id==="ashtadhyayi"&&typeof ashtaPada==="number")page=ashtaPada;
      else if(typeof curPage==="number")page=curPage;
    }
    if(page<0&&typeof bookLastPage!=="undefined"&&typeof bookLastPage[id]==="number")page=bookLastPage[id];
    if(page>=0&&typeof bookLastPage!=="undefined")bookLastPage[id]=page;
    var wasOffline=!!(state.book&&state.book.id===id&&state.book.offline);
    state.book={id:id,title:titleOf(b),page:page,ts:Date.now(),offline:wasOffline};
    state.books[id]={page:page,ts:Date.now()};
    if(typeof dgSaveReading==="function")dgSaveReading();
    save();
    markBookOffline(id);
  }
  if(typeof openBook==="function"){
    var _openBook=openBook;
    window.openBook=function(id,page){
      var out=_openBook.apply(this,arguments);
      recordBook(id);
      if(!readerPushed&&location.pathname!=="/books/"+id){
        try{history.pushState({dgAppReader:"book"},"");readerPushed="book"}catch(e){}
      }
      return out;
    };
  }
  if(typeof closeBook==="function"){
    var _closeBook=closeBook;
    window.closeBook=function(){
      var id=(typeof curBook!=="undefined"&&curBook&&curBook.id)||null;
      var out=_closeBook.apply(this,arguments);
      if(id)recordBook(id);
      renderAppHome();
      if(readerPushed==="book"&&!popClosing){
        readerPushed=null;
        try{history.back()}catch(e){}
      }else if(popClosing){
        readerPushed=null;
      }
      return out;
    };
  }
  if(typeof goPage==="function"){
    var _goPage=goPage;
    window.goPage=function(n){
      var out=_goPage.apply(this,arguments);
      if(typeof curBook!=="undefined"&&curBook)recordBook(curBook.id);
      return out;
    };
  }
  function recordLecture(id){
    var l=lectureById(id);
    if(!l)return;
    var pos=0,total=0;
    if(typeof lecVid!=="undefined"&&lecVid.id===id){pos=lecVid.t||0;total=lecVid.total||0}
    if(!pos&&typeof lecPos!=="undefined"&&lecPos[id])pos=lecPos[id];
    if(state.lecture&&state.lecture.id===id&&!pos)pos=state.lecture.pos||0;
    if(state.lecture&&state.lecture.id===id&&!total)total=state.lecture.total||0;
    state.lecture={id:id,title:titleOf(l),pos:pos,total:total,ts:Date.now()};
    save();
  }
  if(typeof openLecture==="function"){
    var _openLecture=openLecture;
    window.openLecture=function(id,keep,mode){
      if(state.lecture&&state.lecture.id===id&&typeof lecPos!=="undefined"&&!lecPos[id]){
        lecPos[id]=state.lecture.pos||0;
      }
      var out=_openLecture.apply(this,arguments);
      recordLecture(id);
      if(!readerPushed){
        try{history.pushState({dgAppReader:"lecture"},"");readerPushed="lecture"}catch(e){}
      }
      return out;
    };
  }
  if(typeof closeReader==="function"){
    var _closeReader=closeReader;
    window.closeReader=function(){
      var id=(typeof curLec!=="undefined"&&curLec!==null)?curLec
        :(typeof lecVid!=="undefined"?lecVid.id:null);
      var out=_closeReader.apply(this,arguments);
      if(id)recordLecture(id);
      renderAppHome();
      if(readerPushed==="lecture"&&!popClosing){
        readerPushed=null;
        try{history.back()}catch(e){}
      }else if(popClosing){
        readerPushed=null;
      }
      return out;
    };
  }
  /* Keep the listening position fresh while a lecture plays. */
  setInterval(function(){
    if(typeof lecVid!=="undefined"&&lecVid.id&&lecVid.playing){
      recordLecture(lecVid.id);
    }
  },5000);
  document.addEventListener("visibilitychange",function(){
    if(document.visibilityState==="hidden"){
      if(typeof lecVid!=="undefined"&&lecVid.id)recordLecture(lecVid.id);
      if(typeof curBook!=="undefined"&&curBook)recordBook(curBook.id);
      save();
    }
  });

  /* Per-book progress saved on this device: restore last chapter
     and chapters read for every book, not only the latest one. */
  Object.keys(state.books).forEach(function(id){
    var r=state.books[id]||{};
    if(typeof r.page==="number"&&r.page>=0&&typeof bookLastPage!=="undefined"
       &&typeof bookLastPage[id]!=="number")bookLastPage[id]=r.page;
  });
  if(state.book&&typeof state.book.page==="number"&&state.book.page>=0
     &&typeof bookLastPage!=="undefined"&&typeof bookLastPage[state.book.id]!=="number")
    bookLastPage[state.book.id]=state.book.page;

  /* Bookmarks saved on this device. */
  if(typeof favBooks!=="undefined"){
    Object.keys(state.favs).forEach(function(id){
      if(state.favs[id])favBooks[id]=true;
    });
    if(typeof renderBooks==="function")renderBooks();
  }
  if(typeof toggleFavBook==="function"){
    var _toggleFavBook=toggleFavBook;
    window.toggleFavBook=function(id){
      var out=_toggleFavBook.apply(this,arguments);
      if(typeof favBooks!=="undefined"){
        if(favBooks[id])state.favs[id]=1;
        else delete state.favs[id];
        save();
      }
      renderAppHome();
      return out;
    };
  }
  /* A downloaded book is also kept readable offline in the app. */
  if(typeof startBookDownload==="function"){
    var _startBookDownload=startBookDownload;
    window.startBookDownload=function(){
      var id=(typeof curBook!=="undefined"&&curBook&&curBook.id)
        ||(state.book&&state.book.id)||null;
      var out=_startBookDownload.apply(this,arguments);
      if(id){
        state.downloads[id]=Date.now();
        save();
        markBookOffline(id);
        renderAppHome();
      }
      return out;
    };
  }

  /* ---------- language changes re-render the app chrome ---------- */
  if(typeof applyLang==="function"){
    var _applyLangApp=applyLang;
    window.applyLang=function(code){
      var out=_applyLangApp.apply(this,arguments);
      renderLabels();
      renderAppHome();
      markTabs();
      return out;
    };
  }

  /* ---------- offline pill ---------- */
  var pill=document.getElementById("dgOfflinePill");
  function syncOffline(){
    if(!pill)return;
    var off=!navigator.onLine;
    pill.textContent=off
      ?A("You are offline — opened books and Daily Wisdom still work.",
         "आप ऑफ़लाइन हैं — खुले ग्रन्थ व दैनिक ज्ञान फिर भी चलेंगे।")
      :"";
    pill.classList.toggle("on",off);
  }
  window.addEventListener("online",syncOffline);
  window.addEventListener("offline",syncOffline);

  /* ---------- boot ---------- */
  renderLabels();
  renderAppHome();
  markTabs();
  syncOffline();
  document.documentElement.classList.add("appReady");
  var skip=document.querySelector(".skipLink");
  if(skip)skip.setAttribute("href","#dgAppHome");

  /* Splash: brief, then home. */
  var splash=document.getElementById("dgSplash");
  if(splash){
    var shownAt=(window.performance&&performance.now)?performance.now():0;
    var hideSplash=function(){
      splash.classList.add("done");
      setTimeout(function(){if(splash.parentNode)splash.remove()},520);
    };
    var wait=Math.max(0,750-shownAt);
    if(document.readyState==="complete")setTimeout(hideSplash,wait);
    else window.addEventListener("load",function(){setTimeout(hideSplash,wait)});
    setTimeout(hideSplash,3200); /* never trap the reader */
  }

  /* Pick up a fresh service worker promptly in the app. */
  if("serviceWorker" in navigator){
    swRegistration().then(function(reg){
      if(reg&&reg.update)reg.update().catch(function(){});
    }).catch(function(){});
  }
})();
