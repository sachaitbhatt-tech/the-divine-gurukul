/* z260: Kaushitaki Upanishad complete (lazy full text, Source at end).
   Sachait: "Books lagatar bnate jao", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / स्रोत" option at the end, no source clutter in pages.
   The Kaushitaki-Brahmana Upanishad of the Rigveda (Kaushitaki
   Aranyaka) added complete: opening shanti mantra and all four
   adhyayas, 50 sections (6 + 15 + 9 + 20), Sanskrit and IAST
   complete, Hindi-English meaning as an honest summary of each
   adhyaya. Base text: Sanskrit Wikisource transcription,
   cross-checked against the proofread ITRANS text at
   sanskritdocuments.org (Sunder Hattangadi); OCR corrections only
   where the cross-check clearly confirmed the reading. Ancient
   text public domain. Typographic cover, front Download, no
   counts on the card. Next in the books plan: Maitri Upanishad,
   then Samaveda. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'&&typeof bk==='function'
     &&!BOOKS.some(function(b){return b.id==='up-kaushitaki';})){
    BOOKS.push(bk('up-kaushitaki','Upanishad','कौ','linear-gradient(135deg,#173D2C,#2F6B4F)',
      'Kaushitaki Upanishad','कौषीतकि उपनिषद्','कौषीतकिब्राह्मणोपनिषद्',
      'The complete Kaushitaki Upanishad of the Rigveda — all four adhyayas: the soul\'s journey after death and the path of the gods, prana as Brahman, Indra\'s teaching to Pratardana that prana is prajna, and King Ajatashatru teaching the learned Balaki the Self that wakes from sleep.',
      'ऋग्वेद की संपूर्ण कौषीतकि उपनिषद् — चारों अध्याय: मृत्यु के बाद आत्मा की यात्रा और देवयान, प्राण ही ब्रह्म, इन्द्र का प्रतर्दन को उपदेश कि प्राण ही प्रज्ञा है, और राजा अजातशत्रु का विद्वान् बालाकि को निद्रा से जगाने वाले आत्मा का ज्ञान।',
      [],true));
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['up-kaushitaki']='/assets/books/2bb6c6d41ada88e2.json';
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['up-kaushitaki']=[['Shanti Mantra','शान्ति मन्त्र','शान्तिः'],['Adhyaya 1','अध्याय 1','१ अध्यायः'],['Adhyaya 2','अध्याय 2','२ अध्यायः'],['Adhyaya 3','अध्याय 3','३ अध्यायः'],['Adhyaya 4','अध्याय 4','४ अध्यायः'],['Source','स्रोत','स्रोतः']];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['up-kaushitaki']=['4 adhyayas · 50 sections · complete text','4 अध्याय · 50 खण्ड · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['up-kaushitaki']='kaushitaki kausitaki upanishad rigveda chitra gargyayani shvetaketu pratardana indra ajatashatru balaki कौषीतकि उपनिषद ऋग्वेद चित्र गार्ग्यायणि श्वेतकेतु प्रतर्दन इन्द्र अजातशत्रु बालाकि';
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['up-kaushitaki']=['Kaushitaki Aranyaka tradition','कौषीतकि आरण्यक परम्परा'];
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['up-kaushitaki']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:['शान्ति मन्त्र','अध्याय 1','अध्याय 2','अध्याय 3','अध्याय 4','स्रोत']};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
 }catch(e){}
})();
