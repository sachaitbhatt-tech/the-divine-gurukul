

(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiText){if(hi())return hiText;return dgUIT(en)||en}
function $(s){return document.querySelector(s)}
function fold(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9\u0900-\u097f]+/g," ").trim()}



/* Ramayana completion (2026-12-14): the existing guided Ramayana entry
   is completed in place (same book id, same place in the catalogue; no
   duplicate entry). Complete Sanskrit text in seven lazy chunked JSON
   files, one per kanda, loaded only when the book opens. 7 kandas,
   645 sargas, 23,619 numbered verses counted gapless from the public-
   domain Sanskrit Wikisource vulgate (Southern-recension) text and
   cross-checked against the GRETIL critical-edition-based text
   (606 sargas, 18,761 verses); the recension difference and all
   numbering corrections are explained in the book source note.
   The verified Ramayana palm-leaf manuscript plate already inside the
   book is kept; the cover stays typographic. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="ramayana"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Valmiki Ramayana, the Adi-kavya, the first poem, telling of Rama, Sita and Lakshmana, now complete in this Granthagar: Bala Kanda, Rama's birth, Vishvamitra, Tataka, Ahalya and the marriage at Mithila (77 sargas); Ayodhya Kanda, the exile, Bharata's devotion and the sandals at Nandigrama (119); Aranya Kanda, Panchavati, Shurpanakha, the golden deer and Sita's abduction (75); Kishkindha Kanda, Hanuman, Sugriva, Vali and the search for Sita (67); Sundara Kanda, Hanuman's leap, Sita in Ashoka-vana and the burning of Lanka (68); Yuddha Kanda, the bridge, Vibhishana's refuge, Kumbhakarna, Indrajit, Ravana's fall and Rama's coronation (128); Uttara Kanda, Ravana's lineage, Sita's exile, Lava and Kusha, and Rama's return to Vaikuntha (111) — all 7 kandas, 645 sargas, 23,619 numbered verses. Sanskrit and transliteration are complete verse by verse; Hindi and English meaning is given as a clearly labelled summary (saar) of each sarga, not as verse-by-verse translation. The traditional nominal extent of about 24,000 shlokas is not the stored count; this is the vulgate (Southern-recension) text, and the source note inside the book explains the counted 23,619 and the cross-check against the critical edition.",
  hi:"संपूर्ण पाठ — वाल्मीकि रामायण, आदि-काव्य, प्रथम कविता, राम, सीता और लक्ष्मण की कथा, अब इस ग्रन्थागार में संपूर्ण: बाल काण्ड, राम का जन्म, विश्वामित्र, ताड़का, अहल्या और मिथिला में विवाह (77 सर्ग); अयोध्या काण्ड, वनवास, भरत की भक्ति और नन्दिग्राम में पादुका (119); अरण्य काण्ड, पञ्चवटी, शूर्पणखा, स्वर्ण-मृग और सीता-हरण (75); किष्किन्धा काण्ड, हनुमान, सुग्रीव, वाली और सीता की खोज (67); सुन्दर काण्ड, हनुमान की छलाँग, अशोक-वन में सीता और लङ्का-दहन (68); युद्ध काण्ड, सेतु, विभीषण की शरणागति, कुम्भकर्ण, इन्द्रजित, रावण का पतन और राम का अभिषेक (128); उत्तर काण्ड, रावण का वंश, सीता का त्याग, लव-कुश और राम का वैकुण्ठ-गमन (111) — सभी 7 काण्ड, 645 सर्ग, 23,619 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण हैं; हिन्दी व अंग्रेज़ी अर्थ प्रत्येक सर्ग के स्पष्ट चिह्नित सार के रूप में दिया गया है, श्लोक-दर-श्लोक अनुवाद नहीं। लगभग 24,000 श्लोक का पारम्परिक नाममात्र विस्तार संग्रहीत संख्या नहीं है; यह प्रचलित (दक्षिणी-पाठ) पाठ है, और ग्रन्थ के भीतर स्रोत-टिप्पणी गिने गए 23,619 और आलोचनात्मक संस्करण से मिलान को समझाती है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["ramayana"]=645;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["ramayana"]={en:"7 kandas · 645 sargas · 23,619 verses · complete",hi:"7 काण्ड · 645 सर्ग · 23,619 श्लोक · संपूर्ण"};
 if(typeof LAZY_BOOK_FILES!=="undefined")
  LAZY_BOOK_FILES["ramayana"]=["/assets/books/d1753fc1a1300a2ad2b1.json","/assets/books/27ffa5f856225599bb4d.json","/assets/books/4b8df3c40b6f6643d521.json","/assets/books/b30d480da143893a840f.json","/assets/books/7399f660c28215734b45.json","/assets/books/45e2357437bb215914db.json","/assets/books/0fa7ee7c2751713c26d2.json"];
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["ramayana"]="ramayana valmiki rama sita lakshmana hanuman ravana ayodhya mithila janaka vishvamitra tataka ahalya dasharatha kaushalya kaikeyi sumitra bharata shatrughna panchavati shurpanakha khara dushana maricha jatayu shabari kishkindha sugriva vali angada tara jambavan sampati lanka vibhishana kumbhakarna indrajit meghanada mandodari trijata ashoka vana setu bridge lava kusha uttara kanda bala ayodhya aranya sundara yuddha adi kavya रामायण वाल्मीकि राम सीता लक्ष्मण हनुमान रावण अयोध्या मिथिला जनक विश्वामित्र ताड़का अहल्या दशरथ कौशल्या कैकेयी सुमित्रा भरत शत्रुघ्न पञ्चवटी शूर्पणखा खर दूषण मारीच जटायु शबरी किष्किन्धा सुग्रीव वाली अङ्गद तारा जाम्बवान सम्पाति लङ्का विभीषण कुम्भकर्ण इन्द्रजित मेघनाद मन्दोदरी त्रिजटा अशोक वन सेतु लव कुश उत्तर काण्ड बाल अरण्य सुन्दर युद्ध आदि काव्य";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["ramayana"]={en:"Valmiki",hi:"वाल्मीकि"};
 if(typeof STRUCT!=="undefined")
  STRUCT["ramayana"]={t:{en:"7 kandas · 645 sargas · 23,619 verses · complete",hi:"7 काण्ड · 645 सर्ग · 23,619 श्लोक · संपूर्ण"},
   items:["Bala Kanda · Birth & marriage · 77 sargas · 2,271 verses","Ayodhya Kanda · The exile · 119 · 4,308","Aranya Kanda · Panchavati & abduction · 75 · 2,466","Kishkindha Kanda · Sugriva & Vali · 67 · 2,462","Sundara Kanda · Hanuman in Lanka · 68 · 2,864","Yuddha Kanda · Bridge, war & coronation · 128 · 5,789","Uttara Kanda · Lava-Kusha & departure · 111 · 3,459"]};
 if(typeof bookBadge==="function"){
  var _bookBadgeRam=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="ramayana")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 23,619 श्लोक · सर्ग-सार अर्थ":"✓ Complete Sanskrit text · 23,619 verses · sarga-summary meaning")+"</span>";
   return _bookBadgeRam(bk2);
  };
 }
})();



/* Mahabharata completion: the existing guided Mahabharata entry is
   completed in place (same book id, same place in the catalogue; no
   duplicate entry). Complete Sanskrit text of the Kumbhakonam Southern
   Recension in lazy chunked JSON, loaded parva by parva only when
   read: an index file (parva/adhyaya titles and summaries) first,
   then the chunk holding the adhyaya being read, so the page stays
   light. 18 parvas, 2,315 adhyayas, 96,660 numbered verses counted
   gapless and cross-checked against the SARIT transcription of the
   same recension and the GRETIL BORI critical-edition e-text
   (1,995 adhyayas, 73,890 verses); the recension difference is
   explained in the book source note. Hindi and English summary
   (saar) for every parva and for every adhyaya — all 2,315
   adhyayas of the eighteen parvas, Shanti (375), Anushasana
   (274), Ashvamedhika (118) and Ashramavasika (41) included. The verified
   Mahabharata manuscript plate already inside the book is kept; the
   cover stays typographic. */
(function(){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id==="mahabharata"})[0]:null;
 if(!b)return;
 b.about={
  en:"Complete text — the Mahabharata of Vyasa, the great epic of family, duty, war and wisdom: “what is here may be found elsewhere; what is not here is nowhere.” Now complete in this Granthagar, all 18 parvas: Adi, origins and the princes' births (260 adhyayas); Sabha, the sabha, Rajasuya and dice game (103); Vana, twelve years of forest (315); Virata, the year incognito (78); Udyoga, effort for peace (196); Bhishma, the Gita and first ten days (122); Drona, Abhimanyu and the teacher's fall (203); Karna, the seventeenth day (101); Shalya, the last day (66); Sauptika, the night raid (18); Stri, the women's lament (27); Shanti, Bhishma's teaching on kingship and liberation (375); Anushasana, instruction and the Vishnu Sahasranama (274); Ashvamedhika, the horse sacrifice and Anugita (118); Ashramavasika, the elders' retirement (41); Mausala, the Yadavas' end and Krishna's departure (9); Mahaprasthanika, the great journey (3); Svargarohana, Yudhishthira's final test (6) — 2,315 adhyayas, 96,660 numbered verses in the Kumbhakonam Southern Recension. Sanskrit and transliteration are complete verse by verse, loaded parva by parva as you read; Hindi and English summary (saar) is given for every parva and for every adhyaya, clearly labelled — the Hindi adhyaya-saar is now complete for all eighteen parvas, all 2,315 adhyayas, Shanti (375), Anushasana (274), Ashvamedhika (118) and Ashramavasika (41) included. The traditional nominal extent of about 100,000 shlokas is not the stored count; the source note inside the book explains the counted 96,660 and the two-source cross-check.",
  hi:"संपूर्ण पाठ — व्यास का महाभारत, परिवार, कर्तव्य, युद्ध और ज्ञान का महाकाव्य: “जो यहाँ है वह अन्यत्र मिल सकता है; जो यहाँ नहीं, वह कहीं नहीं।” अब इस ग्रन्थागार में संपूर्ण, सभी 18 पर्व: आदि, उत्पत्ति और राजकुमारों का जन्म (260 अध्याय); सभा, सभा-निर्माण, राजसूय और द्यूत (103); वन, बारह वर्ष वनवास (315); विराट, अज्ञातवास (78); उद्योग, शांति का प्रयास (196); भीष्म, गीता और पहले दस दिन (122); द्रोण, अभिमन्यु और आचार्य का पतन (203); कर्ण, सत्रहवाँ दिन (101); शल्य, अंतिम दिन (66); सौप्तिक, रात्रि-आक्रमण (18); स्त्री, स्त्रियों का विलाप (27); शान्ति, राजधर्म व मोक्ष पर भीष्म का उपदेश (375); अनुशासन, उपदेश और विष्णु सहस्रनाम (274); आश्वमेधिक, अश्वमेध और अनुगीता (118); आश्रमवासिक, बड़ों की निवृत्ति (41); मौसल, यादवों का अंत और कृष्ण का प्रस्थान (9); महाप्रस्थानिक, महायात्रा (3); स्वर्गारोहण, युधिष्ठिर की अंतिम परीक्षा (6) — कुम्भकोणम दक्षिणी पाठ में 2,315 अध्याय, 96,660 क्रमांकित श्लोक। संस्कृत व लिप्यन्तरण श्लोक-दर-श्लोक पूर्ण है, पढ़ते समय पर्व-दर-पर्व लोड होता है; प्रत्येक पर्व का और प्रत्येक अध्याय का हिन्दी व अंग्रेज़ी सार स्पष्ट चिह्नित है — अध्याय-दर-अध्याय हिन्दी सार अब सभी अठारह पर्वों के सभी 2,315 अध्यायों में संपूर्ण है, शान्ति (375), अनुशासन (274), आश्वमेधिक (118) और आश्रमवासिक (41) सहित। लगभग 100,000 श्लोक का पारम्परिक नाममात्र विस्तार संग्रहीत संख्या नहीं है; ग्रन्थ के भीतर स्रोत-टिप्पणी गिने गए 96,660 और दो-स्रोत मिलान को समझाती है।"};
 b.ch=[];b.full=true;
 if(typeof LAZY_BOOK_SECTIONS!=="undefined")LAZY_BOOK_SECTIONS["mahabharata"]=2315;
 if(typeof LAZY_BOOK_EXTENT!=="undefined")
  LAZY_BOOK_EXTENT["mahabharata"]={en:"18 parvas · 2,315 adhyayas · 96,660 verses · complete",hi:"18 पर्व · 2,315 अध्याय · 96,660 श्लोक · संपूर्ण"};
 if(typeof BOOK_ALIASES!=="undefined")
  BOOK_ALIASES["mahabharata"]="mahabharata mahabharat vyasa kurukshetra pandava kaurava yudhishthira bhima arjuna nakula sahadeva draupadi krishna bhishma drona karna shalya duryodhana duhshasana shakuni gandhari kunti vidura dhrishtadyumna abhimanyu ghatotkacha ashvatthama kripacharya sanjaya dhritarashtra adi sabha vana virata udyoga drona sauptika stri shanti anushasana ashvamedhika ashramavasika mausala mahaprasthanika svargarohana gita bhagavad gita vishnu sahasranama yaksha prashna savitri nala damayanti shakuntala yayati astika janamejaya vaishampayana sauti naimisha itihasa epic महाभारत महाभारतम् व्यास कुरुक्षेत्र पाण्डव कौरव युधिष्ठिर भीम अर्जुन नकुल सहदेव द्रौपदी कृष्ण भीष्म द्रोण कर्ण शल्य दुर्योधन दुःशासन शकुनि गान्धारी कुन्ती विदुर धृष्टद्युम्न अभिमन्यु घटोत्कच अश्वत्थामा कृपाचार्य सञ्जय धृतराष्ट्र आदि सभा वन विराट उद्योग सौप्तिक स्त्री शान्ति अनुशासन आश्वमेधिक आश्रमवासिक मौसल महाप्रस्थानिक स्वर्गारोहण गीता विष्णु सहस्रनाम यक्ष प्रश्न सावित्री नल दमयन्ती शकुन्तला ययाति आस्तीक जनमेजय वैशम्पायन सौति नैमिष इतिहास";
 if(typeof BOOK_AUTHORS!=="undefined")
  BOOK_AUTHORS["mahabharata"]={en:"Vyasa",hi:"व्यास"};
 if(typeof STRUCT!=="undefined")
  STRUCT["mahabharata"]={t:{en:"18 parvas · 2,315 adhyayas · 96,660 verses · complete",hi:"18 पर्व · 2,315 अध्याय · 96,660 श्लोक · संपूर्ण"},
   items:["Adi Parva · Origins · 260 adhyayas · 10,987 verses","Sabha Parva · Sabha & dice · 103 · 4,371","Vana Parva · Forest exile · 315 · 12,177","Virata Parva · Incognito · 78 · 3,497","Udyoga Parva · Effort for peace · 196 · 6,752","Bhishma Parva · Gita & 10 days · 122 · 5,919","Drona Parva · Abhimanyu · 203 · 10,017","Karna Parva · 17th day · 101 · 4,986","Shalya Parva · Last day · 66 · 3,586","Sauptika Parva · Night raid · 18 · 815","Stri Parva · Lament · 27 · 811","Shanti Parva · Kingship & liberation · 375 · 15,149","Anushasana Parva · Instruction · 274 · 11,200","Ashvamedhika Parva · Horse sacrifice · 118 · 4,546","Ashramavasika Parva · Retirement · 41 · 1,098","Mausala Parva · Yadavas' end · 9 · 301","Mahaprasthanika Parva · Great journey · 3 · 111","Svargarohana Parva · Ascent · 6 · 337"]};
 if(typeof bookBadge==="function"){
  var _bookBadgeMb=bookBadge;
  bookBadge=function(bk2){
   if(bk2.id==="mahabharata")
    return '<span class="fullBadge">'+(hi()?"✓ संपूर्ण संस्कृत पाठ · 96,660 श्लोक · पर्व-सार (हिन्दी-अंग्रेज़ी) · अध्याय-सार (हिन्दी-अंग्रेज़ी, सभी 18 पर्व · 2,315 अध्याय)":"✓ Complete Sanskrit text · 96,660 verses · parva summary (Hindi–English) · adhyaya summary (Hindi–English, all 18 parvas · 2,315 adhyayas)")+"</span>";
   return _bookBadgeMb(bk2);
  };
 }
})();

/* Mahabharata parva-by-parva reader: index first, then only the
   chunk holding the adhyaya being read. Visit-only progress and
   bookmark; nothing is stored. */
var dgMb={index:null,indexState:"",view:"cover",parva:1,sec:-1,verse:1,
 chunks:{},chunkState:{},readRefs:{},readSecs:{},bookmark:null,allLoaded:false};
