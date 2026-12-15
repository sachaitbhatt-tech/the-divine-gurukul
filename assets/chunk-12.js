
/* Harivamsha complete — the Mahabharata's khila (supplement), Bombay
   vulgate (Kinjawadekar 1936) via the open sanskritdocuments itrans
   transcription, cross-checked against the GRETIL BORI critical edition
   (118 adhyayas, about 6,073 verses); the recension difference is stated
   honestly in the book's source note. Typographic cover only; inside, the
   verified Mahabharata manuscript photograph, captioned as such. */
(function(){
 if(typeof BOOKS==="undefined"||BOOKS.some(function(b){return b.id==="harivamsha"}))return;
 var b=bk("harivamsha","Itihasa & Purana","हरि","#5a3418","Harivamsha","हरिवंश","हरिवंशम्",
  "Complete text — the Harivamsha, the khila or supplement that completes the Mahabharata: Janamejaya, having heard the great epic, asks for Vishnu's own lineage, and Vaishampayana answers. The Harivamsha Parva tells creation, the manvantaras, Prithu, the shraddha teaching and the solar and lunar dynasties down to the Yadavas; the Vishnu Parva is the earliest full life of Krishna — his birth, the wonders of Gokul and Vrindavana, Govardhana, Kamsa's fall, Jarasandha, Dvaraka, Rukmini, the Parijata and the winning of Usha for Aniruddha; the Bhavishya Parva looks ahead — Janamejaya's line, the Kali age, the Varaha, Narasimha and Vamana avataras, and Krishna's later deeds, closing with the fruit of hearing the Harivamsha itself. 3 parvas, 318 adhyayas, 16,118 verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a summary (saar) of each parva and adhyaya.",
  "संपूर्ण पाठ — हरिवंश, महाभारत को पूर्ण करने वाला खिल (परिशिष्ट): महाकाव्य सुनकर जनमेजय विष्णु के अपने वंश को पूछते हैं, और वैशम्पायन उत्तर देते हैं। हरिवंश पर्व सृष्टि, मन्वन्तर, पृथु, श्राद्ध-उपदेश और सूर्य-चन्द्र वंशों को यादवों तक कहता है; विष्णु पर्व कृष्ण का प्राचीनतम संपूर्ण चरित है — जन्म, गोकुल-वृन्दावन की लीलाएँ, गोवर्धन, कंस-वध, जरासंध, द्वारका, रुक्मिणी, पारिजात और अनिरुद्ध के लिए उषा की प्राप्ति; भविष्य पर्व आगे देखता है — जनमेजय का वंश, कलियुग, वराह, नृसिंह व वामन अवतार और कृष्ण के परवर्ती कर्म, हरिवंश-श्रवण के फल पर समाप्त। 3 पर्व, 318 अध्याय, 16,118 श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक संपूर्ण है; हिन्दी-अंग्रेज़ी अर्थ प्रत्येक पर्व व अध्याय के सार के रूप में है।",
  [],1);
 /* sit beside the Mahabharata in the catalogue */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="mahabharata"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["harivamsha"]=318;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["harivamsha"]={en:"3 parvas · 318 adhyayas · 16,118 verses · complete",hi:"3 पर्व · 318 अध्याय · 16,118 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["harivamsha"]=["/assets/books/02e5686328673813b712.json","/assets/books/1ad722579f49955c7d57.json","/assets/books/c8faef1510d2a8f1de89.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["harivamsha"]="harivamsha harivaṃśa harivansh harivansha khila mahabharata supplement krishna kṛṣṇa vasudeva devaki kamsa kaṃsa gokul vrindavana vṛndāvana govardhana kaliya kāliya putana pūtanā akrura akrūra jarasandha jarāsaṃdha dvaraka dvārakā rukmini rukmiṇī parijata pārijāta satyabhama satyabhāmā pradyumna aniruddha usha uṣā bana bāṇa janamejaya vaishampayana vaiśaṃpāyana yadu yadava vṛṣṇi vrishni bhavishya kali yuga varaha narasimha vamana bali paundraka hamsa dimbhaka हरिवंश खिल महाभारत कृष्ण वासुदेव देवकी कंस गोकुल वृन्दावन गोवर्धन कालिय पूतना अक्रूर जरासंध द्वारका रुक्मिणी पारिजात सत्यभामा प्रद्युम्न अनिरुद्ध उषा बाण जनमेजय वैशम्पायन यदु यादव वृष्णि भविष्य कलियुग वराह नृसिंह वामन बलि पौण्ड्रक";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["harivamsha"]={en:"Vyasa (Mahabharata khila)",hi:"व्यास (महाभारत-खिल)"};
 if(typeof STRUCT!=="undefined")
  STRUCT["harivamsha"]={t:{en:"3 parvas · 318 adhyayas · 16,118 verses · complete",hi:"3 पर्व · 318 अध्याय · 16,118 श्लोक · संपूर्ण"},
   items:["Harivamsha Parva · Creation & the dynasties · 55 adhyayas · 3,123 verses","Vishnu Parva · The life of Krishna · 128 adhyayas · 7,796 verses","Bhavishya Parva · The age to come & the avataras · 135 adhyayas · 5,199 verses"]};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["harivamsha"]=["mahabharata","Mahabharata manuscript — the Harivamsha is the epic's own supplement (khila)","महाभारत पाण्डुलिपि — हरिवंश महाकाव्य का अपना खिल (परिशिष्ट) है"];
 if(typeof bookBadge==="function"){
  var _bookBadgeHv=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="harivamsha")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 16,118 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 16,118 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeHv(bk2);
  };
 }
})();
