/* z265: Rigveda complete (lazy full text, Source at end).
   Sachait: "Veda bhi complete nhi hai", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / स्रोत" option at the end, no source clutter.
   The guided Rigveda entry becomes the complete Samhita of the
   Shakala recension: 10 mandalas, 1,028 suktas, 10,552 mantras,
   Sanskrit and IAST complete, Hindi-English meaning as an honest
   summary of each mandala. Base text: the accented text
   transcribed on Sanskrit Wikisource, served structured by the
   Vedic Scriptures Sanskrit API; accent marks and the edition's
   svarita digit not shown, as in the other Vedas kept here;
   pluta digit kept as printed. Ancient text public domain.
   With this, all four Vedas stand complete in the Gurukul.
   Typographic cover and front Download already on the card; no
   counts on the card. Next in the books plan: Gheranda and
   Shiva Samhita, Narada/Shandilya Bhakti Sutra. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='rigveda'){
        b.full=true; b.ch=[];
        b.aboutEn="The complete Rigveda Samhita of the Shakala recension — all 10 mandalas, 1,028 suktas and 10,552 mantras: the oldest hymns of Bharat, from Agnimile and the Gayatri to the Purusha, Nasadiya and Samjnana hymns.";
        b.aboutHi="शाकल शाखा की संपूर्ण ऋग्वेदसंहिता — सभी 10 मण्डल, 1,028 सूक्त और 10,552 मन्त्र: भारत के प्राचीनतम सूक्त, अग्निमीळे और गायत्री से पुरुष, नासदीय और संज्ञान सूक्तों तक।";
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['rigveda']=["/assets/books/7cde2d2420fef57b.json", "/assets/books/993b568d8df0b9c7.json", "/assets/books/5bc1d2be2cce9a1e.json", "/assets/books/c7b9359461b905df.json", "/assets/books/0436aab28cd17d13.json", "/assets/books/0bbd13b2b296ce54.json", "/assets/books/d76466e5820dd7a5.json"];
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['rigveda']=[["Mandala 1 · Hymns of many seers — Agni, Indra, Ushas", "मण्डल 1 · अनेक ऋषियों के सूक्त — अग्नि, इन्द्र, उषा", "मण्डलम् १"], ["Mandala 2 · The Gritsamada family book", "मण्डल 2 · गृत्समद-वंश का मण्डल", "मण्डलम् २"], ["Mandala 3 · The Vishvamitra family book — the Gayatri", "मण्डल 3 · विश्वामित्र-वंश का मण्डल — गायत्री", "मण्डलम् ३"], ["Mandala 4 · The Vamadeva family book", "मण्डल 4 · वामदेव-वंश का मण्डल", "मण्डलम् ४"], ["Mandala 5 · The Atri family book", "मण्डल 5 · अत्रि-वंश का मण्डल", "मण्डलम् ५"], ["Mandala 6 · The Bharadvaja family book", "मण्डल 6 · भरद्वाज-वंश का मण्डल", "मण्डलम् ६"], ["Mandala 7 · The Vasishtha family book", "मण्डल 7 · वसिष्ठ-वंश का मण्डल", "मण्डलम् ७"], ["Mandala 8 · The Kanva and Angiras hymns", "मण्डल 8 · कण्व और आङ्गिरस सूक्त", "मण्डलम् ८"], ["Mandala 9 · The Soma Pavamana mandala", "मण्डल 9 · सोम पवमान मण्डल", "मण्डलम् ९"], ["Mandala 10 · Hymns of inquiry — Purusha, Nasadiya, Samjnana", "मण्डल 10 · जिज्ञासा के सूक्त — पुरुष, नासदीय, संज्ञान", "मण्डलम् १०"], ["Source", "स्रोत", "स्रोतः"]];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['rigveda']=['10 mandalas · 1,028 suktas · 10,552 mantras · complete text','10 मण्डल · 1,028 सूक्त · 10,552 मन्त्र · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['rigveda']="rigveda rig shakala gayatri purusha sukta nasadiya samjnana ekam sat vak devi sukta vishvamitra vasishtha bharadvaja atri vamadeva gritsamada kanva soma pavamana agnimile ऋग्वेद ऋक् शाकल गायत्री पुरुष सूक्त नासदीय संज्ञान एकं सत् वाक् देवी सूक्त विश्वामित्र वसिष्ठ भरद्वाज अत्रि वामदेव गृत्समद कण्व सोम पवमान अग्निमीळे";
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['rigveda']={en:'The Vedic seers',hi:'वैदिक ऋषिगण'};
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['rigveda']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:["मण्डल 1 · अनेक ऋषियों के सूक्त — अग्नि, इन्द्र, उषा", "मण्डल 2 · गृत्समद-वंश का मण्डल", "मण्डल 3 · विश्वामित्र-वंश का मण्डल — गायत्री", "मण्डल 4 · वामदेव-वंश का मण्डल", "मण्डल 5 · अत्रि-वंश का मण्डल", "मण्डल 6 · भरद्वाज-वंश का मण्डल", "मण्डल 7 · वसिष्ठ-वंश का मण्डल", "मण्डल 8 · कण्व और आङ्गिरस सूक्त", "मण्डल 9 · सोम पवमान मण्डल", "मण्डल 10 · जिज्ञासा के सूक्त — पुरुष, नासदीय, संज्ञान", "स्रोत"]};
  }
  if(typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['rigveda']){
    var gi=GRANTHA_INTROS['rigveda'];
    if(gi.en&&gi.en[1])gi.en[1]="This Gurukul now keeps the complete Rigveda Samhita of the Shakala recension — all 10 mandalas, 1,028 suktas and 10,552 mantras, from Agnimile to the closing Samjnana hymn. Read one hymn at sunrise if you can; the Rigveda was composed for the ear and the open sky. Let the questions stay questions — that honesty is part of its teaching.";
    if(gi.hi&&gi.hi[1])gi.hi[1]="यह गुरुकुल अब शाकल शाखा की संपूर्ण ऋग्वेदसंहिता रखता है — सभी 10 मण्डल, 1,028 सूक्त और 10,552 मन्त्र, अग्निमीळे से अन्तिम संज्ञान सूक्त तक। हो सके तो सूर्योदय पर एक सूक्त पढ़ें; ऋग्वेद कान और खुले आकाश के लिए रचा गया था। प्रश्नों को प्रश्न ही रहने दें — यही ईमानदारी इसकी शिक्षा का भाग है।";
    gi.src={en:"Source note: complete Rigveda Samhita, Shakala recension, 10 mandalas, 1,028 suktas, 10,552 mantras, following the accented text transcribed on Sanskrit Wikisource as served by the Vedic Scriptures Sanskrit API; meaning is given as a summary of each mandala. Full source at the end of the book.",hi:"स्रोत-टिप्पणी: संपूर्ण ऋग्वेदसंहिता, शाकल शाखा, 10 मण्डल, 1,028 सूक्त, 10,552 मन्त्र, संस्कृत विकिस्रोत पर प्रतिलिखित स्वरयुक्त पाठ के अनुसार जैसा वैदिक स्क्रिप्चर्स संस्कृत API द्वारा उपलब्ध है; अर्थ प्रत्येक मण्डल के सार-रूप में है। पूरा स्रोत पुस्तक के अन्त में है।"};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    var giSrc=document.querySelector('.granthaIntro .giSrc');
    if(giSrc&&/Rigveda|ऋग्वेद/.test(giSrc.textContent)
       &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['rigveda']){
      var isHi=/[\u0900-\u097F]/.test(giSrc.textContent)&&giSrc.textContent.indexOf('Source note')<0;
      giSrc.textContent=isHi?GRANTHA_INTROS['rigveda'].src.hi:GRANTHA_INTROS['rigveda'].src.en;
    }
    document.querySelectorAll('.granthaIntro p').forEach(function(p){
      if(p.textContent.indexOf('presents a guided selection of representative hymns')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['rigveda']){
        p.textContent=GRANTHA_INTROS['rigveda'].en[1];
      }
      if(p.textContent.indexOf('प्रतिनिधि सूक्तों का मार्गदर्शित चयन')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['rigveda']){
        p.textContent=GRANTHA_INTROS['rigveda'].hi[1];
      }
    });
  }catch(e){}
 }catch(e){}
})();