function dgMbT(en,hiTxt){return (typeof lang!=="undefined"&&lang==="hi")?hiTxt:en}
function dgMbParva(n){return dgMb.index?dgMb.index.parvas[n-1]:null}
function dgMbSecMeta(i){return dgMb.index?dgMb.index.sections[i]:null}
function dgMbLoadIndex(cb){
 if(dgMb.index){if(cb)cb(true);return}
 if(dgMb.indexState==="loading"){dgMb._indexCb=cb;return}
 dgMb.indexState="loading";dgMb._indexCb=cb;
 fetch("/assets/books/71d669e00e47f7c4e1a3.json").then(function(r){
  if(!r.ok)throw new Error(r.status);return r.json();
 }).then(function(d){
  dgMb.index=d;dgMb.indexState="ready";
  var c=dgMb._indexCb;dgMb._indexCb=null;if(c)c(true);
  if(typeof curBook!=="undefined"&&curBook&&curBook.id==="mahabharata")renderBookReader();
 }).catch(function(){
  dgMb.indexState="error";
  var c=dgMb._indexCb;dgMb._indexCb=null;if(c)c(false);
  if(typeof curBook!=="undefined"&&curBook&&curBook.id==="mahabharata")renderBookReader();
 });
}
function dgMbRetry(){dgMb.indexState="";dgMbLoadIndex();renderBookReader()}
function dgMbFileForSec(i){
 if(!dgMb.index)return null;
 var m=dgMbSecMeta(i);if(!m)return null;
 var p=dgMbParva(m.p);
 for(var k=0;k<p.files.length;k++)
  if(i>=p.files[k].from&&i<=p.files[k].to)return p.files[k].f;
 return null;
}
function dgMbLoadChunk(file,cb){
 if(dgMb.chunks[file]){if(cb)cb(true);return}
 if(dgMb.chunkState[file]==="loading"){
  dgMb._chunkCbs=dgMb._chunkCbs||{};(dgMb._chunkCbs[file]=dgMb._chunkCbs[file]||[]).push(cb);return;
 }
 dgMb.chunkState[file]="loading";
 fetch(file).then(function(r){
  if(!r.ok)throw new Error(r.status);return r.json();
 }).then(function(d){
  dgMb.chunks[file]=d;dgMb.chunkState[file]="ready";
  var cbs=(dgMb._chunkCbs&&dgMb._chunkCbs[file])||[];if(dgMb._chunkCbs)dgMb._chunkCbs[file]=[];
  cbs.forEach(function(c){if(c)c(true)});if(cb)cb(true);
  if(typeof curBook!=="undefined"&&curBook&&curBook.id==="mahabharata"&&dgMb.view==="sec"&&dgMbFileForSec(dgMb.sec)===file)renderBookReader();
 }).catch(function(){
  dgMb.chunkState[file]="error";
  var cbs=(dgMb._chunkCbs&&dgMb._chunkCbs[file])||[];if(dgMb._chunkCbs)dgMb._chunkCbs[file]=[];
  cbs.forEach(function(c){if(c)c(false)});if(cb)cb(false);
  if(typeof curBook!=="undefined"&&curBook&&curBook.id==="mahabharata")renderBookReader();
 });
}
function dgMbSecData(i){
 var f=dgMbFileForSec(i);if(!f||!dgMb.chunks[f])return null;
 var p=dgMbParva(dgMbSecMeta(i).p),from=null;
 for(var k=0;k<p.files.length;k++)if(p.files[k].f===f)from=p.files[k].from;
 return dgMb.chunks[f].sections[i-from]||null;
}
function dgMbProgress(){
 var read=Object.keys(dgMb.readRefs).length;
 return {read:read,total:96660,pct:Math.round(read/96660*100)};
}
function dgMbMark(sec,ref){
 dgMb.readRefs[ref]=true;dgMb.readSecs[sec]=true;
 if(typeof readPages!=="undefined"){readPages["mahabharata"]=readPages["mahabharata"]||{};readPages["mahabharata"][sec]=true}
}
function dgMbGoParva(n){
 dgMb.view="parva";dgMb.parva=n;curPage=-2;renderBookReader();
 var pg=document.getElementById("bookPage");if(pg)pg.scrollTop=0;
}
function dgMbGoCover(){
 dgMb.view="cover";curPage=-1;renderBookReader();
 var pg=document.getElementById("bookPage");if(pg)pg.scrollTop=0;
}
function dgMbGoSec(i,verse){
 dgMbLoadIndex(function(ok){
  if(!ok)return;
  var m=dgMbSecMeta(i);if(!m)return;
  dgMb.view="sec";dgMb.sec=i;dgMb.parva=m.p;
  dgMb.verse=Math.max(1,Math.min(verse||1,m.c));
  curPage=i;bookLastPage["mahabharata"]=i;
  dgMbMark(i,m.p+"."+m.a+"."+dgMb.verse);
  var f=dgMbFileForSec(i);
  if(f&&!dgMb.chunks[f])dgMbLoadChunk(f);
  renderBookReader();
  setTimeout(function(){
   var el=document.getElementById("mbv-"+m.p+"-"+m.a+"-"+dgMb.verse);
   if(el&&verse)el.scrollIntoView({block:"start"});
   else{var pg=document.getElementById("bookPage");if(pg)pg.scrollTop=0}
  },40);
 });
}
function dgMbGoRef(ref){
 var m=/^(\d{1,2})\.(\d{1,3})\.(\d{1,4})$/.exec(String(ref||"").trim());
 if(!m)return false;
 dgMbLoadIndex(function(ok){
  if(!ok||!dgMb.index)return;
  var p=dgMbParva(+m[1]);if(!p)return;
  var i=p.first+(+m[2]-1),meta=dgMbSecMeta(i);
  if(!meta||meta.p!==+m[1]||meta.a!==+m[2])return;
  dgMbGoSec(i,Math.min(+m[3],meta.c));
 });
 return true;
}
window.dgMbGoRef=dgMbGoRef;
function dgMbStep(dir){
 var m=dgMbSecMeta(dgMb.sec);if(!m)return;
 var v=dgMb.verse+dir;
 if(v>m.c){if(dgMb.sec<2314)dgMbGoSec(dgMb.sec+1,1);return}
 if(v<1){
  if(dgMb.sec<=0)return;
  var prev=dgMbSecMeta(dgMb.sec-1);dgMbGoSec(dgMb.sec-1,prev.c);return;
 }
 dgMbGoSec(dgMb.sec,v);
}
function dgMbBookmark(ref){
 if(dgMb.bookmark&&dgMb.bookmark.ref===ref)dgMb.bookmark=null;
 else dgMb.bookmark={sec:dgMb.sec,ref:ref};
 renderBookReader();
}
function dgMbGoBookmark(){
 if(dgMb.bookmark)dgMbGoRef(dgMb.bookmark.ref);
}
function dgMbJump(){
 var el=document.getElementById("mbJump");
 if(!el)return;
 var q=el.value.trim();
 var m=/^(?:mahabharata\s*)?(\d{1,2})[.:](\d{1,3})[.:](\d{1,4})$/i.exec(q);
 var box=document.getElementById("mbResults");
 if(m){dgMbGoRef(m[1]+"."+m[2]+"."+m[3]);return}
 if(box)box.innerHTML="<p>"+esc(dgMbT("Write parva.adhyaya.shloka — for example 6.25.1 for the first Gita verse, or 1.1.1 to begin.","पर्व.अध्याय.श्लोक लिखें — उदाहरणतः गीता के पहले श्लोक हेतु 6.25.1, या आरंभ हेतु 1.1.1।"))+"</p>";
}
function dgMbSearch(q){
 var box=document.getElementById("mbResults");if(!box||!dgMb.index)return;
 q=(q||"").trim().toLowerCase();
 if(q.length<2){box.innerHTML="";return}
 var rm=/^(\d{1,2})[.:](\d{1,3})(?:[.:](\d{1,4}))?$/.exec(q);
 if(rm){
  var p=dgMbParva(+rm[1]);
  if(p&&+rm[2]>=1&&+rm[2]<=p.adh){
   var i=p.first+(+rm[2]-1),meta=dgMbSecMeta(i);
   box.innerHTML='<span class="tag" style="color:var(--saffron)">'+esc(t("searchResults"))+'</span>'
    +'<button onclick="dgMbGoSec('+i+','+(rm[3]?Math.min(+rm[3],meta.c):1)+')"><b>'+meta.p+"."+meta.a+(rm[3]?"."+rm[3]:"")+"</b> "+esc(lang==="hi"?meta.hi:meta.en)+"</button>";
   return;
  }
 }
 var toks=q.split(/\s+/).filter(Boolean),res=[];
 for(var i2=0;i2<dgMb.index.sections.length&&res.length<40;i2++){
  var s=dgMb.index.sections[i2];
  var hay=(s.en+" "+s.hi+" "+s.dev+" "+s.sumEn+" "+(s.sumHi||"")+" "+s.p+"."+s.a).toLowerCase();
  if(toks.every(function(w){return hay.indexOf(w)>-1}))res.push({i:i2,s:s});
 }
 var verseRes=[];
 if(dgMb.allLoaded){
  outer:
  for(var fi in dgMb.chunks){
   var secs=dgMb.chunks[fi].sections;
   for(var si=0;si<secs.length;si++){
    var ms=secs[si].mantras;
    for(var mi=0;mi<ms.length;mi++){
     var hay2=(ms[mi][0]+" "+ms[mi][1]+" "+ms[mi][2]).toLowerCase();
     if(toks.every(function(w){return hay2.indexOf(w)>-1})){
      verseRes.push(ms[mi]);if(verseRes.length>=40)break outer;
     }
    }
   }
  }
 }
 var html="";
 if(res.length)html+='<span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Adhyayas — title & summary","अध्याय — शीर्षक व सार"))+" · "+res.length+"</span>"
  +res.map(function(r){return '<button onclick="dgMbGoSec('+r.i+',1)"><b>'+r.s.p+"."+r.s.a+"</b> "+esc(lang==="hi"?r.s.hi:r.s.en)+'<br><span style="color:var(--muted)">'+esc((lang==="hi"&&r.s.sumHi?r.s.sumHi:r.s.sumEn).slice(0,130))+"</span></button>"}).join("");
 if(verseRes.length)html+='<span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Verses — full text","श्लोक — संपूर्ण पाठ"))+" · "+verseRes.length+"</span>"
  +verseRes.map(function(m){return '<button onclick="dgMbGoRef(\''+m[0]+'\')"><b>'+m[0]+"</b> "+esc(m[1].slice(0,90))+"</button>"}).join("");
 if(!html)html="<p>"+esc(t("noResults"))+"</p>";
 if(!dgMb.allLoaded)
  html+='<p style="color:var(--muted)">'+esc(dgMbT("Search above covers adhyaya titles and summaries. For word search inside all 96,660 verses, load the full text once for this visit:","ऊपर की खोज अध्याय-शीर्षक व सार में है। सभी 96,660 श्लोकों के भीतर शब्द-खोज हेतु इस यात्रा के लिए संपूर्ण पाठ एक बार लोड करें:"))
   +' <button type="button" class="tab" onclick="dgMbLoadAllSearch()">'+esc(dgMbT("Load full text for search","खोज हेतु संपूर्ण पाठ लोड करें"))+"</button></p>";
 box.innerHTML=html;
}
function dgMbAllFiles(){
 var files=[];
 if(!dgMb.index)return files;
 dgMb.index.parvas.forEach(function(p){p.files.forEach(function(f){files.push(f.f)})});
 return files;
}
function dgMbLoadAll(onProgress,cb){
 dgMbLoadIndex(function(ok){
  if(!ok){if(cb)cb(false);return}
  var files=dgMbAllFiles(),done=0,failed=false;
  if(!files.length){if(cb)cb(false);return}
  files.forEach(function(f){
   dgMbLoadChunk(f,function(ok2){
    if(!ok2)failed=true;
    done++;if(onProgress)onProgress(done,files.length);
    if(done===files.length){dgMb.allLoaded=!failed;if(cb)cb(!failed)}
   });
  });
 });
}
function dgMbLoadAllSearch(){
 var box=document.getElementById("mbResults");
 if(box)box.innerHTML="<p role=\"status\">"+esc(dgMbT("Loading the complete text parva by parva…","संपूर्ण पाठ पर्व-दर-पर्व लोड हो रहा है…"))+"</p>";
 dgMbLoadAll(function(done,total){
  if(box)box.innerHTML="<p role=\"status\">"+esc(dgMbT("Loading the complete text parva by parva…","संपूर्ण पाठ पर्व-दर-पर्व लोड हो रहा है…"))+" "+done+"/"+total+"</p>";
 },function(ok){
  var inp=document.getElementById("mbSearch");
  if(ok&&inp)dgMbSearch(inp.value);
  else if(box)box.innerHTML="<p>"+esc(dgMbT("The full text could not be loaded just now. Check your connection and try again.","संपूर्ण पाठ अभी लोड नहीं हो सका। अपना इंटरनेट जाँचकर पुनः प्रयास करें।"))+"</p>";
 });
}
function dgMbToolsHTML(){
 var fav=(typeof favBooks!=="undefined"&&favBooks["mahabharata"]);
 return '<div class="gitaTools"><input type="search" id="mbSearch" placeholder="'
  +esc(dgMbT("Search titles & summaries, or 6.25.1…","शीर्षक व सार खोजें, या 6.25.1…"))
  +'" oninput="dgMbSearch(this.value)" aria-label="'+esc(dgMbT("Search within the Mahabharata","महाभारत में खोजें"))+'">'
  +'<label style="font-weight:600">'+esc(t("jumpTo"))+'</label>'
  +'<input type="text" id="mbJump" placeholder="6.25.1" style="max-width:110px" aria-label="'+esc(dgMbT("Parva adhyaya shloka","पर्व अध्याय श्लोक"))+'" onkeydown="if(event.key===\'Enter\')dgMbJump()">'
  +'<button class="cta" onclick="dgMbJump()">'+esc(t("goWord"))+"</button>"
  +'<button class="tab" aria-pressed="'+!!fav+'" onclick="toggleFavBook(\'mahabharata\')">'
  +(fav?"♥ "+esc(dgMbT("Saved for this visit","इस यात्रा के लिए सहेजा गया")):"♡ "+esc(dgMbT("Save for this visit","इस यात्रा के लिए सहेजें")))+"</button>"
  +(dgMb.bookmark?'<button class="tab" onclick="dgMbGoBookmark()">★ '+esc(dgMbT("Bookmark","बुकमार्क"))+" "+esc(dgMb.bookmark.ref)+"</button>":"")
  +'</div><div class="searchRes" id="mbResults"></div>';
}
function dgMbSideHTML(b){
 var pr=dgMbProgress();
 var toc='<button class="tocBtn'+(dgMb.view==="cover"?" on":"")+'" onclick="dgMbGoCover()"><b>❧</b>'+esc(t("coverWord"))+"</button>";
 if(dgMb.index)toc+=dgMb.index.parvas.map(function(p){
  var readAdh=0;
  for(var i=p.first;i<p.first+p.adh;i++)if(dgMb.readSecs[i])readAdh++;
  return '<button class="tocBtn'+(dgMb.view!=="cover"&&dgMb.parva===p.n?" on":"")+'" onclick="dgMbGoParva('+p.n+')"><b>'+p.n+"</b><span>"
   +esc(lang==="hi"?p.hi:p.en)+'<br><small style="color:#d8c5a3">'+p.adh+" "+esc(dgMbT("adhyayas","अध्याय"))+" · "+p.verses.toLocaleString("en-IN")+" "+esc(dgMbT("verses","श्लोक"))
   +(readAdh?" · "+readAdh+"/"+p.adh+" "+esc(dgMbT("read","पढ़े")):"")+"</small></span></button>";
 }).join("");
 return '<div class="bookSide"><button class="ghost" style="margin-bottom:14px" onclick="closeBook()">'+esc(t("backShelf"))+"</button>"
  +coverHTML(b,esc(dgMbT("18 parvas · 2,315 adhyayas · 96,660 verses · complete","18 पर्व · 2,315 अध्याय · 96,660 श्लोक · संपूर्ण")))
  +downloadSideHTML(b)
  +'<div class="tag" style="color:var(--gold);margin:8px 2px">'+esc(t("contents"))+" · "+pr.read.toLocaleString("en-IN")+"/96,660 "+esc(dgMbT("verses read","श्लोक पढ़े"))+" ("+pr.pct+"%) · "+esc(dgMbT("this visit only","केवल इस यात्रा में"))+'</div>'
  +'<div class="progress" style="background:#ffffff22"><i style="width:'+pr.pct+'%"></i></div>'
  +'<div class="tocWrap">'+toc+"</div></div>";
}
function dgMbCoverHTML(b){
 var d=dgMb.index,pr=dgMbProgress();
 var parvaGrid=d.parvas.map(function(p){
  return '<button onclick="dgMbGoParva('+p.n+')"><b>'+p.n+"</b> · "+esc(lang==="hi"?p.hi:p.en)
   +'<br><small style="color:var(--muted)">'+esc(p.dev)+" · "+p.adh+" "+esc(dgMbT("adhyayas","अध्याय"))+" · "+p.verses.toLocaleString("en-IN")+" "+esc(dgMbT("verses","श्लोक"))+"</small></button>";
 }).join("");
 return '<div class="pageIn coverPage"><span class="tag" style="color:var(--saffron)">'+esc(b.cat)+" · "+esc(d.veda)+'</span><div style="height:14px"></div>'
  +coverHTML(b,esc(lang==="hi"?d.extentHi:d.extentEn))
  +bookPlateHTML(b)+"<div>"+bookBadge(b)+"</div>"+downloadPanelHTML(b)
  +"<h3>"+esc(L(b.t))+'</h3><p class="dev" style="font-size:1.3rem;color:var(--saffron)">'+b.dev+"</p>"
  +granthaIntroHTML(b)
  +'<p class="note" style="text-align:left">'+esc(lang==="hi"?d.noteHi:d.noteEn)+"</p>"
  +structHTML(b)+dgMbToolsHTML()
  +'<h4 style="text-align:left;font-family:Cormorant Garamond,serif;font-size:1.5rem;margin:10px 0 4px">'
  +esc(dgMbT("The eighteen parvas","अठारह पर्व"))+'</h4><div class="chGridBtns">'+parvaGrid+"</div>"
  +'<div class="btnRow" style="justify-content:center"><button class="cta" onclick="dgMbGoSec(0,1)">'+esc(t("beginReading"))+"</button>"
  +(typeof bookLastPage!=="undefined"&&typeof bookLastPage["mahabharata"]==="number"&&bookLastPage["mahabharata"]>0
    ?'<button class="tab" onclick="dgMbGoSec('+bookLastPage["mahabharata"]+',1)">'+esc(dgMbT("Continue where you left","जहाँ छोड़ा था वहाँ से"))+"</button>":"")
  +'<button class="tab" onclick="closeBook()">'+esc(t("backShelf"))+"</button></div></div>";
}
function dgMbParvaHTML(b){
 var p=dgMbParva(dgMb.parva);if(!p)return dgMbCoverHTML(b);
 var pr=dgMbProgress();
 var adhBtns="";
 for(var i=p.first;i<p.first+p.adh;i++){
  var s=dgMbSecMeta(i);
  adhBtns+='<button onclick="dgMbGoSec('+i+',1)"><b>'+p.n+"."+s.a+"</b> · "+esc(lang==="hi"?s.hi:s.en)
   +'<br><small style="color:var(--muted)">'+esc(s.dev)+" · "+s.c+" "+esc(dgMbT("verses","श्लोक"))
   +(dgMb.readSecs[i]?" · ✓":"")+"</small></button>";
 }
 return '<div class="pageIn"><span class="tag" style="color:var(--saffron)">'+esc(L(b.t))+" · "+esc(dgMbT("Parva","पर्व"))+" "+p.n+" / 18 · "+p.adh+" "+esc(dgMbT("adhyayas","अध्याय"))+" · "+p.verses.toLocaleString("en-IN")+" "+esc(dgMbT("verses","श्लोक"))+"</span>"
  +"<h3>"+esc(lang==="hi"?p.hi:p.en)+'</h3><p class="dev" style="color:var(--saffron);font-size:1.15rem">'+esc(p.dev)+"</p>"
  +'<div class="progress"><i style="width:'+pr.pct+'%"></i></div>'
  +dgMbToolsHTML()
  +'<div class="upSum"><span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Parva summary (Hindi–English)","पर्व-सार (हिन्दी-अंग्रेज़ी)"))+"</span><p>"
  +esc(lang==="hi"?p.sumHi:p.sumEn)+'</p><p style="color:var(--muted)">'+esc(lang==="hi"?p.sumEn:p.sumHi)+"</p></div>"
  +'<div class="chGridBtns">'+adhBtns+"</div>"
  +'<div class="pageNav"><button class="tab" '+(p.n>1?'onclick="dgMbGoParva('+(p.n-1)+')"':'disabled style="opacity:.45"')+">"+esc(dgMbT("← Previous parva","← पिछला पर्व"))+"</button>"
  +'<span class="pageInd">'+p.n+" / 18</span>"
  +(p.n<18?'<button class="cta" onclick="dgMbGoParva('+(p.n+1)+')">'+esc(dgMbT("Next parva →","अगला पर्व →"))+"</button>"
          :'<button class="cta" onclick="closeBook()">'+esc(t("backShelf"))+"</button>")
  +"</div></div>";
}
function dgMbSecHTML(b){
 var i=dgMb.sec,meta=dgMbSecMeta(i),p=dgMbParva(meta.p),pr=dgMbProgress();
 var data=dgMbSecData(i);
 var head='<div class="pageIn"><span class="tag" style="color:var(--saffron)">'+esc(L(b.t))+" · "+esc(lang==="hi"?p.hi:p.en)+" · "+esc(dgMbT("Adhyaya","अध्याय"))+" "+meta.a+" / "+p.adh+" · "+meta.c+" "+esc(dgMbT("verses","श्लोक"))+"</span>"
  +"<h3>"+esc(lang==="hi"?meta.hi:meta.en)+'</h3><p class="dev" style="color:var(--saffron);font-size:1.15rem">'+esc(meta.dev)+"</p>"
  +'<div class="progress"><i style="width:'+pr.pct+'%"></i></div>'
  +dgMbToolsHTML()
  +'<div class="upSum"><span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Adhyaya summary (Hindi–English)","अध्याय-सार (हिन्दी-अंग्रेज़ी)"))+"</span><p>"+esc(lang==="hi"?meta.sumHi:meta.sumEn)+'</p><p style="color:var(--muted)">'+esc(lang==="hi"?meta.sumEn:meta.sumHi)+"</p></div>";
 var nav='<div class="verseNav"><button class="tab" onclick="dgMbStep(-1)">← '+esc(dgMbT("Previous verse","पिछला श्लोक"))+'</button><span class="pageInd">'
  +meta.p+"."+meta.a+"."+dgMb.verse+" · "+pr.read.toLocaleString("en-IN")+"/96,660 ("+pr.pct+'%)</span><button class="cta" onclick="dgMbStep(1)">'
  +esc(dgMbT("Next verse","अगला श्लोक"))+" →</button></div>";
 if(!data){
  var f=dgMbFileForSec(i),failed=f&&dgMb.chunkState[f]==="error";
  return head+'<p role="status" style="text-align:left">'
   +esc(failed?dgMbT("This parva could not be loaded just now. Check your connection and try again.","यह पर्व अभी लोड नहीं हो सका। अपना इंटरनेट जाँचकर पुनः प्रयास करें।")
              :dgMbT("Loading this parva…","यह पर्व लोड हो रहा है…"))+"</p>"
   +(failed?'<div class="btnRow" style="justify-content:center"><button class="cta" onclick="dgMbRetryChunk()">'+esc(dgMbT("Try again","पुनः प्रयास करें"))+"</button></div>"
           :'<div class="progress"><i style="width:35%"></i></div>')
   +"</div>";
 }
 var verses=data.mantras.map(function(m,k){
  var on=(k+1)===dgMb.verse;
  var bm=dgMb.bookmark&&dgMb.bookmark.ref===m[0];
  return '<article class="verseItem'+(on?" on":"")+'" id="mbv-'+m[0].replace(/\./g,"-")+'"><div class="vHead"><span class="vNum">'+m[0]+'</span><span class="tag" style="color:var(--saffron)">'
   +esc(L(b.t))+" · "+esc(dgMbT("Verse","श्लोक"))+" "+m[0]+"</span>"
   +(dgMb.readRefs[m[0]]?'<span class="vRead">✓</span>':"")
   +'<button class="tab" style="margin-left:auto;padding:6px 14px" aria-pressed="'+!!bm+'" onclick="dgMbBookmark(\''+m[0]+'\')" title="'+esc(dgMbT("Bookmark this verse (this visit)","इस श्लोक को बुकमार्क करें (इस यात्रा में)"))+'">'+(bm?"★":"☆")+" "+m[0]+"</button></div>"
   +'<p class="dev">'+esc(m[1])+'</p><p class="translit">'+esc(m[2])+"</p></article>";
 }).join("");
 var nextSec=i<2314?dgMbSecMeta(i+1):null;
 var readOn="";
 if(nextSec){
  readOn='<div class="upSum"><span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Read on","आगे पढ़ें"))+"</span><p>"
   +esc(dgMbT("Next adhyaya: ","अगला अध्याय: "))+esc(lang==="hi"?nextSec.hi:nextSec.en)+" ("+nextSec.p+"."+nextSec.a+")</p>"
   +'<div class="btnRow"><button class="cta" onclick="dgMbGoSec('+(i+1)+',1)">'+esc(dgMbT("Next adhyaya →","अगला अध्याय →"))+"</button>"
   +(nextSec.p!==meta.p?'<button class="tab" onclick="dgMbGoParva('+nextSec.p+')">'+esc(lang==="hi"?dgMbParva(nextSec.p).hi:dgMbParva(nextSec.p).en)+"</button>":"")
   +"</div></div>";
 }else{
  readOn='<div class="upSum"><span class="tag" style="color:var(--saffron)">'+esc(dgMbT("Read on","आगे पढ़ें"))+"</span><p>"
   +esc(dgMbT("The Mahabharata is complete. Related granthas: the Bhagavad Gita, Ramayana and Shrimad Bhagavata.","महाभारत संपूर्ण हुआ। सम्बन्धित ग्रन्थ: भगवद्गीता, रामायण और श्रीमद्भागवत।"))+"</p>"
   +'<div class="btnRow"><button class="tab" onclick="openBook(\'gita\')">'+esc(dgMbT("Bhagavad Gita","भगवद्गीता"))+'</button><button class="tab" onclick="openBook(\'ramayana\')">'+esc(dgMbT("Ramayana","रामायण"))+'</button><button class="tab" onclick="openBook(\'bhagavata\')">'+esc(dgMbT("Shrimad Bhagavata","श्रीमद्भागवत"))+"</button></div></div>";
 }
 return head+nav+verses+readOn+nav
  +'<div class="pageNav"><button class="tab" '+(i>0?'onclick="dgMbGoSec('+(i-1)+',1)"':'disabled style="opacity:.45"')+">"+esc(dgMbT("← Previous adhyaya","← पिछला अध्याय"))+"</button>"
  +'<button class="tab" onclick="dgMbGoParva('+meta.p+')">'+esc(lang==="hi"?p.hi:p.en)+"</button>"
  +(i<2314?'<button class="cta" onclick="dgMbGoSec('+(i+1)+',1)">'+esc(dgMbT("Next adhyaya →","अगला अध्याय →"))+"</button>"
          :'<button class="cta" onclick="closeBook()">'+esc(t("backShelf"))+"</button>")
  +'</div><p class="note">'+esc(lang==="hi"?dgMb.index.noteHi:dgMb.index.noteEn)+"</p></div>";
}
function dgMbRetryChunk(){
 var f=dgMbFileForSec(dgMb.sec);
 if(f){delete dgMb.chunkState[f];dgMbLoadChunk(f)}
 renderBookReader();
}
function dgMbRender(b){
 if(!dgMb.index){
  dgMbLoadIndex();
  var failed=dgMb.indexState==="error";
  var msg=failed?dgMbT("This book could not be loaded just now. Check your connection and try again.","यह ग्रन्थ अभी लोड नहीं हो सका। अपना इंटरनेट जाँचकर पुनः प्रयास करें।")
                :dgMbT("Loading the Mahabharata index — parvas and adhyayas first, verses parva by parva…","महाभारत की सूची लोड हो रही है — पहले पर्व व अध्याय, श्लोक पर्व-दर-पर्व…");
  $("#bookShell").innerHTML='<div class="bookSide"><button class="ghost" style="margin-bottom:14px" onclick="closeBook()">'+esc(t("backShelf"))+"</button>"
   +coverHTML(b,esc(dgMbT("18 parvas · 2,315 adhyayas · 96,660 verses · complete","18 पर्व · 2,315 अध्याय · 96,660 श्लोक · संपूर्ण")))+"</div>"
   +'<div class="bookPage" id="bookPage"><button class="closeX" onclick="closeBook()" aria-label="'+esc(t("close"))+'">✕</button>'
   +'<div class="pageIn coverPage"><h3>'+esc(L(b.t))+'</h3><p class="dev" style="font-size:1.3rem;color:var(--saffron)">'+b.dev+"</p>"
   +'<p role="status" style="text-align:left">'+esc(msg)+"</p>"
   +(failed?'<div class="btnRow" style="justify-content:center"><button class="cta" onclick="dgMbRetry()">'+esc(dgMbT("Try again","पुनः प्रयास करें"))+"</button></div>"
           :'<div class="progress"><i style="width:35%"></i></div>')
   +"</div></div>";
  return;
 }
 if(typeof curPage==="number"&&curPage>=0&&dgMb.view!=="sec"){
  dgMb.view="sec";dgMb.sec=curPage;dgMb.verse=1;
  var m0=dgMbSecMeta(curPage);if(m0)dgMb.parva=m0.p;
  var f0=dgMbFileForSec(curPage);if(f0&&!dgMb.chunks[f0])dgMbLoadChunk(f0);
 }
 var main=dgMb.view==="parva"?dgMbParvaHTML(b):(dgMb.view==="sec"?dgMbSecHTML(b):dgMbCoverHTML(b));
 $("#bookShell").innerHTML=dgMbSideHTML(b)
  +'<div class="bookPage" id="bookPage"><button class="closeX" onclick="closeBook()" aria-label="'+esc(t("close"))+'">✕</button>'+main+"</div>";
}
if(typeof renderBookReader==="function"){
 var _renderBookReaderMb=renderBookReader;
 renderBookReader=function(){
  if(typeof curBook!=="undefined"&&curBook&&curBook.id==="mahabharata"){dgMbRender(curBook);return}
  return _renderBookReaderMb();
 };
}
if(typeof openBook==="function"){
 var _openBookMb=openBook;
 openBook=function(id,page){
  if(id==="mahabharata"){
   if(typeof page==="number"&&page>=0){dgMb.view="sec";dgMb.sec=page;dgMb.verse=1}
   else if(dgMb.view==="sec"&&typeof page!=="number"){/* keep place */}
   else dgMb.view="cover";
  }
  return _openBookMb(id,page);
 };
}
/* Mahabharata download: PDF (book-style) and Text only, parva by
   parva; large parvas split into ~600-verse PDF parts. The whole
   Mahabharata counts as one download only when every part of the
   same format has been delivered. Chunks are fetched only for the
   part being downloaded. */
