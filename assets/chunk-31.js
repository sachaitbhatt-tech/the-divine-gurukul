
/* Bhavishya Purana complete — ninth Mahapurana, added as a new
   complete grantha. Complete Sanskrit text in sixteen lazy chunked
   JSON files, loaded only when the book opens. 585 adhyayas in
   four parvas (Brahma 216, Madhyama 61 in three bhagas,
   Pratisarga 100 in four khandas, Uttara 208), 26,323 numbered
   verses counted adhyaya by adhyaya.
   Primary text: the open-licence Sanskrit Wikisource transcription
   (OCR, by its own pages, from the Nag Publishers and Hindi
   Sahitya Sammelan printed editions), cross-checked against the
   nine vishayanukramanika contents pages (469 of 558 legible
   index verse-counts match exactly, 50 differ by one through
   numbering slips); the four-parva recension against the older
   five-parva scheme the text names, the traditional 14,500 and
   the colophons' 50,000 reckonings, the invocation restart in
   Brahma 1, the unnumbered closing stretch of Uttara 94 and the
   Pratisarga later-history reading are disclosed in the book
   source note. Brahmavaivarta Purana is not yet in this
   Granthagar, so no claim is made that all eighteen Mahapuranas
   are complete here — seventeen of the eighteen now stand
   complete.
   Typographic cover only; inside, a verified photograph of a
   chariot wheel of the Konark Sun Temple, Odisha (Wikimedia
   Commons, CC BY-SA 4.0) — Surya's chariot temple, for the
   Brahma Parva's Saptami-kalpa and Samba's Surya worship.
   Improvements alongside, section by section: Search — Bhavishya
   verse-jump joins Popular searches, with named-parva jumps
   (Uttara Parva 208.34 and the like); Granthagar — books
   introduction now names the Bhavishya among the complete
   Mahapuranas with the live count; Home/SEO — meta, Open Graph,
   Twitter and structured-data counts corrected to the live shelf
   (103 granthas, 98 complete) and Bhavishya named in the Purana
   list; Downloads and pricing need no change: the generic
   book-style PDF + Text download (no HTML) in every site
   language, part-wise for large books and counting as one
   download, with auto-detected rupee/dollar pricing and no
   toggle, covers this book and was verified for it in this
   build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="bhavishya-purana"}).length)return;
 var b=bk("bhavishya-purana","Itihasa & Purana","भविष्य","#8a3b12","Bhavishya Purana","भविष्य पुराण","भविष्यपुराणम्",
  "Complete text — the Bhavishya Purana, ninth of the eighteen Mahapuranas and the Purana of the age to come, now complete in this Granthagar in all four parvas: Brahma, Sumantu teaching King Satanika creation, dharma and the tithi-kalpas, and above all the worship of Surya — the Saptami-kalpa, Samba's healing and the Magha brahmanas; Madhyama, the consecration (pratishtha) of images, temples, wells, gardens and trees; Pratisarga, the foretold history of the ages — the royal lines from Krita to Kali, Vikrama, Prithviraja and the later kings as the later text records them; and Uttara, Krishna teaching Yudhishthira the vratas of every tithi and month. 585 adhyayas, 26,323 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — भविष्य पुराण, अठारह महापुराणों में नवाँ और आने वाले युग का पुराण, अब इस ग्रन्थागार में चारों पर्वों सहित संपूर्ण: ब्राह्म, सुमन्तु का राजा शतानीक को सृष्टि, धर्म और तिथि-कल्पों का उपदेश, और सबसे बढ़कर सूर्य-पूजा — सप्तमीकल्प, साम्ब की आरोग्यता और मग ब्राह्मण; मध्यम, प्रतिमा, मन्दिर, कूप, उद्यान और वृक्षों की प्रतिष्ठा; प्रतिसर्ग, युगों का भावी इतिहास — कृत से कलि तक के राजवंश, विक्रम, पृथ्वीराज और उत्तरकालीन राजा, जैसा उत्तरकालीन पाठ दर्ज करता है; और उत्तर, श्रीकृष्ण का युधिष्ठिर को प्रत्येक तिथि और मास के व्रतों का उपदेश। 585 अध्याय, 26,323 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* ninth Mahapurana: sit after the Agni Purana, before Linga
    (Brahmavaivarta, the tenth, is not yet added) */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="agni-purana"){mi=i;break}
 if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="linga-purana"){mi=j-1;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["bhavishya-purana"]=585;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["bhavishya-purana"]={en:"585 adhyayas · 26,323 verses · four parvas · complete",hi:"585 अध्याय · 26,323 श्लोक · चार पर्व · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["bhavishya-purana"]=["/assets/books/9ec5138c8bb1edab0323.json", "/assets/books/84608192ab22cf7431e1.json", "/assets/books/792d974f0dc8f3494e57.json", "/assets/books/b4d7e2336f22e3fc1473.json", "/assets/books/f2dc3f8d607903c39c99.json", "/assets/books/8414a12bb46fab8edd81.json", "/assets/books/590235df0dcbfddb121c.json", "/assets/books/8a544e8b9754ee739ee4.json", "/assets/books/785633794b400945c0d4.json", "/assets/books/07a244a4ae091bc8c29b.json", "/assets/books/9ac2b14fb2abda9c4531.json", "/assets/books/717a52630779880f2ebd.json", "/assets/books/3c01cd049e6b49c28fd0.json", "/assets/books/13b0033fed74ee10995e.json", "/assets/books/ec994cab3e0d7fae6259.json", "/assets/books/30cfa68e460f3803f5eb.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["bhavishya-purana"]="bhavishya purana bhavishyapurana future prophecy brahma parva madhyama parva pratisarga parva uttara parva sumantu satanika surya saptami kalpa samba magha brahmana saura dharma konark pratishtha consecration temple image vikrama prithviraja satyanarayana vetala ananta vrata krishna yudhishthira tithi vrata kali yuga";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["bhavishya-purana"]={en:"Attributed to Vyasa · Sumantu to King Satanika; Krishna to Yudhishthira in the Uttara Parva",hi:"व्यास को आरोपित · सुमन्तु राजा शतानीक को; उत्तरपर्व में श्रीकृष्ण युधिष्ठिर को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["bhavishya-purana"]={t:{en:"585 adhyayas · 26,323 verses · four parvas · complete",hi:"585 अध्याय · 26,323 श्लोक · चार पर्व · संपूर्ण"},
   items:["1.1-216 · Brahma Parva: Sumantu teaches Satanika — creation, dharma, tithi-kalpas and the worship of Surya · 8,925 verses", "2.1.1-21 · Madhyama Parva, Bhaga 1: The worlds, image-making and consecration · 896 verses", "2.2.1-20 · Madhyama Parva, Bhaga 2: Pratishtha rites, homa and mandapas · 1,472 verses", "2.3.1-20 · Madhyama Parva, Bhaga 3: Consecration of wells, ponds, gardens and trees · 570 verses", "3.1.1-7 · Pratisarga Parva, Khanda 1: The foretold kings of Krita and Treta · 405 verses", "3.2.1-35 · Pratisarga Parva, Khanda 2: Dvapara and Kali royal lines, Vetala tales, Satyanarayana · 1,117 verses", "3.3.1-32 · Pratisarga Parva, Khanda 3: Vikrama, Prithviraja and the Kali-age history · 2,378 verses", "3.4.1-26 · Pratisarga Parva, Khanda 4: Later kings, acharyas and the state of dharma · 2,107 verses", "4.1-208 · Uttara Parva: Krishna teaches Yudhishthira the tithi and month vratas · 8,453 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["bhavishya-purana"]={src:"/assets/img/51981070fe94d8d01316.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Wheel_engraved_in_the_13th_century_built_Konark_Sun_Temple_in_Orissa,_India.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["bhavishya-purana"]=["bhavishya-purana","Chariot wheel of the Konark Sun Temple, Odisha — Surya's chariot temple, for the Brahma Parva's Saptami-kalpa and Samba's worship of Surya","कोणार्क सूर्य मन्दिर, ओडिशा का रथ-चक्र — सूर्य का रथ-मन्दिर, ब्राह्मपर्व के सप्तमीकल्प और साम्ब की सूर्य-पूजा के लिए"];
 /* verse-jump: "Bhavishya Purana 1.1.1" (parva.adhyaya.verse;
    Madhyama and Pratisarga take bhaga/khanda: "Bhavishya
    3.3.1.34"), named parvas such as "Uttara Parva 208.34" and
    "Pratisarga 3.1.34" (khanda.adhyaya.verse), and plain
    "Bhavishya 1.106" for the Brahma Parva; Devanagari digits
    accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefBh=parseVerseRef;
  var BH_SUBS=[["1.", 0, 1, [106, 173, 95, 222, 111, 44, 68, 72, 17, 22, 21, 57, 66, 32, 32, 63, 117, 28, 91, 33, 34, 51, 31, 42, 39, 85, 29, 44, 34, 10, 61, 58, 51, 30, 59, 64, 3, 5, 13, 47, 57, 32, 52, 33, 6, 12, 72, 45, 37, 42, 16, 61, 51, 16, 98, 52, 32, 48, 26, 22, 28, 39, 42, 63, 34, 85, 32, 42, 24, 22, 16, 20, 51, 28, 19, 20, 21, 83, 82, 36, 18, 24, 8, 5, 8, 17, 6, 6, 8, 6, 6, 18, 75, 66, 10, 32, 28, 19, 7, 16, 25, 78, 54, 24, 29, 14, 25, 12, 14, 8, 8, 17, 32, 13, 37, 128, 82, 54, 26, 67, 28, 9, 83, 39, 71, 38, 36, 13, 18, 63, 43, 32, 23, 27, 67, 80, 13, 84, 94, 50, 17, 29, 57, 25, 28, 28, 38, 30, 60, 24, 32, 18, 109, 42, 68, 30, 52, 47, 25, 52, 9, 55, 87, 103, 45, 18, 17, 40, 20, 6, 50, 55, 24, 40, 50, 8, 25, 48, 44, 62, 43, 78, 31, 59, 28, 53, 89, 24, 60, 21, 29, 33, 21, 20, 26, 57, 25, 30, 32, 22, 27, 17, 18, 29, 21, 47, 26, 33, 16, 84, 48, 29, 4, 47, 6, 177]], ["2.1.", 216, 1, [39, 27, 26, 44, 91, 26, 125, 46, 90, 90, 10, 28, 41, 21, 34, 24, 16, 23, 18, 43, 34]], ["2.2.", 237, 1, [21, 110, 40, 45, 26, 56, 59, 137, 23, 112, 163, 31, 84, 21, 9, 31, 48, 19, 297, 140]], ["2.3.", 257, 1, [50, 74, 10, 36, 33, 7, 5, 13, 4, 19, 4, 15, 17, 6, 18, 23, 18, 10, 29, 179]], ["3.1.", 277, 1, [61, 72, 96, 60, 41, 49, 26]], ["3.2.", 284, 1, [64, 37, 25, 64, 34, 28, 18, 30, 28, 33, 34, 19, 43, 48, 44, 30, 20, 36, 15, 16, 20, 38, 18, 38, 44, 22, 28, 48, 70, 33, 15, 22, 25, 14, 16]], ["3.3.", 319, 1, [34, 33, 32, 31, 38, 62, 41, 33, 49, 62, 60, 139, 128, 17, 12, 74, 69, 29, 57, 53, 105, 70, 140, 104, 61, 105, 77, 78, 59, 94, 186, 246]], ["3.4.", 351, 1, [46, 28, 79, 40, 34, 64, 85, 125, 66, 81, 71, 104, 53, 119, 73, 81, 88, 56, 64, 91, 80, 97, 140, 81, 222, 39]], ["4.", 377, 1, [30, 51, 107, 135, 83, 209, 31, 24, 16, 9, 23, 38, 99, 29, 23, 16, 14, 36, 16, 28, 44, 36, 28, 36, 44, 68, 27, 58, 77, 19, 62, 30, 13, 10, 20, 61, 58, 16, 15, 15, 18, 29, 30, 9, 5, 43, 25, 16, 18, 11, 14, 40, 48, 60, 69, 23, 30, 71, 23, 10, 57, 17, 32, 46, 49, 27, 16, 25, 90, 66, 46, 52, 21, 72, 71, 66, 11, 14, 25, 30, 13, 71, 147, 56, 54, 37, 17, 9, 51, 49, 12, 15, 77, 88, 46, 14, 33, 26, 67, 22, 32, 91, 45, 26, 23, 67, 69, 42, 35, 34, 63, 1, 43, 50, 23, 17, 45, 83, 10, 15, 187, 35, 33, 32, 20, 48, 91, 45, 13, 69, 22, 51, 59, 70, 36, 42, 23, 115, 43, 73, 121, 80, 46, 27, 23, 60, 87, 11, 9, 17, 39, 42, 72, 19, 23, 27, 18, 14, 45, 16, 77, 21, 22, 42, 33, 29, 38, 45, 75, 32, 23, 26, 12, 29, 98, 69, 46, 43, 19, 49, 27, 19, 17, 23, 17, 14, 14, 21, 13, 28, 68, 39, 66, 22, 48, 11, 26, 9, 26, 10, 13, 13, 11, 38, 153, 30, 15, 34]]];
  function bhEntry(subIdx,adhStr,ver){
   var sub=BH_SUBS[subIdx];if(!sub)return null;
   var adh=parseInt(adhStr,10),idx=adh-sub[2];
   if(idx<0||idx>=sub[3].length||ver<1||ver>sub[3][idx])return null;
   var vref=sub[0]+adhStr+"."+ver,sec=sub[1]+idx;
   return verseEntry("bhavishya-purana",T("Bhavishya Purana","भविष्य पुराण"),adh,ver,
    T("Bhavishya Purana ","भविष्य पुराण ")+vref+" · "+T("Adhyaya ","अध्याय ")+adhStr+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("bhavishya-purana",sec);
     var tries=0,waitBh=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["bhavishya-purana"]){clearInterval(waitBh);upGoRef(vref)}
      else if(tries>240)clearInterval(waitBh)},150)});
  }
  function bhByPrefix(prefix,adhStr,ver){
   for(var i=0;i<BH_SUBS.length;i++){
    if(BH_SUBS[i][0]!==prefix)continue;
    var e=bhEntry(i,adhStr,ver);if(e)return e;
   }
   return null;
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d+(?:[.:]\d+){1,3})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var parts=m[2].split(/[.:]/),e=null;
    if(/(^|\s)(bhavishya|bhavishy)(\s|$)|भविष्य/.test(name)){
     if(parts.length===4)e=bhByPrefix(parts[0]+"."+parts[1]+".",parts[2],+parts[3]);
     else if(parts.length===3)e=bhByPrefix(parts[0]+".",parts[1],+parts[2]);
     else if(parts.length===2)e=bhEntry(0,parts[0],+parts[1]);
     if(e)return e;
    }
    if(/brahma\s*parva|ब्राह्मपर्व/.test(name)&&parts.length===2){
     e=bhEntry(0,parts[0],+parts[1]);if(e)return e;
    }
    if(/uttara\s*parva|उत्तरपर्व/.test(name)&&parts.length===2){
     e=bhEntry(8,parts[0],+parts[1]);if(e)return e;
    }
    if(/madhyama|मध्यम/.test(name)){
     if(parts.length===3)e=bhByPrefix("2."+parts[0]+".",parts[1],+parts[2]);
     else if(parts.length===2)for(var si=1;si<=3&&!e;si++)e=bhEntry(si,parts[0],+parts[1]);
     if(e)return e;
    }
    if(/pratisarga|प्रतिसर्ग/.test(name)){
     if(parts.length===3)e=bhByPrefix("3."+parts[0]+".",parts[1],+parts[2]);
     else if(parts.length===2)for(var sj=4;sj<=7&&!e;sj++)e=bhEntry(sj,parts[0],+parts[1]);
     if(e)return e;
    }
   }
   return _parseVerseRefBh(raw);
  };
 }
 /* Search: Bhavishya verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Bhavishya Purana 1.1.1")<0)
   POPULAR.splice(2,0,"Bhavishya Purana 1.1.1","Uttara Parva 208.34");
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
 /* Granthagar introduction: live count + complete Mahapuranas incl. Bhavishya */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Garuda, Brahmanda, Padma and Skanda Puranas complete","Garuda, Brahmanda, Padma, Skanda and Bhavishya Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("गरुड, ब्रह्माण्ड, पद्म और स्कन्द पुराण","गरुड, ब्रह्माण्ड, पद्म, स्कन्द और भविष्य पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeBh=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="bhavishya-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 26,323 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 26,323 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeBh(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
