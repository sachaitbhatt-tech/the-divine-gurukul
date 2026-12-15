
/* Brahmanda Purana complete — eighteenth and last Mahapurana, added as a
   new complete grantha. Complete Sanskrit text in twenty lazy chunked
   JSON files, loaded only when the book opens. 156 adhyayas in three
   bhagas (Purvabhaga 38: Prakriya-pada 1-5, Anushanga-pada 6-38;
   Madhyabhaga 74: Upodghata-pada; Uttarabhaga 44: Upasamhara-pada,
   5-44 the Lalitopakhayana), 13,801 numbered verses counted gapless.
   Primary text: the open-licence Sanskrit Wikisource transcription,
   cross-checked adhyaya by adhyaya against the GRETIL e-text (Bombay
   Venkatesvara Steam Press edition). The traditional 12,000 reckoning,
   the scrambled digits in Uttarabhaga 44, fused verses split, and
   Madhyabhaga 70.3-49 (unavailable in GRETIL, present in Wikisource)
   are disclosed in the book source note. Typographic cover only;
   inside, a verified photograph of the Kamakshi Amman Temple,
   Kanchipuram (Wikimedia Commons, CC BY 4.0) — Lalita as Kamakshi of
   the Kamakoshtha-pitha is praised in Uttarabhaga 40 of the
   Lalitopakhayana.
   Improvements alongside, section by section: Search — Brahmanda
   verse-jump joins Popular searches; Granthagar — books introduction
   now names the Brahmanda among the complete Mahapuranas with the
   live count; Home/SEO — meta, Open Graph, Twitter and structured-data
   counts corrected to the live shelf (100 granthas, 95 complete) and
   Brahmanda named in the Purana list. Downloads and pricing need no
   change: the generic lazy-book path already gives book-style PDF +
   Text in every site language (no HTML) and auto-detected rupee/dollar
   pricing with no toggle, verified for this book in this build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="brahmanda-purana"}).length)return;
 var b=bk("brahmanda-purana","Itihasa & Purana","ब्रह्माण्ड","#5b2a6e","Brahmanda Purana","ब्रह्माण्ड पुराण","ब्रह्माण्डपुराणम्",
  "Complete text — the Brahmanda Purana, eighteenth and last of the eighteen Mahapuranas, now complete in this Granthagar in its three bhagas: Purvabhaga, Prakriya-pada and Anushanga-pada, Hiranyagarbha and the fashioning of the worlds, kalpas and manvantaras, Rudra and Mahadeva, the dvipas and Bharata-varsha, sun, planets and Dhruva, Nilakantha, the linga and the Daruvana, the yugas, Vyasas and the dividing of the Veda; Madhyabhaga, Upodghata-pada, the rishis reborn, Daksha and Kashyapa's progeny, pitri-kalpa and shraddha-kalpa, the Bhargava-charita of Parashurama and Kartavirya, Sagara and Kapila, Ikshvaku, Soma, Yayati, Yadu and the Vrishni line; and Uttarabhaga, Upasamhara-pada, dissolution and pratisarga, and the Lalitopakhayana, Hayagriva teaching Agastya the manifestation of Lalita Tripurasundari, the slaying of Bhandasura, Shrinagara, Kamakshi of Kanchi, mantra, yantra, mudra, diksha and inner worship. 156 adhyayas, 13,801 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — ब्रह्माण्ड पुराण, अठारह महापुराणों में अठारहवाँ और अन्तिम, अब इस ग्रन्थागार में अपने तीन भागों सहित संपूर्ण: पूर्वभाग, प्रक्रियापाद और अनुषङ्गपाद, हिरण्यगर्भ और लोककल्पना, कल्प व मन्वन्तर, रुद्र व महादेव, द्वीप व भारतवर्ष, सूर्य, ग्रह व ध्रुव, नीलकण्ठ, लिङ्ग व दारुवन, युग, व्यास व वेद-व्यसन; मध्यभाग, उपोद्धातपाद, ऋषियों का पुनर्जन्म, दक्ष व कश्यप-सन्तति, पितृ-कल्प व श्राद्ध-कल्प, परशुराम व कार्त्तवीर्य का भार्गवचरित, सगर व कपिल, इक्ष्वाकु, सोम, ययाति, यदु व वृष्णिवंश; और उत्तरभाग, उपसंहारपाद, संहार व प्रतिसर्ग और ललितोपाख्यान, हयग्रीव अगस्त्य को ललिता त्रिपुरसुन्दरी का आविर्भाव, भण्डासुर-वध, श्रीनगर, कामाक्षी, मन्त्र, यन्त्र, मुद्रा, दीक्षा व अन्तःपूजा सिखाते हैं। 156 अध्याय, 13,801 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* eighteenth Mahapurana: sit after the Garuda Purana, the latest
    Mahapurana here (Skanda, Bhavishya, Brahmavaivarta not yet added) */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="garuda-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["brahmanda-purana"]=156;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["brahmanda-purana"]={en:"156 adhyayas · 13,801 verses · Purva, Madhya and Uttara bhagas · complete",hi:"156 अध्याय · 13,801 श्लोक · पूर्व, मध्य व उत्तर भाग · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["brahmanda-purana"]=["/assets/books/bd4902230175f96e9990.json","/assets/books/3a2211059c47936bba6c.json","/assets/books/32d916391c83e1efec1a.json","/assets/books/4d4e8cea9348e5f67627.json","/assets/books/6d2f92dca1e14eb94c2c.json","/assets/books/b45d884e47ffaab58373.json","/assets/books/5657be6daee481a87785.json","/assets/books/a087596867371e9ce471.json","/assets/books/1feb1125659b21541045.json","/assets/books/1cf64a59c967a169b1bc.json","/assets/books/2e67d9d1351076d8d531.json","/assets/books/0236b9bfefd66d1c8c10.json","/assets/books/256971677f4dc6ddfcee.json","/assets/books/a7c55fbff07cae0b445a.json","/assets/books/15948d42ab5a1a6a2431.json","/assets/books/ce8818d32838503b52b1.json","/assets/books/8ddab228637686e98b17.json","/assets/books/bee0bc68dc0d2162a380.json","/assets/books/e2e2dc72c7eb0de54f98.json","/assets/books/d3a4ddbca663e8ad4375.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["brahmanda-purana"]="brahmanda purana brahmandapurana brahmanda anda cosmic egg vayu suta lomaharshana romaharshana naimisha shamshapayana prakriya pada anushanga pada upodghata pada upasamhara pada purvabhaga madhyabhaga uttarabhaga hiranyagarbha brahma svayambhu narayana kalpa manvantara pralaya pratisarga rudra mahadeva nilalohita linga daruvana pashupata bhasma snana priyavrata jambudvipa bharata varsha kimpurusha harivarsha plaksha shalmala kusha krauncha shaka pushkara dvipa bhuvanakosha meru kailasa kubera alaka loka aloka dhruva surya chandra graha jyotisha yuga krita treta dvapara kali vyasa veda shakha shakalya yajnavalkya prithu prithivi dohana daksha kashyapa aditi diti danu marut pitri shraddha kalpa brihaspati shashabindu parashurama jamadagni bhargava charita kartavirya arjuna sahasrarjuna kamadhenu kavacha sagara kapila amshumat bhagiratha ganga vaivasvata manu sudyumna gandharva murchhana sangeeta ikshvaku nimi janaka mithila soma chandra budha pururavas urvashi yayati nahusha yadu vishvamitra dhanvantari chyavana vrishni krishna vasudeva sankarshana pradyumna samba lalita tripurasundari lalitopakhayana hayagriva agastya bhandasura dandanatha shyamala mantrini gananatha shrinagara shripura srichakra chakra raja kamakshi kanchi kanchipuram kamakoshtha kameshwara madana mohini amrita manthana shri vidya mantra yantra mudra diksha nyasa kundalini chintamani himsa steya prayashchitta";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["brahmanda-purana"]={en:"Attributed to Vyasa · Vayu to the rishis · Suta at Naimisha · Hayagriva to Agastya",hi:"व्यास को आरोपित · वायु से ऋषियों को · सूत नैमिष में · हयग्रीव से अगस्त्य को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["brahmanda-purana"]={t:{en:"156 adhyayas · 13,801 verses · complete",hi:"156 अध्याय · 13,801 श्लोक · संपूर्ण"},
   items:["1.1-1.5 · Prakriya-pada: contents, Naimisha, Hiranyagarbha, worlds fashioned · 435 verses","1.6-1.13 · Anushanga: kalpas, creation renewed, Rudra, Mahadeva, rishis, fires, time · 766 verses","1.14-1.20 · Priyavrata line, earth, Bharata and varshas, Jambudvipa, dvipas, lower worlds · 600 verses","1.21-1.28 · Sun, planets, Dhruva, luminaries, Nilakantha, linga, Daruvana, pitris · 932 verses","1.29-1.38 · Yugas, sacrifice, rishis and Vyasas, Veda divided, manvantaras, Vaivasvata begun · 1,050 verses","2.1-2.8 · Upodghata: rishis reborn, Daksha, Dharma line, Jaya gods, Maruts, Danu, Kashyapa progeny · 1,051 verses","2.9-2.20 · Pitri-kalpa and shraddha-kalpa: pitri-ganas, offerings, places, gifts, tithi and nakshatra · 875 verses","2.21-2.32 · Bhargava-charita: Parashurama wins Shiva, Kartavirya and the wish-cow · 804 verses","2.33-2.46 · Kavacha, deer couple, Krishna counsel, battle, Kartavirya slain, Kailasa, Jamadagni slain · 648 verses","2.47-2.58 · Sagara: digvijaya, Asamanjas, ashvamedha, Kapila, Amshumat, Ganga foretold, Varuna · 689 verses","2.59-2.68 · Vaivasvata line, Sudyumna, gandharva music, Ikshvaku, Nimi, Soma, Pururavas, Yayati · 803 verses","2.69-2.74 · Yadu and Kartavirya, Apava forest, Vrishni line, Krishna names, Vishnu greatness, remaining lines · 970 verses","3.1-3.4 · Upasamhara: dissolution, Shivapura, pratisarga, turning of the Brahmanda · 747 verses","3.5-3.10 · Lalitopakhayana: Agastya and Hayagriva, sins and expiation, amrita, Mohini, Alaka · 424 verses","3.11-3.18 · Bhandasura born, Lalita manifests, hymn, Kameshvara, wedding, armies march · 343 verses","3.19-3.29 · Chariot deities, commanders slain, Gananatha, Vishukra-Vishanga, Bhandasura slain · 1,204 verses","3.30-3.37 · Madana reborn, Shrinagara, seven walls, gem walls, Chintamani house · 773 verses","3.38-3.44 · Mantra-raja sadhana, Kamakshi of Kanchi, yantra-mantra-guru, mudras, diksha, inner worship · 687 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["brahmanda-purana"]={src:"/assets/img/587fa386324b2b566221.webp",lic:"CC BY 4.0",page:"https://commons.wikimedia.org/wiki/File:Kamakshi_Amman_Temple_complex_and_main_building_at_Kanchipuram_28.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["brahmanda-purana"]=["brahmanda-purana","Kamakshi Amman Temple, Kanchipuram — Lalita as Kamakshi of the Kamakoshtha-pitha is praised in the Lalitopakhayana (Uttarabhaga 40), Hayagriva teaching Agastya","कामाक्षी अम्मन मन्दिर, काञ्चीपुरम — कामकोष्ठपीठ की कामाक्षी रूप में ललिता ललितोपाख्यान (उत्तरभाग 40) में स्तुत हैं, हयग्रीव अगस्त्य को उपदेश देते हैं"];
 /* verse-jump: "Brahmanda Purana 1.1.1", "Brahmanda 2.40.1",
    "Brahmanda 3.29.1", "Lalitopakhayana 29.1" (Uttarabhaga),
    plain "Brahmanda 15.1" defaults to Purvabhaga; Devanagari digits
    accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefBp=parseVerseRef;
  var BP_COUNTS=[[174, 48, 38, 34, 141, 77, 195, 66, 92, 88, 44, 53, 151, 75, 80, 69, 37, 84, 197, 58, 176, 84, 108, 152, 117, 66, 129, 100, 92, 48, 127, 122, 58, 68, 215, 227, 60, 33], [125, 32, 131, 37, 106, 39, 479, 102, 76, 117, 115, 46, 143, 117, 68, 59, 22, 15, 74, 23, 81, 81, 81, 88, 91, 62, 45, 75, 24, 76, 39, 61, 37, 55, 59, 61, 33, 51, 53, 66, 55, 56, 32, 37, 17, 36, 100, 49, 66, 58, 69, 43, 52, 56, 27, 57, 75, 37, 86, 28, 53, 44, 216, 24, 50, 90, 105, 107, 57, 49, 265, 195, 126, 278], [244, 317, 113, 73, 39, 73, 79, 61, 82, 90, 38, 75, 36, 29, 59, 36, 51, 19, 95, 106, 101, 108, 99, 103, 109, 117, 104, 114, 148, 107, 106, 67, 96, 94, 105, 96, 102, 83, 121, 142, 83, 19, 88, 151]];
  var BP_OFFSET=[0,38,112];
  var BP_BHAGA=[[T("Purvabhaga","पूर्वभाग")],[T("Madhyabhaga","मध्यभाग")],[T("Uttarabhaga","उत्तरभाग")]];
  function bpEntry(part,adh,ver){
   if(part<1||part>3||adh<1||adh>BP_COUNTS[part-1].length||ver<1||ver>BP_COUNTS[part-1][adh-1])return null;
   var vref=part+"."+adh+"."+ver;
   var sec=BP_OFFSET[part-1]+adh-1;
   return verseEntry("brahmanda-purana",T("Brahmanda Purana","ब्रह्माण्ड पुराण"),adh,ver,
    BP_BHAGA[part-1][0]+" · "+T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("brahmanda-purana",sec);
     var tries=0,waitBp=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["brahmanda-purana"]){clearInterval(waitBp);upGoRef(vref)}
      else if(tries>80)clearInterval(waitBp)},150)});
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m3=/^(.+?)\s+(\d{1})[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m3){
    var name3=(typeof fold==="function")?fold(m3[1].trim()):m3[1].toLowerCase();
    if(/(^|\s)(brahmanda|brahmand)(\s|$)|ब्रह्माण्ड/.test(name3)){
     var e3=bpEntry(+m3[2],+m3[3],+m3[4]);
     if(e3)return e3;
    }
   }
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/lalitopakhayana|lalita\s*upakhayana|ललितोपाख्यान/.test(name)){
     var el=bpEntry(3,adh,ver);
     if(el)return el;
    }
    if(/(^|\s)(brahmanda|brahmand)(\s|$)|ब्रह्माण्ड/.test(name)){
     var e=bpEntry(1,adh,ver);
     if(e)return e;
    }
   }
   return _parseVerseRefBp(raw);
  };
 }
 /* Search: Brahmanda verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Brahmanda Purana 3.29.1")<0)
   POPULAR.splice(2,0,"Brahmanda Purana 3.29.1","Brahmanda Purana 1.1.1");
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
 /* Granthagar introduction: live count + complete Mahapuranas incl. Brahmanda */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Matsya and Garuda Puranas complete","Matsya, Garuda and Brahmanda Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("मत्स्य और गरुड पुराण","मत्स्य, गरुड और ब्रह्माण्ड पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeBp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="brahmanda-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 13,801 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 13,801 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeBp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