var dgMbDlToken=null;
window.dgMbDlCancel=function(){if(dgMbDlToken)dgMbDlToken.cancelled=true};
function dgMbSubparts(){
 var parts=[];
 dgMb.index.parvas.forEach(function(p){
  var from=p.first,count=0,sub=0;
  for(var i=p.first;i<p.first+p.adh;i++){
   count+=dgMbSecMeta(i).c||0;
   if(count>=600&&i<p.first+p.adh-1){
    parts.push({parva:p.n,sub:sub++,from:from,to:i+1,entries:count});
    from=i+1;count=0;
   }
  }
  if(from<p.first+p.adh)parts.push({parva:p.n,sub:sub,from:from,to:p.first+p.adh,entries:count});
  var mine=parts.filter(function(x){return x.parva===p.n});
  if(mine.length>1&&mine[mine.length-1].entries<200){
   var last=parts.pop();
   parts[parts.length-1].to=last.to;
   parts[parts.length-1].entries+=last.entries;
  }
 });
 parts.forEach(function(x,i){x.globalIdx=i});
 return parts;
}
function dgMbDownloadModal(keepLang){
 var b=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
 if(!keepLang)dlChosenLang=lang;
 dgMbLoadIndex(function(ok){
  if(!ok)return;
  var parts=dgMb.index.parvas.map(function(p){
   var pdfBtn=p.verses<=900
    ?"dgMbDownload('pdf',"+p.n+",0)"
    :"dgMbPdfParts("+p.n+")";
   return '<div class="dlPart"><span><b>'+esc(dgMbT("Parva","पर्व"))+" "+p.n+"</b> · "+esc(lang==="hi"?p.hi:p.en)
    +" <small>("+p.adh+" "+esc(dgMbT("adhyayas","अध्याय"))+" · "+p.verses.toLocaleString("en-IN")+" "+esc(dgMbT("verses","श्लोक"))+")</small></span>"
    +'<span class="dlPartBtns"><button type="button" class="tab" onclick="'+pdfBtn+'">PDF</button>'
    +'<button type="button" class="tab" onclick="dgMbDownload(\'txt\','+p.n+',0)">Text</button></span></div>';
  }).join("");
  dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT("close"))+'">✕</button>'
   +'<span class="tag" style="color:var(--saffron)">'+esc(b.cat)+'</span>'
   +'<h3 class="qpTitle">'+esc(dlT("title"))+'</h3>'
   +'<p class="qpBook">'+esc(L(b.t))+' · <span class="dev">'+esc(b.dev)+"</span></p>"
   +'<p class="qpNote">'+esc(dlT("completeSub"))+"</p>"
   +'<p class="qpNote"><b id="dlLimitLine">'+esc(dlLimitText(b))+'</b> · '+esc(dlT("freeRule"))+'</p>'
   +'<p class="qpNote" id="dlExhaustedMsg"'+(dlRemaining(b.id)>0?' hidden':'')+'>'+esc(dlT("exhausted"))+'</p>'
   +'<div class="btnRow" id="dlUnlockRow" style="justify-content:flex-start;margin-top:10px"'+(dlRemaining(b.id)>0?' hidden':'')+'>'+dlUnlockBtnHTML()+'</div>'
   +dlLangChooserHTML()
   +'<div class="dlProg" id="dlProg" hidden><div class="progress"><i id="dlProgBar" style="width:0%"></i></div>'
   +'<p id="dlProgText" role="status"></p></div>'
   +'<h4 class="dlStep"><b>2</b>'+esc(dlT("chooseFormat"))+'</h4><p class="qpNote">'+esc(dlT("parts"))+'</p><div class="dlParts" id="dgMbDlParts">'+parts+"</div></div>";
  dlModalEl().classList.add("open");
 });
}
function dgMbPdfParts(parvaN){
 var p=dgMbParva(parvaN);if(!p)return;
 var mine=dgMbSubparts().filter(function(x){return x.parva===parvaN});
 var box=document.getElementById("dgMbDlParts");if(!box)return;
 box.innerHTML='<div class="dlPart"><span><b>'+esc(lang==="hi"?p.hi:p.en)+'</b> · PDF</span>'
  +'<span class="dlPartBtns"><button type="button" class="tab" onclick="dgMbDownloadModal(1)">'+esc(dgMbT("← All parvas","← सभी पर्व"))+'</button></span></div>'
  +mine.map(function(x){
    var a=dgMbSecMeta(x.from),z=dgMbSecMeta(x.to-1);
    return '<div class="dlPart"><span><b>'+esc(dlT("part"))+" "+(x.sub+1)+" / "+mine.length+"</b> · "
     +esc(lang==="hi"?a.hi:a.en)+" — "+esc(lang==="hi"?z.hi:z.en)
     +" <small>("+x.entries.toLocaleString("en-IN")+" "+esc(dlT("entries"))+")</small></span>"
     +'<span class="dlPartBtns"><button type="button" class="tab" onclick="dgMbDownload(\'pdf\','+parvaN+','+x.sub+')">PDF</button></span></div>';
   }).join("");
}
function dgMbDownload(format,parvaN,subIdx){
 if(format!=="pdf"&&format!=="txt")return;
 var code=dlChosenLang||lang;
 var b=BOOKS.filter(function(x){return x.id==="mahabharata"})[0];
 var prog=document.getElementById("dlProg"),bar=document.getElementById("dlProgBar"),txt=document.getElementById("dlProgText");
 function setPct(pct,label){
  if(prog)prog.hidden=false;
  if(bar)bar.style.width=Math.max(2,Math.min(100,pct))+"%";
  if(txt)txt.textContent=label||(dlT("preparing")+" "+Math.round(pct)+"%");
 }
 if(dlRemaining(b.id)<=0){
  var ex=document.getElementById("dlExhaustedMsg");if(ex){ex.hidden=false;ex.textContent=dlT("exhausted")}
  var row=document.getElementById("dlUnlockRow");if(row)row.hidden=false;
  setPct(100,dlT("exhausted"));
  return;
 }
 var token={cancelled:false};
 dgMbDlToken=token;
 setPct(4);
 dgMbLoadIndex(function(ok){
  if(token.cancelled)return;
  if(!ok){setPct(100,dlT("error"));return}
  var p=dgMbParva(parvaN);if(!p){setPct(100,dlT("error"));return}
  var allParts=dgMbSubparts();
  var mine=allParts.filter(function(x){return x.parva===parvaN});
  var from,to,partLabel,globalIdx=-1;
  if(format==="pdf"&&p.verses>900){
   var part=mine[subIdx||0];if(!part){setPct(100,dlT("error"));return}
   from=part.from;to=part.to;globalIdx=part.globalIdx;
   partLabel=(code==="hi"?"पर्व":"Parva")+" "+parvaN+" / 18 · "+dlT("part",code)+" "+(part.sub+1)+" / "+mine.length;
  }else{
   from=p.first;to=p.first+p.adh;
   partLabel=(code==="hi"?"पर्व":"Parva")+" "+parvaN+" / 18";
   if(format==="pdf"&&mine.length)globalIdx=mine[0].globalIdx;
  }
  var files=p.files.filter(function(f){return f.to>=from&&f.from<to}).map(function(f){return f.f});
  var done=0,failed=false;
  if(!files.length){setPct(100,dlT("error"));return}
  files.forEach(function(f){
   dgMbLoadChunk(f,function(ok2){
    if(token.cancelled)return;
    if(!ok2)failed=true;
    done++;setPct(4+done/files.length*36);
    if(done<files.length)return;
    if(failed){setPct(100,dlT("error"));return}
    var secs=[];
    if(format==="txt"||!subIdx){
     secs.push({en:p.en+" — Parva summary",hi:p.hi+" — पर्व-सार",dev:p.dev,
      sumEn:p.sumEn,sumHi:p.sumHi,entries:[]});
    }
    for(var i=from;i<to;i++){
     var meta=dgMbSecMeta(i),data=dgMbSecData(i);
     if(!meta||!data){setPct(100,dlT("error"));return}
     secs.push({en:meta.en,hi:meta.hi,dev:meta.dev,sumEn:meta.sumEn,sumHi:meta.sumHi||"",
      entries:data.mantras.map(function(m){return {ref:m[0],dev:m[1],iast:m[2],hi:"",en:""}})});
    }
    var total=secs.reduce(function(n,x){return n+x.entries.length},0);
    var data2={sections:secs,total:total,complete:true,
     noteEn:dgMb.index.noteEn||"",noteHi:dgMb.index.noteHi||""};
    function finish(local){
     if(token.cancelled)return;
     var dg=local.dg||{};local.dg=dg;
     dg.extent=code==="hi"?dgMb.index.extentHi:dgMb.index.extentEn;
     if(!dg.languageNote)dg.languageNote=dlT("languageNote",code);
     if(!dg.sourceNote)dg.sourceNote=code==="hi"?(dgMb.index.noteHi||""):(dgMb.index.noteEn||"");
     local.sections.forEach(function(sec){sec.dgLabels=dg.labels;sec.dgCode=dg.code});
     var filename="divine-gurukul-mahabharata-"+code+"-complete-parva-"+parvaN
      +(format==="pdf"&&p.verses>900?"-part-"+((subIdx||0)+1):"")+"."+format;
     function record(){
      if(format==="txt"){
       dlMarkParts(b,"txt",mine.map(function(x){return x.globalIdx}),allParts.length);
      }else{
       dlRecordDownload(b,globalIdx,"pdf",allParts.length);
      }
     }
     if(format==="txt"){
      setPct(80);
      var text=dgBookText(b,local,partLabel);
      if(token.cancelled)return;
      dgTriggerDownload(new Blob([text],{type:"text/plain;charset=utf-8"}),filename);
      record();
      setPct(100,dlT("done")+" · "+partLabel+" · "+dlLimitText(b));
      return;
     }
     setPct(48);
     dgLoadPdfEngine().then(function(){
      if(token.cancelled)return null;
      var author=dg.author||((typeof BOOK_AUTHORS!=="undefined"&&BOOK_AUTHORS[b.id])?(code==="hi"?BOOK_AUTHORS[b.id].hi:BOOK_AUTHORS[b.id].en):"");
      var glyph=b.glyph||"ॐ";
      if(code!=="en"&&code!=="hi"&&code!=="mr"&&code!=="sa"&&typeof dgScript==="function"){
       try{glyph=dgScript(glyph,code)||glyph}catch(e){}
      }
      return window.dgBuildBookPdf({
       book:b,local:local,partLabel:partLabel,author:author,glyph:glyph,
       languageNote:dg.languageNote,sourceNote:dg.sourceNote,
       sourceNoteLabel:dlT("sourceNote",code),closingTranslation:dlT("closing",code),
       iti:(dg.labels&&dg.labels.iti)||"इति",
       onProgress:function(pct){setPct(48+pct*0.48)},
       isCancelled:function(){return token.cancelled}
      }).then(function(result){
       if(token.cancelled)return;
       dgTriggerDownload(result.blob,filename);
       record();
       setPct(100,dlT("done")+" · "+partLabel+" · "+result.pageCount+" pp. · "+dlLimitText(b));
      });
     }).catch(function(){if(!token.cancelled)setPct(100,dlT("error"))});
    }
    if(window.dgPrepareDownload){
     dgPrepareDownload(b,data2,0,secs.length,function(pct){setPct(40+pct*0.08)},code)
      .then(finish)
      .catch(function(){if(!token.cancelled)setPct(100,dlT("error"))});
    }else{
     setPct(100,dlT("error"));
    }
   });
  });
 });
}
if(typeof openBookDownload==="function"){
 var _openBookDownloadMb=openBookDownload;
 openBookDownload=function(id){
  if(id==="mahabharata"){dgMbDownloadModal();return}
  return _openBookDownloadMb(id);
 };
}


