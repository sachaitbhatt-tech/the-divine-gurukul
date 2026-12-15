
/* Pratijna Yaugandharayana complete — Bhasa's four-anka nataka,
   companion and prequel to the Svapnavasavadatta, added as a new
   complete grantha (105 granthas, 100 complete). Complete text in
   one lazy-loaded JSON file, loaded only when the book opens:
   597 reader entries (192 + 145 + 120 + 140), 66 numbered verses
   (18 + 14 + 9 + 25, gapless within each anka) and 531 prose,
   dialogue and stage-direction segments (1.P1, 1.P2, ...), with
   the labelled Sanskrit chaya on 217 entries. Base readings follow
   Matthias Ahlborn's Bhasa Index e-text (Bhasa Projekt,
   Universitat Wurzburg, 2004-07) — ancient text and traditional
   chaya only, none of his translation or annotation —
   cross-checked against Ganapati Sastri's public-domain
   Trivandrum editions (1912 editio princeps, TSS XVI; 1938
   revised), the Bhasa Natak Chakram edition as a numbering
   witness, and the Pramana / University of Hyderabad
   digitisation; no GRETIL e-text of this play was found. The
   anka-4 numbering variance (Ahlborn/Ganapati 2-26 against the
   gapless 1-25 followed here) is stated in the book source note.
   Typographic cover only; inside, an honest awaited plate rather
   than a lookalike photograph of Ujjayini or Kaushambi.
   Improvements alongside, section by section: Granthagar — the
   play sits before its companion Svapnavasavadatta in story
   order, the Svapnavasavadatta card now names its companion, and
   the books introduction names the new play and keeps its live
   count and all-eighteen-Mahapurana list correct after a
   language switch (the Hindi introduction previously stopped at
   the Vamana Purana); Search — "Pratijna Yaugandharayana 1.16"
   (the first vow), "3.8" (the second) and prose references such
   as "1.P16" jump straight to the entry, the two vows join
   Popular searches, and a bare "Yaugandharayana 1.16" now finds
   the play named for him instead of the Svapnavasavadatta;
   Home/SEO — meta, Open Graph, Twitter and structured-data
   counts corrected to the live shelf (105 granthas, 100
   complete) and the play named in the description. Downloads
   and pricing need no change: the generic book-style PDF + Text
   download (no HTML) in every site language, with auto-detected
   rupee/dollar pricing and no toggle, covers this book and was
   verified for it in this build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="pratijna-yaugandharayana"}).length)return;
 var b=bk("pratijna-yaugandharayana","Kavya","प्रतिज्ञा","#4a2c5a","Pratijna Yaugandharayana","प्रतिज्ञायौगन्धरायणम्","प्रतिज्ञायौगन्धरायणम्",
  "Complete text — Bhasa's Pratijna Yaugandharayana, 'Yaugandharayana's Vow', the companion and prequel to the Svapnavasavadatta: King Udayana of Kaushambi, who never appears on stage, is lured by a false blue elephant and captured by Mahasena Pradyota of Ujjayini, and his minister Yaugandharayana vows to free him — and then, learning the captive king has fallen in love with the captor's daughter Vasavadatta, vows again to bring home both the king and the princess. All 4 ankas, 66 verses with the full prose and Prakrit dialogue and labelled Sanskrit chaya — Hamsaka's breathless report, the suitors at Ujjayini, the ministers disguised as madman, monk and fool, the drunken spy Gatrasevaka, and the minister fighting alone so the king can escape.",
  "संपूर्ण पाठ — भास का प्रतिज्ञायौगन्धरायणम्, 'यौगन्धरायण की प्रतिज्ञा', स्वप्नवासवदत्तम् का साथी और पूर्व-नाटक: कौशाम्बी के राजा उदयन, जो रंगमंच पर कभी नहीं आते, बनावटी नीले हाथी के छल से उज्जयिनी के महासेन प्रद्योत द्वारा पकड़ लिए जाते हैं, और उनके मन्त्री यौगन्धरायण उन्हें छुड़ाने की प्रतिज्ञा करते हैं — फिर, यह जानकर कि बन्दी राजा को बन्दी बनाने वाले की पुत्री वासवदत्ता से प्रेम हो गया है, राजा और राजकुमारी दोनों को घर लाने की दूसरी प्रतिज्ञा करते हैं। सब 4 अंक, 66 श्लोक, गद्य और प्राकृत संवाद तथा चिह्नित संस्कृत छाया सहित — हंसक का हाँफता हुआ वर्णन, उज्जयिनी में वर-प्रार्थी, उन्मत्त, श्रमण और मूर्ख के वेष में मन्त्री, मदिरा-पान करता गुप्तचर गात्रसेवक, और राजा के पलायन के लिए अकेले लड़ता मन्त्री।",
  [],1);
 /* companion and prequel: sit before the Svapnavasavadatta */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="svapnavasavadatta"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["pratijna-yaugandharayana"]=4;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["pratijna-yaugandharayana"]={en:"4 ankas · 66 verses · 597 entries · complete",hi:"4 अंक · 66 श्लोक · 597 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["pratijna-yaugandharayana"]="/assets/books/f4f6ee52cd6dd45630e9.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["pratijna-yaugandharayana"]="pratijna yaugandharayana pratijnayaugandharayana pratijna-yaugandharayana pratijñāyaugandharāyaṇa yaugandharayana yaugandharāyaṇa bhasa bhāsa udayana vatsaraja vasavadatta vāsavadatta mahasena pradyota angaravati hamsaka haṃsaka rumanvan vasantaka vidushaka gatrasevaka bharatarohaka shalankayana kaushambi kauśāmbī ujjayini ujjayinī avanti ghoshvati ghoṣavatī bhadravati nalagiri blue elephant vow mantranka nataka drama play प्रतिज्ञायौगन्धरायण प्रतिज्ञायौगन्धरायणम् यौगन्धरायण भास उदयन वत्सराज वासवदत्ता महासेन प्रद्योत अङ्गारवती हंसक रुमण्वान् वसन्तक गात्रसेवक भरतरोहक कौशाम्बी उज्जयिनी घोषवती भद्रवती मन्त्राङ्क नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["pratijna-yaugandharayana"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
 if(typeof STRUCT!=="undefined")
  STRUCT["pratijna-yaugandharayana"]={t:{en:"4 ankas · 66 verses · 597 entries · complete",hi:"4 अंक · 66 श्लोक · 597 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Vow in Kaushambi","2 · Mahasena and the Captive","3 · The Ministers' Counsel (Mantranka)","4 · Escape, Fight and Honour"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlatePratijna=bookPlateHTML;
  bookPlateHTML=function(bk2){
   if(bk2.id==="pratijna-yaugandharayana")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Pratijna Yaugandharayana — original photograph awaited","प्रतिज्ञायौगन्धरायणम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>प्रतिज्ञायौगन्धरायणम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Udayana's Kaushambi or Pradyota's Ujjayini is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर उदयन की कौशाम्बी या प्रद्योत की उज्जयिनी की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlatePratijna(bk2);
  };
 }
 /* Reader: the companion card names this play, now complete */
 try{
  var sv=BOOKS.filter(function(x){return x.id==="svapnavasavadatta"})[0];
  if(sv&&sv.about){
   if(sv.about.en&&sv.about.en.indexOf("Pratijna Yaugandharayana")<0)
    sv.about.en+=" Its companion and prequel, Bhasa's Pratijna Yaugandharayana — Udayana's capture at Ujjayini and Yaugandharayana's two vows — stands complete beside it in this Granthagar.";
   if(sv.about.hi&&sv.about.hi.indexOf("प्रतिज्ञायौगन्धरायण")<0)
    sv.about.hi+=" इसका साथी और पूर्व-नाटक, भास का प्रतिज्ञायौगन्धरायणम् — उज्जयिनी में उदयन का बन्दी होना और यौगन्धरायण की दो प्रतिज्ञाएँ — इस ग्रन्थागार में इसके साथ संपूर्ण है।";
  }
 }catch(e){}
 /* Search reference-jump: "Pratijna Yaugandharayana 1.16" (first
    vow), "3.8" (second vow), prose "1.P16"; a bare
    "Yaugandharayana 1.16" finds the play named for him, while a
    name containing Svapnavasavadatta still goes to that play.
    Devanagari digits accepted through latinDigits. */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefPj=parseVerseRef;
  var PJ_VERSES=[18,14,9,25],PJ_PROSE=[174,131,111,115];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    if(!/svapna|स्वप्न/.test(name)&&/pratijna|yaugandharayana|प्रतिज्ञा|यौगन्धरायण/.test(name)){
     var ch=+m[2],isP=!!m[3],v=+m[4];
     if(ch>=1&&ch<=4&&v>=1&&v<=(isP?PJ_PROSE[ch-1]:PJ_VERSES[ch-1])){
      var ref=ch+"."+(isP?"P":"")+v;
      return verseEntry("pratijna-yaugandharayana",T("Pratijna Yaugandharayana","प्रतिज्ञायौगन्धरायणम्"),ch,(isP?"P":"")+v,
       T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
       function(){openBook("pratijna-yaugandharayana",ch-1);
        var tries=0,waitPj=setInterval(function(){tries++;
         if(typeof UP_DATA!=="undefined"&&UP_DATA["pratijna-yaugandharayana"]){clearInterval(waitPj);upGoRef(ref)}
         else if(tries>60)clearInterval(waitPj)},150)});
     }
     if(/pratijna|प्रतिज्ञा/.test(name))return null;
    }
   }
   return _parseVerseRefPj(raw);
  };
 }
 /* Search: the two vows join Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Pratijna Yaugandharayana 1.16")<0)
   POPULAR.splice(2,0,"Pratijna Yaugandharayana 1.16","Pratijna Yaugandharayana 3.8");
 }catch(e){}
 /* Granthagar introduction: live count, all eighteen Mahapuranas
    and the new play — kept correct after a language switch */
 function pjBooksDesc(){
  try{
   var bd=document.querySelector('[data-i18n="booksDesc"]');
   if(!bd)return;
   var t=bd.textContent;
   if(/granthas shelved|Puranas complete/.test(t)){
    t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas")
       .replace("Garuda, Brahmanda, Padma, Skanda and Bhavishya Puranas complete","Garuda, Brahmanda, Padma, Skanda, Bhavishya and Brahmavaivarta Puranas complete — all eighteen Mahapuranas complete");
    if(t.indexOf("Pratijna Yaugandharayana")<0)
     t=t.replace(/\s+$/,"")+" Bhasa's Pratijna Yaugandharayana, companion to the Svapnavasavadatta, is now complete with prose, verse and Prakrit dialogue.";
   }else if(/श्रेणी अनुसार सजे/.test(t)){
    t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
       .replace("ब्रह्म, विष्णु, शिव, भागवत, नारद, मार्कण्डेय, अग्नि, लिङ्ग, वराह और वामन पुराण संपूर्ण","ब्रह्म, पद्म, विष्णु, शिव, भागवत, नारद, मार्कण्डेय, अग्नि, भविष्य, ब्रह्मवैवर्त, लिङ्ग, वराह, स्कन्द, वामन, कूर्म, मत्स्य, गरुड और ब्रह्माण्ड पुराण संपूर्ण — अठारहों महापुराण संपूर्ण")
       .replace("ब्रह्म, नारद और मार्कण्डेय पुराण संपूर्ण","ब्रह्म, पद्म, विष्णु, शिव, भागवत, नारद, मार्कण्डेय, अग्नि, भविष्य, ब्रह्मवैवर्त, लिङ्ग, वराह, स्कन्द, वामन, कूर्म, मत्स्य, गरुड और ब्रह्माण्ड पुराण संपूर्ण — अठारहों महापुराण संपूर्ण");
    if(t.indexOf("प्रतिज्ञायौगन्धरायण")<0)
     t=t.replace(/\s+$/,"")+" स्वप्नवासवदत्तम् का साथी भास का प्रतिज्ञायौगन्धरायणम् अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
   }else{
    t=t.replace(/^\d+/,String(BOOKS.length));
   }
   if(t!==bd.textContent)bd.textContent=t;
  }catch(e){}
 }
 pjBooksDesc();
 try{
  if(typeof window.applyLang==="function"&&!window.__pjLangWrap){
   window.__pjLangWrap=1;
   var _applyLangPj=window.applyLang;
   window.applyLang=function(code){
    var r=_applyLangPj.apply(this,arguments);
    setTimeout(pjBooksDesc,350);setTimeout(pjBooksDesc,1400);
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
  var _bookBadgePj=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="pratijna-yaugandharayana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgePj(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
