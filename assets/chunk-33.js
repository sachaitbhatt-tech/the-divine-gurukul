
/* Dutavakya complete — Bhasa's one-act vyayoga of Krishna's
   peace mission, added as a new complete grantha (108
   granthas, 103 complete). Complete text: the single act,
   198 reader entries (56 numbered verses 1.1-1.56 gapless +
   142 prose, dialogue and stage-direction segments 1.P1...),
   lazy-loaded from assets/books/dutavakya.json. The play has
   no Prakrit at all — Ganapati Sastri's introduction says so
   plainly (dutavakye prakrtavyavaharo na vidyate) — so there
   is no Prakrit dialogue and no Sanskrit chaya to label;
   every speech is Sanskrit. Base readings follow Matthias
   Ahlborn's Bhasa Index e-text (Bhasa Projekt, Universitat
   Wurzburg, 2004-07), the ancient Sanskrit text only, none
   of his translation or annotation — cross-checked against
   Ganapati Sastri's public-domain editio princeps
   (Trivandrum Sanskrit Series XXII, 1912; verse numbers 1-56
   agreeing, 27 of 56 verse incipits matching its digitised
   OCR exactly) and the GRETIL e-text (Codet input, 2001;
   Devadhar/Iyer editions; verses likewise 1-56 gapless), so
   the 56-verse count stands in all three witnesses. The
   fuller Devadhar prose after verse 36, the lacuna in verse
   54, smaller variant readings and corrected e-text slips
   are stated in the book source note. Typographic cover
   only; inside, an honest awaited plate rather than a
   lookalike photograph of Duryodhana's council hall.
   Improvements alongside, section by section: Granthagar —
   the play joins the Bhasa cluster after Madhyamavyayoga,
   and the books introduction names it while keeping its
   live count correct after a language switch; Reader — the
   Mahabharata card now points to this play as Bhasa's
   telling of Krishna's embassy; Search — "Dutavakya 1.34"
   (half the kingdom), "1.35" (not a blade of grass), "1.56"
   (the bharatavakya) and prose references such as "1.P74"
   jump straight to the entry, and two verses join Popular
   searches; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (108
   granthas, 103 complete) and the play named in the
   description. Downloads and pricing need no change: the
   generic book-style PDF + Text download (no HTML) in every
   site language, with auto-detected rupee/dollar pricing
   and no toggle, covers this book and was verified for it
   in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="dutavakya"}).length)return;
  var b=bk("dutavakya","Kavya","दूत","#6b2237","Dutavakya","दूतवाक्यम्","दूतवाक्यम्",
   "Complete text — Bhasa's Dutavakya, 'The Envoy's Words', the one-act Mahabharata play of Krishna's peace mission: in Duryodhana's council hall, before Drona, Bhishma, Shakuni and Karna, the envoy asks for the Pandavas' lawful share and is answered with taunts — not a blade of grass — until the order to bind him summons the vishvarupa and the Sudarshana chakra itself. All 56 verses with the full prose dialogue — the painting of Draupadi's humiliation, the fall from the throne, the divine weapons turned back one by one, and blind Dhritarashtra at Krishna's feet. The play is wholly Sanskrit, without Prakrit.",
   "संपूर्ण पाठ — भास का दूतवाक्यम्, 'दूत के वचन', कृष्ण के शान्ति-दौत्य का एकाङ्क महाभारत-नाटक: दुर्योधन की मन्त्रशाला में, द्रोण, भीष्म, शकुनि और कर्ण के सामने, दूत पाण्डवों का न्यायोचित भाग माँगता है और उपहास पाता है — तृण भर भी नहीं — जब तक उसे बाँधने का आदेश विश्वरूप और स्वयं सुदर्शन चक्र को नहीं बुला लेता। सब 56 श्लोक, सम्पूर्ण गद्य-संवाद सहित — द्रौपदी के अपमान का चित्र, सिंहासन से पतन, एक-एक करके लौटाए गए दिव्य अस्त्र, और कृष्ण के चरणों में अन्धे धृतराष्ट्र। नाटक पूर्णतः संस्कृत है, प्राकृत रहित।",
   [],1);
  /* Bhasa cluster: sit after the Madhyamavyayoga */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="madhyamavyayoga"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="pancharatra"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["dutavakya"]=1;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["dutavakya"]={en:"1 anka (ekanka) · 56 verses · 198 entries · complete",hi:"1 अंक (एकाङ्क) · 56 श्लोक · 198 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["dutavakya"]="/assets/books/c2a97c9477b4bc59318b.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["dutavakya"]="dutavakya dutavakyam duta vakya dūtavākya dūtavākyam envoy's words the envoy bhasa bhāsa krishna kṛṣṇa vasudeva vāsudeva narayana nārāyaṇa keshava keśava duryodhana suyodhana dhritarashtra dhṛtarāṣṭra drona droṇa bhishma bhīṣma shakuni śakuni karna karṇa draupadi draupadī painting vishvarupa viśvarūpa sudarshana sudarśana chakra sharnga śārṅga kaumodaki panchajanya pāñcajanya nandaka garuda garuḍa hastinapura council hall peace mission embassy vyayoga ekanka one act nataka drama play दूतवाक्य दूतवाक्यम् भास कृष्ण वासुदेव नारायण केशव दुर्योधन सुयोधन धृतराष्ट्र द्रोण भीष्म शकुनि कर्ण द्रौपदी चित्र विश्वरूप सुदर्शन चक्र शार्ङ्ग कौमोदकी पाञ्चजन्य नन्दक गरुड़ हस्तिनापुर मन्त्रशाला शान्ति दौत्य व्यायोग एकाङ्क नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["dutavakya"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["dutavakya"]={t:{en:"1 anka (ekanka) · 56 verses · 198 entries · complete",hi:"1 अंक (एकाङ्क) · 56 श्लोक · 198 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Envoy's Words"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateDv=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="dutavakya")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Dutavakya — original photograph awaited","दूतवाक्यम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>दूतवाक्यम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Duryodhana's council hall is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर दुर्योधन की मन्त्रशाला की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateDv(bk2);
   };
  }
  /* Reader: the Mahabharata card points to Bhasa's telling */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Dutavakya")<0)
     mb.about.en+=" Bhasa's Dutavakya, complete in this Granthagar, stages Krishna's peace embassy to Duryodhana's council — the painting of Draupadi's humiliation, the demand for half the kingdom, and the vishvarupa that answers the order to bind the envoy.";
    if(mb.about.hi&&mb.about.hi.indexOf("दूतवाक्य")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का दूतवाक्यम् दुर्योधन की सभा में कृष्ण के शान्ति-दौत्य को मञ्च पर लाता है — द्रौपदी के अपमान का चित्र, आधे राज्य की माँग, और दूत को बाँधने के आदेश का उत्तर देता विश्वरूप।";
   }
  }catch(e){}
  /* Search reference-jump: "Dutavakya 1.34" (half the
     kingdom), "1.35" (not a blade of grass), "1.56"
     (bharatavakya), prose "1.P74". Devanagari digits
     accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefDv=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/dutavakya|duta[-\s]?vakya|दूतवाक्य/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch===1&&v>=1&&v<=(isP?142:56)){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("dutavakya",T("Dutavakya","दूतवाक्यम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("dutavakya",ch-1);
         var tries=0,waitDv=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["dutavakya"]){clearInterval(waitDv);upGoRef(ref)}
          else if(tries>60)clearInterval(waitDv)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefDv(raw);
   };
  }
  /* Search: the demand and the refusal join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Dutavakya 1.34")<0)
    POPULAR.splice(2,0,"Dutavakya 1.34","Dutavakya 1.35");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Madhyamavyayoga introduction updater */
  function dvBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Dutavakya")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Dutavakya — Krishna the envoy before Duryodhana's council, wholly in Sanskrit — is now complete with prose and verse.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("दूतवाक्य")<0)
      t=t.replace(/\s+$/,"")+" भास का दूतवाक्यम् — दुर्योधन की सभा में दूत कृष्ण, पूर्णतः संस्कृत में — अब गद्य व श्लोक सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  dvBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__dvLangWrap){
    window.__dvLangWrap=1;
    var _applyLangDv=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangDv.apply(this,arguments);
     setTimeout(dvBooksDesc,700);setTimeout(dvBooksDesc,1700);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeDv=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="dutavakya")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य व श्लोक · पूर्णतः संस्कृत · अंक-सार अर्थ":"✓ Complete text · prose & verse · wholly Sanskrit · anka-summary meaning")+"</span>";
    return _bookBadgeDv(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();

/* Urubhanga complete — Bhasa's one-act play of Duryodhana's
   fall, added as a new complete grantha (109 granthas, 104
   complete). Complete text: the single act, 232 reader
   entries (66 numbered verses 1.1-1.66 gapless + 166 prose,
   dialogue and stage-direction segments 1.P1...), lazy-loaded
   from /assets/books/c4cdc0be45a60a8280e3.json, with the labelled
   Sanskrit chaya after the Prakrit in 35 entries (Gandhari,
   the two queens, Durjaya, Malavi, Pauravi, the offstage
   voice). Base readings follow Matthias Ahlborn's Bhasa
   Index e-text (Bhasa Projekt, Universitat Wurzburg,
   2004-07), the ancient Sanskrit/Prakrit text and its
   traditional chaya only, none of his translation or
   annotation — cross-checked against Ganapati Sastri's
   public-domain editio princeps (Trivandrum Sanskrit Series
   XXII, 1912; verse numbers 1-66 agreeing, 32 of 66 verse
   incipits matching its digitised OCR exactly) and C. R.
   Devadhar's edition as a numbering, sense and variant
   witness (verses likewise 1-66 gapless; no GRETIL e-text
   of this play was found). Verse 1.21 is shared by the three
   soldiers and all together and verse 1.66 by Dhritarashtra
   and Ashvatthama in the base witnesses, each kept as one
   entry with the speaker named per line; Devadhar's
   bharatavakya assignment of the last line, his closing,
   smaller variant readings and corrected e-text slips are
   stated in the book source note. Typographic cover only;
   inside, an honest awaited plate rather than a lookalike
   photograph of Samantapanchaka. Improvements alongside,
   section by section: Granthagar — the play joins the Bhasa
   cluster after Dutavakya, and the books introduction names
   it while keeping its live count correct after a language
   switch; Reader — the Mahabharata card now points to this
   play as Bhasa's staging of Duryodhana's fall and death,
   and every verse entry carries its speaker rubric so a
   verse found by search arrives with its speaker; Search —
   "Urubhanga 1.24" (the thigh-blow), "1.44" (the familiar
   seat refused), "1.64" (Ashvatthama's vow), "1.66" (the
   closing prayer) and prose references such as "1.P97"
   jump straight to the entry, and two verses join Popular
   searches; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (109
   granthas, 104 complete) and the play named in the
   description. Downloads and pricing need no change: the
   generic book-style PDF + Text download (no HTML) in every
   site language, with auto-detected rupee/dollar pricing
   and no toggle, covers this book and was verified for it
   in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="urubhanga"}).length)return;
  var b=bk("urubhanga","Kavya","ऊरु","#402e32","Urubhanga","ऊरुभङ्गम्","ऊरुभङ्गम्",
   "Complete text — Bhasa's Urubhanga, 'The Broken Thighs', the one-act Mahabharata play of Duryodhana's fall: on the corpse-strewn field of Samantapanchaka, Krishna strikes his own thigh in signal and Bhima's gada breaks the Kaurava king's thighs. Baladeva's anger is stayed by the dying king himself — enmity, talk of conflict and 'we' are all destroyed — and what follows is Bhasa's most human scene: blind Dhritarashtra and Gandhari searching in Prakrit, little Durjaya refused the familiar lap, farewells to mother and queens, Ashvatthama's vow of the night battle, and Duryodhana departing to heaven with the pride he was born with. All 66 verses with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का ऊरुभङ्गम्, 'टूटी जंघाएँ', दुर्योधन के पतन का एकाङ्क महाभारत-नाटक: शवों से भरे समन्तपञ्चक के रणक्षेत्र में कृष्ण अपनी जंघा ठोककर संकेत करते हैं और भीम की गदा कौरव-राजा की जंघाएँ तोड़ देती है। बलदेव का क्रोध स्वयं मरणासन्न राजा रोकता है — वैर, विग्रह-कथा और 'हम' सब नष्ट हो गए — और आगे भास का सबसे मानवीय दृश्य है: प्राकृत में खोजते अन्धे धृतराष्ट्र और गान्धारी, परिचित गोद से रोका गया छोटा दुर्जय, माता और रानियों से विदाई, अश्वत्थामा की रात्रि-युद्ध की शपथ, और उसी मान से स्वर्ग जाता दुर्योधन जिससे वह जन्मा था। सब 66 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Dutavakya */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="dutavakya"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="madhyamavyayoga"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["urubhanga"]=1;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["urubhanga"]={en:"1 anka (ekanka) · 66 verses · 232 entries · complete",hi:"1 अंक (एकाङ्क) · 66 श्लोक · 232 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["urubhanga"]="/assets/books/c4cdc0be45a60a8280e3.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["urubhanga"]="urubhanga urubhangam uru bhanga ūrubhaṅga ūrubhaṅgam broken thighs the broken thighs bhasa bhāsa duryodhana suyodhana bhima bhīma vrikodara vṛkodara baladeva balarama halayudha halāyudha rama rāma dhritarashtra dhṛtarāṣṭra gandhari gāndhārī durjaya ashvatthama aśvatthāma krishna kṛṣṇa janardana janārdana keshava keśava vyasa vyāsa dvaipayana dvaipāyana vidura yudhishthira yudhiṣṭhira arjuna karna karṇa bhishma bhīṣma drona droṇa malavi mālavī pauravi pauravī kurukshetra samantapanchaka samantapañcaka gada yuddha mace fight vyayoga ekanka one act nataka drama play ऊरुभङ्ग ऊरुभङ्गम् भास दुर्योधन सुयोधन भीम वृकोदर बलदेव बलराम हलायुध राम धृतराष्ट्र गान्धारी दुर्जय अश्वत्थामा कृष्ण जनार्दन केशव व्यास द्वैपायन विदुर युधिष्ठिर अर्जुन कर्ण भीष्म द्रोण मालवी पौरवी कुरुक्षेत्र समन्तपञ्चक गदा युद्ध व्यायोग एकाङ्क नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["urubhanga"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["urubhanga"]={t:{en:"1 anka (ekanka) · 66 verses · 232 entries · complete",hi:"1 अंक (एकाङ्क) · 66 श्लोक · 232 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Broken Thighs"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateUb=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="urubhanga")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Urubhanga — original photograph awaited","ऊरुभङ्गम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>ऊरुभङ्गम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Duryodhana's fall at Samantapanchaka is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर समन्तपञ्चक में दुर्योधन के पतन की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateUb(bk2);
   };
  }
  /* Reader: the Mahabharata card points to Bhasa's staging */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Urubhanga")<0)
     mb.about.en+=" Bhasa's Urubhanga, complete in this Granthagar, stages Duryodhana's fall at Samantapanchaka — Krishna's thigh-signal, Baladeva stayed by the dying king, Durjaya refused the familiar lap, and Ashvatthama's vow of the night battle.";
    if(mb.about.hi&&mb.about.hi.indexOf("ऊरुभङ्ग")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का ऊरुभङ्गम् समन्तपञ्चक में दुर्योधन के पतन को मञ्च पर लाता है — कृष्ण का जंघा-संकेत, मरणासन्न राजा द्वारा रोके गए बलदेव, परिचित गोद से रोका गया दुर्जय, और अश्वत्थामा की रात्रि-युद्ध की शपथ।";
   }
  }catch(e){}
  /* Search reference-jump: "Urubhanga 1.24" (the thigh-blow),
     "1.44" (the familiar seat refused), "1.64"
     (Ashvatthama's vow), "1.66" (closing prayer), prose
     "1.P97". Devanagari digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefUb=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/urubhanga|uru[-\s]?bhanga|ऊरुभङ्ग/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch===1&&v>=1&&v<=(isP?166:66)){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("urubhanga",T("Urubhanga","ऊरुभङ्गम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("urubhanga",ch-1);
         var tries=0,waitUb=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["urubhanga"]){clearInterval(waitUb);upGoRef(ref)}
          else if(tries>60)clearInterval(waitUb)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefUb(raw);
   };
  }
  /* Search: the thigh-blow and the refused lap join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Urubhanga 1.24")<0)
    POPULAR.splice(2,0,"Urubhanga 1.24","Urubhanga 1.44");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Dutavakya introduction updater */
  function ubBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Urubhanga")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Urubhanga — Duryodhana's fall and Durjaya refused the familiar lap — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("ऊरुभङ्ग")<0)
      t=t.replace(/\s+$/,"")+" भास का ऊरुभङ्गम् — दुर्योधन का पतन और परिचित गोद से रोका गया दुर्जय — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  ubBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__ubLangWrap){
    window.__ubLangWrap=1;
    var _applyLangUb=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangUb.apply(this,arguments);
     setTimeout(ubBooksDesc,700);setTimeout(ubBooksDesc,1700);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeUb=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="urubhanga")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeUb(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();

/* Karnabhara complete — Bhasa's one-act play of Karna's
   burden, added as a new complete grantha (110 granthas, 105
   complete). Complete text: the single act, 126 reader
   entries (25 numbered verses 1.1-1.25 gapless + 101 prose,
   dialogue and stage-direction segments 1.P1...), lazy-loaded
   from /assets/books/42f78e05ef1da02938eb.json, with the labelled
   Sanskrit chaya after Shakra's Prakrit in 12 entries (21
   chaya sentences; his cloud-dismissing speech stays
   Sanskrit as the witnesses give it). Base readings follow
   Matthias Ahlborn's Bhasa Index e-text (Bhasa Projekt,
   Universitat Wurzburg, 2004-07), the ancient Sanskrit/
   Prakrit text and its traditional chaya only, none of his
   translation or annotation — cross-checked against Ganapati
   Sastri's public-domain editio princeps (Trivandrum Sanskrit
   Series XXII, 1912; verse numbers 1-25 agreeing) and T. K.
   Ramachandra Iyer's edition as a numbering, sense and
   variant witness (verses likewise 1-25 gapless; no GRETIL
   e-text of this play was found). The bharatavakya, absent
   in one manuscript Ganapati Sastri records, and the base
   closing with shubham bhuyat stand as the base witnesses
   give them; variant readings and corrected e-text slips
   are stated in the book source note. Typographic cover
   only; inside, an honest awaited plate rather than a
   lookalike photograph of the kavacha-kundala gift.
   Improvements alongside, section by section: Granthagar —
   the play joins the Bhasa cluster after Urubhanga, its
   companion Mahabharata tragedy, and the books introduction
   names it while keeping its live count correct after a
   language switch; Reader — the Mahabharata card now points
   to this play as Bhasa's staging of Karna's gift, the
   Urubhanga card points across to it, and every verse entry
   except the bharatavakya carries its speaker rubric so a
   verse found by search arrives with its speaker; Search —
   "Karnabhara 1.22" (hutam ca dattam), "1.12" (no failure in
   battle), "1.21" (the armour offered), "1.25" (the
   bharatavakya) and prose references such as "1.P72" (dedu
   dedu) jump straight to the entry, kavacha-kundala and
   Vimala aliases find the book, and two verses join Popular
   searches; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (110
   granthas, 105 complete) and the play named in the
   description. Downloads and pricing need no change: the
   generic book-style PDF + Text download (no HTML) in every
   site language, with auto-detected rupee/dollar pricing
   and no toggle, covers this book and was verified for it
   in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="karnabhara"}).length)return;
  var b=bk("karnabhara","Kavya","कर्ण","#7a3b12","Karnabhara","कर्णभारम्","कर्णभारम्",
   "Complete text — Bhasa's Karnabhara, 'The Burden of Karna', the one-act Mahabharata play of the gift that disarms its giver: Karna rides to battle sorrowful as the cloud-covered sun, remembers he is Kunti's firstborn and the Pandavas his younger brothers, and tells Shalya of Parashurama's curse on his weapons. Then a brahmana voice begs a very great alms in Prakrit and refuses cows, horses, elephants, gold, the earth, the Agnishtoma's fruit and even Karna's head — until Karna offers the armour and earrings born with his limbs. 'What is offered and given stands as it is' (1.22): he cuts them off and gives, calls Indra the one cheated, refuses a return for what was given, and drives toward Arjuna's conch. All 25 verses with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का कर्णभारम्, 'कर्ण का भार', उस दान का एकाङ्क महाभारत-नाटक जो दाता को निरस्त्र करता है: कर्ण घनराशि-रुके सूर्य सा सशोक युद्ध को जाता है, स्मरण करता है कि वह कुन्ती का ज्येष्ठ है और पाण्डव उसके यवीयांस भाई, और शल्य को परशुराम के अस्त्र-शाप का वृत्तान्त सुनाता है। फिर ब्राह्मण-स्वर प्राकृत में महत्तर भिक्षा माँगता है और गोसहस्र, वाजी, वारण, कनक, पृथिवी, अग्निष्टोमफल और कर्ण का शिर भी अस्वीकार करता है — जब तक कर्ण अङ्गों के साथ जनित कवच-कुण्डल नहीं देता। 'हुतं च दत्तं च तथैव तिष्ठति' (1.22): वह निकृत्य दान करता है, इन्द्र को वञ्चित कहता है, दत्त का प्रतिग्रहण अस्वीकार करता है, और अर्जुन के शङ्ख की ओर रथ चलाता है। सब 25 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Urubhanga */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="urubhanga"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="dutavakya"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["karnabhara"]=1;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["karnabhara"]={en:"1 anka (ekanka) · 25 verses · 126 entries · complete",hi:"1 अंक (एकाङ्क) · 25 श्लोक · 126 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["karnabhara"]="/assets/books/42f78e05ef1da02938eb.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["karnabhara"]="karnabhara karnabharam karna bhara karṇabhāra karṇabhāram burden of karna the burden of karna anguish of karna bhasa bhāsa karna karṇa radheya rādheya kunti kuntī shalya śalya madraraja madra rāja shakra śakra indra purandara pakashasana pākaśāsana devaduta devadūta vimala shakti śakti kavacha kavaca kundala kuṇḍala kavacha kundala armour earrings parashurama paraśurāma jamadagnya jāmadagnya vajramukha arjuna dhananjaya dhanañjaya phalguna yudhishthira yudhiṣṭhira duryodhana krishna kṛṣṇa hutam ca dattam dedu dedu mahattaram bhikkham ekanka one act nataka drama play tragedy कर्णभार कर्णभारम् भास कर्ण राधेय कुन्ती शल्य मद्रराज शक्र इन्द्र पुरन्दर पाकशासन देवदूत विमला शक्ति कवच कुण्डल कवच कुण्डल परशुराम जामदग्न्य वज्रमुख अर्जुन धनञ्जय फल्गुन युधिष्ठिर दुर्योधन कृष्ण हुतं दत्तं देदु महत्तरं भिक्खं एकाङ्क नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["karnabhara"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["karnabhara"]={t:{en:"1 anka (ekanka) · 25 verses · 126 entries · complete",hi:"1 अंक (एकाङ्क) · 25 श्लोक · 126 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Burden of Karna"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateKb=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="karnabhara")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Karnabhara — original photograph awaited","कर्णभारम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>कर्णभारम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Karna giving his kavacha and kundala is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर कर्ण के कवच-कुण्डल दान की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateKb(bk2);
   };
  }
  /* Reader: the Mahabharata and Urubhanga cards point here */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Karnabhara")<0)
     mb.about.en+=" Bhasa's Karnabhara, complete in this Granthagar, stages Karna's gift of his kavacha and kundala to Indra in brahmana form — Parashurama's curse, the refused offers, 'what is offered and given stands as it is', and the Vimala spear accepted only at a brahmana's word.";
    if(mb.about.hi&&mb.about.hi.indexOf("कर्णभार")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का कर्णभारम् ब्राह्मणरूपधारी इन्द्र को कर्ण के कवच-कुण्डल दान को मञ्च पर लाता है — परशुराम का शाप, अस्वीकृत प्रस्ताव, 'हुतं च दत्तं च तथैव तिष्ठति', और केवल ब्राह्मणवचन पर स्वीकृत विमला शक्ति।";
   }
   var ub=BOOKS.filter(function(x){return x.id==="urubhanga"})[0];
   if(ub&&ub.about){
    if(ub.about.en&&ub.about.en.indexOf("Karnabhara")<0)
     ub.about.en+=" Its companion Mahabharata tragedy, Bhasa's Karnabhara, stands complete beside it — Karna giving his kavacha and kundala to Indra and driving toward Arjuna's conch.";
    if(ub.about.hi&&ub.about.hi.indexOf("कर्णभार")<0)
     ub.about.hi+=" इसका साथी महाभारत-त्रासद नाटक, भास का कर्णभारम्, इसके साथ संपूर्ण है — इन्द्र को कवच-कुण्डल देता कर्ण और अर्जुन के शङ्ख की ओर जाता रथ।";
   }
  }catch(e){}
  /* Search reference-jump: "Karnabhara 1.22" (hutam ca
     dattam), "1.12" (no failure in battle), "1.21" (the
     armour offered), "1.25" (bharatavakya), prose "1.P72"
     (dedu dedu). Devanagari digits accepted through
     latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefKb=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/karnabhara|karna[-\s]?bhara|कर्णभार/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch===1&&v>=1&&v<=(isP?101:25)){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("karnabhara",T("Karnabhara","कर्णभारम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("karnabhara",ch-1);
         var tries=0,waitKb=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["karnabhara"]){clearInterval(waitKb);upGoRef(ref)}
          else if(tries>60)clearInterval(waitKb)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefKb(raw);
   };
  }
  /* Search: hutam ca dattam and no-failure join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Karnabhara 1.22")<0)
    POPULAR.splice(2,0,"Karnabhara 1.22","Karnabhara 1.12");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Urubhanga introduction updater */
  function kbBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Karnabhara")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Karnabhara — Karna's kavacha-kundala gift and 'what is offered and given stands as it is' — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("कर्णभार")<0)
      t=t.replace(/\s+$/,"")+" भास का कर्णभारम् — कर्ण का कवच-कुण्डल दान और 'हुतं च दत्तं च तथैव तिष्ठति' — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  kbBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__kbLangWrap){
    window.__kbLangWrap=1;
    var _applyLangKb=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangKb.apply(this,arguments);
     setTimeout(kbBooksDesc,800);setTimeout(kbBooksDesc,1800);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeKb=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="karnabhara")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeKb(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Balacharita complete — Bhasa's five-act play of Krishna's
   boyhood, added as a new complete grantha (111 granthas, 106
   complete). Complete text: five ankas, 511 reader entries
   (103 numbered verses 1.1-1.29, 2.1-2.25, 3.1-3.16,
   4.1-4.13, 5.1-5.20, gapless in every anka, + 408 prose,
   dialogue and stage-direction segments 1.P1...), lazy-loaded
   from /assets/books/e6360f2d2085122c622b.json, with the labelled
   Sanskrit chaya after Prakrit speech in 95 entries and four
   Prakrit verses keeping their chaya verse in the same entry
   (1.19, 3.1, 5.4, 5.5). Base readings follow the Sanskrit
   Wikisource transcription (transcription CC BY-SA; the
   ancient play public domain), cross-checked against Ganapati
   Sastri's public-domain editio princeps (Trivandrum Sanskrit
   Series XXI, 1912) for act structure, verse numbering and
   completeness and spot-checked against later printed
   editions for obvious slips; no modern commentary or
   translation reproduced, the 1912 digitised OCR too corrupt
   for letter-by-letter collation, and no Ahlborn Bhasa Index
   or GRETIL e-text of this play was found — stated plainly in
   the book source note, not presented as a critical edition.
   Verse 3.10, missing in the transcription, is restored from
   the printed editions; numbering slips (1.25, 1.29, 2.15,
   5.15), duplicated fragments, stray page numbers and split
   verse first halves are corrected and disclosed in the note.
   Typographic cover only; inside, an honest awaited plate
   rather than a lookalike photograph of the child Krishna,
   Kaliya or Kamsa's fall.
   Improvements alongside, section by section: Granthagar —
   the play joins the Bhasa cluster after Karnabhara and the
   books introduction names it while keeping its live count
   correct after a language switch; Reader — the Harivamsha
   card now points to this play as Bhasa's staging of the
   Krishna boyhood it narrates, the Karnabhara card points
   across to its Bhasa companion, and every verse entry
   carries its speaker rubric so a verse found by search
   arrives with its speaker; Search — "Balacharita 1.1" (the
   nandi), "3.10" (the restored challenge to Arishta), "4.6"
   (the hallisaka on Kaliya), "5.20" (the bharatavakya) and
   prose references such as "1.P90" (the bonds fallen) jump
   straight to the entry across all five ankas, Krishna-cycle
   aliases (Katyayani, Putana, Arishta, Kaliya, Chanura,
   hallisaka) find the book, and two verses join Popular
   searches; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf (111
   granthas, 106 complete) and the play named in the
   description. Downloads and pricing need no change: the
   generic book-style PDF + Text download (no HTML) in every
   site language, with auto-detected rupee/dollar pricing
   and no toggle, covers this book and was verified for it
   in this build. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="balacharita"}).length)return;
  var b=bk("balacharita","Kavya","बाल","#1d3a5f","Balacharita","बालचरितम्","बालचरितम्",
   "Complete text — Bhasa's Balacharita, 'The Deeds of the Child', the five-act play of Krishna's boyhood from birth to Kamsa's fall: the midnight birth in Mathura, Vasudeva crossing the Yamuna as the river parts, the exchange with Nandagopa's dead daughter, and Vishnu's five weapons and Garuda resolving to follow the child in cowherd disguise (anka 1); the curse entering Kamsa's house, Rajashri departing, and the dashed girl rising as Katyayani, born for the destruction of Kamsa's clan (anka 2); the cowherds' tale of Putana, Shakata, the butter thefts, Yamalarjuna, Pralamba, Dhenuka and Keshi, the hallisaka dance, and Arishta the bull felled (anka 3); the dance on Kaliya's five hoods and the serpent's surrender (anka 4); and Mathura — the elephant, the hunchback, the broken bow, Chanura and Mushtika in the arena, Kamsa dragged down and killed, Ugrasena crowned and Narada's praise (anka 5). All 103 verses with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का बालचरितम्, 'बालक के चरित', जन्म से कंसवध तक कृष्ण की बाललीला का पञ्चाङ्क नाटक: मथुरा में अर्धरात्रि का जन्म, यमुना का मार्ग देना और वसुदेव का पार जाना, नन्दगोप की मृत पुत्री से विनिमय, और विष्णु के पञ्चायुध व गरुड का गोपालक-वेष में बालक के साथ रहने का संकल्प (अंक 1); कंसगृह में शाप का प्रवेश, राजश्री का गमन, और पटकी गई कन्या का कात्यायनी बनकर उठना, कंसकुलक्षय के लिए उत्पन्न (अंक 2); पूतना, शकट, माखन-चोरी, यमलार्जुन, प्रलम्ब, धेनुक व केशी की गोपकथा, हल्लीसक नृत्य और अरिष्ट वृषभ का वध (अंक 3); कालिय के पाँच फणों पर नृत्य और नाग की शरणागति (अंक 4); और मथुरा — हाथी, कुब्जिका, टूटा धनुष, रङ्ग में चाणूर-मुष्टिक, कंस का खींचकर वध, उग्रसेन का अभिषेक और नारद की स्तुति (अंक 5)। सब 103 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Karnabhara */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="karnabhara"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="urubhanga"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["balacharita"]=5;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["balacharita"]={en:"5 ankas · 103 verses · 511 entries · complete",hi:"5 अंक · 103 श्लोक · 511 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["balacharita"]="/assets/books/e6360f2d2085122c622b.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["balacharita"]="balacharita balacaritam bala charita bālacarita bālacaritam deeds of the child childhood of krishna krishna boyhood bhasa bhāsa krishna kṛṣṇa damodara dāmodara vasudeva devaki devakī nandagopa yashoda yaśodā kamsa kaṃsa katyayani kātyāyani putana pūtanā shakata śakaṭa yamalarjuna yamalārjuna pralamba dhenuka keshi keśī arishta ariṣṭa kaliya kāliya chanura cāṇūra mushtika muṣṭika ugrasena narada nārada garuda garuḍa shankha chakra sharnga kaumodaki nandaka hallisaka hallīsaka mathura mathurā vrindavan vṛndāvana yamuna yamunā ghosha ghoṣa brij vraja nataka drama play बालचरित बालचरितम् भास कृष्ण दामोदर वसुदेव देवकी नन्दगोप यशोदा कंस कात्यायनी पूतना शकट यमलार्जुन प्रलम्ब धेनुक केशी अरिष्ट कालिय चाणूर मुष्टिक उग्रसेन नारद गरुड शङ्ख चक्र शार्ङ्ग कौमोदकी नन्दक हल्लीसक मथुरा वृन्दावन यमुना घोष ब्रज नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["balacharita"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["balacharita"]={t:{en:"5 ankas · 103 verses · 511 entries · complete",hi:"5 अंक · 103 श्लोक · 511 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Child Across the Yamuna","2 · The Curse Enters Kamsa's House","3 · Hallisaka and the Bull","4 · The Dance on Kaliya","5 · Kamsa Falls in Mathura"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateBc=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="balacharita")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Balacharita — original photograph awaited","बालचरितम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>बालचरितम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of the child Krishna, the dance on Kaliya or Kamsa's fall is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर बालकृष्ण, कालिय-नृत्य या कंसवध की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateBc(bk2);
   };
  }
  /* Reader: the Harivamsha and Karnabhara cards point here */
  try{
   var hv=BOOKS.filter(function(x){return x.id==="harivamsha"})[0];
   if(hv&&hv.about){
    if(hv.about.en&&hv.about.en.indexOf("Balacharita")<0)
     hv.about.en+=" Bhasa's Balacharita, complete in this Granthagar, stages the Krishna boyhood the Harivamsha narrates — the midnight exchange across the Yamuna, Katyayani rising from Kamsa's stone, the hallisaka, Arishta and Kaliya, and Kamsa dragged down in Mathura.";
    if(hv.about.hi&&hv.about.hi.indexOf("बालचरित")<0)
     hv.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का बालचरितम् उसी कृष्ण-बाललीला को मञ्च पर लाता है जिसका वर्णन हरिवंश करता है — यमुना पार अर्धरात्रि का विनिमय, कंसशिला से उठती कात्यायनी, हल्लीसक, अरिष्ट व कालिय, और मथुरा में खींचकर मारा गया कंस।";
   }
   var kb=BOOKS.filter(function(x){return x.id==="karnabhara"})[0];
   if(kb&&kb.about){
    if(kb.about.en&&kb.about.en.indexOf("Balacharita")<0)
     kb.about.en+=" Its Bhasa companion, the Balacharita, stands complete beside it — Krishna's boyhood in five acts, from the Yamuna crossing to Kamsa's fall.";
    if(kb.about.hi&&kb.about.hi.indexOf("बालचरित")<0)
     kb.about.hi+=" इसका भास-साथी बालचरितम् इसके साथ संपूर्ण है — पाँच अंकों में कृष्ण की बाललीला, यमुना-पार से कंसवध तक।";
   }
  }catch(e){}
  /* Search reference-jump across all five ankas:
     "Balacharita 1.1" (nandi), "3.10" (restored challenge),
     "4.6" (hallisaka on Kaliya), "5.20" (bharatavakya),
     prose "1.P90" (bonds fallen). Devanagari digits accepted
     through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefBc=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/balacharita|balacaritam|bala[-\s]?charita|बालचरित/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      var vmax=[29,25,16,13,20],pmax=[101,97,67,62,81];
      if(ch>=1&&ch<=5&&v>=1&&v<=(isP?pmax[ch-1]:vmax[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("balacharita",T("Balacharita","बालचरितम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("balacharita",ch-1);
         var tries=0,waitBc=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["balacharita"]){clearInterval(waitBc);upGoRef(ref)}
          else if(tries>60)clearInterval(waitBc)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefBc(raw);
   };
  }
  /* Search: the nandi and the bharatavakya join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Balacharita 1.1")<0)
    POPULAR.splice(2,0,"Balacharita 1.1","Balacharita 5.20");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Karnabhara introduction updater */
  function bcBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Balacharita")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Balacharita — Krishna's boyhood from the Yamuna crossing to Kamsa's fall — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("बालचरित")<0)
      t=t.replace(/\s+$/,"")+" भास का बालचरितम् — यमुना-पार से कंसवध तक कृष्ण की बाललीला — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  bcBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__bcLangWrap){
    window.__bcLangWrap=1;
    var _applyLangBc=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangBc.apply(this,arguments);
     setTimeout(bcBooksDesc,800);setTimeout(bcBooksDesc,1800);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeBc=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="balacharita")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeBc(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Abhisheka Nataka complete — Bhasa's six-act Ramayana play
   of the three consecrations, added as a new complete
   grantha (112 granthas, 107 complete). Complete text: six
   ankas, 675 reader entries (154 numbered verses 1.1-1.26,
   2.1-2.26, 3.1-3.27, 4.1-4.23, 5.1-5.17, 6.1-6.35, gapless
   in every anka, + 521 prose, dialogue and stage-direction
   segments 1.P1...), lazy-loaded from
   /assets/books/bb82650dfc05e61b273e.json, with the labelled
   Sanskrit chaya after Prakrit speech in 37 entries; anka 6
   is wholly Sanskrit. Base readings follow Matthias
   Ahlborn's Bhasa Index e-text (Bhasa Projekt, Universitat
   Wurzburg, 2004-07), cross-checked against S. Rangachar's
   edition (Samskrita Sahitya Sadana, Bangalore) and the
   Bhasa Natak Chakram edition (Varanasi, 1986) for verse
   numbering, sense and variants; no modern commentary or
   translation reproduced, the digitised OCR of the printed
   witnesses too corrupt for letter-by-letter collation, and
   no GRETIL e-text of this play was found — stated plainly
   in the book source note, not presented as a critical
   edition. The e-text misnumbers 2.26 as 25 and the
   bharatavakya 6.35 as 34; both printed witnesses number
   them 26 and 35, and so they stand here. Verses 6.1 and
   6.5, shared pada by pada among the Vidyadharas, stand as
   one entry each with the speaker named per line. Obvious
   e-text slips are corrected and disclosed in the note.
   Typographic cover only; inside, an honest awaited plate
   rather than a lookalike photograph of Vali's fall,
   Hanuman in the Ashoka grove or Rama's consecration.
   Improvements alongside, section by section: Granthagar —
   the play joins the Bhasa cluster after Balacharita and
   the books introduction names it while keeping its live
   count correct after a language switch; Reader — the
   Ramayana card now points to this play as Bhasa's staging
   of the Kishkindha, Sundara and Yuddha kandas, the
   Balacharita card points across to its Bhasa companion,
   and every verse entry carries its speaker rubric so a
   verse found by search arrives with its speaker; Search —
   "Abhisheka Nataka 1.17" (Vali's reproach), "2.18" (Sita's
   three syllables), "3.16" (Hanuman's message), "6.35"
   (the bharatavakya) and prose references such as "4.P40"
   jump straight to the entry across all six ankas,
   Ramayana-cycle aliases (Vali, Tara, Vibhishana,
   Shankukarna, Vidyujjihva, maya-shira) find the book, and
   two verses join Popular searches; Home/SEO — meta, Open
   Graph, Twitter and structured-data counts corrected to
   the live shelf (112 granthas, 107 complete) and the play
   named in the description. Downloads and pricing need no
   change: the generic book-style PDF + Text download (no
   HTML) in every site language, with auto-detected
   rupee/dollar pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="abhisheka-nataka"}).length)return;
  var b=bk("abhisheka-nataka","Kavya","अभि","#6b1f2a","Abhisheka Nataka","अभिषेकनाटकम्","अभिषेकनाटकम्",
   "Complete text — Bhasa's Abhisheka Nataka, 'The Consecration', the six-act Ramayana play named for its three abhishekas: Rama and Sugriva's pledge, Vali's fall after Tara's Prakrit pleading, the dharma debate over the hidden arrow, and Sugriva's consecration ordered (anka 1); Hanuman crossing to Lanka, finding Sita in the Ashoka grove, Ravana undone by her three syllables — 'shapto'si' — and the message carried back (anka 2); the broken grove, Aksha slain, Hanuman bound and fearless before Ravana, and Vibhishana cast out for his counsel (anka 3); Vibhishana's refuge and consecration as lord of Lanka by Rama's word, Varuna opening the ocean path, and the spies Shuka and Sarana released with a message (anka 4); the false heads of Rama and Lakshmana, Sita's lament, and the news that Indrajit has fallen (anka 5); and the Vidyadharas narrating the last battle, Ravana's fall, Sita restored from the fire by Agni himself, and Rama consecrated by Dasharatha's word (anka 6). All 154 verses with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का अभिषेकनाटकम्, 'अभिषेक', रामायण का षडङ्क नाटक, जिसका नाम उसके तीन अभिषेकों से है: राम-सुग्रीव की प्रतिज्ञा, तारा की प्राकृत विनती के बाद वाली का पतन, छिपे बाण पर धर्म-वाद, और सुग्रीव के अभिषेक की आज्ञा (अंक 1); हनुमान का लङ्का-गमन, अशोकवनिका में सीता की प्राप्ति, उसके तीन अक्षरों — 'शप्तोऽसि' — से रावण का मोह, और लौटाया गया सन्देश (अंक 2); भग्न वनिका, अक्ष-वध, बँधे हनुमान का रावण के सामने निर्भय वचन, और हितवचन पर विभीषण का निष्कासन (अंक 3); विभीषण की शरणागति और रामवचन से लङ्केश्वर-अभिषेक, वरुण का सागर-मार्ग, और सन्देश देकर छोड़े गए गुप्तचर शुक-सारण (अंक 4); राम-लक्ष्मण के मायाशिर, सीता का विलाप, और इन्द्रजित् के पतन का समाचार (अंक 5); और विद्याधरों के वर्णन में अन्तिम युद्ध, रावण का पतन, अग्नि द्वारा स्वयं लौटाई गई सीता, और दशरथवचन से राम का अभिषेक (अंक 6)। सब 154 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Balacharita */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="balacharita"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="karnabhara"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["abhisheka-nataka"]=6;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["abhisheka-nataka"]={en:"6 ankas · 154 verses · 675 entries · complete",hi:"6 अंक · 154 श्लोक · 675 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["abhisheka-nataka"]="/assets/books/bb82650dfc05e61b273e.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["abhisheka-nataka"]="abhisheka nataka abhishekanataka abhishekanatakam abhiṣeka nāṭaka abhiṣekanāṭakam the consecration coronation bhasa bhāsa rama rāma sita sītā lakshmana lakṣmaṇa sugriva sugrīva vali vālī tara tārā angada aṅgada hanuman hanūmān ravana rāvaṇa vibhishana vibhīṣaṇa lanka laṅkā kishkindha kiṣkindhā ashoka vanika aśokavanikā shankukarna śaṅkukarṇa vidyujjihva shuka sarana śuka sāraṇa maya shira māyāśira indrajit meghanada kumbhakarna varuna varuṇa agni matali mātali vidyadhara vidyādhara ramayana rāmāyaṇa nataka drama play अभिषेकनाटक अभिषेकनाटकम् भास राम सीता लक्ष्मण सुग्रीव वाली तारा अङ्गद हनुमान रावण विभीषण लङ्का किष्किन्धा अशोकवनिका शङ्कुकर्ण विद्युज्जिह्व शुक सारण मायाशिर इन्द्रजित् मेघनाद कुम्भकर्ण वरुण अग्नि मातलि विद्याधर रामायण नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["abhisheka-nataka"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["abhisheka-nataka"]={t:{en:"6 ankas · 154 verses · 675 entries · complete",hi:"6 अंक · 154 श्लोक · 675 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · Vali Falls, Sugriva to be Consecrated","2 · Hanuman Finds Sita in Lanka","3 · Hanuman Bound, Vibhishana Cast Out","4 · Vibhishana's Refuge, the Ocean Gives Way","5 · The False Heads of Rama and Lakshmana","6 · Ravana Falls, Sita from the Fire, Rama Consecrated"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateAb=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="abhisheka-nataka")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Abhisheka Nataka — original photograph awaited","अभिषेकनाटकम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>अभिषेकनाटकम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Vali's fall, Hanuman in the Ashoka grove or Rama's consecration is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर वाली-पतन, अशोकवनिका में हनुमान या रामाभिषेक की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateAb(bk2);
   };
  }
  /* Reader: the Ramayana and Balacharita cards point here */
  try{
   var rm=BOOKS.filter(function(x){return x.id==="ramayana"})[0];
   if(rm&&rm.about){
    if(rm.about.en&&rm.about.en.indexOf("Abhisheka Nataka")<0)
     rm.about.en+=" Bhasa's Abhisheka Nataka, complete in this Granthagar, stages the Kishkindha, Sundara and Yuddha kandas — Vali's fall and the dharma debate, Hanuman before Sita and Ravana, Vibhishana's refuge, the false heads, and Rama consecrated by Dasharatha's word.";
    if(rm.about.hi&&rm.about.hi.indexOf("अभिषेकनाटक")<0)
     rm.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का अभिषेकनाटकम् किष्किन्धा, सुन्दर व युद्ध काण्डों को मञ्च पर लाता है — वाली का पतन और धर्म-वाद, सीता व रावण के सामने हनुमान, विभीषण की शरणागति, मायाशिर, और दशरथवचन से राम का अभिषेक।";
   }
   var bc=BOOKS.filter(function(x){return x.id==="balacharita"})[0];
   if(bc&&bc.about){
    if(bc.about.en&&bc.about.en.indexOf("Abhisheka Nataka")<0)
     bc.about.en+=" Its Bhasa companion, the Abhisheka Nataka, stands complete beside it — Rama's story in six acts, from Vali's fall to Rama's consecration.";
    if(bc.about.hi&&bc.about.hi.indexOf("अभिषेकनाटक")<0)
     bc.about.hi+=" इसका भास-साथी अभिषेकनाटकम् इसके साथ संपूर्ण है — छह अंकों में रामकथा, वाली-पतन से रामाभिषेक तक।";
   }
  }catch(e){}
  /* Search reference-jump across all six ankas:
     "Abhisheka Nataka 1.17" (Vali's reproach), "2.18"
     (Sita's three syllables), "3.16" (Hanuman's message),
     "6.35" (the bharatavakya), prose "4.P40". Devanagari
     digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefAb=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/abhisheka|abhiṣeka|अभिषेक/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      var vmax=[26,26,27,23,17,35],pmax=[82,66,117,98,66,92];
      if(ch>=1&&ch<=6&&v>=1&&v<=(isP?pmax[ch-1]:vmax[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("abhisheka-nataka",T("Abhisheka Nataka","अभिषेकनाटकम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("abhisheka-nataka",ch-1);
         var tries=0,waitAb=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["abhisheka-nataka"]){clearInterval(waitAb);upGoRef(ref)}
          else if(tries>60)clearInterval(waitAb)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefAb(raw);
   };
  }
  /* Search: Vali's reproach and the bharatavakya join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Abhisheka Nataka 6.35")<0)
    POPULAR.splice(2,0,"Abhisheka Nataka 1.17","Abhisheka Nataka 6.35");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Balacharita introduction updater */
  function abBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Abhisheka Nataka")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Abhisheka Nataka — the three consecrations, from Vali's fall to Rama crowned by Dasharatha's word — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("अभिषेकनाटक")<0)
      t=t.replace(/\s+$/,"")+" भास का अभिषेकनाटकम् — तीन अभिषेक, वाली-पतन से दशरथवचन से अभिषिक्त राम तक — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  abBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__abLangWrap){
    window.__abLangWrap=1;
    var _applyLangAb=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangAb.apply(this,arguments);
     setTimeout(abBooksDesc,900);setTimeout(abBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeAb=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="abhisheka-nataka")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeAb(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Dutaghatotkacha complete — Bhasa's one-act Mahabharata
   play of Ghatotkacha as Krishna's envoy after Abhimanyu's
   fall, added as a new complete grantha (113 granthas, 108
   complete). Complete text: the single anka
   (utsrishtikanka), 184 reader entries (52 numbered verses
   1.1-1.52, gapless, + 132 prose, dialogue and
   stage-direction segments 1.P1...), lazy-loaded from
   /assets/books/89f974bc11b0e61ac765.json, with the labelled
   Sanskrit chaya after Prakrit speech in 10 entries
   (Gandhari, Duhshala, the pratihari); no bharatavakya —
   the play closes on Krishna's last message (1.52). Base
   readings follow the Sanskrit Wikisource transcription,
   cross-checked against T. Ganapati Sastri's editio
   princeps (Trivandrum Sanskrit Series No. XXII, 1912)
   for structure, numbering, sense and variants; no modern
   commentary or translation reproduced, the digitised OCR
   of the 1912 edition too corrupt for letter-by-letter
   collation, and no Ahlborn or GRETIL e-text of this play
   was found — stated plainly in the book source note, not
   presented as a critical edition. Numbering restored
   where the transcription errs: Duryodhana's opening verse
   is 1.11, the svacchandamrityuh verse misnumbered 11 is
   1.19, and Duryodhana's reply misnumbered 41 is 1.51, as
   the 1912 edition numbers them. Verse 1.34 is shared
   between Ghatotkacha and Duryodhana and stands as one
   entry with the speaker named per half. Variants (the
   closing, the speaker of 1.46, smaller readings) and
   corrected slips are disclosed in the note. Typographic
   cover only; inside, an honest awaited plate rather than
   a lookalike photograph of Ghatotkacha before
   Dhritarashtra. Improvements alongside, section by
   section: Granthagar — the play joins the Bhasa cluster
   after Abhisheka Nataka and the books introduction names
   it while keeping its live count correct after a language
   switch; Reader — the Mahabharata card now points to this
   play as Bhasa's staging of the night after Abhimanyu's
   fall, the Madhyamavyayoga card points across to its
   Ghatotkacha companion and the Dutavakya card to its
   fellow envoy play, and every verse entry carries its
   speaker rubric so a verse found by search arrives with
   its speaker; Search — "Dutaghatotkacha 1.34" (the shared
   verse), "1.47" (rakshasas have not abandoned pity),
   "1.52" (Krishna's last message) and prose references
   such as "1.P110" (the message as lament) jump straight
   to the entry, Mahabharata-cycle aliases (Ghatotkacha,
   Jayatrata, Duhshala, utsrishtikanka) find the book, and
   two verses join Popular searches; Home/SEO — meta, Open
   Graph, Twitter and structured-data counts corrected to
   the live shelf (113 granthas, 108 complete) and the play
   named in the description. Downloads and pricing need no
   change: the generic book-style PDF + Text download (no
   HTML) in every site language, with auto-detected
   rupee/dollar pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="dutaghatotkacha"}).length)return;
  var b=bk("dutaghatotkacha","Kavya","दूत","#5a2d16","Dutaghatotkacha","दूतघटोत्कचम्","दूतघटोत्कचम्",
   "Complete text — Bhasa's Dutaghatotkacha, 'Ghatotkacha the Envoy', the one-act Mahabharata play (utsrishtikanka) of the night after Abhimanyu's fall: Jayatrata brings Dhritarashtra the news, Gandhari and Duhshala lament in Prakrit, and the old king warns his rejoicing sons — Duryodhana, Duhshasana and Shakuni — what the grief-stricken Arjuna, who has vowed to kill the slayers before tomorrow's sunset or mount the pyre with Gandiva, will do. Then Bhima's son Ghatotkacha descends as Krishna's envoy, greets his grandfather in due order, and delivers the message as a lament for Abhimanyu; mocked and dismissed as an envoy not to be slain, he flares — no envoy he, strike all together, he is no Abhimanyu weakened by a cut bowstring — and departs with Krishna's last word: practise dharma, regard your kin, for Death in Pandava form will come with the sun's rays. All 52 verses with the full prose and Prakrit dialogue and its Sanskrit chaya; no bharatavakya, ending neither as comedy nor as tragedy.",
   "संपूर्ण पाठ — भास का दूतघटोत्कचम्, 'दूत घटोत्कच', अभिमन्यु-पतन के बाद की रात्रि का एकाङ्क महाभारत-नाटक (उत्सृष्टिकाङ्क): जयत्रात धृतराष्ट्र को समाचार देता है, गान्धारी व दुःशला प्राकृत में विलाप करती हैं, और वृद्ध राजा हर्षित पुत्रों — दुर्योधन, दुःशासन व शकुनि — को चेताता है कि पुत्रशोक से सन्तप्त अर्जुन, जिसने कल सूर्यास्त से पूर्व हत्यारों को मारने या गाण्डीव सहित चिता पर चढ़ने की प्रतिज्ञा की है, क्या करेगा। तब भीमपुत्र घटोत्कच कृष्णदूत बनकर उतरता है, क्रम से पितामह को प्रणाम करता है और सन्देश अभिमन्यु-विलाप के रूप में सुनाता है; अवध्य दूत कहकर विदा किए जाने पर वह भड़कता है — वह दूत नहीं, सब मिलकर प्रहार करो, वह ज्याच्छेद से दुर्बल अभिमन्यु नहीं — और कृष्ण के पश्चिम सन्देश के साथ जाता है: धर्म का आचरण करो, स्वजनों की अपेक्षा करो, क्योंकि पाण्डवरूपधारी कृतान्त सूर्यांशुओं के साथ आएगा। सब 52 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित; भरतवाक्य नहीं, न सुखान्त न दुःखान्त।",
   [],1);
  /* Bhasa cluster: sit after the Abhisheka Nataka */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="abhisheka-nataka"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="balacharita"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["dutaghatotkacha"]=1;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["dutaghatotkacha"]={en:"1 anka (ekanka) · 52 verses · 184 entries · complete",hi:"1 अंक (एकाङ्क) · 52 श्लोक · 184 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["dutaghatotkacha"]="/assets/books/89f974bc11b0e61ac765.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["dutaghatotkacha"]="dutaghatotkacha dutaghatotkacham dutaghatotkacam dūtaghaṭotkaca dūtaghaṭotkacam ghatotkacha the envoy bhasa bhāsa ghatotkach haidimba haiḍimba bhima bhīma hidimba hiḍimbā krishna kṛṣṇa janardana janārdana chakrayudha cakrāyudha abhimanyu saubhadra arjuna dhritarashtra dhṛtarāṣṭra gandhari gāndhārī duhshala duḥśalā jayadratha jayatrata duryodhana duhshasana duḥśāsana shakuni śakuni pratihari pratīhārī utsrishtikanka utsṛṣṭikāṅka ekanka ekāṅka mahabharata mahābhārata nataka drama play दूतघटोत्कच दूतघटोत्कचम् भास घटोत्कच हैडिम्ब भीम हिडिम्बा कृष्ण जनार्दन चक्रायुध अभिमन्यु सौभद्र अर्जुन धृतराष्ट्र गान्धारी दुःशला जयद्रथ जयत्रात दुर्योधन दुःशासन शकुनि प्रतीहारी उत्सृष्टिकाङ्क एकाङ्क महाभारत नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["dutaghatotkacha"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["dutaghatotkacha"]={t:{en:"1 anka (ekanka) · 52 verses · 184 entries · complete",hi:"1 अंक (एकाङ्क) · 52 श्लोक · 184 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · Ghatotkacha, Krishna's Envoy after Abhimanyu's Fall"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateDg=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="dutaghatotkacha")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Dutaghatotkacha — original photograph awaited","दूतघटोत्कचम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>दूतघटोत्कचम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Ghatotkacha before Dhritarashtra is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर धृतराष्ट्र के सामने घटोत्कच की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateDg(bk2);
   };
  }
  /* Reader: Mahabharata, Madhyamavyayoga and Dutavakya cards point here */
  try{
   var mb=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
   if(mb&&mb.about){
    if(mb.about.en&&mb.about.en.indexOf("Dutaghatotkacha")<0)
     mb.about.en+=" Bhasa's Dutaghatotkacha, complete in this Granthagar, stages the night after Abhimanyu's fall — Dhritarashtra's warning to his rejoicing sons, Arjuna's vow, and Ghatotkacha descending as Krishna's envoy with the last message.";
    if(mb.about.hi&&mb.about.hi.indexOf("दूतघटोत्कच")<0)
     mb.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का दूतघटोत्कचम् अभिमन्यु-पतन के बाद की रात्रि को मञ्च पर लाता है — हर्षित पुत्रों को धृतराष्ट्र की चेतावनी, अर्जुन की प्रतिज्ञा, और पश्चिम सन्देश लेकर कृष्णदूत घटोत्कच का आगमन।";
   }
   var mv=BOOKS.filter(function(x){return x.id==="madhyamavyayoga"})[0];
   if(mv&&mv.about){
    if(mv.about.en&&mv.about.en.indexOf("Dutaghatotkacha")<0)
     mv.about.en+=" Its Ghatotkacha companion, the Dutaghatotkacha, stands complete beside it — the same son of Bhima, now Krishna's envoy to Dhritarashtra after Abhimanyu's fall.";
    if(mv.about.hi&&mv.about.hi.indexOf("दूतघटोत्कच")<0)
     mv.about.hi+=" इसका घटोत्कच-साथी दूतघटोत्कचम् इसके साथ संपूर्ण है — वही भीमपुत्र, अब अभिमन्यु-पतन के बाद धृतराष्ट्र के पास कृष्णदूत।";
   }
   var dv=BOOKS.filter(function(x){return x.id==="dutavakya"})[0];
   if(dv&&dv.about){
    if(dv.about.en&&dv.about.en.indexOf("Dutaghatotkacha")<0)
     dv.about.en+=" Its fellow envoy play, the Dutaghatotkacha, stands complete beside it — where Krishna came himself before the war, Ghatotkacha comes after Abhimanyu's fall with the last message.";
    if(dv.about.hi&&dv.about.hi.indexOf("दूतघटोत्कच")<0)
     dv.about.hi+=" इसका साथी दूत-नाटक दूतघटोत्कचम् इसके साथ संपूर्ण है — जहाँ युद्ध से पूर्व कृष्ण स्वयं आए थे, वहाँ अभिमन्यु-पतन के बाद घटोत्कच पश्चिम सन्देश लेकर आता है।";
   }
  }catch(e){}
  /* Search reference-jump in the single anka:
     "Dutaghatotkacha 1.34" (the shared verse), "1.47"
     (rakshasas have not abandoned pity), "1.52" (Krishna's
     last message), prose "1.P110" (the message as lament).
     Devanagari digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefDg=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/dutaghatotkacha|dutaghatotkaca|dūtaghaṭotkaca|दूतघटोत्कच/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch===1&&v>=1&&v<=(isP?132:52)){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("dutaghatotkacha",T("Dutaghatotkacha","दूतघटोत्कचम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("dutaghatotkacha",ch-1);
         var tries=0,waitDg=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["dutaghatotkacha"]){clearInterval(waitDg);upGoRef(ref)}
          else if(tries>60)clearInterval(waitDg)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefDg(raw);
   };
  }
  /* Search: the pity verse and the last message join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Dutaghatotkacha 1.52")<0)
    POPULAR.splice(2,0,"Dutaghatotkacha 1.47","Dutaghatotkacha 1.52");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Abhisheka introduction updater */
  function dgBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Dutaghatotkacha")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Dutaghatotkacha — Ghatotkacha as Krishna's envoy after Abhimanyu's fall — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("दूतघटोत्कच")<0)
      t=t.replace(/\s+$/,"")+" भास का दूतघटोत्कचम् — अभिमन्यु-पतन के बाद कृष्णदूत घटोत्कच — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  dgBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__dgLangWrap){
    window.__dgLangWrap=1;
    var _applyLangDg=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangDg.apply(this,arguments);
     setTimeout(dgBooksDesc,900);setTimeout(dgBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeDg=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="dutaghatotkacha")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeDg(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Avimaraka complete — Bhasa's six-anka romance of the
   hidden prince and Kurangi, added as a new complete
   grantha (114 granthas, 109 complete). Complete text:
   six ankas, 761 reader entries (97 numbered verses
   12 + 13 + 20 + 23 + 7 + 22, gapless within each anka,
   + 664 prose, dialogue and stage-direction segments
   1.P1... within each anka), lazy-loaded from
   /assets/books/127f00500dd7ba8c3798.json, with the labelled
   Sanskrit chaya after Prakrit speech in 294 entries.
   Base readings follow the Sanskrit Wikisource
   transcription, cross-checked against T. Ganapati
   Sastri's editio princeps (Trivandrum Sanskrit Series
   No. XX, 1912) and the Bhasa Natak Chakram edition
   (Varanasi, 1986) for structure, numbering, sense and
   variants; no modern commentary or translation
   reproduced, the digitised OCR of both printed
   witnesses too corrupt for letter-by-letter collation,
   and no Ahlborn or GRETIL e-text of this play was
   found — stated plainly in the book source note, not
   presented as a critical edition. Restored from the
   1912 edition's printed pages where the transcription
   drops them: verses 4.15-4.16 with their prose frame
   (the vidyadhara's sword) and the first pada of 5.7.
   Numbering restored where the transcription errs: the
   offstage verse is 2.5, the lotus-pond verse 3.15,
   Kuntibhoja's blessing 6.19. Verse 2.6 is spoken line
   by line through the nurse's Prakrit interjections and
   6.21 is shared between the two kings, each standing
   as one entry with the speaker named per line; the
   bharatavakya 6.22 has no rubric in the witnesses.
   Variants and corrected slips are disclosed in the
   note. Typographic cover only; inside, an honest
   awaited plate rather than a lookalike photograph of
   Avimaraka's night climb or the ring. Improvements
   alongside, section by section: Granthagar — the play
   joins the Bhasa cluster after Dutaghatotkacha and the
   books introduction names it while keeping its live
   count correct after a language switch; Reader — the
   Svapnavasavadatta and Pratijna Yaugandharayana cards
   point across to this fellow Bhasa romance of a hidden
   identity, and every verse entry carries its speaker
   rubric so a verse found by search arrives with its
   speaker; Search — "Avimaraka 3.12" (effort and fate),
   "4.15" (the sword), "6.22" (the bharatavakya) and
   prose references such as "4.P65" jump straight to the
   entry, romance aliases (Kurangi, Kuntibhoja,
   Meghnada, the ring, Narada) find the book, and two
   verses join Popular searches; Home/SEO — meta, Open
   Graph, Twitter and structured-data counts corrected
   to the live shelf (114 granthas, 109 complete) and
   the play named in the description. Downloads and
   pricing need no change: the generic book-style PDF +
   Text download (no HTML) in every site language, with
   auto-detected rupee/dollar pricing and no toggle,
   covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="avimaraka"}).length)return;
  var b=bk("avimaraka","Kavya","अवि","#14424e","Avimaraka","अविमारकम्","अविमारकम्",
   "Complete text — Bhasa's Avimaraka, the six-act romance of a hidden prince. Vishnusena, son of the Sauvira king, lives with his parents in an outcaste settlement under a sage's curse, calling himself Avimaraka — 'Avi's slayer', from the ram-formed demon he killed unarmed as a child. When a rut-maddened elephant charges Princess Kurangi in the garden, he faces the beast and saves her, and the two fall in love; her nurse smuggles him by night into the guarded kanyapura, where he lives a year in secret. Discovered and driven out, he tries to die — but the fire will not burn Agni's son, and on the mountain of his death-leap the vidyadhara Meghnada gives him the ring that makes its wearer invisible on the right finger and visible on the left. He returns by day, unseen, and catches Kurangi at the moment of her own despair under the monsoon clouds. Then Narada descends and untangles all: the curse, the elephant, the magic, and the deeper secret of Avimaraka's birth — Sudarshana's elder son by Agni, given to her sister the Sauvira queen — so the lovers are wed openly and Kurangi's younger sister Sumitra is promised to Jayavarma. All 97 verses with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का अविमारकम्, छह अंकों का छिपे राजकुमार का प्रेम-नाटक। सौवीरराजपुत्र विष्णुसेन ऋषिशाप से माता-पिता सहित अन्त्यज-बस्ती में रहता है और स्वयं को अविमारक कहता है — 'अवि का मारक', उस अविरूपधारी असुर से जिसे उसने बालकपन में अनायुध मारा था। उद्यान में मदान्ध हाथी राजपुत्री कुरङ्गी पर झपटता है तो वह निर्भय सामने आकर उसे बचाता है और दोनों में प्रेम होता है; धात्री उसे रात्रि में रक्षित कन्यापुर में पहुँचाती है, जहाँ वह वर्ष भर गुप्त रहता है। भेद खुलने पर निकाला जाकर वह मरने चलता है — पर अग्नि अपने पुत्र को नहीं जलाती, और मरुत्प्रपात के पर्वत पर विद्याधर मेघनाद उसे वह अङ्गुलीयक देता है जो दक्षिणाङ्गुली में अदृश्य और वाम में प्रकृतिस्थ करती है। वह दिन में अदृश्य लौटकर वर्षा के मेघों तले आत्महत्या को उद्यत कुरङ्गी को थाम लेता है। तब नारद उतरकर सब सुलझाते हैं: शाप, हाथी, माया, और अविमारक के जन्म का गूढ़ रहस्य — अग्नि से सुदर्शना का ज्येष्ठ पुत्र, भगिनी सौवीररानी को दिया गया — प्रेमियों का प्रकट विवाह होता है और कुरङ्गी की कनीयसी बहन सुमित्रा जयवर्मा को वरी जाती है। सब 97 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Dutaghatotkacha */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="dutaghatotkacha"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="abhisheka-nataka"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["avimaraka"]=6;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["avimaraka"]={en:"6 ankas · 97 verses · 761 entries · complete",hi:"6 अंक · 97 श्लोक · 761 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["avimaraka"]="/assets/books/127f00500dd7ba8c3798.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["avimaraka"]="avimaraka avimarakam avimāraka avimārakam bhasa bhāsa kurangi kuraṅgī kuntibhoja vishnusena viṣṇusena sauvira sauviraraja sudarshana sudarśana suchetana sucetanā santushta santuṣṭa vidushaka vidūṣaka narada nārada meghnada meghanāda saudamini saudāminī vidyadhara ring invisibility anguliyaka aṅgulīyaka elephant anjanagiri jayavarma sumitra kashi kāśi curse shvapaka śvapāka agni romance nataka drama play अविमारक अविमारकम् भास कुरङ्गी कुन्तिभोज विष्णुसेन सौवीर सौवीरराज सुदर्शना सुचेतना सन्तुष्ट विदूषक नारद मेघनाद सौदामिनी विद्याधर अङ्गुलीयक अन्तर्धान हाथी अञ्जनगिरि जयवर्मा सुमित्रा काशिराज शाप श्वपाक अग्नि नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["avimaraka"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["avimaraka"]={t:{en:"6 ankas · 97 verses · 761 entries · complete",hi:"6 अंक · 97 श्लोक · 761 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Elephant in the Garden","2 · The Nurse's Embassy","3 · The Night Climb into the Kanyapura","4 · The Ring of Invisibility","5 · Rain over the Palace","6 · Narada Reveals the Secret"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateAv=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="avimaraka")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Avimaraka — original photograph awaited","अविमारकम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>अविमारकम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Avimaraka's night climb or the ring of invisibility is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर अविमारक के रात्रि-आरोहण या अन्तर्धान-अङ्गुलीयक की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateAv(bk2);
   };
  }
  /* Reader: Svapnavasavadatta and Pratijna cards point here */
  try{
   var sv=BOOKS.filter(function(x){return x.id==="svapnavasavadatta"})[0];
   if(sv&&sv.about){
    if(sv.about.en&&sv.about.en.indexOf("Avimaraka")<0)
     sv.about.en+=" Its fellow Bhasa romance, the Avimaraka, stands complete beside it — another hidden identity, a prince living as an outcaste under a curse, won back to his name by Narada.";
    if(sv.about.hi&&sv.about.hi.indexOf("अविमारक")<0)
     sv.about.hi+=" इसका साथी भास-प्रेमनाटक अविमारकम् इसके साथ संपूर्ण है — एक और छिपी पहचान, शाप से अन्त्यज बना राजकुमार, नारद द्वारा अपने नाम को लौटाया गया।";
   }
   var pj=BOOKS.filter(function(x){return x.id==="pratijna-yaugandharayana"})[0];
   if(pj&&pj.about){
    if(pj.about.en&&pj.about.en.indexOf("Avimaraka")<0)
     pj.about.en+=" Bhasa's Avimaraka, complete in this Granthagar, turns the same art of disguise and stratagem to romance — a cursed prince, a guarded princess, and a ring of invisibility.";
    if(pj.about.hi&&pj.about.hi.indexOf("अविमारक")<0)
     pj.about.hi+=" इस ग्रन्थागार में संपूर्ण भास का अविमारकम् छद्म और युक्ति की उसी कला को प्रेम की ओर मोड़ता है — शापित राजकुमार, रक्षित राजपुत्री, और अन्तर्धान की अङ्गुलीयक।";
   }
  }catch(e){}
  /* Search reference-jump across the six ankas:
     "Avimaraka 3.12" (effort and fate), "4.15" (the
     sword), "6.22" (the bharatavakya), prose "4.P65".
     Devanagari digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefAv=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/avimaraka|avimāraka|अविमारक/.test(name)){
      var verses=[12,13,20,23,7,22],prose=[92,100,112,113,87,160];
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch>=1&&ch<=6&&v>=1&&v<=(isP?prose[ch-1]:verses[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("avimaraka",T("Avimaraka","अविमारकम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("avimaraka",ch-1);
         var tries=0,waitAv=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["avimaraka"]){clearInterval(waitAv);upGoRef(ref)}
          else if(tries>60)clearInterval(waitAv)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefAv(raw);
   };
  }
  /* Search: the effort verse and the bharatavakya join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Avimaraka 6.22")<0)
    POPULAR.splice(2,0,"Avimaraka 3.12","Avimaraka 6.22");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Dutaghatotkacha introduction updater */
  function avBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Avimaraka")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Avimaraka — the hidden prince, the guarded princess and the ring of invisibility — is now complete with prose, verse and Prakrit dialogue.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("अविमारक")<0)
      t=t.replace(/\s+$/,"")+" भास का अविमारकम् — छिपा राजकुमार, रक्षित राजपुत्री और अन्तर्धान की अङ्गुलीयक — अब गद्य, श्लोक व प्राकृत संवाद सहित संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  avBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__avLangWrap){
    window.__avLangWrap=1;
    var _applyLangAv=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangAv.apply(this,arguments);
     setTimeout(avBooksDesc,900);setTimeout(avBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeAv=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="avimaraka")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeAv(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();

/* Charudatta complete surviving text — Bhasa's four-anka
   play of the poor merchant's son and Vasantasena, added
   as a new grantha (115 granthas, 110 complete). Complete
   surviving text, stated plainly: four ankas, 608 reader
   entries (202 + 117 + 152 + 137) comprising 55 numbered
   verses (29 + 0 + 19 + 7, gapless within each anka; anka
   2 is entirely Prakrit prose dialogue) and 553 prose,
   dialogue and stage-direction segments (1.P1... within
   each anka), lazy-loaded from /assets/books/8c6b394ca9295fed7033.json,
   with the labelled Sanskrit chaya after Prakrit speech in
   250 entries. The play itself is unfinished: both
   palm-leaf manuscripts behind Ganapati Sastri's edition
   have neither nandi verse nor bharatavakya, and the text
   breaks off at the end of anka 4 as Vasantasena sets out
   through the rising storm to visit Charudatta — nothing
   supplied to complete it, and the Mricchakatika
   continuation is a different, larger play. Base readings
   follow the Sanskrit Wikisource transcription,
   cross-checked against T. Ganapati Sastri's editio
   princeps (Trivandrum Sanskrit Series No. XXXIX, 1914)
   and C. R. Devadhar's edition (Poona Oriental Series
   No. 65, 1939) for structure, numbering, sense and the
   55-verse total, which agrees exactly; no modern
   commentary or translation reproduced, not presented as
   a critical edition. Numbering restored where the
   transcription errs: the Vita's verse misnumbered 21 is
   1.11; a duplicated vidushaka cry stands once; his
   unrubricated line in anka 3 takes his rubric from
   context; slips disclosed in the book note. Typographic
   cover only; inside, an honest awaited plate rather than
   a lookalike photograph of Vasantasena's storm visit.
   Improvements alongside, section by section: Granthagar
   — the play joins the Bhasa cluster after Avimaraka and
   the books introduction names it while keeping its live
   count correct after a language switch; Reader — the
   Mricchakatika and Avimaraka cards point across to this
   earlier, unfinished telling of Charudatta and
   Vasantasena, and every verse entry carries its speaker
   rubric so a verse found by search arrives with its
   speaker; Search — "Charudatta 1.5" (friendships loosen),
   "3.19" (the price of trust), "4.7" (the last verse
   before the break) and prose references such as "2.P40"
   jump straight to the entry, aliases (Vasantasena,
   Maitreya, Shakara, Sajjalaka, Madanika, Samvahaka, the
   deposit, the burglary) find the book, and two verses
   join Popular searches; Home/SEO — meta, Open Graph,
   Twitter and structured-data counts corrected to the
   live shelf (115 granthas, 110 complete) and the play
   named in the description. Downloads and pricing need
   no change: the generic book-style PDF + Text download
   (no HTML) in every site language, with auto-detected
   rupee/dollar pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="charudatta"}).length)return;
  var b=bk("charudatta","Kavya","चा","#5b2a3a","Charudatta","चारुदत्तम्","चारुदत्तम्",
   "Complete surviving text — Bhasa's Charudatta, the unfinished four-act play of the poor merchant's son and the courtesan Vasantasena, the seed of Shudraka's Mricchakatika. Charudatta, ruined by his own generosity, laments that wealth may return but friendships loosen in poverty. Fleeing the king's brother-in-law Shakara through the dark streets, Vasantasena takes refuge in his house and leaves her ornaments with him as a deposit. A ruined masseur who once served Charudatta begs her protection, and she pays his gambling debt in Charudatta's name. Then the burglar Sajjalaka cuts through the wall and steals the deposited ornaments from the sleeping Maitreya; Charudatta, fearing no one will believe a poor man's word, sends Vasantasena his wife's pearl necklace as the price not of the gold but of her trust. Sajjalaka, meaning to buy his beloved Madanika's freedom, brings the ornaments to Vasantasena's house, where she overhears, frees Madanika as his bride, and sets out through a rising storm to visit Charudatta — and there the surviving text breaks off, with no conclusion and no bharatavakya. All 55 verses of the four surviving ankas with the full prose and Prakrit dialogue and its Sanskrit chaya; nothing has been supplied to complete the play.",
   "संपूर्ण उपलब्ध पाठ — भास का चारुदत्तम्, दरिद्र सार्थवाहपुत्र और गणिका वसन्तसेना का अधूरा चार-अंकीय नाटक, शूद्रक के मृच्छकटिकम् का बीज। अपनी ही उदारता से निर्धन चारुदत्त विलाप करता है कि धन लौट सकता है, पर दारिद्र्य में सौहृद शिथिल हो जाते हैं। राजश्याल शकार से अन्धेरी गलियों में भागती वसन्तसेना उसके घर शरण लेती है और अपने अलङ्कार उसके पास न्यास रख जाती है। कभी चारुदत्त की सेवा करने वाला निर्धन संवाहक उसकी शरण माँगता है, और वह चारुदत्त के नाम से उसका द्यूत-ऋण चुकाती है। फिर चोर सज्जलक भित्ति काटकर सोते मैत्रेय से न्यास के अलङ्कार चुरा लेता है; चारुदत्त, इस भय से कि दरिद्र की बात पर कोई श्रद्धा नहीं करेगा, वसन्तसेना को पत्नी की मुक्तावली भेजता है — मूल्य सुवर्ण का नहीं, उसके विश्वास का। सज्जलक, प्रिया मदनिका की मुक्ति खरीदने के अभिप्राय से, अलङ्कार वसन्तसेना के घर लाता है, जहाँ वह सुन लेती है, मदनिका को उसकी वधू रूप में स्वतन्त्र करती है, और उठते दुर्दिन में चारुदत्त के अभिसार को निकलती है — और वहीं उपलब्ध पाठ टूट जाता है, न उपसंहार, न भरतवाक्य। चारों उपलब्ध अंकों के सब 55 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित; नाटक को पूर्ण करने हेतु कुछ नहीं जोड़ा गया।",
   [],1);
  /* Bhasa cluster: sit after the Avimaraka */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="avimaraka"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="dutaghatotkacha"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["charudatta"]=4;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["charudatta"]={en:"4 ankas · 55 verses · 608 entries · complete surviving text",hi:"4 अंक · 55 श्लोक · 608 प्रविष्टियाँ · संपूर्ण उपलब्ध पाठ"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["charudatta"]="/assets/books/8c6b394ca9295fed7033.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["charudatta"]="charudatta charudattam cārudatta cārudattam daridra-charudatta bhasa bhāsa vasantasena vasantasenā maitreya shakara śakāra samsthanaka saṃsthānaka vita viṭa sajjalaka madanika madanikā samvahaka saṃvāhaka radanika radanikā brahmani brāhmaṇī ujjayini ujjayinī deposit nyasa nyāsa burglary burglar ornaments necklace muktavali muktāvalī storm abhisarika abhisārikā unfinished fragment nataka drama play चारुदत्त चारुदत्तम् दरिद्रचारुदत्त भास वसन्तसेना मैत्रेय शकार संस्थानक विट सज्जलक मदनिका संवाहक रदनिका ब्राह्मणी उज्जयिनी न्यास अलङ्कार मुक्तावली सन्धिच्छेद चोर अभिसारिका अधूरा नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["charudatta"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["charudatta"]={t:{en:"4 ankas · 55 verses · 608 entries · complete surviving text",hi:"4 अंक · 55 श्लोक · 608 प्रविष्टियाँ · संपूर्ण उपलब्ध पाठ"},
    items:["1 · The Deposit of the Ornaments","2 · The Masseur and the Elephant","3 · The Burglary","4 · The Ornaments Return, and the Play Breaks Off"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateCh=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="charudatta")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Charudatta — original photograph awaited","चारुदत्तम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>चारुदत्तम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Vasantasena's storm visit or the deposited ornaments is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर वसन्तसेना के दुर्दिन-अभिसार या न्यास-अलङ्कारों की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateCh(bk2);
   };
  }
  /* Reader: Mricchakatika and Avimaraka cards point here */
  try{
   var mr=BOOKS.filter(function(x){return x.id==="mricchakatika"})[0];
   if(mr&&mr.about){
    if(mr.about.en&&mr.about.en.indexOf("Bhasa's Charudatta")<0)
     mr.about.en+=" Bhasa's Charudatta, complete as it survives in this Granthagar, tells the first part of this same story — the deposit, the burglary and the necklace — and breaks off as Vasantasena sets out through the storm.";
    if(mr.about.hi&&mr.about.hi.indexOf("भास का चारुदत्तम्")<0)
     mr.about.hi+=" भास का चारुदत्तम्, जैसा उपलब्ध है वैसा इस ग्रन्थागार में संपूर्ण, इसी कथा का प्रथम भाग कहता है — न्यास, सन्धिच्छेद और मुक्तावली — और वसन्तसेना के दुर्दिन-अभिसार पर टूट जाता है।";
   }
   var av=BOOKS.filter(function(x){return x.id==="avimaraka"})[0];
   if(av&&av.about){
    if(av.about.en&&av.about.en.indexOf("Charudatta")<0)
     av.about.en+=" Its fellow Bhasa play, the Charudatta, stands beside it complete as it survives — four ankas that break off mid-story, the seed of the Mricchakatika.";
    if(av.about.hi&&av.about.hi.indexOf("चारुदत्तम्")<0)
     av.about.hi+=" इसका साथी भास-नाटक चारुदत्तम्, जैसा उपलब्ध है वैसा इसके साथ है — कथा के मध्य टूटते चार अंक, मृच्छकटिकम् का बीज।";
   }
  }catch(e){}
  /* Search reference-jump across the four ankas:
     "Charudatta 1.5" (friendships loosen), "3.19" (the
     price of trust), "4.7" (the last surviving verse),
     prose "2.P40". Anka 2 has no verses, prose only.
     Devanagari digits accepted through latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefCh=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/charudatta|carudatta|cārudatta|चारुदत्त/.test(name)){
      var verses=[29,0,19,7],prose=[173,117,133,130];
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch>=1&&ch<=4&&v>=1&&v<=(isP?prose[ch-1]:verses[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("charudatta",T("Charudatta","चारुदत्तम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("charudatta",ch-1);
         var tries=0,waitCh=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["charudatta"]){clearInterval(waitCh);upGoRef(ref)}
          else if(tries>60)clearInterval(waitCh)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefCh(raw);
   };
  }
  /* Search: the poverty verse and the price of trust join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Charudatta 3.19")<0)
    POPULAR.splice(2,0,"Charudatta 1.5","Charudatta 3.19");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Avimaraka introduction updater */
  function chBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Charudatta")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Charudatta — the poor merchant's son, Vasantasena and the deposited ornaments — is now complete as it survives, breaking off as she sets out through the storm.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("चारुदत्तम्")<0)
      t=t.replace(/\s+$/,"")+" भास का चारुदत्तम् — दरिद्र सार्थवाहपुत्र, वसन्तसेना और न्यास के अलङ्कार — अब जैसा उपलब्ध है वैसा संपूर्ण है, उसके दुर्दिन-अभिसार पर टूटता हुआ।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  chBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__chLangWrap){
    window.__chLangWrap=1;
    var _applyLangCh=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangCh.apply(this,arguments);
     setTimeout(chBooksDesc,900);setTimeout(chBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeCh=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="charudatta")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण उपलब्ध पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete surviving text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeCh(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Pratima Nataka complete — Bhasa's seven-anka Rama play,
   added as a new grantha (116 granthas, 111 complete).
   Complete text: seven ankas, 789 reader entries
   (169 + 83 + 125 + 116 + 92 + 117 + 87) comprising 157
   numbered verses (31 + 21 + 24 + 28 + 22 + 16 + 15,
   gapless within each anka) and 632 prose, dialogue and
   stage-direction segments (1.P1... within each anka),
   lazy-loaded from /assets/books/8caeec78fd35f0e34aff.json, with
   the labelled Sanskrit chaya after Prakrit speech in 204
   entries. Base readings follow the Sanskrit Wikisource
   transcription, cross-checked against Saradaranjan Ray's
   edition (edited by Kumudranjan Ray, Calcutta, 1942),
   which itself consulted Ganapati Sastri, Kale and
   Paranjape, for structure, numbering, sense and the
   restorations; no modern commentary or translation
   reproduced, not presented as a critical edition.
   Restored where the transcription omits, each verified
   against the printed edition: verse 1.12, Sita's entrance
   speech and the Sita-Bharata exchange with Sumantra's
   4.15 in anka 4 (Rama's embrace verse is 4.16, its
   repetition 7.7, not 17), Sita's speech after 5.5, the
   completion of 5.15, and two entrance directions in
   anka 1; slips disclosed in the book note. Typographic
   cover only; inside, an honest awaited plate rather than
   a lookalike photograph of Bharata before Dasharatha's
   statue. Improvements alongside, section by section:
   Granthagar — the play joins the Bhasa cluster after
   Charudatta and the books introduction names it while
   keeping its live count correct after a language switch;
   Reader — the Abhisheka Nataka and Ramayana cards point
   across to this telling, with the statue house, the
   padukas and Kaikeyi's vindication, and every verse
   entry carries its speaker rubric so a verse found by
   search arrives with its speaker; Search — "Pratima
   Nataka 3.8" (why do you not ask about Dasharatha's
   statue), "3.24" (Ayodhya is where Raghava is), "4.25"
   (the padukas) and prose references such as "3.P71"
   jump straight to the entry, aliases (pratima-griha,
   Devakulika, Avadatika, Sudhakara, Nandilaka, the
   padukas) find the book, and two verses join Popular
   searches; Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf
   (116 granthas, 111 complete) and the play named in the
   description. Downloads and pricing need no change: the
   generic book-style PDF + Text download (no HTML) in
   every site language, with auto-detected rupee/dollar
   pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="pratima-nataka"}).length)return;
  var b=bk("pratima-nataka","Kavya","प्र","#4a2c1a","Pratima Nataka","प्रतिमानाटकम्","प्रतिमानाटकम्",
   "Complete text — Bhasa's Pratima Nataka, the seven-act Rama play named for the statue house. Rama's coronation is stopped at Kaikeyi's word and he goes to the forest with Sita and Lakshmana, unmoved where they burn. Dasharatha dies of grief. Bharata, returning, learns everything at once in the pratima-griha, among the statues of Dilipa, Raghu, Aja and Dasharatha, when the keeper asks why he does not ask about his father's statue. He rebukes Kaikeyi, refuses the throne — Ayodhya is where Raghava is — meets Rama at Chitrakuta and takes back his sandals to serve until he returns. Ravana, disguised as a wandering ascetic, draws Rama away with a golden deer and steals Sita during the shraddha preparations. At last Kaikeyi is vindicated: Dasharatha lay under a curse to die of grief for a son, and she, meaning to ask fourteen days of exile, let slip fourteen years. Rama returns victorious, is anointed before the assembled family, and the bharatavakya blesses the king joined with Lakshmi as Rama is joined with Janaki. All 157 verses of the seven ankas with the full prose and Prakrit dialogue and its Sanskrit chaya.",
   "संपूर्ण पाठ — भास का प्रतिमानाटकम्, प्रतिमागृह पर नामित सात-अंकीय राम-नाटक। कैकेयी के वचन से राम का अभिषेक रुकता है और वे सीता-लक्ष्मण सहित वन जाते हैं, जहाँ वे जलते हैं वहाँ अविचल। दशरथ शोक से देहान्त को प्राप्त होते हैं। लौटा भरत प्रतिमागृह में, दिलीप, रघु, अज और दशरथ की प्रतिमाओं के बीच, सब एक साथ जानता है, जब रक्षक पूछता है कि वह पिता की प्रतिमा के विषय में क्यों नहीं पूछता। वह कैकेयी को फटकारता है, सिंहासन अस्वीकार करता है — अयोध्या वहीं है जहाँ राघव है — चित्रकूट में राम से मिलता है और उनके लौटने तक सेवा हेतु पादुकाएँ ले जाता है। परिव्राजक-वेषधारी रावण सुवर्ण-मृग से राम को दूर ले जाकर श्राद्ध-तैयारी के बीच सीता को हर लेता है। अन्त में कैकेयी निर्दोष सिद्ध होती है: दशरथ पुत्र-शोक से मरने के शाप तले थे, और उसने चौदह दिन का वनवास माँगना चाहा था, पर मुख से चौदह वर्ष निकल गए। राम विजयी लौटते हैं, समस्त परिवार के सामने अभिषिक्त होते हैं, और भरतवाक्य लक्ष्मी-युक्त राजा को आशीर्वाद देता है जैसे राम जानकी से मिले। सातों अंकों के सब 157 श्लोक, सम्पूर्ण गद्य व प्राकृत संवाद और उसकी संस्कृत छाया सहित।",
   [],1);
  /* Bhasa cluster: sit after the Charudatta */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="charudatta"){mi=i;break}
  if(mi<0)for(var j=0;j<BOOKS.length;j++)if(BOOKS[j].id==="avimaraka"){mi=j;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["pratima-nataka"]=7;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["pratima-nataka"]={en:"7 ankas · 157 verses · 789 entries · complete",hi:"7 अंक · 157 श्लोक · 789 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["pratima-nataka"]="/assets/books/8caeec78fd35f0e34aff.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["pratima-nataka"]="pratima pratima-nataka pratimanataka pratimā pratimānāṭaka pratimānāṭakam bhasa bhāsa rama rāma sita sītā bharata lakshmana lakṣmaṇa dasharatha daśaratha kaikeyi kausalya sumitra sumantra ravana rāvaṇa pratima-griha pratimagriha statue-house statue house paduka pādukā padukas devakulika sudhakara avadatika nandilaka shatrughna śatrughna ramayana rāmāyaṇa nataka drama play प्रतिमा प्रतिमानाटक प्रतिमानाटकम् भास राम सीता भरत लक्ष्मण दशरथ कैकेयी कौसल्या सुमित्रा सुमन्त्र रावण प्रतिमागृह पादुका देवकुलिक सुधाकार अवदातिका नन्दिलक शत्रुघ्न रामायण नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["pratima-nataka"]={en:"Bhasa (attributed)",hi:"भास (आरोपित)"};
  if(typeof STRUCT!=="undefined")
   STRUCT["pratima-nataka"]={t:{en:"7 ankas · 157 verses · 789 entries · complete",hi:"7 अंक · 157 श्लोक · 789 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Interrupted Coronation","2 · Dasharatha's Death","3 · The Statue House","4 · Bharata Meets Rama","5 · Ravana the False Ascetic","6 · Kaikeyi's Secret","7 · The Return and Coronation"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlatePr=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="pratima-nataka")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Pratima Nataka — original photograph awaited","प्रतिमानाटकम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>प्रतिमानाटकम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Bharata before Dasharatha's statue in the pratima-griha is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर प्रतिमागृह में दशरथ की प्रतिमा के सामने भरत की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlatePr(bk2);
   };
  }
  /* Reader: Abhisheka Nataka and Ramayana cards point here */
  try{
   var ab=BOOKS.filter(function(x){return x.id==="abhisheka-nataka"})[0];
   if(ab&&ab.about){
    if(ab.about.en&&ab.about.en.indexOf("Pratima Nataka")<0)
     ab.about.en+=" Its fellow Bhasa Rama play, the Pratima Nataka, stands beside it complete — the interrupted coronation, the statue house where Bharata learns the truth, the padukas, and Kaikeyi vindicated.";
    if(ab.about.hi&&ab.about.hi.indexOf("प्रतिमानाटकम्")<0)
     ab.about.hi+=" इसका साथी भास का राम-नाटक प्रतिमानाटकम् इसके साथ संपूर्ण है — रुका अभिषेक, प्रतिमागृह जहाँ भरत सत्य जानता है, पादुकाएँ, और निर्दोष सिद्ध कैकेयी।";
   }
   var rm=BOOKS.filter(function(x){return x.id==="ramayana"})[0];
   if(rm&&rm.about){
    if(rm.about.en&&rm.about.en.indexOf("Pratima Nataka")<0)
     rm.about.en+=" Bhasa's Pratima Nataka, complete in this Granthagar, retells the story for the stage — Bharata discovering his father's death among the statues, and Kaikeyi at last vindicated.";
    if(rm.about.hi&&rm.about.hi.indexOf("प्रतिमानाटकम्")<0)
     rm.about.hi+=" भास का प्रतिमानाटकम्, इस ग्रन्थागार में संपूर्ण, कथा को रंगमञ्च हेतु पुनः कहता है — प्रतिमाओं के बीच पिता का देहान्त जानता भरत, और अन्त में निर्दोष सिद्ध कैकेयी।";
   }
  }catch(e){}
  /* Search reference-jump across the seven ankas:
     "Pratima Nataka 3.8" (Dasharatha's statue), "3.24"
     (Ayodhya is where Raghava is), "4.25" (the padukas),
     prose "3.P71". Devanagari digits accepted through
     latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefPr=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/pratima|pratimā|प्रतिमा/.test(name)){
      var verses=[31,21,24,28,22,16,15],prose=[138,62,101,88,70,101,72];
      var ch=+m[2],isP=!!m[3],v=+m[4];
      if(ch>=1&&ch<=7&&v>=1&&v<=(isP?prose[ch-1]:verses[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("pratima-nataka",T("Pratima Nataka","प्रतिमानाटकम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhasa","भास"),
        function(){openBook("pratima-nataka",ch-1);
         var tries=0,waitPr=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["pratima-nataka"]){clearInterval(waitPr);upGoRef(ref)}
          else if(tries>60)clearInterval(waitPr)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefPr(raw);
   };
  }
  /* Search: the statue verse and Ayodhya verse join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Pratima Nataka 3.8")<0)
    POPULAR.splice(2,0,"Pratima Nataka 3.8","Pratima Nataka 3.24");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Charudatta introduction updater */
  function prBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Pratima Nataka")<0)
      t=t.replace(/\s+$/,"")+" Bhasa's Pratima Nataka — Bharata before Dasharatha's statue, the padukas, and Kaikeyi vindicated — is now complete.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("प्रतिमानाटकम्")<0)
      t=t.replace(/\s+$/,"")+" भास का प्रतिमानाटकम् — दशरथ की प्रतिमा के सामने भरत, पादुकाएँ, और निर्दोष सिद्ध कैकेयी — अब संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  prBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__prLangWrap){
    window.__prLangWrap=1;
    var _applyLangPr=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangPr.apply(this,arguments);
     setTimeout(prBooksDesc,900);setTimeout(prBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgePr=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="pratima-nataka")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgePr(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
/* Mahaviracharita complete — Bhavabhuti's seven-anka heroic
   Rama play, added as a new grantha (117 granthas, 112
   complete). Bhavabhuti's text is common to all manuscripts
   only to Anka 5 verse 46; the southern completion,
   attributed by tradition to Subrahmanya (disputed), is the
   main text here, and the northern vulgate completion,
   associated in some tradition with Vinayaka (disputed), is
   appended with N-refs, so seven ankas with two endings,
   not ten ankas. 757 reader entries in ten sections
   (95 + 88 + 61 + 97 + 79 + 51 + 34 + 32 + 100 + 120):
   437 numbered entries carrying 438 verse instances
   (southern 62+50+48+60+55+19+21 = 315, northern
   18+63+42 = 123; 5.46 in both endings, Anka 4 verse 44
   quoted inside entry 4.45) and 320 prose, Prakrit-dialogue
   and stage-direction entries. A numbered entry carries
   the prose leading to its verse with the verse, following
   the digitisation's passages. Base: the Pramana
   digitisation of the Nirnay Sagar edition (Ratnam Aiyar,
   Rangachariar, revised by Panshikar) with Viraraghava's
   commentary, commentary and commentator colophons not
   reproduced, cross-checked against that 1926 edition and
   Todar Mall's 1928 critical edition for numbering and
   recension history; not a critical edition. Verse-number
   slips corrected (2.59 to 2.49; 5.34-2/5.35 to 5.35/5.36),
   southern 5.54 kept dotted as in the edition, Prakrit
   kept as spoken and the footnote chaya reproduced only
   where present in the base (2.11), never reconstructed.
   Typographic cover only; inside, an honest awaited plate
   rather than a lookalike photograph. Improvements
   alongside, section by section: Granthagar — the play
   joins the Bhavabhuti cluster after Uttararamacharita and
   the books introduction names it while keeping its live
   count correct after a language switch; Reader — the
   Uttararamacharita and Ramayana cards point across to
   this heroic telling; Search — "Mahaviracharita 1.2"
   (the heroic speech), "5.46" (where Bhavabhuti's common
   text ends), "N6.1" (Malyavan's withered design),
   "N7.42" (the northern bharatavakya) and prose
   references such as "1.P1" jump straight to the entry,
   aliases (Malyavan, Sarvamaya, Shurpanakha, Parashurama,
   the southern and northern completions) find the book,
   and two verses join Popular searches; Home/SEO — meta,
   Open Graph, Twitter and structured-data counts corrected
   to the live shelf (117 granthas, 112 complete) and the
   play named in the description. Downloads and pricing
   need no change: the generic book-style PDF + Text
   download (no HTML) in every site language, with
   auto-detected rupee/dollar pricing and no toggle,
   covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="mahaviracharita"}).length)return;
  var b=bk("mahaviracharita","Kavya","वीर","#5a2d16","Mahaviracharita","महावीरचरितम्","महावीरचरितम्",
   "Complete text — Bhavabhuti's Mahaviracharita, the heroic Rama play. At Vishvamitra's Siddhashrama Rama kills Tataka, receives the divine weapons and breaks Shiva's bow, winning Sita; Ravana's envoy Sarvamaya, refused her, sets Malyavan plotting. Malyavan turns Parashurama against Rama for the broken bow, and the elders of Mithila barely hold the two apart before Rama faces him and wins his blessing. Then Shurpanakha, possessing Manthara, forges Kaikeyi's letter and sends Rama to Dandaka for fourteen years. In the forest Sita is stolen, Jatayu falls, and Vali, bound by his promise to Malyavan yet revering Rama, comes to meet him. Bhavabhuti's text, common to all manuscripts, ends at that meeting (5.46); the southern completion given here makes Vali a cursed deer released by Rama's arrow, gives Rama Agastya's divine sight of Ravana's council, and crowns him before Indra and Dasharatha, while the northern completion appended after it fights the fair duel, the war for Lanka, and the return by Pushpaka. All 315 southern verses with the 123 northern, prose and Prakrit dialogue included.",
   "संपूर्ण पाठ — भवभूति का महावीरचरितम्, वीररस-प्रधान राम-नाटक। विश्वामित्र के सिद्धाश्रम में राम ताटका को मारते हैं, दिव्यास्त्र पाते हैं और शिव का धनुष तोड़कर सीता को जीतते हैं; सीता से वञ्चित रावण का दूत सर्वमय माल्यवान् को षड्यन्त्र में लगाता है। माल्यवान् टूटे धनुष के कारण परशुराम को राम के विरुद्ध करता है, और मिथिला के गुरुजन दोनों को कठिनाई से रोके रहते हैं, फिर राम उनका सामना कर आशीर्वाद पाते हैं। तब मन्थरा में आविष्ट शूर्पणखा कैकेयी का जाली पत्र बनाकर राम को चौदह वर्ष हेतु दण्डक भेजती है। वन में सीता हर ली जाती हैं, जटायु गिरता है, और माल्यवान् से प्रतिज्ञाबद्ध फिर भी राम के प्रति श्रद्धावान् वाली उनसे मिलने आता है। सब पाण्डुलिपियों में समान भवभूति का पाठ उसी भेंट पर समाप्त होता है (5.46); यहाँ दी गई दक्षिणी पूर्ति वाली को शापग्रस्त मृग बनाती है जो राम के बाण से मुक्त होता है, राम को अगस्त्य का दिव्यचक्षु देकर रावण की सभा दिखाती है, और इन्द्र-दशरथ के सामने उनका अभिषेक करती है, जबकि उसके बाद परिशिष्ट उत्तरी पूर्ति धर्मयुद्ध, लङ्का का युद्ध और पुष्पक से प्रत्यागमन दिखाती है। दक्षिणी 315 श्लोक, उत्तरी 123 सहित, गद्य व प्राकृत संवाद समेत।",
   [],1);
  /* Bhavabhuti cluster: sit after the Uttararamacharita */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="uttararamacharita"){mi=i;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["mahaviracharita"]=10;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["mahaviracharita"]={en:"7 ankas (southern completion) + northern appendix · 315 + 123 verses · 757 entries · complete",hi:"7 अंक (दक्षिणी पूर्ति) + उत्तरी परिशिष्ट · 315 + 123 श्लोक · 757 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["mahaviracharita"]="/assets/books/b5246e4d85f2cdca13be.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["mahaviracharita"]="mahaviracharita mahaviracarita mahavira charita mahāvīracarita mahāvīracaritam bhavabhuti bhavabhūti rama rāma sita sītā lakshmana lakṣmaṇa vishvamitra viśvāmitra kushadhvaja kuśadhvaja sarvamaya tataka tāṭakā maricha mārīca subahu subāhu malyavan mālyavān shurpanakha śūrpaṇakhā parashurama paraśurāma jamadagnya jāmadagnya janaka dasharatha daśaratha vasishtha vasiṣṭha shatananda śatānanda manthara mantharā kaikeyi bharata jatayu jaṭāyu sampati saṃpāti shramana śramaṇā kabandha danu vali vālī sugriva sugrīva vibhishana vibhīṣaṇa hanuman hanūmān ravana rāvaṇa mandodari mandodarī trijata trijaṭā angada aṅgada lanka laṅkā alaka alakā agastya subrahmanya vinayaka southern completion northern completion viraraghava vīrarāghava nataka drama play महावीरचरित महावीरचरितम् भवभूति राम सीता लक्ष्मण विश्वामित्र कुशध्वज सर्वमय ताटका मारीच सुबाहु माल्यवान् शूर्पणखा परशुराम जामदग्न्य जनक दशरथ वसिष्ठ शतानन्द मन्थरा कैकेयी भरत जटायु सम्पाति श्रमणा कबंध दनु वाली सुग्रीव विभीषण हनुमान् रावण मन्दोदरी त्रिजटा अङ्गद लङ्का अलका अगस्त्य सुब्रह्मण्य विनायक दक्षिणी पूर्ति उत्तरी पूर्ति वीरराघव नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["mahaviracharita"]={en:"Bhavabhuti; southern completion attributed to Subrahmanya, northern appended",hi:"भवभूति; दक्षिणी पूर्ति सुब्रह्मण्य को आरोपित, उत्तरी परिशिष्ट"};
  if(typeof STRUCT!=="undefined")
   STRUCT["mahaviracharita"]={t:{en:"7 ankas (southern completion) + northern appendix · 315 + 123 verses · 757 entries · complete",hi:"7 अंक (दक्षिणी पूर्ति) + उत्तरी परिशिष्ट · 315 + 123 श्लोक · 757 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Bow of Shiva","2 · Parashurama in Mithila","3 · The Elders Confront Parashurama","4 · Malyavan's Plot and the Exile","5 · The Forest, Sita Stolen, Vali Approaches","6 · Southern: Vali the Deer and Agastya's Divine Sight","7 · Southern: Indra and Dasharatha Witness the Coronation","Appendix N5 · Northern: The Fair Duel with Vali","Appendix N6 · Northern: Malyavan, Mandodari and the War","Appendix N7 · Northern: Lanka and Alaka, the Return and Coronation"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateMv=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="mahaviracharita")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Mahaviracharita — original photograph awaited","महावीरचरितम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>महावीरचरितम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Rama breaking Shiva's bow at Siddhashrama is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर सिद्धाश्रम में राम द्वारा शिवधनुर्भङ्ग की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateMv(bk2);
   };
  }
  /* Reader: Uttararamacharita and Ramayana cards point here */
  try{
   var uc=BOOKS.filter(function(x){return x.id==="uttararamacharita"})[0];
   if(uc&&uc.about){
    if(uc.about.en&&uc.about.en.indexOf("Mahaviracharita")<0)
     uc.about.en+=" Bhavabhuti's earlier heroic Rama play, the Mahaviracharita, stands beside it complete — the bow of Shiva, Parashurama in Mithila, Malyavan's plot, and both the southern and northern completions after Vali.";
    if(uc.about.hi&&uc.about.hi.indexOf("महावीरचरितम्")<0)
     uc.about.hi+=" भवभूति का पूर्ववर्ती वीररस-प्रधान राम-नाटक महावीरचरितम् इसके साथ संपूर्ण है — शिवधनुष, मिथिला में परशुराम, माल्यवान् का षड्यन्त्र, और वाली के बाद दक्षिणी व उत्तरी दोनों पूर्तियाँ।";
   }
   var rm=BOOKS.filter(function(x){return x.id==="ramayana"})[0];
   if(rm&&rm.about){
    if(rm.about.en&&rm.about.en.indexOf("Mahaviracharita")<0)
     rm.about.en+=" Bhavabhuti's Mahaviracharita, complete in this Granthagar, retells the story as heroic drama — Malyavan engineering the exile, Parashurama confronting Rama in Mithila, and two endings, southern and northern, after Vali.";
    if(rm.about.hi&&rm.about.hi.indexOf("महावीरचरितम्")<0)
     rm.about.hi+=" भवभूति का महावीरचरितम्, इस ग्रन्थागार में संपूर्ण, कथा को वीर-नाटक रूप में पुनः कहता है — वनवास रचता माल्यवान्, मिथिला में राम से भिड़ते परशुराम, और वाली के बाद दक्षिणी व उत्तरी दो समापन।";
   }
  }catch(e){}
  /* Search reference-jump: southern "Mahaviracharita 1.2",
     "5.46", prose "1.P1"; northern "N6.1", "N7.42",
     prose "N6.P1". Devanagari digits accepted through
     latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefMv=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+([Nn])?(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/mahavira|mahāvīra|महावीर/.test(name)){
      var north=!!m[2],ch=+m[3],isP=!!m[4],v=+m[5];
      var verses,prose,sec;
      if(north){
       if(ch===5){verses=[46,63];prose=14;sec=8}
       else if(ch===6){verses=[1,63];prose=37;sec=9}
       else if(ch===7){verses=[1,42];prose=78;sec=10}
       else return null;
      }else{
       var vs=[62,50,48,60,55,19,21],ps=[33,38,13,38,24,32,13];
       if(ch<1||ch>7)return null;
       verses=[1,vs[ch-1]];prose=ps[ch-1];sec=ch;
      }
      if(isP?(v>=1&&v<=prose):(v>=verses[0]&&v<=verses[1])){
       var ref=(north?"N":"")+ch+"."+(isP?"P":"")+v;
       return verseEntry("mahaviracharita",T("Mahaviracharita","महावीरचरितम्"),sec,(north?"N":"")+(isP?"P":"")+v,
        (north?T("Northern appendix, Anka ","उत्तरी परिशिष्ट, अंक "):T("Anka ","अंक "))+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhavabhuti","भवभूति"),
        function(){openBook("mahaviracharita",sec-1);
         var tries=0,waitMv=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["mahaviracharita"]){clearInterval(waitMv);upGoRef(ref)}
          else if(tries>60)clearInterval(waitMv)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefMv(raw);
   };
  }
  /* Search: the heroic speech and the common-text end join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Mahaviracharita 1.2")<0)
    POPULAR.splice(2,0,"Mahaviracharita 1.2","Mahaviracharita 5.46");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Pratima introduction updater */
  function mvBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Mahaviracharita")<0)
      t=t.replace(/\s+$/,"")+" Bhavabhuti's Mahaviracharita — the bow of Shiva, Parashurama in Mithila, Malyavan's plot, and both completions after Vali — is now complete.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("महावीरचरितम्")<0)
      t=t.replace(/\s+$/,"")+" भवभूति का महावीरचरितम् — शिवधनुष, मिथिला में परशुराम, माल्यवान् का षड्यन्त्र, और वाली के बाद दोनों पूर्तियाँ — अब संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  mvBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__mvLangWrap){
    window.__mvLangWrap=1;
    var _applyLangMv=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangMv.apply(this,arguments);
     setTimeout(mvBooksDesc,900);setTimeout(mvBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeMv=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="mahaviracharita")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण दक्षिणी पाठ + उत्तरी पूर्ति · गद्य, श्लोक व प्राकृत संवाद · अंक-सार अर्थ":"✓ Complete southern text + northern completion · prose, verse & Prakrit dialogue · anka-summary meaning")+"</span>";
    return _bookBadgeMv(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();

/* Malatimadhava complete — Bhavabhuti's ten-anka prakarana,
   added as a new grantha (118 granthas, 113 complete),
   completing his trio beside Uttararamacharita and
   Mahaviracharita. 941 reader entries in ten ankas
   (142 + 99 + 78 + 67 + 65 + 114 + 78 + 83 + 121 + 94):
   238 numbered verses (44+13+18+10+34+20+5+14+55+25),
   gapless in each anka, and 703 prose, Prakrit-dialogue
   and stage-direction entries. Base: the complete
   Devanagari transcription at transliteral.org (source
   edition unnamed there, none invented), numbering in
   the Nirnay Sagar tradition checked against the 1926
   printed scan (ye nama 1.8, ete ketakasunah 9.43);
   Kale / Devadhar-Suru numbering differs in Ankas 1
   and 9 and is disclosed in the book note. Prakrit kept
   as spoken; Sanskrit chaya merged from Devadhar and
   Suru (1935) and labelled on 305 entries, never
   reconstructed where that edition abbreviates; its
   Anka 5 omission (verses 11-18) is complete in the
   base. Bharatavakya santah santu nirantaram as 10.25
   with the shivamastu variant labelled inside the
   entry. Only obvious transcription slips corrected
   where grammar, metre and witnesses agree; not a
   critical edition, no modern commentary or translation
   reproduced. Typographic cover only; inside, an honest
   awaited plate rather than a lookalike photograph.
   Improvements alongside, section by section:
   Granthagar — the play joins the Bhavabhuti cluster
   after Mahaviracharita and the books introduction names
   it while keeping its live count correct after a
   language switch; Reader — the Mahaviracharita and
   Uttararamacharita cards point across to this
   prakarana, completing the trio; Search —
   "Malatimadhava 1.8" (ye nama kecid iha nah), "6.18"
   (preyo mitram), "9.12" (dalati hridayam), "10.25"
   (the bharatavakya) and prose references such as
   "2.P35" jump straight to the entry, aliases
   (Kamandaki, Makaranda, Madayantika, Kapalakundala,
   Saudamini, Padmavati, prakarana, chorikavivaha) find
   the book, and two verses join Popular searches;
   Home/SEO — meta, Open Graph, Twitter and
   structured-data counts corrected to the live shelf
   (118 granthas, 113 complete) and the play named in
   the descriptions. Downloads and pricing need no
   change: the generic book-style PDF + Text download
   (no HTML) in every site language, with auto-detected
   rupee/dollar pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="malatimadhava"}).length)return;
  var b=bk("malatimadhava","Kavya","माल","#6b2237","Malatimadhava","मालतीमाधवम्","मालतीमाधवम्",
   "Complete text — Bhavabhuti's Malatimadhava, the ten-anka prakarana of invented story set in Padmavati. Malati, daughter of the minister Bhurivasu, and Madhava, son of Devarata of Vidarbha, are pledged to each other by their fathers' student-days vow, but the king would marry her to his favourite Nandana. The Buddhist nun Kamandaki, friend of the house, contrives their first sight, the exchange of portraits and the bakula garland, and a meeting in the Shiva-temple garden, where Makaranda saves Nandana's sister Madayantika from a tiger and wins her heart. When the king formally gives Malati to Nandana, Madhava in despair offers his flesh in the cremation ground and there rescues Malati from the Kapalika Aghoraghanta, who would sacrifice her to Karala. On the wedding day Kamandaki weds the lovers in the goddess's shrine and sends Makaranda in Malati's bridal dress to Nandana's house, where Madayantika gives herself to her rescuer. Kapalakundala then abducts Malati in revenge; Madhava searches the forest in grief until the yogini Saudamini restores her, the fathers' pledge is revealed, and both marriages receive consent. All 238 verses with prose and Prakrit dialogue and Sanskrit chaya.",
   "संपूर्ण पाठ — भवभूति का मालतीमाधवम्, पद्मावती में स्थित कल्पित कथा का दस-अंकीय प्रकरण। मन्त्री भूरिवसु की पुत्री मालती और विदर्भ के देवरात के पुत्र माधव अपने पिताओं की छात्र-काल की प्रतिज्ञा से परस्पर बँधे हैं, परन्तु राजा उसका विवाह अपने प्रिय नन्दन से करना चाहते हैं। घर की मित्र बौद्ध भिक्षुणी कामन्दकी उनका प्रथम दर्शन, चित्रों व बकुल-माला का आदान-प्रदान और शिवमन्दिर-उद्यान में भेंट कराती हैं, जहाँ मकरन्द नन्दन की बहन मदयन्तिका को बाघ से बचाकर उसका हृदय जीतता है। जब राजा विधिवत् मालती नन्दन को देते हैं, तो निराश माधव श्मशान में अपना मांस अर्पित करता है और वहाँ मालती को कापालिक अघोरघण्ट से बचाता है, जो कराला को उसकी बलि देना चाहता था। विवाह के दिन कामन्दकी देवी के गर्भगृह में प्रेमियों का विवाह कराती हैं और मालती के वधू-वेश में मकरन्द को नन्दन के घर भेजती हैं, जहाँ मदयन्तिका स्वयं को अपने रक्षक को देती है। तब कपालकुण्डला प्रतिशोध में मालती का हरण करती है; माधव शोक में वन खोजता है जब तक योगिनी सौदामिनी उसे लौटाती नहीं, पिताओं की प्रतिज्ञा प्रकट होती है और दोनों विवाहों को सहमति मिलती है। सभी 238 श्लोक, गद्य व प्राकृत संवाद और संस्कृतच्छाया सहित।",
   [],1);
  /* Bhavabhuti cluster: sit after the Mahaviracharita */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="mahaviracharita"){mi=i;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["malatimadhava"]=10;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["malatimadhava"]={en:"10 ankas · 238 verses · 941 entries · complete",hi:"10 अंक · 238 श्लोक · 941 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["malatimadhava"]="/assets/books/9a76095ab5bab553bcb1.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["malatimadhava"]="malatimadhava malati madhava mālatīmādhava mālatīmādhavam malati madhav bhavabhuti bhavabhūti kamandaki kāmandakī makaranda madayantika madayantikā bhurivasu bhūrivasu devarata nandana lavangika lavaṅgikā avalokita buddharakshita buddharakṣitā saudamini saudāminī aghoraghanta aghoraghaṇṭa kapalakundala kapālakuṇḍalā kalahamsa kalahaṃsa mandarika mandārikā padmavati padmāvatī prakarana prakaraṇa chorikavivaha corikāvivāha bakulavithi bakulavīthī dhavalagriha dhavalagṛha shardula shārdūla tiger cremation ground shmashana śmaśāna chamunda karala karālā ye nama preyo mitram dalati hridayam santah santu nataka drama play मालतीमाधव मालतीमाधवम् मालती माधव भवभूति कामन्दकी मकरन्द मदयन्तिका भूरिवसु देवरात नन्दन लवङ्गिका अवलोकिता बुद्धरक्षिता सौदामिनी अघोरघण्ट कपालकुण्डला कलहंस मन्दारिका पद्मावती प्रकरण चोरिकाविवाह बकुलवीथी धवलगृह शार्दूल श्मशान कराला नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["malatimadhava"]={en:"Bhavabhuti",hi:"भवभूति"};
  if(typeof STRUCT!=="undefined")
   STRUCT["malatimadhava"]={t:{en:"10 ankas · 238 verses · 941 entries · complete",hi:"10 अंक · 238 श्लोक · 941 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · Bakulavithi, the Bakula Lane","2 · Dhavalagriha, the White Mansion","3 · Shardulavidravana, the Tiger's Onslaught","4 · Shardulavibhrama, After the Tiger","5 · Shmashanavarnana, the Cremation Ground","6 · Chorikavivaha, the Stolen Marriage","7 · Nandanavipralambha, Nandana Deceived","8 · Malatyapahara, the Abduction of Malati","9 · Malatyanveshana, the Search for Malati","10 · Reunion and Bharatavakya"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateMm=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="malatimadhava")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Malatimadhava — original photograph awaited","मालतीमाधवम् — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>मालतीमाधवम्</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Malati and Madhava in the Kusumakara garden is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर कुसुमाकर उद्यान में मालती-माधव की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateMm(bk2);
   };
  }
  /* Reader: Mahaviracharita and Uttararamacharita cards point here */
  try{
   var mv=BOOKS.filter(function(x){return x.id==="mahaviracharita"})[0];
   if(mv&&mv.about){
    if(mv.about.en&&mv.about.en.indexOf("Malatimadhava")<0)
     mv.about.en+=" Bhavabhuti's Malatimadhava, complete beside it, completes the trio — Kamandaki's design in Padmavati, the tiger, the cremation ground, the stolen marriage and the search in the forest.";
    if(mv.about.hi&&mv.about.hi.indexOf("मालतीमाधवम्")<0)
     mv.about.hi+=" इसके साथ संपूर्ण भवभूति का मालतीमाधवम् त्रयी पूर्ण करता है — पद्मावती में कामन्दकी की योजना, बाघ, श्मशान, चोरी का विवाह और वन में खोज।";
   }
   var uc=BOOKS.filter(function(x){return x.id==="uttararamacharita"})[0];
   if(uc&&uc.about){
    if(uc.about.en&&uc.about.en.indexOf("Malatimadhava")<0)
     uc.about.en+=" With the Malatimadhava now complete beside it — the invented prakarana of Malati and Madhava in Padmavati — all three of Bhavabhuti's plays stand in this Granthagar.";
    if(uc.about.hi&&uc.about.hi.indexOf("मालतीमाधवम्")<0)
     uc.about.hi+=" मालतीमाधवम् के भी साथ संपूर्ण होने से — पद्मावती में मालती-माधव का कल्पित प्रकरण — भवभूति के तीनों नाटक इस ग्रन्थागार में हैं।";
   }
  }catch(e){}
  /* Search reference-jump: "Malatimadhava 1.8", "6.18",
     prose "2.P35". Devanagari digits accepted through
     latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefMm=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/malati|mālati|मालती/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      var vs=[44,13,18,10,34,20,5,14,55,25],ps=[98,86,60,57,31,94,73,69,66,69];
      if(ch<1||ch>10)return null;
      if(isP?(v>=1&&v<=ps[ch-1]):(v>=1&&v<=vs[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("malatimadhava",T("Malatimadhava","मालतीमाधवम्"),ch,(isP?"P":"")+v,
        T("Anka ","अंक ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Bhavabhuti","भवभूति"),
        function(){openBook("malatimadhava",ch-1);
         var tries=0,waitMm=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["malatimadhava"]){clearInterval(waitMm);upGoRef(ref)}
          else if(tries>60)clearInterval(waitMm)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefMm(raw);
   };
  }
  /* Search: ye nama and preyo mitram join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Malatimadhava 1.8")<0)
    POPULAR.splice(2,0,"Malatimadhava 1.8","Malatimadhava 6.18");
  }catch(e){}
  /* Granthagar introduction: name the new play, keep the live
     count — run after the Mahaviracharita introduction updater */
  function mmBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Malatimadhava")<0)
      t=t.replace(/\s+$/,"")+" Bhavabhuti's Malatimadhava — Kamandaki's design, the tiger, the cremation ground and the stolen marriage — is now complete, and all three of his plays stand together.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("मालतीमाधवम्")<0)
      t=t.replace(/\s+$/,"")+" भवभूति का मालतीमाधवम् — कामन्दकी की योजना, बाघ, श्मशान और चोरी का विवाह — अब संपूर्ण है, और उनके तीनों नाटक साथ हैं।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  mmBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__mmLangWrap){
    window.__mmLangWrap=1;
    var _applyLangMm=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangMm.apply(this,arguments);
     setTimeout(mmBooksDesc,900);setTimeout(mmBooksDesc,1900);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeMm=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="malatimadhava")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · गद्य, श्लोक व प्राकृत संवाद संस्कृतच्छाया सहित · अंक-सार अर्थ":"✓ Complete text · prose, verse & Prakrit dialogue with Sanskrit chaya · anka-summary meaning")+"</span>";
    return _bookBadgeMm(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();

/* Karpuramanjari complete — Rajasekhara's four-javanikantara
   sattaka, added as a new grantha (119 granthas, 114 complete),
   the first Rajasekhara play on the public shelf, after
   Bhavabhuti's Malatimadhava. 343 reader entries in four
   javanikantaras (78 + 111 + 72 + 82): 142 numbered verses
   (36+50+34+22), gapless in each javanikantara in the
   Nirnayasagar numbering, and 201 prose, dialogue and
   stage-direction entries. The play is entirely in Prakrit;
   every Prakrit entry carries a labelled Sanskrit chaya
   (268 entries), prepared in the Gurukul and checked against
   the Vasudeva chaya of the Nirnayasagar printing, the partly
   digitised Pramana chaya, Ghosh's notes and Lanman's
   translation, not reproduced from any one edition. Base:
   the Nirnayasagar printing (ed. Narayana Rama Acharya,
   1949) as partly digitised at Pramana (Indike), corrected
   and completed from Ghosh's critical edition (1939, 2nd ed.
   1948), Konow's critical edition with Lanman's translation
   (Harvard Oriental Series vol. 4, 1901) and the Nirnayasagar
   scan; gaps filled (1.1, 1.26, 1.27, 1.32, 1.33 first half,
   1.36, 3.7, 3.8, 3.10, 3.13, 3.14, 3.15 first half, 3.17,
   3.18) and the southern recension's different conclusion
   appended labelled dakshina-patha-samapti (4.P53-4.P60) are
   disclosed in the book note, with the Konow/Ghosh numbering
   differences and the unsettled Maharashtri/Shauraseni
   question. Not a critical edition; no modern commentary or
   translation reproduced. Typographic cover only; inside, an
   honest awaited plate rather than a lookalike photograph.
   Improvements alongside, section by section:
   Granthagar — the sattaka joins the shelf after the
   Malatimadhava and the books introduction names it while
   keeping its live count correct after a language switch;
   Reader — the Malatimadhava card points across to this
   all-Prakrit sattaka; Search — "Karpuramanjari 1.7"
   (uttiviseso kavvam), "1.8" (parusa sakkaavandha), "3.10"
   (jassim viappaghadanaika-lankamukko), "4.20" (the
   hand-taking verse) and prose references such as "4.P53"
   (the southern conclusion) jump straight to the entry,
   aliases (sattaka, Chandapala, Vibhramalekha, Kapinjala,
   Bhairavananda, Kurangika, Vichakshana, Ghanasaramanjari,
   Avantisundari, ketaki, hindola, dohada) find the book, and
   two verses join Popular searches; Home/SEO — meta, Open
   Graph, Twitter and structured-data counts corrected to the
   live shelf (119 granthas, 114 complete) and the play named
   in the descriptions. Downloads and pricing need no change:
   the generic book-style PDF + Text download (no HTML) in
   every site language, with auto-detected rupee/dollar
   pricing and no toggle, covers this book. */
(function(){
  if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
  if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
  if(typeof BOOKS==="undefined"||typeof bk!=="function")return;
  if(BOOKS.filter(function(x){return x.id==="karpuramanjari"}).length)return;
  var b=bk("karpuramanjari","Kavya","कर्पू","#1f4d3a","Karpuramanjari","कर्पूरमञ्जरी","कर्पूरमञ्जरी",
   "Complete text — Rajasekhara's Karpuramanjari, the model sattaka, a four-javanikantara comedy written entirely in Prakrit and named for its heroine, the camphor-cluster princess of Kuntala. King Chandapala, whose marriage to her is foretold to raise him to emperor rank, first sees her when the tantric magician Bhairavananda produces her by his art before the court — and Queen Vibhramalekha, discovering that the stranger is her own cousin, keeps her in the palace for a fortnight under guard. What follows is Rajasekhara at his most lyrical: the ketaki-leaf love-letter, the swing scene, the dohada of the kuravaka, tilaka and ashoka, the jester Kapinjala's absurd counter-dream of the pearl necklace, the king's debate on the nature of true love, the secret meeting under the rising moon, and at last Bhairavananda's wedding trick at the Chamunda shrine, where the bride the queen herself has agreed to give the king as Ghanasaramanjari — camphor by another name — turns out to be Karpuramanjari herself. The prologue is famous in its own right: Rajasekhara, prompted by his wife Avantisundari, defends his choice of Prakrit — the meanings are the same, the words the same though transformed; the excellence of the utterance is the poem, whatever the language (1.7-1.8). All 142 verses with Prakrit prose dialogue and Sanskrit chaya.",
   "संपूर्ण पाठ — राजशेखर की कर्पूरमञ्जरी, आदर्श सट्टक, पूर्णतः प्राकृत में लिखी चार-जवनिकान्तर की सुखान्तिका, जिसका नाम उसकी नायिका, कुन्तल की कपूर-मञ्जरी राजकुमारी पर है। राजा चण्डपाल, जिसके उससे विवाह से चक्रवर्ती-पद की भविष्यवाणी है, उसे पहली बार तब देखता है जब तान्त्रिक भैरवाणन्द अपनी कला से उसे सभा के सामने प्रकट करता है — और रानी विभ्रमलेखा, यह जानकर कि अपरिचिता उसकी अपनी बहन है, उसे पन्द्रह दिन पहरे में राजमहल में रखती है। आगे राजशेखर अपने सर्वाधिक गीतिक रूप में हैं: केतकी-पत्र का प्रेम-पत्र, हिन्दोला-दृश्य, कुरवक, तिलक और अशोक का दोहद, विदूषक कपिञ्जल का मुक्ता-हार का हास्यास्पद प्रति-स्वप्न, सच्चे प्रेम के स्वरूप पर राजा का वाद, उगते चन्द्रमा के नीचे गुप्त भेंट, और अन्त में चामुण्डा-आयतन में भैरवाणन्द की विवाह-युक्ति, जहाँ वह वधू जिसे रानी स्वयं घनसारमञ्जरी — कपूर का ही दूसरा नाम — के रूप में राजा को देने को मान गई है, स्वयं कर्पूरमञ्जरी निकलती है। प्रस्तावना स्वयं प्रसिद्ध है: राजशेखर, अपनी पत्नी अवन्तिसुन्दरी की प्रेरणा से, प्राकृत के चुनाव का समर्थन करते हैं — अर्थ वही हैं, शब्द भी वही यद्यपि परिणत; उक्ति-विशेष ही काव्य है, भाषा जो भी हो (1.7-1.8)। सभी 142 श्लोक, प्राकृत गद्य-संवाद और संस्कृतच्छाया सहित।",
   [],1);
  /* Rajasekhara cluster begins: sit after the Malatimadhava */
  var mi=-1;for(var i=0;i<BOOKS.length;i++)if(BOOKS[i].id==="malatimadhava"){mi=i;break}
  if(mi>=0)BOOKS.splice(mi+1,0,b);else BOOKS.push(b);
  if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["karpuramanjari"]=4;
  if(typeof LAZY_BOOK_EXTENT!=="undefined")
   LAZY_BOOK_EXTENT["karpuramanjari"]={en:"4 javanikantaras · 142 verses · 343 entries · complete",hi:"4 जवनिकान्तर · 142 श्लोक · 343 प्रविष्टियाँ · संपूर्ण"};
  if(typeof LAZY_BOOK_FILES!=="undefined")
   LAZY_BOOK_FILES["karpuramanjari"]="/assets/books/b7c978e181361d9aab58.json";
  if(typeof BOOK_ALIASES!=="undefined")
   BOOK_ALIASES["karpuramanjari"]="karpuramanjari karpura manjari karpūramanjari karpūramañjarī karpuramanjarisattaka rajasekhara rājaśekhara rajashekhara sattaka saṭṭaka chandapala caṇḍapāla vibhramalekha vibhramalekhā kapinjala kapiñjala bhairavananda bhairavānanda kurangika kuraṅgikā vichakshana vicakṣaṇā sarangika sāraṅgikā ghanasaramanjari ghanasāramanjari avantisundari avantisundarī kuntala ketaki letter swing hindola dohada kuravaka tilaka ashoka chamunda cāmuṇḍā kaula magician prakrit uttiviseso parusa sakkaavandha jassim viappaghadanaika santo nandadu nataka drama play कर्पूरमञ्जरी कर्पूरमंजरी राजशेखर सट्टक चण्डपाल विभ्रमलेखा कपिञ्जल भैरवाणन्द कुरङ्गिका विचक्षणा सारङ्गिका घनसारमञ्जरी अवन्तिसुन्दरी कुन्तल केतकी हिन्दोला दोहद कुरवक तिलक अशोक चामुण्डा कौल प्राकृत नाटक काव्य";
  if(typeof BOOK_AUTHORS!=="undefined")
   BOOK_AUTHORS["karpuramanjari"]={en:"Rajasekhara",hi:"राजशेखर"};
  if(typeof STRUCT!=="undefined")
   STRUCT["karpuramanjari"]={t:{en:"4 javanikantaras · 142 verses · 343 entries · complete",hi:"4 जवनिकान्तर · 142 श्लोक · 343 प्रविष्टियाँ · संपूर्ण"},
    items:["1 · The Magician's Maiden","2 · The Ketaki Letter and the Swing","3 · The Nature of Love and the Moonrise","4 · The Chamunda-Shrine Wedding"]};
  if(typeof bookPlateHTML==="function"){
   var _bookPlateKm=bookPlateHTML;
   bookPlateHTML=function(bk2){
    if(bk2.id==="karpuramanjari")
     return '<div class="dg911Plate" role="img" aria-label="'+esc(T("Karpuramanjari — original photograph awaited","कर्पूरमञ्जरी — मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>कर्पूरमञ्जरी</span><small>'
      +esc(T("Original photograph awaited — no verified authentic photograph of Karpuramanjari produced by Bhairavananda's art before King Chandapala's court is shown rather than a lookalike.","मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर राजा चण्डपाल की सभा में भैरवाणन्द की कला से प्रकट कर्पूरमञ्जरी की कोई असत्यापित तस्वीर नहीं।"))+"</small></div>";
    return _bookPlateKm(bk2);
   };
  }
  /* Reader: the Malatimadhava card points across to this sattaka */
  try{
   var mm=BOOKS.filter(function(x){return x.id==="malatimadhava"})[0];
   if(mm&&mm.about){
    if(mm.about.en&&mm.about.en.indexOf("Karpuramanjari")<0)
     mm.about.en+=" Beside it stands Rajasekhara's Karpuramanjari, complete — the all-Prakrit sattaka of the camphor-cluster princess, the ketaki letter, the swing and the Chamunda-shrine wedding.";
    if(mm.about.hi&&mm.about.hi.indexOf("कर्पूरमञ्जरी")<0)
     mm.about.hi+=" इसके साथ राजशेखर की कर्पूरमञ्जरी संपूर्ण है — कपूर-मञ्जरी राजकुमारी का पूर्ण-प्राकृत सट्टक, केतकी-पत्र, हिन्दोला और चामुण्डा-आयतन का विवाह।";
   }
  }catch(e){}
  /* Search reference-jump: "Karpuramanjari 1.7", "3.10",
     prose "4.P53". Devanagari digits accepted through
     latinDigits. */
  if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
   var _parseVerseRefKm=parseVerseRef;
   parseVerseRef=function(raw){
    var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
    var m=/^(.+?)\s+(\d+)[.:]([Pp])?(\d+)$/.exec(q);
    if(m){
     var name=(typeof fold==="function")?fold(m[1].trim()):m[1].toLowerCase();
     if(/karpura|कर्पूर/.test(name)){
      var ch=+m[2],isP=!!m[3],v=+m[4];
      var vs=[36,50,34,22],ps=[42,61,38,60];
      if(ch<1||ch>4)return null;
      if(isP?(v>=1&&v<=ps[ch-1]):(v>=1&&v<=vs[ch-1])){
       var ref=ch+"."+(isP?"P":"")+v;
       return verseEntry("karpuramanjari",T("Karpuramanjari","कर्पूरमञ्जरी"),ch,(isP?"P":"")+v,
        T("Javanikantara ","जवनिकान्तर ")+ch+" · "+(isP?T("Prose entry ","गद्य प्रविष्टि "):T("Verse ","श्लोक "))+v+" · "+T("Rajasekhara","राजशेखर"),
        function(){openBook("karpuramanjari",ch-1);
         var tries=0,waitKm=setInterval(function(){tries++;
          if(typeof UP_DATA!=="undefined"&&UP_DATA["karpuramanjari"]){clearInterval(waitKm);upGoRef(ref)}
          else if(tries>60)clearInterval(waitKm)},150)});
      }
      return null;
     }
    }
    return _parseVerseRefKm(raw);
   };
  }
  /* Search: uttiviseso kavvam and the love debate join Popular searches */
  try{
   if(typeof POPULAR!=="undefined"&&POPULAR.indexOf("Karpuramanjari 1.7")<0)
    POPULAR.splice(2,0,"Karpuramanjari 1.7","Karpuramanjari 3.10");
  }catch(e){}
  /* Granthagar introduction: name the new sattaka, keep the live
     count — run after the Malatimadhava introduction updater */
  function kmBooksDesc(){
   try{
    var bd=document.querySelector('[data-i18n="booksDesc"]');
    if(!bd)return;
    var t=bd.textContent;
    if(/granthas shelved|Puranas complete/.test(t)){
     t=t.replace(/^(Ninety-two|\d+) granthas/,BOOKS.length+" granthas");
     if(t.indexOf("Karpuramanjari")<0)
      t=t.replace(/\s+$/,"")+" Rajasekhara's Karpuramanjari — the all-Prakrit sattaka of the camphor-cluster princess, the ketaki letter, the swing and the Chamunda-shrine wedding — is now complete.";
    }else if(/श्रेणी अनुसार सजे/.test(t)){
     t=t.replace(/श्रेणी अनुसार सजे \d+ ग्रन्थ/,"श्रेणी अनुसार सजे "+BOOKS.length+" ग्रन्थ");
     if(t.indexOf("कर्पूरमञ्जरी")<0)
      t=t.replace(/\s+$/,"")+" राजशेखर की कर्पूरमञ्जरी — कपूर-मञ्जरी राजकुमारी का पूर्ण-प्राकृत सट्टक, केतकी-पत्र, हिन्दोला और चामुण्डा-आयतन का विवाह — अब संपूर्ण है।";
    }else{
     t=t.replace(/^\d+/,String(BOOKS.length));
    }
    if(t!==bd.textContent)bd.textContent=t;
   }catch(e){}
  }
  kmBooksDesc();
  try{
   if(typeof window.applyLang==="function"&&!window.__kmLangWrap){
    window.__kmLangWrap=1;
    var _applyLangKm=window.applyLang;
    window.applyLang=function(code){
     var r=_applyLangKm.apply(this,arguments);
     setTimeout(kmBooksDesc,1100);setTimeout(kmBooksDesc,2100);
     return r;
    };
   }
  }catch(e){}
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
   var _bookBadgeKm=bookBadge;
   bookBadge=function(bk2){
    if(bk2.id==="karpuramanjari")
     return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण पाठ · प्राकृत श्लोक व गद्य संस्कृतच्छाया सहित · जवनिकान्तर-सार अर्थ":"✓ Complete text · Prakrit verse & prose with Sanskrit chaya · javanikantara-summary meaning")+"</span>";
    return _bookBadgeKm(bk2);
   };
   try{if(typeof renderBooks==="function")renderBooks();}catch(e){}
  }
 })();
