
/* Rudrata's Kavyalankara — the second Kavyalankara,
   added as the next complete grantha in the public
   Granthagar (133 granthas, 128 complete texts)
   after Vamana's Kavyalankarasutravritti in the
   poetics cluster: Bhamaha founded the discipline,
   Dandin and Vamana followed, and Rudrata (9th
   century, Kashmir) gave it its great systematic
   form before Anandavardhana.
   Complete text: all sixteen adhyayas, 734 verses
   (22+32+59+35+33+47+111+110+55+29+36+47+17+38
   +21+42) with the sixteen adhyaya colophons
   (1.C-16.C), given entire in 750 reader entries,
   lazy-loaded from
   /assets/books/27c9765840bdf781fe33.json, and
   counted among the complete texts (128).
   Base text: Kavyamala 2 edition with Namisadhu's
   Tippana (Durgaprasada & Panashikar, Nirnaya
   Sagar, Bombay 1909, public domain) in its
   romanised transcription (Jain Quantum),
   re-proofread entire verse by verse against
   Namisadhu's glosses and the Indike text:
   about two hundred conversion slips (both
   scripts jointly garbled) corrected in
   Devanagari and IAST together, commentary
   phrases merged into verses removed,
   truncated verses restored (6.22, 7.62, 7.84,
   10.12), duplicated 16.32/16.33 set right,
   residual uncertainty named in the book note
   (2.27, 7.101, 12.41, 16.21, restored 16.32);
   the fourteen interpolated
   nayika aryas of adhyaya 12 kept in place and
   noted; cleaned reading text, not a critical
   edition, limits disclosed in the book note.
   Typographic cover only; inside, an honest
   awaited plate rather than a lookalike.
   Improvements alongside, section by section:
   Granthagar — the treatise joins the poetics
   cluster after the Kavyalankarasutravritti and
   the books introduction names it while keeping
   its live count correct after a language switch;
   Reader — the Vamana and Bhamaha cards point
   across to Rudrata, with contents, adhyaya
   summaries and the honest source note; Search —
   "Rudrata 2.1" (shabdaarthau kavyam), "Rudrata
   5.15" (the knight's-tour verse), "12.3" (the
   ten rasas) and colophons "1.C"-"16.C" jump
   straight to the entry, aliases (Rudrata,
   Shatananda, Namisadhu, yamaka, chitra, rasa,
   nayika) find the book without stealing
   Bhamaha's bare Kavyalankara jump, and two
   entries join Popular searches; Home/SEO —
   meta, Open Graph, Twitter and structured-data
   counts corrected to the live shelf (133
   granthas, 128 complete texts) and Rudrata
   named complete in sixteen adhyayas in the
   descriptions. Downloads and pricing need no
   change: the generic book-style PDF + Text
   download (no HTML) in every site language,
   with auto-detected rupee/dollar pricing and
   no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="rudrata-kavyalankara"}).length)return;
  var b=bk("rudrata-kavyalankara","Kavya","रुद्रट","#6e3a2c","Rudrata's Kavyalankara","रुद्रट का काव्यालङ्कार","काव्यालङ्कारः",
   "Complete text — Rudrata's Kavyalankara (9th century CE, Kashmir; Shatananda, son of Bhatta Vamuka), the great systematic treatise of Sanskrit poetics in sixteen adhyayas and 734 verses, standing between Vamana and Anandavardhana. It opens with Ganapati and Gauri (1.1-1.2), defines poetry as word and meaning together (2.1), and then gives a whole adhyaya each to yamaka (3), shlesha (4) and chitra, figured verse (5) — including the famous knight's-tour verse (5.15). Faults of word (6) and meaning (11) frame the four classes of arthalankara — vastava (7), aupamya (8), atishaya (9) and shlesha (10), some sixty-six figures defined with examples. Then rasa: the ten rasas with shanta and preyas counted first by Rudrata (12.3), nayaka and nayika (12), sambhoga (13), vipralambha (14), the other rasas (15), and finally the kinds of poem, mahakavya to katha (16). All 750 entries, with adhyaya summaries.",
   "संपूर्ण पाठ — रुद्रट का काव्यालङ्कार (नवीं शताब्दी ई., कश्मीर; भट्टवामुक-पुत्र शतानन्द), सोलह अध्यायों और 734 श्लोकों में संस्कृत काव्यशास्त्र का महान् व्यवस्थित ग्रन्थ, वामन और आनन्दवर्धन के बीच स्थित। गणपति और गौरी के मङ्गल से आरम्भ (1.1-1.2), 'शब्दार्थौ काव्यम्' लक्षण (2.1), फिर यमक (3), श्लेष (4) और चित्रकाव्य (5) को एक-एक पूरा अध्याय — प्रसिद्ध तुरगपदपाठ (5.15) सहित। शब्ददोष (6) और अर्थदोष (11) के बीच अर्थालङ्कारों के चार वर्ग — वास्तव (7), औपम्य (8), अतिशय (9) और श्लेष (10), लगभग छियासठ अलङ्कार उदाहरण सहित। फिर रस: शान्त और प्रेयस् सहित दस रस, जिन्हें रुद्रट ने प्रथम गिना (12.3), नायक-नायिका (12), संभोग (13), विप्रलम्भ (14), अन्य रस (15), और अन्त में महाकाव्य से कथा तक काव्य-भेद (16)। अध्याय-सार सहित सभी 750 प्रविष्टियाँ।",
   [],0);
  /* Poetics cluster: sit after Vamana */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="kavyalankarasutravritti"){mi=i;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["rudrata-kavyalankara"]=16;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["rudrata-kavyalankara"]={en:"16 adhyayas · 734 verses · 750 reader entries · complete text",hi:"16 अध्याय · 734 श्लोक · 750 पाठक-प्रविष्टियाँ · संपूर्ण पाठ"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["rudrata-kavyalankara"]="/assets/books/27c9765840bdf781fe33.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["rudrata-kavyalankara"]="rudrata rudraṭa rudratakavyalankara shatananda śatānanda namisadhu namisādhu yamaka shlesha śleṣa chitra citra turagapada vastava aupamya atishaya atiśaya rasa nayika nāyikā nayaka sambhoga vipralambha shringara śṛṅgāra prabandha mahakavya kavyashastra kāvyaśāstra poetics रुद्रट शतानन्द नमिसाधु यमक श्लेष चित्र तुरगपद वास्तव औपम्य अतिशय रस नायिका नायक संभोग विप्रलम्भ शृङ्गार प्रबन्ध महाकाव्य काव्यशास्त्र काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["rudrata-kavyalankara"]={en:"Rudrata",hi:"रुद्रट"};
  if(typeof STRUCT!=="undefined")
   STRUCT["rudrata-kavyalankara"]={t:{en:"16 adhyayas · 734 verses · 750 reader entries · complete text",hi:"16 अध्याय · 734 श्लोक · 750 पाठक-प्रविष्टियाँ · संपूर्ण पाठ"},
    items:["Adhyaya 1: Mangala, Prayojana and Kavya-hetu — Why Poetry, and What Makes a Poet (1.1–1.22)", "Adhyaya 2: Kavya-lakshana, Shabda, Riti and Vritti (2.1–2.32)", "Adhyaya 3: Yamaka — the Figure of Repetition (3.1–3.59)", "Adhyaya 4: Shlesha — Paronomasia (4.1–4.35)", "Adhyaya 5: Chitra — Figured Verse (5.1–5.33)", "Adhyaya 6: Shabda-dosha — Faults of Word and Sentence (6.1–6.47)", "Adhyaya 7: Artha and the Vastava Alankaras (7.1–7.111)", "Adhyaya 8: Aupamya — the Figures of Resemblance (8.1–8.110)", "Adhyaya 9: Atishaya — the Figures of Exaggeration (9.1–9.55)", "Adhyaya 10: Artha-shlesha and the Mixed Figures (10.1–10.29)", "Adhyaya 11: Artha-dosha — Faults of Meaning (11.1–11.36)", "Adhyaya 12: Rasa, Nayaka and Nayika (12.1–12.47)", "Adhyaya 13: Sambhoga-shringara (13.1–13.17)", "Adhyaya 14: Vipralambha-shringara (14.1–14.38)", "Adhyaya 15: The Other Rasas (15.1–15.21)", "Adhyaya 16: Prabandha — the Kinds of Poem (16.1–16.42)"]};
  if(typeof bookIsCompleteShelf==="function"){
   var _completeRu=bookIsCompleteShelf;
   bookIsCompleteShelf=function(bk2){
    if(bk2&&bk2.id==="rudrata-kavyalankara")return true;
    return _completeRu(bk2);
   };
  }
  if(typeof bookPlateHTML==="function"){
   var _bookPlateRu=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="rudrata-kavyalankara")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Rudrata's Kavyalankara — original photograph awaited","रुद्रट का काव्यालङ्कार — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>काव्यालङ्कारः</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Rudrata is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर रुद्रट की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateRu(bk2);
   };
  }
  /* Reader: Vamana and Bhamaha cards point to Rudrata */
  try{
   [["kavyalankarasutravritti","After Vamana's sutras comes the great system: Ruyyaka's Alankarasarvasva complete in 86 sutras with vritti, Rudrata's Kavyalankara complete in sixteen adhyayas, yamaka to rasa.","वामन के सूत्रों के बाद महान् व्यवस्था आती है: रुद्रट का काव्यालङ्कार सोलह अध्यायों में संपूर्ण, यमक से रस तक।"],
    ["kavyalankara","Bhamaha's Kavyalankara now stands with its namesake: Rudrata's Kavyalankara complete, the discipline's great systematic treatise.","भामह का काव्यालङ्कार अब अपने सनाम ग्रन्थ के साथ है: रुद्रट का काव्यालङ्कार संपूर्ण, शास्त्र का महान् व्यवस्थित ग्रन्थ।"]].forEach(function(row){
    var ob=BOOKS.filter(function(x){return x.id===row[0]})[0];
    if(ob&&ob.about){
     if(ob.about.en&&ob.about.en.indexOf("Rudrata's Kavyalankara complete")<0)
      ob.about.en+=" "+row[1];
     if(ob.about.hi&&ob.about.hi.indexOf("रुद्रट का काव्यालङ्कार संपूर्ण")<0)
      ob.about.hi+=" "+row[2];
    }
   });
  }catch(e){}
  /* Search reference-jump: "Rudrata 2.1",
     "Rudrata Kavyalankara 5.15", colophons
     "1.C"-"16.C". Bare "Kavyalankara N.N" stays
     Bhamaha's. Devanagari digits accepted. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefRu=parseVerseRef;
   var COUNTS=[22,32,59,35,33,47,111,110,55,29,36,47,17,38,21,42];
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)\.(\d+|C)$/i.exec(q);
    var ref=null,sec=0,label=null,chNum=0,versePart=null;
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/rudrata|shatananda|namisadhu|रुद्रट|शतानन्द|नमिसाधु/.test(name)){
      var ch=+m[2];
      if(ch>=1&&ch<=16){
       sec=ch-1;chNum=ch;
       if(/^C$/i.test(m[3])){ref=ch+".C";versePart="C";label=T("Adhyaya ","अध्याय ")+ch+" · "+T("Colophon","पुष्पिका");}
       else{
        var v=+m[3];
        if(v<1||v>COUNTS[ch-1])return null;
        ref=ch+"."+v;versePart=v;
        label=T("Adhyaya ","अध्याय ")+ch+" · "+T("Verse ","श्लोक ")+ref;
       }
      }
     }
    }
    if(ref){
     /* verseEntry builds its title as "<book> <ch>.<verse>", so it
        must receive the adhyaya number and the verse part separately
        — passing the zero-based section index and the full reference
        produced the mislabelled "4.5.15" for verse 5.15. The section
        index is kept only for opening the reader at that adhyaya. */
     var targetRef=ref,targetSec=sec;
     return verseEntry("rudrata-kavyalankara",T("Rudrata's Kavyalankara","रुद्रट का काव्यालङ्कार"),chNum,versePart,
      label+" · "+T("Rudrata","रुद्रट"),
      function(){
       var tries=0,opened=false;
       function goRu(){
        tries++;
        var reader=document.getElementById("bookReader");
        var isOpen=!!(reader&&reader.classList.contains("open"));
        var isCur=(typeof curBook!=="undefined"&&!!curBook&&curBook.id==="rudrata-kavyalankara");
        if(isOpen&&isCur)opened=true;
        if(!isOpen||!isCur){
         /* The reader did not come up (or was closed again almost
            immediately): lazy-load the book and open it at the
            target adhyaya. Once it has been open a while, a close
            is the reader's own choice, so stop rather than reopen. */
         if(opened&&tries>12)return true;
         if(typeof ensureVerseBook==="function")ensureVerseBook("rudrata-kavyalankara");
         openBook("rudrata-kavyalankara",targetSec);
         reader=document.getElementById("bookReader");
         if(reader&&reader.classList.contains("open"))opened=true;
        }
        if(typeof UP_DATA!=="undefined"&&UP_DATA["rudrata-kavyalankara"]){
         upGoRef(targetRef);
         var el=document.getElementById("upm-"+targetRef.replace(/\./g,"-"));
         if(el&&typeof upSec!=="undefined"&&upSec===targetSec)return true;
        }
        return false;
       }
       if(goRu())return;
       var waitRu=setInterval(function(){if(goRu()||tries>80)clearInterval(waitRu)},150);
      });
    }
    return _parseVerseRefRu(raw);
   };
  }
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Rudrata 2.1")<0)
    POPULAR.splice(2,0,"Rudrata 2.1","Rudrata 5.15");
  }catch(e){}
  function ruBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Rudrata")<0)
      t=t.replace(/\s+$/,"")+" Rudrata's Kavyalankara — sixteen adhyayas from yamaka to rasa, complete — now stands beside it.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("रुद्रट")<0)
      t=t.replace(/\s+$/,"")+" रुद्रट का काव्यालङ्कार — यमक से रस तक सोलह अध्याय, संपूर्ण — अब इसके साथ है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  ruBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__ruLangWrap){
    window.__ruLangWrap=1;
    var _applyLangRu=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangRu.apply(this,arguments);
     setTimeout(ruBooksDesc,2300);setTimeout(ruBooksDesc,3300);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeRu=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="rudrata-kavyalankara")
     return '<span class="selBadge">'+(hi()?"संपूर्ण पाठ · 16 अध्याय · 734 श्लोक · अध्याय-सार अर्थ":"Complete text · 16 adhyayas · 734 verses · adhyaya-summary meaning")+"</span>";
    return _bookBadgeRu(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
