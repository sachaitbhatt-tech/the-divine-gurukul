
/* Markandeya Purana complete — seventh Mahapurana, added as a new
   complete grantha (there was no guided entry to complete in place;
   the Devi Mahatmyam, its adhyayas 81-93, already stands separately
   in this Granthagar and is not duplicated). Complete Sanskrit text
   in six lazy chunked JSON files, loaded only when the book opens.
   137 adhyayas, 6,312 numbered verses counted gapless and
   cross-checked adhyaya by adhyaya against the Sanskrit Wikisource
   transcription and the GRETIL e-text (1-93), with Pargiter's 1904
   public-domain translation for the chapter sequence; differences
   are explained in the book source note. Typographic cover only;
   inside, a verified photograph of Durga Mahishasuramardini
   (LACMA sculpture, CC BY-SA 4.0). */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="markandeya-purana"}).length)return;
 var b=bk("markandeya-purana","Itihasa & Purana","मा","#7a2e3f","Markandeya Purana","मार्कण्डेय पुराण","मार्कण्डेयपुराणम्",
  "Complete text — the Markandeya Purana, seventh of the eighteen Mahapuranas, now complete in this Granthagar: Jaimini's four questions on the Mahabharata answered by the dharma-birds of the Vindhya, Harishchandra, Madalasa and Alarka, the creation and the fourteen manvantaras, and at its heart the Devi Mahatmyam (Durga Saptashati) complete in its original place, adhyayas 81-93, followed by the Martanda (Surya) mahatmya and the solar dynasty to Dama — 137 adhyayas, 6,312 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The Purana's own reckoning of 6,800 verses and the traditional 9,000 are not the stored count; the source note inside the book explains the counted 6,312 and the cross-checks.",
  "संपूर्ण पाठ — मार्कण्डेय पुराण, अठारह महापुराणों में सातवाँ, अब इस ग्रन्थागार में संपूर्ण: विन्ध्य के धर्म-पक्षियों द्वारा जैमिनि के महाभारत-विषयक चार प्रश्नों के उत्तर, हरिश्चन्द्र, मदालसा और अलर्क, सृष्टि और चौदह मन्वन्तर, और इसके हृदय में देवीमाहात्म्य (दुर्गा सप्तशती) अपने मूल स्थान पर संपूर्ण, अध्याय 81-93, तत्पश्चात् मार्तण्ड (सूर्य) माहात्म्य और दम तक सूर्यवंश — 137 अध्याय, 6,312 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पुराण का अपना 6,800 श्लोकों का कथन और पारम्परिक 9,000 संग्रहित संख्या नहीं हैं; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 6,312 और मिलानों को समझाती है।",
  [],1);
 /* sit beside the Devi Bhagavata, before the standalone Devi Mahatmyam */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="devi-mahatmyam"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["markandeya-purana"]=137;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["markandeya-purana"]={en:"137 adhyayas · 6,312 verses · Devi Mahatmyam at 81-93 · complete",hi:"137 अध्याय · 6,312 श्लोक · देवीमाहात्म्य 81-93 पर · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["markandeya-purana"]=["/assets/books/1379ca2e1a51c989173e.json","/assets/books/a8c5f5f08515362e236b.json","/assets/books/4b7a1539d8fbe3cd273f.json","/assets/books/b7cc49dac50d97ad4d77.json","/assets/books/f7a767ddadf6165b70a1.json","/assets/books/e3ee87ef154b18327a4e.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["markandeya-purana"]="markandeya purana mārkaṇḍeya purāṇa markandeyapurana jaimini kraushtuki dharma birds vindhya harishchandra madalasa alarka dattatreya kuvalayashva ritadhvaja manvantara devi mahatmyam durga saptashati chandi suratha samadhi medhas mahishasura shumbha nishumbha madhu kaitabha surya martanda sanjna rajyavardhana nabhaga khanitra karandhama avikshit vaishalini marutta narishyanta dama vapushmat मार्कण्डेय पुराण मार्कण्डेयपुराणम् जैमिनि क्रौष्टुकि धर्मपक्षी विन्ध्य हरिश्चन्द्र मदालसा अलर्क दत्तात्रेय कुवलयाश्व ऋतध्वज मन्वन्तर देवीमाहात्म्य दुर्गा सप्तशती चण्डी सुरथ समाधि मेधा महिषासुर शुम्भ निशुम्भ मधु कैटभ सूर्य मार्तण्ड संज्ञा राज्यवर्धन नाभाग खनित्र करन्धम अवीक्षित वैशालिनी मरुत्त नरिष्यन्त दम वपुष्मान्";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["markandeya-purana"]={en:"Attributed to Vyasa · Markandeya to Jaimini and Kraushtuki",hi:"व्यास को आरोपित · मार्कण्डेय से जैमिनि व क्रौष्टुकि को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["markandeya-purana"]={t:{en:"137 adhyayas · 6,312 verses · Devi Mahatmyam at 81-93 · complete",hi:"137 अध्याय · 6,312 श्लोक · देवीमाहात्म्य 81-93 पर · संपूर्ण"},
   items:["Adhyayas 1-9 · Jaimini's four questions · Harishchandra · 700 verses","Adhyayas 10-44 · Jada's teaching · Madalasa & Alarka · yoga · 1,772 verses","Adhyayas 45-80 · Creation · geography · manvantaras 1-8 · 1,648 verses","Adhyayas 81-93 · Devi Mahatmyam complete · 588 verses","Adhyayas 94-100 · Future Manus · Ruci & Bhautya · 266 verses","Adhyayas 101-137 · Surya mahatmya · solar dynasty to Dama · 1,338 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["markandeya-purana"]={src:"/assets/img/224cca35a73f7febeca4.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:Durga_slaying_the_Buffalo_demon_Mahisuramardini_LACMA_M.70.42.8.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["markandeya-purana"]=["markandeya-purana","Durga Mahishasuramardini — stone sculpture (LACMA); the Devi Mahatmyam stands at adhyayas 81-93 of this Purana","दुर्गा महिषासुरमर्दिनी — पाषाण मूर्ति (LACMA); देवीमाहात्म्य इस पुराण के अध्याय 81-93 पर है"];
 /* verse-jump: "Markandeya Purana 81.1" / "मार्कण्डेय पुराण ८१.१" */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefMp=parseVerseRef;
  var MP_COUNTS=[57,65,85,59,26,37,69,269,33,95,32,39,17,94,81,90,25,58,37,57,104,50,115,43,18,40,31,36,46,25,65,39,16,118,57,10,42,20,65,41,26,17,83,40,73,44,36,45,80,97,121,32,44,32,23,25,64,81,29,15,78,31,65,19,26,42,7,46,70,39,29,42,16,61,77,58,42,35,13,11,78,70,44,38,79,20,26,61,39,27,51,38,17,31,26,48,38,10,69,44,27,22,14,38,27,65,11,29,77,43,18,25,37,36,23,76,51,21,19,39,23,30,27,64,32,46,39,36,39,25,51,34,63,37,15,38,41];
  window.parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(?:(.+?)\s+)?(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold((m[1]||"").trim()):(m[1]||"").toLowerCase();
    var a=+m[2],c=+m[3];
    if(/markandeya|mārkaṇḍeya|मार्कण्डेय|मार्कंडेय/.test(name)&&a>=1&&a<=137&&c>=1&&c<=MP_COUNTS[a-1]){
     var vref=a+"."+c;
     return verseEntry("markandeya-purana",T("Markandeya Purana","मार्कण्डेय पुराण"),a,c,
      T("Adhyaya ","अध्याय ")+a+" · "+T("Verse ","श्लोक ")+c,
      function(){openBook("markandeya-purana",a-1);
       var tries=0,waitMp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["markandeya-purana"]){clearInterval(waitMp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitMp)},150)});
    }
   }
   return _parseVerseRefMp(raw);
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
  var _bookBadgeMp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="markandeya-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 6,312 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 6,312 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeMp(bk2);
  };
 }
})();
