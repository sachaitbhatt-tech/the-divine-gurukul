
/* Vamana Purana complete — fourteenth Mahapurana, added as a new complete
   grantha. Complete Sanskrit text in five lazy chunked JSON files,
   loaded only when the book opens. 96 adhyayas, 5,798 numbered verses
   and prose entries counted gapless. Primary text: the open-licence
   Sanskrit Wikisource transcription, cross-checked adhyaya by adhyaya
   against the GRETIL e-texts of the All-India Kashiraj Trust critical
   edition (69 adhyayas) and its Saromahatmya (27 adhyayas). The
   traditional reckoning of 10,000 verses, the 96-adhyaya printed
   structure against the 69-adhyaya critical edition, the Saromahatmya
   as adhyayas 23-49, prose name-stotras at adhyayas 26, 65 and 93,
   numbering slips, and the repeated Bali opening at adhyayas 84 and
   89 are disclosed in the book source note. Typographic cover only;
   inside, a verified photograph of the sixth-century Trivikrama
   relief in Badami Cave 3, Karnataka (Wikimedia Commons, CC BY-SA
   4.0) — Vamana grown to Trivikrama strides over Bali, whose binding
   is told at adhyaya 92. */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
 if(BOOKS.filter(function(x){return x.id==="vamana-purana"}).length)return;
 var b=bk("vamana-purana","Itihasa & Purana","वामन","#7a4a12","Vamana Purana","वामन पुराण","वामनपुराणम्",
  "Complete text — the Vamana Purana, fourteenth of the eighteen Mahapuranas, now complete in this Granthagar: Narada asks Pulastya why Vishnu became the dwarf Vamana, took the three worlds from Bali and gave them to Indra, and Pulastya answers through the whole sacred history. Shiva as Kapali and Kapalamocana, Daksha's sacrifice, the burning of Kama, Prahlada's battle with Nara-Narayana and Andhaka's wars open the book; Sukeshi learns the narakas, Jambudvipa and the tenfold dharma; Katyayani slays Mahisha and the Goddess is born again against Shumbha. Then the Saromahatmya carries the heart of the book — Bali's sovereignty, the defeated gods, Kashyapa's prose stotra, Aditi's boons and Vamana in the womb — into the great Kurukshetra tirtha-yatra: Sarasvati, Ramahrada, Sthanu-vata and Sannihita. Parvati's birth and marriage, Shumbha-Nishumbha, Kartikeya's anointing, Andhaka impaled and become Bhringi, the Maruts, Bali anointed and ruling the three worlds in dharma, and Prahlada's own tirtha-yatra with its stotras prepare the close: Vamana at Bali's sacrifice, the three steps of Trivikrama, Bali bound and enthroned in Rasatala, Prahlada's teaching on worship and dana, and the phalashruti — 96 adhyayas, 5,798 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each adhyaya, not as verse-by-verse translation. The traditional reckoning of 10,000 verses is not the stored count; the source note inside the book explains the counted 5,798, the 96-adhyaya printed text against the 69-adhyaya critical edition with its Saromahatmya, and the textual matters kept honestly.",
  "संपूर्ण पाठ — वामन पुराण, अठारह महापुराणों में चौदहवाँ, अब इस ग्रन्थागार में संपूर्ण: नारद पुलस्त्य से पूछते हैं कि विष्णु वामन क्यों हुए, बलि से त्रैलोक्य लेकर इन्द्र को क्यों दिया, और पुलस्त्य सम्पूर्ण पवित्र इतिहास से उत्तर देते हैं। कापाली शिव व कपालमोचन, दक्ष-यज्ञ, काम-दहन, प्रह्लाद का नर-नारायण से युद्ध और अन्धक के युद्ध ग्रन्थ खोलते हैं; सुकेशी नरक, जम्बूद्वीप व दशाङ्ग धर्म सीखता है; कात्यायनी महिष का वध करती हैं और देवी शुम्भ के विरुद्ध पुनः जन्मती हैं। फिर सरोमाहात्म्य ग्रन्थ का हृदय ले चलता है — बलि का ऐश्वर्य, पराजित देव, कश्यप का गद्य-स्तोत्र, अदिति के वर व गर्भ में वामन — कुरुक्षेत्र की महान तीर्थ-यात्रा में: सरस्वती, रामह्रद, स्थाणु-वट व संनिहित। पार्वती का जन्म व विवाह, शुम्भ-निशुम्भ, कार्तिकेय का अभिषेक, शूल-विद्ध अन्धक का भृङ्गी बनना, मरुत्, बलि का अभिषेक व धर्म से त्रैलोक्य-शासन, और स्तोत्रों सहित प्रह्लाद की अपनी तीर्थ-यात्रा समापन की तैयारी करते हैं: बलि के यज्ञ में वामन, त्रिविक्रम के त्रिपद, बलि का बन्धन व रसातल में प्रतिष्ठा, पूजा व दान पर प्रह्लाद का उपदेश, और फलश्रुति — 96 अध्याय, 5,798 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अङ्ग्रेज़ी अर्थ प्रत्येक अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। पारम्परिक 10,000 श्लोकों का कथन संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 5,798 संख्या, सरोमाहात्म्य सहित 69-अध्याय समीक्षात्मक संस्करण के सामने 96-अध्याय मुद्रित पाठ, और ईमानदारी से रखी पाठ-बातें समझाती है।",
  [],1);
 /* fourteenth Mahapurana: sit after the Varaha Purana, the latest
    Mahapurana here (Skanda, Bhavishya, Brahmavaivarta not yet added) */
 var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="varaha-purana"){mi=i;break}
 if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["vamana-purana"]=96;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["vamana-purana"]={en:"96 adhyayas · 5,798 verses · complete",hi:"96 अध्याय · 5,798 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["vamana-purana"]=["/assets/books/eab8cc98877d4e68d4de.json","/assets/books/b783b4c024264110174a.json","/assets/books/abc2a3beca2950f31855.json","/assets/books/700ed443626269808a90.json","/assets/books/73ca4f8343a123a3cdf6.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["vamana-purana"]="vamana purana vamanapuranam dwarf avatar trivikrama bali vairocana indra pulastya narada kapali kapalamocana daksha sati kama dahana prahlada nara narayana urvashi andhaka sukeshi naraka jambudvipa bharatavarsha katyayani mahisha shumbha nishumbha saromahatmya kurukshetra sarasvati ramahrada sthanu vata sannihita kashyapa aditi parvati kartikeya skanda bhringi maruts tirthayatra shalagrama gajendra mokshana stotra rasatala phalashruti वामन पुराण वामनपुराणम् वामन अवतार त्रिविक्रम बलि वैरोचन इन्द्र पुलस्त्य नारद कापाली कपालमोचन दक्ष सती काम दहन प्रह्लाद नर नारायण उर्वशी अन्धक सुकेशी नरक जम्बूद्वीप भारतवर्ष कात्यायनी महिष शुम्भ निशुम्भ सरोमाहात्म्य कुरुक्षेत्र सरस्वती रामह्रद स्थाणु वट संनिहित कश्यप अदिति पार्वती कार्तिकेय स्कन्द भृङ्गी मरुत् तीर्थयात्रा शालग्राम गजेन्द्र मोक्षण स्तोत्र रसातल फलश्रुति";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["vamana-purana"]={en:"Attributed to Vyasa · Pulastya to Narada · Lomaharshana to the rishis in the Saromahatmya",hi:"व्यास को आरोपित · पुलस्त्य से नारद को · सरोमाहात्म्य में लोमहर्षण से ऋषियों को"};
 if(typeof STRUCT!=="undefined")
  STRUCT["vamana-purana"]={t:{en:"96 adhyayas · 5,798 verses · complete",hi:"96 अध्याय · 5,798 श्लोक · संपूर्ण"},
   items:["Adhyayas 1-10 · Narada's question, Kapali Shiva, Daksha's yajna, Kama burnt, Prahlada and Andhaka · 606 verses","Adhyayas 11-22 · Sukeshi, narakas, Jambudvipa, tenfold dharma, Katyayani and Mahisha, Kurukshetra · 682 verses","Adhyayas 23-31 · Saromahatmya: Bali's sovereignty, Kashyapa's stotra, Aditi's boons, Vamana in the womb · 324 verses","Adhyayas 32-49 · Saromahatmya: Sarasvati and the Kurukshetra tirtha-yatra, Sthanu-vata, Sannihita · 893 verses","Adhyayas 50-58 · Mena and Parvati, Shiva's marriage, Shumbha-Nishumbha, Kartikeya anointed · 682 verses","Adhyayas 59-72 · Andhaka and Gauri, the ganas' battle, Bhringi, Indra and the Maruts · 1,166 verses","Adhyayas 73-83 · Bali anointed and ruling in dharma, Vamana conceived, Prahlada's tirtha-yatra · 624 verses","Adhyayas 84-92 · Bali's sacrifice, the stotras, Vamana comes, the three steps, Bali bound · 626 verses","Adhyayas 93-96 · Trivikrama honoured, Bali in Rasatala, worship and dana, phalashruti · 195 verses"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["vamana-purana"]={src:"/assets/img/2562a83ee4fe9decb85b.webp",lic:"CC BY-SA 4.0",page:"https://commons.wikimedia.org/wiki/File:6th_century_Trivikrama_with_defaced_Vamana_legend_below_in_Cave_3,_Badami_Hindu_cave_temple_Karnataka_2.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["vamana-purana"]=["vamana-purana","Trivikrama striding over Bali, sixth-century relief in Badami Cave 3, Karnataka — Vamana grown cosmic at Bali's sacrifice is told at adhyaya 92, and Bali, who gave the three steps, is enthroned in Rasatala at adhyaya 94","बलि के ऊपर पग बढ़ाते त्रिविक्रम, बादामी गुफा 3, कर्नाटक की छठी शताब्दी की मूर्ति — बलि के यज्ञ में विराट हुए वामन की कथा अध्याय 92 पर है, और त्रिपद देने वाले बलि अध्याय 94 पर रसातल में प्रतिष्ठित होते हैं"];
 /* verse-jump: "Vamana Purana 92.1", "Vamana 1.1",
    Devanagari digits accepted through latinDigits */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefVm=parseVerseRef;
  var VM_COUNTS=[30,54,51,57,61,107,65,72,52,57,58,56,58,56,63,64,72,37,44,52,62,60,21,38,23,6,36,16,49,44,91,23,21,50,56,78,40,23,40,43,34,30,86,36,31,56,163,35,48,11,76,71,62,77,88,73,104,120,47,79,77,59,87,79,173,64,59,66,162,96,42,76,51,50,52,49,57,90,83,39,33,46,74,50,84,121,51,29,61,47,115,68,32,76,71,16];
  parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(.+?)\s+(\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
    var adh=+m[2],ver=+m[3];
    if(/(^|\s)vamana(\s|$)|वामन/.test(name)&&adh>=1&&adh<=VM_COUNTS.length&&ver>=1&&ver<=VM_COUNTS[adh-1]){
     var vref=adh+"."+ver,sec=adh-1;
     return verseEntry("vamana-purana",T("Vamana Purana","वामन पुराण"),adh,ver,
      T("Adhyaya ","अध्याय ")+adh+" · "+T("Verse ","श्लोक ")+ver,
      function(){openBook("vamana-purana",sec);
       var tries=0,waitVm=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["vamana-purana"]){clearInterval(waitVm);upGoRef(vref)}
        else if(tries>80)clearInterval(waitVm)},150)});
    }
   }
   return _parseVerseRefVm(raw);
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
 /* Books introduction: live count + complete Mahapuranas incl. Vamana */
 try{
  var bd=document.querySelector('[data-i18n="booksDesc"]');
  if(bd){
   var t=bd.textContent;
   t=t.replace(/^\d+ granthas/,BOOKS.length+" granthas")
      .replace("Agni, Linga and Varaha Puranas complete","Agni, Linga, Varaha and Vamana Puranas complete")
      .replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ")
      .replace("अग्नि, लिङ्ग और वराह पुराण","अग्नि, लिङ्ग, वराह और वामन पुराण");
   bd.textContent=t;
  }
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeVm=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="vamana-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 5,798 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 5,798 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeVm(bk2);
  };
  try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
 }
})();
