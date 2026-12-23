/* z262: Samaveda complete (lazy full text, Source at end).
   Sachait: "Veda bhi complete nhi hai", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / स्रोत" option at the end, no source clutter in pages.
   The guided Samaveda entry becomes the complete Kauthuma
   Samaveda Samhita: Purvarchika (650 mantras, Chhanda, Aranya
   and Mahanamni Archikas) and Uttararchika (1,225 mantras, nine
   prapathakas) — 1,875 mantras, Sanskrit and IAST complete,
   Hindi-English meaning as an honest summary of each prapathaka.
   Base text: Sanskrit Wikisource transcription of the Kauthuma
   Samhita; mantra 1315, missing from its chapter page, taken
   from Wikisource's accented text of the whole Samhita, and the
   order at mantra 1179 checked against that accented text.
   Ancient text public domain. Typographic cover and front
   Download already on the card; no counts on the card. Next in
   the books plan: Shukla Yajurveda. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='samaveda'){
        b.full=true; b.ch=[];
        b.aboutEn='The complete Samaveda Samhita of the Kauthuma recension — all 1,875 mantras: the Purvarchika, single verses to Agni, Indra and Soma Pavamana on which the Sama melodies are learned, with the Aranya and Mahanamni verses; and the Uttararchika, the verses in the order they are sung at the Soma rite. The root of Indian music, where scripture is sung and the breath itself becomes prayer.';
        b.aboutHi='कौथुम शाखा की संपूर्ण सामवेदसंहिता — सभी 1,875 मन्त्र: पूर्वार्चिक, अग्नि, इन्द्र और सोम पवमान की एकल ऋचाएँ जिन पर साम-गान सीखा जाता है, आरण्य व महानाम्नी ऋचाओं सहित; और उत्तरार्चिक, सोम-यज्ञ में गाए जाने के क्रम में ऋचाएँ। भारतीय संगीत की जड़, जहाँ ग्रंथ गाया जाता है और श्वास ही प्रार्थना बनती है।';
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['samaveda']=['/assets/books/ff8a29a58b61dca8.json','/assets/books/4ef8bee144cbc42c.json'];
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['samaveda']=[['Purvarchika · Prapathaka 1','पूर्वार्चिक · प्रपाठक 1','पूर्वार्चिकः १'],['Purvarchika · Prapathaka 2','पूर्वार्चिक · प्रपाठक 2','पूर्वार्चिकः २'],['Purvarchika · Prapathaka 3','पूर्वार्चिक · प्रपाठक 3','पूर्वार्चिकः ३'],['Purvarchika · Prapathaka 4','पूर्वार्चिक · प्रपाठक 4','पूर्वार्चिकः ४'],['Purvarchika · Prapathaka 5','पूर्वार्चिक · प्रपाठक 5','पूर्वार्चिकः ५'],['Purvarchika · Prapathaka 6','पूर्वार्चिक · प्रपाठक 6','पूर्वार्चिकः ६'],['Purvarchika · Aranya Archika','पूर्वार्चिक · आरण्य आर्चिक','आरण्यार्चिकः'],['Purvarchika · Mahanamni Archika','पूर्वार्चिक · महानाम्नी आर्चिक','महानाम्न्यार्चिकः'],['Uttararchika · Prapathaka 1','उत्तरार्चिक · प्रपाठक 1','उत्तरार्चिकः १'],['Uttararchika · Prapathaka 2','उत्तरार्चिक · प्रपाठक 2','उत्तरार्चिकः २'],['Uttararchika · Prapathaka 3','उत्तरार्चिक · प्रपाठक 3','उत्तरार्चिकः ३'],['Uttararchika · Prapathaka 4','उत्तरार्चिक · प्रपाठक 4','उत्तरार्चिकः ४'],['Uttararchika · Prapathaka 5','उत्तरार्चिक · प्रपाठक 5','उत्तरार्चिकः ५'],['Uttararchika · Prapathaka 6','उत्तरार्चिक · प्रपाठक 6','उत्तरार्चिकः ६'],['Uttararchika · Prapathaka 7','उत्तरार्चिक · प्रपाठक 7','उत्तरार्चिकः ७'],['Uttararchika · Prapathaka 8','उत्तरार्चिक · प्रपाठक 8','उत्तरार्चिकः ८'],['Uttararchika · Prapathaka 9','उत्तरार्चिक · प्रपाठक 9','उत्तरार्चिकः ९'],['Source','स्रोत','स्रोतः']];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['samaveda']=['Purvarchika + Uttararchika · 1,875 mantras · complete text','पूर्वार्चिक + उत्तरार्चिक · 1,875 मन्त्र · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['samaveda']='samaveda sama veda kauthuma purvarchika uttararchika archika gana udgitha सामवेद साम कौथुम पूर्वार्चिक उत्तरार्चिक आर्चिक गान उद्गीथ';
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['samaveda']=['Kauthuma tradition','कौथुम परम्परा'];
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['samaveda']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:['पूर्वार्चिक · प्रपाठक 1','पूर्वार्चिक · प्रपाठक 2','पूर्वार्चिक · प्रपाठक 3','पूर्वार्चिक · प्रपाठक 4','पूर्वार्चिक · प्रपाठक 5','पूर्वार्चिक · प्रपाठक 6','पूर्वार्चिक · आरण्य आर्चिक','पूर्वार्चिक · महानाम्नी आर्चिक','उत्तरार्चिक · प्रपाठक 1','उत्तरार्चिक · प्रपाठक 2','उत्तरार्चिक · प्रपाठक 3','उत्तरार्चिक · प्रपाठक 4','उत्तरार्चिक · प्रपाठक 5','उत्तरार्चिक · प्रपाठक 6','उत्तरार्चिक · प्रपाठक 7','उत्तरार्चिक · प्रपाठक 8','उत्तरार्चिक · प्रपाठक 9','स्रोत']};
  }
  if(typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['samaveda']){
    var gi=GRANTHA_INTROS['samaveda'];
    if(gi.en&&gi.en[1])gi.en[1]='This Gurukul now keeps the complete Kauthuma Samhita — all 1,875 mantras, Purvarchika and Uttararchika together. Read these hymns aloud if you can, slowly, and let the Chandogya Upanishad — the Samaveda\'s own Upanishad, kept here complete — explain what the chanters believed they were doing when they sang Om.';
    if(gi.hi&&gi.hi[1])gi.hi[1]='यह गुरुकुल अब संपूर्ण कौथुम संहिता रखता है — सभी 1,875 मन्त्र, पूर्वार्चिक और उत्तरार्चिक साथ। हो सके तो इन सूक्तों को सस्वर, धीरे पढ़ें, और छान्दोग्य उपनिषद् — सामवेद की अपनी उपनिषद्, यहाँ संपूर्ण रखी है — बताए कि ॐ गाते समय गायक क्या कर रहे थे, यह उनका विश्वास था।';
    gi.src={en:'Source note: complete Kauthuma Samaveda Samhita, 1,875 mantras, following the Sanskrit Wikisource transcription; meaning is given as a summary of each prapathaka. Full source at the end of the book.',hi:'स्रोत-टिप्पणी: संपूर्ण कौथुम सामवेदसंहिता, 1,875 मन्त्र, संस्कृत विकिस्रोत प्रतिलेखन के अनुसार; अर्थ प्रत्येक प्रपाठक के सार-रूप में है। पूरा स्रोत पुस्तक के अन्त में है।'};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  /* The book detail may have rendered before this part loaded
     (direct /books/samaveda visit); patch its intro/source copy
     in place so the complete text shows, not the old
     guided-selection wording. */
  try{
    var giSrc=document.querySelector('.granthaIntro .giSrc');
    if(giSrc&&/Samaveda|सामवेद/.test(giSrc.textContent)
       &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['samaveda']){
      var isHi=/[\u0900-\u097F]/.test(giSrc.textContent)&&giSrc.textContent.indexOf('Source note')<0;
      giSrc.textContent=isHi?GRANTHA_INTROS['samaveda'].src.hi:GRANTHA_INTROS['samaveda'].src.en;
    }
    document.querySelectorAll('.granthaIntro p').forEach(function(p){
      if(p.textContent.indexOf('guided selection, honestly labelled, rather than the complete Samhita')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['samaveda']){
        p.textContent=GRANTHA_INTROS['samaveda'].en[1];
      }
    });
  }catch(e){}
 }catch(e){}
})();
