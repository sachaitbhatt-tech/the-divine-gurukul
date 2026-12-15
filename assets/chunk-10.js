

(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiText){if(hi())return hiText;return dgUIT(en)||en}
function $(s){return document.querySelector(s)}
function fold(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\u0900-\u097f]+/g," ").trim()}



/* Charaka Samhita completed in place (it was a guided selection in the
   catalogue; no duplicate entry). Complete Sanskrit text in nine lazy
   chunked JSON files, by sthana (Chikitsa in two parts), loaded only
   when the book opens. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="charaka"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Charaka Samhita, Agnivesha's tantra as revised by Charaka and completed by Dridhabala, the foundational treatise of kaya-chikitsa (internal medicine) and, with Sushruta and Vagbhata, one of the Brihat Trayi: Sutra Sthana (30 adhyayas), Nidana (8), Vimana (8), Sharira (8), Indriya (12), Chikitsa (30), Kalpa (12) and Siddhi (12) — all 8 sthanas, 120 adhyayas, 9,538 numbered prose-and-verse units, from the origin of Ayurveda and the doshas to diagnosis, prognosis, treatment, panchakarma preparations and their complications. Sanskrit and transliteration are complete unit by unit; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, with its safety warning. Safety: this is educational and historical study of a classical text, not a claim of treatment and not a substitute for professional care — panchakarma, basti, vamana-virechana, poisonous drugs and pregnancy/childbirth procedures must never be attempted yourself; take the advice of a qualified vaidya or medical professional, and no dosage or preparation of any poisonous drug is given in the summaries. The Jatisutriya chapter's historical passages on a desired sex are history only: sex selection is illegal.",
  hi:"संपूर्ण पाठ — चरकसंहिता, अग्निवेश का तन्त्र जैसा चरक ने प्रतिसंस्कृत किया और दृढबल ने पूर्ण किया, कायचिकित्सा का मूल ग्रन्थ और सुश्रुत व वाग्भट सहित बृहत् त्रयी में से एक: सूत्रस्थान (30 अध्याय), निदानस्थान (8), विमानस्थान (8), शारीरस्थान (8), इन्द्रियस्थान (12), चिकित्सास्थान (30), कल्पस्थान (12) और सिद्धिस्थान (12) — सभी 8 स्थान, 120 अध्याय, 9,538 क्रमांकित गद्य-पद्य इकाइयाँ, आयुर्वेद की उत्पत्ति व दोषों से निदान, अरिष्ट, चिकित्सा, पञ्चकर्म-योग व उनके उपद्रवों तक। संस्कृत व लिप्यन्तरण इकाई-दर-इकाई पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में, सुरक्षा-चेतावनी सहित, दिया गया है। सुरक्षा: यह शास्त्रीय ग्रन्थ का शैक्षणिक व ऐतिहासिक अध्ययन है, उपचार का दावा नहीं और योग्य चिकित्सा का विकल्प नहीं — पञ्चकर्म, वस्ति, वमन-विरेचन, विषैली औषधियाँ व गर्भ-प्रसव की विधियाँ स्वयं कभी न करें; योग्य वैद्य या चिकित्सक की सलाह लें, और किसी विषैली औषधि की मात्रा या निर्माण-विधि सार में नहीं दी गई है। जातिसूत्रीय अध्याय के वाञ्छित लिङ्ग सम्बन्धी ऐतिहासिक अंश केवल इतिहास हैं: लिङ्ग-चयन ग़ैर-क़ानूनी है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["charaka"]=120;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["charaka"]={en:"8 sthanas · 120 adhyayas · 9,538 units · complete",hi:"8 स्थान · 120 अध्याय · 9,538 इकाइयाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["charaka"]=["/assets/books/0d932444cafd1fbc6116.json","/assets/books/e2e6b6905ecaf48b5bf9.json","/assets/books/aae5c9d543cd8739daab.json","/assets/books/b28d73ec5fcdfaae9834.json","/assets/books/c1d7e9e6cb68171dffc4.json","/assets/books/6e7cc6ea1b34ef30585c.json","/assets/books/e12cb4260bb63ddd5845.json","/assets/books/c9ea0869128626e0e2fa.json","/assets/books/282dd8d3911c79a1997a.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["charaka"]="charaka samhita caraka agnivesha atreya dridhabala ayurveda brihat trayi kaya chikitsa sutra nidana vimana sharira indriya chikitsa kalpa siddhi dosha vata pitta kapha dinacharya ritucharya panchakarma vamana virechana basti nasya rasayana vajikarana jatisutriya visha poison चरक संहिता चरकसंहिता अग्निवेश आत्रेय दृढबल आयुर्वेद बृहत् त्रयी कायचिकित्सा सूत्रस्थान निदानस्थान विमानस्थान शारीरस्थान इन्द्रियस्थान चिकित्सास्थान कल्पस्थान सिद्धिस्थान दोष वात पित्त कफ दिनचर्या ऋतुचर्या पञ्चकर्म वमन विरेचन वस्ति नस्य रसायन वाजीकरण जातिसूत्रीय विष";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["charaka"]={en:"Agnivesha · Charaka · Dridhabala",hi:"अग्निवेश · चरक · दृढबल"};
 if(typeof STRUCT!=="undefined")
  STRUCT["charaka"]={t:{en:"8 sthanas · 120 adhyayas · 9,538 units · complete",hi:"8 स्थान · 120 अध्याय · 9,538 इकाइयाँ · संपूर्ण"},
   items:["Sutra Sthana · 30 adhyayas · 1,952 units","Nidana Sthana · 8 · 247","Vimana Sthana · 8 · 354","Sharira Sthana · 8 · 425","Indriya Sthana · 12 · 378","Chikitsa Sthana · 30 · 5,103","Kalpa Sthana · 12 · 378","Siddhi Sthana · 12 · 701"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateCa=bookPlateHTML;
  bookPlateHTML=function(bk2){
   if(bk2.id==="charaka")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Charaka Samhita — original photograph awaited","चरकसंहिता — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>चरकसंहिता</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of an early Charaka Samhita manuscript is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर चरकसंहिता की किसी प्राचीन पाण्डुलिपि की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateCa(bk2);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeCa=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="charaka")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 9,538 इकाइयाँ · अध्याय-सार अर्थ · शैक्षणिक अध्ययन, चिकित्सा-सलाह नहीं":"✓ Complete text · 9,538 units · adhyaya-summary meaning · educational study, not medical advice")+"</span>";
   return _bookBadgeCa(bk2);
  };
 }
})();

/* Sushruta Samhita completed in place (it was a guided selection in the
   catalogue; no duplicate entry). Complete Sanskrit text in ten lazy
   chunked JSON files, by sthana, loaded only when the book opens.
   With Charaka and Ashtanga Hridaya the Brihat Trayi is complete. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="sushruta"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Sushruta Samhita, the teaching of Dhanvantari, king of Kashi, to Sushruta and his fellow pupils, the foundational treatise of shalya-tantra (surgery) and, with Charaka and Vagbhata, one of the Brihat Trayi — now complete in this Granthagar: Sutra Sthana (46 adhyayas), Nidana (16), Sharira (10), Chikitsa (40), Kalpa (8) and the Uttaratantra (66) — all 6 sthanas, 186 adhyayas, 8,303 numbered prose-and-verse units, from the origin of Ayurveda, instruments, alkali, cautery, leeches and wounds to anatomy and the marma, treatment, poisons, and the eye, ear, nose, children and general medicine of the Uttaratantra. Sanskrit and transliteration are complete unit by unit; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, with its safety warning. Safety: this is educational and historical study of a classical text, not a claim of treatment and not a substitute for professional care — surgery, kshara, agnikarma, leeches, bloodletting, eye-ear-nose procedures, panchakarma and basti, pregnancy and childbirth procedures and the child-graha remedies must never be attempted yourself; take the advice of a qualified vaidya or medical professional, and no dosage or preparation of any poisonous drug is given in the summaries. Poisoning, snakebite and a rabid-animal bite are emergencies needing immediate hospital care. Historical statements about age at marriage or conception are history only, never guidance: child marriage is illegal, and sex selection is illegal.",
  hi:"संपूर्ण पाठ — सुश्रुतसंहिता, काशिराज धन्वन्तरि का सुश्रुत व सहपाठियों को उपदेश, शल्यतन्त्र का मूल ग्रन्थ और चरक व वाग्भट सहित बृहत् त्रयी में से एक — अब इस ग्रन्थागार में संपूर्ण: सूत्रस्थान (46 अध्याय), निदानस्थान (16), शारीरस्थान (10), चिकित्सास्थान (40), कल्पस्थान (8) और उत्तरतन्त्र (66) — सभी 6 स्थान, 186 अध्याय, 8,303 क्रमांकित गद्य-पद्य इकाइयाँ, आयुर्वेद की उत्पत्ति, यन्त्र-शस्त्र, क्षार, अग्निकर्म, जलौका व व्रण से शरीर-रचना व मर्म, चिकित्सा, विष, और उत्तरतन्त्र के नेत्र, कर्ण, नासा, बाल व कायचिकित्सा तक। संस्कृत व लिप्यन्तरण इकाई-दर-इकाई पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में, सुरक्षा-चेतावनी सहित, दिया गया है। सुरक्षा: यह शास्त्रीय ग्रन्थ का शैक्षणिक व ऐतिहासिक अध्ययन है, उपचार का दावा नहीं और योग्य चिकित्सा का विकल्प नहीं — शल्य-क्रिया, क्षार, अग्निकर्म, जलौका, रक्तमोक्षण, आँख-कान-नाक की विधियाँ, पञ्चकर्म व वस्ति, गर्भ-प्रसव की विधियाँ व बाल-ग्रह उपाय स्वयं कभी न करें; योग्य वैद्य या चिकित्सक की सलाह लें, और किसी विषैली औषधि की मात्रा या निर्माण-विधि सार में नहीं दी गई है। विष, सर्पदंश व पागल पशु का काटना आपातकाल है, तुरन्त अस्पताल जाएँ। विवाह या गर्भाधान की आयु सम्बन्धी ऐतिहासिक कथन केवल इतिहास हैं, मार्गदर्शन कभी नहीं: बाल-विवाह ग़ैर-क़ानूनी है और लिङ्ग-चयन भी ग़ैर-क़ानूनी है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["sushruta"]=186;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["sushruta"]={en:"6 sthanas · 186 adhyayas · 8,303 units · complete",hi:"6 स्थान · 186 अध्याय · 8,303 इकाइयाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["sushruta"]=["/assets/books/6d51273ddc34b442cc49.json","/assets/books/3652b583a9c0281b04ed.json","/assets/books/30eae87d73eb0d7375df.json","/assets/books/b3019607fc6e8ad408ee.json","/assets/books/f1b2a3ed5c95a3f14de9.json","/assets/books/6eb9b6286cb96fad5b3a.json","/assets/books/98f09b7c8f1f18c234b4.json","/assets/books/b37ce1459b86b1a80049.json","/assets/books/15d9918cadd7fe2d1acc.json","/assets/books/602742761473dad2753b.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["sushruta"]="sushruta samhita susruta dhanvantari ayurveda brihat trayi shalya tantra surgery sutra nidana sharira chikitsa kalpa uttaratantra yantra shastra instruments kshara agnikarma jalauka leech raktamokshana siravyadha bloodletting vrana wound marma anatomy dissection bhagna fracture arsha ashmari bhagandara kushtha prameha udara mudhagarbha vidradhi rasayana vajikarana panchakarma basti visha poison sarpa snakebite alarka rabies netra eye karna ear nasa nose shalakya kaumara bala graha svastha health सुश्रुत संहिता सुश्रुतसंहिता धन्वन्तरि आयुर्वेद बृहत् त्रयी शल्यतन्त्र शल्य सूत्रस्थान निदानस्थान शारीरस्थान चिकित्सास्थान कल्पस्थान उत्तरतन्त्र यन्त्र शस्त्र क्षार अग्निकर्म जलौका रक्तमोक्षण सिरावेध व्रण मर्म भङ्ग अर्श अश्मरी भगन्दर कुष्ठ प्रमेह उदर मूढ़गर्भ विद्रधि रसायन वाजीकरण पञ्चकर्म वस्ति विष सर्पदंश अलर्क नेत्र कर्ण नासा शालाक्य कौमार बाल ग्रह स्वस्थ";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["sushruta"]={en:"Sushruta · Dhanvantari school",hi:"सुश्रुत · धन्वन्तरि सम्प्रदाय"};
 if(typeof STRUCT!=="undefined")
  STRUCT["sushruta"]={t:{en:"6 sthanas · 186 adhyayas · 8,303 units · complete",hi:"6 स्थान · 186 अध्याय · 8,303 इकाइयाँ · संपूर्ण"},
   items:["Sutra Sthana · 46 adhyayas · 2,096 units","Nidana Sthana · 16 · 528","Sharira Sthana · 10 · 441","Chikitsa Sthana · 40 · 2,032","Kalpa Sthana · 8 · 555","Uttaratantra · 66 · 2,651"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateSu=bookPlateHTML;
  bookPlateHTML=function(bk2){
   if(bk2.id==="sushruta")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Sushruta Samhita — original photograph awaited","सुश्रुतसंहिता — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>सुश्रुतसंहिता</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of an early Sushruta Samhita manuscript is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर सुश्रुतसंहिता की किसी प्राचीन पाण्डुलिपि की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateSu(bk2);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeSu=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="sushruta")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 8,303 इकाइयाँ · अध्याय-सार अर्थ · शैक्षणिक अध्ययन, चिकित्सा-सलाह नहीं":"✓ Complete text · 8,303 units · adhyaya-summary meaning · educational study, not medical advice")+"</span>";
   return _bookBadgeSu(bk2);
  };
 }
})();


/* Shrimad Bhagavata Purana completed in place (it was a guided entry in
   the catalogue; no duplicate entry). Complete Sanskrit text in twelve
   lazy chunked JSON files, one per skandha, loaded only when the book
   opens. 12 skandhas, 335 adhyayas, 14,097 numbered verses counted
   gapless and cross-checked between Sanskrit Wikisource (base) and
   GRETIL; the count difference is explained in the book source note.
   The verified public-domain Bhagavata folio plate already inside the
   book is kept; the cover stays typographic. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="bhagavata"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Shrimad Bhagavata Purana, the great Purana of bhakti told by Shuka to King Parikshit on the bank of the Ganga, now complete in this Granthagar: Skandha 1, the sages' questions and Parikshit's birth (19 adhyayas); 2, the cosmic form and creation (10); 3, Vidura, Kapila and Devahuti (33); 4, Dhruva, Prithu and the Prachetas (31); 5, Priyavrata, Bharata and the worlds (26); 6, Ajamila, Daksha and Chitraketu (19); 7, Prahlada and Narasimha (15); 8, Gajendra, the churning of the ocean, Vamana and Matsya (24); 9, the solar and lunar dynasties to Rama and Krishna (24); 10, Krishna-lila from birth in Mathura through Vraja, the rasa, Kamsa's fall, Dwarka, Rukmini, the Rajasuya and Sudama (90); 11, the Uddhava-gita and Krishna's departure (31); 12, Kali-yuga, Parikshit's liberation and the Bhagavata's own glory (13) — all 12 skandhas, 335 adhyayas, 14,097 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each skandha and adhyaya, not as verse-by-verse translation. The traditional nominal extent of about 18,000 shlokas is not the stored count; the source note inside the book explains the counted 14,097 and the two-source cross-check.",
  hi:"संपूर्ण पाठ — श्रीमद्भागवत पुराण, गंगा-तट पर शुक द्वारा राजा परीक्षित को सुनाया भक्ति का महान् पुराण, अब इस ग्रन्थागार में संपूर्ण: स्कन्ध 1, ऋषियों के प्रश्न और परीक्षित का जन्म (19 अध्याय); 2, विराट् रूप और सृष्टि (10); 3, विदुर, कपिल और देवहूति (33); 4, ध्रुव, पृथु और प्रचेता (31); 5, प्रियव्रत, भरत और लोक-वर्णन (26); 6, अजामिल, दक्ष और चित्रकेतु (19); 7, प्रह्लाद और नरसिंह (15); 8, गजेन्द्र, समुद्र-मन्थन, वामन और मत्स्य (24); 9, सूर्य व चन्द्र वंश राम और कृष्ण तक (24); 10, मथुरा में जन्म से व्रज, रास, कंस-वध, द्वारका, रुक्मिणी, राजसूय और सुदामा तक कृष्ण-लीला (90); 11, उद्धवगीता और कृष्ण का प्रस्थान (31); 12, कलियुग, परीक्षित की मुक्ति और भागवत की महिमा (13) — सभी 12 स्कन्ध, 335 अध्याय, 14,097 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक स्कन्ध और अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। लगभग 18,000 श्लोक का पारम्परिक नाममात्र विस्तार संग्रहीत संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिने गए 14,097 और दो-स्रोत मिलान को समझाती है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["bhagavata"]=335;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["bhagavata"]={en:"12 skandhas · 335 adhyayas · 14,097 verses · complete",hi:"12 स्कन्ध · 335 अध्याय · 14,097 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["bhagavata"]=["/assets/books/e61f119c65be77c94e7a.json","/assets/books/66b9792e7777fe2b2f2e.json","/assets/books/40b3cd9be0ca58c7dcb9.json","/assets/books/42856e5baf24bff3975a.json","/assets/books/f4d459785680b4d03ff1.json","/assets/books/e5c70b2ddfe865d29836.json","/assets/books/e4e9a49412a74bd22b82.json","/assets/books/6f6a7b9bbc61e26c7734.json","/assets/books/89a929f367f92a4c13cc.json","/assets/books/6b3c60fdfacce38a707b.json","/assets/books/061465f8f8c41d8a3028.json","/assets/books/11f09d4438221e9ecc64.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["bhagavata"]="shrimad bhagavata purana bhagavatam bhagavata krishna shuka parikshit prahlada narasimha dhruva kapila devahuti ajamila gajendra vamana bali matsya kurma varaha narada vyasa rasa gopi gopika uddhava rukmini sudama kamsa putana kaliya govardhana yamuna vrindavana dwarka mathura devaki vasudeva nanda yashoda balarama pradyumna aniruddha satyabhama jambavati bhakti purana dashama skandha श्रीमद्भागवत भागवत पुराण भागवतम् कृष्ण शुक परीक्षित प्रह्लाद नरसिंह ध्रुव कपिल देवहूति अजामिल गजेन्द्र वामन बलि मत्स्य कूर्म वराह नारद व्यास रास गोपी उद्धव रुक्मिणी सुदामा कंस पूतना कालिय गोवर्धन यमुना वृन्दावन द्वारका मथुरा देवकी वसुदेव नन्द यशोदा बलराम प्रद्युम्न अनिरुद्ध सत्यभामा जाम्बवती भक्ति दशम स्कन्ध";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["bhagavata"]={en:"Attributed to Vyasa",hi:"व्यास को आरोपित"};
 if(typeof STRUCT!=="undefined")
  STRUCT["bhagavata"]={t:{en:"12 skandhas · 335 adhyayas · 14,097 verses · complete",hi:"12 स्कन्ध · 335 अध्याय · 14,097 श्लोक · संपूर्ण"},
   items:["Skandha 1 · Questions & Parikshit · 19 adhyayas · 813 verses","Skandha 2 · Cosmic form & creation · 10 · 391","Skandha 3 · Vidura & Kapila · 33 · 1,413","Skandha 4 · Dhruva & Prithu · 31 · 1,446","Skandha 5 · Bharata & the worlds · 26 · 661","Skandha 6 · Ajamila & Chitraketu · 19 · 851","Skandha 7 · Prahlada & Narasimha · 15 · 750","Skandha 8 · Gajendra, churning, Vamana · 24 · 934","Skandha 9 · Solar & lunar dynasties · 24 · 965","Skandha 10 · Krishna-lila · 90 · 3,942","Skandha 11 · Uddhava-gita · 31 · 1,366","Skandha 12 · Kali & liberation · 13 · 565"]};
 if(typeof bookBadge==="function"){
  var _bookBadgeBh=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="bhagavata")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 14,097 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 14,097 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeBh(bk2);
  };
 }
})();


})();
