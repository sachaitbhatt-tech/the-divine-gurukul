
/* Madhyamavyayoga complete — Bhasa's one-act vyayoga, added as
   a new complete grantha (107 granthas, 102 complete).
   Complete text in one lazy-loaded JSON file, loaded only when
   the book opens: 238 reader entries, 51 numbered verses
   (1.1-1.51, gapless) and 187 prose, dialogue and
   stage-direction segments (1.P1, 1.P2, ...), with the labelled
   Sanskrit chaya on 17 entries (the brahmani and Hidimba).
   Base readings follow Matthias Ahlborn's Bhasa Index e-text
   (Bhasa Projekt, Universitat Wurzburg, 2004-07) — ancient
   text and traditional chaya only, none of his translation or
   annotation — cross-checked against Ganapati Sastri's
   public-domain editio princeps (Trivandrum Sanskrit Series
   XXII, 1912; verse numbers 1-51 agreeing, 14 of 51 verse
   incipits matching its digitised OCR exactly) and Janvier's
   public-domain translation (1921) as a numbering witness; no
   GRETIL e-text of this play was found. Verse 1.44 split
   between speakers under one number, the opening stage
   direction without later 'nandyante', and corrected e-text
   slips are stated in the book source note. Typographic cover
   only; inside, an honest awaited plate rather than a
   lookalike photograph of Hidimba's forest. Improvements
   alongside, section by section: Granthagar — the play joins
   the Bhasa cluster beside Pancharatra, Pratijna
   Yaugandharayana and Svapnavasavadatta, and the books
   introduction names it while keeping its live count correct
   after a language switch; Reader — the Mahabharata card now
   points to this play as Bhasa's telling of Bhima meeting his
   son Ghatotkacha unknowing; Search — "Madhyamavyayoga 1.28"
   (Bhima's 'madhyamo ham'), "1.51" (the bharatavakya) and
   prose references such as "1.P77" jump straight to the
   entry, and the two verses join Popular searches; Home/SEO —
   meta, Open Graph, Twitter and structured-data counts
   corrected to the live shelf (107 granthas, 102 complete)
   and the play named in the description. Downloads and
   pricing need no change: the generic book-style PDF + Text
   download (no HTML) in every site language, with
   auto-detected rupee/dollar pricing and no toggle, covers
   this book and was verified for it in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="madhyamavyayoga"}).length)return;
  var b=bk("madhyamavyayoga","Kavya","मध्य","#3d5a2a","Madhyamavyayoga","मध्यमव्यायोगः","मध्यमव्यायोगः",
   "Complete text — Bhasa's Madhyamavyayoga, 'The Middle One', a one-act vyayoga of the Mahabharata exile: the rakshasa Ghatotkacha, hunting a man for his mother Hidimba's fast-breaking meal, seizes the brahmin Keshavadasa's family and lets them go on one condition — one son must be given up. The middle son walks to the lake for a last drink and does not return; called by his name, 'Madhyama', it is Bhima who answers — the middle Pandava, and Ghatotkacha's own father. All 51 verses with the full prose dialogue, the wrestling and the maya-pasha, and Hidimba's recognition.",
   "संपूर्ण पाठ — भास का मध्यमव्यायोगः, 'मध्यम', महाभारत के वनवास का एकाङ्क व्यायोग: राक्षस घटोत्कच, माता हिडिम्बा के उपवास-भङ्ग के भोजन के लिए मनुष्य खोजता हुआ, ब्राह्मण केशवदास के परिवार को पकड़ता है और एक शर्त पर छोड़ता है — एक पुत्र देना होगा। मध्यम पुत्र अन्तिम जल पीने सरोवर जाता है और लौटता नहीं; उसके नाम 'मध्यम' की पुकार पर उत्तर देते हैं भीम — मध्यम पाण्डव, और घटोत्कच के अपने पिता। सब 51 श्लोक, सम्पूर्ण गद्य-संवाद सहित — मल्लयुद्ध, मायापाश, और हिडिम्बा की पहचान।",
   [],1);
  /* Bhasa cluster: sit after the Pancharatra */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="pancharatra"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="svapnavasavadatta"){mi=j-1;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["madhyamavyayoga"]=1;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["madhyamavyayoga"]={en:"1 anka (ekanka) · 51 verses · 238 entries · complete",hi:"1 अंक (एकाङ्क) · 51 श्लोक · 238 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["madhyamavyayoga"]="/assets/books/17076582127e6100d3b6.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["madhyamavyayoga"]="madhyamavyayoga madhyama vyayoga madhyamavyāyoga madhyama-vyayoga the middle one bhasa bhāsa bhima bhīma bhimasena ghatotkacha ghaṭotkaca hidimba hiḍimba keshavadasa keśavadāsa brahmin rakshasa rākṣasa vyayoga ekanka one act nataka drama play maya pasha māyāpāśa मध्यमव्यायोग मध्यमव्यायोगः भास भीम भीमसेन घटोत्कच हिडिम्बा केशवदास ब्राह्मण राक्षस व्यायोग एकाङ्क नाटक काव्य मायापाश";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["madhyamavyayoga"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["madhyamavyayoga"]={t:{en:"1 anka (ekanka) · 51 verses · 238 entries · complete",hi:"1 अंक (एकाङ्क) · 51 श्लोक · 238 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Middle One"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateMv=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="madhyamavyayoga")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Madhyamavyayoga — original photograph awaited","मध्यमव्यायोगः — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मध्यमव्यायोगः</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Hidimba's forest is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर हिडिम्बा के वन की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateMv(bk2);
   };
  }
  /* Reader: the Mahabharata card points to Bhasa's telling */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Madhyamavyayoga")<0)
     mb.about.en+=" Bhasa's Madhyamavyayoga, complete in this Granthagar, tells how Bhima, answering to the name 'Madhyama', meets his own son Ghatotkacha unknowing in Hidimba's forest.";
    if(mb.about.hi&&mb.about.hi.indexOf("मध्यमव्यायोग")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का मध्यमव्यायोगः बताता है कि कैसे भीम, 'मध्यम' नाम की पुकार पर आकर, हिडिम्बा के वन में अनजान अपने ही पुत्र घटोत्कच से मिलते हैं।";
   }
  }catch(e){}
  /* Search reference-jump: "Madhyamavyayoga 1.28" (madhyamo
     ham), "1.51" (bharatavakya), prose "1.P77".
     Devanagari digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefMv=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/madhyamavyayoga|madhyama[-\s]?vyayoga|मध्यमव्यायोग/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch===1&&v>=1&&v<=(isP?187:51)){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("madhyamavyayoga",T("Madhyamavyayoga","मध्यमव्यायोगः"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("madhyamavyayoga",ch-1);
         var tries=0,waitMv=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["madhyamavyayoga"]){clearInterval(waitMv);upGoRef(ref)}
          else if(tries>60)clearInterval(waitMv)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefMv(raw);
   };
  }
  /* Search: Bhima's self-naming and the bharatavakya join
     Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Madhyamavyayoga 1.28")<0)
    POPULAR.splice(2,0,"Madhyamavyayoga 1.28","Madhyamavyayoga 1.51");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Pancharatra introduction updater */
  function mvBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Madhyamavyayoga")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Madhyamavyayoga — Bhima answering to the name 'Madhyama' in Hidimba's forest — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("मध्यमव्यायोग")<0)
      t=t.replace(/\s+$/,"")+" भास का मध्यमव्यायोगः — हिडिम्बा के वन में 'मध्यम' नाम की पुकार पर आते भीम — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  mvBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__mvLangWrap){
    window.__mvLangWrap=1;
    var _applyLangMv=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangMv.apply(this,arguments);
     setTimeout(mvBooksDesc,600);setTimeout(mvBooksDesc,1600);
     return r;
    };
   }
  }catch(e){}
  /* refresh shelf + live count surfaces rendered before this patch */
  try{
   if(typeof renderBooks==="function")renderBooks();
  }catch(e){}
  try{
   var nb=BOOKS.length;
   var nc=(typeof bookIsCompleteShelf==="function")?BOOKS.filter(function(x){return bookIsCompleteShelf(x)}).length:0;
   var foot=document.getElementById("dg911FootCount");
   if(foot&&nc)foot.textContent=foot.textContent.replace(/^\d+/,String(nb)).replace(/(·\s*)\d+/,"$1"+nc);
   var cards=document.querySelectorAll(".catCard p");
   for(var ci=0;ci<cards.length;ci++){
    if(/^\d+\s+(granthas|ग्रन्थ|ग्रन्थाः)/.test(cards[ci].textContent))
     cards[ci].textContent=cards[ci].textContent.replace(/^\d+/,String(nb));
   }
   var stats=document.querySelectorAll(".heroStats b");
   if(stats.length&&/^\d+$/.test(stats[0].textContent.trim()))stats[0].textContent=String(nb);
   var trustStats=document.querySelectorAll(".dg9TrustGrid .dg9Stat b");
   if(trustStats.length>=2){trustStats[0].textContent=String(nb);trustStats[1].textContent=String(nc);}
   var unlockItems=document.querySelectorAll("li");
   for(var ui2=0;ui2<unlockItems.length;ui2++){
    if(/^\d+\s*·/.test(unlockItems[ui2].textContent)&&unlockItems[ui2].textContent.length<140)
     unlockItems[ui2].textContent=unlockItems[ui2].textContent.replace(/^\d+/,String(nb));
   }
   var aboutStats=document.querySelectorAll(".dg911Stat b");
   
  }catch(e){}
  if(typeof bookBadge==="function"){
   var _bookBadgeMv=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="madhyamavyayoga")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeMv(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
