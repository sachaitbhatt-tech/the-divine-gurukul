/* z264: Atharvaveda complete (lazy full text, Source at end).
   Sachait: "Veda bhi complete nhi hai", "Sab pure karo",
   "Lagataar books jodo or jo complete nhi hai unhein complete
   karte jao", book rule: complete the book, one quiet
   "Source / स्रोत" option at the end, no source clutter.
   The guided Atharvaveda entry becomes the complete Samhita of
   the Shaunaka recension: 20 kandas, 731 suktas, 5,933 mantras,
   Sanskrit and IAST complete, Hindi-English meaning as an honest
   summary of each kanda. Base text: the accented text transcribed
   on Sanskrit Wikisource, served structured by the Vedic
   Scriptures Sanskrit API; accent marks and the edition's svarita
   digit not shown, as in the other Vedas kept here; pluta digit
   kept as printed. Ancient text public domain. Healing hymns are
   traditional knowledge for study, not medical advice.
   Typographic cover and front Download already on the card; no
   counts on the card. Next in the books plan: Rigveda, mandala
   by mandala. */
(function(){
 try{
  if(typeof BOOKS!=='undefined'){
    BOOKS.forEach(function(b){
      if(b.id==='atharvaveda'){
        b.full=true; b.ch=[];
        b.aboutEn="The complete Atharvaveda Samhita of the Shaunaka recension — all 20 kandas, 731 suktas and 5,933 mantras: the short household hymns of healing and protection, the Prithvi Sukta to Mother Earth, the marriage and funeral hymns, the Vratya, and the great hymns to Kala, Time. Healing hymns are traditional knowledge for study, not medical advice.";
        b.aboutHi="शौनक शाखा की संपूर्ण अथर्ववेदसंहिता — सभी 20 काण्ड, 731 सूक्त और 5,933 मन्त्र: उपचार और रक्षा के छोटे गृह-सूक्त, माता पृथ्वी का पृथ्वी सूक्त, विवाह और अन्त्येष्टि सूक्त, व्रात्य, और काल के महान सूक्त। उपचार-सूक्त अध्ययन हेतु पारंपरिक ज्ञान हैं, चिकित्सा सलाह नहीं।";
        if(b.about){ b.about.en=b.aboutEn; b.about.hi=b.aboutHi; }
      }
    });
  }
  if(typeof LAZY_BOOK_FILES!=='undefined'){
    LAZY_BOOK_FILES['atharvaveda']=["/assets/books/191d1e89cb712198.json", "/assets/books/ea13ee008ec36dca.json", "/assets/books/1bf83a4100d25f9c.json", "/assets/books/df3fdadf44747f49.json", "/assets/books/73331bb6776bdbdd.json"];
  }
  if(typeof LAZY_BOOK_SECTIONS!=='undefined'){
    LAZY_BOOK_SECTIONS['atharvaveda']=[["Kanda 1 · Short hymns of healing and protection", "काण्ड 1 · उपचार और रक्षा के छोटे सूक्त", "काण्डः १"], ["Kanda 2 · Short hymns of healing and protection", "काण्ड 2 · उपचार और रक्षा के छोटे सूक्त", "काण्डः २"], ["Kanda 3 · Short hymns — harmony of the household", "काण्ड 3 · छोटे सूक्त — गृह-सामंजस्य", "काण्डः ३"], ["Kanda 4 · Short hymns of healing and protection", "काण्ड 4 · उपचार और रक्षा के छोटे सूक्त", "काण्डः ४"], ["Kanda 5 · Longer charms and prayers", "काण्ड 5 · लंबे मन्त्र और प्रार्थनाएँ", "काण्डः ५"], ["Kanda 6 · Brief charms and prayers", "काण्ड 6 · संक्षिप्त मन्त्र और प्रार्थनाएँ", "काण्डः ६"], ["Kanda 7 · Mixed short hymns", "काण्ड 7 · मिश्रित छोटे सूक्त", "काण्डः ७"], ["Kanda 8 · Long hymns — life, death and the Viraj", "काण्ड 8 · लंबे सूक्त — जीवन, मृत्यु और विराज", "काण्डः ८"], ["Kanda 9 · Long hymns — the honey-whip, the guest and the cow", "काण्ड 9 · लंबे सूक्त — मधुकशा, अतिथि और गौ", "काण्डः ९"], ["Kanda 10 · Long hymns — the Skambha, frame of the world", "काण्ड 10 · लंबे सूक्त — स्कम्भ, जगत का आधार", "काण्डः १०"], ["Kanda 11 · Long hymns — Prana and the Brahmacharin", "काण्ड 11 · लंबे सूक्त — प्राण और ब्रह्मचारी", "काण्डः ११"], ["Kanda 12 · The Prithvi Sukta and long hymns", "काण्ड 12 · पृथ्वी सूक्त और लंबे सूक्त", "काण्डः १२"], ["Kanda 13 · Rohita, the rising sun", "काण्ड 13 · रोहित, उदय होता सूर्य", "काण्डः १३"], ["Kanda 14 · The marriage hymns", "काण्ड 14 · विवाह सूक्त", "काण्डः १४"], ["Kanda 15 · The Vratya", "काण्ड 15 · व्रात्य", "काण्डः १५"], ["Kanda 16 · Formulas of protection", "काण्ड 16 · रक्षा के मन्त्र", "काण्डः १६"], ["Kanda 17 · The Vishasahi hymn", "काण्ड 17 · विषासहि सूक्त", "काण्डः १७"], ["Kanda 18 · Hymns for the departed", "काण्ड 18 · दिवंगतों के लिए सूक्त", "काण्डः १८"], ["Kanda 19 · Supplementary hymns — amulets, stars and Kala", "काण्ड 19 · पूरक सूक्त — रक्षामणि, नक्षत्र और काल", "काण्डः १९"], ["Kanda 20 · Hymns for the Soma rite and the Kuntapa", "काण्ड 20 · सोमयाग के सूक्त और कुन्ताप", "काण्डः २०"], ["Source", "स्रोत", "स्रोतः"]];
  }
  if(typeof LAZY_BOOK_EXTENT!=='undefined'){
    LAZY_BOOK_EXTENT['atharvaveda']=['20 kandas · 731 suktas · 5,933 mantras · complete text','20 काण्ड · 731 सूक्त · 5,933 मन्त्र · संपूर्ण पाठ'];
  }
  if(typeof BOOK_ALIASES!=='undefined'){
    BOOK_ALIASES['atharvaveda']="atharvaveda atharva shaunaka shaunakiya prithvi sukta bhumi sukta mata bhumih skambha prana brahmacharin vratya rohita vivaha kala abhaya sahridaya kuntapa vishasahi अथर्ववेद अथर्व शौनक शौनकीय पृथ्वी सूक्त भूमि सूक्त माता भूमिः स्कम्भ प्राण ब्रह्मचारी व्रात्य रोहित विवाह काल अभय सहृदय कुन्ताप विषासहि";
  }
  if(typeof BOOK_AUTHORS!=='undefined'){
    BOOK_AUTHORS['atharvaveda']={en:'Shaunaka tradition',hi:'शौनक परंपरा'};
  }
  if(typeof STRUCT!=='undefined'){
    STRUCT['atharvaveda']={t:{en:'Complete text',hi:'संपूर्ण पाठ'},items:["काण्ड 1 · उपचार और रक्षा के छोटे सूक्त", "काण्ड 2 · उपचार और रक्षा के छोटे सूक्त", "काण्ड 3 · छोटे सूक्त — गृह-सामंजस्य", "काण्ड 4 · उपचार और रक्षा के छोटे सूक्त", "काण्ड 5 · लंबे मन्त्र और प्रार्थनाएँ", "काण्ड 6 · संक्षिप्त मन्त्र और प्रार्थनाएँ", "काण्ड 7 · मिश्रित छोटे सूक्त", "काण्ड 8 · लंबे सूक्त — जीवन, मृत्यु और विराज", "काण्ड 9 · लंबे सूक्त — मधुकशा, अतिथि और गौ", "काण्ड 10 · लंबे सूक्त — स्कम्भ, जगत का आधार", "काण्ड 11 · लंबे सूक्त — प्राण और ब्रह्मचारी", "काण्ड 12 · पृथ्वी सूक्त और लंबे सूक्त", "काण्ड 13 · रोहित, उदय होता सूर्य", "काण्ड 14 · विवाह सूक्त", "काण्ड 15 · व्रात्य", "काण्ड 16 · रक्षा के मन्त्र", "काण्ड 17 · विषासहि सूक्त", "काण्ड 18 · दिवंगतों के लिए सूक्त", "काण्ड 19 · पूरक सूक्त — रक्षामणि, नक्षत्र और काल", "काण्ड 20 · सोमयाग के सूक्त और कुन्ताप", "स्रोत"]};
  }
  if(typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['atharvaveda']){
    var gi=GRANTHA_INTROS['atharvaveda'];
    if(gi.en&&gi.en[1])gi.en[1]="This Gurukul now keeps the complete Atharvaveda Samhita of the Shaunaka recension — all 20 kandas, 731 suktas and 5,933 mantras, from the brief household charms to the Prithvi Sukta and the hymns to Kala. Read it historically: its healing hymns are traditional knowledge to be understood, not remedies to be applied, and health decisions belong with qualified practitioners.";
    if(gi.hi&&gi.hi[1])gi.hi[1]="यह गुरुकुल अब शौनक शाखा की संपूर्ण अथर्ववेदसंहिता रखता है — सभी 20 काण्ड, 731 सूक्त और 5,933 मन्त्र, संक्षिप्त गृह-मन्त्रों से पृथ्वी सूक्त और काल-सूक्तों तक। इसे ऐतिहासिक दृष्टि से पढ़ें: इसके उपचार-सूक्त समझने के लिए पारंपरिक ज्ञान हैं, प्रयोग करने के उपचार नहीं, और स्वास्थ्य-निर्णय योग्य चिकित्सकों के पास रहने चाहिए।";
    gi.src={en:"Source note: complete Atharvaveda Samhita, Shaunaka recension, 20 kandas, 731 suktas, 5,933 mantras, following the accented text transcribed on Sanskrit Wikisource as served by the Vedic Scriptures Sanskrit API; meaning is given as a summary of each kanda, and healing passages are for study only, not medical advice. Full source at the end of the book.",hi:"स्रोत-टिप्पणी: संपूर्ण अथर्ववेदसंहिता, शौनक शाखा, 20 काण्ड, 731 सूक्त, 5,933 मन्त्र, संस्कृत विकिस्रोत पर प्रतिलिखित स्वरयुक्त पाठ के अनुसार जैसा वैदिक स्क्रिप्चर्स संस्कृत API द्वारा उपलब्ध है; अर्थ प्रत्येक काण्ड के सार-रूप में है, और उपचार-अंश केवल अध्ययन हेतु हैं, चिकित्सा सलाह नहीं। पूरा स्रोत पुस्तक के अन्त में है।"};
  }
  if(typeof renderBooks==='function'&&document.querySelector('#bookChips')){try{renderBooks();}catch(e){}}
  try{
    var giSrc=document.querySelector('.granthaIntro .giSrc');
    if(giSrc&&/Atharvaveda|अथर्ववेद/.test(giSrc.textContent)
       &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['atharvaveda']){
      var isHi=/[\u0900-\u097F]/.test(giSrc.textContent)&&giSrc.textContent.indexOf('Source note')<0;
      giSrc.textContent=isHi?GRANTHA_INTROS['atharvaveda'].src.hi:GRANTHA_INTROS['atharvaveda'].src.en;
    }
    document.querySelectorAll('.granthaIntro p').forEach(function(p){
      if(p.textContent.indexOf('presents a guided selection, honestly labelled, rather than the complete text of twenty kandas')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['atharvaveda']){
        p.textContent=GRANTHA_INTROS['atharvaveda'].en[1];
      }
      if(p.textContent.indexOf('बीस काण्डों के संपूर्ण पाठ के स्थान पर मार्गदर्शित चयन')>=0
         &&typeof GRANTHA_INTROS!=='undefined'&&GRANTHA_INTROS['atharvaveda']){
        p.textContent=GRANTHA_INTROS['atharvaveda'].hi[1];
      }
    });
  }catch(e){}
 }catch(e){}
})();
