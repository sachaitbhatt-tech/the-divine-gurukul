
/* Matsya Purana complete — sixteenth Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in eighteen lazy chunked JSON files,
   loaded only when the book opens. 291 adhyayas, 13,014 numbered verses
   counted gapless. Primary text: the open-licence Sanskrit Wikisource
   transcription, cross-checked adhyaya by adhyaya against the GRETIL
   e-text of Matsyapurana 1-176 and the Purana's own vishayanukramanika.
   Adhyaya 277, blank on Wikisource, is supplied from the Pramana/indike
   e-text. The traditional 14,000 reckoning, numbering slips and the
   duplicated adhyayas 186-187 on the source page are disclosed in the
   book source note. Typographic cover only; inside, a verified
   photograph of a Matsya sculpture at Bansi Gopal Temple, Chamba,
   Himachal Pradesh, circa 10th century CE (Wikimedia Commons,
   CC BY-SA 4.0) — Vishnu as the Fish, who speaks this Purana to Manu
   at adhyaya 1 and closes it at adhyaya 291.
   Improvements alongside, section by section: Search — Matsya verse-jump
   joins Popular searches; Granthagar — books introduction now names the
   Matsya among the complete Mahapuranas with the live count; Home/SEO —
   meta and structured-data counts corrected to the live shelf. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="matsya-purana"}).length)return;
 var b=bk("matsya-purana","Itihasa & Purana","मत्स्य","#0f4c5c","Matsya Purana","मत्स्य पुराण","मत्स्यपुराणम्",
  "Complete text — the Matsya Purana, sixteenth of the eighteen Mahapuranas, now complete in this Granthagar: Vishnu as the Fish saves Manu from the deluge and teaches him creation, the manvantaras, the solar and lunar lines through Yayati, Yadu and Krishna to the future kings of Kali, shraddha and the Pitris, the great vratas of every tithi, the mountain-gifts and the sixteen mahadanas, graha-shanti, the glory of Prayaga, Varanasi and the Narmada, the bhuvanakosha and jyotisha, Tripura's fall, Taraka's death at Kumara's hand, Narasimha, Vamana and Varaha, the churning of the ocean, Savitri's triumph over Yama, rajadharma and the law of punishment, portents and their pacification, dreams and omens, and the Purana's own treasure of vastu, pratima-lakshana, linga-lakshana, temple and mandapa architecture — 291 adhyayas, 13,014 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 14,000 verses is not the stored count; the source note inside the book explains the counted 13,014 and the textual matters kept honestly, including adhyaya 277 supplied from a second e-text where the main transcription is blank.",
  "संपूर्ण पाठ — मत्स्य पुराण, अठारह महापुराणों में सोलहवाँ, अब इस ग्रन्थागार में संपूर्ण: मत्स्यरूपी विष्णु मनु को प्रलय से बचाकर सृष्टि, मन्वन्तर, ययाति, यदु व कृष्ण होते हुए कलि के भावी राजाओं तक सूर्य-चन्द्र वंश, श्राद्ध व पितृ, प्रत्येक तिथि के महान व्रत, पर्वत-दान व षोडश महादान, ग्रहशान्ति, प्रयाग, वाराणसी व नर्मदा की महिमा, भुवनकोश व ज्योतिष, त्रिपुर-पतन, कुमार के हाथों तारक-वध, नरसिंह, वामन व वराह, समुद्रमन्थन, यम पर सावित्री की विजय, राजधर्म व दण्डविधान, उत्पात व उनकी शान्ति, स्वप्न व शकुन, और पुराण का अपना वास्तु, प्रतिमालक्षण, लिङ्गलक्षण, प्रासाद व मण्डप-वास्तुकला का खजाना सिखाते हैं — 291 अध्याय, 13,014 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 14,000 श्लोकों की गणना संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 13,014 संख्या और ईमानदारी से रखी पाठ-बातें समझाती है, अध्याय 277 सहित जो मुख्य प्रतिलिपि के रिक्त होने पर दूसरे ई-पाठ से लिया गया है।",
  [],1);
 /* sixteenth Mahapurana: sit after the Kurma Purana, the latest
    Mahapurana here (Garuda, Skanda, Bhavishya, Brahmavaivarta
    not yet added) */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="kurma-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["matsya-purana"]=291;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["matsya-purana"]={en:"291 adhyayas · 13,014 verses · vastu, pratima and Prayaga-Varanasi-Narmada mahatmyas · complete",hi:"291 अध्याय · 13,014 श्लोक · वास्तु, प्रतिमा व प्रयाग-वाराणसी-नर्मदा माहात्म्य · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["matsya-purana"]=["/assets/books/99aea5243fccf25cc14f.json","/assets/books/fab41e0c5d6083191601.json","/assets/books/affa9287105abc223167.json","/assets/books/0af8b77e95d4378f94d4.json","/assets/books/1d84ad7433ca52490a84.json","/assets/books/ada891cdb6e9bb77ef61.json","/assets/books/45a264bee084a17cbfa3.json","/assets/books/3a87c4c1250cd8ca03b7.json","/assets/books/156aecccbba58c7e5115.json","/assets/books/a018678b1a2dd41d6744.json","/assets/books/3f83d6a7cf175b7f58e5.json","/assets/books/de29b08c4fe1d22fae78.json","/assets/books/cee5a047437475daff89.json","/assets/books/7ae6dcd651c54dc01f64.json","/assets/books/4658b24634ac3faa8011.json","/assets/books/23c456090290da546bb3.json","/assets/books/d733ea932fc8f0ae71ca.json","/assets/books/2e7ca624396a9456f3b5.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["matsya-purana"]="matsya purana matsyapurana fish avatar vishnu manu deluge pralaya boat shaphari suta naimisha creation sarga manvantara prithu samjna surya solar vamsha ikshvaku rama gauri sahasranama pitri shraddha soma tara budha yayati devayani sharmishtha kacha shukra puru yadu krishna syamantaka kuru agni karma yoga purana anukramanika vrata nakshatra purusha krishna ashtami rohini tadaga vriksha saubhagya gauri tritiya saptami dvadashi dana parvata mountain gift graha shanti navagraha shiva chaturdashi vibhuti prayaga tirtharaja bhuvanakosha bharatavarsha himalaya dvipa jyotisha surya ratha tripura maya yuga taraka kumara kartikeya parvati narasimha hiranyakashipu madhu kaitabha kalanemi varanasi kashi avimukta narmada amarkantaka omkareshvara gotra pravara nimi dhenu dana vrishotsarga savitri satyavan yama rajadharma danda punishment upaya sama bheda shakuna svapna dream omens vamana bali prahlada varaha samudra manthana kalkuta amrita vastu pratima linga lakshana prasada mandapa temple architecture iconography pratishtha kali future kings mahadana tulapurusha hiranyagarbha kalpapadapa gosahasra kamadhenu kalpa मत्स्य पुराण मत्स्यपुराणम् मत्स्य अवतार विष्णु मनु प्रलय नौका शफरी सूत नैमिष सृष्टि मन्वन्तर पृथु संज्ञा सूर्य वंश इक्ष्वाकु राम गौरी सहस्रनाम पितृ श्राद्ध सोम तारा बुध ययाति देवयानी शर्मिष्ठा कच शुक्र पूरु यदु कृष्ण स्यमन्तक कुरु अग्नि कर्मयोग पुराण अनुक्रमणिका व्रत नक्षत्रपुरुष कृष्णाष्टमी रोहिणी तडाग वृक्ष सौभाग्य गौरीतृतीया सप्तमी द्वादशी दान पर्वत ग्रहशान्ति नवग्रह शिवचतुर्दशी विभूति प्रयाग तीर्थराज भुवनकोश भारतवर्ष हिमालय द्वीप ज्योतिष सूर्यरथ त्रिपुर मय युग तारक कुमार कार्तिकेय पार्वती नरसिंह हिरण्यकशिपु मधुकैटभ कालनेमि वाराणसी काशी अविमुक्त नर्मदा अमरकण्टक ओंकारेश्वर गोत्र प्रवर निमि धेनुदान वृषोत्सर्ग सावित्री सत्यवान् यम राजधर्म दण्ड उपाय साम भेद शकुन स्वप्न वामन बलि प्रह्लाद वराह समुद्रमन्थन कालकूट अमृत वास्तु प्रतिमा लिङ्ग लक्षण प्रासाद मण्डप मन्दिर प्रतिष्ठा कलि महादान तुलापुरुष हिरण्यगर्भ कल्पपादप गोसहस्र कामधेनु कल्प";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["matsya-purana"]={en:"Attributed to Vyasa · Matsya to Manu · Suta to the rishis at Naimisha",hi:"व्यास को आरोपित · मत्स्य से मनु को · सूत से नैमिष के ऋषियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["matsya-purana"]={t:{en:"291 adhyayas · 13,014 verses · complete",hi:"291 अध्याय · 13,014 श्लोक · संपूर्ण"},
   items:["1-22 · Matsya and Manu, creation, manvantaras, solar line, Pitris and shraddha · 991 verses","23-50 · Lunar line, Yayati, Yadu, Krishna, Puru and Kuru vamshas · 1,338 verses","51-72 · Agni lineage, Purana order, dana-dharma and the great vratas · 804 verses","73-102 · Saptami and dvadashi vratas, mountain-gifts, graha-shanti, sixty vratas · 752 verses","103-128 · Prayaga mahatmya, bhuvanakosha, Bharatavarsha, jyotisha · 1,252 verses","129-145 · Tripura's fall, the yugas and manvantaras · 1,056 verses","146-163 · Taraka, Kumara's birth and victory, Narasimha · 1,781 verses","164-185 · Pralaya, Madhu-Kaitabha, deva-asura war, Varanasi mahatmya · 1,166 verses","186-214 · Narmada mahatmya, gotra-pravaras, dana, Savitri upakhyana · 1,064 verses","215-243 · Rajadharma, danda law, portents, dreams and omens · 921 verses","244-270 · Vamana, Varaha, ocean-churning, vastu, pratima, linga, prasada, mandapa · 1,324 verses","271-291 · Future kings of Kali, sixteen mahadanas, kalpas, contents and phalashruti · 565 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["matsya-purana"]={src:"/assets/img/98a8877c2093a0ead42f.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Matsya_Avatar_of_Vishnu,_circa_10th_century_CE,_Bansi_Gopal_Temple,_Chamba,_Himachal_Pradesh.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["matsya-purana"]=["matsya-purana","Matsya avatar sculpture at Bansi Gopal Temple, Chamba, Himachal Pradesh, circa 10th century CE — Vishnu as the Fish speaks this Purana to Manu at adhyaya 1 and closes it at adhyaya 291","बंसी गोपाल मन्दिर, चम्बा, हिमाचल प्रदेश में मत्स्यावतार मूर्ति, लगभग 10वीं शताब्दी — मत्स्यरूपी विष्णु अध्याय 1 पर मनु को यह पुराण कहते हैं और अध्याय 291 पर समाप्त करते हैं"];
 /* verse-jump: "Matsya Purana 1.1", "Matsya 291.30";
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefMp=parseVerseRef;
  var MP_COUNTS=[35,39,47,54,32,47,63,12,38,35,65,57,64,21,42,57,71,29,12,37,41,93,47,70,66,20,36,13,28,37,27,40,30,31,17,12,13,21,28,17,18,28,52,85,34,29,263,109,79,88,47,26,74,31,33,11,28,56,19,49,54,38,29,28,7,18,24,41,63,64,19,45,11,19,13,12,17,11,15,14,27,31,44,9,9,7,7,4,10,11,10,34,160,8,37,24,20,15,21,37,85,30,25,19,22,55,21,34,25,19,14,22,79,85,19,25,21,76,44,48,80,102,65,110,57,72,28,85,36,28,50,29,71,33,84,68,36,55,47,87,87,78,42,108,117,77,29,99,14,242,34,36,227,587,30,39,24,40,42,32,87,37,105,28,24,24,67,16,18,30,71,51,32,50,74,57,59,80,89,100,32,27,106,63,68,69,51,93,20,25,124,37,88,50,46,49,11,20,20,19,39,14,14,18,9,31,42,21,35,24,28,28,17,22,98,38,87,38,34,47,11,10,16,8,18,11,214,29,26,12,11,15,9,7,4,5,14,16,40,27,13,35,28,52,88,96,44,79,82,60,36,19,50,44,24,35,23,75,26,67,57,21,25,40,52,68,33,36,56,36,30,35,80,78,29,19,22,28,13,15,16,16,19,21,23,17,15,17,16,26,30];
  function mpEntry(adh,ver){
   if(adh<1||adh>MP_COUNTS.length||ver<1||ver>MP_COUNTS[adh-1])return null;
   var vref=adh+"."+ver;
   var sec=adh-1;
   return verseEntry("matsya-purana",T("Matsya Purana","मत्स्य पुराण"),adh,ver,
    T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("matsya-purana",sec);
     var tries=0,waitMp=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["matsya-purana"]){clearInterval(waitMp);upGoRef(vref)}
      else if(tries>80)clearInterval(waitMp)},150)});
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    if(/(^|\s)matsya(\s|$)|मत्स्य/.test(name)){
     var e=mpEntry(+m[2],+m[3]);
     if(e)return e;
    }
   }
   return _parseVerseRefMp(raw);
  };
 }
 /* Search: Matsya verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Matsya Purana 1.1")<0)
   POPULAR.splice(2,0,"Matsya Purana 1.1");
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
 /* Granthagar introduction: live count + complete Mahapuranas incl. Matsya */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Varaha, Vamana and Kurma Puranas complete","Varaha, Vamana, Kurma and Matsya Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("वराह, वामन और कूर्म पुराण","वराह, वामन, कूर्म और मत्स्य पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeMp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="matsya-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 13,014 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 13,014 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeMp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
