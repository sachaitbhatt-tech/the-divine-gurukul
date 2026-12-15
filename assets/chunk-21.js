
/* Agni Purana complete — eighth Mahapurana, added as a new complete
   grantha (there was no guided entry to complete in place). Complete
   Sanskrit text in nine lazy chunked JSON files, loaded only when the
   book opens. 383 adhyayas, 11,155 numbered verses counted gapless
   from the GRETIL e-text (Jun Takashima input; Rajendralal Mitra's
   Bibliotheca Indica edition, 1870-1879), cross-checked against the
   Sanskrit Wikisource recension; the edition's split adhyaya 221a/221b
   is counted as the two adhyayas it is, and the fragmentary appendix
   chapters are excluded — all explained in the book source note.
   Typographic cover only; inside, a verified photograph of a priest
   performing homa before the sacred fire (Wikimedia Commons,
   CC BY-SA 3.0) — kunda and fire rites fill adhyayas 24 and 75. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="agni-purana"}).length)return;
 var b=bk("agni-purana","Itihasa & Purana","अग्नि","#8a2f14","Agni Purana","अग्नि पुराण","अग्निपुराणम्",
  "Complete text — the Agni Purana, eighth of the eighteen Mahapuranas, now complete in this Granthagar: Agni himself teaches Vasishtha, and Suta carries the teaching to the sages of Naimisha. The most encyclopaedic of the Puranas — the avatars from Matsya to Buddha and Kalki and the stories of Ramayana, Mahabharata and Krishna; creation and the lineages; puja, diksha, mandala, temple architecture, iconography and pratishtha; bhuvanakosha, the tirthas, Gaya and Bharatavarsha; jyotisha and the Yuddhajayarnava of war-astrology; manvantaras, varna and ashrama dharma, achara, shraddha and prayashchitta; the vratas of every tithi, dana and the mahadanas, sandhya and Gayatri; rajadharma, statecraft, omens, the marks of man and woman, gems and vastu; dhanurveda and vyavahara law; Rig, Yajur, Sama and Atharva vidhana; royal dynasties; Ayurveda, medicines, and the care of elephants and horses; mantra, poison-lore and tantra; chandas, shiksha, kavya, nataka, rasa and alankara; grammar and the great lexicon; and at the end pralaya, the body, naraka, ashtanga yoga, Brahma-jnana, Advaita, the Gita-sara and the Yama-gita — 383 adhyayas, 11,155 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 15,400 verses is not the stored count; the source note inside the book explains the counted 11,155, the 383-adhyaya recension and the excluded appendix fragments.",
  "संपूर्ण पाठ — अग्नि पुराण, अठारह महापुराणों में आठवाँ, अब इस ग्रन्थागार में संपूर्ण: स्वयं अग्नि वसिष्ठ को उपदेश देते हैं, और सूत वह उपदेश नैमिष के मुनियों तक पहुँचाते हैं। पुराणों में सबसे विश्वकोशीय — मत्स्य से बुद्ध व कल्कि तक अवतार और रामायण, महाभारत व कृष्ण की कथाएँ; सृष्टि व वंश; पूजा, दीक्षा, मण्डल, मन्दिर-वास्तु, मूर्ति-लक्षण व प्रतिष्ठा; भुवनकोश, तीर्थ, गया व भारतवर्ष; ज्योतिष और युद्ध-ज्योतिष का युद्धजयार्णव; मन्वन्तर, वर्ण व आश्रम धर्म, आचार, श्राद्ध व प्रायश्चित्त; प्रत्येक तिथि के व्रत, दान व महादान, सन्ध्या व गायत्री; राजधर्म, राज्य-नीति, शकुन, स्त्री-पुरुष लक्षण, रत्न व वास्तु; धनुर्वेद व व्यवहार-विधि; ऋक्, यजुः, साम व अथर्व विधान; राजवंश; आयुर्वेद, औषधियाँ, और गज व अश्व की देखभाल; मन्त्र, विष-विद्या व तन्त्र; छन्द, शिक्षा, काव्य, नाटक, रस व अलङ्कार; व्याकरण व महान कोश; और अन्त में प्रलय, शरीर, नरक, अष्टाङ्ग योग, ब्रह्मज्ञान, अद्वैत, गीता-सार व यमगीता — 383 अध्याय, 11,155 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 15,400 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 11,155 संख्या, 383-अध्यायी पाठान्तर और छोड़े गए परिशिष्ट-खण्ड समझाती है।",
  [],1);
 /* eighth Mahapurana: sit after the Markandeya Purana, the seventh */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="markandeya-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["agni-purana"]=383;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["agni-purana"]={en:"383 adhyayas · 11,155 verses · complete",hi:"383 अध्याय · 11,155 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["agni-purana"]=["/assets/books/822392cd7a4258a3c1bc.json","/assets/books/18d2a2640b2088129a9b.json","/assets/books/71fe5376bdbc5f355d7b.json","/assets/books/e871e741340f833af5df.json","/assets/books/2bbad92e5b29d19c908b.json","/assets/books/21848d4f1bb7bd50e65d.json","/assets/books/e58d94b8762715a064e2.json","/assets/books/6e9f8756bffa2b2f315f.json","/assets/books/483e4547c554a771183e.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["agni-purana"]="agni purana agneya purana vahni purana agni vasishtha suta naimisha avatar matsya kurma varaha narasimha vamana parashurama rama krishna buddha kalki ramayana mahabharata harivamsha creation sarga puja diksha mandala temple architecture vastu iconography pratishtha kunda homa fire bhuvanakosha tirtha gaya bharatavarsha jyotisha yuddhajayarnava manvantara varna ashrama achara shraddha prayashchitta vrata ekadashi shivaratri dana mahadana sandhya gayatri rajadharma rajaniti shadgunya shakuna omens samudrika lakshana ratna gems dhanurveda archery vyavahara law dayabhaga rigvidhana yajurvidhana samavidhana atharvavidhana shanti ayurveda medicine dhanvantari vriksha ayurveda elephant horse gaja ashva mantra tantra kubjika tvarita malini poison visha chandas metre shiksha kavya nataka rasa riti alankara guna dosha vyakarana grammar sandhi samasa karaka taddhita krit lexicon kosha amarakosha pralaya naraka yoga yama niyama asana pranayama dhyana samadhi brahma jnana advaita gita sara yama gita nachiketa अग्नि पुराण आग्नेय पुराण वह्नि पुराण अग्नि वसिष्ठ सूत नैमिष अवतार मत्स्य कूर्म वराह नृसिंह वामन परशुराम राम कृष्ण बुद्ध कल्कि रामायण महाभारत हरिवंश सृष्टि पूजा दीक्षा मण्डल मन्दिर वास्तु मूर्ति प्रतिष्ठा कुण्ड होम भुवनकोश तीर्थ गया भारतवर्ष ज्योतिष युद्धजयार्णव मन्वन्तर वर्ण आश्रम आचार श्राद्ध प्रायश्चित्त व्रत एकादशी शिवरात्रि दान महादान सन्ध्या गायत्री राजधर्म राजनीति षाड्गुण्य शकुन सामुद्रिक लक्षण रत्न धनुर्वेद व्यवहार दायभाग ऋग्विधान यजुर्विधान सामविधान अथर्वविधान शान्ति आयुर्वेद औषध धन्वन्तरि वृक्षायुर्वेद गज अश्व मन्त्र तन्त्र कुब्जिका त्वरिता मालिनी विष छन्द शिक्षा काव्य नाटक रस रीति अलङ्कार गुण दोष व्याकरण सन्धि समास कारक तद्धित कृत् कोश प्रलय नरक योग यम नियम आसन प्राणायाम ध्यान समाधि ब्रह्मज्ञान अद्वैत गीता सार यमगीता नचिकेता";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["agni-purana"]={en:"Attributed to Vyasa · Agni to Vasishtha · Suta to the Naimisha sages",hi:"व्यास को आरोपित · अग्नि से वसिष्ठ को · सूत से नैमिष मुनियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["agni-purana"]={t:{en:"383 adhyayas · 11,155 verses · complete",hi:"383 अध्याय · 11,155 श्लोक · संपूर्ण"},
   items:["Adhyayas 1-16 · Avatars and Itihasa summaries · 393 verses","Adhyayas 17-20 · Creation and lineages · 111 verses","Adhyayas 21-106 · Puja, diksha, mandala, temple architecture, iconography, pratishtha, vastu · 2,792 verses","Adhyayas 107-120 · Creation, bhuvanakosha, tirthas, Gaya, Bharatavarsha · 411 verses","Adhyayas 121-149 · Jyotisha and Yuddhajayarnava · 647 verses","Adhyayas 150-174 · Manvantaras, varna-ashrama dharma, achara, shraddha, prayashchitta · 714 verses","Adhyayas 175-217 · Vratas, dana, mantra, sandhya, Gayatri · 832 verses","Adhyayas 218-248 · Rajadharma, statecraft, omens, lakshana, gems, vastu · 1,007 verses","Adhyayas 249-252 · Dhanurveda · 104 verses","Adhyayas 253-258 · Vyavahara law · 316 verses","Adhyayas 259-262 · Rig, Yajur, Sama and Atharva vidhana · 233 verses","Adhyayas 263-278 · Shanti rites, Veda shakhas, royal lineages · 455 verses","Adhyayas 279-292 · Ayurveda, medicines, elephant and horse care · 552 verses","Adhyayas 293-327 · Mantra, poison-lore, tantra, shanti kalpas · 861 verses","Adhyayas 328-347 · Chandas, shiksha, kavya, nataka, rasa, riti, alankara · 482 verses","Adhyayas 348-367 · Grammar and lexicography · 623 verses","Adhyayas 368-383 · Pralaya, body, naraka, yoga, Brahma-jnana, Advaita, Gita-sara, Yama-gita · 622 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["agni-purana"]={src:"/assets/img/a2354bf6b88a51d52468.webp",lic:"CC BY-SA 3.0",page:"https://commons.wikimedia.org/wiki/File:Brahmana_performing_fire_sacrifice.JPG"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["agni-purana"]=["agni-purana","A priest performs homa before the sacred fire — kunda and fire rites are taught at adhyayas 24 and 75 of this Purana","पुरोहित पवित्र अग्नि के सम्मुख होम करते हुए — कुण्ड व अग्नि-कार्य इस पुराण के अध्याय 24 व 75 पर उपदिष्ट हैं"];
 /* verse-jump: "Agni Purana 1.4", "Agneya Purana 383.51",
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefAp=parseVerseRef;
  var AP_COUNTS=[18,17,22,20,14,49,22,16,31,34,13,54,29,27,14,13,16,44,28,23,27,8,23,59,50,7,76,5,50,35,48,12,53,41,18,22,14,50,21,31,36,25,28,49,15,13,13,14,27,42,17,16,22,48,9,31,26,34,57,35,50,13,21,44,23,30,5,18,23,9,7,50,17,83,66,14,24,69,41,13,93,24,53,58,31,21,23,52,5,18,17,59,42,17,60,124,87,6,5,9,13,30,21,34,39,24,19,33,24,6,14,7,7,41,74,43,64,9,28,42,79,25,33,24,52,36,20,14,5,19,20,26,41,3,6,6,19,15,13,17,16,20,17,37,31,22,9,7,15,31,18,5,17,19,31,16,42,69,15,5,31,19,42,14,29,22,44,41,41,46,17,22,54,24,62,7,20,29,5,3,3,4,18,23,16,2,9,15,15,7,11,11,6,8,6,23,16,16,11,19,16,23,24,18,9,20,6,13,63,35,72,36,10,41,49,19,13,35,72,24,14,26,34,43,34,21,67,9,32,13,36,38,26,25,17,66,19,23,48,32,68,73,26,7,27,15,31,6,38,19,13,34,66,27,50,36,53,84,99,84,25,25,33,29,18,20,24,31,39,15,22,29,39,23,51,25,16,41,63,48,33,13,51,13,77,24,33,66,55,8,24,44,51,41,29,19,8,21,51,33,18,26,16,41,17,18,26,23,17,41,36,25,28,23,14,5,34,22,10,48,15,3,21,13,23,26,19,3,5,22,19,10,6,30,4,21,38,27,54,10,20,33,65,32,18,25,40,24,3,13,73,13,9,25,18,30,11,30,8,95,38,40,78,29,11,48,27,27,46,43,39,36,21,34,22,44,24,22,32,66,58,37,71];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/(^|\s)(agni|agneya|vahni)(\s|$)|अग्नि|आग्नेय/.test(name)&&adh>=1&&adh<=AP_COUNTS.length&&ver>=1&&ver<=AP_COUNTS[adh-1]){
     var vref=adh+"."+ver,sec=adh-1;
     return verseEntry("agni-purana",T("Agni Purana","अग्नि पुराण"),adh,ver,
      T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
      function(){openBook("agni-purana",sec);
       var tries=0,waitAp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["agni-purana"]){clearInterval(waitAp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitAp)},150)});
    }
   }
   return _parseVerseRefAp(raw);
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
  var _bookBadgeAp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="agni-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 11,155 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 11,155 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeAp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
