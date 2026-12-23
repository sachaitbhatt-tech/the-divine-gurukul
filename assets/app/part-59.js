/* z267: Shiva Samhita complete (lazy full text, Source at end).
   Sachait: "Sab pure karo", "Lagataar books jodo or jo complete
   nhi hai unhein complete karte jao", book rule: complete the
   book, one quiet "Source / स्रोत" option at the end, no source
   clutter in pages. The guided Shiva Samhita entry becomes the
   complete text: five patalas, 644 verses, Sanskrit and IAST
   complete, Hindi-English meaning as an honest summary of each
   patala. Base text: the expanded ITRANS text compiled and
   proofread by Ruma Dewan at sanskritdocuments.org (Muktabodha
   transliteration, Tara Press 1928, with the additional verses
   of the Khemraj editions); bracketed variant readings dropped,
   numbering sequential as editions vary. Mudras, bandhas and
   breath retentions carry a learn-from-a-teacher safety note,
   not medical advice. Typographic cover and front Download
   already on the card; no counts on the card. Next in the books
   plan: Narada/Shandilya Bhakti Sutra, Ramcharitmanas. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='shiva-samhita'){
        b.full=true; b.ch=[];
        b.aboutEn="The complete Shiva Samhita — all five patalas, 644 verses: Shiva teaches Parvati the one Reality behind the many views, the body as a small universe of nadis and prana, practice and asanas, the mudras that awaken kundalini, and the four yogas with raja yoga — open even to the householder.";
        b.aboutHi="संपूर्ण शिवसंहिता — पाँचों पटल, 644 श्लोक: शिव पार्वती को अनेक मतों के पीछे एक सत्य, नाड़ी-प्राणमय शरीर-रूपी छोटा ब्रह्माण्ड, अभ्यास और आसन, कुण्डलिनी जगाने वाली मुद्राएँ, तथा चार योग व राजयोग सिखाते हैं — गृहस्थ के लिए भी खुला मार्ग।";
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['shiva-samhita']='/assets/books/72f4c769767126ee.json';
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['shiva-samhita']=[["Patala 1 · Laya — the one Reality and the views of the schools","पटल 1 · लय — एक सत्य और मतों का विवेचन","प्रथमपटलः"],["Patala 2 · The inner universe — nadis, prana and the jiva","पटल 2 · अन्तर्जगत — नाड़ी, प्राण और जीव","द्वितीयपटलः"],["Patala 3 · Practice — guru, breath, stages and asanas","पटल 3 · अभ्यास — गुरु, प्राण, अवस्थाएँ और आसन","तृतीयपटलः"],["Patala 4 · Mudras — seals, bandhas and awakening kundalini","पटल 4 · मुद्राएँ — मुद्रा, बन्ध और कुण्डलिनी-जागरण","चतुर्थपटलः"],["Patala 5 · Obstacles, the four yogas, chakras and raja yoga","पटल 5 · विघ्न, चार योग, चक्र और राजयोग","पञ्चमपटलः"],["Source","स्रोत","स्रोतः"]];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['shiva-samhita']=['5 patalas · 644 verses · complete text','5 पटल · 644 श्लोक · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['shiva-samhita']="shiva samhita hatha yoga patala laya nadi kundalini mudra bandha khechari vajroli shaktichalana raja yoga mantra yoga householder grihastha parvati शिव संहिता हठयोग पटल लय नाड़ी कुण्डलिनी मुद्रा बन्ध खेचरी वज्रोली शक्तिचालन राजयोग मन्त्रयोग गृहस्थ पार्वती";
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['shiva-samhita']={en:'Shiva teaching Parvati (Hara–Gauri samvada)',hi:'शिव द्वारा पार्वती को उपदेश (हर-गौरी संवाद)'};
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['shiva-samhita']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:["पटल 1 · लय — एक सत्य और मतों का विवेचन","पटल 2 · अन्तर्जगत — नाड़ी, प्राण और जीव","पटल 3 · अभ्यास — गुरु, प्राण, अवस्थाएँ और आसन","पटल 4 · मुद्राएँ — मुद्रा, बन्ध और कुण्डलिनी-जागरण","पटल 5 · विघ्न, चार योग, चक्र और राजयोग","स्रोत"]};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    document.querySelectorAll('p').forEach(function(p){
      if(p.textContent.indexOf('Guided selection: a guided selection with chapter summaries')>=0
         &&typeof BOOKS!=='undefined'){
        var bk2=BOOKS.filter(function(b){return b.id==='shiva-samhita';})[0];
        if(bk2)p.textContent=bk2.aboutEn;
      }
      if(p.textContent.indexOf('मार्गदर्शित चयन: यह मार्गदर्शित चयन है')>=0
         &&typeof BOOKS!=='undefined'){
        var bk3=BOOKS.filter(function(b){return b.id==='shiva-samhita';})[0];
        if(bk3)p.textContent=bk3.aboutHi;
      }
    });
  }catch(e){}
 }catch(e){}
})();
