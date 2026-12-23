/* z261: Maitri Upanishad complete (lazy full text, Source at end).
   Sachait: "Books lagatar bnate jao", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / स्रोत" option at the end, no source clutter in pages.
   The Maitrayani Upanishad added complete: opening shanti mantra
   and all seven prapathakas, 85 sections (7 + 11 + 5 + 5 + 8 + 38
   + 11), Sanskrit and IAST complete, Hindi-English meaning as an
   honest summary of each prapathaka. Base text: Sanskrit
   Wikisource transcription, cross-checked against the proofread
   ITRANS text at sanskritdocuments.org (Sunder Hattangadi); OCR
   corrections only where the cross-check clearly confirmed the
   reading. Ancient text public domain. Typographic cover, front
   Download, no counts on the card. Next in the books plan:
   Samaveda. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'&&typeof bk==='function'
     &&!BOOKS.some(function(b){return b.id==='up-maitri';})){
    BOOKS.push(bk('up-maitri','Upanishad','मै','linear-gradient(135deg,#173D2C,#2F6B4F)',
      'Maitri Upanishad','मैत्री उपनिषद्','मैत्रायण्युपनिषत्',
      'The complete Maitrayani Upanishad — all seven prapathakas: King Brihadratha renounces his kingdom and begs Shakayanya for knowledge of the Self, the five breaths and the chariot of the body, the elemental self bound by the gunas, the purified mind, Om and the six-limbed yoga, and the person in the eye beyond the four states.',
      'संपूर्ण मैत्रायणी उपनिषद् — सातों प्रपाठक: राजा बृहद्रथ राज्य त्यागकर शाकायन्य से आत्मज्ञान माँगता है, पाँच प्राण और शरीर-रथ, गुणों से बँधा भूतात्मा, शुद्ध मन, ॐ और षडङ्गयोग, तथा चार अवस्थाओं से परे चक्षु-पुरुष।',
      [],true));
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['up-maitri']='/assets/books/b7aedd3f8c46c071.json';
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['up-maitri']=[['Shanti Mantra','शान्ति मन्त्र','शान्तिः'],['Prapathaka 1','प्रपाठक 1','१ प्रपाठकः'],['Prapathaka 2','प्रपाठक 2','२ प्रपाठकः'],['Prapathaka 3','प्रपाठक 3','३ प्रपाठकः'],['Prapathaka 4','प्रपाठक 4','४ प्रपाठकः'],['Prapathaka 5','प्रपाठक 5','५ प्रपाठकः'],['Prapathaka 6','प्रपाठक 6','६ प्रपाठकः'],['Prapathaka 7','प्रपाठक 7','७ प्रपाठकः'],['Source','स्रोत','स्रोतः']];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['up-maitri']=['7 prapathakas · 85 sections · complete text','7 प्रपाठक · 85 खण्ड · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['up-maitri']='maitri maitrayani maitrayaniya upanishad brihadratha shakayanya valakhilya prana bhutatman shadangayoga मैत्री मैत्रायणी उपनिषद बृहद्रथ शाकायन्य वालखिल्य प्राण भूतात्मा षडङ्गयोग';
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['up-maitri']=['Maitrayaniya tradition','मैत्रायणीय परम्परा'];
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['up-maitri']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:['शान्ति मन्त्र','प्रपाठक 1','प्रपाठक 2','प्रपाठक 3','प्रपाठक 4','प्रपाठक 5','प्रपाठक 6','प्रपाठक 7','स्रोत']};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
 }catch(e){}
})();