/* expose Mahabharata reader handlers for inline onclick (this script is scoped) */
window.dgMb=dgMb;window.dgMbRetry=dgMbRetry;window.dgMbGoParva=dgMbGoParva;window.dgMbGoCover=dgMbGoCover;window.dgMbGoSec=dgMbGoSec;window.dgMbGoRef=dgMbGoRef;window.dgMbStep=dgMbStep;window.dgMbBookmark=dgMbBookmark;window.dgMbGoBookmark=dgMbGoBookmark;window.dgMbJump=dgMbJump;window.dgMbSearch=dgMbSearch;window.dgMbLoadAllSearch=dgMbLoadAllSearch;window.dgMbRetryChunk=dgMbRetryChunk;window.dgMbDownload=dgMbDownload;window.dgMbDownloadModal=dgMbDownloadModal;window.dgMbPdfParts=dgMbPdfParts;

var HERB_ALIASES={
 "Guduchi":"giloy","Amalaki":"amla awla","Haridra":"haldi","Shunthi / Ardraka":"adrak sonth",
 "Haritaki":"harad","Bibhitaki":"baheda bahera","Yashtimadhu":"mulethi","Tvak":"dalchini",
 "Ela":"elaichi","Lavanga":"laung","Maricha":"kali mirch","Yavani":"ajwain","Jiraka":"jeera",
 "Dhanyaka":"dhaniya","Methika":"methi","Mishreya":"saunf","Hingu":"hing","Rasona":"lahsun",
 "Palandu":"pyaz","Jatiphala":"jaiphal","Keshara":"kesar","Kumari":"aloe vera ghritkumari",
 "Shigru":"sahjan moringa drumstick","Bilva":"bel","Dadima":"anar","Draksha":"angur",
 "Jambu":"jamun","Amra":"aam mango","Narikela":"nariyal","Kharjura":"khajur","Tila":"til",
 "Atasi":"alsi","Yava":"jau","Ikshu":"ganna","Shali":"chawal dhan","Mudga":"moong",
 "Masha":"urad","Karavellaka":"karela","Meshashringi":"gudmar","Kulattha":"kulthi",
 "Chandana":"chandan","Ushira":"khas","Kamala":"kamal","Japa":"gudhal","Shatapatrika":"gulab",
 "Parijata":"harsingar","Madayantika":"mehndi","Ashvattha":"peepal","Nyagrodha":"bargad",
 "Udumbara":"gular","Kapikacchu":"kaunch","Eranda":"arandi castor","Vasa":"adusa",
 "Kiratatikta":"chirayta","Katuki":"kutki","Manjishtha":"manjeeth","Sariva":"anantmool",
 "Bhringaraja":"bhangra","Gokshura":"gokhru","Punarnava":"gadahpurna","Khadira":"khair",
 "Aragvadha":"amaltas","Babbul":"babul","Palasha":"dhak","Madhuka":"mahua",
 "Vatsanabha":"meetha vish aconite","Dhatura":"dhatura","Karavira":"kaner oleander",
 "Gunja":"ratti","Kupilu / Vishamushti":"kuchla","Langali":"kalihari","Arka":"aak madar",
 "Snuhi":"thuhar sehund","Bhallataka":"bhilava"
};

/* Forgiving Aushadhi search (2026-12-15 z16): verified common-name
   synonyms merged into HERB_ALIASES (every key checked against the
   HERBS data; absent herbs such as badam, akhrot, kapoor, pudina,
   sarson, kela and imli are deliberately not mapped), plus loose
   Hinglish transliteration folding applied to both query and fields
   in herbScore below. Displayed names/facts are never altered. */
var HERB_EXTRA_ALIASES = {
    "Tulsi": "tulasi", "Neem": "nimba",
    "Ashwagandha": "asgand", "Brahmi": "brahami",
    "Shatavari": "satawari satavar", "Pippali": "pippal",
    "Shankhpushpi": "shankhapushpi sankhpushpi",
    "Mandukaparni": "gotu kola", "Bala": "bariyara",
    "Varuna": "barna", "Kanchanara": "kachnar",
    "Shigru": "munga", "Musta": "nagarmotha",
    "Kutaja": "indrajau", "Kalmegha": "bhunimb",
    "Kantakari": "kateri", "Brihati": "badi kateri",
    "Nirgundi": "sambhalu", "Devadaru": "devdar",
    "Agnimantha": "arani", "Patala": "padal",
    "Gambhari": "khamer", "Shyonaka": "sonapatha",
    "Shalaparni": "sarivan", "Prishniparni": "pithvan",
    "Atibala": "kanghi", "Kapikacchu": "kewanch",
    "Kapittha": "kaitha", "Bijapura": "bijora",
    "Shatapushpa": "soya", "Kankola": "kabab chini sheetal chini",
    "Nagakeshara": "nagkesar", "Agaru": "ood",
    "Durva": "doob", "Madayantika": "mehendi",
    "Bakuchi": "babchi", "Daruharidra": "daruhaldi",
    "Shirisha": "siris", "Karanja": "karanj",
    "Saptaparni": "chhativan", "Ativisha": "atis",
    "Parpata": "pittapapda", "Asana / Vijayasara": "vijaysar",
    "Shalmali": "semal", "Dhataki": "dhay ke phool",
    "Karkatashringi": "kakdasingi", "Talisha": "talispatra",
    "Shati": "kachri", "Kushtha": "kuth",
    "Jyotishmati": "malkangni", "Kushmanda": "petha kumhada",
    "Trivrit": "nishoth", "Apamarga": "chirchita",
    "Asthishrinkhala": "hadjod", "Sahachara": "piyabasa",
    "Jayapala": "jamalgota"
  };
Object.keys(HERB_EXTRA_ALIASES).forEach(function(k){
 HERB_ALIASES[k]=((HERB_ALIASES[k]||"")+" "+HERB_EXTRA_ALIASES[k]).trim();
});
var HERB_WORD_VARIANTS = {
    brahami: "brahmi", shankhapushpi: "shankhpushpi",
    sankhpushpi: "shankhpushpi", dhania: "dhaniya",
    giloe: "giloy", amlaki: "amalaki", mulathi: "mulethi",
    lasun: "lahsun", sonf: "saunf", pippal: "pippali",
    mehendi: "mehndi", tulasi: "tulsi", satavar: "shatavari",
    pashanbhed: "pashanabheda", yastimadhu: "yashtimadhu",
    guduchi: "guduchi", haridra: "haridra", nimba: "nimba"
  };
