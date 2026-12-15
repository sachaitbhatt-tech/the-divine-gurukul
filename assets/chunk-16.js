
/* Vishnu Purana completed in place (it was a guided entry in the
   catalogue; no duplicate entry). Complete Sanskrit text in six lazy
   chunked JSON files, one per amsha, loaded only when the book opens.
   6 amshas, 126 adhyayas, 6,409 numbered reader units counted
   gapless and cross-checked adhyaya by adhyaya against the GRETIL
   e-texts of the Bombay Venkatesvara edition (1910) and of the
   critical edition (Pathak, Vadodara 1997-1999); the differences are
   explained in the book source note. Typographic cover only; inside,
   a verified photograph of Vishnu and Lakshmi (Jaipur painting,
   Royal Collection, public domain). */
(function(){
 if(typeof window.hi!=="function")window.hi=function(){return typeof lang!=="undefined"&&lang==="hi"};
 if(typeof window.T!=="function")window.T=function(en,hiText){if(window.hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en};
 if(typeof window.esc!=="function")window.esc=function(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")};
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="vishnu-purana"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Vishnu Purana, the most systematic of the Mahapuranas, told by Parashara to Maitreya, now complete in this Granthagar: Amsha 1, creation, time and the yugas, Dhruva, Prithu, Daksha's progeny and Prahlada before Narasimha (22 adhyayas); 2, the seven islands, Bharata-varsha, the patalas and hells, the sun, moon and stars, and King Bharata's liberation (16); 3, the manvantaras, Vyasa's division of the Veda, varna-ashrama dharma, sadachara and shraddha, and Mayamoha's delusion of the asuras (18); 4, the dynasties — solar and lunar lines, Rama, Yayati, the Yadavas, the Kurus, and the kings of Kali Yuga with the Earth's song (24); 5, Krishna's whole life — birth, Putana, Kaliya, Govardhana, Kamsa's fall, Dvaraka, Rukmini, Naraka, Bana, and the Yadavas' end (38); 6, Kali Yuga's merit, the threefold dissolution, and yoga taught to Keshidhvaja (8) — 6 amshas, 126 adhyayas, 6,409 numbered reader units. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each amsha and adhyaya, not as verse-by-verse translation. The traditional nominal extent of 23,000 shlokas is not the stored count; the source note inside the book explains the counted 6,409 and the cross-checks.",
  hi:"संपूर्ण पाठ — विष्णु पुराण, महापुराणों में सबसे व्यवस्थित, पराशर द्वारा मैत्रेय को सुनाया गया, अब इस ग्रन्थागार में संपूर्ण: अंश 1, सृष्टि, काल व युग, ध्रुव, पृथु, दक्ष-सन्तान और नृसिंह के समक्ष प्रह्लाद (22 अध्याय); 2, सात द्वीप, भारतवर्ष, पाताल व नरक, सूर्य, चन्द्र व नक्षत्र, और राजा भरत की मुक्ति (16); 3, मन्वन्तर, व्यास का वेद-विभाग, वर्णाश्रम-धर्म, सदाचार व श्राद्ध, और मायामोह द्वारा असुर-भ्रम (18); 4, वंशावलियाँ — सूर्य व चन्द्र वंश, राम, ययाति, यादव, कुरु, और कलियुग के राजा पृथ्वी के गीत सहित (24); 5, कृष्ण का सम्पूर्ण जीवन — जन्म, पूतना, कालिय, गोवर्धन, कंस-पतन, द्वारका, रुक्मिणी, नरक, बाण, और यादवों का अन्त (38); 6, कलियुग का पुण्य, त्रिविध प्रलय, और केशिध्वज को योग-शिक्षा (8) — 6 अंश, 126 अध्याय, 6,409 क्रमांकित पाठक-इकाइयाँ। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक अंश और अध्याय के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। 23,000 श्लोक का पारम्परिक नाममात्र विस्तार संग्रहित संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिनी गई 6,409 और मिलानों को समझाती है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["vishnu-purana"]=126;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["vishnu-purana"]={en:"6 amshas · 126 adhyayas · 6,409 verses · complete",hi:"6 अंश · 126 अध्याय · 6,409 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["vishnu-purana"]=["/assets/books/f97e4c66eeaf7039856e.json","/assets/books/775be2303665859fd1aa.json","/assets/books/a024a8153dea1a47704f.json","/assets/books/c1dd2f33286073a652c9.json","/assets/books/b3e48df38e8a8f39cdfa.json","/assets/books/bc53904f56ec1b3af288.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["vishnu-purana"]="vishnu purana viṣṇu purāṇa vishnupurana parashara maitreya prahlada narasimha dhruva prithu daksha kashyapa lakshmi samudra manthana jambudvipa bharata varsha patala shesha manvantara vyasa mayamoha ikshvaku rama yayati yadu krishna putana kaliya govardhana kamsa dvaraka rukmini naraka bana kali yuga keshidhvaja khandikya dissolution pralaya विष्णु पुराण विष्णुपुराणम् पराशर मैत्रेय प्रह्लाद नृसिंह ध्रुव पृथु दक्ष कश्यप लक्ष्मी समुद्र मन्थन जम्बूद्वीप भारतवर्ष पाताल शेष मन्वन्तर व्यास मायामोह इक्ष्वाकु राम ययाति यदु कृष्ण पूतना कालिय गोवर्धन कंस द्वारका रुक्मिणी नरक बाण कलियुग केशिध्वज खाण्डिक्य प्रलय";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["vishnu-purana"]={en:"Attributed to Vyasa",hi:"व्यास को आरोपित"};
 if(typeof STRUCT!=="undefined")
  STRUCT["vishnu-purana"]={t:{en:"6 amshas · 126 adhyayas · 6,409 verses · complete",hi:"6 अंश · 126 अध्याय · 6,409 श्लोक · संपूर्ण"},
   items:["Amsha 1 · Creation, Dhruva, Prahlada · 22 adhyayas · 1,412 verses","Amsha 2 · Islands, Bharata-varsha, Bharata · 16 · 788","Amsha 3 · Manvantaras, Veda, dharma · 18 · 837","Amsha 4 · Dynasties & Kali kings · 24 · 1,353","Amsha 5 · Krishna's life · 38 · 1,520","Amsha 6 · Kali, dissolution, yoga · 8 · 499"]};
 if(typeof SITE_PHOTOS!=="undefined")
  SITE_PHOTOS["vishnu-purana"]={src:"/assets/img/d933227e982718c576aa.webp",lic:"Public domain",page:"https://commons.wikimedia.org/wiki/File:Jaipur_-_Vishnu_and_Lakshmi_-_RCIN_1005113.ab_-_Royal_Collection.jpg"};
 if(typeof BOOK_PLATES!=="undefined")
  BOOK_PLATES["vishnu-purana"]=["vishnu-purana","Vishnu and Lakshmi — Jaipur painting (Royal Collection)","विष्णु और लक्ष्मी — जयपुर चित्र (रॉयल कलेक्शन)"];
 /* verse-jump: "Vishnu Purana 5.11.1" / "विष्णु पुराण 5.11.1" */
 if(typeof parseVerseRef==="function"&&typeof verseEntry==="function"){
  var _parseVerseRefVp=parseVerseRef;
  var VP_COUNTS=[[31,70,28,52,66,42,48,35,149,21,57,103,95,49,157,16,91,46,86,39,41,90],[44,56,28,97,27,53,43,122,24,23,26,47,104,33,36,25],[46,62,31,26,30,33,39,41,33,26,127,45,41,31,56,20,45,105],[96,133,49,113,34,94,39,21,28,32,30,45,162,53,50,6,5,30,85,53,18,13,13,151],[86,21,29,17,23,51,83,13,38,49,25,26,62,14,24,28,34,58,29,105,32,18,47,21,19,15,32,28,35,80,20,30,53,44,38,24,75,94],[60,41,41,50,87,50,106,64]];
  var VP_BASE=[0,22,38,56,80,118];
  window.parseVerseRef=function(raw){
   var q=(typeof latinDigits==="function")?latinDigits(String(raw||"").trim()):String(raw||"").trim();
   var m=/^(?:(.+?)\s+)?(\d{1,2})[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
   if(m){
    var name=(typeof fold==="function")?fold((m[1]||"").trim()):(m[1]||"").toLowerCase();
    var a=+m[2],bb=+m[3],c=+m[4];
    if(/vishnu|viṣṇu|विष्णु/.test(name)&&!/sahasra|सहस्र/.test(name)&&a>=1&&a<=6
       &&bb>=1&&bb<=VP_COUNTS[a-1].length&&c>=1&&c<=VP_COUNTS[a-1][bb-1]){
     var vsec=VP_BASE[a-1]+(bb-1),vref=a+"."+bb+"."+c;
     return verseEntry("vishnu-purana",T("Vishnu Purana","विष्णु पुराण"),a,bb+"."+c,
      T("Amsha ","अंश ")+a+" · "+T("Adhyaya ","अध्याय ")+bb+" · "+T("Verse ","श्लोक ")+c,
      function(){openBook("vishnu-purana",vsec);
       var tries=0,waitV=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["vishnu-purana"]){clearInterval(waitV);upGoRef(vref)}
        else if(tries>80)clearInterval(waitV)},150)});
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
 }catch(e){}
 if(typeof bookBadge==="function"){
  var _bookBadgeVp=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="vishnu-purana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 6,409 श्लोक · अध्याय-सार अर्थ":"✓ Complete Sanskrit text · 6,409 verses · adhyaya-summary meaning")+"</span>";
   return _bookBadgeVp(bk2);
  };
 }
})();
