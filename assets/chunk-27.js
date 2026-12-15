
/* Garuda Purana complete — seventeenth Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in eighteen lazy chunked JSON files,
   loaded only when the book opens. 318 adhyayas in three kandas
   (Achara 240, Preta/Dharma 49, Brahma/Moksha 29), 12,002 numbered
   verses counted gapless. Primary text: the open-licence Sanskrit
   Wikisource transcription, cross-checked adhyaya by adhyaya against
   the GRETIL e-text (Bombay Venkatesvara Steam Press edition) and the
   Purana's own vishayanukramanika. The traditional 19,000 reckoning,
   the duplicated adhyaya 210 on the 209 page, the Brahma-gita/Gita-sara
   both numbered 239, and a Hindi editorial paragraph before Brahma
   1.1 are disclosed in the book source note. Typographic cover only;
   inside, a verified photograph of the Garuda statue at Chennakesava
   Temple, Belur, Karnataka (Wikimedia Commons, CC BY-SA 2.0) — Garuda
   hears this Purana from Krishna in the Preta and Brahma kandas and
   taught it to Kashyapa.
   Improvements alongside, section by section: Search — Garuda
   verse-jump joins Popular searches; Granthagar — books introduction
   now names the Garuda among the complete Mahapuranas with the live
   count; Home/SEO — meta, Open Graph, Twitter and structured-data
   counts corrected to the live shelf and Garuda named in the Purana
   list. Downloads and pricing need no change: the generic lazy-book
   path already gives book-style PDF + Text in every site language
   (no HTML) and auto-detected ₹/$ pricing with no toggle, verified
   for this book in this build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="garuda-purana"}).length)return;
 var b=bk("garuda-purana","Itihasa & Purana","गरुड","#7a3b12","Garuda Purana","गरुड पुराण","गरुडपुराणम्",
  "Complete text — the Garuda Purana, seventeenth of the eighteen Mahapuranas, now complete in this Granthagar in its three kandas: Achara-kanda, Vishnu teaching Rudra creation, the avataras, puja, diksha, the Vishnu-sahasranama, mantra and poison lore, vastu and pratishtha, varnashrama, bhuvanakośa, jyotisha, samudrika, ratna-pariksha, tirthas and Gaya-mahatmya, Yajnavalkya and Parashara dharma, Brihaspati niti, the vratas, Surya and Chandra vamshas, Ramayana, Harivamsha and Bharata in brief, Dhanvantari's nidana and chikitsa, vyakarana, chhandas, sadachara, shraddha, ashtanga yoga, bhakti, stotras and Gita-sara; Preta-kanda, Krishna answering Garuda on aurdha-daihika rites, naraka, vrishotsarga, shraddha, Yama-loka, pretas and their release, dana and moksha upaya; and Brahma-kanda, sattvika Puranas, taratamya, creation, Vishnu and Lakshmi avataras, Venkatachala yatra and tattva-rahasya. 318 adhyayas, 12,002 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — गरुड पुराण, अठारह महापुराणों में सत्रहवाँ, अब इस ग्रन्थागार में अपने तीन काण्डों सहित संपूर्ण: आचारकाण्ड, विष्णु रुद्र को सृष्टि, अवतार, पूजा, दीक्षा, विष्णुसहस्रनाम, मन्त्र व विषविद्या, वास्तु व प्रतिष्ठा, वर्णाश्रम, भुवनकोश, ज्योतिष, सामुद्रिक, रत्नपरीक्षा, तीर्थ व गयामाहात्म्य, याज्ञवल्क्य व पराशर धर्म, बृहस्पति नीति, व्रत, सूर्य व चन्द्र वंश, रामायण, हरिवंश व भारत संक्षेप में, धन्वन्तरि निदान व चिकित्सा, व्याकरण, छन्द, सदाचार, श्राद्ध, अष्टाङ्गयोग, भक्ति, स्तोत्र व गीतासार कहते हैं; प्रेतकाण्ड, कृष्ण गरुड को और्ध्वदैहिक, नरक, वृषोत्सर्ग, श्राद्ध, यमलोक, प्रेत व उनकी मुक्ति, दान व मोक्षोपाय कहते हैं; और ब्रह्मकाण्ड, सात्त्विक पुराण, तारतम्य, सृष्टि, विष्णु व लक्ष्मी अवतार, वेङ्कटाचल यात्रा व तत्त्व रहस्य। 318 अध्याय, 12,002 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* seventeenth Mahapurana: sit after the Matsya Purana, the latest
    Mahapurana here (Skanda, Bhavishya, Brahmavaivarta not yet added) */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="matsya-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["garuda-purana"]=318;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["garuda-purana"]={en:"318 adhyayas · 12,002 verses · Achara, Preta and Brahma kandas · complete",hi:"318 अध्याय · 12,002 श्लोक · आचार, प्रेत व ब्रह्म काण्ड · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["garuda-purana"]=["/assets/books/b6235a6a69f781cef5e2.json","/assets/books/8c9381ef7ececcf8d874.json","/assets/books/b161de9551fea216765b.json","/assets/books/7ffabb87b747f8fc5332.json","/assets/books/628312a6b48a49b24ced.json","/assets/books/72a75c958b18df983f87.json","/assets/books/f69ec17600d0247787bf.json","/assets/books/f62cd3ffd7af70c88ac5.json","/assets/books/d5f870de4ab17b9b30af.json","/assets/books/15254e75b4d0b7596d69.json","/assets/books/9fdca92f5ca06933772b.json","/assets/books/aa5bcd3050fe874fcb46.json","/assets/books/89b582b4856c05079d78.json","/assets/books/89b617dee722d5f05256.json","/assets/books/35f71c3ba1182ca2ee70.json","/assets/books/6b76080e65b24f8c04c7.json","/assets/books/12cdb26904a222224420.json","/assets/books/b9eff8eb1b40d79caa4e.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["garuda-purana"]="garuda purana garudapurana garuda kashyapa vishnu rudra suta naimisha shaunaka achara kanda preta kanda dharma kanda brahma kanda moksha kanda preta kalpa aurdha daihika shraddha pinda vrishotsarga naraka yama loka vaitarani sapindikarana dana godana sahasranama panjara hayagriva sudarshana gayatri sandhya shalagrama vastu pratishtha varnashrama bhuvanakosha jyotisha samudrika svarodaya ratna pariksha vajra mukta padmaraga marakata indranila vaidurya pushparaga karketana bhishma pulaka rudhiraksha sphatika vidruma tirtha gaya mahatmya manvantara ruchi pitri pramlocha dhyana yajnavalkya parashara brihaspati niti shaunaka vrata ekadashi shivaratri surya vamsha chandra vamsha dashavatara ramayana harivamsha bharata dhanvantari sushruta nidana jvara raktapitta kasa shvasa hikka yakshma arochaka amlapitta madatyaya arsha atisara grahani mutraghata prameha vidradhi gulma udara pandu shotha visarpa kushtha krimi vatavyadhi vatarakta chikitsa anupana brahmi ghrita narayana taila kavacha vidya garuda mantra nitya klinna chudamani vayu jaya gaja ashva ayurveda aushadhi vyakarana chhandas pingala sadachara snana tarpana vaishvadeva parvana sapindikarana dharma sara prayashchitta yuga dharma pralaya karma vipaka ashtanga yoga bhakti nrisimha stotra kulamrita mrityu ashtaka achyuta brahma vijnana atma jnana gita sara brahma gita taratamya sattvika purana lakshmi avatara bharati draupadi nila bhadra mitravinda kalindi lakshmana jambavati venkatachala venkatesha svami pushkarini jaigishavya tattva rahasya";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["garuda-purana"]={en:"Attributed to Vyasa · Vishnu to Rudra · Krishna to Garuda · Suta to the rishis at Naimisha",hi:"व्यास को आरोपित · विष्णु से रुद्र को · कृष्ण से गरुड को · सूत से नैमिष के ऋषियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["garuda-purana"]={t:{en:"318 adhyayas · 12,002 verses · complete",hi:"318 अध्याय · 12,002 श्लोक · संपूर्ण"},
   items:["1.1-1.6 · Avataras, creation, vamshas · 253 verses","1.7-1.45 · Puja, diksha, stotras, mantra and poison lore · 900 verses","1.46-1.53 · Vastu, pratishtha, varnashrama, dana, prayashchitta, nidhis · 387 verses","1.54-1.58 · Bhuvanakośa: dvipas, patalas, Surya chariot · 100 verses","1.59-1.67 · Jyotisha, samudrika, svarodaya · 332 verses","1.68-1.80 · Ratna-pariksha: diamond to coral · 231 verses","1.81-1.90 · Tirthas, Gaya-mahatmya, manvantaras, Ruchi · 421 verses","1.91-1.106 · Hari-dhyana, Yajnavalkya and Parashara dharma · 413 verses","1.107-1.115 · Brihaspati and Shaunaka niti-sara · 431 verses","1.116-1.137 · Vratas of tithi, weekday and nakshatra · 298 verses","1.138-1.145 · Surya and Chandra vamshas, avataras, Ramayana, Harivamsha, Bharata · 328 verses","1.146-1.167 · Dhanvantari nidana: jvara to vatarakta · 780 verses","1.168-1.204 · Chikitsa, yogas, kavacha, vidyas, gaja-ashva ayurveda, aushadhi names · 1,176 verses","1.205-1.212 · Vyakarana and chhandas · 139 verses","1.213-1.240 · Sadachara, snana, shraddha, dharma-sara, yoga, bhakti, stotras, Gita-sara, mahatmya · 937 verses","2.1-2.10 · Preta-kalpa begins, aurdha-daihika, naraka, vrishotsarga, five pretas · 1,057 verses","2.11-2.22 · Gati, Yama-loka, preta dwellings and release · 524 verses","2.23-2.35 · Preta marks, antyeshti, sapindikarana, danas, jiva origin · 764 verses","2.36-2.49 · Anashana, udakumbha, moksha-puri, sutaka, durmarana, Vaitarani, moksha upaya · 552 verses","3.1-3.13 · Sattvika Puranas, taratamya, creation, Brahma praise · 800 verses","3.14-3.22 · Sara-asara, Vishnu and Lakshmi avataras, Bharati, Nila, Bhadra, Kalindi, Lakshmana · 550 verses","3.23-3.29 · Jambavati, Venkatachala yatra, taratamya, tattva-rahasya · 629 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["garuda-purana"]={src:"/assets/img/d38af1e3e5b4213d1f50.webp",lic:"CC BY-SA 2.0",page:"https://commons.wikimedia.org/wiki/File:Garuda_Chennakesava_Temple.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["garuda-purana"]=["garuda-purana","Garuda statue at Chennakesava Temple, Belur, Karnataka — Garuda, Vishnu's vahana, hears this Purana from Krishna in the Preta-kanda (2.1) and Brahma-kanda and taught it to Kashyapa (1.2-1.3)","चेन्नकेशव मन्दिर, बेलूर, कर्नाटक में गरुड मूर्ति — विष्णु-वाहन गरुड प्रेतकाण्ड (2.1) और ब्रह्मकाण्ड में कृष्ण से यह पुराण सुनते हैं और कश्यप को कहते हैं (1.2-1.3)"];
 /* verse-jump: "Garuda Purana 1.1.1", "Garuda 2.1.1", "Garuda 3.29.71",
    plain "Garuda 15.1" defaults to Achara-kanda; Devanagari digits
    accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefGp=parseVerseRef;
  var GP_COUNTS=[[36, 59, 9, 38, 38, 73, 11, 16, 12, 6, 44, 17, 14, 12, 160, 19, 9, 20, 34, 21, 7, 17, 59, 10, 5, 4, 1, 13, 7, 20, 32, 42, 16, 57, 11, 18, 9, 16, 22, 19, 3, 25, 43, 15, 34, 38, 47, 101, 40, 86, 34, 27, 14, 18, 20, 21, 10, 31, 49, 23, 18, 19, 20, 16, 121, 23, 43, 52, 44, 34, 29, 19, 19, 5, 7, 8, 4, 3, 3, 4, 31, 19, 78, 48, 23, 40, 64, 28, 83, 7, 18, 19, 13, 32, 33, 73, 10, 20, 45, 17, 12, 7, 5, 9, 73, 27, 39, 29, 54, 30, 33, 25, 63, 75, 83, 8, 15, 5, 6, 11, 9, 7, 15, 23, 7, 7, 20, 20, 32, 8, 21, 21, 18, 7, 7, 12, 19, 60, 78, 41, 16, 28, 51, 11, 43, 24, 86, 17, 21, 18, 15, 27, 10, 20, 35, 59, 29, 40, 39, 62, 45, 40, 24, 41, 14, 53, 61, 55, 65, 78, 71, 43, 33, 24, 18, 18, 89, 28, 11, 12, 11, 28, 19, 37, 37, 15, 14, 12, 16, 32, 24, 48, 17, 29, 6, 16, 55, 10, 35, 9, 39, 28, 8, 86, 26, 27, 5, 18, 41, 7, 10, 5, 159, 41, 8, 2, 13, 34, 8, 10, 24, 66, 37, 12, 37, 40, 38, 20, 9, 54, 25, 24, 11, 66, 55, 41, 12, 12, 36, 43], [71, 92, 106, 185, 154, 144, 102, 33, 74, 96, 11, 33, 25, 59, 95, 53, 26, 42, 21, 47, 34, 78, 15, 46, 45, 67, 66, 34, 33, 53, 43, 130, 40, 146, 46, 37, 16, 40, 21, 66, 13, 22, 5, 29, 34, 37, 52, 44, 136], [91, 70, 58, 77, 58, 60, 74, 17, 27, 57, 48, 110, 53, 49, 30, 102, 48, 78, 75, 50, 33, 85, 48, 126, 60, 135, 40, 149, 71]];
  var GP_OFFSET=[0,240,289];
  var GP_KANDA=[[T("Achara-kanda","आचारकाण्ड")],[T("Preta-kanda","प्रेतकाण्ड")],[T("Brahma-kanda","ब्रह्मकाण्ड")]];
  function gpEntry(part,adh,ver){
   if(part<1||part>3||adh<1||adh>GP_COUNTS[part-1].length||ver<1||ver>GP_COUNTS[part-1][adh-1])return null;
   var vref=part+"."+adh+"."+ver;
   var sec=GP_OFFSET[part-1]+adh-1;
   return verseEntry("garuda-purana",T("Garuda Purana","गरुड पुराण"),adh,ver,
    GP_KANDA[part-1][0]+" · "+T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("garuda-purana",sec);
     var tries=0,waitGp=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["garuda-purana"]){clearInterval(waitGp);upGoRef(vref)}
      else if(tries>80)clearInterval(waitGp)},150)});
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m3=/^(.+?)\s+(\d{1})[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m3){
    var name3=(typeof fold==="function")?fold(m3[1].trim()):m3[1].toLowerCase();
    if(/(^|\s)(garuda|garud|tarkshya|vainateya)(\s|$)|गरुड|तार्क्ष्य|वैनतेय/.test(name3)){
     var e3=gpEntry(+m3[2],+m3[3],+m3[4]);
     if(e3)return e3;
    }
   }
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/preta\s*kalpa|प्रेतकल्प/.test(name)){
     var ep=gpEntry(2,adh,ver);
     if(ep)return ep;
    }
    if(/(^|\s)(garuda|garud|tarkshya|vainateya)(\s|$)|गरुड|तार्क्ष्य|वैनतेय/.test(name)){
     var e=gpEntry(1,adh,ver);
     if(e)return e;
    }
   }
   return _parseVerseRefGp(raw);
  };
 }
 /* Search: Garuda verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Garuda Purana 2.1.1")<0)
   POPULAR.splice(2,0,"Garuda Purana 2.1.1","Garuda Purana 1.15.1");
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
 /* Granthagar introduction: live count + complete Mahapuranas incl. Garuda */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Varaha, Vamana, Kurma and Matsya Puranas complete","Varaha, Vamana, Kurma, Matsya and Garuda Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("वराह, वामन, कूर्म और मत्स्य पुराण","वराह, वामन, कूर्म, मत्स्य और गरुड पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeGp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="garuda-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 12,002 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 12,002 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeGp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