function dgHerbLoose(s){
 s=fold(s);
 s=s.replace(/\b[a-z]+\b/g,function(w){return HERB_WORD_VARIANTS[w]||w});
 s=s.replace(/ee/g,"i").replace(/oo/g,"u").replace(/aa/g,"a");
 s=s.replace(/chh/g,"ch").replace(/sh/g,"s").replace(/ph/g,"f");
 s=s.replace(/ksh/g,"x").replace(/jna/g,"gya");
 s=s.replace(/kh/g,"k").replace(/gh/g,"g").replace(/jh/g,"j")
    .replace(/th/g,"t").replace(/dh/g,"d").replace(/bh/g,"b")
    .replace(/ch/g,"c");
 s=s.replace(/w/g,"v").replace(/z/g,"j");
 s=s.replace(/([a-z])\1+/g,"$1");
 s=s.replace(/\b([a-z]{4,})a\b/g,"$1");
 return s;
}
function dgHerbTokenHit(fieldText,tok){
 if(!tok)return false;
 if(tok.length>=5)return fieldText.indexOf(tok)>-1;
 var words=fieldText.split(" ");
 for(var i=0;i<words.length;i++){
  if(words[i]===tok)return true;
  if(tok.length===3&&/[a-z]/.test(tok)&&words[i].indexOf(tok)===0)return true;
  if(tok.length===4&&words[i].indexOf(tok)===0)return true;
 }
 return false;
}
window.dgHerbAliases=HERB_ALIASES;
window.dgHerbLoose=dgHerbLoose;
var herbFavOnly=false,herbToxicOnly=false;
var herbVirya="all",herbRasa="all";
var HERB_VIRYA_OPTS=[["Sheeta","शीत"],["Ushna","उष्ण"]];
var HERB_RASA_OPTS=[["Madhura","मधुर"],["Amla","अम्ल"],["Lavana","लवण"],["Katu","कटु"],["Tikta","तिक्त"],["Kashaya","कषाय"]];
function herbViryaTokens(h){return String((h&&h.virya)||"").split(/[^A-Za-z]+/).filter(Boolean)}
function herbViryaMatch(h,v){return !v||v==="all"||herbViryaTokens(h).indexOf(v)>-1}
function herbRasaTokens(h){return String((h&&h.rasa)||"").split(",").map(function(s){return s.trim()}).filter(Boolean)}
function herbRasaMatch(h,v){return !v||v==="all"||herbRasaTokens(h).indexOf(v)>-1}
function dgHerbViryaRasaControls(){
 var vSel=$("#herbVirya"),rSel=$("#herbRasa");
 if(vSel){
  vSel.innerHTML='<option value="all">'+esc(hu("all"))+" ("+HERBS.length+")</option>"+HERB_VIRYA_OPTS.map(function(o){
   var n=HERBS.filter(function(h){return herbViryaMatch(h,o[0])}).length;
   return '<option value="'+o[0]+'">'+esc(T(o[0],o[1]))+" ("+n+")</option>"}).join("");
  vSel.value=herbVirya;
 }
 if(rSel){
  rSel.innerHTML='<option value="all">'+esc(hu("all"))+" ("+HERBS.length+")</option>"+HERB_RASA_OPTS.map(function(o){
   var n=HERBS.filter(function(h){return herbRasaMatch(h,o[0])}).length;
   return '<option value="'+o[0]+'">'+esc(T(o[0],o[1]))+" ("+n+")</option>"}).join("");
  rSel.value=herbRasa;
 }
}
(function(){
 var vSel=$("#herbVirya"),rSel=$("#herbRasa");
 if(vSel&&!vSel.dataset.dgBound){vSel.dataset.dgBound="1";vSel.addEventListener("change",function(){herbVirya=this.value;herbLimit=24;renderHerbs()})}
 if(rSel&&!rSel.dataset.dgBound){rSel.dataset.dgBound="1";rSel.addEventListener("change",function(){herbRasa=this.value;herbLimit=24;renderHerbs()})}
 var clr=$("#herbClear");
 if(clr&&!clr.dataset.dgBound){clr.dataset.dgBound="1";clr.addEventListener("click",function(){herbVirya="all";herbRasa="all";var v=$("#herbVirya"),r=$("#herbRasa");if(v)v.value="all";if(r)r.value="all";if(typeof clearHerbFilters==="function")clearHerbFilters()})}
})();
function herbScore(h,q){
 var fq=dgHerbLoose(q);
 var tokens=fq.split(" ").filter(Boolean);
 if(!tokens.length)return 0;
 var fields=[
  {text:dgHerbLoose(h.n+" "+h.sa+" "+h.hi),w:8},
  {text:dgHerbLoose(h.en+" "+(HERB_ALIASES[h.n]||"")),w:6},
  {text:dgHerbLoose(h.s),w:5},
  {text:dgHerbLoose(h.fam+" "+herbCatLabel(h.cat)+" "+h.parts.join(" ")),w:3},
  {text:dgHerbLoose((h.u?h.u.en+" "+h.u.hi:"")+" "+(h.refs||[]).join(" ")+" "+h.rasa+" "+h.guna+" "+h.virya+" "+h.vipaka+" ayurveda herb aushadhi औषधि दवाई"),w:1}
 ];
 var score=0;
 for(var i=0;i<tokens.length;i++){
  var best=0;
  for(var j=0;j<fields.length;j++)if(dgHerbTokenHit(fields[j].text,tokens[i]))best=Math.max(best,fields[j].w);
  if(!best)return -1;
  score+=best;
 }
 var aliasWords=dgHerbLoose(HERB_ALIASES[h.n]||"").split(" ").filter(Boolean);
 if(dgHerbLoose(h.n)===fq||dgHerbLoose(h.hi)===fq||aliasWords.indexOf(fq)>-1||dgHerbLoose(HERB_ALIASES[h.n]||"")===fq)score+=24;
 else if(dgHerbLoose(h.n).indexOf(fq)===0)score+=10;
 return score;
}
if(typeof herbHay==="function"){
 herbHay=function(h){
  return fold(h.n+" "+h.sa+" "+h.hi+" "+h.en+" "+h.s+" "+h.fam+" "+(HERB_ALIASES[h.n]||"")+" "+herbCatLabel(h.cat)+" "+h.parts.join(" ")+" "+h.rasa+" ayurveda herb aushadhi औषधि दवाई");
 };
}
if(typeof renderHerbs==="function"){
 renderHerbs=function(){
  renderHerbControls();
  dgHerbViryaRasaControls();
  var q=($("#herbSearch").value||"").trim();
  var scored=[];
  herbSorted().forEach(function(x){
   var h=x.h;
   if(herbCat!=="all"&&h.cat!==herbCat)return;
   if(herbDosha!=="all"&&h.dosha.indexOf(herbDosha)<0)return;
   if(herbPart!=="all"&&h.parts.indexOf(herbPart)<0)return;
   if(!herbViryaMatch(h,herbVirya))return;
   if(!herbRasaMatch(h,herbRasa))return;
   if(herbLetter!=="all"&&h.n.charAt(0).toUpperCase()!==herbLetter)return;
   if(herbFavOnly&&!(typeof favHerbs!=="undefined"&&favHerbs[x.i]))return;
   if(herbToxicOnly&&!h.toxic)return;
   var sc=herbScore(h,q);
   if(sc<0)return;
   scored.push({h:h,i:x.i,score:sc});
  });
  if(q)scored.sort(function(a,b){return b.score-a.score||a.h.n.localeCompare(b.h.n)});
  herbList=scored;
  var shown=Math.min(herbLimit,herbList.length);
  $("#herbCount").textContent="";
  var moreBtn=$("#herbMore");
  moreBtn.style.display=herbList.length>shown?"":"none";
  moreBtn.textContent=hu("showMore")+" ("+(herbList.length-shown)+" "+hu("plants")+")";
  $("#herbGrid").innerHTML=herbList.length?herbList.slice(0,shown).map(function(x){
   var h=x.h;
   return '<button type="button" class="card herbCard" onclick="openHerb('+x.i+')" aria-label="'+esc(h.n+" — "+hu("open"))+'">'
    +'<span class="herbTop"><span class="herbMono dev" aria-hidden="true">'+esc(h.sa.charAt(0))+"</span>"
    +(h.toxic?'<span class="herbBadge toxic">'+esc(hu("poison"))+"</span>":'<span class="herbBadge">'+esc(herbCatLabel(h.cat))+"</span>")+"</span>"
    +herbCardPhoto(h)
    +"<h3>"+esc(h.n)+' · <span class="dev">'+esc(h.sa)+"</span></h3>"
    +'<p class="bot">'+esc(h.s)+"</p>"
    +'<p class="herbMeta"><b>'+esc(h.hi)+"</b> · "+esc(h.en)+" · "+esc(h.fam)+"</p>"
    +"<p>"+esc(L(h.u))+"</p>"
    +'<p class="herbMeta"><b>'+esc(hu("part"))+":</b> "+esc(herbPartsText(h))+"<br><b>"+esc(hu("doshaPac"))+":</b> "+esc(herbDoshaText(h))+"</p>"
    +'<p class="herbMeta"><b>'+esc(T("Virya","वीर्य"))+":</b> "+esc(h.virya)+" · <b>"+esc(T("Rasa","रस"))+":</b> "+esc(h.rasa)+"</p>"
    +'<span class="herbOpen">'+esc(hu("open"))+"</span></button>";
  }).join(""):"<p>"+t("noResults")+"</p>";
  dg68HerbChips();
  if(curHerb!==null)renderHerbDetail();
 };
}
function dg68HerbChips(){
 var bar=$("#dg68HerbBar");if(!bar)return;
 var favN=typeof favHerbs!=="undefined"?Object.keys(favHerbs).filter(function(k){return favHerbs[k]}).length:0;
 var toxN=HERBS.filter(function(h){return h.toxic}).length;
 bar.innerHTML=
  '<button type="button" class="dg68Chip'+(herbFavOnly?" on":"")+'" aria-pressed="'+herbFavOnly+'" onclick="dg68HerbFav()">♥ '
   +esc(T("Favourites (this visit)","पसंदीदा (इस यात्रा में)"))+(favN?" ("+favN+")":"")+"</button>"
  +'<button type="button" class="dg68Chip danger'+(herbToxicOnly?" on":"")+'" aria-pressed="'+herbToxicOnly+'" onclick="dg68HerbToxic()">⚠ '
   +esc(T("Toxic only","केवल विषाक्त"))+" ("+toxN+")</button>"
  +'<span style="align-self:center;color:var(--muted)">'+esc(T("Popular:","लोकप्रिय:"))+"</span>"
  +["Tulsi","गिलोय","Giloy","Ashwagandha","आँवला","Brahmi","Neem"].map(function(n){
     return '<button type="button" class="dg68Chip" onclick="dg68HerbSearch(\''+n+'\')" aria-label="'+esc(T("Search for ","खोजें: ")+n)+'">'+esc(n)+"</button>";
   }).join("");
}
if(typeof clearHerbFilters==="function"){var _clearHerbFilters=clearHerbFilters;clearHerbFilters=function(){herbFavOnly=false;herbToxicOnly=false;herbVirya="all";herbRasa="all";var _v=$("#herbVirya"),_r=$("#herbRasa");if(_v)_v.value="all";if(_r)_r.value="all";_clearHerbFilters()}}
window.dg68HerbFav=function(){herbFavOnly=!herbFavOnly;herbLimit=24;renderHerbs()};
window.dg68HerbToxic=function(){herbToxicOnly=!herbToxicOnly;herbLimit=24;renderHerbs()};
window.dg68HerbSearch=function(n){var i=$("#herbSearch");if(i)i.value=n;herbLimit=24;renderHerbs()};
window.dg68DoshaFilter=function(d){
 herbDosha=d;herbLimit=24;renderHerbs();
 var el=$("#herbSearch");if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
};
function dg68AyurvedaExtra(){
 var sec=$("#ayurveda");if(!sec)return;
 var old=$("#dg68AyuExtra");if(old)old.remove();
 var wrap=document.createElement("div");wrap.id="dg68AyuExtra";
 var trayi=[
  ["charaka","Charaka Samhita","चरकसंहिता",
   "Internal medicine (kaya chikitsa): the philosophy of Ayurveda, diagnosis, rasayana, and the ethics of the physician.",
   "काय-चिकित्सा: आयुर्वेद का दर्शन, निदान, रसायन और वैद्य का आचार।"],
  ["sushruta","Sushruta Samhita","सुश्रुतसंहिता",
   "Surgery (shalya tantra): detailed anatomy, surgical instruments and procedures — Sushruta is honoured as a father of surgery.",
   "शल्य-तन्त्र: विस्तृत शारीर, शल्य-उपकरण और विधियाँ — सुश्रुत शल्य-चिकित्सा के जनक माने जाते हैं।"],
  ["ashtanga-hridaya","Ashtanga Hridaya","अष्टाङ्गहृदयम्",
   "The 'heart of the eight branches' — Vagbhata's concise, poetic synthesis of Charaka and Sushruta, still memorised by students today.",
   "'अष्टाङ्ग का हृदय' — वाग्भट का चरक और सुश्रुत का संक्षिप्त, काव्यमय सार, आज भी विद्यार्थी कण्ठस्थ करते हैं।"]
 ];
 var dina=[
  ["Brahma Muhurta","ब्रह्म मुहूर्त","Wake before dawn","प्रातः जागरण","Rise in the quiet hour before sunrise, when the mind is sattvic. Offer gratitude and set the day's intention.","सूर्योदय से पहले के शान्त समय में उठें, जब मन सात्त्विक होता है। कृतज्ञता अर्पित करें और दिन का संकल्प लें।"],
  ["Ushapana","उषापान","Warm water","गुनगुना जल","Sip warm water to gently awaken digestion and elimination.","गुनगुना जल पिएँ — पाचन और मल-विसर्जन सहज जागते हैं।"],
  ["Shaucha & Danta Dhavana","शौच व दन्तधावन","Cleansing & oral care","शुद्धि व मुख-परिचर्या","Wash, clean the teeth (traditionally with neem datun), scrape the tongue, rinse the eyes.","स्नान-शुद्धि, दाँतों की सफ़ाई (परम्परा में नीम की दातुन), जिह्वा-निर्लेखन, नेत्र-प्रक्षालन।"],
  ["Abhyanga","अभ्यङ्ग","Oil massage","तैल-मर्दन","Warm sesame or coconut oil massaged into the body nourishes skin and calms Vata.","गुनगुना तिल या नारियल तेल शरीर पर मलने से त्वचा पुष्ट होती है और वात शान्त होता है।"],
  ["Vyayama","व्यायाम","Exercise","व्यायाम","Move to half one's capacity — Surya Namaskar, walking, traditional games — until light perspiration.","अपनी क्षमता के आधे तक गति करें — सूर्यनमस्कार, टहलना, पारम्परिक खेल — हल्का पसीना आने तक।"],
  ["Snana","स्नान","Bathing","स्नान","A refreshing bath after exercise, traditionally with herbal powders (ubtan).","व्यायाम के बाद ताज़गी भरा स्नान, परम्परा में उबटन सहित।"],
  ["Dhyana & Patha","ध्यान व पाठ","Meditation & study","ध्यान व अध्ययन","Morning meditation, mantra, and study while the mind is clear.","मन स्पष्ट रहते प्रातः ध्यान, मन्त्र और अध्ययन।"],
  ["Ahara","आहार","Mindful meals","सजग भोजन","Eat the largest meal at midday when agni is strongest; eat seated, calm, and without distraction.","सबसे बड़ा भोजन मध्याह्न में लें जब अग्नि प्रबल होती है; बैठकर, शान्त, बिना ध्यान-भंग के खाएँ।"],
  ["Sandhya","सन्ध्या","Evening reflection","सायं चिन्तन","Light a diya at dusk, review the day, forgive and release.","गोधूलि में दीया जलाएँ, दिन का अवलोकन करें, क्षमा करें और छोड़ दें।"],
  ["Nidra","निद्रा","Early sleep","शीघ्र शयन","Sleep by about 10 pm, in the Kapha hours, for deep restoration.","लगभग रात 10 बजे, कफ-काल में सोएँ — गहरी पुनःपूर्ति के लिए।"]
 ];
 wrap.innerHTML=
  '<h3 class="dg68Head"><span class="dev" style="color:var(--saffron)">बृहत् त्रयी</span> · '
   +esc(T("Brihat Trayi — The Three Great Texts","बृहत् त्रयी — तीन महान ग्रन्थ"))+"</h3>"
  +'<p class="dg68Sub">'+esc(T(
     "Charaka, Sushruta and Vagbhata: the three classical pillars from which this encyclopedia's descriptions are drawn. Each opens in the Granthagar.",
     "चरक, सुश्रुत और वाग्भट: तीन शास्त्रीय स्तम्भ जिनसे इस कोश के वर्णन लिए गए हैं। प्रत्येक ग्रन्थागार में खुलता है।"))+"</p>"
  +'<div class="dg68Grid">'+trayi.map(function(x){
     return '<article class="dg68Card"><p class="dev" style="font-size:1.3rem;color:var(--saffron);margin:0">'+esc(x[2])+"</p>"
      +"<h3>"+esc(x[1])+"</h3><p>"+esc(hi()?x[4]:x[3])+"</p>"
      +'<button type="button" class="tab" onclick="closeHerbIfOpen();openBook(\''+x[0]+'\')" aria-label="'+esc(T("Open the ","खोलें: ")+x[1])+'">📖 '
      +esc(T("Open Book","ग्रन्थ खोलें"))+" →</button></article>";
   }).join("")+"</div>"
  +'<h3 class="dg68Head"><span class="dev" style="color:var(--saffron)">दिनचर्या</span> · '
   +esc(T("Dinacharya — The Ayurvedic Day","दिनचर्या — आयुर्वेदिक दिन"))+"</h3>"
  +'<p class="dg68Sub">'+esc(T(
     "Ritucharya adapts this rhythm to the seasons; dinacharya anchors it to the sun. Small daily acts, compounded, are the oldest medicine. Traditional guidance for education — not medical advice.",
     "ऋतुचर्या इस लय को ऋतुओं के अनुसार ढालती है; दिनचर्या उसे सूर्य से जोड़ती है। छोटे दैनिक कर्म, जुड़कर, सबसे प्राचीन औषधि हैं। शिक्षा हेतु पारम्परिक मार्गदर्शन — चिकित्सा सलाह नहीं।"))+"</p>"
  +'<ol class="dg68Dina">'+dina.map(function(d,i){
     return "<li><b>"+(i+1)+"</b><div><strong>"+esc(hi()?d[3]:d[2])+"</strong> · "
      +'<span class="dev">'+esc(d[1])+"</span><p>"+esc(hi()?d[5]:d[4])+"</p></div></li>";
   }).join("")+"</ol>";
 var herbTitle=sec.querySelector("h3.serif");
 if(herbTitle)sec.insertBefore(wrap,herbTitle);else sec.appendChild(wrap);
 
 var doshas=[["V","Vata","वात"],["P","Pitta","पित्त"],["K","Kapha","कफ"]];
 var grid=$("#doshaGrid");
 if(grid){
  Array.prototype.forEach.call(grid.children,function(card,i){
   if(!doshas[i]||card.querySelector(".dg68DoshaBtn"))return;
   var b=document.createElement("button");
   b.type="button";b.className="tab dg68DoshaBtn";b.style.marginTop="12px";
   b.textContent=T("Aushadhis balancing "+doshas[i][1]+" →",doshas[i][2]+" शान्त करने वाली औषधियाँ →");
   b.setAttribute("aria-label",T("See aushadhis classically described as balancing "+doshas[i][1],
     doshas[i][2]+" शान्त करने वाली औषधियाँ देखें"));
   (function(d){b.addEventListener("click",function(){dg68DoshaFilter(d)})})(doshas[i][0]);
   card.appendChild(b);
  });
 }
 
 if(!$("#dg68HerbBar")){
  var bar=document.createElement("div");bar.id="dg68HerbBar";bar.className="dg68Chips";
  bar.setAttribute("role","group");
  bar.setAttribute("aria-label",T("Filter aushadhis by favourites and safety","पसंदीदा व सुरक्षा अनुसार औषधि छाँटें"));
  var count=$("#herbCount");
  if(count&&count.parentNode)count.parentNode.insertBefore(bar,count);
 }
 dg68HerbChips();
}
window.closeHerbIfOpen=function(){if(typeof closeHerb==="function"&&typeof curHerb!=="undefined"&&curHerb!==null)closeHerb()};
if(typeof renderHerbDetail==="function"){
 var _renderHerbDetail=renderHerbDetail;
 renderHerbDetail=function(){
  _renderHerbDetail();
  var h=HERBS[curHerb];if(!h)return;
  var sheet=$("#herbSheet");if(!sheet||sheet.querySelector(".dg68Trayi"))return;
  var trayi=[["Charaka Samhita","charaka","चरकसंहिता"],["Sushruta Samhita","sushruta","सुश्रुतसंहिता"],["Ashtanga Hridaya","ashtanga-hridaya","अष्टाङ्गहृदयम्"]]
   .filter(function(x){return (h.refs||[]).indexOf(x[0])>-1});
  if(!trayi.length)return;
  var div=document.createElement("div");div.className="dg68Trayi";
  div.innerHTML='<h4 class="serif" style="font-size:1.3rem;margin:20px 0 8px">'
   +esc(T("Read in the Brihat Trayi","बृहत् त्रयी में पढ़ें"))+'</h4><div class="btnRow" style="margin-top:0">'
   +trayi.map(function(x){
      return '<button type="button" class="tab" onclick="closeHerbIfOpen();openBook(\''+x[1]+'\')" aria-label="'
       +esc(T("Open the ","खोलें: ")+x[0])+'">📖 '+esc(hi()?x[2]:x[0])+" →</button>";
    }).join("")+"</div>";
  sheet.appendChild(div);
 };
}


