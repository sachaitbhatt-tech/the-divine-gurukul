
/* Brahmavaivarta Purana complete — tenth Mahapurana and the last
   of the eighteen, added as a new complete grantha. Complete
   Sanskrit text in thirteen lazy chunked JSON files, loaded only
   when the book opens. 276 adhyayas in four khandas (Brahma 30,
   Prakriti 67, Ganapati 46, Shri Krishna Janma 133), 20,952
   numbered verses counted adhyaya by adhyaya.
   Primary text: the open-licence Sanskrit Wikisource
   transcription (275 adhyaya pages via the Wikisource API),
   cross-checked against the four vishayanukramanika contents
   pages (156 of 240 legible index verse-counts match exactly,
   60 differ by one through numbering slips). Shri Krishna Janma
   Khanda adhyaya 7 stands empty on Wikisource, so its 133
   verses are transcribed from the printed Parimal Publications
   Sanskrit edition (vol. 2, pp. 58-67) and checked against its
   printed numbering; the contents index counts it at 132. The
   traditional 18,000 reckoning (Brahma Khanda 1.64), the
   invocation restarts in Brahma 1 and Krishna Janma 1, and the
   historical varna/jati expiation passages are disclosed in the
   book source note. With this book all eighteen Mahapuranas
   stand complete in this Granthagar.
   Typographic cover only; inside, a verified photograph of
   Radha-Krishna at Prem Mandir, Vrindavan (Wikimedia Commons,
   CC BY-SA 3.0), its panels showing Vasudeva carrying the
   newborn Krishna — for the Shri Krishna Janma Khanda.
   Improvements alongside, section by section: Search —
   Brahmavaivarta verse-jump joins Popular searches, with
   named-khanda jumps (Krishna Janma Khanda 7.74 and the like);
   Granthagar — books introduction now names the Brahmavaivarta
   and that all eighteen Mahapuranas are complete, with the live
   count; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (104
   granthas, 99 complete) and Brahmavaivarta named in the Purana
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
 if(BOOKS.filter(function(x){return x.id==="brahmavaivarta-purana"}).length)return;
 var b=bk("brahmavaivarta-purana","Itihasa & Purana","वैवर्त","#7a1f3d","Brahmavaivarta Purana","ब्रह्मवैवर्त पुराण","ब्रह्मवैवर्तपुराणम्",
  "Complete text — the Brahmavaivarta Purana, tenth of the eighteen Mahapuranas and the last of the eighteen to complete this Granthagar, now complete in all four khandas: Brahma, Goloka beyond all worlds and creation flowing from Shri Krishna; Prakriti, the Goddess fivefold as Durga, Radha, Lakshmi, Sarasvati and Savitri, with the kathas of Tulsi, Ganga and Savitri; Ganapati, Parvati's Krishna-vrata and the birth of Ganapati; and Shri Krishna Janma, Krishna's birth in Mathura and his leelas in Gokula and Vrindavana with Radha and the gopis. 276 adhyayas, 20,952 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — ब्रह्मवैवर्त पुराण, अठारह महापुराणों में दसवाँ और इस ग्रन्थागार को संपूर्ण करने वाला अठारहवाँ अन्तिम, अब चारों खण्डों सहित संपूर्ण: ब्रह्म, सब लोकों से परे गोलोक और श्रीकृष्ण से प्रवाहित सृष्टि; प्रकृति, दुर्गा, राधा, लक्ष्मी, सरस्वती और सावित्री के रूप में पञ्चधा देवी, तुलसी, गङ्गा और सावित्री की कथाओं सहित; गणपति, पार्वती का कृष्णव्रत और गणपति का जन्म; और श्रीकृष्णजन्म, मथुरा में कृष्ण का जन्म और गोकुल तथा वृन्दावन में राधा और गोपियों सहित लीलाएँ। 276 अध्याय, 20,952 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* tenth Mahapurana: sit after the Bhavishya Purana, before Linga */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="bhavishya-purana"){mi=i;break}
 if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="linga-purana"){mi=j-1;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["brahmavaivarta-purana"]=276;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["brahmavaivarta-purana"]={en:"276 adhyayas · 20,952 verses · four khandas · complete",hi:"276 अध्याय · 20,952 श्लोक · चार खण्ड · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["brahmavaivarta-purana"]=["/assets/books/6ec6b95e904347882e00.json", "/assets/books/201996bc4c7eee1fcc45.json", "/assets/books/5d6e415d8db2c3745275.json", "/assets/books/295d13f103ec5ef3b43c.json", "/assets/books/5572febd55adf0e7b659.json", "/assets/books/226593232383593053e2.json", "/assets/books/685b50fe2dd69e70812c.json", "/assets/books/de30fba48c5463646a32.json", "/assets/books/eb3bdf9f37f3a97d4ebe.json", "/assets/books/96e35d6e11d9f2b6d63e.json", "/assets/books/25e3cb187be9a3e3a297.json", "/assets/books/335369684453f5209350.json", "/assets/books/9fccc97b32d19ed33099.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["brahmavaivarta-purana"]="brahmavaivarta purana brahmavaivartapurana brahma vaivarta radha krishna goloka prakriti khanda brahma khanda ganapati khanda krishna janma khanda narada narayana tulsi ganga savitri durga lakshmi sarasvati ganesha parvati vrindavana gokula rasa";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["brahmavaivarta-purana"]={en:"Attributed to Vyasa · Sauti to the sages at Naimisharanya; Narayana to Narada in the Prakriti, Ganapati and Krishna Janma Khandas",hi:"व्यास को आरोपित · सौति नैमिषारण्य के ऋषियों को; प्रकृति, गणपति और कृष्णजन्मखण्ड में नारायण नारद को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["brahmavaivarta-purana"]={t:{en:"276 adhyayas · 20,952 verses · four khandas · complete",hi:"276 अध्याय · 20,952 श्लोक · चार खण्ड · संपूर्ण"},
   items:["1.1-30 · Brahma Khanda: Goloka, creation from Shri Krishna, Narada's births · 1,826 verses", "2.1-67 · Prakriti Khanda: The Goddess fivefold — Durga, Radha, Lakshmi, Sarasvati, Savitri · 5,210 verses", "3.1-46 · Ganapati Khanda: Parvati's vrata and the birth of Ganapati · 2,604 verses", "4.1-133 · Shri Krishna Janma Khanda: Krishna's birth and Vrindavana leelas with Radha · 11,312 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["brahmavaivarta-purana"]={src:"/assets/img/4d91b209dab038910727.webp",lic:"CC BY-SA 3.0",page:"https://commons.wikimedia.org/wiki/File:Radha_Krishna_Statues_with_Green_Illumination_at_Prem_Mandir,_Vrindavan.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["brahmavaivarta-purana"]=["brahmavaivarta-purana","Radha-Krishna at Prem Mandir, Vrindavan — the panels behind show Vasudeva carrying the newborn Krishna, for the Shri Krishna Janma Khanda","प्रेम मन्दिर, वृन्दावन में राधा-कृष्ण — पीछे के फलकों में नवजात कृष्ण को ले जाते वसुदेव, श्रीकृष्णजन्मखण्ड के लिए"];
 /* verse-jump: "Brahmavaivarta Purana 4.7.74" (khanda.adhyaya.verse),
    named khandas such as "Krishna Janma Khanda 7.74", and plain
    "Brahmavaivarta 1.64" for the Brahma Khanda; Devanagari digits
    accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefBv=parseVerseRef;
  var BV_SUBS=[["1.", 0, 1, [64, 27, 86, 29, 76, 72, 20, 68, 99, 170, 45, 45, 91, 66, 56, 88, 72, 49, 79, 67, 57, 31, 45, 47, 18, 103, 46, 73, 16, 21]], ["2.", 30, 1, [164, 90, 62, 91, 35, 123, 117, 62, 33, 178, 142, 23, 57, 65, 51, 208, 90, 84, 74, 33, 105, 44, 87, 37, 34, 72, 145, 18, 27, 218, 60, 33, 120, 99, 34, 177, 41, 63, 86, 55, 48, 99, 71, 41, 19, 140, 33, 54, 71, 43, 75, 44, 47, 179, 100, 69, 45, 105, 85, 103, 108, 42, 44, 106, 43, 33, 26]], ["3.", 97, 1, [43, 31, 37, 81, 29, 106, 130, 88, 38, 39, 34, 59, 94, 39, 43, 54, 23, 23, 48, 62, 20, 39, 43, 66, 22, 25, 67, 82, 51, 32, 56, 76, 61, 81, 138, 45, 24, 82, 23, 103, 34, 69, 42, 97, 76, 49]], ["4.", 143, 1, [65, 68, 117, 186, 125, 277, 133, 86, 80, 46, 35, 42, 246, 54, 178, 178, 263, 131, 187, 59, 233, 102, 149, 90, 158, 93, 242, 170, 53, 111, 79, 82, 76, 45, 102, 116, 54, 79, 64, 152, 145, 95, 108, 71, 83, 69, 160, 18, 17, 24, 72, 40, 54, 30, 30, 92, 38, 15, 176, 58, 57, 100, 30, 58, 38, 26, 82, 31, 91, 91, 24, 114, 103, 27, 104, 82, 76, 63, 63, 39, 67, 58, 147, 135, 212, 152, 84, 75, 20, 81, 14, 94, 100, 117, 38, 107, 64, 44, 58, 34, 41, 34, 80, 99, 81, 27, 101, 14, 50, 40, 63, 61, 55, 94, 116, 54, 20, 39, 75, 80, 54, 32, 62, 111, 54, 103, 45, 53, 111, 60, 38, 90, 74]]];
  function bvEntry(subIdx,adhStr,ver){
   var sub=BV_SUBS[subIdx];if(!sub)return null;
   var adh=parseInt(adhStr,10),idx=adh-sub[2];
   if(idx<0||idx>=sub[3].length||ver<1||ver>sub[3][idx])return null;
   var vref=sub[0]+adhStr+"."+ver,sec=sub[1]+idx;
   return verseEntry("brahmavaivarta-purana",T("Brahmavaivarta Purana","ब्रह्मवैवर्त पुराण"),adh,ver,
    T("Brahmavaivarta Purana ","ब्रह्मवैवर्त पुराण ")+vref+" · "+T("Adhyaya ","अध्याय ")+adhStr+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("brahmavaivarta-purana",sec);
     var tries=0,waitBv=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["brahmavaivarta-purana"]){clearInterval(waitBv);upGoRef(vref)}
      else if(tries>240)clearInterval(waitBv)},150)});
  }
  function bvByPrefix(prefix,adhStr,ver){
   for(var i=0;i<BV_SUBS.length;i++){
    if(BV_SUBS[i][0]!==prefix)continue;
    var e=bvEntry(i,adhStr,ver);if(e)return e;
   }
   return null;
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d+(?:[.:]\d+){1,3})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var parts=m[2].split(/[.:]/),e=null;
    if(/(^|\s)(brahmavaivarta|brahma\s*vaivarta)(\s|$)|ब्रह्मवैवर्त/.test(name)){
     if(parts.length===3)e=bvByPrefix(parts[0]+".",parts[1],+parts[2]);
     else if(parts.length===2)e=bvEntry(0,parts[0],+parts[1]);
     if(e)return e;
    }
    if(/krishna\s*janma|कृष्णजन्म/.test(name)&&parts.length===2){
     e=bvEntry(3,parts[0],+parts[1]);if(e)return e;
    }
    if(/prakriti\s*khanda|प्रकृतिखण्ड/.test(name)&&parts.length===2){
     e=bvEntry(1,parts[0],+parts[1]);if(e)return e;
    }
    if(/ganapati\s*khanda|गणपतिखण्ड/.test(name)&&parts.length===2){
     e=bvEntry(2,parts[0],+parts[1]);if(e)return e;
    }
    if(/brahma\s*khanda|ब्रह्मखण्ड/.test(name)&&parts.length===2){
     e=bvEntry(0,parts[0],+parts[1]);if(e)return e;
    }
   }
   return _parseVerseRefBv(raw);
  };
 }
 /* Search: Brahmavaivarta verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Brahmavaivarta Purana 4.7.74")<0)
   POPULAR.splice(2,0,"Brahmavaivarta Purana 4.7.74","Krishna Janma Khanda 7.74");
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
 /* Granthagar introduction: live count + all eighteen Mahapuranas complete */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Garuda, Brahmanda, Padma, Skanda and Bhavishya Puranas complete","Garuda, Brahmanda, Padma, Skanda, Bhavishya and Brahmavaivarta Puranas complete — all eighteen Mahapuranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("गरुड, ब्रह्माण्ड, पद्म, स्कन्द और भविष्य पुराण","गरुड, ब्रह्माण्ड, पद्म, स्कन्द, भविष्य और ब्रह्मवैवर्त पुराण — अठारहों महापुराण संपूर्ण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeBv=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="brahmavaivarta-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 20,952 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 20,952 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeBv(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
