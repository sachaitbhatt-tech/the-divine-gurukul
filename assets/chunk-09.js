

(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiText){if(hi())return hiText;return dgUIT(en)||en}
function $(s){return document.querySelector(s)}
function fold(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\u0900-\u097f]+/g," ").trim()}



if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="raghuvamsha"})){
 if(typeof BOOK_CATS!=="undefined"&&BOOK_CATS.indexOf("Kavya")<0){
  var ki=BOOK_CATS.indexOf("Bhakti & Stotra");
  if(ki<0)BOOK_CATS.push("Kavya");else BOOK_CATS.splice(ki,0,"Kavya");
 }
 BOOKS.push(
  bk("raghuvamsha","Kavya","रघु","#6b2d5b","Raghuvamsha","रघुवंश","रघुवंशम्",
   "Complete text: Kalidasa's great mahakavya of the Raghu line — Dilipa and Nandini, Raghu's conquest of the quarters, Aja and Indumati, Dasharatha, Rama, and the kings down to Agnivarṇa, in 19 sargas and 1,569 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary of each sarga.",
   "संपूर्ण पाठ: रघुवंश का कालिदास का महाकाव्य — दिलीप और नन्दिनी, रघु की दिग्विजय, अज और इन्दुमती, दशरथ, राम और अग्निवर्ण तक के राजा, 19 सर्ग और 1,569 श्लोक। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1),
  bk("kumarasambhava","Kavya","कुमार","#274156","Kumarasambhava","कुमारसम्भव","कुमारसम्भवम्",
   "Complete text: Kalidasa's mahakavya of Shiva and Parvati — the Himalaya, Kama burnt to ash, Parvati's tapas, the wedding, and then the received continuation to Kumara's birth and Taraka's fall. 17 sargas, 1,096 verses, with the 8-versus-17 sarga question stated plainly: sargas 1–8 are Kalidasa's, 9–17 a later continuation. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary of each sarga.",
   "संपूर्ण पाठ: शिव-पार्वती का कालिदास का महाकाव्य — हिमालय, कामदहन, पार्वती का तप, विवाह, और फिर कुमार-जन्म व तारक-वध तक का प्राप्त विस्तार। 17 सर्ग, 1,096 श्लोक, 8 बनाम 17 सर्ग का प्रश्न स्पष्ट बताया गया है: सर्ग 1–8 कालिदास के, 9–17 परवर्ती विस्तार। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1),
  bk("meghaduta","Kavya","मेघ","#31572c","Meghaduta","मेघदूत","मेघदूतम्",
   "Complete text: Kalidasa's cloud-messenger — a yaksha exiled to Ramagiri begs a monsoon cloud to carry his message to his beloved in Alaka, across the whole of Bharat in the rains. Purvamegha and Uttaramegha, 121 verses in the received recension. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary of each part.",
   "संपूर्ण पाठ: कालिदास का मेघदूत — रामगिरि में निर्वासित यक्ष वर्षा-मेघ से अलका में प्रियतमा तक सन्देश ले जाने की प्रार्थना करता है, वर्षा में समूचे भारत के पार। पूर्वमेघ और उत्तरमेघ, प्राप्त पाठ-परम्परा में 121 श्लोक। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक भाग के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined"){
  LAZY_BOOK_SECTIONS["raghuvamsha"]=19;
  LAZY_BOOK_SECTIONS["kumarasambhava"]=17;
  LAZY_BOOK_SECTIONS["meghaduta"]=2;
 }
 if(typeof LAZY_BOOK_EXTENT!=="undefined"){
  LAZY_BOOK_EXTENT["raghuvamsha"]={en:"19 sargas · 1,569 verses · complete",hi:"19 सर्ग · 1,569 श्लोक · संपूर्ण"};
  LAZY_BOOK_EXTENT["kumarasambhava"]={en:"17 sargas · 1,096 verses · complete",hi:"17 सर्ग · 1,096 श्लोक · संपूर्ण"};
  LAZY_BOOK_EXTENT["meghaduta"]={en:"Purvamegha 66 + Uttaramegha 55 · 121 verses",hi:"पूर्वमेघ 66 + उत्तरमेघ 55 · 121 श्लोक"};
 }
 if(typeof LAZY_BOOK_FILES!=="undefined"){
  LAZY_BOOK_FILES["raghuvamsha"]="/assets/books/baf5dd1f6e90a17e06f7.json";
  LAZY_BOOK_FILES["kumarasambhava"]="/assets/books/ad865a0539975395683e.json";
  LAZY_BOOK_FILES["meghaduta"]="/assets/books/e5a8c2c063335727f67e.json";
 }
 if(typeof BOOK_ALIASES!=="undefined"){
  BOOK_ALIASES["raghuvamsha"]="kalidasa raghu dilipa nandini aja indumati rama mahakavya कालिदास रघु दिलीप नन्दिनी अज इन्दुमती राम महाकाव्य काव्य";
  BOOK_ALIASES["kumarasambhava"]="kalidasa shiva parvati uma kumara kartikeya taraka mahakavya कालिदास शिव पार्वती उमा कुमार कार्तिकेय तारक महाकाव्य काव्य";
  BOOK_ALIASES["meghaduta"]="kalidasa yaksha cloud messenger megha alaka ramagiri ujjayini कालिदास यक्ष मेघ सन्देश अलका रामगिरि उज्जयिनी काव्य";
 }
 if(typeof BOOK_AUTHORS!=="undefined"){
  BOOK_AUTHORS["raghuvamsha"]={en:"Kalidasa",hi:"कालिदास"};
  BOOK_AUTHORS["kumarasambhava"]={en:"Kalidasa (1–8) · later continuation (9–17)",hi:"कालिदास (1–8) · परवर्ती विस्तार (9–17)"};
  BOOK_AUTHORS["meghaduta"]={en:"Kalidasa",hi:"कालिदास"};
 }
 if(typeof STRUCT!=="undefined"){
  STRUCT["raghuvamsha"]={t:{en:"19 sargas · 1,569 verses · complete",hi:"19 सर्ग · 1,569 श्लोक · संपूर्ण"},
   items:["1 · Dilipa at Vasishtha's ashrama","2 · The boon of Nandini","3 · Raghu's birth & coronation","4 · Raghu-digvijaya","5 · Kautsa's dakshina · Aja sets out","6 · Indumati's svayamvara","7 · Aja wins Indumati","8 · Aja's lament","9 · Dasharatha's hunt & the curse","10 · Ramavatara","11 · Sita's marriage","12 · Ravana-vadha","13 · Return to Ayodhya","14 · Sita's exile","15 · Lava-Kusha · Rama's departure","16 · Kusha & Kumudvati","17 · Atithi's rule","18 · Genealogy of later kings","19 · Agnivarṇa · the queen enthroned"]};
  STRUCT["kumarasambhava"]={t:{en:"17 sargas · 1,096 verses · complete",hi:"17 सर्ग · 1,096 श्लोक · संपूर्ण"},
   items:["1 · Umotpatti — birth of Uma","2 · Gods before Brahma","3 · Madanadahana — Kama burnt","4 · Rati's lament","5 · Parvati's tapas","6 · The Saptarishis' embassy","7 · Shiva–Parvati wedding","8 · Shiva & Parvati together","9 · Agni's embassy (later continuation)","10 · Birth of Kumara","11 · Kumara's childhood","12 · Indra seeks the commander","13 · Kumara consecrated senapati","14 · March of the gods' army","15 · Taraka marches to battle","16 · Battle of gods & asuras","17 · Slaying of Taraka"]};
  STRUCT["meghaduta"]={t:{en:"2 parts · 121 verses · complete",hi:"2 भाग · 121 श्लोक · संपूर्ण"},
   items:["Purvamegha · Ramagiri to Alaka — 66 verses","Uttaramegha · Alaka, the beloved & the message — 55 verses"]};
 }
 if(typeof BOOK_PLATES!=="undefined"){
  BOOK_PLATES["kumarasambhava"]=["himalaya","The Himalaya — Uma's birthplace, where the poem opens","हिमालय — उमा की जन्मभूमि, जहाँ काव्य आरम्भ होता है"];
  BOOK_PLATES["meghaduta"]=["river","The Ganga at Rishikesh — on the cloud's road to Alaka","ऋषिकेश में गंगा — अलका की ओर मेघ के मार्ग पर"];
 }
 if(typeof bookBadge==="function"){
  var _bookBadge=bookBadge;
  bookBadge=function(b){
   if(b.id==="raghuvamsha"||b.id==="kumarasambhava"||b.id==="meghaduta")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · sarga-summary meaning")+"</span>";
   return _bookBadge(b);
  };
 }
}


if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="kiratarjuniya"})){
 BOOKS.push(
  bk("kiratarjuniya","Kavya","किरात","#7a3b1e","Kiratarjuniya","किरातार्जुनीय","किरातार्जुनीयम्",
   "Complete text: Bharavi's mahakavya of Arjuna and the Kirata — the spy's report and Draupadi's fire, Bhima's debate on statecraft, Arjuna's tapas on Indrakila, the apsaras refused, Indra's test, and the great duel with Shiva in hunter's guise for the Pashupata. 18 sargas, 1,040 verses; every sarga ends with a verse carrying lakshmi, the poet's seal. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary of each sarga.",
   "संपूर्ण पाठ: अर्जुन और किरात का भारवि का महाकाव्य — वनेचर का समाचार और द्रौपदी की अग्नि, राज्य-नीति पर भीम का विवाद, इन्द्रकील पर अर्जुन का तप, अप्सराओं का अस्वीकार, इन्द्र की परीक्षा, और पाशुपत के लिए शिकारी-वेषधारी शिव से महान द्वन्द्व। 18 सर्ग, 1,040 श्लोक; प्रत्येक सर्ग 'लक्ष्मी' शब्द वाले श्लोक पर समाप्त होता है — कवि की मुद्रा। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["kiratarjuniya"]=18;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["kiratarjuniya"]={en:"18 sargas · 1,040 verses · complete",hi:"18 सर्ग · 1,040 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["kiratarjuniya"]="/assets/books/c1340d4f0c88d0e3d94e.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["kiratarjuniya"]="bharavi arjuna kirata shiva pashupata indrakila draupadi bhima mahakavya भारवि अर्जुन किरात शिव पाशुपत इन्द्रकील द्रौपदी भीम महाकाव्य काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["kiratarjuniya"]={en:"Bharavi",hi:"भारवि"};
 if(typeof STRUCT!=="undefined")
  STRUCT["kiratarjuniya"]={t:{en:"18 sargas · 1,040 verses · complete",hi:"18 सर्ग · 1,040 श्लोक · संपूर्ण"},
   items:["1 · The spy & Draupadi's speech","2 · Vyasagamana — Bhima, Yudhishthira, Vyasa","3 · Vyasa's counsel · Arjuna departs","4 · Sharadvarnana — the autumn country","5 · Himavadvarnana — the Himalaya","6 · Arjuna's tapas · apsaras set out","7 · Descent of the celestial women","8 · Suranganavihara — sport in the woods","9 · Evening, night & dawn","10 · The temptation refused","11 · Indrasamagama — Indra tests Arjuna","12 · Tapas for Shiva · the boar","13 · Dutavakya — the Kirata's messenger","14 · Arjuna's answer · battle joined","15 · Yuddhavarnana — the citra battle","16 · Kiratarjunayuddha — duel of astras","17 · Arjuna weaponless, fighting on","18 · Shiva revealed · the Pashupata won"]};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["kiratarjuniya"]=["himalaya","The Himalaya — Indrakila, where Arjuna's tapas won the Pashupata","हिमालय — इन्द्रकील, जहाँ अर्जुन के तप ने पाशुपत जीता"];
 if(typeof bookBadge==="function"){
  var _bookBadgeK=bookBadge;
  bookBadge=function(b){
   if(b.id==="kiratarjuniya")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · sarga-summary meaning")+"</span>";
   return _bookBadgeK(b);
  };
 }
}


if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="shishupala-vadha"})){
 BOOKS.push(
  bk("shishupala-vadha","Kavya","श्री","#5b2a6e","Shishupala Vadha","शिशुपालवध","शिशुपालवधम्",
   "Complete text: Magha's mahakavya of Krishna and the Cedi king — Narada's descent with Indra's plea, the great council of Balarama and Uddhava, the march past Raivataka through the six seasons, the splendours of Indraprastha and Yudhishthira's Rajasuya, Bhishma's choice of Krishna for the first honour, Shishupala's fury, and the Sudarshana discus. 20 sargas, 1,645 verses; every sarga ends with a verse carrying shri, the poet's seal. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each sarga.",
   "संपूर्ण पाठ: कृष्ण और चेदिराज का माघ का महाकाव्य — इन्द्र का निवेदन लेकर नारद का आगमन, बलराम-उद्धव की महान् मन्त्रणा, छहों ऋतुओं के बीच रैवतक होकर प्रयाण, इन्द्रप्रस्थ का वैभव और युधिष्ठिर का राजसूय, प्रथम अर्घ्य हेतु भीष्म द्वारा कृष्ण का चयन, शिशुपाल का क्रोध, और सुदर्शन चक्र। 20 सर्ग, 1,645 श्लोक; प्रत्येक सर्ग 'श्री' शब्द वाले श्लोक पर समाप्त होता है — कवि की मुद्रा। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["shishupala-vadha"]=20;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["shishupala-vadha"]={en:"20 sargas · 1,645 verses · complete",hi:"20 सर्ग · 1,645 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["shishupala-vadha"]="/assets/books/beb49b3078f3ed297add.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["shishupala-vadha"]="magha krishna shishupala chedi narada raivataka rajasuya bhishma sudarshana indraprastha uddhava balarama mahakavya माघ कृष्ण शिशुपाल चेदि नारद रैवतक राजसूय भीष्म सुदर्शन इन्द्रप्रस्थ उद्धव बलराम महाकाव्य काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["shishupala-vadha"]={en:"Magha",hi:"माघ"};
 if(typeof STRUCT!=="undefined")
  STRUCT["shishupala-vadha"]={t:{en:"20 sargas · 1,645 verses · complete",hi:"20 सर्ग · 1,645 श्लोक · संपूर्ण"},
   items:["1 · Narada's descent — Indra's plea","2 · The council — Balarama & Uddhava","3 · The march from Dvaraka","4 · Mount Raivataka","5 · The camp at Raivataka's foot","6 · The six seasons together","7 · Sport in the forest","8 · Water sport","9 · Evening & moonrise","10 · The night of wine and love","11 · Dawn — the bards wake Krishna","12 · The march resumes · Yamuna crossing","13 · Entry into Indraprastha","14 · The Rajasuya — first honour to Krishna","15 · Shishupala's fury","16 · The envoy's double speech","17 · The armies arrayed","18 · The battle begins","19 · The battle — citra verses","20 · The slaying of Shishupala"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateS=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="shishupala-vadha")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Shishupala Vadha — original photograph awaited","शिशुपालवध — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>शिशुपालवधम्</span><small>'
     +esc(T("Original photograph awaited — no authentic photograph of Raivataka or Indraprastha is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर रैवतक या इन्द्रप्रस्थ की कोई असत्य तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateS(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeS=bookBadge;
  bookBadge=function(b){
   if(b.id==="shishupala-vadha")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · sarga-summary meaning")+"</span>";
   return _bookBadgeS(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="naishadhiyacharita"})){
 BOOKS.push(
  bk("naishadhiyacharita","Kavya","हंस","#14524a","Naishadhiyacharita","नैषधीयचरित","नैषधीयचरितम्",
   "Complete text: Sriharsha's mahakavya of Nala and Damayanti — the golden swan caught and freed, the gods sending Nala as their own messenger against himself, the invisible entry into Kundina, Sarasvati presenting the kings and the five identical Nalas in double-meaning verses, the wedding, Kali hiding in the palace garden, and the lovers reading the moonrise. 22 sargas, 2,838 verses in the received (vulgate) recension; with the Raghuvamsha, Kumarasambhava, Kiratarjuniya and Shishupala Vadha it completes the Panchamahakavya set. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each sarga.",
   "संपूर्ण पाठ: नल और दमयन्ती का श्रीहर्ष का महाकाव्य — पकड़ा और छोड़ा गया स्वर्ण-हंस, देवों द्वारा नल को स्वयं के विरुद्ध अपना दूत बनाना, कुण्डिन में अदृश्य प्रवेश, सरस्वती द्वारा राजाओं और पाँच एक-जैसे नलों का श्लेष-श्लोकों में परिचय, विवाह, राजोद्यान में छिपा कलि, और चन्द्रोदय पढ़ता दम्पति। प्राप्त (प्रचलित) पाठ-परम्परा में 22 सर्ग, 2,838 श्लोक; रघुवंश, कुमारसम्भव, किरातार्जुनीय और शिशुपालवध के साथ इससे पञ्चमहाकाव्य-समूह पूर्ण होता है। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["naishadhiyacharita"]=22;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["naishadhiyacharita"]={en:"22 sargas · 2,838 verses · complete",hi:"22 सर्ग · 2,838 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["naishadhiyacharita"]="/assets/books/1f6cff7abab517374739.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["naishadhiyacharita"]="naishadha naishadh sriharsha nala damayanti hamsa swan kundina vidarbha nishadha svayamvara sarasvati kali mahakavya panchamahakavya नैषध श्रीहर्ष नल दमयन्ती हंस कुण्डिन विदर्भ निषध स्वयंवर सरस्वती कलि महाकाव्य पञ्चमहाकाव्य काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["naishadhiyacharita"]={en:"Sriharsha",hi:"श्रीहर्ष"};
 if(typeof STRUCT!=="undefined")
  STRUCT["naishadhiyacharita"]={t:{en:"22 sargas · 2,838 verses · complete",hi:"22 सर्ग · 2,838 श्लोक · संपूर्ण"},
   items:["1 · Nala and the golden swan","2 · The swan describes Damayanti","3 · The swan speaks to Damayanti","4 · Damayanti's lovesickness","5 · The gods appoint Nala their messenger","6 · Nala enters the palace unseen","7 · Nala gazes on Damayanti","8 · The messenger pleads for the gods","9 · Damayanti's vow","10 · The svayamvara gathers","11 · Sarasvati presents the suitors","12 · More suitors refused","13 · The five Nalas","14 · Damayanti chooses the true Nala","15 · The bride and groom prepare","16 · The wedding and the return","17 · Kali vows to ruin Nala","18 · The first night","19 · The dawn awakening","20 · Lovers' conversation","21 · Nala's daily rites","22 · Moonrise"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateN=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="naishadhiyacharita")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Naishadhiyacharita — original photograph awaited","नैषधीयचरित — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>नैषधीयचरितम्</span><small>'
     +esc(T("Original photograph awaited — no authentic photograph of Nishadha or Kundina is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर निषध या कुण्डिन की कोई असत्य तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateN(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeN=bookBadge;
  bookBadge=function(b){
   if(b.id==="naishadhiyacharita")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · sarga-summary meaning")+"</span>";
   return _bookBadgeN(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="bhattikavya"})){
 BOOKS.push(
  bk("bhattikavya","Kavya","भट्टि","#7c2d3e","Bhattikavya (Ravanavadha)","भट्टिकाव्य (रावणवध)","भट्टिकाव्यम् (रावणवधः)",
   "Complete text: Bhatti's Ravanavadha — Rama's whole story from Dasharatha's Ayodhya to the coronation, told in 22 sargas and 1,625 verses that simultaneously illustrate Panini's grammar and the figures of speech: a mahakavya that is also a vyakarana lesson, closing as 'a lamp for those whose eye is grammar', composed at Valabhi under Sridharasena. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each sarga.",
   "संपूर्ण पाठ: भट्टि का रावणवध — दशरथ की अयोध्या से राज्याभिषेक तक राम की पूरी कथा, 22 सर्गों और 1,625 श्लोकों में, जो साथ-साथ पाणिनि के व्याकरण और अलङ्कारों का उदाहरण देते हैं: ऐसा महाकाव्य जो व्याकरण-पाठ भी है, अन्त में 'व्याकरण-नेत्र वालों के लिए दीप', वलभी में श्रीधरसेन के शासन में रचित। संस्कृत व लिप्यंतरण श्लोक-दर-श्लोक संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["bhattikavya"]=22;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["bhattikavya"]={en:"22 sargas · 1,625 verses · complete",hi:"22 सर्ग · 1,625 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["bhattikavya"]="/assets/books/80a9818ee0626217442e.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["bhattikavya"]="bhatti bhattikavya bhattikavyam ravanavadha ravanavadh rama sita ravana hanuman valabhi sridharasena vyakarana panini grammar mahakavya भट्टि भट्टिकाव्य रावणवध राम सीता रावण हनुमान वलभी श्रीधरसेन व्याकरण पाणिनि महाकाव्य काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["bhattikavya"]={en:"Bhatti",hi:"भट्टि"};
 if(typeof STRUCT!=="undefined")
  STRUCT["bhattikavya"]={t:{en:"22 sargas · 1,625 verses · complete",hi:"22 सर्ग · 1,625 श्लोक · संपूर्ण"},
   items:["1 · Birth of Rama","2 · Marriage with Sita","3 · Exile of Rama","4 · Discomfiture of Shurpanakha","5 · Abduction of Sita","6 · Death of Vali","7 · Search for Sita","8 · Devastation of the Ashoka Grove","9 · Detention of Hanuman","10 · The Crest Jewel of Sita","11 · Description of Dawn","12 · Arrival of Vibhishana","13 · Building of the Bridge","14 · Tying up with the Serpent Missile","15 · Death of Kumbhakarna","16 · Lament of Ravana","17 · Death of Ravana","18 · Lament of Vibhishana","19 · Coronation of Vibhishana","20 · Repudiation of Sita","21 · Testing of the Purity of Sita","22 · Return to Ayodhya"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateB=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="bhattikavya")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Bhattikavya — original photograph awaited","भट्टिकाव्य — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>भट्टिकाव्यम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Bhatti's Valabhi is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर भट्टि की वलभी की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateB(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeB=bookBadge;
  bookBadge=function(b){
   if(b.id==="bhattikavya")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · sarga-summary meaning")+"</span>";
   return _bookBadgeB(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="abhijnanashakuntalam"})){
 BOOKS.push(
  bk("abhijnanashakuntalam","Kavya","शकु","#5b2333","Abhijnanashakuntalam","अभिज्ञानशाकुन्तलम्","अभिज्ञानशाकुन्तलम्",
   "Complete text — Kalidasa's Abhijnanashakuntalam, the most celebrated Sanskrit nataka: King Dushyanta and Shakuntala's love, Durvasa's curse, the lost signet ring, and the reunion — all 7 ankas, 198 verses with the full prose and Prakrit dialogue (1,049 entries). It opens with the Nandi to Shiva in his eight forms (1.1) and closes with the Bharatavakya's prayer for the people's welfare (7.35); the fourth anka's farewell — patum na prathamam (4.9), artho hi kanya parakiya eva (4.22) — is among the most loved passages in all Sanskrit literature. Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — कालिदास का अभिज्ञानशाकुन्तलम्, संस्कृत का सर्वाधिक प्रसिद्ध नाटक: राजा दुष्यन्त और शकुन्तला का प्रेम, दुर्वासा का शाप, खोई हुई अभिज्ञान-अङ्गूठी और पुनर्मिलन — सभी 7 अंक, 198 श्लोक, पूर्ण गद्य व प्राकृत संवाद सहित (1,049 प्रविष्टियाँ)। आरम्भ अष्टमूर्ति शिव की नान्दी (1.1) से और अन्त भरतवाक्य की लोक-कल्याण प्रार्थना (7.35) से होता है; चतुर्थ अंक की विदाई — पातुं न प्रथमं (4.9), अर्थो हि कन्या परकीय एव (4.22) — सम्पूर्ण संस्कृत साहित्य के सर्वाधिक प्रिय प्रसंगों में है। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण है; हिंदी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["abhijnanashakuntalam"]=7;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["abhijnanashakuntalam"]={en:"7 ankas · 198 verses · 1,049 entries · complete",hi:"7 अंक · 198 श्लोक · 1,049 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["abhijnanashakuntalam"]="/assets/books/2d0a3a49a63bcc3f08bb.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["abhijnanashakuntalam"]="shakuntala shakuntalam abhijnana abhijnanashakuntalam kalidasa dushyanta dushyant kanva anasuya priyamvada durvasa ring signet nataka drama play bharata sarvadamana maricha menaka vishvamitra शकुन्तला शाकुन्तल अभिज्ञान अभिज्ञानशाकुन्तलम् कालिदास दुष्यन्त कण्व अनसूया प्रियंवदा दुर्वासा अङ्गूठी नाटक भरत सर्वदमन मारीच मेनका विश्वामित्र काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["abhijnanashakuntalam"]={en:"Kalidasa",hi:"कालिदास"};
 if(typeof STRUCT!=="undefined")
  STRUCT["abhijnanashakuntalam"]={t:{en:"7 ankas · 198 verses · 1,049 entries · complete",hi:"7 अंक · 198 श्लोक · 1,049 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Hermitage","2 · The King's Longing","3 · The Love-Letter","4 · The Farewell","5 · The Repudiation","6 · The Ring Recovered","7 · The Reunion"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateShak=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="abhijnanashakuntalam")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Abhijnanashakuntalam — original photograph awaited","अभिज्ञानशाकुन्तलम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>अभिज्ञानशाकुन्तलम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Kanva's hermitage on the Malini is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर मालिनी तट के कण्व-आश्रम की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateShak(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeShak=bookBadge;
  bookBadge=function(b){
   if(b.id==="abhijnanashakuntalam")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeShak(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="vikramorvashiyam"})){
 BOOKS.push(
  bk("vikramorvashiyam","Kavya","विक्र","#8a5a12","Vikramorvashiyam","विक्रमोर्वशीयम्","विक्रमोर्वशीयम्",
   "Complete text — Kalidasa's Vikramorvashiyam, the love of King Pururavas and the apsara Urvashi, a story as old as the Rigveda: the rescue from the demon Keshi, the birch-bark letter (2.12–2.13), Bharata's curse, the creeper of Kumaravana and the king's mad search through the rains (navajaladharah, 4.1), and the son Ayus, the sangamaniya jewel and Indra's boon, closing with the Bharatavakya's prayer that Shri and Sarasvati dwell together (5.24) — all 5 ankas, 130 verses with the full prose and Prakrit dialogue (660 entries), in the southern recension. Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — कालिदास का विक्रमोर्वशीयम्, राजा पुरूरवा और अप्सरा उर्वशी का प्रेम, ऋग्वेद जितनी पुरानी कथा: दानव केशी से परित्राण, भूर्जपत्र-लेख (2.12–2.13), भरत का शाप, कुमारवन की लता और वर्षा में राजा की उन्मत्त खोज (नवजलधरः, 4.1), तथा पुत्र आयु, संगमनीय मणि और इन्द्र का वर, अन्त में श्री-सरस्वती के संगम की भरतवाक्य-प्रार्थना (5.24) — सभी 5 अंक, 130 श्लोक, पूर्ण गद्य व प्राकृत संवाद सहित (660 प्रविष्टियाँ), दक्षिणी पाठ-परंपरा में। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण हैं; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["vikramorvashiyam"]=5;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["vikramorvashiyam"]={en:"5 ankas · 130 verses · 660 entries · complete",hi:"5 अंक · 130 श्लोक · 660 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["vikramorvashiyam"]="/assets/books/020794910a2141c9d8ee.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["vikramorvashiyam"]="vikramorvashi vikramorvashiyam urvashi pururavas pururava kalidasa apsara keshi chitralekha chitraratha aushinari bharata curse creeper kumaravana sangamaniya mani jewel ayus narada nataka troataka drama play birch bark letter विक्रमोर्वशीय विक्रमोर्वशीयम् उर्वशी पुरूरवा कालिदास अप्सरा केशी चित्रलेखा चित्ररथ औशीनरी भरत शाप लता कुमारवन संगमनीय मणि आयु नारद नाटक त्रोटक भूर्जपत्र काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["vikramorvashiyam"]={en:"Kalidasa",hi:"कालिदास"};
 if(typeof STRUCT!=="undefined")
  STRUCT["vikramorvashiyam"]={t:{en:"5 ankas · 130 verses · 660 entries · complete",hi:"5 अंक · 130 श्लोक · 660 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Rescue of Urvashi","2 · The Birch-Bark Letter","3 · The Curse and the Meeting","4 · The Creeper","5 · The Son and the Jewel"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateVik=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="vikramorvashiyam")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Vikramorvashiyam — original photograph awaited","विक्रमोर्वशीयम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>विक्रमोर्वशीयम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Pururavas's Pratishthana or the Gandhamadana grove is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर पुरूरवा की प्रतिष्ठानपुरी या गन्धमादन वन की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateVik(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeVik=bookBadge;
  bookBadge=function(b){
   if(b.id==="vikramorvashiyam")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeVik(b);
  };
 }
}


if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="malavikagnimitram"})){
 BOOKS.push(
  bk("malavikagnimitram","Kavya","माल","#6d3b1f","Malavikagnimitram","मालविकाग्निमित्रम्","मालविकाग्निमित्रम्",
   "Complete text — Kalidasa's Malavikagnimitram, his earliest play: King Agnimitra of Vidisha falls in love with the dancer Malavika, seen first in a painting; the quarrel of the dance-masters Ganadasa and Haradatta gives him sight of her dance (2.4), the golden ashoka's dohada brings their meeting in the pleasure-grove (3.7), the Vidushaka's feigned snake-bite and the queen's serpent-seal ring free her from the cellar (anka 4), and the revelation that she is Madhavasena's sister, with Pushpamitra's letter of Vasumitra's victory, ends in union and the Bharatavakya (5.20) — all 5 ankas, 96 verses with the full prose and Prakrit dialogue (804 entries). Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — कालिदास का मालविकाग्निमित्रम्, उनका प्रथम नाटक: विदिशा के राजा अग्निमित्र चित्र में देखी नर्तकी मालविका से प्रेम कर बैठते हैं; नाट्याचार्य गणदास व हरदत्त का कलह उन्हें उसका नृत्य दिखाता है (2.4), तपनीयाशोक का दोहद प्रमदवन में मिलन कराता है (3.7), विदूषक का सर्पदंश-बहाना व देवी की नागमुद्रा-अङ्गुलीयक उसे भूमिगृह से मुक्त करती है (अंक 4), और माधवसेन की बहन होने का रहस्योद्घाटन, वसुमित्र की विजय के पुष्पमित्र-लेख सहित, संयोग व भरतवाक्य (5.20) पर समाप्त होता है — सभी 5 अंक, 96 श्लोक, पूर्ण गद्य व प्राकृत संवाद सहित (804 प्रविष्टियाँ)। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण हैं; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["malavikagnimitram"]=5;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["malavikagnimitram"]={en:"5 ankas · 96 verses · 804 entries · complete",hi:"5 अंक · 96 श्लोक · 804 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["malavikagnimitram"]="/assets/books/ba2a647edef7d9d93eca.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["malavikagnimitram"]="malavika malavikagnimitram malavikagnimitra agnimitra kalidasa dharini iravati ganadasa haradatta parivrajika kaushiki bakulavalika vidushaka gautama ashoka dohada ring anguliyaka pushpamitra pushyamitra vasumitra madhavasena yajnasena vidarbha vidisha nataka drama play dance contest मालविका मालविकाग्निमित्र मालविकाग्निमित्रम् अग्निमित्र कालिदास धारिणी इरावती गणदास हरदत्त परिव्राजिका कौशिकी बकुलावलिका विदूषक गौतम अशोक दोहद अङ्गुलीयक पुष्पमित्र पुष्यमित्र वसुमित्र माधवसेन यज्ञसेन विदर्भ विदिशा नाटक नृत्य काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["malavikagnimitram"]={en:"Kalidasa",hi:"कालिदास"};
 if(typeof STRUCT!=="undefined")
  STRUCT["malavikagnimitram"]={t:{en:"5 ankas · 96 verses · 804 entries · complete",hi:"5 अंक · 96 श्लोक · 804 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Quarrel of the Dance-Masters","2 · Malavika's Dance","3 · The Ashoka's Dohada","4 · The Queen's Ring","5 · The Revelation"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateMal=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="malavikagnimitram")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Malavikagnimitram — original photograph awaited","मालविकाग्निमित्रम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मालविकाग्निमित्रम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Agnimitra's Vidisha court or its golden ashoka is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर अग्निमित्र की विदिशा-सभा या उसके तपनीयाशोक की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateMal(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeMal=bookBadge;
  bookBadge=function(b){
   if(b.id==="malavikagnimitram")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeMal(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="mudrarakshasa"})){
 BOOKS.push(
  bk("mudrarakshasa","Kavya","मुद्रा","#173d2c","Mudrarakshasa","मुद्राराक्षसम्","मुद्राराक्षसम्",
   "Complete text — Vishakhadatta's Mudrarakshasa, 'The Signet Ring of Rakshasa', the great political nataka: Chanakya, having destroyed the Nandas and crowned Chandragupta Maurya, wins by stratagem alone the one man he cannot defeat — Rakshasa, the Nandas' loyal minister — and binds him as Chandragupta's own minister. The stolen signet ring (anka 1), the staged quarrel over the banned Kaumudi festival (3.27), the forged letter and Parvataka's ornaments (anka 5), and Chandanadasa at the execution ground (anka 7), closing with Rakshasa's Bharatavakya (7.19) — all 7 ankas, 167 verses with the full prose and Prakrit dialogue (904 entries); no heroine, no love plot, only two masterminds across a chessboard of spies. Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — विशाखदत्त का मुद्राराक्षसम्, महान राजनीतिक नाटक: नन्दों को नष्ट कर चन्द्रगुप्त मौर्य को राजा बनाने के बाद चाणक्य केवल कूटनीति से उस एक मनुष्य को जीतता है जिसे वह हरा नहीं सकता — नन्दों के स्वामिभक्त मन्त्री राक्षस को — और उसे चन्द्रगुप्त का ही मन्त्री बना देता है। चुराई मुद्रा (अंक 1), प्रतिबन्धित कौमुदी-महोत्सव पर कृतक कलह (3.27), कूटलेख व पर्वतक के आभूषण (अंक 5), और वध्यस्थान पर चन्दनदास (अंक 7), राक्षस के भरतवाक्य (7.19) सहित — सभी 7 अंक, 167 श्लोक, पूर्ण गद्य व प्राकृत संवाद सहित (904 प्रविष्टियाँ); कोई नायिका नहीं, कोई प्रेम-कथा नहीं, केवल गुप्तचरों की शतरञ्ज पर दो महामस्तिष्क। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण हैं; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["mudrarakshasa"]=7;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["mudrarakshasa"]={en:"7 ankas · 167 verses · 904 entries · complete",hi:"7 अंक · 167 श्लोक · 904 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["mudrarakshasa"]="/assets/books/3bfa0063dfc0ff1123e2.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["mudrarakshasa"]="mudrarakshasa mudrarakshasam signet ring rakshasa vishakhadatta chanakya kautilya chandragupta maurya nanda malayaketu parvataka chandanadasa shakatadasa siddharthaka nipunaka viradhagupta bhagurayana kaumudi festival forged letter nataka drama play politics statecraft मुद्राराक्षस मुद्राराक्षसम् मुद्रा राक्षस विशाखदत्त चाणक्य कौटिल्य चन्द्रगुप्त मौर्य नन्द मलयकेतु पर्वतक चन्दनदास शकटदास सिद्धार्थक निपुणक विराधगुप्त भागुरायण कौमुदी कूटलेख नाटक राजनीति काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["mudrarakshasa"]={en:"Vishakhadatta",hi:"विशाखदत्त"};
 if(typeof STRUCT!=="undefined")
  STRUCT["mudrarakshasa"]={t:{en:"7 ankas · 167 verses · 904 entries · complete",hi:"7 अंक · 167 श्लोक · 904 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Signet Ring Obtained","2 · Rakshasa in Malayaketu's Camp","3 · The Staged Quarrel","4 · The March Is Fixed","5 · The Forged Letter","6 · For the Friend's Sake","7 · The Shikha Bound"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateMud=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="mudrarakshasa")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Mudrarakshasa — original photograph awaited","मुद्राराक्षसम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मुद्राराक्षसम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Chanakya's Pataliputra or Rakshasa's signet ring is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर चाणक्य के पाटलिपुत्र या राक्षस की मुद्रा की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateMud(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeMud=bookBadge;
  bookBadge=function(b){
   if(b.id==="mudrarakshasa")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeMud(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="ratnavali"})){
 BOOKS.push(
  bk("ratnavali","Kavya","रत्न","#7a2e3f","Ratnavali","रत्नावली","रत्नावली",
   "Complete text — Harshavardhana's Ratnavali, the jewel-necklace natika: King Udayana of Kaushambi loves Sagarika, the attendant rescued from the sea, who is secretly Ratnavali, princess of Sinhala, placed in Queen Vasavadatta's service by minister Yaugandharayana's design. A sarika's chatter, a portrait, a plantain bower, a night tryst in the queen's disguise, a creeper noose on the ashoka tree and a magician's fire lead to recognition by her jewel necklace and the queen's generous consent. All 4 ankas, 87 numbered verses with prose and Prakrit dialogue and labelled Sanskrit chaya.",
   "संपूर्ण पाठ — हर्षवर्धन की रत्नावली, रत्नहार वाली नाटिका: कौशाम्बी के राजा उदयन सागर से बची परिचारिका सागरिका से प्रेम करते हैं, जो वास्तव में सिंहल की राजकुमारी रत्नावली है और मन्त्री यौगन्धरायण की योजना से रानी वासवदत्ता की सेवा में है। सारिका की बोली, चित्र, कदली-गृह, रानी के वेश में रात्रि-संकेत, अशोक पर लतापाश और ऐन्द्रजालिक की अग्नि के बाद रत्नहार से पहचान और रानी की उदार स्वीकृति होती है। सब 4 अंक, 87 संख्यांकित श्लोक, गद्य व प्राकृत संवाद और labelled संस्कृत छाया सहित।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["ratnavali"]=4;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["ratnavali"]={en:"4 ankas · 87 verses · 623 entries · complete",hi:"4 अंक · 87 श्लोक · 623 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["ratnavali"]="/assets/books/eca607b30358ceec5c0f.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["ratnavali"]="ratnavali ratnāvalī ratnavalī harshavardhana harsha harṣadeva harshadeva udayana sagarika vasavadatta vasantaka yaugandharayana jewel necklace sinhala kaushambi sarika portrait plantain bower kadaligriha sanketa aindrajalika magician natika drama play रत्नावली हर्षवर्धन हर्षदेव उदयन सागरिका वासवदत्ता वसन्तक यौगन्धरायण रत्नहार सिंहल कौशाम्बी सारिका चित्र कदलीगृह संकेत ऐन्द्रजालिक नाटिका नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["ratnavali"]={en:"Harshavardhana",hi:"हर्षवर्धन"};
 if(typeof STRUCT!=="undefined")
  STRUCT["ratnavali"]={t:{en:"4 ankas · 87 verses · 623 entries · complete",hi:"4 अंक · 87 श्लोक · 623 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Madana Festival","2 · The Plantain Bower","3 · The Tryst (Sanketa)","4 · The Magician (Aindrajalika)"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateRat=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="ratnavali")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Ratnavali — original photograph awaited","रत्नावली — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>रत्नावली</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Udayana's Kaushambi or Ratnavali's jewel necklace is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर उदयन की कौशाम्बी या रत्नावली के रत्नहार की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateRat(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeRat=bookBadge;
  bookBadge=function(b){
   if(b.id==="ratnavali")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeRat(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="venisamhara"})){
 BOOKS.push(
  bk("venisamhara","Kavya","वेणी","#6b1f1f","Venisamhara","वेणीसंहारम्","वेणीसंहारम्",
   "Complete text — Bhatta Narayana's Venisamhara, 'The Binding of the Braid', the heroic Mahabharata nataka: Draupadi's loosened hair, dragged in the Kaurava court, will be bound again only by Bhima's hands wet with Duhshasana's blood. Bhima's vow opens the play (anka 1); Bhanumati dreams ill omens in Duryodhana's camp (anka 2); Ashvatthama rages at the killing of his father Drona (anka 3); Sundaraka reports Duhshasana's death (anka 4); Dhritarashtra and Gandhari plead with their last son (anka 5); and Bhima returns from the mace-duel to bind Draupadi's braid at last (anka 6). All 6 ankas, 208 numbered verses with prose and Prakrit dialogue and labelled Sanskrit chaya (876 entries). Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — भट्टनारायण का वेणीसंहारम्, 'वेणी बाँधना', वीर-रस का महाभारत-नाटक: कौरव-सभा में खींची गई द्रौपदी की खुली वेणी तभी बँधेगी जब भीम के हाथ दुःशासन के रक्त से भीगे हों। भीम की प्रतिज्ञा से नाटक खुलता है (अंक 1); दुर्योधन के शिविर में भानुमती अशुभ स्वप्न देखती है (अंक 2); पिता द्रोण के वध पर अश्वत्थामा क्रोध करता है (अंक 3); सुन्दरक दुःशासन-वध का वृत्तान्त लाता है (अंक 4); धृतराष्ट्र और गान्धारी अन्तिम पुत्र से प्रार्थना करते हैं (अंक 5); और भीम गदायुद्ध से लौटकर अन्ततः द्रौपदी की वेणी बाँधता है (अंक 6)। सब 6 अंक, 208 संख्यांकित श्लोक, गद्य व प्राकृत संवाद और labelled संस्कृत छाया सहित (876 प्रविष्टियाँ)। संस्कृत, प्राकृत व लिप्यन्तरण प्रविष्टि-दर-प्रविष्टि पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अंक के सार के रूप में दिया गया है।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["venisamhara"]=6;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["venisamhara"]={en:"6 ankas · 208 verses · 876 entries · complete",hi:"6 अंक · 208 श्लोक · 876 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["venisamhara"]="/assets/books/7a658ff1bcf010a70807.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["venisamhara"]="venisamhara veṇīsaṃhāra venisamharam bhatta narayana bhaṭṭanārāyaṇa bhattanarayana draupadi braid veni bhima vow duhshasana dushasana duryodhana bhanumati ashvatthama sundaraka dhritarashtra gandhari mahabharata nataka drama play वेणीसंहार वेणीसंहारम् भट्टनारायण द्रौपदी वेणी भीम प्रतिज्ञा दुःशासन दुर्योधन भानुमती अश्वत्थामा सुन्दरक धृतराष्ट्र गान्धारी महाभारत नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["venisamhara"]={en:"Bhatta Narayana",hi:"भट्टनारायण"};
 if(typeof STRUCT!=="undefined")
  STRUCT["venisamhara"]={t:{en:"6 ankas · 208 verses · 876 entries · complete",hi:"6 अंक · 208 श्लोक · 876 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · Bhima's Vow","2 · Bhanumati's Dream","3 · Ashvatthama's Fury","4 · Sundaraka's Report","5 · The Parents' Plea","6 · The Binding of the Braid"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateVen=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="venisamhara")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Venisamhara — original photograph awaited","वेणीसंहारम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>वेणीसंहारम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Draupadi's braid or the Kurukshetra field as the play imagines it is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर द्रौपदी की वेणी या नाटक की कल्पना वाले कुरुक्षेत्र की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateVen(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeVen=bookBadge;
  bookBadge=function(b){
   if(b.id==="venisamhara")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeVen(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="gitagovinda"})){
 BOOKS.push(
  bk("gitagovinda","Kavya","गीत","#7a3b2e","Gitagovinda","गीतगोविन्दम्","गीतगोविन्दम्",
   "Complete text — Jayadeva's Gitagovinda, the song of Radha and Krishna: on a cloudy night Nanda sends Radha to take the child Krishna home (1.1), and from that blessing unfolds the spring rasa, Radha's wounded pride and longing in the bower, Krishna's repentance, the sakhi's messages between the lovers, Radha's reproach and Krishna's plea — 'dehi pada-pallavam udaram', lay your tender foot upon my head (10) — until the joyful union of the last sargas, closing with Jayadeva's own signature verses. All 12 sargas, 24 prabandhas (ashtapadis) including the Dashavatara hymn 'jaya jagadisha hare', 292 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each sarga.",
   "संपूर्ण पाठ — जयदेव का गीतगोविन्दम्, राधा-कृष्ण का गीत: मेघाच्छन्न रात्रि में नन्द राधा से बालक कृष्ण को घर ले जाने को कहते हैं (1.1), और उसी आशीर्वाद से वसन्त-रास, कुञ्ज में राधा का मान और उत्कण्ठा, कृष्ण का पश्चात्ताप, दोनों के बीच सखी के सन्देश, राधा का उपालम्भ और कृष्ण की प्रार्थना — 'देहि पदपल्लवमुदारम्', अपना कोमल चरण मेरे शिर पर रखो (सर्ग 10) — अन्तिम सर्गों के आनन्दमय मिलन तक, जयदेव के स्व-हस्ताक्षर श्लोकों पर समापन। सब 12 सर्ग, 24 प्रबन्ध (अष्टपदी), 'जय जगदीश हरे' दशावतार-स्तुति सहित, 292 श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक सर्ग के सार के रूप में दिया गया है।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["gitagovinda"]=12;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["gitagovinda"]={en:"12 sargas · 24 prabandhas · 292 verses · complete",hi:"12 सर्ग · 24 प्रबन्ध · 292 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["gitagovinda"]="/assets/books/4557c24346a87922169c.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["gitagovinda"]="gitagovinda gita govinda gītagovinda gitagovindam jayadeva radha krishna ashtapadi prabandha dashavatara jaya jagadisha hare sakhi vasanta rasa yamuna padmavati dehi pada pallavam song गीतगोविन्द गीतगोविन्दम् जयदेव राधा कृष्ण अष्टपदी प्रबन्ध दशावतार जय जगदीश हरे सखी वसन्त रास यमुना पद्मावती देहि पदपल्लव गीत काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["gitagovinda"]={en:"Jayadeva",hi:"जयदेव"};
 if(typeof STRUCT!=="undefined")
  STRUCT["gitagovinda"]={t:{en:"12 sargas · 24 prabandhas · 292 verses · complete",hi:"12 सर्ग · 24 प्रबन्ध · 292 श्लोक · संपूर्ण"},
   items:["1 · Samoda-Damodara","2 · Aklesha-Keshava","3 · Mugdha-Madhusudana","4 · Snigdha-Madhusudana","5 · Sakanksha-Pundarikaksha","6 · Sotkantha-Vaikuntha","7 · Nagara-Narayana","8 · Vilaksha-Lakshmipati","9 · Mugdha-Mukunda","10 · Chatura-Caturbhuja","11 · Sananda-Damodara","12 · Suprita-Pitambara"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateGit=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="gitagovinda")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Gitagovinda — original photograph awaited","गीतगोविन्दम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>गीतगोविन्दम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Jayadeva's Kenduli or the Yamuna bank of the poem is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर जयदेव के केन्दुली या काव्य के यमुना-तट की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateGit(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeGit=bookBadge;
  bookBadge=function(b){
   if(b.id==="gitagovinda")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 24 अष्टपदी · सर्ग-सार अर्थ":"✓ Complete text · 24 ashtapadis · sarga-summary meaning")+"</span>";
   return _bookBadgeGit(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="mricchakatika"})){
 BOOKS.push(
  bk("mricchakatika","Kavya","मृच्छ","#5b3a1a","Mricchakatika","मृच्छकटिकम्","मृच्छकटिकम्",
   "Complete text — Shudraka's Mricchakatika, 'The Little Clay Cart', the great prakarana of ordinary life: in Ujjayini the impoverished merchant Charudatta, generous to ruin, and the courtesan Vasantasena, who loves the man and not his fortune, are caught in a web of stolen ornaments (anka 3), a gambler turned monk (anka 2), exchanged carts (anka 6), a strangling in the Pushpakarandaka garden (anka 8) and a trial that condemns an innocent man (anka 9) — until the clay cart of little Rohasena, filled with Vasantasena's jewels, returns as the evidence that saves and condemns. All 10 ankas, 379 verses with the full prose and Prakrit dialogue and labelled Sanskrit chaya (1,888 entries), closing with the Bharatavakya (10.60). Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — शूद्रक का मृच्छकटिकम्, सामान्य जीवन का महान प्रकरण: उज्जयिनी में निर्धन किन्तु उदारता में अडिग सेठ चारुदत्त और गणिका वसन्तसेना, जो पुरुष से प्रेम करती है, उसके भाग्य से नहीं, चुराए आभूषणों (अंक 3), भिक्षु बने जुआरी (अंक 2), बदली गाड़ियों (अंक 6), पुष्पकरण्डक उद्यान में गला घोंटने (अंक 8) और निर्दोष को दोषी ठहराने वाले न्याय-विचार (अंक 9) के जाल में फँसते हैं — अन्त में छोटे रोहसेन की मिट्टी की गाड़ी, वसन्तसेना के आभूषणों से भरी, वही प्रमाण बनकर लौटती है जो बचाती भी है और फँसाती भी। सभी 10 अंक, 379 श्लोक, पूर्ण गद्य, प्राकृत संवाद व चिह्नित संस्कृत छाया सहित (1,888 प्रविष्टियाँ), भरतवाक्य (10.60) सहित। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण हैं; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["mricchakatika"]=10;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["mricchakatika"]={en:"10 ankas · 379 verses · 1,888 entries · complete",hi:"10 अंक · 379 श्लोक · 1,888 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["mricchakatika"]="/assets/books/a2a3dd710968f91dac81.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["mricchakatika"]="mricchakatika mrichchhakatika mricchakatikam little clay cart toy cart shudraka charudatta vasantasena maitreya shakara samsthanaka sharvilaka madanika samvahaka aryaka palaka rohasena dhuta ujjayini prakarana nataka drama play मृच्छकटिक मृच्छकटिकम् मिट्टी गाड़ी शूद्रक चारुदत्त वसन्तसेना मैत्रेय शकार संस्थानक शर्विलक मदनिका संवाहक आर्यक पालक रोहसेन धूता उज्जयिनी प्रकरण नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["mricchakatika"]={en:"Shudraka",hi:"शूद्रक"};
 if(typeof STRUCT!=="undefined")
  STRUCT["mricchakatika"]={t:{en:"10 ankas · 379 verses · 1,888 entries · complete",hi:"10 अंक · 379 श्लोक · 1,888 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Deposit of the Ornaments","2 · The Gambler and the Masseur","3 · The Breach in the Wall","4 · Madanika and Sharvilaka","5 · The Storm","6 · The Exchange of Carts","7 · Aryaka Carried Away","8 · The Strangling of Vasantasena","9 · The Trial","10 · The Conclusion"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateMri=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="mricchakatika")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Mricchakatika — original photograph awaited","मृच्छकटिकम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मृच्छकटिकम्</span><small>'
     +esc(T("Original photograph awaited — no unverified photograph of Charudatta's Ujjayini or Rohasena's clay cart is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर चारुदत्त की उज्जयिनी या रोहसेन की मिट्टी की गाड़ी की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateMri(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeMri=bookBadge;
  bookBadge=function(b){
   if(b.id==="mricchakatika")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक, प्राकृत संवाद व संस्कृत छाया · अंक-सार अर्थ":"✓ Complete text · prose, verse, Prakrit dialogue & Sanskrit chaya · anka-summary meaning")+"</span>";
   return _bookBadgeMri(b);
  };
 }
}

if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="uttararamacharita"})){
 BOOKS.push(
  bk("uttararamacharita","Kavya","उत्तर","#173D2C","Uttararamacharita","उत्तररामचरितम्","उत्तररामचरितम्",
   "Complete text — Bhavabhuti's Uttararamacharita, 'Rama's Later History', the great karuna nataka of what followed the coronation: the picture gallery and the citizens' slander (anka 1), Rama's vow that he would abandon even Sita for the people's welfare (1.12), twelve years of separation, the unseen Sita of the Chhaya anka reviving Rama with her touch — 'you are my life, my second heart' (3.26) — Lava seizing the ashvamedha horse, the recognition of the princes, and Valmiki's play-within-the-play that restores Sita before the assembled citizens (anka 7), closing with the Bharatavakya (7.21) — all 7 ankas, 256 verses with the full prose and Prakrit dialogue (1,120 entries). Sanskrit, Prakrit and transliteration are complete entry by entry; Hindi and English meaning is given as a summary (saar) of each anka.",
   "संपूर्ण पाठ — भवभूति का उत्तररामचरितम्, राज्याभिषेक के बाद की कथा का महान करुण नाटक: चित्रवीथी और नागरिकों का अपवाद (अंक 1), राम की प्रतिज्ञा कि लोकहित के लिए वे सीता को भी छोड़ सकते हैं (1.12), बारह वर्ष का वियोग, छाया-अंक की अदृश्य सीता जो स्पर्श से राम को चेतना देती हैं — 'तुम मेरा जीवन हो, मेरा दूसरा हृदय' (3.26) — लव का अश्वमेध-अश्व पकड़ना, कुमारों का प्रत्यभिज्ञान, और वाल्मीकि का नाटक-के-भीतर-नाटक जो नागरिकों के सामने सीता को पुनः स्थापित करता है (अंक 7), भरतवाक्य (7.21) पर समापन — सभी 7 अंक, 256 श्लोक, पूर्ण गद्य व प्राकृत संवाद सहित (1,120 प्रविष्टियाँ)। संस्कृत, प्राकृत व लिप्यंतरण प्रविष्टि-दर-प्रविष्टि संपूर्ण हैं; हिंदी-अंग्रेज़ी अर्थ प्रत्येक अंक के सार-रूप में है।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["uttararamacharita"]=7;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["uttararamacharita"]={en:"7 ankas · 256 verses · 1,120 entries · complete",hi:"7 अंक · 256 श्लोक · 1,120 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["uttararamacharita"]="/assets/books/1fd3047a58c1fe2ed9a3.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["uttararamacharita"]="uttararamacharita uttararamacharitam uttara rama charita bhavabhuti rama sita kusha lava valmiki chhaya shadow picture gallery chitradarshana panchavati vasanti tamasa murala bhagirathi ganga janaka kausalya arundhati lakshmana chandraketu ashvamedha horse shambuka atreyi durmukha karuna nataka drama play उत्तररामचरित उत्तररामचरितम् भवभूति राम सीता कुश लव वाल्मीकि छाया चित्रदर्शन पञ्चवटी वासन्ती तमसा मुरला भागीरथी गङ्गा जनक कौसल्या अरुन्धती लक्ष्मण चन्द्रकेतु अश्वमेध शम्बूक आत्रेयी दुर्मुख करुण नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["uttararamacharita"]={en:"Bhavabhuti",hi:"भवभूति"};
 if(typeof STRUCT!=="undefined")
  STRUCT["uttararamacharita"]={t:{en:"7 ankas · 256 verses · 1,120 entries · complete",hi:"7 अंक · 256 श्लोक · 1,120 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Picture Gallery","2 · Entering Panchavati","3 · The Shadow","4 · Kausalya and Janaka Meet","5 · The Prince's Valour","6 · Recognising the Princes","7 · The Reunion"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateUtt=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="uttararamacharita")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Uttararamacharita — original photograph awaited","उत्तररामचरितम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>उत्तररामचरितम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Bhavabhuti's Panchavati or Valmiki's ashrama is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर भवभूति की पञ्चवटी या वाल्मीकि-आश्रम की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateUtt(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeUtt=bookBadge;
  bookBadge=function(b){
   if(b.id==="uttararamacharita")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक, प्राकृत संवाद व संस्कृत छाया · अंक-सार अर्थ":"✓ Complete text · prose, verse, Prakrit dialogue & Sanskrit chaya · anka-summary meaning")+"</span>";
   return _bookBadgeUtt(b);
  };
 }
}


if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="yajnavalkya-smriti"})){
 if(typeof BOOK_CATS!=="undefined"&&BOOK_CATS.indexOf("Dharmashastra")<0){
  var di=BOOK_CATS.indexOf("Bhakti & Stotra");
  if(di<0)BOOK_CATS.push("Dharmashastra");else BOOK_CATS.splice(di,0,"Dharmashastra");
 }
 BOOKS.push(
  bk("yajnavalkya-smriti","Dharmashastra","याज्ञ","#4a3220","Yajnavalkya Smriti","याज्ञवल्क्य स्मृति","याज्ञवल्क्यस्मृतिः",
   "Complete text — the Yajnavalkya Smriti, the compact, systematic dharmashastra attributed to the sage Yajnavalkya (c. 4th–5th century CE): Achara, conduct and the householder's world (adhyaya 1); Vyavahara, courts, proof, debt, inheritance and offences (adhyaya 2), the book on which Vijnaneshvara's Mitakshara later built the law of most of India; and Prayashchitta, impurity, the renouncer, the Self and expiation (adhyaya 3). All 3 adhyayas, 1,011 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each adhyaya. Historical context: its rules on caste, women, marriage, ordeals and punishment belong to that ancient world and often conflict with modern law and values — it is here for educational and historical study, not as guidance for conduct today.",
   "संपूर्ण पाठ — याज्ञवल्क्य स्मृति, ऋषि याज्ञवल्क्य को समर्पित संक्षिप्त, सुव्यवस्थित धर्मशास्त्र (लगभग चौथी–पाँचवीं शताब्दी ई.): आचार, आचरण व गृहस्थ-जगत (अध्याय 1); व्यवहार, न्यायालय, प्रमाण, ऋण, दाय व अपराध (अध्याय 2), वही ग्रन्थ जिस पर विज्ञानेश्वर की मिताक्षरा ने आगे चलकर भारत के अधिकांश भाग की विधि खड़ी की; और प्रायश्चित्त, आशौच, यति, आत्मा व प्रायश्चित्त (अध्याय 3)। तीनों अध्याय, 1,011 श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अध्याय के सार के रूप में दिया गया है। ऐतिहासिक सन्दर्भ: जाति, स्त्री, विवाह, दिव्य-परीक्षा व दण्ड विषयक इसके नियम उस प्राचीन जगत के हैं और प्रायः आधुनिक कानून व मूल्यों से टकराते हैं — यह यहाँ शैक्षणिक व ऐतिहासिक अध्ययन के लिए है, आज के आचरण का मार्गदर्शन नहीं।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["yajnavalkya-smriti"]=3;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["yajnavalkya-smriti"]={en:"3 adhyayas · 1,011 verses · complete",hi:"3 अध्याय · 1,011 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["yajnavalkya-smriti"]="/assets/books/be1b818f9d3720370ca1.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["yajnavalkya-smriti"]="yajnavalkya smriti yājñavalkya smṛti yajnavalkyasmriti dharmashastra dharma shastra achara vyavahara prayashchitta mitakshara vijnaneshvara law inheritance dayavibhaga rajadharma brahmachari vivaha shraddha graha shanti court evidence ordeal penance याज्ञवल्क्य स्मृति याज्ञवल्क्यस्मृति धर्मशास्त्र आचार व्यवहार प्रायश्चित्त मिताक्षरा विज्ञानेश्वर दायविभाग राजधर्म ब्रह्मचारी विवाह श्राद्ध ग्रहशान्ति न्यायालय प्रमाण दिव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["yajnavalkya-smriti"]={en:"Yajnavalkya (attributed)",hi:"याज्ञवल्क्य (समर्पित)"};
 if(typeof STRUCT!=="undefined")
  STRUCT["yajnavalkya-smriti"]={t:{en:"3 adhyayas · 1,011 verses · complete",hi:"3 अध्याय · 1,011 श्लोक · संपूर्ण"},
   items:["1 · Achara — Conduct","2 · Vyavahara — Law and Legal Procedure","3 · Prayashchitta — Expiation and the Self"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateYaj=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="yajnavalkya-smriti")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Yajnavalkya Smriti — original photograph awaited","याज्ञवल्क्यस्मृतिः — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>याज्ञवल्क्यस्मृतिः</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Yajnavalkya's Mithila or of an early manuscript of this smriti is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर याज्ञवल्क्य की मिथिला या इस स्मृति की किसी प्राचीन पाण्डुलिपि की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateYaj(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeYaj=bookBadge;
  bookBadge=function(b){
   if(b.id==="yajnavalkya-smriti")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 1,011 श्लोक · अध्याय-सार अर्थ · ऐतिहासिक अध्ययन":"✓ Complete text · 1,011 verses · adhyaya-summary meaning · historical study")+"</span>";
   return _bookBadgeYaj(b);
  };
 }
}


if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="manusmriti"})){
 BOOKS.push(
  bk("manusmriti","Dharmashastra","मनु","#54281e","Manusmriti","मनुस्मृति","मनुस्मृतिः",
   "Complete text — the Manusmriti (Manava Dharmashastra), the most studied of the dharmashastras, traditionally attributed to Manu and taught by Bhrigu (early centuries BCE/CE, date debated): creation and the contents of the shastra (adhyaya 1); sources of dharma, samskaras and the student (2); marriage, the householder and shraddha (3); the householder's conduct and livelihood (4); food, purity and the duties of women (5); the forest-dweller and the renouncer (6); the king and the art of rule (7); courts, witnesses, offences and punishments (8); inheritance, partition, women and property (9); mixed groups, distress duties and livelihoods (10); penance and expiation (11); and karma, the three gunas and liberation (12). All 12 adhyayas, 2,684 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each adhyaya, with a historical-context note. Historical context: its birth-based caste hierarchy, its rules that a woman must never be independent, and its unequal, caste-graded punishments belong to that ancient world and conflict with modern law and values — the Constitution of Bharat prohibits untouchability and caste discrimination, women hold equal rights in law, and only courts established by law may punish anyone. It is here complete and unaltered for educational and historical study, not as guidance for conduct today.",
   "संपूर्ण पाठ — मनुस्मृति (मानव धर्मशास्त्र), धर्मशास्त्रों में सर्वाधिक अध्ययन किया गया ग्रन्थ, परम्परा से मनु को समर्पित और भृगु द्वारा उपदिष्ट (ईसा-पूर्व/ईस्वी की प्रारम्भिक शताब्दियाँ, तिथि विवादित): सृष्टि व शास्त्र की विषय-सूची (अध्याय 1); धर्म के स्रोत, संस्कार व ब्रह्मचारी (2); विवाह, गृहस्थ व श्राद्ध (3); गृहस्थ का आचार व जीविका (4); भक्ष्याभक्ष्य, शौच व स्त्रीधर्म (5); वानप्रस्थ व संन्यास (6); राजधर्म (7); व्यवहार, साक्षी, अपराध व दण्ड (8); दायभाग, स्त्री व सम्पत्ति (9); वर्णसङ्कर, आपद्धर्म व जीविका (10); प्रायश्चित्त (11); और कर्म, त्रिगुण व मोक्ष (12)। बारहों अध्याय, 2,684 श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अध्याय के सार के रूप में, ऐतिहासिक-सन्दर्भ टिप्पणी सहित, दिया गया है। ऐतिहासिक सन्दर्भ: इसकी जन्म-आधारित जाति-ऊँचनीच, स्त्री कभी स्वतन्त्र न रहे जैसे नियम, और जाति के अनुसार असमान दण्ड उस प्राचीन जगत के हैं और आधुनिक कानून व मूल्यों से टकराते हैं — भारत का संविधान अस्पृश्यता व जाति-भेदभाव का निषेध करता है, स्त्रियों को कानून में समान अधिकार हैं, और दण्ड केवल विधि द्वारा स्थापित न्यायालय दे सकते हैं। यह यहाँ संपूर्ण व अपरिवर्तित शैक्षणिक व ऐतिहासिक अध्ययन के लिए है, आज के आचरण का मार्गदर्शन नहीं।",[],1)
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["manusmriti"]=12;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["manusmriti"]={en:"12 adhyayas · 2,684 verses · complete",hi:"12 अध्याय · 2,684 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["manusmriti"]="/assets/books/4be5a201f677be61231e.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["manusmriti"]="manusmriti manu smriti manava dharmashastra manavadharmashastra dharmashastra dharma shastra bhrigu kulluka medhatithi achara rajadharma vyavahara prayashchitta karma guna moksha inheritance dayabhaga caste varna ashrama samskara shraddha penance historical law मनुस्मृति मानव धर्मशास्त्र मानवधर्मशास्त्र धर्मशास्त्र भृगु कुल्लूक मेधातिथि आचार राजधर्म व्यवहार प्रायश्चित्त कर्म गुण मोक्ष दायभाग वर्ण आश्रम संस्कार श्राद्ध ऐतिहासिक विधि";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["manusmriti"]={en:"Manu (attributed); taught by Bhrigu",hi:"मनु (समर्पित); भृगु द्वारा उपदिष्ट"};
 if(typeof STRUCT!=="undefined")
  STRUCT["manusmriti"]={t:{en:"12 adhyayas · 2,684 verses · complete",hi:"12 अध्याय · 2,684 श्लोक · संपूर्ण"},
   items:["1 · Creation and the Contents of the Shastra","2 · Sources of Dharma, Samskaras and the Student","3 · Marriage, the Householder and Shraddha","4 · The Householder's Conduct and Livelihood","5 · Food, Purity and the Duties of Women","6 · The Forest-Dweller and the Renouncer","7 · The King and the Art of Rule","8 · Courts, Witnesses, Offences and Punishments","9 · Inheritance, Partition, Women and Property","10 · Mixed Groups, Distress Duties and Livelihoods","11 · Penance and Expiation","12 · Karma, the Three Gunas and Liberation"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateManu=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="manusmriti")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Manusmriti — original photograph awaited","मनुस्मृतिः — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मनुस्मृतिः</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of an early manuscript of this smriti is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर इस स्मृति की किसी प्राचीन पाण्डुलिपि की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateManu(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeManu=bookBadge;
  bookBadge=function(b){
   if(b.id==="manusmriti")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 2,684 श्लोक · अध्याय-सार अर्थ · ऐतिहासिक अध्ययन":"✓ Complete text · 2,684 verses · adhyaya-summary meaning · historical study")+"</span>";
   return _bookBadgeManu(b);
  };
 }
}

/* Priyadarshika catch-up: Harshavardhana's natika, complete text in a
   lazy-loaded JSON file, typographic cover, awaited plate inside. */
if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="priyadarshika"})){
 BOOKS.push(
  bk("priyadarshika","Kavya","प्रिया","#5d3a6e","Priyadarshika","प्रियदर्शिका","प्रियदर्शिका",
   "Complete text — Harshavardhana's Priyadarshika, the forest-girl natika: Aranyaka, attendant of Queen Vasavadatta, is secretly Priyadarshika, daughter of Dridhavarman of Anga, betrothed to King Udayana and lost in the Vindhya forest when Kalinga attacked. A rescue from Vindhyaketu, bees in the fountain-house garden, a play within the play where the real king woos her on stage, imprisonment, poison and recognition lead to the queen's generous consent. All 4 ankas, 49 numbered verses with prose and Prakrit dialogue and labelled Sanskrit chaya.",
   "संपूर्ण पाठ — हर्षवर्धन की प्रियदर्शिका, वन-कन्या वाली नाटिका: रानी वासवदत्ता की परिचारिका आरण्यका वास्तव में अंग-नरेश दृढ़वर्मा की पुत्री प्रियदर्शिका है, जिसका विवाह राजा उदयन से तय था और जो कलिंग के आक्रमण में विन्ध्य-वन में खो गई थी। विन्ध्यकेतु से उद्धार, धारा-गृह उद्यान के भ्रमर, गर्भ-नाटक में मंच पर ही राजा का प्रेम-निवेदन, बन्दी-जीवन, विष और पहचान के बाद रानी की उदार स्वीकृति होती है। सब 4 अंक, 49 संख्यांकित श्लोक, गद्य व प्राकृत संवाद और labelled संस्कृत छाया सहित।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["priyadarshika"]=4;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["priyadarshika"]={en:"4 ankas · 49 verses · 398 entries · complete",hi:"4 अंक · 49 श्लोक · 398 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["priyadarshika"]="/assets/books/37c78163546aad03b567.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["priyadarshika"]="priyadarshika priyadarśikā priyadarshikaa harshavardhana harsha harṣadeva harshadeva udayana aranyaka vasavadatta vasantaka dridhavarman vindhyaketu kalinga manorama kanchanamala sankrityayani vijayasena rumanvan garbha nataka play within play bees garden poison natika drama play प्रियदर्शिका हर्षवर्धन हर्षदेव उदयन आरण्यका वासवदत्ता वसन्तक दृढ़वर्मा विन्ध्यकेतु कलिंग मनोरमा काञ्चनमाला सांस्कृत्यायनी विजयसेन रुमण्वान गर्भनाटक भ्रमर उद्यान विष नाटिका नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["priyadarshika"]={en:"Harshavardhana",hi:"हर्षवर्धन"};
 if(typeof STRUCT!=="undefined")
  STRUCT["priyadarshika"]={t:{en:"4 ankas · 49 verses · 398 entries · complete",hi:"4 अंक · 49 श्लोक · 398 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · Aranyaka Rescued","2 · The Garden and the Bees","3 · The Play Within the Play","4 · Poison and Recognition"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlatePri=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="priyadarshika")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Priyadarshika — original photograph awaited","प्रियदर्शिका — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>प्रियदर्शिका</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Udayana's Kaushambi or Aranyaka's Vindhya forest is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर उदयन की कौशाम्बी या आरण्यका के विन्ध्य-वन की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlatePri(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgePri=bookBadge;
  bookBadge=function(b){
   if(b.id==="priyadarshika")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgePri(b);
  };
 }
}

/* Nagananda catch-up: Harshavardhana's Buddhist nataka, complete text
   in a lazy-loaded JSON file, typographic cover, awaited plate inside.
   With Ratnavali and Priyadarshika, Harsha's three plays are complete. */
if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="nagananda"})){
 BOOKS.push(
  bk("nagananda","Kavya","नागा","#1f5c4d","Nagananda","नागानन्दम्","नागानन्दम्",
   "Complete text — Harshavardhana's Nagananda, 'the joy of the Nagas', the Buddhist play of selfless giving: Jimutavahana, prince of the Vidyadharas, renounces his kingdom to serve his parents on Mount Malaya, wins the Siddha princess Malayavati, forgives the enemy who seized his throne, and then offers his own body to Garuda in place of the Naga Shankhachuda, the day's appointed victim. Garuda repents, vows to kill no more Nagas, and the goddess Gauri restores the prince to life. All 5 ankas, 123 numbered verses with prose and Prakrit dialogue and labelled Sanskrit chaya.",
   "संपूर्ण पाठ — हर्षवर्धन का नागानन्दम्, 'नागों का आनन्द', निःस्वार्थ दान का बौद्ध नाटक: विद्याधर-राजकुमार जीमूतवाहन माता-पिता की सेवा के लिए राज्य त्यागकर मलय-पर्वत पर रहता है, सिद्ध-राजकुमारी मलयवती को पाता है, सिंहासन छीनने वाले शत्रु को क्षमा करता है, और फिर उस दिन के निश्चित बलि नाग शङ्खचूड के स्थान पर अपना शरीर गरुड़ को अर्पित कर देता है। गरुड़ पश्चात्ताप करता है, नाग-हत्या छोड़ने का वचन देता है, और देवी गौरी राजकुमार को पुनर्जीवन देती हैं। सब 5 अंक, 123 संख्यांकित श्लोक, गद्य व प्राकृत संवाद और labelled संस्कृत छाया सहित।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["nagananda"]=5;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["nagananda"]={en:"5 ankas · 123 verses · 678 entries · complete",hi:"5 अंक · 123 श्लोक · 678 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["nagananda"]="/assets/books/3e4ed1ecafc52c53cd55.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["nagananda"]="nagananda nāgānanda naganandam harshavardhana harsha harṣadeva harshadeva jimutavahana jīmūtavāhana malayavati malayavatī shankhachuda śaṅkhacūḍa garuda garuḍa gauri gaurī mitravasu vidushaka atreya jimutaketu matanga vasuki naga snake buddhist bodhisattva self sacrifice dana compassion malaya hermitage wedding nataka drama play नागानन्द नागानन्दम् हर्षवर्धन हर्षदेव जीमूतवाहन मलयवती शङ्खचूड गरुड़ गौरी मित्रावसु विदूषक आत्रेय जीमूतकेतु मतङ्ग वासुकि नाग बौद्ध बोधिसत्त्व आत्मदान दान करुणा मलय तपोवन विवाह नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["nagananda"]={en:"Harshavardhana",hi:"हर्षवर्धन"};
 if(typeof STRUCT!=="undefined")
  STRUCT["nagananda"]={t:{en:"5 ankas · 123 verses · 678 entries · complete",hi:"5 अंक · 123 श्लोक · 678 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Hermitage on Mount Malaya","2 · Malayavati's Longing","3 · The Wedding and the Forgiven Enemy","4 · The Stone of Sacrifice","5 · Garuda's Repentance and Gauri's Grace"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateNaga=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="nagananda")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Nagananda — original photograph awaited","नागानन्दम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>नागानन्दम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Jimutavahana's Mount Malaya hermitage is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर जीमूतवाहन के मलय-पर्वत तपोवन की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateNaga(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeNaga=bookBadge;
  bookBadge=function(b){
   if(b.id==="nagananda")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeNaga(b);
  };
 }
}

/* Svapnavasavadatta catch-up: Bhasa's six-anka nataka, complete text
   in a lazy-loaded JSON file, typographic cover, awaited plate inside.
   Ankas 2 and 3 are verse-less; GRETIL numbering (58 verses) with the
   manuscript variance (57) stated honestly in the book's source note. */
if(typeof BOOKS!=="undefined"&&!BOOKS.some(function(b){return b.id==="svapnavasavadatta"})){
 BOOKS.push(
  bk("svapnavasavadatta","Kavya","स्वप्न","#7a3b2e","Svapnavasavadatta","स्वप्नवासवदत्तम्","स्वप्नवासवदत्तम्",
   "Complete text — Bhasa's Svapnavasavadatta, 'the dream of Vasavadatta', the most loved of the thirteen Trivandrum plays: King Udayana of Vatsa, broken by the reported death of his queen Vasavadatta in a village fire, is restored by his minister Yaugandharayana's stratagem — the queen lives disguised as Avantika, entrusted as a deposit to Princess Padmavati of Magadha, whom Udayana marries to win back his kingdom from Aruni. Vasavadatta strings her own husband's wedding garland, overhears his confession that his heart is still bound to her, and in the Samudragriha lies beside him as he dreams and calls her name. A portrait panel from Ujjayini at last reveals her, and the deposit is returned before witnesses. All 6 ankas, 58 numbered verses (ankas 2 and 3 are verse-less) with prose and Prakrit dialogue and labelled Sanskrit chaya.",
   "संपूर्ण पाठ — भास का स्वप्नवासवदत्तम्, तेरह त्रिवेन्द्रम नाटकों में सबसे प्रिय: वत्स-नरेश उदयन, ग्राम-दाह में रानी वासवदत्ता की मृत्यु का समाचार सुनकर टूटा हुआ, मन्त्री यौगन्धरायण की युक्ति से संभलता है — रानी 'आवन्तिका' वेष में जीवित है, मगध-राजकुमारी पद्मावती के पास न्यास रखी है, जिससे उदयन अरुणि से राज्य वापस पाने के लिए विवाह करता है। वासवदत्ता अपने ही पति के विवाह की माला गूँथती है, छिपकर सुनती है कि राजा का हृदय अब भी उसी से बँधा है, और समुद्रगृह में उसके पास लेटती है जब वह स्वप्न में उसका नाम पुकारता है। अन्त में उज्जयिनी से आया चित्रफलक उसका भेद खोलता है और न्यास साक्षियों के सामने लौटाया जाता है। सब 6 अंक, 58 संख्यांकित श्लोक (अंक 2 व 3 श्लोक-रहित), गद्य व प्राकृत संवाद और labelled संस्कृत छाया सहित।")
 );
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["svapnavasavadatta"]=6;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["svapnavasavadatta"]={en:"6 ankas · 58 verses · 602 entries · complete",hi:"6 अंक · 58 श्लोक · 602 प्रविष्टियाँ · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["svapnavasavadatta"]="/assets/books/32a85764d925f932c606.json";
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["svapnavasavadatta"]="svapnavasavadatta svapnavāsavadatta svapnavasavadattam swapnavasavadatta bhasa bhāsa udayana vatsaraja vasavadatta vāsavadatta padmavati padmāvatī yaugandharayana yaugandharāyaṇa vasantaka avantika āvantikā rumanvan aruni aruṇi magadha kaushambi kauśāmbī lavanaka lāvāṇaka mahasena pradyota ghoshavati ghoṣavatī samudragriha dream deposit nyasa garland nataka drama play स्वप्नवासवदत्त स्वप्नवासवदत्तम् भास उदयन वत्सराज वासवदत्ता पद्मावती यौगन्धरायण वसन्तक आवन्तिका रुमण्वान् अरुणि मगध कौशाम्बी लावाणक महासेन प्रद्योत घोषवती समुद्रगृह स्वप्न न्यास माला नाटक काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["svapnavasavadatta"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
 if(typeof STRUCT!=="undefined")
  STRUCT["svapnavasavadatta"]={t:{en:"6 ankas · 58 verses · 602 entries · complete",hi:"6 अंक · 58 श्लोक · 602 प्रविष्टियाँ · संपूर्ण"},
   items:["1 · The Hermitage and the Deposit","2 · The Ball Game and the Betrothal","3 · The Wedding Garland","4 · The Garden Confession","5 · The Dream in the Samudragriha","6 · The Portrait and the Reunion"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateSvapna=bookPlateHTML;
  bookPlateHTML=function(b){
   if(b.id==="svapnavasavadatta")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Svapnavasavadatta — original photograph awaited","स्वप्नवासवदत्तम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>स्वप्नवासवदत्तम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of Udayana's Kaushambi or the Samudragriha is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर उदयन की कौशाम्बी या समुद्रगृह की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateSvapna(b);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeSvapna=bookBadge;
  bookBadge=function(b){
   if(b.id==="svapnavasavadatta")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
   return _bookBadgeSvapna(b);
  };
 }
}

/* Ashtanga Hridaya completed in place (it was a guided selection in the
   catalogue; no duplicate entry). Complete Sanskrit text in six lazy
   chunked JSON files, one per sthana, loaded only when the book opens. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="ashtanga-hridaya"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Ashtanga Hridaya, Vagbhata's 'heart of the eight branches' (c. 7th century CE), the concise, poetic synthesis of Charaka and Sushruta still memorised by students today: Sutra Sthana (30 adhyayas), Sharira Sthana (6), Nidana Sthana (16), Chikitsa Sthana (22), Kalpa-Siddhi Sthana (6) and Uttara Sthana (40) — all 6 sthanas, 120 adhyayas, 7,443 numbered verses, from dinacharya and the doshas to panchakarma, surgery, the eye, poison and rasayana. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, with its safety warning. Safety: this is educational and historical study of a classical text, not a claim of treatment and not a substitute for professional care — panchakarma, surgery, caustic, cautery, bloodletting and poison remedies must never be attempted yourself; take the advice of a qualified vaidya or medical professional, and no dosage or preparation of any poisonous drug is given in the summaries.",
  hi:"संपूर्ण पाठ — अष्टाङ्गहृदय, वाग्भट का 'आठ अङ्गों का हृदय' (लगभग सातवीं शताब्दी ई.), चरक व सुश्रुत का संक्षिप्त, काव्यमय सार जिसे विद्यार्थी आज भी कण्ठस्थ करते हैं: सूत्रस्थान (30 अध्याय), शारीरस्थान (6), निदानस्थान (16), चिकित्सास्थान (22), कल्पसिद्धिस्थान (6) और उत्तरस्थान (40) — सभी 6 स्थान, 120 अध्याय, 7,443 क्रमांकित श्लोक, दिनचर्या व दोषों से पञ्चकर्म, शल्य, नेत्र, विष व रसायन तक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में, सुरक्षा-चेतावनी सहित, दिया गया है। सुरक्षा: यह शास्त्रीय ग्रन्थ का शैक्षणिक व ऐतिहासिक अध्ययन है, उपचार का दावा नहीं और योग्य चिकित्सा का विकल्प नहीं — पञ्चकर्म, शल्य, क्षार, अग्निकर्म, रक्तमोक्षण व विष-उपचार स्वयं कभी न करें; योग्य वैद्य या चिकित्सक की सलाह लें, और किसी विषैली औषधि की मात्रा या निर्माण-विधि सार में नहीं दी गई है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["ashtanga-hridaya"]=120;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["ashtanga-hridaya"]={en:"6 sthanas · 120 adhyayas · 7,443 verses · complete",hi:"6 स्थान · 120 अध्याय · 7,443 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["ashtanga-hridaya"]=["/assets/books/cd4aa315746de31c43bc.json","/assets/books/a23d486c7755dd669a8c.json","/assets/books/fad9cc27e89e2765d678.json","/assets/books/c389d893c45337f3da12.json","/assets/books/562e8cd4bd7bd0b13f56.json","/assets/books/2b50a9949ae65ae089ae.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["ashtanga-hridaya"]="ashtanga hridaya astanga hrdaya vagbhata ayurveda brihat trayi sutra sharira nidana chikitsa kalpa siddhi uttara dinacharya ritucharya dosha vata pitta kapha panchakarma vamana virechana basti nasya shalya surgery kshara agnikarma rasayana vajikarana visha poison अष्टांग हृदय अष्टाङ्गहृदय वाग्भट आयुर्वेद बृहत् त्रयी सूत्रस्थान शारीरस्थान निदानस्थान चिकित्सास्थान कल्पसिद्धिस्थान उत्तरस्थान दिनचर्या ऋतुचर्या दोष वात पित्त कफ पञ्चकर्म वमन विरेचन वस्ति नस्य शल्य क्षार अग्निकर्म रसायन वाजीकरण विष";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["ashtanga-hridaya"]={en:"Vagbhata",hi:"वाग्भट"};
 if(typeof STRUCT!=="undefined")
  STRUCT["ashtanga-hridaya"]={t:{en:"6 sthanas · 120 adhyayas · 7,443 verses · complete",hi:"6 स्थान · 120 अध्याय · 7,443 श्लोक · संपूर्ण"},
   items:["Sutra Sthana · 30 adhyayas · 1,592 verses","Sharira Sthana · 6 · 557","Nidana Sthana · 16 · 785","Chikitsa Sthana · 22 · 1,973","Kalpa-Siddhi Sthana · 6 · 304","Uttara Sthana · 40 · 2,232"]};
 if(typeof bookPlateHTML==="function"){
  var _bookPlateAH=bookPlateHTML;
  bookPlateHTML=function(bk2){
   if(bk2.id==="ashtanga-hridaya")
    return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Ashtanga Hridaya — original photograph awaited","अष्टाङ्गहृदयम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>अष्टाङ्गहृदयम्</span><small>'
     +esc(T("Original photograph awaited — no verified authentic photograph of an early Ashtanga Hridaya manuscript is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर अष्टाङ्गहृदय की किसी प्राचीन पाण्डुलिपि की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
   return _bookPlateAH(bk2);
  };
 }
 if(typeof bookBadge==="function"){
  var _bookBadgeAH=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="ashtanga-hridaya")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · 7,443 श्लोक · अध्याय-सार अर्थ · शैक्षणिक अध्ययन, चिकित्सा-सलाह नहीं":"✓ Complete text · 7,443 verses · adhyaya-summary meaning · educational study, not medical advice")+"</span>";
   return _bookBadgeAH(bk2);
  };
 }
})();

})();