var YOGA_DATA={"practices":[{"id":"sukhasana","name":"Sukhasana","deva":"सुखासन","hindi":"सुखासन","meaning":"Easy cross-legged seat","type":"Asana","level":"Beginner","minutes":"2–10 min","about":"The simple seat for pranayama and dhyana. Patanjali's only rule for asana — steady and comfortable — begins here.","steps":["Sit on a folded blanket or cushion so the hips are a little higher than the knees.","Cross the shins loosely; let the knees rest toward the floor without forcing them down.","Lengthen the spine upward, soften the shoulders, and rest the hands on the knees.","If the back tires, sit against a wall — steadiness matters more than the shape."],"caution":"Knee or hip pain means the seat is too low or too tight: raise the cushion, uncross the legs, or sit on a chair with feet flat.","source":"Yoga Sutras of Patanjali 2.46–2.47","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"easy pose sitting seat meditation posture dhyan baithna"},{"id":"tadasana","name":"Tadasana","deva":"ताडासन","hindi":"ताड़ासन","meaning":"Mountain posture","type":"Asana","level":"Beginner","minutes":"1–3 min","about":"Standing tall and even, like a mountain. The root posture from which standing asanas grow, and a daily check of balance and alignment.","steps":["Stand with feet together or hip-width apart, weight spread evenly through both feet.","Firm the thighs gently, lengthen the tailbone down and the crown of the head up.","Let the arms hang by the sides, palms facing forward, shoulders relaxed.","Breathe slowly and notice where the weight shifts; return to centre each time."],"caution":"If balance is unsteady, stand near a wall or chair and keep the feet wider apart.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"mountain standing balance khade hona posture"},{"id":"vrikshasana","name":"Vrikshasana","deva":"वृक्षासन","hindi":"वृक्षासन","meaning":"Tree posture","type":"Asana","level":"Beginner","minutes":"1–2 min each side","about":"Standing on one leg with the other foot resting against the leg — balance of body and attention together.","steps":["From Tadasana, shift weight into the left foot and fix the gaze on one still point.","Place the right sole against the left ankle, calf, or inner thigh — never pressing the knee.","Bring palms together at the heart; raise them overhead only if balance stays steady.","Hold for a few breaths, come down slowly, and repeat on the other side."],"caution":"Practise beside a wall until balance is reliable. Avoid if standing on one leg causes knee, hip, or ankle pain.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"tree balance ek pair santulan"},{"id":"marjaryasana-bitilasana","name":"Marjaryasana–Bitilasana","deva":"मार्जर्यासन–बितिलासन","hindi":"बिल्ली–गाय आसन","meaning":"Cat–cow, on hands and knees","type":"Asana","level":"Beginner","minutes":"2–4 min","about":"A slow wave of the spine with the breath — a gentle way to begin morning practice and wake the back.","steps":["Come to hands and knees, wrists under shoulders and knees under hips; pad the knees if needed.","Breathing in, let the belly soften down and lift the chest and gaze slightly (cow).","Breathing out, round the back toward the ceiling and tuck the chin (cat).","Move slowly between the two for 6–10 breaths, keeping the movement pain-free."],"caution":"Wrist pain: make fists or rest on forearms. Keep the range small with any back or neck trouble, and stop if pain appears.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"cat cow spine back kamar morning warm up"},{"id":"balasana","name":"Balasana","deva":"बालासन","hindi":"बालासन","meaning":"Child's resting posture","type":"Asana","level":"Beginner","minutes":"1–3 min","about":"Kneeling and folding forward in rest. The posture to return to whenever practice needs a pause.","steps":["Kneel with big toes touching and knees as wide as is comfortable.","Sit back toward the heels and fold forward, resting the forehead on the floor, a block, or stacked fists.","Let the arms rest forward or alongside the body and breathe into the back.","Rise slowly, one vertebra at a time, when ready."],"caution":"Knee, ankle, or hip trouble: place a cushion between calves and thighs, or rest seated instead. Avoid deep folding in pregnancy without a teacher's guidance.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"child rest relaxation aaram ghutne"},{"id":"shavasana","name":"Shavasana","deva":"शवासन","hindi":"शवासन","meaning":"Corpse posture — complete rest","type":"Asana","level":"Beginner","minutes":"5–10 min","about":"Lying still at the end of practice while the body absorbs the work. The Hatha Yoga Pradipika itself includes this posture of release.","steps":["Lie on the back, legs a little apart, arms by the sides with palms facing up.","Let the feet fall open and the whole body grow heavy into the floor.","Breathe naturally and move attention slowly from feet to crown, releasing each part.","To finish, deepen the breath, move fingers and toes, and roll to one side before sitting up."],"caution":"Back discomfort: bend the knees with feet flat, or place a bolster under the knees. In later pregnancy, rest on the left side instead.","source":"Hatha Yoga Pradipika, Upadesha 1","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"corpse relaxation rest letna aaram nidra end of practice"},{"id":"trikonasana","name":"Trikonasana","deva":"त्रिकोणासन","hindi":"त्रिकोणासन","meaning":"Triangle posture","type":"Asana","level":"Intermediate","minutes":"1 min each side","about":"A wide standing posture opening the side body — strength in the legs, length through the spine.","steps":["Stand with feet wide apart; turn the right foot out and the left foot slightly in.","Reach the right arm far to the right, then rest the hand on shin, block, or floor — wherever the spine stays long.","Raise the left arm toward the ceiling and gaze up only if the neck is comfortable.","Hold for 4–6 breaths, rise on an inhalation, and repeat on the other side."],"caution":"Do not force the hand to the floor; a shorter reach with a long spine is the posture. Take care with neck, hip, or hamstring trouble.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"triangle standing side stretch tribhuj"},{"id":"virabhadrasana-2","name":"Virabhadrasana II","deva":"वीरभद्रासन","hindi":"वीरभद्रासन","meaning":"Warrior II — steady standing strength","type":"Asana","level":"Intermediate","minutes":"30–60 sec each side","about":"Named for the warrior Virabhadra: a wide stance, bent front knee, and arms extended — steadiness under effort.","steps":["From a wide stance, turn the right foot out and bend the right knee over the ankle.","Extend both arms to shoulder height, palms down, and gaze over the right hand.","Keep the torso upright above the hips rather than leaning toward the front leg.","Hold for 4–6 breaths, straighten the leg, and repeat on the other side."],"caution":"Knee trouble: bend less deeply and keep the knee tracking over the toes. Rest the arms if shoulders tire; come out if pain appears.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"warrior standing strength veer yoddha"},{"id":"setu-bandhasana","name":"Setu Bandhasana","deva":"सेतुबन्धासन","hindi":"सेतु बंधासन","meaning":"Bridge posture","type":"Asana","level":"Intermediate","minutes":"1–2 min","about":"Lifting the hips from lying down — a gentle backbend and counter-posture to a day spent sitting.","steps":["Lie on the back, knees bent, feet flat and hip-width apart, arms by the sides.","Press through the feet and lift the hips until thighs and torso form one slope.","Keep the chin slightly away from the chest and breathe steadily for 4–6 breaths.","Lower the spine down slowly, vertebra by vertebra, and rest."],"caution":"Neck trouble: keep the head still and do not turn it while lifted. Reduce the height or rest a block under the sacrum if the back protests.","source":"Modern practice tradition; principle of Yoga Sutras 2.46","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"bridge backbend hips pul kamar"},{"id":"bhujangasana","name":"Bhujangasana","deva":"भुजङ्गासन","hindi":"भुजंगासन","meaning":"Cobra posture, practised low and gentle","type":"Asana","level":"Intermediate","minutes":"3–5 rounds","about":"Rising like a cobra from lying face down. Practised low, with bent elbows, it is a modest backbend rather than a feat.","steps":["Lie face down, palms under the shoulders, elbows close to the body, legs extended.","Breathing in, lift head and chest a little, keeping elbows bent and shoulders away from the ears.","Let the back muscles do the work; the hands press only lightly.","Breathing out, lower down and rest the forehead on the hands between rounds."],"caution":"Back pain, hernia, or pregnancy: skip this posture or learn a supported variation from a qualified teacher. Never push into a deep arch.","source":"Later hatha tradition; principle of Yoga Sutras 2.46","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"cobra backbend naag sarp chest"},{"id":"shirshasana","name":"Shirshasana","deva":"शीर्षासन","hindi":"शीर्षासन","meaning":"Headstand — teacher-only","type":"Asana","level":"Advanced","minutes":"Teacher-led only","about":"Balancing inverted on the head and forearms. A classical advanced posture that loads the neck and reverses the body's usual orientation.","steps":[],"caution":"Do not attempt from written or video instructions alone. Learn in person from a qualified teacher who can prepare the neck and shoulders and spot the entry and exit. Traditionally avoided with neck trouble, high blood pressure, eye conditions, and in pregnancy.","source":"Later hatha tradition","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"headstand inversion ulta sir advanced teacher"},{"id":"mayurasana","name":"Mayurasana","deva":"मयूरासन","hindi":"मयूरासन","meaning":"Peacock posture — teacher-only","type":"Asana","level":"Advanced","minutes":"Teacher-led only","about":"Balancing the whole body on the elbows pressed into the abdomen, like a peacock about to rise. The Hatha Yoga Pradipika describes it among its asanas.","steps":[],"caution":"Do not attempt from written or video instructions alone. It demands strong wrists, arms, and core, and presses firmly into the abdomen; learn only with a qualified teacher, and avoid with wrist, elbow, or abdominal trouble and in pregnancy.","source":"Hatha Yoga Pradipika, Upadesha 1","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"peacock arm balance mor advanced teacher"},{"id":"dirgha","name":"Dirgha Pranayama","deva":"दीर्घ प्राणायाम","hindi":"दीर्घ श्वास","meaning":"Three-part slow breathing","type":"Pranayama","level":"Beginner","minutes":"3–5 min","about":"One slow breath filling belly, ribs, and chest in sequence — the foundation breath before other pranayama.","steps":["Sit tall in Sukhasana or on a chair, one hand on the belly and one on the chest if it helps.","Breathe in slowly through the nose: belly softens out, ribs widen, chest lifts — one continuous wave.","Breathe out slowly in reverse: chest settles, ribs narrow, belly draws gently in.","Continue for a few minutes, keeping the breath smooth and unforced, then rest in natural breathing."],"caution":"Never strain for a bigger breath. If dizzy or short of breath, stop and breathe normally; those with respiratory or cardiac conditions should learn pranayama with a qualified teacher.","source":"Yoga Sutras of Patanjali 2.49–2.50 (pranayama defined)","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"three part breath breathing slow saans shwas"},{"id":"nadi-shodhana","name":"Nadi Shodhana","deva":"नाडीशोधन","hindi":"नाड़ी शोधन","meaning":"Alternate-nostril breathing, without retention","type":"Pranayama","level":"Beginner","minutes":"3–5 min","about":"Breathing alternately through the two nostrils. Tradition describes this as balancing ida and pingala, the lunar and solar channels. Practised here without any breath retention.","steps":["Sit tall; rest the left hand on the knee and bring the right thumb to the right nostril, ring finger near the left.","Close the right nostril and breathe in slowly through the left.","Close both briefly only to switch sides, then breathe out through the right; breathe in through the right.","Switch and breathe out through the left — one round. Continue slowly for a few minutes, always without holding the breath."],"caution":"No retention (kumbhaka) at this stage — that is an advanced, teacher-only practice. Stop if dizzy; keep the breath quiet and easy, and learn with a teacher if you have respiratory or cardiac conditions.","source":"Hatha Yoga Pradipika, Upadesha 2","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"alternate nostril anulom vilom breathing naadi saans"},{"id":"bhramari","name":"Bhramari","deva":"भ्रामरी","hindi":"भ्रामरी","meaning":"Humming-bee breath","type":"Pranayama","level":"Beginner","minutes":"2–4 min","about":"Exhaling with a soft hum, like a bee. The Hatha Yoga Pradipika lists bhramari among its eight kumbhakas; practised gently here as simple humming exhalation, without retention.","steps":["Sit tall and close the eyes; rest the hands on the knees or lightly cover the ears with the fingers.","Breathe in slowly through the nose.","Breathe out with a steady, soft hum — lips closed, teeth slightly apart — feeling the vibration in the head.","Repeat for 5–7 rounds, then sit quietly and listen to the silence after the hum."],"caution":"Keep the hum gentle, never forced or loud. Stop if dizzy or if the ears or throat feel strained.","source":"Hatha Yoga Pradipika, Upadesha 2","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"humming bee breath om sound bhanwra"},{"id":"ujjayi","name":"Ujjayi","deva":"उज्जायी","hindi":"उज्जायी","meaning":"Victorious breath — soft throat sound","type":"Pranayama","level":"Intermediate","minutes":"3–5 min","about":"Breathing through the nose with a slight narrowing at the back of the throat, making a soft ocean-like sound. One of the eight kumbhakas of the Hatha Yoga Pradipika, practised here without retention.","steps":["First, breathe out through an open mouth as if fogging a mirror, feeling the throat narrow slightly.","Close the mouth and keep the same gentle narrowing while breathing through the nose.","Let both inhalation and exhalation carry the soft sound, even in length and volume.","Practise for a few minutes seated; only later, with a teacher, carry it into asana."],"caution":"The sound should be soft — audible to you, not to the room. Stop with any throat strain, dizziness, or breathlessness; no retention without a qualified teacher.","source":"Hatha Yoga Pradipika, Upadesha 2","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"victorious ocean breath throat sound"},{"id":"bhastrika-kapalabhati","name":"Bhastrika & Kapalabhati","deva":"भस्त्रिका · कपालभाति","hindi":"भस्त्रिका, कपालभाति","meaning":"Forceful breathing practices — teacher-only","type":"Pranayama","level":"Advanced","minutes":"Teacher-led only","about":"Rapid, forceful breathing: bhastrika like bellows, kapalabhati a cleansing kriya of sharp exhalations. Powerful practices in the classical texts — and the easiest to do wrongly.","steps":[],"caution":"Do not learn these from text or video alone. Forceful breathing is traditionally avoided with high blood pressure, heart conditions, hernia, reflux, eye or ear trouble, and in pregnancy. A qualified teacher must judge readiness and supervise the practice.","source":"Hatha Yoga Pradipika, Upadesha 2","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"bellows skull shining forceful rapid breath advanced teacher kriya"},{"id":"kumbhaka","name":"Kumbhaka","deva":"कुम्भक","hindi":"कुंभक","meaning":"Breath retention — teacher-only","type":"Pranayama","level":"Advanced","minutes":"Teacher-led only","about":"Holding the breath after inhalation or exhalation. Patanjali defines pranayama through these pauses, and the Hatha Yoga Pradipika builds its second upadesha around them — after long preparation.","steps":[],"caution":"Never practise retention from written instructions, and never strain or compete with the clock. Retention is learned gradually, in person, from a qualified teacher who knows your health; it is traditionally avoided with cardiac or respiratory conditions and in pregnancy.","source":"Yoga Sutras of Patanjali 2.49–2.51; Hatha Yoga Pradipika, Upadesha 2","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"retention holding breath pause advanced teacher"},{"id":"shvasa-smriti","name":"Shvasa-Smriti","deva":"श्वासस्मृति","hindi":"श्वास पर ध्यान","meaning":"Breath-awareness meditation","type":"Dhyana","level":"Beginner","minutes":"5–20 min","about":"Resting attention on the natural breath, returning each time the mind wanders. The simplest door into dhyana — and the practice behind this page's meditation timer.","steps":["Sit tall and comfortable; let the breath come and go naturally, without shaping it.","Rest attention where the breath is clearest — nostrils, chest, or belly rising and falling.","When you notice the mind has wandered, that noticing is the practice: return gently, without scolding.","Close by widening attention to the whole body and the sounds around you before opening the eyes."],"caution":"Restlessness is normal, not failure. If sitting brings strong distress, open the eyes, look around the room, and end the practice; seek guidance from a teacher or counsellor if it persists.","source":"Yoga Sutras of Patanjali 3.1–3.2 (dharana to dhyana)","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"breath awareness meditation mindfulness dhyan saans timer"},{"id":"mantra-japa","name":"Mantra Japa","deva":"मन्त्रजप","hindi":"मंत्र जप","meaning":"Repetition of a sacred sound","type":"Dhyana","level":"Beginner","minutes":"5–20 min","about":"Repeating a mantra — Om, or a name dear to you — aloud, then whispered, then silently. Patanjali speaks of repetition of Om with contemplation of its meaning.","steps":["Sit tall, settle the breath, and choose one mantra for the whole sitting.","Repeat it aloud a few times, then in a whisper, then silently with the breath.","Use a mala or count on the fingers if it steadies attention; when the mind wanders, return to the sound.","End by sitting in silence for a minute, listening to the resonance fade."],"caution":"Keep the voice soft and the pace unhurried; japa is not a race to finish a count. A mantra received from a teacher is traditionally repeated as instructed.","source":"Yoga Sutras of Patanjali 1.27–1.28","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"mantra om japa mala chanting naam jap"},{"id":"maitri-bhavana","name":"Maitri Bhavana","deva":"मैत्रीभावना","hindi":"मैत्री भावना","meaning":"Cultivating friendliness and compassion","type":"Dhyana","level":"Beginner","minutes":"5–15 min","about":"Patanjali's own prescription for a serene mind: friendliness toward the happy, compassion for the suffering, joy for the virtuous, equanimity toward the rest.","steps":["Sit quietly and bring to mind someone you wish well; silently offer them peace and happiness.","Extend the same wish to yourself, then to a neutral person, then to someone difficult.","Rest with the feeling rather than forcing it; if it does not come, simply repeat the intention.","Close by widening the wish to all beings, near and far."],"caution":"Begin with easy people; the difficult person comes later and briefly. If strong emotion rises, return to the breath and end the practice gently.","source":"Yoga Sutras of Patanjali 1.33","bookId":"yoga-sutras","bookLabel":"Yoga Sutras","keywords":"loving kindness compassion maitri karuna bhavana"},{"id":"trataka","name":"Trataka","deva":"त्राटक","hindi":"त्राटक","meaning":"Steady gazing at a flame","type":"Dhyana","level":"Intermediate","minutes":"2–5 min","about":"Gazing steadily at a diya flame without blinking until the eyes water, then closing them and watching the after-image. A classical shatkarma and a bridge to dharana.","steps":["Place a diya at eye level about an arm's length away, in a still, dim room.","Sit tall and gaze at the flame's brightest point, blinking as little as is comfortable — never straining.","When the eyes tire or water, close them and rest attention on the flame's after-image between the brows.","Repeat two or three rounds, then rest the eyes in darkness with palms cupped over them."],"caution":"Never gaze at the sun or bright lights. Eye conditions, recent eye surgery, or persistent eye strain: skip trataka and choose breath awareness instead.","source":"Hatha Yoga Pradipika, Upadesha 2 (shatkarma)","bookId":"hatha-yoga-pradipika","bookLabel":"Hatha Yoga Pradipika","keywords":"gazing flame diya candle concentration dharana aankh"},{"id":"sakshi-bhava","name":"Sakshi Bhava","deva":"साक्षीभाव","hindi":"साक्षी भाव","meaning":"Witnessing — watching thoughts pass","type":"Dhyana","level":"Intermediate","minutes":"10–20 min","about":"Sitting as the witness: thoughts, feelings, and sensations arise and pass, and attention rests in the one who sees them. The Gita's steady-minded one (sthitaprajna) is its portrait.","steps":["Settle into the seat and the breath for a few minutes first.","Then let attention widen: notice each thought or sensation as it arrives, name it silently — planning, remembering, itching — and let it pass.","Do not follow the story and do not push it away; return to the sense of simply watching.","Close by resting attention on the breath again before opening the eyes."],"caution":"This can surface strong material. Keep sittings moderate, end the practice if distress grows, and learn under a teacher's guidance if it repeatedly unsettles you.","source":"Bhagavad Gita, Chapter 2 (sthitaprajna) and Chapter 6 (dhyana)","bookId":"bhagavad-gita","bookLabel":"Bhagavad Gita","keywords":"witness sakshi thoughts sthitaprajna gita awareness"}],"routines":[{"id":"morning-10","title":"Morning Sadhana","deva":"प्रातः साधना","when":"On waking, before the day begins","minutes":"About 10 minutes","note":"A complete beginner's morning: wake the spine, stand tall, breathe slowly, sit in stillness.","items":[{"practiceId":"marjaryasana-bitilasana","label":"Cat–cow, 8 slow rounds"},{"practiceId":"tadasana","label":"Tadasana, 1 minute"},{"practiceId":"vrikshasana","label":"Vrikshasana, each side"},{"practiceId":"dirgha","label":"Dirgha breathing, 3 minutes"},{"practiceId":"shvasa-smriti","label":"Breath-awareness sitting, 3–5 minutes"}]},{"id":"full-20","title":"Full Daily Practice","deva":"दैनिक अभ्यास","when":"Morning or early evening, on an empty stomach","minutes":"About 20 minutes","note":"For when the morning ten feels easy: standing strength, a gentle backbend, alternate-nostril breathing, and rest.","items":[{"practiceId":"marjaryasana-bitilasana","label":"Cat–cow warm-up"},{"practiceId":"trikonasana","label":"Trikonasana, each side"},{"practiceId":"virabhadrasana-2","label":"Virabhadrasana II, each side"},{"practiceId":"setu-bandhasana","label":"Setu Bandhasana, 2 rounds"},{"practiceId":"nadi-shodhana","label":"Nadi Shodhana without retention, 4 minutes"},{"practiceId":"shavasana","label":"Shavasana, 5 minutes"}]},{"id":"evening","title":"Evening Sandhya","deva":"सायं सन्ध्या","when":"At dusk, to close the day","minutes":"About 10 minutes","note":"The day's second sandhya: fold, hum, repeat the name, and rest — the dinacharya's evening reflection in practice form.","items":[{"practiceId":"balasana","label":"Balasana, 2 minutes"},{"practiceId":"bhramari","label":"Bhramari, 7 rounds"},{"practiceId":"mantra-japa","label":"Mantra japa, 5 minutes"},{"practiceId":"maitri-bhavana","label":"Maitri bhavana, a few minutes"}]}]};
var yogaQ="",yogaType="All",yogaLevel="All",yogaOpen="",yogaFav={},yogaDoneToday=false;
window.__dgYoga=YOGA_DATA; 
var YOGA_BOOKS={"yoga-sutras":"yoga-sutras","hatha-yoga-pradipika":"hatha-pradipika","bhagavad-gita":"gita"};
function yogaTypeLabel(t){
 if(!hi())return t;
 return {All:"सभी",Asana:"आसन",Pranayama:"प्राणायाम",Dhyana:"ध्यान"}[t]||t;
}
function yogaLevelLabel(l){
 if(l==="Advanced")return T("Advanced · Teacher-only","उन्नत · केवल गुरु-सान्निध्य में");
 if(!hi())return l;
 return {All:"सभी स्तर",Beginner:"प्रारम्भिक",Intermediate:"मध्यम"}[l]||l;
}
function yogaPhoto(p){
 if(p.id==="trataka"&&typeof SITE_PHOTOS!=="undefined"&&SITE_PHOTOS["diya"])
  return '<img loading="lazy" decoding="async" class="dg68Photo" src="'+SITE_PHOTOS["diya"].src+'" alt="'+esc(T("A diya flame — the object of trataka gazing","दीया-ज्योति — त्राटक का लक्ष्य"))+'" loading="lazy" decoding="async">';
 return '<div class="dg68Plate" role="img" aria-label="'+esc(p.name+" — "+T("original photograph awaited","मूल तस्वीर प्रतीक्षित"))+'">'
  +'<span class="dev" aria-hidden="true">'+esc(p.deva)+"</span><small>"
  +esc(T("Original photograph awaited","मूल तस्वीर प्रतीक्षित"))+"</small></div>";
}
function renderYogaLibrary(){
 var host=$("#dg68Yoga");if(!host)return;
 var terms=fold(yogaQ).split(" ").filter(Boolean);
 var list=YOGA_DATA.practices.filter(function(p){
  if(yogaType!=="All"&&p.type!==yogaType)return false;
  if(yogaLevel!=="All"&&p.level!==yogaLevel)return false;
  if(!terms.length)return true;
  var hay=fold(p.name+" "+p.deva+" "+p.hindi+" "+p.meaning+" "+p.type+" "+p.level+" "+p.about+" "+p.keywords+" yoga योग ध्यान");
  return terms.every(function(t){return hay.indexOf(t)>-1});
 });
 var countOf=function(k,v){return YOGA_DATA.practices.filter(function(p){return p[k]===v}).length};
 var advN=countOf("level","Advanced");
 host.innerHTML=
  '<div class="dg68Safe" role="note"><h3>🪔 '+esc(T("Practise Safely — Read First","सुरक्षित अभ्यास — पहले पढ़ें"))+"</h3><p style=\"margin:0\">"
  +esc(T(
    "This section teaches yoga as a traditional discipline; it is education, not medical advice or treatment, and it makes no promise to cure or prevent any condition. Practise gently, on an empty stomach, and stop at once if there is pain, dizziness, or breathlessness. If you are pregnant, recovering from injury or surgery, or living with a heart, respiratory, eye, or blood-pressure condition, learn in person from a qualified teacher and follow your doctor's guidance. Advanced asanas, forceful breathing, and breath retention are marked teacher-only — never attempt them from written or video instructions alone.",
    "यह खण्ड योग को पारम्परिक साधना के रूप में सिखाता है; यह शिक्षा है, चिकित्सा सलाह या उपचार नहीं, और किसी रोग को ठीक या रोकने का वादा नहीं करता। खाली पेट, सौम्यता से अभ्यास करें, और दर्द, चक्कर या श्वास-कष्ट होते ही तुरन्त रुकें। यदि आप गर्भवती हैं, चोट या शल्यक्रिया से उबर रहे हैं, या हृदय, श्वास, नेत्र या रक्तचाप की स्थिति है, तो योग्य गुरु से प्रत्यक्ष सीखें और चिकित्सक के मार्गदर्शन का पालन करें। उन्नत आसन, बलपूर्वक श्वास और कुम्भक केवल गुरु-सान्निध्य में हैं — लिखित या वीडियो निर्देशों से कभी प्रयास न करें।"))
  +"</p></div>"
  +'<h3 class="dg68Head"><span class="dev" style="color:var(--saffron)">अभ्यास</span> · '
  +esc(T("Practice Library — Asana · Pranayama · Dhyana","अभ्यास-पुस्तकालय — आसन · प्राणायाम · ध्यान"))+"</h3>"
  +'<p class="dg68Sub">'+esc(T(
     YOGA_DATA.practices.length+" practices with guidance · "+countOf("level","Beginner")+" beginner · "+advN+" advanced, teacher-only · "+YOGA_DATA.routines.length+" daily routines. Search by name in English, Hindi, or Devanagari, or filter by type and level. Every practice carries its caution and its classical source.",
     YOGA_DATA.practices.length+" अभ्यास मार्गदर्शन सहित · "+countOf("level","Beginner")+" प्रारम्भिक · "+advN+" उन्नत, केवल गुरु-सान्निध्य में · "+YOGA_DATA.routines.length+" दैनिक दिनचर्या। अंग्रेज़ी, हिन्दी या देवनागरी नाम से खोजें, या प्रकार व स्तर से छाँटें। प्रत्येक अभ्यास के साथ सावधानी और शास्त्रीय स्रोत है।"))+"</p>"
  +'<label class="sr-only" for="dg68YogaSearch">'+esc(T("Search yoga practices","योग अभ्यास खोजें"))+"</label>"
  +'<input class="lightSearch" id="dg68YogaSearch" type="search" value="'+esc(yogaQ)+'" placeholder="'
  +esc(T("Search practices — vrikshasana, वृक्षासन, breathing, balance…","अभ्यास खोजें — वृक्षासन, vrikshasana, श्वास, संतुलन…"))+'">'
  +'<div class="dg68Chips" role="group" aria-label="'+esc(T("Filter practices by type","प्रकार अनुसार छाँटें"))+'">'
  +["All","Asana","Pranayama","Dhyana"].map(function(t){
     return '<button type="button" class="dg68Chip'+(yogaType===t?" on":"")+'" aria-pressed="'+(yogaType===t)
      +'" onclick="dg68YogaType(\''+t+'\')">'+esc(yogaTypeLabel(t))+(t!=="All"?" ("+countOf("type",t)+")":"")+"</button>";
   }).join("")+"</div>"
  +'<div class="dg68Chips" role="group" aria-label="'+esc(T("Filter practices by level","स्तर अनुसार छाँटें"))+'">'
  +["All","Beginner","Intermediate","Advanced"].map(function(l){
     return '<button type="button" class="dg68Chip'+(l==="Advanced"?" danger":"")+(yogaLevel===l?" on":"")+'" aria-pressed="'+(yogaLevel===l)
      +'" onclick="dg68YogaLevel(\''+l+'\')">'+esc(yogaLevelLabel(l))+(l!=="All"?" ("+countOf("level",l)+")":"")+"</button>";
   }).join("")
  +((yogaQ||yogaType!=="All"||yogaLevel!=="All")
     ?'<button type="button" class="dg68Chip" onclick="dg68YogaClear()">✕ '+esc(T("Clear","साफ़ करें"))+"</button>":"")
  +"</div>"
  +'<p role="status" style="color:var(--muted)">'+esc(T(
     "Showing "+list.length+" of "+YOGA_DATA.practices.length+" practices",
     YOGA_DATA.practices.length+" में से "+list.length+" अभ्यास दिख रहे हैं"))+"</p>"
  +(list.length
    ?'<div class="dg68Grid">'+list.map(function(p){
       var open=yogaOpen===p.id,adv=p.level==="Advanced";
       var html='<article class="dg68Card" id="dg68-practice-'+p.id+'">'+yogaPhoto(p)
        +'<span class="dg68Badge">'+esc(yogaTypeLabel(p.type))+'</span>'
        +'<span class="dg68Badge'+(adv?" adv":"")+'">'+esc(adv?"⚠ "+yogaLevelLabel(p.level):yogaLevelLabel(p.level))+"</span>"
        +'<span class="dg68Badge">'+esc(p.minutes)+"</span>"
        +"<h3>"+esc(p.name)+' · <span class="dev">'+esc(p.deva)+"</span></h3>"
        +'<p style="margin:0"><b>'+esc(p.hindi)+"</b> · "+esc(p.meaning)+"</p>"
        +"<p>"+esc(p.about)+"</p>";
       if(open){
        if(adv){
         html+='<div class="dg68Warn" role="alert">⚠ '+esc(T(
           "Teacher-only practice — no steps are given here. Do not attempt it from written or video instructions alone.",
           "केवल गुरु-सान्निध्य का अभ्यास — यहाँ कोई चरण नहीं दिए गए हैं। लिखित या वीडियो निर्देशों से प्रयास न करें।"))+"</div>";
        }else if(p.steps&&p.steps.length){
         html+="<ol class=\"dg68Steps\">"+p.steps.map(function(s){return "<li>"+esc(s)+"</li>"}).join("")+"</ol>";
        }
        html+='<p><b>'+esc(T("Caution:","सावधानी:"))+"</b> "+esc(p.caution)+"</p>"
         +'<p style="color:var(--muted)"><b>'+esc(T("Source:","स्रोत:"))+"</b> "+esc(p.source)+"</p>"
         +'<div class="btnRow" style="margin-top:10px">'
         +'<button type="button" class="tab" onclick="openBook(\''+(YOGA_BOOKS[p.bookId]||"yoga-sutras")+'\')" aria-label="'
         +esc(T("Open the ","खोलें: ")+p.bookLabel)+'">📖 '+esc(p.bookLabel)+" →</button>"
         +'<button type="button" class="tab" aria-pressed="'+!!yogaFav[p.id]+'" onclick="dg68YogaFav(\''+p.id+'\')">'
         +esc(yogaFav[p.id]?T("♥ Saved for this visit","♥ इस यात्रा में सहेजा"):T("♡ Save for this visit","♡ इस यात्रा के लिए सहेजें"))+"</button>"
         +"</div>";
       }
       html+='<button type="button" class="tab" style="margin-top:12px" aria-expanded="'+open+'" onclick="dg68YogaToggle(\''+p.id+'\')">'
        +esc(open?T("Close guidance","मार्गदर्शन बन्द करें"):T("Open guidance","मार्गदर्शन खोलें"))+" "+(open?"↑":"↓")+"</button>"
        +"</article>";
       return html;
     }).join("")+"</div>"
    :'<div class="dg68Card" style="text-align:center"><p class="dev" style="font-size:2rem;color:var(--saffron)">अभ्यास</p><h3>'
     +esc(T("No practice matches","कोई अभ्यास नहीं मिला"))+"</h3><p>"
     +esc(T("Try a shorter word — “breath”, “balance”, “ध्यान” — or clear the filters.","छोटा शब्द आज़माएँ — “श्वास”, “संतुलन”, “ध्यान” — या छाँट साफ़ करें।"))
     +'</p><button type="button" class="tab" onclick="dg68YogaClear()">'+esc(T("Show All Practices","सभी अभ्यास दिखाएँ"))+"</button></div>")
  +'<h3 class="dg68Head"><span class="dev" style="color:var(--saffron)">दिनचर्या</span> · '
  +esc(T("Daily Sadhana — Dinacharya in Practice","दैनिक साधना — अभ्यास में दिनचर्या"))+"</h3>"
  +'<p class="dg68Sub">'+esc(T(
     "Small acts, repeated daily, become sadhana. Choose a routine; tap any step to open its guidance.",
     "छोटे कर्म, रोज़ दोहराए जाएँ तो साधना बनते हैं। एक दिनचर्या चुनें; किसी भी चरण को छूकर उसका मार्गदर्शन खोलें।"))+"</p>"
  +'<div class="dg68Grid">'+YOGA_DATA.routines.map(function(r){
     return '<article class="dg68Card dg68Routine"><p class="dev" style="font-size:1.2rem;color:var(--saffron);margin:0">'+esc(r.deva)+"</p>"
      +"<h3>"+esc(r.title)+"</h3>"
      +'<p style="margin:0"><b>'+esc(r.when)+"</b> · "+esc(r.minutes)+"</p><p>"+esc(r.note)+"</p><ol>"
      +r.items.map(function(it,i){
         return '<li><button type="button" onclick="dg68YogaJump(\''+it.practiceId+'\')" aria-label="'
          +esc(T("Open guidance: ","मार्गदर्शन खोलें: ")+it.label)+'">'+(i+1)+". "+esc(it.label)+" →</button></li>";
       }).join("")+"</ol></article>";
   }).join("")+"</div>"
  +'<div class="dg68Card" style="text-align:center;margin-top:16px">'
  +(yogaDoneToday
    ?'<p role="status" style="font-size:1.15rem;color:var(--ink)"><b>✓ '
     +esc(T("Today's sadhana is complete. ॐ शान्तिः","आज की साधना पूर्ण हुई। ॐ शान्तिः"))+"</b></p>"
     +'<button type="button" class="tab" onclick="dg68YogaDone(false)">'+esc(T("Undo today's mark","आज का चिह्न हटाएँ"))+"</button>"
    :"<p>"+esc(T("Finished today's practice? Mark it here — for this visit only, nothing is stored.",
                  "आज का अभ्यास पूर्ण हुआ? यहाँ चिह्नित करें — केवल इस यात्रा के लिए, कुछ संग्रहित नहीं होता।"))+"</p>"
     +'<button type="button" class="cta" onclick="dg68YogaDone(true)">✓ '
     +esc(T("Mark today's sadhana done","आज की साधना पूर्ण चिह्नित करें"))+"</button>")
  +"</div>"
  +'<h3 class="dg68Head"><span class="dev" style="color:var(--saffron)">प्राणायाम</span> · '
  +esc(T("Gentle Breathing Guide — no retention","सौम्य श्वास-मार्गदर्शन — कुम्भक नहीं"))+"</h3>"
  +'<p class="dg68Sub">'+esc(T(
     "Slow breathing without holding the breath: breathe in, breathe out a little longer. Stop if dizzy. Breath retention (kumbhaka) is teacher-only and is not guided here.",
     "श्वास रोके बिना धीमी श्वास: श्वास लें, थोड़ी लम्बी श्वास छोड़ें। चक्कर आए तो रुकें। कुम्भक केवल गुरु-सान्निध्य में है और यहाँ मार्गदर्शित नहीं है।"))+"</p>"
  +'<div class="timer"><div class="dg68BreathCircle" id="dg68BreathCircle">'+esc(T("Ready","तैयार"))+"</div>"
  +'<div class="btnRow" style="justify-content:center;margin-top:6px">'
  +'<button type="button" class="cta" id="dg68BreathBtn" onclick="dg68BreathToggle()">▶ '
  +esc(T("Begin gentle breathing","सौम्य श्वास शुरू करें"))+"</button>"
  +'<button type="button" class="ghost" onclick="dg68BreathPace(4,6)">4 · 6</button>'
  +'<button type="button" class="ghost" onclick="dg68BreathPace(4,4)">4 · 4</button>'
  +'<button type="button" class="ghost" onclick="dg68BreathPace(3,5)">3 · 5</button>'
  +"</div><p style=\"color:#d8c5a3\">"+esc(T(
     "Inhale · exhale, in seconds. No holding. Stop if dizzy.",
     "श्वास लेना · छोड़ना, सेकण्ड में। रोकना नहीं। चक्कर आए तो रुकें।"))+"</p></div>";
 var input=$("#dg68YogaSearch");
 if(input)input.addEventListener("input",function(){
  yogaQ=input.value;
  var pos=input.selectionStart;
  renderYogaLibrary();
  var again=$("#dg68YogaSearch");
  if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}
 });
}
window.dg68YogaType=function(t){yogaType=t;renderYogaLibrary()};
window.dg68YogaLevel=function(l){yogaLevel=l;renderYogaLibrary()};
window.dg68YogaClear=function(){yogaQ="";yogaType="All";yogaLevel="All";renderYogaLibrary()};
window.dg68YogaToggle=function(id){yogaOpen=yogaOpen===id?"":id;renderYogaLibrary()};
window.dg68YogaFav=function(id){yogaFav[id]=!yogaFav[id];renderYogaLibrary()};
window.dg68YogaDone=function(v){yogaDoneToday=!!v;renderYogaLibrary()};
window.dg68YogaJump=function(id){
 yogaQ="";yogaType="All";yogaLevel="All";yogaOpen=id;renderYogaLibrary();
 setTimeout(function(){
  var el=document.getElementById("dg68-practice-"+id);
  if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
 },60);
};
var dg68Breath={on:false,inSec:4,outSec:6,timer:null,phase:"in"};
function dg68BreathStep(){
 var c=$("#dg68BreathCircle");if(!c){dg68Breath.on=false;return}
 if(dg68Breath.phase==="in"){
  c.textContent=T("Breathe in","श्वास लें");c.style.transform="scale(1.3)";
  c.style.transitionDuration=dg68Breath.inSec+"s";
  dg68Breath.timer=setTimeout(function(){dg68Breath.phase="out";dg68BreathStep()},dg68Breath.inSec*1000);
 }else{
  c.textContent=T("Breathe out","श्वास छोड़ें");c.style.transform="scale(1)";
  c.style.transitionDuration=dg68Breath.outSec+"s";
  dg68Breath.timer=setTimeout(function(){dg68Breath.phase="in";dg68BreathStep()},dg68Breath.outSec*1000);
 }
}
window.dg68BreathToggle=function(){
 var btn=$("#dg68BreathBtn"),c=$("#dg68BreathCircle");
 if(dg68Breath.on){
  dg68Breath.on=false;clearTimeout(dg68Breath.timer);
  if(c){c.textContent=T("Ready","तैयार");c.style.transform="scale(1)"}
  if(btn)btn.textContent="▶ "+T("Begin gentle breathing","सौम्य श्वास शुरू करें");
  return;
 }
 dg68Breath.on=true;dg68Breath.phase="in";
 if(btn)btn.textContent="⏸ "+T("Stop","रुकें");
 dg68BreathStep();
};
window.dg68BreathPace=function(i,o){dg68Breath.inSec=i;dg68Breath.outSec=o};
function dg68YogaMount(){
 var sec=$("#yoga");if(!sec||$("#dg68Yoga"))return;
 var host=document.createElement("div");host.id="dg68Yoga";
 sec.appendChild(host);
 renderYogaLibrary();
}


