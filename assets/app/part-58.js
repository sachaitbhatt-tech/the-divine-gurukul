/* z266: Gheranda Samhita complete (lazy full text, Source at end).
   Sachait: "Sab pure karo", "Lagataar books jodo or jo complete
   nhi hai unhein complete karte jao", book rule: complete the
   book, one quiet "Source / स्रोत" option at the end, no source
   clutter in pages. The guided Gheranda Samhita entry becomes
   the complete text: seven upadeshas, 368 verses with the
   opening mangala, Sanskrit and IAST complete, Hindi-English
   meaning as an honest summary of each upadesha. Base text:
   Peter Thomi's edition as transcribed in the GRETIL e-text
   (CC BY-NC-SA 4.0), chapter/verse counts cross-checked against
   the proofread ITRANS text at sanskritdocuments.org; the later
   three-verse appendix found in some editions is noted in the
   Source and not included. Cleansing practices and breath
   retentions carry a learn-from-a-teacher safety note, not
   medical advice. Typographic cover and front Download already
   on the card; no counts on the card. Next in the books plan:
   Shiva Samhita, Narada/Shandilya Bhakti Sutra. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='gheranda-samhita'){
        b.full=true; b.ch=[];
        b.aboutEn="The complete Gheranda Samhita — all seven upadeshas, 368 verses: sage Gheranda teaches Chanda Kapali the sevenfold yoga, from the six purifications, thirty-two asanas and twenty-five mudras through pratyahara, pranayama and dhyana to the six samadhis.";
        b.aboutHi="संपूर्ण घेरण्डसंहिता — सातों उपदेश, 368 श्लोक: ऋषि घेरण्ड चण्ड कापालि को सप्तांग योग सिखाते हैं — षट्कर्म, बत्तीस आसन और पच्चीस मुद्राओं से प्रत्याहार, प्राणायाम और ध्यान होते हुए छह समाधियों तक।";
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['gheranda-samhita']='/assets/books/beb79a078496918a.json';
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['gheranda-samhita']=[["Upadesha 1 · Shatkarma — the six purifications","उपदेश 1 · षट्कर्म — छह शोधन","प्रथमोपदेशः"],["Upadesha 2 · Asana — the thirty-two postures","उपदेश 2 · आसन — बत्तीस आसन","द्वितीयोपदेशः"],["Upadesha 3 · Mudra — the twenty-five seals","उपदेश 3 · मुद्रा — पच्चीस मुद्राएँ","तृतीयोपदेशः"],["Upadesha 4 · Pratyahara — withdrawal of the senses","उपदेश 4 · प्रत्याहार — इन्द्रिय-निग्रह","चतुर्थोपदेशः"],["Upadesha 5 · Pranayama — place, season, food and breath","उपदेश 5 · प्राणायाम — स्थान, ऋतु, आहार और श्वास","पञ्चमोपदेशः"],["Upadesha 6 · Dhyana — gross, luminous and subtle meditation","उपदेश 6 · ध्यान — स्थूल, ज्योति और सूक्ष्म ध्यान","षष्ठोपदेशः"],["Upadesha 7 · Samadhi — the six absorptions","उपदेश 7 · समाधि — छह समाधियाँ","सप्तमोपदेशः"],["Source","स्रोत","स्रोतः"]];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['gheranda-samhita']=['7 upadeshas · 368 verses · complete text','7 उपदेश · 368 श्लोक · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['gheranda-samhita']="gheranda samhita hatha yoga saptanga shatkarma dhauti basti neti nauli trataka kapalabhati asana mudra pratyahara pranayama kumbhaka dhyana samadhi chanda kapali ghatastha घेरण्ड संहिता हठयोग सप्तांग षट्कर्म धौति बस्ति नेति नौलि त्राटक कपालभाति आसन मुद्रा प्रत्याहार प्राणायाम कुम्भक ध्यान समाधि चण्ड कापालि घटस्थ";
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['gheranda-samhita']={en:'Attributed to sage Gheranda',hi:'ऋषि घेरण्ड को समर्पित परम्परा'};
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['gheranda-samhita']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:["उपदेश 1 · षट्कर्म — छह शोधन","उपदेश 2 · आसन — बत्तीस आसन","उपदेश 3 · मुद्रा — पच्चीस मुद्राएँ","उपदेश 4 · प्रत्याहार — इन्द्रिय-निग्रह","उपदेश 5 · प्राणायाम — स्थान, ऋतु, आहार और श्वास","उपदेश 6 · ध्यान — स्थूल, ज्योति और सूक्ष्म ध्यान","उपदेश 7 · समाधि — छह समाधियाँ","स्रोत"]};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    document.querySelectorAll('p').forEach(function(p){
      if(p.textContent.indexOf('Guided selection: a guided selection with chapter summaries')>=0
         &&typeof BOOKS!=='undefined'){
        var bk2=BOOKS.filter(function(b){return b.id==='gheranda-samhita';})[0];
        if(bk2)p.textContent=bk2.aboutEn;
      }
      if(p.textContent.indexOf('मार्गदर्शित चयन: यह मार्गदर्शित चयन है')>=0
         &&typeof BOOKS!=='undefined'){
        var bk3=BOOKS.filter(function(b){return b.id==='gheranda-samhita';})[0];
        if(bk3)p.textContent=bk3.aboutHi;
      }
    });
  }catch(e){}
 }catch(e){}
})();
