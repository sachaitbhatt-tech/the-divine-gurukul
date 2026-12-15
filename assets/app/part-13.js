
/* Pancharatra complete — Bhasa's three-anka Mahabharata nataka,
   added as a new complete grantha (106 granthas, 101 complete).
   Complete text in one lazy-loaded JSON file, loaded only when
   the book opens: 588 reader entries (212 + 298 + 78), 152
   numbered verses (55 + 71 + 26, gapless within each anka) and
   436 prose, dialogue and stage-direction segments (1.P1, 1.P2,
   ...), with the labelled Sanskrit chaya on 18 entries of anka 2
   (the cowherds and Brihannala); ankas 1 and 3 are wholly
   Sanskrit. Base readings follow Matthias Ahlborn's Bhasa Index
   e-text (Bhasa Projekt, Universitat Wurzburg, 2004-07) — ancient
   text and traditional chaya only, none of his translation or
   annotation — cross-checked against Ganapati Sastri's
   public-domain editio princeps (Trivandrum Sanskrit Series
   XVII, 1912; verse numbers 1-55, 1-71, 1-26 agreeing, 105 of
   152 verse incipits matching its digitised OCR exactly) and
   Devadhar's edition (Poona Oriental Series 94, 1957) as a
   numbering witness; no GRETIL e-text of this play was found.
   The e-text's misnumbering of 1.39 as 37, Devadhar's bracketed
   extra verse 72 at the close of anka 2 (unverified, not
   included), and the anka-3 opening stage direction supplied
   from Ganapati Sastri are stated in the book source note.
   Typographic cover only; inside, an honest awaited plate rather
   than a lookalike photograph of Virata's Matsya capital.
   Improvements alongside, section by section: Granthagar — the
   play joins the Bhasa cluster beside Pratijna Yaugandharayana
   and Svapnavasavadatta, and the books introduction names it while keeping its live count and all-eighteen-Mahapurana list
   correct after a language switch; Reader — the Mahabharata card
   now points to this play as Bhasa's retelling of the Virata
   cattle-raid in which the war is averted; Search — "Pancharatra
   1.31" (Drona's dakshina), "3.25" (the half-kingdom granted)
   and prose references such as "2.P12" jump straight to the
   entry, and the two verses join Popular searches; Home/SEO —
   meta, Open Graph, Twitter and structured-data counts corrected
   to the live shelf (106 granthas, 101 complete) and the play
   named in the description. Downloads and pricing need no
   change: the generic book-style PDF + Text download (no HTML)
   in every site language, with auto-detected rupee/dollar
   pricing and no toggle, covers this book and was verified for
   it in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="pancharatra"}).length)return;
  var b=bk("pancharatra","Kavya","पञ्च","#8a3324","Pancharatra","पञ्चरात्रम्","पञ्चरात्रम्",
   "Complete text — Bhasa's Pancharatra, 'The Five Nights', the Mahabharata play in which the great war is averted: at Duryodhana's sacrifice Drona asks, as his dakshina, half the kingdom for the exiled Pandavas, and Shakuni binds the gift to a condition — the Pandavas' whereabouts must be produced within five nights. All 3 ankas, 152 verses with the full prose dialogue and, in anka 2, the Prakrit of the cowherds and of Brihannala with labelled Sanskrit chaya — the cattle-raid on Virata, Abhimanyu carried off in Bhima's arms, Uttara's marriage, and Duryodhana keeping his word: 'even in death all men stand in truth — truth stands' (3.25).",
   "संपूर्ण पाठ — भास का पञ्चरात्रम्, 'पाँच रातें', वह महाभारत-नाटक जिसमें महायुद्ध टल जाता है: दुर्योधन के यज्ञ में द्रोण अपनी दक्षिणा के रूप में निर्वासित पाण्डवों के लिए आधा राज्य माँगते हैं, और शकुनि दान को शर्त से बाँध देता है — पाण्डवों का पता पाँच रातों के भीतर प्रस्तुत करना होगा। सब 3 अंक, 152 श्लोक, सम्पूर्ण गद्य-संवाद सहित और अंक 2 में गोपों तथा बृहन्नला के प्राकृत संवाद चिह्नित संस्कृत छाया सहित — विराट में गोग्रहण, भीम की बाहुओं में उठाया गया अभिमन्यु, उत्तरा का विवाह, और अपना वचन निभाता दुर्योधन: 'मृत्यु में भी सब मनुष्य सत्य में खड़े रहते हैं — सत्य खड़ा रहता है' (3.25)।",
   [],1);
  /* Bhasa cluster: sit after the Pratijna Yaugandharayana,
     before the Svapnavasavadatta */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="pratijna-yaugandharayana"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="svapnavasavadatta"){mi=j-1;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["pancharatra"]=3;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["pancharatra"]={en:"3 ankas · 152 verses · 588 entries · complete",hi:"3 अंक · 152 श्लोक · 588 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["pancharatra"]="/assets/books/795ae849f6e51b55e995.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["pancharatra"]="pancharatra pancharatram panchratra pancaratra pañcarātra pañcarātram five nights bhasa bhāsa duryodhana drona bhishma bhīṣma karna karṇa shakuni śakuni pandava pāṇḍava yudhishthira yudhiṣṭhira bhima bhīma arjuna brihannala bṛhannalā abhimanyu virata virāṭa uttara uttaraa gograha gograhanam cattle raid dakshina dakṣiṇa kichaka kīcaka nataka drama play पञ्चरात्र पञ्चरात्रम् भास दुर्योधन द्रोण भीष्म कर्ण शकुनि पाण्डव युधिष्ठिर भीम अर्जुन बृहन्नला अभिमन्यु विराट उत्तर उत्तरा गोग्रहण कीचक नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["pancharatra"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["pancharatra"]={t:{en:"3 ankas · 152 verses · 588 entries · complete",hi:"3 अंक · 152 श्लोक · 588 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Five-Night Condition","2 · The Cattle-Raid at Virata","3 · The Word Kept"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlatePancharatra=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="pancharatra")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Pancharatra — original photograph awaited","पञ्चरात्रम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>पञ्चरात्रम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Virata's Matsya capital is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर विराट की मत्स्य-राजधानी की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlatePancharatra(bk2);
   };
  }
  /* Reader: the Mahabharata card points to Bhasa's retelling */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Pancharatra")<0)
     mb.about.en+=" Bhasa's Pancharatra, complete in this Granthagar, retells the Virata cattle-raid as the play in which the great war is averted — Drona's dakshina, the five-night condition, and Duryodhana keeping his word.";
    if(mb.about.hi&&mb.about.hi.indexOf("पञ्चरात्र")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का पञ्चरात्रम् विराट के गोग्रहण को उस नाटक के रूप में पुनः कहता है जिसमें महायुद्ध टल जाता है — द्रोण की दक्षिणा, पाँच रातों की शर्त, और अपना वचन निभाता दुर्योधन।";
   }
  }catch(e){}
  /* Search reference-jump: "Pancharatra 1.31" (Drona's dakshina),
     "3.25" (the half-kingdom granted), prose "2.P12".
     Devanagari digits accepted through latinDigits. The name
     pattern cannot match Panchatantra. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefPr=parseVerseRef;
   var PR_VERSES=[55,71,26],PR_PROSE=[157,227,52];
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/pancharatra|pancaratra|panchratra|पञ्चरात्र/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch>=1&&ch<=3&&v>=1&&v<=(isP?PR_PROSE[ch-1]:PR_VERSES[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("pancharatra",T("Pancharatra","पञ्चरात्रम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("pancharatra",ch-1);
         var tries=0,waitPr=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["pancharatra"]){clearInterval(waitPr);upGoRef(ref)}
          else if(tries>60)clearInterval(waitPr)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefPr(raw);
   };
  }
  /* Search: Drona's dakshina and the word kept join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Pancharatra 1.31")<0)
    POPULAR.splice(2,0,"Pancharatra 1.31","Pancharatra 3.25");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Pratijna introduction updater */
  function prBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Pancharatra")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Pancharatra — the Mahabharata play in which the great war is averted — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("पञ्चरात्र")<0)
      t=t.replace(/\s+$/,"")+" भास का पञ्चरात्रम् — वह महाभारत-नाटक जिसमें महायुद्ध टल जाता है — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  prBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__prLangWrap){
    window.__prLangWrap=1;
    var _applyLangPr=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangPr.apply(this,arguments);
     setTimeout(prBooksDesc,600);setTimeout(prBooksDesc,1600);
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
   var _bookBadgePr=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="pancharatra")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgePr(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