var WIS_THOUGHTS=[
 {en:"Learning that does not soften the heart is only information. Let today's knowledge make you gentler, not louder.",
  hi:"जो विद्या हृदय को कोमल न करे, वह केवल सूचना है। आज का ज्ञान आपको सौम्य बनाए, ऊँचा नहीं।"},
 {en:"Darkness is not argued away; a lamp is lit. One clear thought, held steadily, is enough for the next step.",
  hi:"अंधकार तर्क से नहीं हटता; दीया जलाया जाता है। एक स्पष्ट विचार, स्थिरता से धारण किया हुआ, अगले कदम के लिए पर्याप्त है।"},
 {en:"Excellence is attention made visible. Whatever the hands do today, let the mind be fully there.",
  hi:"कौशल ध्यान का दृश्य रूप है। आज हाथ जो भी करें, मन पूरी तरह वहीं रहे।"},
 {en:"Karuna begins in speech. The first being your compassion must reach today is the one in front of you.",
  hi:"करुणा वाणी से शुरू होती है। आज आपकी करुणा सबसे पहले सामने वाले तक पहुँचे।"},
 {en:"Truth is not only spoken; it is repaired, returned, and kept. Small honesty is still satya.",
  hi:"सत्य केवल बोला नहीं जाता; वह सुधारा, लौटाया और निभाया जाता है। छोटी ईमानदारी भी सत्य है।"},
 {en:"The mind is not mastered by force but by returning — gently, a thousand times, to one chosen point.",
  hi:"मन बल से नहीं, लौटने से वश में होता है — सौम्यता से, हज़ार बार, एक चुने हुए बिन्दु पर।"},
 {en:"Peace is practised in small offerings: the result given up, the grudge released, the day closed with gratitude.",
  hi:"शान्ति छोटे अर्पणों में अभ्यस्त होती है: फल छोड़ा, द्वेष छोड़ा, दिन कृतज्ञता से बन्द किया।"}
];
var wisOffset=0,wisSaved={},wisDone={};
function wisTodayIST(){
 try{
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Calcutta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 }catch(e){return new Date().toISOString().slice(0,10)}
}
function wisAddDays(key,delta){
 var d=new Date(key+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+delta);
 return d.toISOString().slice(0,10);
}
function wisEntryFor(key){
 var epoch=Math.floor(Date.parse(key+"T12:00:00Z")/864e5);
 return WISDOM[((epoch%WISDOM.length)+WISDOM.length)%WISDOM.length];
}
function wisIndexFor(key){
 var epoch=Math.floor(Date.parse(key+"T12:00:00Z")/864e5);
 return ((epoch%WISDOM.length)+WISDOM.length)%WISDOM.length;
}
function wisFmt(key,style){
 var d=new Date(key+"T12:00:00Z");
 return d.toLocaleDateString(hi()?"hi-IN":"en-IN",style==="long"
  ?{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}
  :{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});
}
function wisFlow(){
 var today=wisTodayIST(),n=0,key=today;
 if(!wisDone[key])key=wisAddDays(key,-1);
 while(wisDone[key]){n++;key=wisAddDays(key,-1)}
 return n;
}
if(typeof renderWisdom==="function"){
 renderWisdom=function(){
  var today=wisTodayIST();
  var key=wisAddDays(today,wisOffset);
  var idx=wisIndexFor(key),w=WISDOM[idx],th=WIS_THOUGHTS[idx]||WIS_THOUGHTS[0];
  var isToday=wisOffset===0;
  var dateEl=$("#wisDate");
  if(dateEl)dateEl.textContent=wisFmt(key,"long")+" · IST"
   +(isToday?" · "+T("Today · Daily Wisdom","आज · आज का ज्ञान")
     :wisOffset===-1?" · "+T("Yesterday","कल"):" · "+T("From the archive","संग्रह से"));
  var flow=wisFlow();
  var gitaRef=(w.gita.match(/^(\d+)\.(\d+)/)||[])[0]||"";
  var gitaCh=gitaRef?+gitaRef.split(".")[0]:2;
  var archive=[];
  for(var i=13;i>=0;i--)archive.push(wisAddDays(today,-i));
  var savedKeys=Object.keys(wisSaved).filter(function(k){return wisSaved[k]}).sort().reverse();
  var html=
   '<div class="dg68WisBar" role="group" aria-label="'+esc(T("Daily Wisdom day navigation","दैनिक ज्ञान दिवस-भ्रमण"))+'">'
   +'<button type="button" class="dg68WisBtn" onclick="dg68WisDay(-1)" aria-label="'+esc(T("Previous day","पिछला दिन"))+'">← '
   +esc(T("Previous Day","पिछला दिन"))+"</button>"
   +(isToday?"":'<button type="button" class="dg68WisBtn" onclick="dg68WisToday()">'+esc(T("Back to Today","आज पर लौटें"))+"</button>")
   +'<button type="button" class="dg68WisBtn" onclick="dg68WisDay(1)" '+(isToday?"disabled":"")
   +' aria-label="'+esc(isToday?T("Tomorrow's wisdom opens tomorrow morning","कल का ज्ञान कल प्रातः खुलेगा"):T("Next day","अगला दिन"))+'">'
   +esc(T("Next Day","अगला दिन"))+" →</button>"
   +'<span class="dg68WisBtn" role="status">🪔 '+flow+"-"
   +esc(T("days in a row (this visit)","दिन की धारा (इस यात्रा में)"))+"</span>"
   +'<button type="button" class="dg68WisBtn'+(wisSaved[key]?" on":"")+'" aria-pressed="'+!!wisSaved[key]
   +'" onclick="dg68WisSave()">'+esc(wisSaved[key]?T("★ Saved","★ सहेजा गया"):T("☆ Save This Day","☆ यह दिन सहेजें"))+"</button>"
   +'<button type="button" class="dg68WisBtn copyBtn" onclick="dg68WisShare(this)">↗ '
   +esc(T("Share the whole day","पूरे दिन को साझा करें"))+"</button>"
   +'<button type="button" class="dg68WisBtn" onclick="dg68WisWhatsApp()" aria-label="'+esc(T("Share today's wisdom on WhatsApp","आज का ज्ञान WhatsApp पर साझा करें"))+'">'
   +esc(T("WhatsApp share","WhatsApp पर साझा करें"))+"</button>"
   +"</div>"
   +'<p style="text-align:center;color:#d8c5a3;margin:8px 0 18px">'+esc(T(
      "Saved days and practice marks stay in this visit only.",
      "सहेजे दिन और अभ्यास-चिह्न केवल इस यात्रा में रहते हैं।"))+"</p>"
   +(window.dgPanchangaCardHTML?window.dgPanchangaCardHTML(key):"")
   +'<div class="dg68WisGrid">'
   +'<div class="wCard">'+(typeof sitePhotoBlock==="function"?sitePhotoBlock("lotus",T("Shloka of the day","आज का श्लोक")):"")
   +'<span class="tag">'+esc(T("Today's Shloka","आज का श्लोक"))+'</span><p class="dev">'+esc(w.shloka)+"</p><p>"
   +esc(hi()?w.hi:w.en)+"</p>"
   +'<div class="btnRow" style="margin-top:12px">'
   +'<button type="button" class="dg68WisBtn" id="dg68WisListenBtn" aria-pressed="false" onclick="dg68WisListen(this)" aria-label="'+esc(T("Listen to today's shloka","आज का श्लोक सुनें"))+'">▶ '
   +esc(T("Listen","सुनें"))+"</button>"
   +'<button type="button" class="dg68WisBtn copyBtn" onclick="dg68WisShare(this)">↗ '+esc(T("Share shloka","श्लोक साझा करें"))+"</button>"
   +"</div></div>"
   +'<div class="wCard"><span class="tag">Bhagavad Gita'+(gitaRef?" · "+gitaRef:"")+'</span><p class="dev">'
   +esc(w.gita)+"</p><p>"+esc(hi()?w.ghi:w.gen)+"</p>"
   +'<div class="btnRow" style="margin-top:12px"><button type="button" class="dg68WisBtn" onclick="dg68WisGita('+gitaCh+",'"+gitaRef
   +'\')" aria-label="'+esc(T("Open this verse in the complete Bhagavad Gita","संपूर्ण भगवद्गीता में यह श्लोक खोलें"))+'">📖 '
   +esc(T("Open in the Gita","गीता में खोलें"))+(gitaRef?" · "+gitaRef:"")+"</button></div></div>"
   +'<div class="wCard"><span class="tag">'+esc(T("Sanskrit Word of the Day","आज का संस्कृत शब्द"))
   +'</span><p class="dev">'+esc(w.word)+"</p><p>"+esc(hi()?w.whi:w.wen)+"</p></div>"
   +'<div class="wCard"><span class="tag">'+esc(T("Thought of the Day · Vichaar","आज का विचार"))
   +"</span><p style=\"font-size:1.08rem\">“"+esc(hi()?th.hi:th.en)+"”</p></div>"
   +'<div class="wCard"><span class="tag">'+esc(T("Today\'s Practice · Abhyaas","आज का अभ्यास"))
   +"</span><p>"+esc(L(w.lesson))+"</p>"
   +'<div class="btnRow" style="margin-top:12px">'
   +'<button type="button" class="dg68WisBtn'+(wisDone[key]?" on":"")+'" aria-pressed="'+!!wisDone[key]
   +'" onclick="dg68WisDone()">'+esc(wisDone[key]?T("✓ Practice Done","✓ अभ्यास पूर्ण"):T("Mark Practice Done","अभ्यास पूर्ण चिह्नित करें"))+"</button>"
   +'<a class="dg68WisBtn" style="text-decoration:none;display:inline-flex;align-items:center" href="#yoga">🪔 '
   +esc(T("Sit for Meditation","ध्यान के लिए बैठें"))+" →</a>"
   +"</div></div>"
   +(typeof visitProgressHTML==="function"?visitProgressHTML():"")
   +"</div>"
   +'<h3 class="serif" style="font-size:1.9rem;margin:30px 0 4px">'+esc(T("Previous Days · Archive","पिछले दिन · संग्रह"))+"</h3>"
   +'<p style="color:#d8c5a3;margin:0">'+esc(T("★ saved · ✓ practice done — in this visit","★ सहेजा · ✓ अभ्यास पूर्ण — इस यात्रा में"))+"</p>"
   +'<div class="dg68Archive" role="group" aria-label="'+esc(T("Last fourteen days of Daily Wisdom","दैनिक ज्ञान के पिछले चौदह दिन"))+'">'
   +archive.map(function(d){
      var dt=new Date(d+"T12:00:00Z");
      var active=d===key;
      return '<button type="button" class="dg68Day'+(active?" on":"")+'" '+(active?'aria-current="date"':"")
       +' onclick="dg68WisOpen(\''+d+'\')" aria-label="'+esc(wisFmt(d,"long")+(d===today?" ("+T("today","आज")+")":""))+'">'
       +"<small>"+esc(dt.toLocaleDateString(hi()?"hi-IN":"en-IN",{weekday:"short",timeZone:"UTC"}))+"</small>"
       +"<b>"+dt.getUTCDate()+"</b>"
       +"<small>"+esc(dt.toLocaleDateString(hi()?"hi-IN":"en-IN",{month:"short",timeZone:"UTC"}))
       +((wisSaved[d]||wisDone[d])?" "+(wisSaved[d]?"★":"")+(wisDone[d]?"✓":""):"")+"</small></button>";
    }).join("")+"</div>"
   +(savedKeys.length
     ?'<h4 class="serif" style="font-size:1.4rem;margin:22px 0 8px">'+esc(T("Saved Days","सहेजे दिन"))+'</h4><div class="dg68WisBar" style="justify-content:flex-start">'
      +savedKeys.map(function(d){
         return '<button type="button" class="dg68WisBtn" onclick="dg68WisOpen(\''+d+'\')">★ '+esc(wisFmt(d,"short"))+"</button>";
       }).join("")+"</div>"
     :"")
   +(window.dgPanchangaCalHTML?window.dgPanchangaCalHTML(key):"")
   +'<p style="text-align:center;color:#d8c5a3;margin-top:20px">'+esc(T(
      "A new shloka, Gita verse, word, thought and practice arrive every morning, IST.",
      "हर प्रातः नया श्लोक, गीता-श्लोक, शब्द, विचार और अभ्यास आता है, IST।"))+"</p>";
  var grid=$("#wisdomGrid");grid.style.display="block";grid.innerHTML=html;
 };
}
window.dg68WisDay=function(d){wisOffset=Math.min(0,wisOffset+d);renderWisdom()};
window.dg68WisToday=function(){wisOffset=0;renderWisdom()};
window.dg68WisOpen=function(key){
 var today=wisTodayIST();
 wisOffset=Math.round((Date.parse(key+"T12:00:00Z")-Date.parse(today+"T12:00:00Z"))/864e5);
 if(wisOffset>0)wisOffset=0;
 renderWisdom();
};
window.dg68WisSave=function(){
 var key=wisAddDays(wisTodayIST(),wisOffset);
 wisSaved[key]=!wisSaved[key];renderWisdom();
};
window.dg68WisDone=function(){
 var key=wisAddDays(wisTodayIST(),wisOffset);
 wisDone[key]=!wisDone[key];renderWisdom();
};
window.dg68WisGita=function(ch,ref){
 openBook("gita",ch-1);
 if(ref&&typeof goGitaVerse==="function"){
  var p=ref.split(".");
  setTimeout(function(){goGitaVerse(+p[0],+p[1])},80);
 }
};
window.dg68WisListen=function(btn){
 var w=wisEntryFor(wisAddDays(wisTodayIST(),wisOffset));
 /* Shloka first (Hindi voice, slow and clear), then its meaning in the
    site language — through the ranked women's-default voice engine
    with cleaned short phrases. Tap again to stop. */
 var meaning=hi()?w.hi:w.en;
 function setBtn(state){
  var b=btn||document.getElementById("dg68WisListenBtn");
  if(!b)return;
  if(state==="playing"){
   b.textContent="■ "+T("Stop","बंद करें");
   b.setAttribute("aria-pressed","true");
   b.setAttribute("aria-label",T("Stop listening","सुनना बंद करें"));
  }else{
   b.textContent="▶ "+T("Listen","सुनें");
   b.setAttribute("aria-pressed","false");
   b.setAttribute("aria-label",T("Listen to today's shloka","आज का श्लोक सुनें"));
   if(state==="novoice"&&typeof nv==="function"){
    var n=document.getElementById("narrNote");
    if(n)n.textContent=nv("noVoice");
   }
  }
 }
 if(typeof window.dgSpeakText==="function"){
  /* meaning in English still follows the Sanskrit shloka in one run;
     the Hindi voice reads both cleanly, an English voice would mangle
     the shloka, so the run stays Hindi unless the meaning is Hindi */
  window.dgSpeakText(w.shloka+". "+meaning,"hi",
   {id:"wisdom",rate:0.85,onState:setBtn});
  return;
 }
 if(!window.speechSynthesis)return;
 speechSynthesis.cancel();
 var u=new SpeechSynthesisUtterance(String(w.shloka).replace(/॥\s*[०-९0-9]+(?:\s*[.\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*॥/g,". ").replace(/।\s*[०-९0-9]+(?:\s*[.\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*।/g,"। ").replace(/॥/g,". "));
 u.lang="hi-IN";u.rate=0.85;
 speechSynthesis.speak(u);
};
window.dg68WisWhatsApp=function(){
 var key=wisAddDays(wisTodayIST(),wisOffset);
 var idx=wisIndexFor(key),w=WISDOM[idx];
 var text=T("Daily Wisdom","दैनिक ज्ञान")+" — "+wisFmt(key,"long")+"\n"
  +(window.dgTithiText?window.dgTithiText(key)+"\n":"")+"\n"
  +T("Today's Shloka","आज का श्लोक")+": "+w.shloka+"\n"+(hi()?w.hi:w.en)
  +"\n\n— Divine Gurukul · ज्ञानं परमं बलम्";
 window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank","noopener");
};
window.dg68WisShare=function(btn){
 var key=wisAddDays(wisTodayIST(),wisOffset);
 var idx=wisIndexFor(key),w=WISDOM[idx],th=WIS_THOUGHTS[idx]||WIS_THOUGHTS[0];
 var text=[
  T("Daily Wisdom","दैनिक ज्ञान")+" — "+wisFmt(key,"long"),
   window.dgTithiText?window.dgTithiText(key):"",
  "",
  T("Today's Shloka","आज का श्लोक")+": "+w.shloka,
  hi()?w.hi:w.en,
  "",
  "Bhagavad Gita: "+w.gita,
  hi()?w.ghi:w.gen,
  "",
  T("Sanskrit Word","संस्कृत शब्द")+": "+w.word+" — "+(hi()?w.whi:w.wen),
  "",
  T("Thought","विचार")+": "+(hi()?th.hi:th.en),
  "",
  T("Practice","अभ्यास")+": "+L(w.lesson),
  "",
  "— Divine Gurukul · ज्ञानं परमं बलम्"
 ].join("\n");
 if(navigator.share){
  navigator.share({title:T("Daily Wisdom","दैनिक ज्ञान"),text:text}).catch(function(){});
 }else if(typeof copyText==="function"){
  copyText(text,btn);
 }
};


function dg68Refresh(){
 dg68AyurvedaExtra();
 dg68YogaMount();
 renderYogaLibrary();
 if(typeof renderBooks==="function")renderBooks();
 if(typeof renderWisdom==="function")renderWisdom();
 var stats=document.querySelectorAll(".heroStats b");
 if(stats&&stats.length&&typeof BOOKS!=="undefined")stats[0].textContent=BOOKS.length;
}
if(typeof applyLang==="function"){
 var _applyLang=applyLang;
 applyLang=function(code){
  _applyLang(code);
  dg68AyurvedaExtra();
  renderYogaLibrary();
  if(typeof renderWisdom==="function")renderWisdom();
 };
}
dg68Refresh();
if(typeof applyLang==="function")applyLang(typeof lang!=="undefined"?lang:"en");

})();
