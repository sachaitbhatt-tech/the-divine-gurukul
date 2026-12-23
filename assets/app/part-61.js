/* z269: Ramcharitmanas complete (lazy full text, Source at end).
   Sachait: "Sab pure karo", "Lagataar books jodo or jo complete
   nhi hai unhein complete karte jao", book rule: complete the
   book, one quiet "Source / स्रोत" option at the end, no source
   clutter in pages. The guided Ramcharitmanas entry becomes the
   complete text: all seven kandas in the original Awadhi,
   2,539 pada entries in doha-range sections, transliteration
   complete, Hindi-English meaning as an honest summary of each
   kanda. Text follows Balram J. Rathore's ITRANS transcription
   at sanskritdocuments.org via GRETIL Unicode; Devanagari
   generated from that transliteration, spot-checked against
   Hindi Wikisource and the recited Sundarakanda. Doha numbering
   is the commonly printed numbering (361/326/46/30/60/121/130).
   Typographic cover and front Download already on the card; no
   counts on the card. Next in the books plan: Vayu/Kalika/
   Narasimha Upapuranas, then story full texts and jeevaniyan;
   voice/aushadhi rotation resumes interleaved. */
(function(){
 try{
  var UP={
   'ramcharitmanas':{
    file:'/assets/books/b457e1fff2637f16.json',
    aboutEn:"The complete Ramcharitmanas of Goswami Tulsidas — all seven kandas in the original Awadhi: Balakanda to Uttarakanda, Rama's birth, marriage, exile, Sita's abduction, Hanuman in Lanka, Ravana's fall, Ram Rajya and the Kakabhushundi-Garuda dialogue, in chaupai, doha, soratha and chhand, with transliteration and a summary of each kanda.",
    aboutHi:"गोस्वामी तुलसीदास का संपूर्ण रामचरितमानस — सातों काण्ड मूल अवधी में: बालकाण्ड से उत्तरकाण्ड तक, राम-जन्म, विवाह, वनवास, सीता-हरण, लंका में हनुमान, रावण-पतन, रामराज्य और काकभुशुण्डि-गरुड़ संवाद, चौपाई, दोहा, सोरठा और छंद में, लिप्यंतरण और प्रत्येक काण्ड के सार सहित।",
    extent:['7 kandas · complete text','7 काण्ड · संपूर्ण पाठ'],
    sections:[["Kanda 1 · Balakanda · Doha 1–50", "काण्ड 1 · बालकाण्ड · दोहा 1–50", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 51–100", "काण्ड 1 · बालकाण्ड · दोहा 51–100", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 101–150", "काण्ड 1 · बालकाण्ड · दोहा 101–150", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 151–200", "काण्ड 1 · बालकाण्ड · दोहा 151–200", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 201–250", "काण्ड 1 · बालकाण्ड · दोहा 201–250", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 251–300", "काण्ड 1 · बालकाण्ड · दोहा 251–300", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 301–350", "काण्ड 1 · बालकाण्ड · दोहा 301–350", "बालकाण्डः"], ["Kanda 1 · Balakanda · Doha 351–361", "काण्ड 1 · बालकाण्ड · दोहा 351–361", "बालकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 1–50", "काण्ड 2 · अयोध्याकाण्ड · दोहा 1–50", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 51–100", "काण्ड 2 · अयोध्याकाण्ड · दोहा 51–100", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 101–150", "काण्ड 2 · अयोध्याकाण्ड · दोहा 101–150", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 151–200", "काण्ड 2 · अयोध्याकाण्ड · दोहा 151–200", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 201–250", "काण्ड 2 · अयोध्याकाण्ड · दोहा 201–250", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 251–300", "काण्ड 2 · अयोध्याकाण्ड · दोहा 251–300", "अयोध्याकाण्डः"], ["Kanda 2 · Ayodhyakanda · Doha 301–326", "काण्ड 2 · अयोध्याकाण्ड · दोहा 301–326", "अयोध्याकाण्डः"], ["Kanda 3 · Aranyakanda", "काण्ड 3 · अरण्यकाण्ड", "अरण्यकाण्डः"], ["Kanda 4 · Kishkindhakanda", "काण्ड 4 · किष्किन्धाकाण्ड", "किष्किन्धाकाण्डः"], ["Kanda 5 · Sundarakanda · Doha 1–50", "काण्ड 5 · सुन्दरकाण्ड · दोहा 1–50", "सुन्दरकाण्डः"], ["Kanda 5 · Sundarakanda · Doha 51–60", "काण्ड 5 · सुन्दरकाण्ड · दोहा 51–60", "सुन्दरकाण्डः"], ["Kanda 6 · Lankakanda · Doha 1–50", "काण्ड 6 · लंकाकाण्ड · दोहा 1–50", "लङ्काकाण्डः"], ["Kanda 6 · Lankakanda · Doha 51–100", "काण्ड 6 · लंकाकाण्ड · दोहा 51–100", "लङ्काकाण्डः"], ["Kanda 6 · Lankakanda · Doha 101–121", "काण्ड 6 · लंकाकाण्ड · दोहा 101–121", "लङ्काकाण्डः"], ["Kanda 7 · Uttarakanda · Doha 1–50", "काण्ड 7 · उत्तरकाण्ड · दोहा 1–50", "उत्तरकाण्डः"], ["Kanda 7 · Uttarakanda · Doha 51–100", "काण्ड 7 · उत्तरकाण्ड · दोहा 51–100", "उत्तरकाण्डः"], ["Kanda 7 · Uttarakanda · Doha 101–130", "काण्ड 7 · उत्तरकाण्ड · दोहा 101–130", "उत्तरकाण्डः"], ["Source", "स्रोत", "स्रोतः"]],
    alias:"ramcharitmanas tulsidas ramayana awadhi chaupai doha balkand ayodhyakand sundarkand lankakand uttarkand रामचरितमानस तुलसीदास अवधी चौपाई दोहा बालकाण्ड अयोध्याकाण्ड सुन्दरकाण्ड लंकाकाण्ड उत्तरकाण्ड मंगल भवन",
    author:{en:'Goswami Tulsidas',hi:'गोस्वामी तुलसीदास'}
   }
  };
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      var u=UP[b.id]; if(!u)return;
      b.full=true; b.ch=[];
      b.aboutEn=u.aboutEn; b.aboutHi=u.aboutHi;
      if(b.about){ b.about.en=u.aboutEn; b.about.hi=u.aboutHi; }
    });
  }
  Object.keys(UP).forEach(function(id){
    var u=UP[id];
    if(typeof LAZY_BOOK_FILES!=='undefined')LAZY_BOOK_FILES[id]=u.file;
    if(typeof LAZY_BOOK_SECTIONS!=='undefined')LAZY_BOOK_SECTIONS[id]=u.sections;
    if(typeof LAZY_BOOK_EXTENT!=='undefined')LAZY_BOOK_EXTENT[id]=u.extent;
    if(typeof BOOK_ALIASES!=='undefined')BOOK_ALIASES[id]=u.alias;
    if(typeof BOOK_AUTHORS!=='undefined')BOOK_AUTHORS[id]=u.author;
    if(typeof STRUCT!=='undefined'){
      STRUCT[id]={t:{en:'Complete text',hi:'संपूर्ण पाठ'},
        items:u.sections.map(function(s){return s[1];})};
    }
  });
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    document.querySelectorAll('p').forEach(function(p){
      if(typeof BOOKS==='undefined')return;
      var en=p.textContent.indexOf('Guided selection: a guided selection with chapter summaries')>=0;
      var hi=p.textContent.indexOf('मार्गदर्शित चयन: यह मार्गदर्शित चयन है')>=0;
      if(!en&&!hi)return;
      var h=document.querySelector('h1,h2');
      var ht=h?h.textContent:'';
      if(!/Ramcharitmanas|रामचरितमानस/.test(ht))return;
      var bk2=BOOKS.filter(function(b){return b.id==='ramcharitmanas';})[0];
      if(bk2)p.textContent=en?bk2.aboutEn:bk2.aboutHi;
    });
  }catch(e){}
 }catch(e){}
})();
