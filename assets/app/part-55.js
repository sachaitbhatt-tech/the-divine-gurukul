/* z263: Shukla Yajurveda complete (lazy full text, Source at end).
   Sachait: "Veda bhi complete nhi hai", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / \u0938\u094d\u0930\u094b\u0924" option at the end, no source clutter.
   The guided Yajurveda entry becomes the complete Vajasaneyi
   Samhita of the Madhyandina recension: 40 adhyayas, 1,975
   mantras, Sanskrit and IAST complete, Hindi-English meaning as
   an honest summary of each adhyaya. Base text: the printed
   edition with Uvata and Mahidhara, as transcribed on Sanskrit
   Wikisource and served by the Vedic Scriptures Sanskrit API;
   accent marks not shown, two misprinted Latin letters (4.6,
   4.13) restored to anusvara. Ancient text public domain.
   Typographic cover and front Download already on the card; no
   counts on the card. Next in the books plan: Atharvaveda. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='yajurveda'){
        b.full=true; b.ch=[];
        b.aboutEn='The complete Vajasaneyi Samhita of the Madhyandina recension \u2014 all 40 adhyayas and 1,975 mantras of the Shukla Yajurveda: the formulas of the new and full moon rites, the Soma sacrifice, the building of the fire altar, the Shatarudriya salutations to Rudra, the Purusha Sukta, and, closing the Samhita itself, the Isha Upanishad.';
        b.aboutHi='\u092e\u093e\u0927\u094d\u092f\u0928\u094d\u0926\u093f\u0928 \u0936\u093e\u0916\u093e \u0915\u0940 \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u0935\u093e\u091c\u0938\u0928\u0947\u092f\u093f\u0938\u0902\u0939\u093f\u0924\u093e \u2014 \u0936\u0941\u0915\u094d\u0932 \u092f\u091c\u0941\u0930\u094d\u0935\u0947\u0926 \u0915\u0947 \u0938\u092d\u0940 40 \u0905\u0927\u094d\u092f\u093e\u092f \u0914\u0930 1,975 \u092e\u0928\u094d\u0924\u094d\u0930: \u0926\u0930\u094d\u0936\u092a\u0942\u0930\u094d\u0923\u092e\u093e\u0938 \u0915\u0947 \u092e\u0928\u094d\u0924\u094d\u0930, \u0938\u094b\u092e\u092f\u093e\u0917, \u0905\u0917\u094d\u0928\u093f\u0935\u0947\u0926\u0940 \u0915\u093e \u0928\u093f\u0930\u094d\u092e\u093e\u0923, \u0930\u0941\u0926\u094d\u0930 \u0915\u094b \u0936\u0924\u0930\u0941\u0926\u094d\u0930\u0940\u092f \u092a\u094d\u0930\u0923\u093e\u092e, \u092a\u0941\u0930\u0941\u0937 \u0938\u0942\u0915\u094d\u0924, \u0914\u0930 \u0938\u0902\u0939\u093f\u0924\u093e \u0915\u0947 \u0905\u0928\u094d\u0924 \u092e\u0947\u0902 \u0908\u0936 \u0909\u092a\u0928\u093f\u0937\u0926\u094d\u0964';
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['yajurveda']=['/assets/books/c27eb46a5173a02e.json','/assets/books/afc1e25b1a557b7f.json'];
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['yajurveda']=[["Adhyaya 1 · Darshapurnamasa", "अध्याय 1 · दर्शपूर्णमास", "अध्यायः १"], ["Adhyaya 2 · Darshapurnamasa", "अध्याय 2 · दर्शपूर्णमास", "अध्यायः २"], ["Adhyaya 3 · Agnihotra and the four-monthly sacrifices", "अध्याय 3 · अग्निहोत्र और चातुर्मास्य", "अध्यायः ३"], ["Adhyaya 4 · Somayajna", "अध्याय 4 · सोमयाग", "अध्यायः ४"], ["Adhyaya 5 · Somayajna", "अध्याय 5 · सोमयाग", "अध्यायः ५"], ["Adhyaya 6 · Somayajna", "अध्याय 6 · सोमयाग", "अध्यायः ६"], ["Adhyaya 7 · Somayajna", "अध्याय 7 · सोमयाग", "अध्यायः ७"], ["Adhyaya 8 · Somayajna", "अध्याय 8 · सोमयाग", "अध्यायः ८"], ["Adhyaya 9 · Vajapeya and Rajasuya", "अध्याय 9 · वाजपेय और राजसूय", "अध्यायः ९"], ["Adhyaya 10 · Vajapeya and Rajasuya", "अध्याय 10 · वाजपेय और राजसूय", "अध्यायः १०"], ["Adhyaya 11 · Agnicayana", "अध्याय 11 · अग्निचयन", "अध्यायः ११"], ["Adhyaya 12 · Agnicayana", "अध्याय 12 · अग्निचयन", "अध्यायः १२"], ["Adhyaya 13 · Agnicayana", "अध्याय 13 · अग्निचयन", "अध्यायः १३"], ["Adhyaya 14 · Agnicayana", "अध्याय 14 · अग्निचयन", "अध्यायः १४"], ["Adhyaya 15 · Agnicayana", "अध्याय 15 · अग्निचयन", "अध्यायः १५"], ["Adhyaya 16 · Agnicayana", "अध्याय 16 · अग्निचयन", "अध्यायः १६"], ["Adhyaya 17 · Agnicayana", "अध्याय 17 · अग्निचयन", "अध्यायः १७"], ["Adhyaya 18 · Agnicayana", "अध्याय 18 · अग्निचयन", "अध्यायः १८"], ["Adhyaya 19 · Sautramani", "अध्याय 19 · सौत्रामणी", "अध्यायः १९"], ["Adhyaya 20 · Sautramani", "अध्याय 20 · सौत्रामणी", "अध्यायः २०"], ["Adhyaya 21 · Sautramani", "अध्याय 21 · सौत्रामणी", "अध्यायः २१"], ["Adhyaya 22 · Ashvamedha", "अध्याय 22 · अश्वमेध", "अध्यायः २२"], ["Adhyaya 23 · Ashvamedha", "अध्याय 23 · अश्वमेध", "अध्यायः २३"], ["Adhyaya 24 · Ashvamedha", "अध्याय 24 · अश्वमेध", "अध्यायः २४"], ["Adhyaya 25 · Ashvamedha", "अध्याय 25 · अश्वमेध", "अध्यायः २५"], ["Adhyaya 26 · Supplementary formulas for the sacrifices", "अध्याय 26 · यज्ञों के पूरक मन्त्र", "अध्यायः २६"], ["Adhyaya 27 · Supplementary formulas for the sacrifices", "अध्याय 27 · यज्ञों के पूरक मन्त्र", "अध्यायः २७"], ["Adhyaya 28 · Supplementary formulas for the sacrifices", "अध्याय 28 · यज्ञों के पूरक मन्त्र", "अध्यायः २८"], ["Adhyaya 29 · Supplementary formulas for the sacrifices", "अध्याय 29 · यज्ञों के पूरक मन्त्र", "अध्यायः २९"], ["Adhyaya 30 · Purushamedha and the Purusha Sukta", "अध्याय 30 · पुरुषमेध और पुरुष सूक्त", "अध्यायः ३०"], ["Adhyaya 31 · Purushamedha and the Purusha Sukta", "अध्याय 31 · पुरुषमेध और पुरुष सूक्त", "अध्यायः ३१"], ["Adhyaya 32 · Sarvamedha", "अध्याय 32 · सर्वमेध", "अध्यायः ३२"], ["Adhyaya 33 · Sarvamedha", "अध्याय 33 · सर्वमेध", "अध्यायः ३३"], ["Adhyaya 34 · Sarvamedha", "अध्याय 34 · सर्वमेध", "अध्यायः ३४"], ["Adhyaya 35 · Pitriyajna", "अध्याय 35 · पितृयज्ञ", "अध्यायः ३५"], ["Adhyaya 36 · Pravargya", "अध्याय 36 · प्रवर्ग्य", "अध्यायः ३६"], ["Adhyaya 37 · Pravargya", "अध्याय 37 · प्रवर्ग्य", "अध्यायः ३७"], ["Adhyaya 38 · Pravargya", "अध्याय 38 · प्रवर्ग्य", "अध्यायः ३८"], ["Adhyaya 39 · Pravargya", "अध्याय 39 · प्रवर्ग्य", "अध्यायः ३९"], ["Adhyaya 40 · Isha Upanishad", "अध्याय 40 · ईश उपनिषद्", "अध्यायः ४०"], ["Source", "स्रोत", "स्रोतः"]];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['yajurveda']=['40 adhyayas \u00b7 1,975 mantras \u00b7 complete text','40 \u0905\u0927\u094d\u092f\u093e\u092f \u00b7 1,975 \u092e\u0928\u094d\u0924\u094d\u0930 \u00b7 \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u092a\u093e\u0920'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['yajurveda']='yajurveda shukla vajasaneyi madhyandina yajnavalkya shatarudriya rudra purusha sukta isha upanishad shiva sankalpa \u092f\u091c\u0941\u0930\u094d\u0935\u0947\u0926 \u0936\u0941\u0915\u094d\u0932 \u0935\u093e\u091c\u0938\u0928\u0947\u092f\u093f \u092e\u093e\u0927\u094d\u092f\u0928\u094d\u0926\u093f\u0928 \u092f\u093e\u091c\u094d\u091e\u0935\u0932\u094d\u0915\u094d\u092f \u0936\u0924\u0930\u0941\u0926\u094d\u0930\u0940\u092f \u0930\u0941\u0926\u094d\u0930 \u092a\u0941\u0930\u0941\u0937 \u0938\u0942\u0915\u094d\u0924 \u0908\u0936 \u0909\u092a\u0928\u093f\u0937\u0926\u094d \u0936\u093f\u0935 \u0938\u0919\u094d\u0915\u0932\u094d\u092a';
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['yajurveda']={en:'Madhyandina tradition',hi:'\u092e\u093e\u0927\u094d\u092f\u0928\u094d\u0926\u093f\u0928 \u092a\u0930\u092e\u094d\u092a\u0930\u093e'};
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['yajurveda']={t:{en:'Complete text',hi:'\u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u092a\u093e\u0920'},items:["अध्याय 1 · दर्शपूर्णमास", "अध्याय 2 · दर्शपूर्णमास", "अध्याय 3 · अग्निहोत्र और चातुर्मास्य", "अध्याय 4 · सोमयाग", "अध्याय 5 · सोमयाग", "अध्याय 6 · सोमयाग", "अध्याय 7 · सोमयाग", "अध्याय 8 · सोमयाग", "अध्याय 9 · वाजपेय और राजसूय", "अध्याय 10 · वाजपेय और राजसूय", "अध्याय 11 · अग्निचयन", "अध्याय 12 · अग्निचयन", "अध्याय 13 · अग्निचयन", "अध्याय 14 · अग्निचयन", "अध्याय 15 · अग्निचयन", "अध्याय 16 · अग्निचयन", "अध्याय 17 · अग्निचयन", "अध्याय 18 · अग्निचयन", "अध्याय 19 · सौत्रामणी", "अध्याय 20 · सौत्रामणी", "अध्याय 21 · सौत्रामणी", "अध्याय 22 · अश्वमेध", "अध्याय 23 · अश्वमेध", "अध्याय 24 · अश्वमेध", "अध्याय 25 · अश्वमेध", "अध्याय 26 · यज्ञों के पूरक मन्त्र", "अध्याय 27 · यज्ञों के पूरक मन्त्र", "अध्याय 28 · यज्ञों के पूरक मन्त्र", "अध्याय 29 · यज्ञों के पूरक मन्त्र", "अध्याय 30 · पुरुषमेध और पुरुष सूक्त", "अध्याय 31 · पुरुषमेध और पुरुष सूक्त", "अध्याय 32 · सर्वमेध", "अध्याय 33 · सर्वमेध", "अध्याय 34 · सर्वमेध", "अध्याय 35 · पितृयज्ञ", "अध्याय 36 · प्रवर्ग्य", "अध्याय 37 · प्रवर्ग्य", "अध्याय 38 · प्रवर्ग्य", "अध्याय 39 · प्रवर्ग्य", "अध्याय 40 · ईश उपनिषद्", "स्रोत"]};
  }
  if(typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['yajurveda']){
    var gi=GRANTHA_INTROS['yajurveda'];
    if(gi.en&&gi.en[1])gi.en[1]='This Gurukul now keeps the complete Vajasaneyi Samhita of the Madhyandina recension \u2014 all 40 adhyayas and 1,975 mantras, ending with the Isha Upanishad inside the Samhita itself. Read it beside the Isha and Brihadaranyaka Upanishads kept here complete \u2014 both grow from this Veda\'s soil, and show ritual ripening into contemplation.';
    if(gi.hi&&gi.hi[1])gi.hi[1]='\u092f\u0939 \u0917\u0941\u0930\u0941\u0915\u0941\u0932 \u0905\u092c \u092e\u093e\u0927\u094d\u092f\u0928\u094d\u0926\u093f\u0928 \u0936\u093e\u0916\u093e \u0915\u0940 \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u0935\u093e\u091c\u0938\u0928\u0947\u092f\u093f\u0938\u0902\u0939\u093f\u0924\u093e \u0930\u0916\u0924\u093e \u0939\u0948 \u2014 \u0938\u092d\u0940 40 \u0905\u0927\u094d\u092f\u093e\u092f \u0914\u0930 1,975 \u092e\u0928\u094d\u0924\u094d\u0930, \u0905\u0928\u094d\u0924 \u092e\u0947\u0902 \u0938\u0902\u0939\u093f\u0924\u093e \u0915\u0947 \u092d\u0940\u0924\u0930 \u0908\u0936 \u0909\u092a\u0928\u093f\u0937\u0926\u094d\u0964 \u0907\u0938\u0947 \u092f\u0939\u093e\u0901 \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u0930\u0916\u0947 \u0908\u0936 \u0914\u0930 \u092c\u0943\u0939\u0926\u093e\u0930\u0923\u094d\u092f\u0915 \u0909\u092a\u0928\u093f\u0937\u0926\u094b\u0902 \u0915\u0947 \u0938\u093e\u0925 \u092a\u0922\u093c\u0947\u0902 \u2014 \u0926\u094b\u0928\u094b\u0902 \u0907\u0938\u0940 \u0935\u0947\u0926 \u0915\u0940 \u092d\u0942\u092e\u093f \u0938\u0947 \u0909\u0917\u0924\u0947 \u0939\u0948\u0902, \u0914\u0930 \u0915\u0930\u094d\u092e\u0915\u093e\u0923\u094d\u0921 \u0915\u094b \u091a\u093f\u0928\u094d\u0924\u0928 \u092e\u0947\u0902 \u092a\u0915\u0924\u093e \u0926\u093f\u0916\u093e\u0924\u0947 \u0939\u0948\u0902\u0964';
    gi.src={en:'Source note: complete Vajasaneyi Samhita, Madhyandina recension, 40 adhyayas, 1,975 mantras, following the printed Uvata\u2013Mahidhara edition transcribed on Sanskrit Wikisource; meaning is given as a summary of each adhyaya. Full source at the end of the book.',hi:'\u0938\u094d\u0930\u094b\u0924-\u091f\u093f\u092a\u094d\u092a\u0923\u0940: \u0938\u0902\u092a\u0942\u0930\u094d\u0923 \u0935\u093e\u091c\u0938\u0928\u0947\u092f\u093f\u0938\u0902\u0939\u093f\u0924\u093e, \u092e\u093e\u0927\u094d\u092f\u0928\u094d\u0926\u093f\u0928 \u0936\u093e\u0916\u093e, 40 \u0905\u0927\u094d\u092f\u093e\u092f, 1,975 \u092e\u0928\u094d\u0924\u094d\u0930, \u0938\u0902\u0938\u094d\u0915\u0943\u0924 \u0935\u093f\u0915\u093f\u0938\u094d\u0930\u094b\u0924 \u092a\u0930 \u092a\u094d\u0930\u0924\u093f\u0932\u093f\u0916\u093f\u0924 \u0909\u0935\u091f-\u092e\u0939\u0940\u0927\u0930 \u0938\u0902\u0938\u094d\u0915\u0930\u0923 \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930; \u0905\u0930\u094d\u0925 \u092a\u094d\u0930\u0924\u094d\u092f\u0947\u0915 \u0905\u0927\u094d\u092f\u093e\u092f \u0915\u0947 \u0938\u093e\u0930-\u0930\u0942\u092a \u092e\u0947\u0902 \u0939\u0948\u0964 \u092a\u0942\u0930\u093e \u0938\u094d\u0930\u094b\u0924 \u092a\u0941\u0938\u094d\u0924\u0915 \u0915\u0947 \u0905\u0928\u094d\u0924 \u092e\u0947\u0902 \u0939\u0948\u0964'};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    var giSrc=document.querySelector('.granthaIntro .giSrc');
    if(giSrc&&/Yajurveda|\u092f\u091c\u0941\u0930\u094d\u0935\u0947\u0926/.test(giSrc.textContent)
       &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['yajurveda']){
      var isHi=/[\u0900-\u097F]/.test(giSrc.textContent)&&giSrc.textContent.indexOf('Source note')<0;
      giSrc.textContent=isHi?GRANTHA_INTROS['yajurveda'].src.hi:GRANTHA_INTROS['yajurveda'].src.en;
    }
    document.querySelectorAll('.granthaIntro p').forEach(function(p){
      if(p.textContent.indexOf('presents a guided selection, honestly labelled, from a text that survives in two great recensions')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['yajurveda']){
        p.textContent=GRANTHA_INTROS['yajurveda'].en[1];
      }
    });
  }catch(e){}
 }catch(e){}
})();
