
/* Devi Bhagavata Purana completed in place (it was a guided entry in
   the catalogue; no duplicate entry). Complete Sanskrit text in
   thirteen lazy chunked JSON files — the Mahatmya and one per
   skandha — loaded only when the book opens. Mahatmya + 12 skandhas,
   323 adhyayas, 18,833 numbered reader units counted gapless and
   cross-checked adhyaya by adhyaya against the sanskritdocuments
   itrans transcription and, for the Devi Gita, the GRETIL e-text;
   the differences are explained in the book source note. Typographic
   cover only; inside, an honest awaited plate — no verified Devi
   Bhagavata folio photograph was found, so no lookalike is shown. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof window.esc!=="function")window.esc=function(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")};
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="devi-bhagavata"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Devi Bhagavata Purana, the great Shakta Mahapurana in which the Goddess is supreme Brahman, told by Vyasa to King Janamejaya, now complete in this Granthagar: the five Mahatmya adhyayas that open printed editions, then Skandha 1, Shaunaka's question, Hayagriva, Madhu-Kaitabha, Budha and Shuka before Janaka (20 adhyayas); 2, Satyavati, Vyasa, Bhishma's vow, Parikshit's death and the snake sacrifice (12); 3, Bhuvaneshvari supreme over the trimurti, Satyavrata, Sudarshana and Shashikala, and Rama's worship of the Goddess (30); 4, karma, Nara-Narayana, Prahlada, Shukra and Krishna's birth (25); 5, the Goddess's own victories — Mahishasura and Shumbha-Nishumbha, with Suratha and Samadhi (35); 6, Vritra and Nahusha, the deep course of karma, Ekavira and Narada turned woman by Maya (31); 7, the solar and lunar lines, Harishchandra, the Devi-pithas and the Devi Gita, the Goddess's own Brahmavidya (40); 8, Bhuvanakosha — the worlds, the luminaries and the narakas (24); 9, her prakritis — Radha, Durga, Lakshmi, Sarasvati, Savitri, Ganga and Tulasi, with Shankhachuda (50); 10, the manvantaras and Bhramari (13); 11, right conduct — shaucha, rudraksha, bhasma, sandhya and Gayatri (24); 12, Gayatri's kavacha, hridaya and sahasranama, Manidvipa her jewelled island, and Janamejaya's release of his father (14) — Mahatmya and all 12 skandhas, 323 adhyayas, 18,833 numbered reader units. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each skandha and adhyaya, not as verse-by-verse translation. The traditional nominal extent of 18,000 shlokas is not the stored count; the source note inside the book explains the counted 18,833 and the cross-checks.",
  hi:"संपूर्ण पाठ — देवीभागवत पुराण, महान् शाक्त महापुराण जिसमें देवी परम ब्रह्म हैं, व्यास द्वारा राजा जनमेजय को सुनाया गया, अब इस ग्रन्थागार में संपूर्ण: मुद्रित संस्करणों के आरम्भ के पाँच माहात्म्य-अध्याय, फिर स्कन्ध 1, शौनक का प्रश्न, हयग्रीव, मधु-कैटभ, बुध और जनक के समक्ष शुक (20 अध्याय); 2, सत्यवती, व्यास, भीष्म-प्रतिज्ञा, परीक्षित की मृत्यु और सर्पसत्र (12); 3, त्रिमूर्ति से ऊपर भुवनेश्वरी, सत्यव्रत, सुदर्शन-शशिकला, और राम की देवी-आराधना (30); 4, कर्म, नर-नारायण, प्रह्लाद, शुक्र और कृष्ण-जन्म (25); 5, देवी की अपनी विजयें — महिषासुर और शुम्भ-निशुम्भ, सुरथ-समाधि सहित (35); 6, वृत्र और नहुष, कर्म की गहन गति, एकवीर और माया से स्त्री बने नारद (31); 7, सूर्य-चन्द्र वंश, हरिश्चन्द्र, देवीपीठ और देवीगीता, देवी की अपनी ब्रह्मविद्या (40); 8, भुवनकोश — लोक, ज्योतिष्पिण्ड और नरक (24); 9, उनकी प्रकृतियाँ — राधा, दुर्गा, लक्ष्मी, सरस्वती, सावित्री, गङ्गा और तुलसी, शङ्खचूड सहित (50); 10, मन्वन्तर और भ्रामरी (13); 11, सदाचार — शौच, रुद्राक्ष, भस्म, सन्ध्या और गायत्री (24); 12, गायत्री का कवच, हृदय व सहस्रनाम, मणिद्वीप उनका रत्नमय द्वीप, और जनमेजय द्वारा पिता का उद्धार (14) — माहात्म्य और सभी 12 स्कन्ध, 323 अध्याय, 18,833 क्रमांकित पाठक-इकाइयाँ। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक स्कन्ध और अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। 18,000 श्लोक का पारम्परिक नाममात्र विस्तार संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 18,833 और मिलानों को समझाती है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["devi-bhagavata"]=323;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["devi-bhagavata"]={en:"Mahatmya + 12 skandhas · 323 adhyayas · 18,833 verses · complete",hi:"माहात्म्य + 12 स्कन्ध · 323 अध्याय · 18,833 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["devi-bhagavata"]=["/assets/books/2f9634e99c989e6129ac.json","/assets/books/fc28782de7537b499904.json","/assets/books/70b1d47853fbda1bd9b4.json","/assets/books/bd7d8909a17a1635b2a8.json","/assets/books/51e539cae1519491d4e7.json","/assets/books/5df4caa48b8ebf27a116.json","/assets/books/326802c2d36a3f03d83a.json","/assets/books/dd45bdd8e149943dc621.json","/assets/books/07e3a4a3a453aa35b9ef.json","/assets/books/34bda44cdfd0b3eee1c6.json","/assets/books/3bbf610fb78dd32a78a8.json","/assets/books/89b534fabca55a78f3b9.json","/assets/books/9171f6e5e51c3a967c84.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["devi-bhagavata"]="devi bhagavata purana devibhagavatam devi bhagavatam shakta goddess shakti adi shakti bhuvaneshvari mahishasura shumbha nishumbha chanda munda raktabija dhumralocana suratha samadhi devi gita gayatri manidvipa janamejaya vyasa shaunaka hayagriva madhu kaitabha shuka janaka satyavati bhishma parikshit satyavrata sudarshana shashikala prahlada shukra vritra nahusha ekavira harishchandra shatakshi devi pitha prakriti radha durga lakshmi sarasvati savitri ganga tulasi shankhachuda vindhya bhramari rudraksha bhasma sandhya mahatmya navaratri देवीभागवत देवी भागवत पुराण शाक्त देवी शक्ति आदि शक्ति भुवनेश्वरी महिषासुर शुम्भ निशुम्भ चण्ड मुण्ड रक्तबीज धूम्रलोचन सुरथ समाधि देवीगीता गायत्री मणिद्वीप जनमेजय व्यास शौनक हयग्रीव मधु कैटभ शुक जनक सत्यवती भीष्म परीक्षित सत्यव्रत सुदर्शन शशिकला प्रह्लाद शुक्र वृत्र नहुष एकवीर हरिश्चन्द्र शताक्षी देवीपीठ प्रकृति राधा दुर्गा लक्ष्मी सरस्वती सावित्री गङ्गा तुलसी शङ्खचूड विन्ध्य भ्रामरी रुद्राक्ष भस्म सन्ध्या माहात्म्य नवरात्रि";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["devi-bhagavata"]={en:"Attributed to Vyasa",hi:"व्यास को आरोपित"};
 if(typeof STRUCT!=="undefined")
  STRUCT["devi-bhagavata"]={t:{en:"Mahatmya + 12 skandhas · 323 adhyayas · 18,833 verses · complete",hi:"माहात्म्य + 12 स्कन्ध · 323 अध्याय · 18,833 श्लोक · संपूर्ण"},
   items:["Mahatmya · The glory of hearing · 5 adhyayas · 371 verses","Skandha 1 · Shaunaka, Hayagriva, Shuka · 20 · 1,186","Skandha 2 · Vyasa, Bhishma, Parikshit · 12 · 725","Skandha 3 · Bhuvaneshvari supreme · 30 · 1,746","Skandha 4 · Karma, Prahlada, Krishna's birth · 25 · 1,426","Skandha 5 · Mahishasura & Shumbha-Nishumbha · 35 · 2,085","Skandha 6 · Vritra, Nahusha, Ekavira · 31 · 1,881","Skandha 7 · Harishchandra & the Devi Gita · 40 · 2,245","Skandha 8 · Bhuvanakosha, the worlds · 24 · 838","Skandha 9 · The prakritis — Radha to Tulasi · 50 · 3,619","Skandha 10 · Manvantaras & Bhramari · 13 · 509","Skandha 11 · Right conduct & Gayatri · 24 · 1,239","Skandha 12 · Gayatri & Manidvipa · 14 · 963"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateDbh=bookPlateHTML;
  bookPlateHTML=function(bk2){
   if(bk2.id==="devi-bhagavata")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Devi Bhagavata — original photograph awaited","देवीभागवत — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>देवीभागवतम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of a Devi Bhagavata manuscript folio is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर देवीभागवत पाण्डुलिपि-पृष्ठ की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateDbh(bk2);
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
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeDbh=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="devi-bhagavata")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 18,833 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 18,833 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeDbh(bk2);
  };
 }
})();
