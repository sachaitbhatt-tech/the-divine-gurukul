
/* Yoga Vasishtha complete — the Rama–Vasishtha dialogue, traditionally
   attributed to Valmiki. Complete Sanskrit text in seven lazy chunked
   JSON files, one per prakarana (Nirvana in Purvardha and Uttarardha),
   loaded only when the book opens. 6 prakaranas, 674 sargas, 28,222
   numbered reader units counted gaplessly sarga by sarga and
   cross-checked against the Sanskrit Wikisource transcription
   (CC BY-SA 4.0) and the independent lokeshh/yv_text e-text; the
   differences are explained honestly in the book's source note.
   Typographic cover only; inside, the verified Ramayana palm-leaf
   manuscript photograph, captioned as such — this is Rama's own
   dialogue with his guru Vasishtha. */
(function(){
 if(typeof BOOKS==="undefined"||BOOKS.some(function(b){return b.id==="yoga-vasishtha"}))return;
 var b=bk("yoga-vasishtha","Yoga & Darshana","वसिष्ठ","#23405c","Yoga Vasishtha","योगवासिष्ठ","योगवासिष्ठम्",
  "Complete text — the Yoga Vasishtha, the great dialogue in which the sage Vasishtha teaches the young Rama, returned from pilgrimage in deep dispassion, the nature of mind, world and liberation, through stories nested within stories. In the royal court, before Vishvamitra and the assembled sages, Vasishtha answers at vast length: the world arises and abides in consciousness as a dream arises in the sleeper, and the mind that projects bondage can, by self-effort, inquiry and dispassion, subside into liberation. The teaching unfolds across six prakaranas — Vairagya, Rama's dispassion and questions (33 sargas); Mumukshu Vyavahara, the seeker's conduct, with Shuka's departure and the primacy of self-effort over fate (20); Utpatti, the arising of the world, with Lila and worlds within worlds (122); Sthiti, the world's abiding in consciousness, with Dama, Vyala and Kata and Kacha's song (62); Upashama, the subsiding of the mind — Bali, Janaka, Gadhi, Uddalaka and Vitahavya (93); and Nirvana, in Purvardha — Bhushunda the immortal crow, Arjuna, the Vetala's questions, Chudala and Shikhidhvaja, Ikshvaku and Manu (128) — and Uttarardha, liberation and the liberated life, closing with Rama's awakening (216). 6 prakaranas, 674 sargas, 28,222 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each prakarana and sarga.",
  "संपूर्ण पाठ — योगवासिष्ठ, वह महान् संवाद जिसमें ऋषि वसिष्ठ तीर्थयात्रा से गहरे वैराग्य में लौटे युवा राम को मन, जगत् और मुक्ति का स्वरूप सिखाते हैं — कथाओं के भीतर कथाओं से। राजसभा में, विश्वामित्र और एकत्र ऋषियों के समक्ष, वसिष्ठ विस्तार से उत्तर देते हैं: जगत् चैतन्य में वैसे ही उठता और ठहरता है जैसे स्वप्न सोने वाले में, और बन्धन रचने वाला मन पुरुषार्थ, विचार और वैराग्य से मुक्ति में शान्त हो सकता है। उपदेश छह प्रकरणों में खुलता है — वैराग्य, राम का वैराग्य और प्रश्न (33 सर्ग); मुमुक्षु-व्यवहार, मुमुक्षु का आचरण, शुक-निर्गमन और दैव पर पुरुषार्थ की प्रधानता सहित (20); उत्पत्ति, जगत् का उदय, लीला और लोकों के भीतर लोकों सहित (122); स्थिति, चैतन्य में जगत् का ठहराव, दाम-व्याल-कट और कच-गाथा सहित (62); उपशम, मन का शान्त होना — बलि, जनक, गाधि, उद्दालक और वीतहव्य (93); और निर्वाण, पूर्वार्ध में — अमर काक भुशुण्ड, अर्जुन, वेताल के प्रश्न, चूडाला-शिखिध्वज, इक्ष्वाकु-मनु (128) — तथा उत्तरार्ध, निर्वाण और मुक्त जीवन, राम के जागरण पर समाप्त (216)। 6 प्रकरण, 674 सर्ग, 28,222 श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक संपूर्ण हैं; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक प्रकरण व सर्ग के सार के रूप में है।",
  [],1);
 /* sit before the Ashtavakra Gita among the Advaita dialogues */
 var ai=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="ashtavakra-gita"){ai=i;break}
 if(ai>=0)BOOKS.splice(ai,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["yoga-vasishtha"]=674;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["yoga-vasishtha"]={en:"6 prakaranas · 674 sargas · 28,222 verses · complete",hi:"6 प्रकरण · 674 सर्ग · 28,222 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["yoga-vasishtha"]=["/assets/books/b4f714ab1f1eed21c1e4.json","/assets/books/aa77a9bca94fca4148c3.json","/assets/books/fb3830c54ec6bd15d5eb.json","/assets/books/093b01435cedc11676df.json","/assets/books/b316375a765144487f98.json","/assets/books/0acd28586677b1eb334d.json","/assets/books/4fd50b6a4baf913a0f7a.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["yoga-vasishtha"]="yoga vasishtha yogavasishtha yoga vasistha vasishtha vasistha mokshopaya mokṣopāya rama vasishtha dialogue advaita liberation moksha vairagya mumukshu vyavahara utpatti sthiti upashama nirvana purvardha uttarardha lila bhushunda chudala shikhidhvaja vetala arjuna ikshvaku manu uddalaka vitahavya gadhi bali janaka shuka dama vyala kata kacha valmiki vishvamitra mind consciousness dream jivanmukta योगवासिष्ठ योग वासिष्ठ वसिष्ठ मोक्षोपाय राम संवाद अद्वैत मुक्ति मोक्ष वैराग्य मुमुक्षु व्यवहार उत्पत्ति स्थिति उपशम निर्वाण पूर्वार्ध उत्तरार्ध लीला भुशुण्ड चूडाला शिखिध्वज वेताल अर्जुन इक्ष्वाकु मनु उद्दालक वीतहव्य गाधि बलि जनक शुक दाम व्याल कट कच वाल्मीकि विश्वामित्र मन चैतन्य स्वप्न जीवनमुक्त";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["yoga-vasishtha"]={en:"Traditionally attributed to Valmiki",hi:"वाल्मीकि को आरोपित"};
 if(typeof STRUCT!=="undefined")
  STRUCT["yoga-vasishtha"]={t:{en:"6 prakaranas · 674 sargas · 28,222 verses · complete",hi:"6 प्रकरण · 674 सर्ग · 28,222 श्लोक · संपूर्ण"},
   items:["Vairagya Prakarana · Rama's dispassion & questions · 33 sargas · 1,145 verses","Mumukshu Vyavahara Prakarana · The seeker's conduct · 20 · 806","Utpatti Prakarana · The arising of the world · 122 · 5,401","Sthiti Prakarana · The world abiding in consciousness · 62 · 2,417","Upashama Prakarana · The subsiding of the mind · 93 · 4,275","Nirvana Prakarana, Purvardha · Bhushunda, Arjuna, Chudala · 128 · 5,333","Nirvana Prakarana, Uttarardha · Liberation & the liberated life · 216 · 8,845"]};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["yoga-vasishtha"]=["ramayana","Ramayana palm-leaf manuscript — the Yoga Vasishtha is Rama's own dialogue with his guru Vasishtha","रामायण ताड़पत्र पाण्डुलिपि — योगवासिष्ठ राम का अपने गुरु वसिष्ठ से संवाद है"];
 if(typeof bookBadge==="function"){
  var _bookBadgeYv=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="yoga-vasishtha")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 28,222 श्लोक · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · 28,222 verses · sarga-summary meaning")+"</span>";
   return _bookBadgeYv(bk2);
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
})();
