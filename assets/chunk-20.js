
/* Narada Purana complete — sixth Mahapurana, added as a new complete
   grantha (there was no guided entry to complete in place). Complete
   Sanskrit text in fourteen lazy chunked JSON files, loaded only when
   the book opens. 207 adhyayas (Purva Bhaga 125 in four padas,
   Uttara Bhaga 82), 18,581 numbered verses counted gapless from the
   GRETIL e-text (Sansknet project; Purva 2-125 and Uttara 1-43),
   completed for Purva adhyaya 1 and Uttara 44-82 from the Sanskrit
   Wikisource transcription; differences are explained in the book
   source note. Typographic cover only; inside, a verified photograph
   of the Jagannatha Temple at Puri at dusk (Wikimedia Commons,
   CC BY-SA 4.0) — the Purushottama mahatmya fills Uttara adhyayas
   52-61 of this Purana. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="narada-purana"}).length)return;
 var b=bk("narada-purana","Itihasa & Purana","ना","#935116","Narada Purana","नारद पुराण","नारदपुराणम्",
  "Complete text — the Narada Purana, sixth of the eighteen Mahapuranas, now complete in this Granthagar: the Sanaka Kumaras teach Narada dharma, bhakti, the Ganga's glory and Bhagiratha, the Margashirsha and Ekadashi vratas, sadachara, shraddha and prayashchitta, yoga and the glory of Hari's name; then creation and liberation, the six Vedangas from shiksha to chandas, Shuka's path to moksha; the mantra-shastra of Ganesha, Narasimha, Rama, Hanuman, Krishna, Radha, Durga, Lalita and Shiva; the famous anukramanis summarising all eighteen Mahapuranas one by one and the vratas of every tithi; and in the Uttara Bhaga, Vasishtha tells Mandhata of Ekadashi, Yama's complaint, Mohini and King Rukmangada who would cut off his son's head rather than break the fast, and the great tirtha-mahatmyas — Ganga, Gaya, Kashi, Purushottama at Puri, Prayaga, Kurukshetra, Haridvara, Badari, Prabhasa, Pushkara, Gokarna, Setu, Narmada, Avanti, Mathura and Vrindavana — 207 adhyayas, 18,581 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 25,000 verses is not the stored count; the source note inside the book explains the counted 18,581 and the two sources it is completed from.",
  "संपूर्ण पाठ — नारद पुराण, अठारह महापुराणों में छठा, अब इस ग्रन्थागार में संपूर्ण: सनक-कुमार नारद को धर्म, भक्ति, गङ्गा-माहात्म्य और भगीरथ, मार्गशीर्ष व एकादशी व्रत, सदाचार, श्राद्ध व प्रायश्चित्त, योग और हरि-नाम की महिमा सिखाते हैं; फिर सृष्टि व मोक्ष, शिक्षा से छन्द तक छह वेदाङ्ग, शुक का मोक्ष-मार्ग; गणेश, नृसिंह, राम, हनुमान, कृष्ण, राधा, दुर्गा, ललिता व शिव का मन्त्रशास्त्र; अठारहों महापुराणों का एक-एक कर सार देने वाली प्रसिद्ध अनुक्रमणियाँ और प्रत्येक तिथि के व्रत; और उत्तरभाग में वसिष्ठ मान्धाता को एकादशी, यम की शिकायत, मोहिनी और राजा रुक्माङ्गद — जो व्रत तोड़ने के बजाय पुत्र का सिर काटने को तैयार हुए — तथा महान तीर्थ-माहात्म्य सुनाते हैं: गङ्गा, गया, काशी, पुरी का पुरुषोत्तम, प्रयाग, कुरुक्षेत्र, हरिद्वार, बदरी, प्रभास, पुष्कर, गोकर्ण, सेतु, नर्मदा, अवन्ती, मथुरा और वृन्दावन — 207 अध्याय, 18,581 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 25,000 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 18,581 और जिन दो स्रोतों से यह पूर्ण हुआ है, उन्हें समझाती है।",
  [],1);
 /* sixth Mahapurana: sit before the Markandeya Purana, the seventh */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="markandeya-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["narada-purana"]=207;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["narada-purana"]={en:"207 adhyayas · 18,581 verses · Purva 125 + Uttara 82 · complete",hi:"207 अध्याय · 18,581 श्लोक · पूर्वभाग 125 + उत्तरभाग 82 · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["narada-purana"]=["/assets/books/d6c79238850aea8dc827.json","/assets/books/a35668552b80799290c3.json","/assets/books/54b65f8326c8808229c8.json","/assets/books/2f50b2ce66c6fc2b7b93.json","/assets/books/4a243557df569d1c645a.json","/assets/books/5bda1dcdba4e80cd1f05.json","/assets/books/2615df3e152f27b752a6.json","/assets/books/7bd86c36945766a72d91.json","/assets/books/bbd1e749edfc72fb7150.json","/assets/books/ce27eadb23cbdf71382d.json","/assets/books/14d436afcb3a1cd734ad.json","/assets/books/03d2429826d1a60b583b.json","/assets/books/69556a69abcb92684eca.json","/assets/books/9e202356317872d1cfd7.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["narada-purana"]="narada purana naradiya purana brihannaradiya sanaka sanandana sanatkumara sanatana kumaras bhakti ganga bhagiratha ekadashi dvadashi margashirsha vrata sadachara shraddha prayashchitta yoga nama mahatmya vedanga shiksha kalpa vyakarana nirukta jyotisha jataka chandas shuka janaka mantra ganesha narasimha hayagriva rama hanuman krishna radha durga lalita shiva anukramani tithi vrata rukmangada mohini dharmangada vasishtha mandhata yama tirtha gaya kashi purushottama puri jagannatha prayaga kurukshetra haridvara badari prabhasa pushkara gokarna setu rameshvaram narmada avanti ujjain mathura vrindavana नारद पुराण नारदीय पुराण बृहन्नारदीय सनक सनन्दन सनत्कुमार सनातन कुमार भक्ति गङ्गा भगीरथ एकादशी द्वादशी मार्गशीर्ष व्रत सदाचार श्राद्ध प्रायश्चित्त योग नाम महात्म्य वेदाङ्ग शिक्षा कल्प व्याकरण निरुक्त ज्योतिष जातक छन्द शुक जनक मन्त्र गणेश नृसिंह हयग्रीव राम हनुमान कृष्ण राधा दुर्गा ललिता शिव अनुक्रमणी तिथि व्रत रुक्माङ्गद मोहिनी धर्माङ्गद वसिष्ठ मान्धाता यम तीर्थ गया काशी पुरुषोत्तम पुरी जगन्नाथ प्रयाग कुरुक्षेत्र हरिद्वार बदरी प्रभास पुष्कर गोकर्ण सेतु रामेश्वरम् नर्मदा अवन्ती उज्जैन मथुरा वृन्दावन";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["narada-purana"]={en:"Attributed to Vyasa · Suta to the Naimisha sages · the Sanaka Kumaras to Narada · Vasishtha to Mandhata",hi:"व्यास को आरोपित · सूत से नैमिष मुनियों को · सनक-कुमारों से नारद को · वसिष्ठ से मान्धाता को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["narada-purana"]={t:{en:"207 adhyayas · 18,581 verses · Purva 125 + Uttara 82 · complete",hi:"207 अध्याय · 18,581 श्लोक · पूर्वभाग 125 + उत्तरभाग 82 · संपूर्ण"},
   items:["Purva, Pada 1 · Adhyayas 1-41 · Bhakti · Ganga · vratas · sadachara · yoga · nama-mahatmya · 3,544 verses","Purva, Pada 2 · Adhyayas 42-62 · Creation · liberation · six Vedangas · Shuka · 3,100 verses","Purva, Pada 3 · Adhyayas 63-91 · Mantra-shastra · Ganesha to Shiva · Hanuman-charita · 4,743 verses","Purva, Pada 4 · Adhyayas 92-125 · Anukramanis of 18 Mahapuranas · tithi vratas · 1,808 verses","Uttara Bhaga · Adhyayas 1-37 · Ekadashi · Rukmangada, Mohini & Dharmangada · 2,090 verses","Uttara Bhaga · Adhyayas 38-82 · Tirtha-mahatmyas · Ganga to Vrindavana · 3,296 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["narada-purana"]={src:"/assets/img/2b59436caab88dd5f83e.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Lord_Jagannath_temple_at_night.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["narada-purana"]=["narada-purana","Jagannatha Temple, Puri, at dusk — the Purushottama kshetra is praised at Uttara adhyayas 52-61 of this Purana","जगन्नाथ मन्दिर, पुरी, सन्ध्या समय — पुरुषोत्तम-क्षेत्र इस पुराण के उत्तरभाग अध्याय 52-61 पर प्रशंसित है"];
 /* verse-jump: "Narada Purana 1.92.1" (Purva), "Narada Purana 2.34.1"
    (Uttara), "Narada Purana 92.1" (Purva), "Narada Purana Uttara 34.1",
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefNp=parseVerseRef;
  var NP_PURVA=[79,57,83,99,83,70,76,138,149,52,197,97,153,94,169,116,113,32,47,86,28,28,101,35,65,46,106,90,63,114,71,51,162,77,73,62,69,59,72,59,123,113,127,107,87,103,82,95,94,239,158,96,88,187,366,758,21,72,55,94,78,80,124,70,97,151,140,94,141,217,228,54,177,202,106,116,137,52,358,297,152,215,168,110,144,115,169,258,178,238,235,48,40,24,20,24,21,19,25,19,24,21,17,213,22,24,31,34,42,48,34,63,91,61,54,72,99,33,66,92,117,85,79,96,50];
  var NP_UTTARA=[26,46,67,28,16,17,73,24,49,68,47,33,25,74,47,89,57,55,36,31,38,86,90,52,82,17,154,89,72,87,59,68,69,26,87,60,46,63,48,54,72,44,129,91,104,57,94,88,74,69,48,97,68,125,133,68,58,66,48,76,102,55,172,32,135,56,82,25,27,94,50,35,152,41,79,19,35,47,56,115,51,62];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m3=/^(?:(.+?)\s+)?(\d)[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   var m2=/^(?:(.+?)\s+)?(\d{1,3})[.:](\d{1,4})$/.exec(q);
   var bh=0,adh=0,ver=0,name="";
   if(m3){name=(typeof fold==="function")?fold((m3[1]||"").trim()):(m3[1]||"").toLowerCase();bh=+m3[2];adh=+m3[3];ver=+m3[4];}
   else if(m2){name=(typeof fold==="function")?fold((m2[1]||"").trim()):(m2[1]||"").toLowerCase();adh=+m2[2];ver=+m2[3];bh=/uttara|उत्तर/.test(name)?2:1;}
   if(bh&&/narada|naradiya|नारद/.test(name)){
    var counts=(bh===1)?NP_PURVA:NP_UTTARA;
    if(adh>=1&&adh<=counts.length&&ver>=1&&ver<=counts[adh-1]){
     var vref=bh+"."+adh+"."+ver;
     var sec=(bh===1)?(adh-1):(125+adh-1);
     return verseEntry("narada-purana",T("Narada Purana","नारद पुराण"),bh,adh+"."+ver,
      T(bh===1?"Purva Bhaga":"Uttara Bhaga",bh===1?"पूर्वभाग":"उत्तरभाग")+" · "+T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
      function(){openBook("narada-purana",sec);
       var tries=0,waitNp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["narada-purana"]){clearInterval(waitNp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitNp)},150)});
    }
   }
   return _parseVerseRefNp(raw);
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
  var _bookBadgeNp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="narada-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 18,581 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 18,581 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeNp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
