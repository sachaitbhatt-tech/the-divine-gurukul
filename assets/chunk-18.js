
/* Brahma Purana complete — first Mahapurana, added as a new complete
   grantha (there was no guided entry to complete in place). Complete
   Sanskrit text in ten lazy chunked JSON files, loaded only when the
   book opens. 246 adhyayas, 13,788 numbered verses counted gapless
   from the GRETIL e-text (Schreiner and Sohnen-Thieme, Tubingen
   Purana Project), cross-checked adhyaya by adhyaya against the
   Sanskrit Wikisource transcription; differences are explained in
   the book source note. Typographic cover only; inside, a verified
   photograph of the Konark Sun Temple chariot wheel (Wikimedia
   Commons, CC BY-SA 4.0) — Konark and Purushottama kshetra are
   praised at adhyayas 28-69 of this Purana. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="brahma-purana"}).length)return;
 var b=bk("brahma-purana","Itihasa & Purana","ब्र","#8a5a1e","Brahma Purana","ब्रह्म पुराण","ब्रह्मपुराणम्",
  "Complete text — the Brahma Purana, first of the eighteen Mahapuranas, now complete in this Granthagar: creation and the solar and lunar lines, the geography of the worlds, Konark and the Sun's glory, Shiva and Parvati, Ekamra and the Purushottama kshetra at Puri with King Indradyumna and Markandeya at the pralaya, the great Gautami (Godavari) mahatmya of tirthas, the Krishna-charita from birth to departure, Vishnu's avatars, dharma, shraddha and sadachara, and yoga and Sankhya to the Vasishtha-Karala Janaka dialogue — 246 adhyayas, 13,788 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 10,000 verses is not the stored count; the source note inside the book explains the counted 13,788 and the cross-checks.",
  "संपूर्ण पाठ — ब्रह्म पुराण, अठारह महापुराणों में प्रथम, अब इस ग्रन्थागार में संपूर्ण: सृष्टि और सूर्य-चन्द्र वंश, लोकों का भूगोल, कोणार्क और सूर्य-माहात्म्य, शिव-पार्वती, एकाम्र और पुरी का पुरुषोत्तम-क्षेत्र राजा इन्द्रद्युम्न और प्रलय में मार्कण्डेय सहित, तीर्थों का महान गौतमी (गोदावरी) माहात्म्य, जन्म से प्रस्थान तक कृष्णचरित, विष्णु के अवतार, धर्म, श्राद्ध और सदाचार, तथा योग-सांख्य से वसिष्ठ-करालजनक संवाद तक — 246 अध्याय, 13,788 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 10,000 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 13,788 और मिलानों को समझाती है।",
  [],1);
 /* first Mahapurana: sit before the Vishnu Purana */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="vishnu-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["brahma-purana"]=246;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["brahma-purana"]={en:"246 adhyayas · 13,788 verses · Gautami mahatmya at 70-175 · complete",hi:"246 अध्याय · 13,788 श्लोक · गौतमी-माहात्म्य 70-175 पर · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["brahma-purana"]=["/assets/books/1f306bf68dc0a71e540a.json","/assets/books/0a3d8373b5b72c7d27b9.json","/assets/books/5bc24d5b9db1ceea4de8.json","/assets/books/8ed2ef66e821569e00ae.json","/assets/books/eec6444a17425f17c6c8.json","/assets/books/7e12e8927127791871c2.json","/assets/books/11f8c959474861a97eb6.json","/assets/books/6b66a5b4b6d7ea8658fd.json","/assets/books/9f5eba06db85b4144488.json","/assets/books/51a9f99d79a329dbef59.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["brahma-purana"]="brahma purana brahmapurana adi purana lomaharshana naimisha creation sarga manvantara surya vamsha soma vamsha yayati syamantaka bhuvanakosha bharatavarsha konark konarka surya martanda shiva parvati ekamra utkala purushottama puri jagannatha indradyumna markandeya pralaya gautami godavari tirtha mahatmya krishna charita vasudeva naraka shraddha sadachara varnashrama yoga sankhya vasishtha janaka ब्रह्म पुराण ब्रह्मपुराणम् आदि पुराण लोमहर्षण नैमिष सृष्टि मन्वन्तर सूर्यवंश सोमवंश ययाति स्यमन्तक भुवनकोश भारतवर्ष कोणार्क सूर्य मार्तण्ड शिव पार्वती एकाम्र उत्कल पुरुषोत्तम पुरी जगन्नाथ इन्द्रद्युम्न मार्कण्डेय प्रलय गौतमी गोदावरी तीर्थ माहात्म्य कृष्णचरित वासुदेव नरक श्राद्ध सदाचार वर्णाश्रम योग सांख्य वसिष्ठ जनक";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["brahma-purana"]={en:"Attributed to Vyasa · Lomaharshana to the Naimisha sages · Brahma to the rishis",hi:"व्यास को आरोपित · लोमहर्षण से नैमिष मुनियों को · ब्रह्मा से ऋषियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["brahma-purana"]={t:{en:"246 adhyayas · 13,788 verses · Gautami mahatmya at 70-175 · complete",hi:"246 अध्याय · 13,788 श्लोक · गौतमी-माहात्म्य 70-175 पर · संपूर्ण"},
   items:["Adhyayas 1-27 · Creation · solar & lunar lines · worlds · 1,870 verses","Adhyayas 28-41 · Konark & Surya · Shiva-Parvati · Ekamra · 1,108 verses","Adhyayas 42-69 · Utkala · Purushottama kshetra · Indradyumna · Markandeya · 1,594 verses","Adhyayas 70-175 · Gautami (Godavari) mahatmya · tirthas · 4,622 verses","Adhyayas 176-212 · Ananta-Vasudeva · Krishna-charita complete · 1,726 verses","Adhyayas 213-246 · Avatars · naraka · dharma · shraddha · yoga & Sankhya · 2,868 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["brahma-purana"]={src:"/assets/img/51faebc22c7ed5012cdf.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Stone_wheel_engraved_in_the_13th_century_built_Konark_Sun_Temple_in_Orissa,_India.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["brahma-purana"]=["brahma-purana","Chariot wheel of the Konark Sun Temple, Odisha — Konarka and the Purushottama kshetra are praised at adhyayas 28-69 of this Purana","कोणार्क सूर्य मन्दिर का रथ-चक्र, ओड़िशा — कोणार्क और पुरुषोत्तम-क्षेत्र इस पुराण के अध्याय 28-69 पर प्रशंसित हैं"];
 /* verse-jump: "Brahma Purana 28.1" / "ब्रह्म पुराण २८.१" */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefBp=parseVerseRef;
  var BP_COUNTS=[56,57,126,122,64,54,109,95,36,68,61,51,213,57,62,59,40,62,29,99,27,50,44,26,86,37,80,65,61,92,39,108,49,101,64,133,30,40,96,137,93,49,89,79,89,30,98,12,71,59,71,19,43,25,35,74,61,77,91,65,70,23,22,20,98,23,81,77,43,41,42,36,69,87,50,22,15,77,22,92,22,16,29,20,24,50,69,26,47,36,12,49,27,50,32,27,33,22,12,31,20,11,12,90,30,58,69,123,55,219,86,28,23,25,20,25,20,32,20,18,26,105,217,139,56,40,64,84,127,34,57,9,27,16,27,43,41,41,20,37,30,14,16,27,14,45,23,27,19,23,29,42,16,34,14,11,30,40,49,22,78,33,53,54,47,13,33,38,49,89,48,20,39,32,90,63,30,193,75,42,53,32,11,60,56,13,61,49,58,48,33,86,90,32,18,45,21,19,12,30,28,35,73,18,22,50,43,39,23,58,12,95,171,128,142,89,118,32,116,212,170,56,65,56,63,67,50,152,86,82,93,40,49,75,30,69,89,57,62,112,48,58,90,48,53,40];
  window.parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(?:(.+?)\s+)?(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold((m[1]||"").trim()):(m[1]||"").toLowerCase();
    var a=+m[2],c=+m[3];
    if(/brahma purana|brahmapurana|ब्रह्म पुराण|ब्रह्मपुराण/.test(name)&&a>=1&&a<=246&&c>=1&&c<=BP_COUNTS[a-1]){
     var vref=a+"."+c;
     return verseEntry("brahma-purana",T("Brahma Purana","ब्रह्म पुराण"),a,c,
      T("Adhyaya ","अध्याय ")+a+" · "+T("Verse ","श्लोक ")+c,
      function(){openBook("brahma-purana",a-1);
       var tries=0,waitBp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["brahma-purana"]){clearInterval(waitBp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitBp)},150)});
    }
   }
   return _parseVerseRefBp(raw);
  };
 }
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
  var _bookBadgeBp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="brahma-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 13,788 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 13,788 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeBp(bk2);
  };
 }
})();
