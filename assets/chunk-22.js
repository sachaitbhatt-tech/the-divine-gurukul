
/* Linga Purana complete — eleventh Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in seven lazy chunked JSON files,
   loaded only when the book opens. 163 adhyayas (Purva Bhaga 108,
   Uttara Bhaga 55), 9,190 numbered verses counted gapless from the
   GRETIL e-text (Sansknet project input; Bombay Venkatesvara Steam
   Press edition, 1906; Purva Bhaga in Oliver Hellwig's pada-marker
   revision, because the plain file lacks Purva 24.38-57). The
   traditional reckoning of 11,000 verses and the printed Uttara's 55
   adhyayas against the text's own 46 are disclosed in the book source
   note, with the duplicate Uttara 25.91 kept and renumbered.
   Typographic cover only; inside, a verified photograph of the great
   black linga in the sanctum of the Puthia Shiva Temple, Rajshahi
   (Wikimedia Commons, CC BY-SA 4.0) — linga worship is taught at
   Purva adhyaya 27 and Uttara adhyaya 24, installation at Uttara
   adhyayas 46-47. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="linga-purana"}).length)return;
 var b=bk("linga-purana","Itihasa & Purana","लिङ्ग","#2e3a5c","Linga Purana","लिङ्ग पुराण","लिङ्गपुराणम्",
  "Complete text — the Linga Purana, eleventh of the eighteen Mahapuranas, now complete in this Granthagar: Suta tells the sages of Naimisha how Shiva, the markless alinga, is worshipped in the Linga, and Nandi-Shailadi teaches Sanatkumara within. The Purva Bhaga opens with what the Linga is — unmanifest Prakriti as Shiva's own — creation, kalpas and the five faces Sadyojata, Vamadeva, Tatpurusha, Aghora and Ishana; the Lingodbhava, when the fiery linga rose between disputing Brahma and Vishnu and neither found its end; Shiva's twenty-eight yogacharya incarnations down to Lakuli; bathing, the five great sacrifices, linga worship outer and inner; Daruvana and Shveta who conquered death, Dadhichi and Kshupa, Nandi's birth and coronation; bhuvanakosha, the dvipas, Bharatavarsha, Meru, the sun's chariot, grahas and Dhruva; lineages solar and lunar, the Rudra-sahasranama, Yayati, Yadu and Krishna; the primary creation in full, Tripura's burning, kinds of lingas and their materials, Shiva-advaita, temple building and bhakti; the Pashupata vrata, Vyapohana stava, Shiva vratas, the panchakshara mantra, meditation-yajna, the eight siddhis, sadachara, portents of death, Varanasi and Srishaila; Andhaka, Varaha, Narasimha and Sharabha, Jalandhara, Vishnu's Sudarshana chakra; and the Goddess — Sati, Daksha's sacrifice, Parvati's marriage, Ganesha's birth, Shiva's tandava, Upamanyu and Krishna. The Uttara Bhaga carries Kaushika and Ambarisha, the glory of Vishnu's name and mantras, Shiva-Shakti greatness, the eight forms and five Brahmas, diksha, tattva-purification, daily worship and fire rites, the royal abhisheka, the sixteen great gifts from tulapurusha to Vishnu-dana, jivacchraddha, linga installation, Aghora and Vajreshvari vidyas, mrityunjaya and Tryambaka worship — 163 adhyayas, 9,190 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 11,000 verses is not the stored count; the source note inside the book explains the counted 9,190, the 108+55 adhyayas against the text's own 46 for the Uttara Bhaga, and the edition matters kept honestly.",
  "संपूर्ण पाठ — लिङ्ग पुराण, अठारह महापुराणों में ग्यारहवाँ, अब इस ग्रन्थागार में संपूर्ण: सूत नैमिष के मुनियों को बताते हैं कि अलिङ्ग शिव लिङ्ग में कैसे पूज्य हैं, और भीतर नन्दी-शैलादि सनत्कुमार को उपदेश देते हैं। पूर्वभाग खुलता है कि लिङ्ग क्या है — अव्यक्त प्रकृति शिव की अपनी — सृष्टि, कल्प और पञ्चमुख सद्योजात, वामदेव, तत्पुरुष, अघोर व ईशान; लिङ्गोद्भव, जब विवाद करते ब्रह्मा-विष्णु के बीच अग्निमय लिङ्ग उठा और किसी को उसका अन्त न मिला; लकुली तक शिव के अट्ठाईस योगाचार्य अवतार; स्नान, पञ्चमहायज्ञ, बाह्य व आभ्यन्तर लिङ्ग-पूजा; दारुवन और मृत्यु-विजयी श्वेत, दधीचि व क्षुप, नन्दी का जन्म व अभिषेक; भुवनकोश, द्वीप, भारतवर्ष, मेरु, सूर्य-रथ, ग्रह व ध्रुव; सूर्य व चन्द्र वंश, रुद्र-सहस्रनाम, ययाति, यदु व कृष्ण; आदि-सर्ग विस्तार से, त्रिपुर-दाह, लिङ्ग-भेद व उनके द्रव्य, शिवाद्वैत, मन्दिर-निर्माण व भक्ति; पाशुपत व्रत, व्यपोहन-स्तव, शिव-व्रत, पञ्चाक्षर मन्त्र, ध्यान-यज्ञ, अष्टसिद्धि, सदाचार, अरिष्ट, वाराणसी व श्रीशैल; अन्धक, वराह, नृसिंह व शरभ, जालन्धर, विष्णु का सुदर्शन चक्र; और देवी — सती, दक्षयज्ञ, पार्वती-विवाह, गणेश-जन्म, शिव-ताण्डव, उपमन्यु व कृष्ण। उत्तरभाग में कौशिक व अम्बरीष, विष्णु-नाम व मन्त्रों का माहात्म्य, शिव-शक्ति माहात्म्य, अष्टमूर्ति व पञ्चब्रह्म, दीक्षा, तत्त्वशुद्धि, नित्य पूजा व अग्निकार्य, राज-अभिषेक, तुलापुरुष से विष्णु-दान तक षोडश महादान, जीवच्छ्राद्ध, लिङ्ग-स्थापना, अघोर व वज्रेश्वरी विद्याएँ, मृत्युञ्जय व त्र्यम्बक-पूजा — 163 अध्याय, 9,190 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 11,000 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 9,190 संख्या, उत्तरभाग के अपने 46 कथन के सामने 108+55 अध्याय, और ईमानदारी से रखी संस्करण-बातें समझाती है।",
  [],1);
 /* eleventh Mahapurana: Bhavishya and Brahmavaivarta are not yet in the
    Granthagar, so sit after the Agni Purana, the latest Mahapurana here */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="agni-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["linga-purana"]=163;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["linga-purana"]={en:"163 adhyayas · 9,190 verses · Purva Bhaga 108 + Uttara Bhaga 55 · complete",hi:"163 अध्याय · 9,190 श्लोक · पूर्वभाग 108 + उत्तरभाग 55 · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["linga-purana"]=["/assets/books/713aa616154773995fca.json","/assets/books/a43de86e4d4dda05b3e3.json","/assets/books/e4bd7d488c9e5f287f02.json","/assets/books/d652b56e56549dd7ae61.json","/assets/books/43a9b60a93728fa37339.json","/assets/books/c97fe1cc5303acb40666.json","/assets/books/47ef5d62a90cde18df27.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["linga-purana"]="linga purana lainga purana shiva linga lingodbhava alinga prakriti pradhana sadyojata vamadeva tatpurusha aghora ishana panchabrahma ashtamurti shiva shakti uma parvati suta naimisha narada nandi shailadi sanatkumara shilada lakuli lakulisha yogacharya pashupata pashu pasha yoga siddhi anima dhyana yajna linga puja lingarchana snana panchayajna daruvana shveta dadhichi kshupa nandikeshvara bhuvanakosha dvipa bharatavarsha meru ilavrita surya ratha graha dhruva jyotisha rudra sahasranama yayati yadu krishna adisarga tripura tripuradaha linga bheda pratishtha shivalaya temple bhakti vyapohana stava vrata umamaheshvara panchakshara om namah shivaya sadachara arishta varanasi kashi avimukta srishaila andhaka varaha narasimha sharabha jalandhara sudarshana chakra sati daksha yajna madana dahana ganesha vinayaka tandava upamanyu kaushika ambarisha markandeya vishnu nama dvadashakshara ashtakshara alakshmi diksha tattva shuddhi agnikarya abhisheka jayabhisheka dana mahadana tulapurusha hiranyagarbha tilaparvata hemadhenu lakshmi dana tiladhenu gosahasra hiranyashva kanyadana gajadana lokapala jivacchraddha linga sthapana aghora mantra vajreshvari vidya mrityunjaya tryambaka mahamrityunjaya लिङ्ग पुराण लैङ्ग पुराण शिव लिङ्ग लिङ्गोद्भव अलिङ्ग प्रकृति प्रधान सद्योजात वामदेव तत्पुरुष अघोर ईशान पञ्चब्रह्म अष्टमूर्ति शिव शक्ति उमा पार्वती सूत नैमिष नारद नन्दी शैलादि सनत्कुमार शिलाद लकुली लकुलीश योगाचार्य पाशुपत पशु पाश योग सिद्धि अणिमा ध्यान यज्ञ लिङ्ग पूजा लिङ्गार्चन स्नान पञ्चयज्ञ दारुवन श्वेत दधीचि क्षुप नन्दिकेश्वर भुवनकोश द्वीप भारतवर्ष मेरु इलावृत सूर्य रथ ग्रह ध्रुव ज्योतिष रुद्र सहस्रनाम ययाति यदु कृष्ण आदिसर्ग त्रिपुर त्रिपुरदाह लिङ्ग भेद प्रतिष्ठा शिवालय मन्दिर भक्ति व्यपोहन स्तव व्रत उमा महेश्वर पञ्चाक्षर ॐ नमः शिवाय सदाचार अरिष्ट वाराणसी काशी अविमुक्त श्रीशैल अन्धक वराह नृसिंह शरभ जालन्धर सुदर्शन चक्र सती दक्ष यज्ञ मदन दहन गणेश विनायक ताण्डव उपमन्यु कौशिक अम्बरीष मार्कण्डेय विष्णु नाम द्वादशाक्षर अष्टाक्षर अलक्ष्मी दीक्षा तत्त्वशुद्धि अग्निकार्य अभिषेक जयाभिषेक दान महादान तुलापुरुष हिरण्यगर्भ तिलपर्वत हेमधेनु लक्ष्मी दान तिलधेनु गोसहस्र हिरण्याश्व कन्यादान गजदान लोकपाल जीवच्छ्राद्ध लिङ्ग स्थापना अघोर मन्त्र वज्रेश्वरी विद्या मृत्युञ्जय त्र्यम्बक महामृत्युञ्जय";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["linga-purana"]={en:"Attributed to Vyasa · Suta to the Naimisha sages · Nandi-Shailadi to Sanatkumara",hi:"व्यास को आरोपित · सूत से नैमिष मुनियों को · नन्दी-शैलादि से सनत्कुमार को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["linga-purana"]={t:{en:"163 adhyayas · 9,190 verses · Purva Bhaga 108 + Uttara Bhaga 55 · complete",hi:"163 अध्याय · 9,190 श्लोक · पूर्वभाग 108 + उत्तरभाग 55 · संपूर्ण"},
   items:["Purva Bhaga 1-10 · The Linga, creation, kalpas, Pashupata yoga · 555 verses","Purva Bhaga 11-24 · Five faces, Lingodbhava, twenty-eight yogacharyas · 700 verses","Purva Bhaga 25-36 · Bathing, linga worship, Daruvana, Dadhichi and Kshupa · 505 verses","Purva Bhaga 37-44 · Nandi's birth, yuga dharmas, coronation · 430 verses","Purva Bhaga 45-62 · Bhuvanakosha, dvipas, Meru, luminaries, Dhruva · 766 verses","Purva Bhaga 63-72 · Lineages, Rudra-sahasranama, Krishna, Tripura · 1,344 verses","Purva Bhaga 73-92 · Linga kinds, temple, bhakti, vratas, panchakshara, Varanasi · 1,614 verses","Purva Bhaga 93-108 · Andhaka to Upamanyu: Goddess, Ganesha, tandava · 917 verses","Uttara Bhaga 1-9 · Kaushika, Ambarisha, Vishnu's name and mantras · 600 verses","Uttara Bhaga 10-20 · Shiva-Shakti greatness, eight forms, five Brahmas · 447 verses","Uttara Bhaga 21-27 · Diksha, daily worship, fire rites, royal abhisheka · 663 verses","Uttara Bhaga 28-45 · Sixteen great gifts and jivacchraddha · 340 verses","Uttara Bhaga 46-55 · Linga installation, Aghora, mrityunjaya, conclusion · 309 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["linga-purana"]={src:"/assets/img/2d30cef78a258a96c326.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:The_Shiva_Lingam.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["linga-purana"]=["linga-purana","The great black linga in the sanctum of the Puthia Shiva Temple, Rajshahi — linga worship is taught at Purva adhyaya 27 and Uttara adhyaya 24, installation at Uttara adhyayas 46-47","राजशाही के पुठिया शिव मन्दिर के गर्भगृह में विशाल कृष्ण लिङ्ग — लिङ्ग-पूजा पूर्वभाग अध्याय 27 व उत्तरभाग अध्याय 24 पर, स्थापना उत्तरभाग अध्याय 46-47 पर उपदिष्ट है"];
 /* verse-jump: "Linga Purana 1.17.33" (Purva), "Linga Purana 2.13.35"
    (Uttara), "Linga Purana 17.33" (Purva), "Linga Purana Uttara 13.35",
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefLp=parseVerseRef;
  var LP_PURVA=[24,56,39,63,50,31,56,116,67,53,11,15,21,13,32,39,92,42,17,97,92,28,51,150,29,41,54,33,83,37,46,16,24,31,31,80,40,16,70,100,64,38,53,49,23,49,25,35,69,21,31,51,62,68,82,18,39,17,45,26,63,42,95,123,175,83,28,51,94,348,163,184,29,30,39,64,106,26,37,60,58,120,55,72,231,157,25,93,122,24,76,190,26,32,63,128,43,195,20,51,46,62,81,29,30,28,64,19];
  var LP_UTTARA=[82,9,112,21,159,92,33,36,56,47,41,46,37,33,26,31,24,67,43,52,83,85,31,41,109,30,284,96,13,13,6,7,9,5,11,9,16,9,9,7,10,6,11,9,94,21,50,50,17,50,18,16,4,35,48];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m3=/^(?:(.+?)\s+)?(\d)[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   var m2=/^(?:(.+?)\s+)?(\d{1,3})[.:](\d{1,4})$/.exec(q);
   var bh=0,adh=0,ver=0,name="";
   if(m3){name=(typeof fold==="function")?fold((m3[1]||"").trim()):(m3[1]||"").toLowerCase();bh=+m3[2];adh=+m3[3];ver=+m3[4];}
   else if(m2){name=(typeof fold==="function")?fold((m2[1]||"").trim()):(m2[1]||"").toLowerCase();adh=+m2[2];ver=+m2[3];bh=/uttara|उत्तर/.test(name)?2:1;}
   if(bh&&/linga|lainga|लिङ्ग|लैङ्ग/.test(name)){
    var counts=(bh===1)?LP_PURVA:LP_UTTARA;
    if(adh>=1&&adh<=counts.length&&ver>=1&&ver<=counts[adh-1]){
     var vref=bh+"."+adh+"."+ver;
     var sec=(bh===1)?(adh-1):(108+adh-1);
     return verseEntry("linga-purana",T("Linga Purana","लिङ्ग पुराण"),bh,adh+"."+ver,
      T(bh===1?"Purva Bhaga":"Uttara Bhaga",bh===1?"पूर्वभाग":"उत्तरभाग")+" · "+T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
      function(){openBook("linga-purana",sec);
       var tries=0,waitLp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["linga-purana"]){clearInterval(waitLp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitLp)},150)});
    }
   }
   return _parseVerseRefLp(raw);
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
  var trustStats=document.querySelectorAll(".dg9TrustGrid .dg9Stat b");
  if(trustStats.length>=2){trustStats[0].textContent=String(nb);trustStats[1].textContent=String(nc);}
  var unlockItems=document.querySelectorAll("li");
  for(var ui2=0;ui2<unlockItems.length;ui2++){
   if(/^\d+\s*·/.test(unlockItems[ui2].textContent)&&unlockItems[ui2].textContent.length<140)
    unlockItems[ui2].textContent=unlockItems[ui2].textContent.replace(/^\d+/,String(nb));
  }
  var aboutStats=document.querySelectorAll(".dg911Stat b");
  
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeLp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="linga-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 9,190 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 9,190 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeLp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();

/* Varaha Purana complete — twelfth Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in eight lazy chunked JSON files,
   loaded only when the book opens. 218 adhyayas, 10,314 numbered
   verses counted gapless. Primary text: the open-licence Sanskrit
   Wikisource transcription of the Venkatesvara Press text,
   cross-checked adhyaya by adhyaya against the Pramana/indike
   Varahapurana e-text. The traditional reckoning of 24,000 verses,
   217/218-adhyaya printed editions against the 215-chapter critical
   edition, the shifted dvipa chapter names at adhyayas 86-89, the
   near-duplicate Raudri-vrata account at 95-96, prose bhuvanakosha
   passages, and the transcription link-line at 216.26 (not counted
   as a verse) are disclosed in the book source note. Typographic
   cover only; inside, a verified photograph of the Udayagiri Cave 5
   Varaha relief with Bhudevi on his tusk (Wikimedia Commons,
   CC BY 2.0) — Earth lifted and questioning Varaha opens adhyaya 1,
   the Varaha avatara is told at adhyaya 114. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="varaha-purana"}).length)return;
 var b=bk("varaha-purana","Itihasa & Purana","वराह","#5b3a1e","Varaha Purana","वराह पुराण","वराहपुराणम्",
  "Complete text — the Varaha Purana, twelfth of the eighteen Mahapuranas, now complete in this Granthagar: Vishnu as the boar Varaha, having lifted Earth from the waters, answers Bhudevi's questions, and Suta tells the dialogue to the sages of Naimisha. Earth asks after creation, the kalpas, Durjaya and Gauramukha; shraddha and the births of the gods follow, then bhava worship, dvadashi and monthly vratas, and the Agastya-gita. Kali, prakriti-purusha and the bhuvanakosha map the dvipas and Bharatavarsha; Sarasvati, Vaishnavi against Mahisha, Trishakti and the Raudri vrata lead into the dhenu-dana gifts, dharma, the aparadhas against Vishnu, and Kokamukha. Flowers and seasons, Maya's chakra, Kubjamraka, diksha, prayashchitta and the great tales open the tirtha heart of the book — Saukara, Kokamukha, Badarikashrama, Mandara, Someshvara, Shalagrama and Ruru — before the long Mathura and Braj cycle: the twelve forests, Gokarna and Chandrasena. Pratishtha, shraddha and pinda, madhuparka and shanti prepare the close: Naciketa before Yama, naraka and karma, the pativrata, papa-nasha, Gokarna-kshetra, and the phalashruti with the Purana's own anukramanika — 218 adhyayas, 10,314 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 24,000 verses is not the stored count; the source note inside the book explains the counted 10,314, the edition differences, and the textual matters kept honestly.",
  "संपूर्ण पाठ — वराह पुराण, अठारह महापुराणों में बारहवाँ, अब इस ग्रन्थागार में संपूर्ण: जल से पृथ्वी को उठाकर विष्णु वराह-रूप में भूदेवी के प्रश्नों का उत्तर देते हैं, और सूत यह संवाद नैमिष के मुनियों को सुनाते हैं। धरणी सृष्टि, कल्प, दुर्जय और गौरमुख के विषय में पूछती हैं; फिर श्राद्ध और देवताओं के जन्म, भाव-पूजा, द्वादशी व मासिक व्रत, और अगस्त्य-गीता आती है। कलि, प्रकृति-पुरुष और भुवनकोश द्वीपों व भारतवर्ष का मानचित्र देते हैं; सरस्वती, महिष के विरुद्ध वैष्णवी, त्रिशक्ति और रौद्री व्रत धेनु-दान, धर्म, विष्णु के प्रति अपराधों और कोकमुख की ओर ले जाते हैं। पुष्प व ऋतु, माया-चक्र, कुब्जाम्रक, दीक्षा, प्रायश्चित्त और महान कथाएँ ग्रन्थ का तीर्थ-हृदय खोलती हैं — सौकर, कोकमुख, बदरिकाश्रम, मन्दर, सोमेश्वर, शालग्राम और रुरु — फिर मथुरा व ब्रज का दीर्घ चक्र: द्वादशवन, गोकर्ण और चन्द्रसेन। प्रतिष्ठा, श्राद्ध व पिण्ड, मधुपर्क और शान्ति समापन की तैयारी करते हैं: यम के सम्मुख नचिकेता, नरक व कर्म, पतिव्रता, पाप-नाश, गोकर्ण-क्षेत्र, और फलश्रुति सहित पुराण की अपनी अनुक्रमणिका — 218 अध्याय, 10,314 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 24,000 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 10,314 संख्या, संस्करण-भेद, और ईमानदारी से रखी पाठ-बातें समझाती है।",
  [],1);
 /* twelfth Mahapurana: Bhavishya and Brahmavaivarta are not yet in the
    Granthagar, so sit after the Linga Purana, the latest Mahapurana here */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="linga-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["varaha-purana"]=218;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["varaha-purana"]={en:"218 adhyayas · 10,314 verses · complete",hi:"218 अध्याय · 10,314 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["varaha-purana"]=["/assets/books/c1fc13dfcb21ca3b7787.json","/assets/books/edd5de7168da9e1ad3ea.json","/assets/books/783b3aedb3548250e31f.json","/assets/books/3ca236d1f0b63efff1ec.json","/assets/books/7c0c32001b63a174aaa6.json","/assets/books/855f1b8490962ba4d7d8.json","/assets/books/3ecb8dac5ab807f0e05c.json","/assets/books/435af4f772f14baf0313.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["varaha-purana"]="varaha purana varahapuranam boar avatar vishnu bhudevi dharani earth suta naimisha durjaya gauramukha shraddha bhava dvadashi vrata agastya gita kali prakriti purusha bhuvanakosha dvipa bharatavarsha sarasvati vaishnavi mahisha trishakti raudri dhenu dana dharma aparadha kokamukha kubjamraka diksha prayashchitta saukara badarikashrama mandara someshvara shalagrama ruru mathura braj dvadashavana gokarna chandrasena pratishtha pinda madhuparka shanti naciketa yama naraka karma pativrata papa nasha phalashruti anukramanika lohargala वराह पुराण वराहपुराणम् वराह अवतार विष्णु भूदेवी धरणी पृथ्वी सूत नैमिष दुर्जय गौरमुख श्राद्ध भाव द्वादशी व्रत अगस्त्य गीता कलि प्रकृति पुरुष भुवनकोश द्वीप भारतवर्ष सरस्वती वैष्णवी महिष त्रिशक्ति रौद्री धेनु दान धर्म अपराध कोकमुख कुब्जाम्रक दीक्षा प्रायश्चित्त सौकर बदरिकाश्रम मन्दर सोमेश्वर शालग्राम रुरु मथुरा ब्रज द्वादशवन गोकर्ण चन्द्रसेन प्रतिष्ठा पिण्ड मधुपर्क शान्ति नचिकेता यम नरक कर्म पतिव्रता पाप नाश फलश्रुति अनुक्रमणिका लोहर्गल";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["varaha-purana"]={en:"Attributed to Vyasa · Varaha to Bhudevi (Dharani) · Suta to the Naimisha sages",hi:"व्यास को आरोपित · वराह से भूदेवी (धरणी) को · सूत से नैमिष मुनियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["varaha-purana"]={t:{en:"218 adhyayas · 10,314 verses · complete",hi:"218 अध्याय · 10,314 श्लोक · संपूर्ण"},
   items:["Adhyayas 1-12 · Earth questions Varaha, creation, Durjaya and Gauramukha · 607 verses","Adhyayas 13-36 · Shraddha and the births of the gods · 839 verses","Adhyayas 37-70 · Bhava worship, dvadashi and monthly vratas, Agastya-gita · 818 verses","Adhyayas 71-90 · Kali, prakriti-purusha, bhuvanakosha, dvipas and Bharata · 411 verses","Adhyayas 91-98 · Sarasvati, Vaishnavi and Mahisha, Trishakti and Raudri · 385 verses","Adhyayas 99-122 · Dhenu-dana gifts, dharma, aparadhas, Kokamukha · 917 verses","Adhyayas 123-146 · Flowers and seasons, Maya-chakra, Kubjamraka, diksha, prayashchitta, tales and tirthas · 2,258 verses","Adhyayas 147-180 · Go-nishkramana to Mathura, Braj, Gokarna and Chandrasena · 1,906 verses","Adhyayas 181-192 · Pratishtha, shraddha and pinda, madhuparka, shanti · 703 verses","Adhyayas 193-218 · Naciketa, Yama, naraka and karma, pativrata, Gokarna-kshetra, phalashruti · 1,470 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["varaha-purana"]={src:"/assets/img/a33964d96cb20fdb6867.webp",lic:"CC BY 2.0",page:"https://commons.wikimedia.org/wiki/File:006_Varaha_rescues_Bhudevi_(33565393271).jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["varaha-purana"]=["varaha-purana","Varaha with Bhudevi clinging to his tusk, Udayagiri Cave 5, Madhya Pradesh — Earth lifted and questioning Varaha opens adhyaya 1, and the Varaha avatara is told at adhyaya 114","अपने दाँत से लिपटी भूदेवी सहित वराह, उदयगिरि गुफा 5, मध्य प्रदेश — उठाई गई पृथ्वी का वराह से प्रश्न अध्याय 1 का आरंभ है, और वराह अवतार अध्याय 114 पर वर्णित है"];
 /* verse-jump: "Varaha Purana 114.1", "Varaha 1.1",
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefVp=parseVerseRef;
  var VP_COUNTS=[28,77,29,41,55,41,45,49,36,77,110,19,61,53,20,38,74,27,10,34,84,55,36,33,50,17,39,43,17,8,21,32,32,15,17,23,44,33,76,9,43,14,17,19,9,16,21,25,40,28,29,11,26,23,56,16,16,17,9,8,12,32,12,6,13,19,8,21,43,47,63,17,51,8,82,16,32,23,26,10,8,1,1,7,2,1,2,3,43,15,36,32,16,67,72,76,48,38,100,21,15,20,17,21,19,9,15,17,10,22,19,82,68,65,53,46,51,57,20,22,29,119,42,55,186,233,75,92,60,24,11,39,13,72,59,127,270,104,121,97,69,64,52,184,122,87,67,82,98,60,84,70,49,35,74,19,50,43,23,85,11,68,69,45,68,30,30,21,42,96,62,61,14,98,28,93,60,8,35,128,25,39,36,23,35,57,123,105,60,138,22,40,51,36,30,36,54,83,42,76,59,81,70,25,31,43,56,92,21,65,99,21,90,89,122,25,24,49];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/(^|\s)varaha(\s|$)|वराह/.test(name)&&adh>=1&&adh<=VP_COUNTS.length&&ver>=1&&ver<=VP_COUNTS[adh-1]){
     var vref=adh+"."+ver,sec=adh-1;
     return verseEntry("varaha-purana",T("Varaha Purana","वराह पुराण"),adh,ver,
      T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
      function(){openBook("varaha-purana",sec);
       var tries=0,waitVp=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["varaha-purana"]){clearInterval(waitVp);upGoRef(vref)}
        else if(tries>80)clearInterval(waitVp)},150)});
    }
   }
   return _parseVerseRefVp(raw);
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
  var trustStats=document.querySelectorAll(".dg9TrustGrid .dg9Stat b");
  if(trustStats.length>=2){trustStats[0].textContent=String(nb);trustStats[1].textContent=String(nc);}
  var unlockItems=document.querySelectorAll("li");
  for(var ui2=0;ui2<unlockItems.length;ui2++){
   if(/^\d+\s*·/.test(unlockItems[ui2].textContent)&&unlockItems[ui2].textContent.length<140)
    unlockItems[ui2].textContent=unlockItems[ui2].textContent.replace(/^\d+/,String(nb));
  }
  var aboutStats=document.querySelectorAll(".dg911Stat b");
  
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeVp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="varaha-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 10,314 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 10,314 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeVp(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
