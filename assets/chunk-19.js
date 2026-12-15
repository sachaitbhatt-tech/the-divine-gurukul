



/* Padma Purana complete — second Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in twenty-seven lazy chunked JSON
   files, loaded only when the book opens. 693 adhyayas in seven
   khandas (Srishti 82, Bhumi 125, Svarga 62, Brahma 26, Patala 117,
   Uttara 255, Kriya 26), 49,614 numbered verses counted gapless.
   Primary text: the open-licence Sanskrit Wikisource transcription,
   cross-checked adhyaya by adhyaya against the Pramana (indike.org)
   Padmapurana 1-7 contents and the Wikisource vishayanukramanika
   counts; five adhyayas truncated on Wikisource are completed from
   cross-checked sources, verified at the join. The traditional
   55,000 reckoning, the seven-khanda western recension (other
   recensions arrange five or six khandas), numbering slips and
   renumbering are disclosed in the book source note. Skanda,
   Bhavishya and Brahmavaivarta Puranas are not yet in this
   Granthagar, so no claim is made that all eighteen Mahapuranas
   are complete here. Typographic cover only; inside, a verified
   photograph of Pushkar Lake and its ghats, Rajasthan (Wikimedia
   Commons, CC BY-SA 4.0) — Pushkara, where Brahma's lotus fell and
   his yajna was held, is glorified in the Srishti Khanda (17-23).
   Improvements alongside, section by section: Search — Padma
   verse-jump joins Popular searches; Granthagar — books
   introduction now names the Padma among the complete Mahapuranas
   with the live count; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (101
   granthas, 96 complete) and Padma named in the Purana list.
   Downloads and pricing need no change: the generic lazy-book path
   already gives book-style PDF + Text in every site language (no
   HTML) and auto-detected rupee/dollar pricing with no toggle,
   verified for this book in this build. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="padma-purana"}).length)return;
 var b=bk("padma-purana","Itihasa & Purana","पद्म","#8e2a4e","Padma Purana","पद्म पुराण","पद्मपुराणम्",
  "Complete text — the Padma Purana, second of the eighteen Mahapuranas, named for the golden lotus in which Brahma appeared at creation, now complete in this Granthagar in all seven khandas: Srishti, creation from the lotus, Lakshmi, Daksha, the lineages, Pushkara and Prayaga, shraddha, dana and vrata; Bhumi, kathas of the home — Shivasharma, Suvrata, Vena and Prithu, Sukala, Yayati, Chyavana and the guru-tirtha; Svarga, the lokas and the tirthas from the Narmada to Kashi, Gaya and Prayaga, sadachara and the ashrama dharmas; Brahma, Vishnu's devotees, Ekadashi, Janmashtami, Radhashtami, Tulasi and Kartika; Patala, Rama's Ashvamedha entire, Vrindavana, Vaishakha and the Shiva-Raghava dialogue; Uttara, the largest, Jalandhara and Vrinda, the Ekadashi kathas, Kartika and Magha, Gita-mahatmya and Bhagavata-mahatmya; and Kriya, the Kriyayogasara, Vishnu-bhakti for the Kali age. 693 adhyayas, 49,614 verses, with IAST transliteration and clearly labelled Hindi-English adhyaya summaries.",
  "संपूर्ण पाठ — पद्म पुराण, अठारह महापुराणों में दूसरा, सृष्टि के समय ब्रह्मा के आविर्भाव वाले स्वर्ण-कमल के नाम पर, अब इस ग्रन्थागार में सातों खण्डों सहित संपूर्ण: सृष्टि, कमल से सृष्टि, लक्ष्मी, दक्ष, वंशावलियाँ, पुष्कर और प्रयाग, श्राद्ध, दान और व्रत; भूमि, गृह की कथाएँ — शिवशर्मा, सुव्रत, वेन और पृथु, सुकला, ययाति, च्यवन और गुरु-तीर्थ; स्वर्ग, लोक और नर्मदा से काशी, गया और प्रयाग तक के तीर्थ, सदाचार और आश्रम-धर्म; ब्रह्म, विष्णु-भक्त, एकादशी, जन्माष्टमी, राधाष्टमी, तुलसी और कार्तिक; पाताल, राम का अश्वमेध सम्पूर्ण, वृन्दावन, वैशाख और शिव-राघव संवाद; उत्तर, सबसे बड़ा, जालन्धर और वृन्दा, एकादशी-कथाएँ, कार्तिक और माघ, गीता-माहात्म्य और भागवत-माहात्म्य; और क्रिया, क्रियायोगसार, कलियुग के लिए विष्णु-भक्ति। 693 अध्याय, 49,614 श्लोक, IAST लिप्यन्तरण और स्पष्ट चिह्नित हिन्दी-अङ्ग्रेज़ी अध्याय-सार सहित।",
  [],1);
 /* second Mahapurana: sit after the Brahma Purana, the first */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="brahma-purana"){mi=i;break}
 if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="brahmanda-purana"){mi=j;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["padma-purana"]=693;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["padma-purana"]={en:"693 adhyayas · 49,614 verses · seven khandas · complete",hi:"693 अध्याय · 49,614 श्लोक · सात खण्ड · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["padma-purana"]=[];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["padma-purana"]="padma purana padmapurana padma lotus golden lotus brahma pushkara pushkar pulastya bhishma suta ugrashravas naimisha srishti khanda bhumi khanda svarga khanda brahma khanda patala khanda uttara khanda kriya khanda kriyayogasara lakshmi samudra manthana daksha yajna gayatri savitri prayaga shraddha dana vrata shivasharma suvrat sumana vena prithu sukala yayati nahusha chyavana kunjila kunj ala guru tirtha matri pitri tirtha narmada kurukshetra kashi varanasi gaya yamuna sadachara ekadashi janmashtami radhashtami tulasi kartika rama ashvamedha ramashvamedha shatrughna lava kusha vrindavana vaishakha shiva raghava bhasma vibhuti jalandhara vrinda magha gita mahatmya bhagavata mahatmya kalindi dvaraka madhuvana indraprastha jaimini vyasa ganga purushottama puri";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["padma-purana"]={en:"Attributed to Vyasa · Suta to the sages of Naimisha · Pulastya to Bhishma",hi:"व्यास को आरोपित · सूत नैमिष के ऋषियों को · पुलस्त्य भीष्म को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["padma-purana"]={t:{en:"693 adhyayas · 49,614 verses · complete",hi:"693 अध्याय · 49,614 श्लोक · संपूर्ण"},
   items:["1.1-1.2 · Srishti Khanda: The Purana descends · 187 verses","1.3-1.9 · Srishti Khanda: Creation unfolds · 987 verses","1.10-1.16 · Srishti Khanda: The pitris and shraddha, the Yadu line, the avataras of Vishnu, Rudra, the sacred kshetra and the Gayatri. · 1,569 verses","1.17-1.23 · Srishti Khanda: Savitri and Gayatri, Brahma's sacrifice at Pushkara and the glory of Pushkara, with the rite of sacred · 2,001 verses","1.24-1.29 · Srishti Khanda: Vratas of the year and acts of dana and pratishtha · 276 verses","1.30-1.39 · Srishti Khanda: Vishnupada, the Shivaduti story, the descent of the tirthas, Markandeya's ashrama and Rama's dialogue with · 1,863 verses","1.40-1.44 · Srishti Khanda: The war of gods and asuras, Gauri's marriage to Shiva and the birth of Kumara who slays Taraka. · 1,361 verses","1.45-1.49 · Srishti Khanda: Narasimha's manifestation, the samskaras, Garuda's birth and the glory of the cow. · 906 verses","1.50-1.58 · Srishti Khanda: The Panchakhyana tales · 836 verses","1.59-1.64 · Srishti Khanda: The glory of Tulasi and of Ganga, and hymns to Ganapati. · 563 verses","1.65-1.75 · Srishti Khanda: The long devasura wars · 502 verses","1.76-1.82 · Srishti Khanda: Punya and vratas, the Bhadreshvara tale, worship of Surya and the grahas, and the Srishti Khanda closes. · 472 verses","2.1-2.4 · Bhumi Khanda: The Bhumi Khanda opens with Shivasharma and his sons, tested in devotion to their father. · 217 verses","2.5-2.10 · Bhumi Khanda: Gods and asuras · 402 verses","2.11-2.27 · Bhumi Khanda: The tales of Suvrata and Sumana · 805 verses","2.28-2.29 · Bhumi Khanda: Prithu is consecrated and the earth yields her gifts to the righteous king. · 212 verses","2.30-2.40 · Bhumi Khanda: The Vena upakhyana · 608 verses","2.41-2.61 · Bhumi Khanda: Within the Vena tale, the story of Sukala · 1,062 verses","2.62-2.84 · Bhumi Khanda: The matri-pitri tirtha · 1,232 verses","2.85-2.105 · Bhumi Khanda: The guru-tirtha and the Chyavana story · 1,244 verses","2.106-2.123 · Bhumi Khanda: Nahusha and Kamoda within the guru-tirtha teaching, until the Chyavana story is completed. · 655 verses","2.124-2.125 · Bhumi Khanda: The Bhumi Khanda closes with the fruit of hearing the five khandas of the Padma Purana. · 77 verses","3.1-3.10 · Svarga Khanda: The Svarga Khanda opens with creation anew, the lokas, Meru and the geography of the earth and its varshas. · 370 verses","3.11-3.34 · Svarga Khanda: Narada guides Yudhishthira through the tirthas · 1,386 verses","3.35-3.39 · Svarga Khanda: The glory of Varanasi and of Gaya and the other tirthas of the pilgrim road. · 282 verses","3.40-3.49 · Svarga Khanda: Prayaga and Yamuna mahatmya · 278 verses","3.50-3.62 · Svarga Khanda: Vishnu-bhakti praised, karma-yoga, sadachara and the dharmas of the ashramas, and the Svarga Khanda closes. · 740 verses","4.1-4.8 · Brahma Khanda: Vyasa teaches Jaimini the way of devotion in the Kali age · 301 verses","4.9-4.14 · Brahma Khanda: The churning of the ocean retold, the protection of brahmanas and the Janmashtami vrata. · 315 verses","4.15-4.26 · Brahma Khanda: Harivasara and Ekadashi, charanodaka, Radha-Damodara worship in Kartika, Tulasi and the Vishnu-panchaka. · 452 verses","5.1-5.68 · Patala Khanda: Shesha tells Vatsyayana the Ramashvamedha entire · 4,316 verses","5.69-5.83 · Patala Khanda: The Vrindavana mahatmya · 1,286 verses","5.84-5.104 · Patala Khanda: Narada teaches Ambarisha the Vaishakha mahatmya · 1,755 verses","5.105-5.117 · Patala Khanda: The Shiva-Raghava dialogue · 2,127 verses","6.1-6.18 · Uttara Khanda: Narada tells Yudhishthira the Jalandhara upakhyana · 1,143 verses","6.19-6.37 · Uttara Khanda: Tirthas and vratas taught by Shiva to Narada · 966 verses","6.38-6.63 · Uttara Khanda: The Ekadashi kathas of the whole year, month by month, from Mokshada to Kamada, with Chaturmasya begun. · 1,170 verses","6.64-6.87 · Uttara Khanda: Chaturmasya and its udyapana, Yama worship, the Vishnu Sahasranama and its glory, Rama-raksha, dana-dharma, · 1,401 verses","6.88-6.124 · Uttara Khanda: Krishna teaches Satyabhama the Kartika mahatmya · 1,417 verses","6.125-6.132 · Uttara Khanda: Vasishtha teaches Dilipa the Magha mahatmya · 1,224 verses","6.133-6.173 · Uttara Khanda: A pilgrimage of tirthas in Uma-Maheshvara dialogue · 983 verses","6.174-6.175 · Uttara Khanda: The arising of Narasimha. · 152 verses","6.176-6.192 · Uttara Khanda: The Gita-mahatmya · 960 verses","6.193-6.198 · Uttara Khanda: The Bhagavata-mahatmya · 558 verses","6.199-6.222 · Uttara Khanda: The Kalindi mahatmya · 1,729 verses","6.223-6.252 · Uttara Khanda: Vaishnava teaching in Uma-Maheshvara dialogue · 2,717 verses","6.253-6.255 · Uttara Khanda: Vishnu-puja and Vaishnava achara, the hundred and eight names of Ramachandra, and the Uttara Khanda closes. · 376 verses","7.1-7.4 · Kriya Khanda: Jaimini asks Vyasa for the Kriyayogasara, the practice of devotion for the Kali age; creation and Prayaga are · 361 verses","7.5-7.10 · Kriya Khanda: Bhakti kathas of the Kali age, the glory of Ganga and of her waters. · 881 verses","7.11-7.16 · Kriya Khanda: The rite of Hari-puja through the day, ashvattha, and the glory of worship and dana. · 667 verses","7.17-7.21 · Kriya Khanda: Purushottama kshetra and its mahatmya, and the glory of all dana · 730 verses","7.22-7.26 · Kriya Khanda: Ekadashi and Tulasi mahatmya, the dharmas of the yugas, and the Padma Purana closes with its own glory. · 534 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["padma-purana"]={src:"/assets/img/aa3d6e160f1fcc2ffaf2.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Pushkar_Ghats.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["padma-purana"]=["padma-purana","Pushkar Lake and its ghats, Rajasthan — Pushkara, where Brahma's lotus fell and his yajna was held, is glorified in the Srishti Khanda (17-23)","पुष्कर सरोवर और उसके घाट, राजस्थान — पुष्कर, जहाँ ब्रह्मा का कमल गिरा और उनका यज्ञ हुआ, सृष्टिखण्ड (17-23) में महिमामण्डित है"];
 /* verse-jump: "Padma Purana 1.1.1", "Padma 5.54.37",
    "Ramashvamedha 54.37" (Patala), "Kriyayogasara 26.55" (Kriya),
    plain "Padma 1.1" defaults to the Srishti Khanda; Devanagari
    digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefPp=parseVerseRef;
  var PP_COUNTS=[[67,120,206,137,96,79,114,163,192,127,95,140,413,213,391,190,331,473,369,172,319,194,143,61,37,28,60,32,58,202,154,156,185,419,100,128,171,194,154,196,320,111,516,218,197,208,173,194,134,313,88,103,77,51,57,45,46,56,211,142,43,125,31,11,127,19,51,9,23,21,28,37,40,45,102,142,105,65,37,29,49,45],[58,27,72,60,111,33,83,105,20,50,46,128,35,47,22,21,58,42,75,60,37,49,45,51,26,32,31,121,91,85,19,75,35,47,15,57,61,41,127,46,84,75,82,11,32,66,65,27,54,63,53,47,109,25,25,37,38,43,34,32,60,82,29,95,9,225,115,17,39,11,27,32,17,29,35,33,108,64,40,19,74,28,83,21,76,96,39,54,51,54,40,37,43,61,32,52,114,78,45,14,57,74,139,24,64,19,16,35,63,25,15,8,48,30,45,31,33,41,43,50,52,39,62,26,51],[31,34,75,26,19,65,15,39,41,25,36,13,25,38,82,19,22,122,36,82,52,108,34,38,35,106,96,25,51,41,210,25,65,25,50,13,19,73,127,40,22,24,57,22,35,26,20,15,17,39,68,47,90,40,94,46,78,36,31,43,103,25],[34,37,35,53,38,37,44,23,22,25,86,64,85,33,60,29,28,24,30,34,35,42,33,58,37,42],[42,40,34,54,50,43,38,37,63,74,83,86,67,65,54,54,82,30,60,93,48,63,88,60,35,69,48,75,53,77,57,26,63,81,71,93,67,63,56,57,33,78,62,80,60,38,55,76,69,57,71,69,37,37,79,64,67,78,86,67,62,47,78,80,80,182,87,38,118,65,103,154,56,204,55,9,65,46,68,69,66,91,117,109,77,47,80,30,69,58,14,123,15,159,150,142,107,127,93,39,57,32,57,170,239,112,95,79,112,98,53,147,56,492,97,305,242],[70,18,52,52,93,46,86,26,38,53,68,64,51,71,72,39,89,155,18,42,28,49,46,23,42,21,58,43,26,116,45,71,51,95,68,32,92,118,47,49,53,54,54,39,60,50,39,25,39,20,64,34,37,29,44,23,41,36,28,54,68,43,22,121,20,85,13,20,75,32,331,17,12,26,26,42,62,91,16,169,42,39,33,31,30,41,27,45,30,31,30,30,32,28,31,33,33,29,34,32,31,32,31,29,29,31,26,30,33,32,31,30,34,29,29,28,32,60,53,92,37,103,42,95,171,79,177,298,298,19,29,153,40,31,101,19,23,15,46,16,45,13,26,29,16,8,7,9,11,14,100,45,23,72,40,15,11,14,13,5,17,18,5,9,10,8,8,71,11,5,4,4,6,97,55,62,60,38,24,104,34,32,60,99,110,62,61,45,46,33,27,63,84,74,78,87,114,121,47,118,104,58,69,143,51,63,69,68,59,70,50,55,82,111,58,101,50,54,52,54,53,90,80,80,59,93,80,107,180,31,48,70,19,39,64,27,29,155,31,60,81,369,53,95,391,70,42,19,111,91,28,115,180,69,127],[38,111,98,114,204,200,128,110,161,78,170,120,169,43,107,58,265,54,117,160,134,147,178,67,87,55]];
  var PP_OFFSET=[0,82,207,269,295,412,667];
  var PP_KHANDA=[[T("Srishti Khanda","सृष्टिखण्ड")],[T("Bhumi Khanda","भूमिखण्ड")],[T("Svarga Khanda","स्वर्गखण्ड")],[T("Brahma Khanda","ब्रह्मखण्ड")],[T("Patala Khanda","पातालखण्ड")],[T("Uttara Khanda","उत्तरखण्ड")],[T("Kriya Khanda","क्रियाखण्ड")]];
  function ppEntry(part,adh,ver){
   if(part<1||part>7||adh<1||adh>PP_COUNTS[part-1].length||ver<1||ver>PP_COUNTS[part-1][adh-1])return null;
   var vref=part+"."+adh+"."+ver;
   var sec=PP_OFFSET[part-1]+adh-1;
   return verseEntry("padma-purana",T("Padma Purana","पद्म पुराण"),adh,ver,
    PP_KHANDA[part-1][0]+" · "+T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
    function(){openBook("padma-purana",sec);
     var tries=0,waitPp=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["padma-purana"]){clearInterval(waitPp);upGoRef(vref)}
      else if(tries>120)clearInterval(waitPp)},150)});
  }
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m3=/^(.+?)\s+(\d{1})[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m3){
    var name3=(typeof fold==="function")?fold(m3[1].trim()):m3[1].toLowerCase();
    if(/(^|\s)(padma|padm)(\s|$)|पद्म/.test(name3)){
     var e3=ppEntry(+m3[2],+m3[3],+m3[4]);
     if(e3)return e3;
    }
   }
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/ramashvamedha|rama\s*ashvamedha|रामाश्वमेध/.test(name)){
     var er=ppEntry(5,adh,ver);
     if(er)return er;
    }
    if(/kriyayogasara|kriya\s*yoga\s*sara|क्रियायोगसार/.test(name)){
     var ek=ppEntry(7,adh,ver);
     if(ek)return ek;
    }
    if(/(^|\s)(padma|padm)(\s|$)|पद्म/.test(name)){
     var e=ppEntry(1,adh,ver);
     if(e)return e;
    }
   }
   return _parseVerseRefPp(raw);
  };
 }
 /* Search: Padma verse-jump joins Popular searches */
 try{
  if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Padma Purana 5.54.37")<0)
   POPULAR.splice(2,0,"Padma Purana 5.54.37","Padma Purana 1.1.1");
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
 /* Granthagar introduction: live count + complete Mahapuranas incl. Padma */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Garuda and Brahmanda Puranas complete","Garuda, Brahmanda and Padma Puranas complete")
      .replace("the Brahma, Narada and Markandeya Puranas complete","the Brahma, Padma, Narada and Markandeya Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("गरुड और ब्रह्माण्ड पुराण","गरुड, ब्रह्माण्ड और पद्म पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgePp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="padma-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 49,614 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 49,614 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgePp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }

})();
