

(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiText){if(hi())return hiText;return dgUIT(en)||en}
function $(s){return document.querySelector(s)}
function latinDigits(t){return String(t||"").replace(/[०-९]/g,function(d){return "०१२३४५६७८९".indexOf(d)})}
function fold(x){return latinDigits(String(x||"").toLowerCase()).normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function goHash(id,after){
 var target="#"+id;
 if(location.hash!==target)location.hash=target;
 else{var el=document.getElementById(id);if(el)el.scrollIntoView({block:"start"})}
 if(after)setTimeout(after,420);
}
function speak(text){
 try{
  if(!("speechSynthesis" in window))return;
  /* Ranked clearest Hindi voice, women's by default (never the first
     voice in the list, which is often a male voice), cleaned text.
     Tapping the same letter again stops it; a different letter speaks. */
  if(typeof window.dgSpeakText==="function"){
   window.dgSpeakText(text,"hi",{id:"dg911:"+text,rate:.82});
   return;
  }
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(String(text).replace(/॥\s*[०-९0-9]+(?:\s*[.\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*॥/g,". ").replace(/।\s*[०-९0-9]+(?:\s*[.\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*।/g,"। ").replace(/॥/g,". "));u.lang="hi-IN";u.rate=.82;
  var vs=window.speechSynthesis.getVoices()||[];
  var v=vs.filter(function(x){return /^hi/i.test(x.lang)})[0]||vs.filter(function(x){return /^sa/i.test(x.lang)})[0];
  if(v)u.voice=v;
  window.speechSynthesis.speak(u);
 }catch(e){}
}
window.dg911Speak=function(text){speak(text)};
function shareText(title,text,btn){
 if(navigator.share){navigator.share({title:title,text:text}).catch(function(){})}
 else if(typeof copyText==="function")copyText(text,btn);
}


var ALIASES={
 geeta:["gita"],bhagwat:["bhagavad","bhagavata"],bhagwad:["bhagavad"],krishn:["krishna"],
 ramayan:["ramayana"],mahabharat:["mahabharata"],upnishad:["upanishad"],ved:["veda"],puran:["purana"],
 kitab:["book","granth"],kitaab:["book","granth"],granth:["book"],shlok:["shloka","verse"],
 aushadhi:["herb","ayurveda"],dawai:["herb","ayurveda"],jadi:["herb"],booti:["herb"],buti:["herb"],
 dhyan:["dhyana","meditation"],dhyaan:["dhyana","meditation"],vyayam:["yoga","asana"],aasan:["asana"],
 pranayam:["pranayama"],saans:["pranayama","breathing"],sans:["pranayama","breathing"],
 pathshala:["courses","batch"],paathshala:["courses","batch"],padhai:["learn","courses"],
 pravachan:["lecture"],vyakhyan:["lecture"],dukaan:["store"],dukan:["store"],kharid:["store"],
 aaj:["daily","today"],roz:["daily"],dincharya:["dinacharya","daily"],subah:["morning","dinacharya"],
 neend:["sleep","nidra"],pet:["digestion","agni"],pachan:["digestion","agni"],baal:["hair"],
 twacha:["skin"],tvacha:["skin"],vyakaran:["vyakarana","grammar"],akshar:["varnamala","letters"],
 samas:["samasa"],uchcharan:["uchcharana","pronunciation"],darshan:["darshana","philosophy"],
 tatva:["tattva","philosophy"],vedant:["vedanta"],moksh:["moksha"],kala:["kalas"],kalaa:["kalas"],
 pooja:["puja"],raghuvansh:["raghuvamsha"],meghdoot:["meghaduta"],meghadut:["meghaduta"],
 kalidas:["kalidasa"],giloy:["guduchi"],haldi:["haridra"],adrak:["shunthi","ardraka"],
 amla:["amalaki"],harad:["haritaki"],baheda:["bibhitaki"],mulethi:["yashtimadhu"],
 dalchini:["tvak"],elaichi:["ela"],laung:["lavanga"],ajwain:["yavani"],jeera:["jiraka"],
 dhaniya:["dhanyaka"],methi:["methika"],saunf:["mishreya"],hing:["hingu"],lahsun:["rasona"],
 pyaz:["palandu"],jaiphal:["jatiphala"],kesar:["keshara"],sahjan:["shigru"],bel:["bilva"],
 anar:["dadima"],angur:["draksha"],
 "गीता":["gita"],"रामायण":["ramayana"],"महाभारत":["mahabharata"],"वेद":["veda"],
 "पुराण":["purana"],"उपनिषद":["upanishad"],"योग":["yoga"],"ध्यान":["dhyana","meditation"],
 "आयुर्वेद":["ayurveda"],"औषधि":["herb","ayurveda"],"किताब":["book"],"ग्रन्थ":["book"],
 "श्लोक":["shloka","verse"],"पाठशाला":["courses"],"दर्शन":["darshana"],"संस्कृत":["sanskrit"],
 "वर्णमाला":["varnamala"],"सन्धि":["sandhi"],"समास":["samasa"],"धातु":["dhatu"],
 "व्याकरण":["vyakarana"],"पाणिनि":["panini"],"रघुवंश":["raghuvamsha"],
 "कुमारसम्भव":["kumarasambhava"],"मेघदूत":["meghaduta"],"कालिदास":["kalidasa"],
 "वेदान्त":["vedanta"],"अद्वैत":["advaita"],"मोक्ष":["moksha"],"चालीसा":["chalisa"],
 "आरती":["aarti"],"पूजा":["puja"],"आज":["daily","today"],"दुकान":["store"],
 "गिलोय":["guduchi"],"हल्दी":["haridra"],"तुलसी":["tulsi"],"अश्वगन्धा":["ashwagandha"]
};
function termAlts(term){return [term].concat(ALIASES[term]||[])}
function hayIncludes(hay,alt){
 if(alt.length<=3&&/^[a-z0-9]+$/.test(alt)){
  return new RegExp("(^|[^a-z0-9])"+alt+"([^a-z0-9]|$)").test(hay);
 }
 return hay.indexOf(alt)>-1;
}
var KIND_ORDER=["verse","book","lecture","course","herb","practice","store","kala","section"];
function kindLabel(k){
 return {
  verse:T("Verses — straight to the shloka","श्लोक — सीधे श्लोक पर"),
  book:T("Books — tap to open","पुस्तकें — खोलने के लिए छुएँ"),
  lecture:T("Lectures","व्याख्यान"),
  course:T("Courses & Sanskrit steps","कोर्स व संस्कृत चरण"),
  herb:T("Aushadhi — medicinal plants","औषधि — औषधीय वनस्पतियाँ"),
  practice:T("Yoga practices — asana, pranayama, dhyana","योग अभ्यास — आसन, प्राणायाम, ध्यान"),
  store:T("Gurukul Store","गुरुकुल स्टोर"),
  kala:T("The 64 Kalas","64 कलाएँ"),
  section:T("Sections","खण्ड")
 }[k]||k;
}
function verseEntry(bookId,bookTitle,ch,v,sub,act){
 return {kind:"verse",glyph:"गी",title:bookTitle+" "+ch+"."+v,sub:sub,
  kw:fold(bookTitle+" "+ch+"."+v+" verse shloka"),act:act};
}
function parseVerseRef(raw){
 var q=latinDigits(String(raw||"").trim());
 var m3=/^(?:(.+?)\s+)?(\d{1,2})[.:](\d{1,3})[.:](\d{1,4})$/.exec(q);
 if(m3){
  var name3=fold((m3[1]||"").trim()),a=+m3[2],b=+m3[3],c=+m3[4];
  if(/brahma|ब्रह्म/.test(name3)&&a>=1&&a<=4&&b>=1&&b<=4){
   var bp=(a-1)*4+(b-1);
   if(typeof BRAHMA_COUNTS!=="undefined"&&c>=1&&c<=BRAHMA_COUNTS[bp])
    return verseEntry("brahma-sutras",T("Brahma Sutras","ब्रह्मसूत्र"),a,b+"."+c,
     T("Adhyaya ","अध्याय ")+a+" · "+T("Pada ","पाद ")+b+" · "+T("Sutra ","सूत्र ")+c,
     function(){openBook("brahma-sutras",bp);setTimeout(function(){goBrahmaSutra(bp,c)},80)});
  }
  if(/ashtadhyayi|panini|अष्टाध्यायी|पाणिनि/.test(name3)&&a>=1&&a<=8&&b>=1&&b<=4){
   var ap=(a-1)*4+(b-1);
   if(typeof ASHTA_COUNTS!=="undefined"&&c>=1&&c<=ASHTA_COUNTS[ap])
    return verseEntry("ashtadhyayi",T("Ashtadhyayi","अष्टाध्यायी"),a,b+"."+c,
     T("Adhyaya ","अध्याय ")+a+" · "+T("Pada ","पाद ")+b+" · "+T("Sutra ","सूत्र ")+c,
     function(){openBook("ashtadhyayi",ap);setTimeout(function(){goAshtaSutra(ap,c)},80)});
  }
  if(/mahabharat|महाभारत/.test(name3)&&a>=1&&a<=18){
   var MAHABHARATA_COUNTS=[[300,395,184,12,36,14,29,27,29,8,19,9,33,7,11,27,13,58,33,19,18,12,27,20,17,8,16,22,48,53,38,25,26,31,19,26,34,21,14,32,33,43,36,11,34,23,43,22,31,54,17,10,26,30,17,28,24,34,10,24,58,56,89,169,54,56,77,164,61,78,23,55,26,34,49,43,64,37,43,18,21,13,23,27,22,21,50,19,14,31,53,56,29,71,36,82,32,97,47,40,63,23,60,17,19,51,120,17,99,33,9,27,55,77,47,19,20,33,25,53,13,45,41,51,21,40,37,68,88,20,19,65,58,113,47,35,52,42,42,69,80,89,27,46,33,46,25,82,76,21,55,33,111,40,22,22,33,49,20,28,28,80,54,50,62,45,41,52,23,15,66,50,26,31,20,30,86,30,12,32,60,36,12,16,21,84,44,26,56,16,61,56,49,29,22,23,24,28,16,62,24,41,35,26,69,29,18,30,18,33,24,28,29,67,29,19,45,75,38,22,25,19,28,32,27,42,109,52,33,27,34,33,36,37,28,23,38,42,28,31,90,52,38,59,36,33,85,45,85,21,38,22,52,47,34,23,18,25,37,21],[32,40,40,47,132,19,31,41,34,41,62,39,60,80,27,17,65,13,28,30,61,46,37,39,96,13,25,29,80,16,31,82,32,96,20,56,28,21,58,31,34,9,27,29,17,67,31,24,32,47,50,36,34,33,41,49,63,33,18,38,34,18,15,52,21,25,42,39,53,66,50,39,36,39,25,85,38,128,26,14,21,29,63,21,40,27,20,46,67,92,21,84,35,17,18,71,102,29,48,25,67,57,39],[47,84,89,26,22,25,24,12,23,39,75,139,17,22,22,33,25,33,27,42,30,54,16,26,19,25,39,38,55,43,42,62,90,22,35,45,94,35,85,28,50,42,43,79,43,41,12,46,64,33,31,26,31,50,15,20,26,37,30,39,132,76,26,20,44,28,22,28,39,44,36,31,28,58,20,34,53,31,26,128,207,163,131,21,28,28,17,33,26,26,30,24,31,30,25,20,39,36,25,23,27,25,25,21,25,31,45,28,22,22,37,24,19,25,31,46,30,18,23,22,33,26,27,26,25,26,48,21,22,34,23,24,36,23,32,41,61,20,19,30,20,29,29,63,23,24,50,101,34,22,41,54,33,16,28,33,21,72,102,33,85,66,40,41,20,14,18,56,61,26,20,29,30,35,84,17,25,23,24,32,54,38,52,17,52,43,25,38,30,56,144,58,98,35,72,35,8,6,13,28,27,18,129,34,32,37,43,24,51,63,40,39,57,21,27,56,29,31,38,21,33,20,31,32,16,41,40,58,60,59,28,89,21,63,12,18,31,25,24,29,31,36,24,38,21,31,31,14,17,42,14,31,53,29,36,26,25,31,17,38,38,53,27,47,17,14,9,28,29,33,22,69,83,13,17,40,19,63,45,48,75,30,71,54,41,15,29,30,27,34,33,71,14,42,33,23,34,113,45,17,39,18,25,29,20,23,28,28,29,27,44,21,51,136,29],[50,31,52,38,86,28,68,36,54,24,24,16,27,84,63,33,21,56,64,78,38,125,33,55,53,54,65,47,37,23,53,64,49,33,71,27,22,73,81,60,21,25,52,60,28,18,35,28,26,41,24,33,21,22,46,28,68,77,98,17,62,34,53,27,54,51,46,24,35,51,31,69,19,30,36,20,37,54],[25,15,23,26,19,19,41,60,68,53,26,32,27,18,37,36,23,25,33,21,22,40,28,10,15,29,27,14,60,52,23,40,130,87,89,74,64,47,86,32,12,44,64,32,21,31,42,109,49,50,61,20,16,22,70,17,62,29,14,24,29,18,27,27,16,10,15,21,15,7,102,42,23,23,18,20,20,21,18,10,49,37,44,27,18,21,17,23,27,106,46,30,23,66,63,52,21,25,20,19,16,15,26,30,43,27,19,18,21,20,28,22,26,20,21,28,21,21,24,22,29,18,25,62,27,18,25,51,54,67,50,34,45,41,40,22,32,27,22,29,57,20,52,31,12,27,43,36,36,20,71,18,27,27,35,36,35,39,15,125,43,63,57,12,33,22,38,42,28,14,27,21,24,10,46,59,42,95,39,38,16,30,19,23,37,41,19,20,25,22,30,70,22,22,19,35],[34,33,86,21,18,57,32,22,76,15,40,52,13,78,20,27,39,18,45,20,17,16,28,7,47,72,43,42,29,47,30,28,34,42,55,20,35,27,20,24,28,78,111,30,87,49,67,121,53,58,30,71,41,124,45,22,40,46,140,30,36,65,33,88,75,41,24,20,39,29,44,35,43,40,37,26,84,36,67,19,46,62,59,55,40,57,39,44,40,96,31,43,43,50,86,80,43,51,30,54,59,40,47,38,37,84,108,60,41,48,58,42,53,47,43,80,72,54,125,71,58,44],[54,38,25,19,21,14,54,38,52,77,51,35,29,87,41,66,50,33,43,67,69,33,99,20,67,69,32,30,57,42,29,78,41,13,32,50,39,24,31,37,28,24,19,21,30,28,24,41,41,15,26,52,24,60,58,12,13,15,31,15,13,20,13,17,13,21,21,16,52,27,26,93,65,36,31,29,27,47,47,66,25,35,28,35,55,23,34,31,33,37,46,77,74,80,52,31,36,58,64,43,43,39,49,34,38,46,39,43,88,107,53,83,75,102,63,49,36,18,67,47,64,73,38,58,78,56,70,57,51,43,61,44,43,34,40,41,53,28,128,29,39,86,90,29,74,111,81,46,67,64,36,42,40,54,40,49,189,49,69,98,58,19,55,39,35,41,64,48,47,49,70,56,41,69,45,117,21,49,41,64,43,33,47,67,57,37,59,54,57,65,58,51,87,70,15,48,55,50,69,71,132,105,158],[38,63,38,26,32,95,65,43,46,38,39,44,21,22,78,42,40,43,49,37,44,77,72,68,33,41,47,35,48,34,46,26,38,57,86,63,56,46,38,28,53,34,79,110,60,81,43,51,49,44,124,68,26,25,63,48,46,39,34,30,23,75,37,43,38,38,65,29,52,23,34,88,52,17,43,33,130,55,17,43,77,64,98,32,61,44,35,55,19,15,66,31,28,46,31,41,109,72,48,30,60],[56,70,51,52,30,44,44,47,69,61,64,50,46,41,75,86,38,70,27,36,48,91,68,62,40,56,66,19,91,69,73,71,58,20,43,47,53,65,64,38,32,39,41,49,53,115,100,33,66,23,67,53,29,30,42,43,46,72,61,31,57,86,54,78,43,44],[70,36,36,36,40,34,67,164,63,31,32,41,21,16,43,33,26,26],[42,37,20,20,24,14,30,53,21,24,30,17,21,24,21,61,32,28,21,35,18,18,43,30,50,44,33],[44,29,33,21,15,13,40,38,37,28,28,57,15,127,58,29,24,40,30,14,21,15,53,42,36,33,59,149,44,47,37,36,35,51,50,49,37,13,24,19,12,18,16,21,35,145,16,96,39,18,34,27,39,22,61,45,30,154,57,21,11,32,29,35,43,39,62,92,32,14,33,28,70,25,38,27,42,44,21,42,31,73,57,11,34,34,40,33,28,41,60,19,41,26,26,24,32,77,18,51,21,41,53,58,23,28,32,33,34,34,90,21,14,21,23,24,34,46,20,56,60,85,25,71,19,19,26,28,11,51,14,22,20,17,26,11,24,220,114,71,104,38,33,30,26,11,12,20,19,22,39,124,21,18,35,34,14,38,13,26,21,13,80,89,51,26,24,23,26,34,27,25,65,39,23,68,37,54,22,39,17,42,17,15,31,20,18,16,18,28,33,74,23,28,13,12,138,34,28,23,23,26,26,44,72,68,38,47,78,87,71,61,22,50,25,36,33,28,46,51,52,63,20,105,20,17,47,35,72,34,66,42,24,119,122,60,42,112,19,38,32,42,25,21,34,36,21,29,29,30,36,23,25,24,14,25,24,12,15,15,13,21,22,43,27,20,51,55,42,27,15,78,36,43,68,48,56,20,24,19,38,14,40,23,34,70,44,66,63,208,46,21,59,47,39,26,23,23,22,31,39,39,42,47,47,62,116,49,54,50,50,48,51,25,26,21,17,28,18,22,27,21,112,15,192,6,20,8,93,20,29,27,46,51,52,80,60,30,65,30,42,46,56,69,47,4,76,91,117,59,66,76,67,28,27,20,94,88,74,25,23,11,9,16,11,11,13,13,16,20,16,18,6,10,9],[84,112,30,16,28,19,62,67,51,30,32,32,5,6,12,8,5,12,8,22,15,20,15,23,28,37,14,23,22,28,75,24,25,54,7,65,18,62,38,79,44,68,73,12,417,11,76,182,83,110,26,23,39,26,22,6,25,11,50,41,57,59,12,72,111,37,39,27,30,25,20,19,31,17,61,36,33,31,57,23,15,62,49,48,26,51,39,70,40,38,21,44,33,40,20,40,100,52,36,19,64,19,35,26,33,57,12,51,16,41,31,36,26,27,17,47,24,29,25,29,22,14,23,44,11,11,17,27,49,82,83,80,35,21,15,15,56,45,24,17,49,87,54,28,22,64,31,14,26,37,36,31,17,26,66,29,39,33,63,46,173,20,70,133,42,42,51,45,55,21,17,10,133,35,11,22,83,44,29,22,14,28,19,23,25,24,44,80,47,19,10,15,38,12,17,9,17,21,25,32,11,15,39,21,57,36,43,56,41,44,60,72,54,64,45,66,47,45,35,51,37,33,77,11,41,21,41,60,40,41,51,42,65,36,78,31,26,52,29,30,21,32,40,75,61,47,38,34,26,71,62,66,11,148,82,23,28,19,32,26,34,27,46,57,44,29,26,43,15,16,64,17,52,35],[19,22,23,27,28,33,27,49,37,37,20,17,21,16,31,35,46,42,36,66,28,26,29,25,19,17,18,25,28,22,32,13,26,8,12,51,36,18,15,25,18,64,42,22,26,58,17,13,17,56,54,59,26,25,41,34,28,60,24,36,41,20,31,18,22,29,19,24,26,24,26,26,27,35,20,26,33,47,40,40,21,32,31,19,24,42,21,25,42,44,22,98,36,38,15,73,47,99,61,122,90,84,125,115,83,109,38,49,39,65,101,49,54,52,69,31,14,68],[27,30,40,47,22,47,20,23,24,19,53,24,13,15,18,13,32,21,24,18,22,16,16,26,18,20,19,38,26,25,56,24,25,21,34,18,18,53,45,21,27],[12,20,24,48,35,15,27,77,43],[47,26,38],[25,54,45,22,86,105]];
   var MAHABHARATA_BASE=[0,260,363,678,756,952,1074,1277,1378,1444,1462,1489,1864,2138,2256,2297,2306,2309];
   if(b>=1&&b<=MAHABHARATA_COUNTS[a-1].length&&c>=1&&c<=MAHABHARATA_COUNTS[a-1][b-1]){
    var msec=MAHABHARATA_BASE[a-1]+(b-1),mref=a+"."+b+"."+c;
    return verseEntry("mahabharata",T("Mahabharata","महाभारत"),a,b+"."+c,
     T("Parva ","पर्व ")+a+" · "+T("Adhyaya ","अध्याय ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("mahabharata",msec);
      var tries=0,waitM=setInterval(function(){tries++;
       if(window.dgMbGoRef&&typeof dgMb!=="undefined"&&dgMb.index){clearInterval(waitM);dgMbGoRef(mref)}
       else if(tries>80)clearInterval(waitM)},150)});
   }
  }
  if(/harivamsha|harivansh|हरिवंश/.test(name3)&&a>=1&&a<=3){
   var HARIVAMSHA_COUNTS=[[46,57,140,34,56,55,90,45,66,38,57,24,34,30,38,46,42,82,22,143,44,11,36,38,51,49,58,37,83,49,61,129,62,42,22,31,33,58,42,66,174,39,32,53,77,63,59,84,29,49,33,60,79,86,51],[32,55,35,65,32,33,37,38,35,43,60,49,26,60,19,45,39,66,102,35,25,104,40,76,39,71,64,119,44,93,59,64,45,22,111,40,73,66,83,48,62,87,98,65,19,60,47,51,67,89,71,51,57,10,125,36,70,84,81,45,59,20,127,73,55,55,72,41,73,50,54,66,105,54,69,35,28,35,72,52,44,35,56,68,79,63,39,81,88,78,54,63,62,51,39,70,44,76,28,18,73,44,31,64,84,58,32,36,107,88,18,30,31,27,23,88,64,97,203,49,145,93,39,56,63,164,149,41],[18,45,43,53,40,13,25,26,23,69,17,18,29,67,12,46,69,36,55,23,23,28,49,15,16,55,48,92,21,32,19,63,47,48,50,60,33,35,22,28,76,21,17,28,32,76,38,28,48,28,92,63,41,80,169,65,69,102,103,74,44,40,16,32,18,47,26,7,21,73,56,106,45,28,30,36,20,26,29,89,21,43,32,28,22,18,38,67,20,38,18,23,25,32,41,38,26,25,15,45,25,24,10,19,27,17,30,19,20,17,70,24,28,42,39,9,14,48,21,19,27,25,22,22,27,47,49,13,15,20,12,101,83,31,17]];
   var HARIVAMSHA_BASE=[0,55,183];
   if(b>=1&&b<=HARIVAMSHA_COUNTS[a-1].length&&c>=1&&c<=HARIVAMSHA_COUNTS[a-1][b-1]){
    var hsec=HARIVAMSHA_BASE[a-1]+(b-1),href2=a+"."+b+"."+c;
    return verseEntry("harivamsha",T("Harivamsha","हरिवंश"),a,b+"."+c,
     T("Parva ","पर्व ")+a+" · "+T("Adhyaya ","अध्याय ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("harivamsha",hsec);
      var tries=0,waitH=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["harivamsha"]){clearInterval(waitH);upGoRef(href2)}
       else if(tries>80)clearInterval(waitH)},150)});
   }
  }
  if(/ramayana|valmiki|रामायण|वाल्मीकि/.test(name3)&&a>=1&&a<=7){
   var RAMAYANA_COUNTS=[[100,43,39,36,23,28,24,24,20,33,31,22,41,60,34,32,37,59,22,28,22,24,22,32,22,36,28,22,32,26,25,26,26,23,24,27,32,24,26,30,26,25,41,23,45,23,22,33,22,25,28,23,25,23,28,24,22,24,22,34,24,28,26,20,40,26,27,19,19,45,24,25,40,24,28,24,29],[51,54,49,45,26,28,36,39,66,40,29,112,26,69,48,47,22,41,40,55,64,30,41,37,47,38,24,26,24,47,37,44,31,61,37,33,37,17,41,51,21,35,21,31,33,34,19,37,18,51,27,102,35,43,34,38,34,37,34,23,27,21,56,79,29,29,38,22,21,30,47,54,28,36,65,23,26,26,17,22,16,32,26,18,22,25,24,30,22,24,83,39,27,27,19,31,31,18,42,77,9,49,32,27,46,35,19,18,39,34,32,31,25,31,27,26,27,54,21],[23,26,26,34,43,26,24,20,33,22,94,37,25,36,31,36,29,26,26,25,22,24,34,36,47,38,20,33,28,41,50,25,24,26,42,24,25,33,25,27,20,35,51,27,40,38,50,24,40,28,46,44,26,30,37,62,23,20,27,38,31,20,20,77,16,21,29,38,51,19,34,27,46,35,30],[130,29,39,35,31,27,25,46,26,35,93,42,30,22,31,39,54,66,28,26,16,32,30,44,54,42,48,66,33,85,51,22,66,19,23,20,37,34,44,71,49,58,62,17,17,24,14,24,22,41,19,32,27,22,23,24,19,37,28,21,17,15,15,22,35,38,49],[213,58,51,30,27,44,17,8,73,54,48,25,69,52,54,32,32,32,22,36,34,46,19,47,20,49,54,19,8,43,19,14,31,40,90,47,68,70,54,25,21,44,25,20,17,41,38,61,20,19,45,28,44,51,35,51,53,169,32,20,24,38,33,45,28,15,44,29],[19,24,33,121,23,18,25,24,23,29,31,40,21,22,14,26,68,39,41,34,35,89,16,44,33,47,48,42,29,35,45,44,38,28,37,22,37,20,28,30,99,47,46,39,28,50,24,37,33,65,36,38,32,37,32,39,44,61,146,98,40,24,58,36,57,33,177,24,96,67,116,19,74,77,69,94,24,21,41,43,34,28,44,23,36,35,30,77,53,94,29,68,39,41,54,36,38,26,51,62,56,70,31,27,31,36,67,34,25,26,124,26,53,36,25,36,33,22,39,24,30,27,57,23,46,55,64,125],[41,34,36,32,46,69,55,29,48,49,52,32,42,30,45,50,43,36,32,33,46,51,54,42,52,61,50,49,42,55,43,73,23,46,65,63,24,33,30,29,22,36,23,21,25,34,18,26,24,20,31,19,26,19,21,29,20,25,23,18,25,21,31,18,39,17,26,20,40,17,24,21,19,33,19,52,22,30,20,18,22,20,20,18,22,21,29,24,25,24,26,19,19,32,17,24,27,27,20,25,18,17,17,19,18,18,21,38,22,28,25]];
   var RAMAYANA_BASE=[0,77,196,271,338,406,534];
   if(b>=1&&b<=RAMAYANA_COUNTS[a-1].length&&c>=1&&c<=RAMAYANA_COUNTS[a-1][b-1]){
    var rsec=RAMAYANA_BASE[a-1]+(b-1),rref=a+"."+b+"."+c;
    return verseEntry("ramayana",T("Valmiki Ramayana","वाल्मीकि रामायण"),a,b+"."+c,
     T("Kanda ","काण्ड ")+a+" · "+T("Sarga ","सर्ग ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("ramayana",rsec);
      var tries=0,waitR=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["ramayana"]){clearInterval(waitR);upGoRef(rref)}
       else if(tries>80)clearInterval(waitR)},150)});
   }
  }
  if(/(devi|देवी)/.test(name3)&&/(bhagavat|भागवत)/.test(name3)&&a>=1&&a<=12){
   var DEVI_BHAGAVATA_COUNTS=[[25,40,43,65,112,44,50,51,87,36,86,53,34,70,67,61,66,62,60,74],[48,52,60,69,59,71,68,49,51,68,66,64],[50,41,67,49,46,85,52,51,48,65,58,86,59,53,61,60,62,55,62,71,60,48,55,50,46,62,57,69,55,63],[48,60,56,53,51,59,55,48,56,50,57,59,62,58,72,28,55,60,46,89,54,52,53,62,83],[54,50,53,50,57,55,59,76,68,66,67,65,50,56,57,65,61,70,43,50,61,57,66,61,60,65,63,63,60,64,67,62,65,44,55],[60,53,60,62,59,68,62,71,67,41,65,74,54,67,61,55,69,62,55,54,61,65,66,61,63,57,56,54,66,53,60],[38,65,64,55,58,61,52,55,63,58,53,64,62,55,66,59,58,58,63,46,27,52,38,33,89,73,43,83,45,102,74,50,56,49,63,30,45,49,47,44],[48,38,23,28,31,32,37,29,23,20,33,37,36,29,45,37,29,34,32,37,28,52,31,69],[159,88,62,91,33,67,54,110,63,30,76,79,136,23,51,64,48,100,94,84,82,75,30,101,44,87,25,30,70,140,17,28,126,91,59,33,117,95,34,92,59,75,55,36,98,73,57,145,33,100],[24,28,25,19,27,27,26,24,29,25,34,94,127],[49,42,37,40,36,54,41,21,43,33,28,41,35,57,118,106,47,71,24,54,54,45,63,100],[27,18,25,9,29,165,155,92,100,100,110,72,30,31]];
   var DEVI_BHAGAVATA_BASE=[5,25,37,67,92,127,158,198,222,272,285,309];
   if(b>=1&&b<=DEVI_BHAGAVATA_COUNTS[a-1].length&&c>=1&&c<=DEVI_BHAGAVATA_COUNTS[a-1][b-1]){
    var dsec=DEVI_BHAGAVATA_BASE[a-1]+(b-1),dref=a+"."+b+"."+c;
    return verseEntry("devi-bhagavata",T("Devi Bhagavata Purana","देवीभागवत पुराण"),a,b+"."+c,
     T("Skandha ","स्कन्ध ")+a+" · "+T("Adhyaya ","अध्याय ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("devi-bhagavata",dsec);
      var tries=0,waitD=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["devi-bhagavata"]){clearInterval(waitD);upGoRef(dref)}
       else if(tries>80)clearInterval(waitD)},150)});
   }
  }
  if(/vishnu|विष्णु/.test(name3)&&!/sahasra|सहस्र/.test(name3)&&a>=1&&a<=6){
   var VISHNU_PURANA_COUNTS=[[31,70,28,52,66,42,48,35,149,21,57,103,95,49,157,16,91,46,86,39,41,90],[44,56,28,97,27,53,43,122,24,23,26,47,104,33,36,25],[46,62,31,26,30,33,39,41,33,26,127,45,41,31,56,20,45,105],[96,133,49,113,34,94,39,21,28,32,30,45,162,53,50,6,5,30,85,53,18,13,13,151],[86,21,29,17,23,51,83,13,38,49,25,26,62,14,24,28,34,58,29,105,32,18,47,21,19,15,32,28,35,80,20,30,53,44,38,24,75,94],[60,41,41,50,87,50,106,64]];
   var VISHNU_PURANA_BASE=[0,22,38,56,80,118];
   if(b>=1&&b<=VISHNU_PURANA_COUNTS[a-1].length&&c>=1&&c<=VISHNU_PURANA_COUNTS[a-1][b-1]){
    var vsec=VISHNU_PURANA_BASE[a-1]+(b-1),vref=a+"."+b+"."+c;
    return verseEntry("vishnu-purana",T("Vishnu Purana","विष्णु पुराण"),a,b+"."+c,
     T("Amsha ","अंश ")+a+" · "+T("Adhyaya ","अध्याय ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("vishnu-purana",vsec);
      var tries=0,waitV=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["vishnu-purana"]){clearInterval(waitV);upGoRef(vref)}
       else if(tries>80)clearInterval(waitV)},150)});
   }
  }
  if((!name3||/bhagavat|भागवत/.test(name3))&&a>=1&&a<=12){
   var BHAGAVATA_COUNTS=[[23,34,45,33,40,39,58,52,49,36,40,36,60,44,51,38,45,50,40],[39,37,25,25,42,45,53,29,45,51],[45,34,28,36,50,40,42,33,44,29,41,56,51,51,50,37,31,28,38,53,56,39,57,47,44,72,30,44,45,34,48,43,37],[66,35,25,34,26,53,61,82,67,30,35,52,49,46,26,27,36,32,42,38,53,63,39,79,62,26,30,65,85,51,31],[40,23,18,19,35,19,14,31,20,25,17,16,26,46,15,29,23,39,31,46,18,17,9,31,15,39],[68,49,35,54,44,45,40,42,55,33,27,35,23,61,28,65,41,78,28],[47,61,38,46,57,30,55,56,55,71,35,31,46,42,80],[33,33,33,26,50,39,47,47,29,57,48,47,36,11,37,62,28,32,43,34,34,36,31,61],[42,36,36,71,28,55,27,31,49,56,36,16,27,49,41,37,18,51,29,39,36,49,39,67],[69,42,53,46,32,44,37,52,23,43,59,44,64,61,52,67,25,32,16,49,20,38,52,38,33,25,28,17,48,44,19,22,39,32,26,40,34,43,57,30,52,38,40,51,50,49,69,36,31,57,63,44,57,60,40,45,42,58,45,59,40,35,53,44,34,43,28,54,45,47,46,48,35,54,40,33,37,40,34,45,41,48,43,71,59,59,50,40,65,50],[24,55,55,23,52,50,74,44,33,37,48,24,42,46,36,44,58,48,45,37,43,61,61,29,36,35,55,44,49,50,28],[41,44,52,43,13,80,25,49,34,42,50,69,23]];
   var BHAGAVATA_BASE=[0,19,29,62,93,119,138,153,177,201,291,322];
   if(b>=1&&b<=BHAGAVATA_COUNTS[a-1].length&&c>=1&&c<=BHAGAVATA_COUNTS[a-1][b-1]){
    var bsec=BHAGAVATA_BASE[a-1]+(b-1),bref=a+"."+b+"."+c;
    return verseEntry("bhagavata",T("Shrimad Bhagavata Purana","श्रीमद्भागवत पुराण"),a,b+"."+c,
     T("Skandha ","स्कन्ध ")+a+" · "+T("Adhyaya ","अध्याय ")+b+" · "+T("Verse ","श्लोक ")+c,
     function(){openBook("bhagavata",bsec);
      var tries=0,waitB=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["bhagavata"]){clearInterval(waitB);upGoRef(bref)}
       else if(tries>80)clearInterval(waitB)},150)});
   }
  }
   if(/vasishtha|vasistha|वासिष्ठ/.test(name3)&&a>=1&&a<=7){
    var YOGA_VASISHTHA_COUNTS=[[66,30,42,12,15,56,28,38,23,51,38,28,22,23,21,26,52,62,31,43,36,38,45,10,32,43,41,43,23,27,27,27,46],[45,28,36,20,32,42,32,26,43,44,73,22,84,54,20,35,50,70,35,15],[48,56,40,80,24,22,45,17,76,54,33,32,54,86,31,50,57,38,28,54,78,33,16,65,35,57,59,63,60,34,36,28,47,53,28,67,59,58,30,64,69,34,61,52,21,30,35,86,41,50,22,52,40,74,73,50,56,53,18,63,38,33,11,31,13,25,82,20,18,84,42,31,67,28,21,17,32,44,36,62,107,60,11,47,39,51,12,21,54,14,54,37,24,32,38,73,27,45,44,43,39,41,19,49,28,72,48,30,31,67,46,27,67,77,36,24,29,30,41,30,70,57],[36,25,24,15,19,24,30,29,16,73,77,16,20,46,49,26,31,70,35,9,64,42,61,21,44,58,41,30,34,18,48,60,71,37,69,33,14,23,51,39,39,52,45,49,51,33,90,43,34,12,34,29,50,42,40,50,58,12,55,25,25,21],[41,40,27,33,54,18,6,18,65,30,18,40,116,66,27,23,34,65,41,43,30,49,29,70,19,17,35,22,64,28,66,33,27,115,88,80,18,27,55,25,41,25,40,40,48,46,66,70,47,85,54,68,82,93,31,64,27,48,38,13,48,25,17,55,31,39,45,53,12,34,71,47,40,91,56,21,44,55,20,49,19,83,48,44,28,60,24,16,68,31,122,50,101],[46,60,22,13,16,61,67,32,33,45,112,28,13,27,34,23,7,36,50,41,52,53,36,38,76,40,21,95,152,109,56,53,50,31,28,19,32,37,63,15,59,32,36,34,36,41,35,20,36,40,71,39,66,38,45,37,12,17,48,24,31,37,75,36,20,28,36,31,61,18,21,11,8,36,21,17,52,52,31,82,119,34,29,62,147,29,46,27,31,26,22,41,64,70,25,52,21,30,30,35,62,17,61,49,50,70,32,39,76,30,41,35,21,30,43,12,15,18,11,26,14,15,6,39,10,103,65,111],[37,47,43,49,14,60,20,23,12,19,15,41,30,29,20,14,14,47,39,18,10,63,43,22,28,42,19,33,79,25,38,27,44,48,41,45,84,44,38,13,23,53,68,50,65,24,53,40,53,25,49,49,21,33,23,43,33,23,63,64,26,46,36,71,26,26,45,43,27,28,56,32,59,33,65,39,49,28,42,63,102,26,31,50,27,59,72,23,25,31,66,65,99,85,31,42,47,24,51,51,34,62,99,9,45,63,15,48,38,47,49,39,41,37,54,76,45,32,26,35,17,20,18,23,74,30,23,46,53,35,58,20,30,56,12,33,61,37,67,65,11,46,82,53,77,27,29,33,42,57,13,18,26,18,55,32,37,20,70,56,46,29,56,11,17,40,46,60,45,35,56,48,34,30,79,25,44,64,22,41,38,54,70,48,27,90,68,29,21,89,21,22,17,43,70,26,34,44,41,66,36,12,52,29,37,34,38,30,38,42,30,26,50,49,17,26]];
    var YOGA_VASISHTHA_BASE=[0,33,53,175,237,330,458];
    if(b>=1&&b<=YOGA_VASISHTHA_COUNTS[a-1].length&&c>=1&&c<=YOGA_VASISHTHA_COUNTS[a-1][b-1]){
     var ysec=YOGA_VASISHTHA_BASE[a-1]+(b-1),yref=a+"."+b+"."+c;
     var ynames=[T("Vairagya Prakarana","वैराग्य प्रकरण"),T("Mumukshu Vyavahara Prakarana","मुमुक्षु-व्यवहार प्रकरण"),T("Utpatti Prakarana","उत्पत्ति प्रकरण"),T("Sthiti Prakarana","स्थिति प्रकरण"),T("Upashama Prakarana","उपशम प्रकरण"),T("Nirvana Prakarana, Purvardha","निर्वाण प्रकरण, पूर्वार्ध"),T("Nirvana Prakarana, Uttarardha","निर्वाण प्रकरण, उत्तरार्ध")];
     return verseEntry("yoga-vasishtha",T("Yoga Vasishtha","योगवासिष्ठ"),a,b+"."+c,
      ynames[a-1]+" · "+T("Sarga ","सर्ग ")+b+" · "+T("Verse ","श्लोक ")+c,
      function(){openBook("yoga-vasishtha",ysec);
       var tries=0,waitY=setInterval(function(){tries++;
        if(typeof UP_DATA!=="undefined"&&UP_DATA["yoga-vasishtha"]){clearInterval(waitY);upGoRef(yref)}
        else if(tries>80)clearInterval(waitY)},150)});
    }
   }
  if(/narada|naradiya|नारद/.test(name3)&&(a===1||a===2)){
   var NP_PURVA=[79,57,83,99,83,70,76,138,149,52,197,97,153,94,169,116,113,32,47,86,28,28,101,35,65,46,106,90,63,114,71,51,162,77,73,62,69,59,72,59,123,113,127,107,87,103,82,95,94,239,158,96,88,187,366,758,21,72,55,94,78,80,124,70,97,151,140,94,141,217,228,54,177,202,106,116,137,52,358,297,152,215,168,110,144,115,169,258,178,238,235,48,40,24,20,24,21,19,25,19,24,21,17,213,22,24,31,34,42,48,34,63,91,61,54,72,99,33,66,92,117,85,79,96,50],NP_UTTARA=[26,46,67,28,16,17,73,24,49,68,47,33,25,74,47,89,57,55,36,31,38,86,90,52,82,17,154,89,72,87,59,68,69,26,87,60,46,63,48,54,72,44,129,91,104,57,94,88,74,69,48,97,68,125,133,68,58,66,48,76,102,55,172,32,135,56,82,25,27,94,50,35,152,41,79,19,35,47,56,115,51,62];
   var npc=(a===1)?NP_PURVA:NP_UTTARA;
   if(b>=1&&b<=npc.length&&c>=1&&c<=npc[b-1]){
    var npref=a+"."+b+"."+c,npsec=(a===1)?(b-1):(125+b-1);
    return verseEntry("narada-purana",T("Narada Purana","नारद पुराण"),a,b+"."+c,
     T(a===1?"Purva Bhaga":"Uttara Bhaga",a===1?"पूर्वभाग":"उत्तरभाग")+" \u00b7 "+T("Adhyaya ","अध्याय ")+b+" \u00b7 "+T("Verse ","श्लोक ")+c,
     function(){openBook("narada-purana",npsec);
      var tries=0,waitNp=setInterval(function(){tries++;
       if(typeof UP_DATA!=="undefined"&&UP_DATA["narada-purana"]){clearInterval(waitNp);upGoRef(npref)}
       else if(tries>80)clearInterval(waitNp)},150)});
   }
   return null;
  }
  return null;
 }
 var m=/^(?:(.+?)\s+)?(\d{1,3})[.:\s](\d{1,4})$/.exec(q);
 if(!m)return null;
 var name=fold((m[1]||"").trim()),ch=+m[2],v=+m[3];
 if(ch<1||v<1)return null;
 var isGita=!name||/^(gita|geeta|bhagavad gita|bhagavadgita|गीता|भगवद्गीता|श्रीमद्भगवद्गीता)$/.test(name);
 if(isGita){
  if(typeof GITA_COUNTS!=="undefined"&&ch<=18&&v<=GITA_COUNTS[ch-1])
   return verseEntry("gita",T("Bhagavad Gita","भगवद्गीता"),ch,v,
    (typeof gitaChapterName==="function"?gitaChapterName(ch-1):"")+" · "+T("Chapter ","अध्याय ")+ch,
    function(){openBook("gita",ch-1);setTimeout(function(){goGitaVerse(ch,v)},80)});
  return null;
 }
 if(/yoga|patanjali|योग|पतञ्जलि/.test(name)){
  if(typeof YOGA_COUNTS!=="undefined"&&ch<=4&&v<=YOGA_COUNTS[ch-1])
   return verseEntry("yoga-sutras",T("Yoga Sutras","योगसूत्र"),ch,v,
    T("Pada ","पाद ")+ch+" · "+T("Sutra ","सूत्र ")+v,
    function(){openBook("yoga-sutras",ch-1);setTimeout(function(){goYogaSutra(ch,v)},80)});
  return null;
 }
 if(/hatha|हठ/.test(name)){
  if(typeof HATHA_COUNTS!=="undefined"&&ch<=4&&v<=HATHA_COUNTS[ch-1])
   return verseEntry("hatha-pradipika",T("Hatha Yoga Pradipika","हठयोगप्रदीपिका"),ch,v,
    T("Upadesha ","उपदेश ")+ch+" · "+T("Verse ","श्लोक ")+v,
    function(){openBook("hatha-pradipika",ch-1);setTimeout(function(){goHathaVerse(ch,v)},80)});
  return null;
 }
 if(/narada|naradiya|नारद/.test(name)){
  var NP_PURVA=[79,57,83,99,83,70,76,138,149,52,197,97,153,94,169,116,113,32,47,86,28,28,101,35,65,46,106,90,63,114,71,51,162,77,73,62,69,59,72,59,123,113,127,107,87,103,82,95,94,239,158,96,88,187,366,758,21,72,55,94,78,80,124,70,97,151,140,94,141,217,228,54,177,202,106,116,137,52,358,297,152,215,168,110,144,115,169,258,178,238,235,48,40,24,20,24,21,19,25,19,24,21,17,213,22,24,31,34,42,48,34,63,91,61,54,72,99,33,66,92,117,85,79,96,50],NP_UTTARA=[26,46,67,28,16,17,73,24,49,68,47,33,25,74,47,89,57,55,36,31,38,86,90,52,82,17,154,89,72,87,59,68,69,26,87,60,46,63,48,54,72,44,129,91,104,57,94,88,74,69,48,97,68,125,133,68,58,66,48,76,102,55,172,32,135,56,82,25,27,94,50,35,152,41,79,19,35,47,56,115,51,62];
  var npbh=/uttara|उत्तर/.test(name)?2:1;
  var npc2=(npbh===1)?NP_PURVA:NP_UTTARA;
  if(ch<=npc2.length&&v<=npc2[ch-1]){
   var npref2=npbh+"."+ch+"."+v,npsec2=(npbh===1)?(ch-1):(125+ch-1);
   return verseEntry("narada-purana",T("Narada Purana","नारद पुराण"),npbh,ch+"."+v,
    T(npbh===1?"Purva Bhaga":"Uttara Bhaga",npbh===1?"पूर्वभाग":"उत्तरभाग")+" \u00b7 "+T("Adhyaya ","अध्याय ")+ch+" \u00b7 "+T("Verse ","श्लोक ")+v,
    function(){openBook("narada-purana",npsec2);
     var tries=0,waitNp2=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["narada-purana"]){clearInterval(waitNp2);upGoRef(npref2)}
      else if(tries>80)clearInterval(waitNp2)},150)});
  }
  return null;
 }
 if(/markandeya|मार्कण्डेय|मार्कंडेय/.test(name)){
  var MARKANDEYA_COUNTS=[57,65,85,59,26,37,69,269,33,95,32,39,17,94,81,90,25,58,37,57,104,50,115,43,18,40,31,36,46,25,65,39,16,118,57,10,42,20,65,41,26,17,83,40,73,44,36,45,80,97,121,32,44,32,23,25,64,81,29,15,78,31,65,19,26,42,7,46,70,39,29,42,16,61,77,58,42,35,13,11,78,70,44,38,79,20,26,61,39,27,51,38,17,31,26,48,38,10,69,44,27,22,14,38,27,65,11,29,77,43,18,25,37,36,23,76,51,21,19,39,23,30,27,64,32,46,39,36,39,25,51,34,63,37,15,38,41];
  if(ch<=137&&v<=MARKANDEYA_COUNTS[ch-1])
   return verseEntry("markandeya-purana",T("Markandeya Purana","मार्कण्डेय पुराण"),ch,v,
    T("Adhyaya ","अध्याय ")+ch+" \u00b7 "+T("Verse ","श्लोक ")+v,
    function(){openBook("markandeya-purana",ch-1);
     var tries=0,waitMp=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["markandeya-purana"]){clearInterval(waitMp);upGoRef(ch+"."+v)}
      else if(tries>80)clearInterval(waitMp)},150)});
  return null;
 }
 if(/kiratarjuniya|kirat|bharavi|किरातार्जुनीय|किरात|भारवि/.test(name)){
  var KIRAT_COUNTS=[46,59,60,38,52,47,40,57,78,63,81,54,71,65,53,64,64,48];
  if(ch<=18&&v<=KIRAT_COUNTS[ch-1])
   return verseEntry("kiratarjuniya",T("Kiratarjuniya","किरातार्जुनीय"),ch,v,
    T("Sarga ","सर्ग ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Bharavi","भारवि"),
    function(){openBook("kiratarjuniya",ch-1);
     var tries=0,waitK=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["kiratarjuniya"]){clearInterval(waitK);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitK)},150)});
  return null;
 }
 if(/shishupala|shishupal|magha|शिशुपाल|माघ/.test(name)){
  var SHISHU_COUNTS=[75,118,82,68,69,79,75,71,87,91,67,77,69,88,96,85,69,80,120,79];
  if(ch<=20&&v<=SHISHU_COUNTS[ch-1])
   return verseEntry("shishupala-vadha",T("Shishupala Vadha","शिशुपालवध"),ch,v,
    T("Sarga ","सर्ग ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Magha","माघ"),
    function(){openBook("shishupala-vadha",ch-1);
     var tries=0,waitS=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["shishupala-vadha"]){clearInterval(waitS);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitS)},150)});
  return null;
 }
 if(/naishadh|naishadha|sriharsha|नैषध|श्रीहर्ष/.test(name)){
  var NAISHADHA_COUNTS=[145,110,136,124,138,113,110,109,160,138,130,113,56,101,99,131,222,154,68,162,164,155];
  if(ch<=22&&v<=NAISHADHA_COUNTS[ch-1])
   return verseEntry("naishadhiyacharita",T("Naishadhiyacharita","नैषधीयचरित"),ch,v,
    T("Sarga ","सर्ग ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Sriharsha","श्रीहर्ष"),
    function(){openBook("naishadhiyacharita",ch-1);
     var tries=0,waitN=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["naishadhiyacharita"]){clearInterval(waitN);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitN)},150)});
  return null;
 }
 if(/bhattikavya|bhattikavyam|ravanavadha|ravanavadh|bhatti|भट्टिकाव्य|रावणवध|भट्टि/.test(name)){
  var BHATTI_COUNTS=[27,55,56,45,108,143,108,131,137,74,47,87,50,113,123,42,112,42,30,37,23,35];
  if(ch<=22&&v<=BHATTI_COUNTS[ch-1])
   return verseEntry("bhattikavya",T("Bhattikavya","भट्टिकाव्य"),ch,v,
    T("Sarga ","सर्ग ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Bhatti","भट्टि"),
    function(){openBook("bhattikavya",ch-1);
     var tries=0,waitB=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["bhattikavya"]){clearInterval(waitB);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitB)},150)});
  return null;
 }
 if(/vikramorvashi|vikramorvashiyam|urvashi|pururavas|विक्रमोर्वशीय|उर्वशी|पुरूरवा/.test(name)){
  var VIKRAM_COUNTS=[18,23,22,43,24];
  if(ch<=5&&v<=VIKRAM_COUNTS[ch-1])
   return verseEntry("vikramorvashiyam",T("Vikramorvashiyam","विक्रमोर्वशीयम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Kalidasa","कालिदास"),
    function(){openBook("vikramorvashiyam",ch-1);
     var ref=(ch===2&&(v===12||v===13))?"2.12-2.13":(ch+"."+v);
     var tries=0,waitV=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["vikramorvashiyam"]){clearInterval(waitV);upGoRef(ref)}
      else if(tries>60)clearInterval(waitV)},150)});
  return null;
 }
 if(/malavika|agnimitra|मालविका|अग्निमित्र/.test(name)){
  var MALAVIKA_COUNTS=[22,14,23,17,20];
  if(ch<=5&&v<=MALAVIKA_COUNTS[ch-1])
   return verseEntry("malavikagnimitram",T("Malavikagnimitram","मालविकाग्निमित्रम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Kalidasa","कालिदास"),
    function(){openBook("malavikagnimitram",ch-1);
     var tries=0,waitM=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["malavikagnimitram"]){clearInterval(waitM);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitM)},150)});
  return null;
 }
 if(/mudrarakshasa|mudrarakshasam|rakshasa|vishakhadatta|मुद्राराक्षस|विशाखदत्त/.test(name)){
  var MUDRA_COUNTS=[27,22,33,21,24,21,19];
  if(ch<=7&&v<=MUDRA_COUNTS[ch-1])
   return verseEntry("mudrarakshasa",T("Mudrarakshasa","मुद्राराक्षसम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Vishakhadatta","विशाखदत्त"),
    function(){openBook("mudrarakshasa",ch-1);
     var tries=0,waitMu=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["mudrarakshasa"]){clearInterval(waitMu);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitMu)},150)});
  return null;
 }
 if(/venisamhara|veṇīsaṃhāra|bhatta narayana|bhaṭṭanārāyaṇa|वेणीसंहार|भट्टनारायण/.test(name)){
  var VENI_COUNTS=[27,28,49,15,42,47];
  if(ch<=6&&v<=VENI_COUNTS[ch-1])
   return verseEntry("venisamhara",T("Venisamhara","वेणीसंहारम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Bhatta Narayana","भट्टनारायण"),
    function(){openBook("venisamhara",ch-1);
     var tries=0,waitVe=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["venisamhara"]){clearInterval(waitVe);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitVe)},150)});
  return null;
 }
 if(/nagananda|nāgānanda|jimutavahana|jīmūtavāhana|malayavati|shankhachuda|नागानन्द|जीमूतवाहन|मलयवती|शङ्खचूड/.test(name)){
  var NAGA_COUNTS=[21,14,18,29,41];
  if(ch<=5&&v<=NAGA_COUNTS[ch-1])
   return verseEntry("nagananda",T("Nagananda","नागानन्दम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Harshavardhana","हर्षवर्धन"),
    function(){openBook("nagananda",ch-1);
     var tries=0,waitNaga=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["nagananda"]){clearInterval(waitNaga);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitNaga)},150)});
  return null;
 }
 if(/priyadarshika|priyadarśikā|aranyaka|प्रियदर्शिका|आरण्यका/.test(name)){
  var PRIYA_COUNTS=[12,10,15,12];
  if(ch<=4&&v<=PRIYA_COUNTS[ch-1])
   return verseEntry("priyadarshika",T("Priyadarshika","प्रियदर्शिका"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Harshavardhana","हर्षवर्धन"),
    function(){openBook("priyadarshika",ch-1);
     var tries=0,waitPri=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["priyadarshika"]){clearInterval(waitPri);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitPri)},150)});
  return null;
 }
 if(/svapnavasavadatta|svapnavāsavadatta|swapnavasavadatta|yaugandharayana|yaugandharāyaṇa|स्वप्नवासवदत्त|यौगन्धरायण/.test(name)){
  var SVAPNA_COUNTS=[16,0,0,10,13,19];
  if(ch<=6&&v<=SVAPNA_COUNTS[ch-1])
   return verseEntry("svapnavasavadatta",T("Svapnavasavadatta","स्वप्नवासवदत्तम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Bhasa","भास"),
    function(){openBook("svapnavasavadatta",ch-1);
     var tries=0,waitSvapna=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["svapnavasavadatta"]){clearInterval(waitSvapna);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitSvapna)},150)});
  return null;
 }
if(/ratnavali|ratnāvalī|harshavardhana|harṣadeva|sagarika|रत्नावली|हर्षवर्धन|सागरिका/.test(name)){
  var RATNA_COUNTS=[25,21,19,22];
  if(ch<=4&&v<=RATNA_COUNTS[ch-1])
   return verseEntry("ratnavali",T("Ratnavali","रत्नावली"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Harshavardhana","हर्षवर्धन"),
    function(){openBook("ratnavali",ch-1);
     var tries=0,waitRa=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["ratnavali"]){clearInterval(waitRa);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitRa)},150)});
  return null;
 }
if(/gitagovinda|gītagovinda|jayadeva|गीतगोविन्द|जयदेव/.test(name)){
  var GITAGOVINDA_COUNTS=[49,21,16,23,23,12,42,11,11,16,36,32];
  if(ch<=12&&v<=GITAGOVINDA_COUNTS[ch-1])
   return verseEntry("gitagovinda",T("Gitagovinda","गीतगोविन्दम्"),ch,v,
    T("Sarga ","सर्ग ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Jayadeva","जयदेव"),
    function(){openBook("gitagovinda",ch-1);
     var tries=0,waitGit=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["gitagovinda"]){clearInterval(waitGit);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitGit)},150)});
  return null;
 }
 if(/mricchakatika|mrichchhakatika|shudraka|charudatta|vasantasena|मृच्छकटिक|शूद्रक|चारुदत्त|वसन्तसेना/.test(name)){
  var MRICCHA_COUNTS=[58,20,30,33,52,27,9,47,43,60];
  if(ch<=10&&v<=MRICCHA_COUNTS[ch-1])
   return verseEntry("mricchakatika",T("Mricchakatika","मृच्छकटिकम्"),ch,v,
    T("Anka ","अंक ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("Shudraka","शूद्रक"),
    function(){openBook("mricchakatika",ch-1);
     var tries=0,waitMr=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["mricchakatika"]){clearInterval(waitMr);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitMr)},150)});
  return null;
 }
 if(/manusmriti|manu smriti|manava dharmashastra|मनुस्मृति|मानवधर्मशास्त्र|मानव धर्मशास्त्र/.test(name)){
  var MANU_COUNTS=[119,249,286,260,169,97,226,420,336,131,265,126];
  if(ch<=12&&v<=MANU_COUNTS[ch-1])
   return verseEntry("manusmriti",T("Manusmriti","मनुस्मृति"),ch,v,
    T("Adhyaya ","अध्याय ")+ch+" · "+T("Verse ","श्लोक ")+v+" · "+T("historical study","ऐतिहासिक अध्ययन"),
    function(){openBook("manusmriti",ch-1);
     var tries=0,waitManu=setInterval(function(){tries++;
      if(typeof UP_DATA!=="undefined"&&UP_DATA["manusmriti"]){clearInterval(waitManu);upGoRef(ch+"."+v)}
      else if(tries>60)clearInterval(waitManu)},150)});
  return null;
 }
 return null;
}
var SEARCH_SECTIONS=[
 ["wisdom","Daily Wisdom","दैनिक ज्ञान","☀","daily wisdom aaj ka gyaan shloka today thought word roz archive flow"],
 ["lectures","Lecture Theatre","व्याख्यान रंगमंच","▶","lectures watch listen episodes pravachan vyakhyan series"],
 ["books","Books · Granthagara","पुस्तकें · ग्रन्थागार","📖","books granthagar shelf read kitab granth library"],
 ["scriptures","Ancient Scriptures","प्राचीन ग्रन्थ","ॐ","vedas gita upanishads puranas sanskrit darshana varnamala granth"],
 ["ayurveda","Ayurveda & Aushadhi","आयुर्वेद व औषधि","🌿","ayurveda herbs dosha vata pitta kapha plants aushadhi dawai dinacharya"],
 ["yoga","Yoga & Meditation","योग व ध्यान","🧘","yoga meditation pranayama breathing timer asana dhyana dhyan sadhana"],
 ["kalas","64 Kalas","64 कलाएँ","क","64 kalas arts music dance painting skills kala"],
 ["gurukul","Gurukul Life","गुरुकुल जीवन","गु","gurukul day life brahma muhurta timeline nalanda"],
 ["library","Knowledge Library","ज्ञान पुस्तकालय","📚","library granthagara search shelves books"],
 ["paths","Learning Paths & Quiz","अध्ययन मार्ग व प्रश्नोत्तरी","प","learning path quiz beginner advanced padhai"],
 ["adhyayan","Adhyayan — Study Summary","अध्ययन-सार","🏠","study summary progress pathshala अध्ययन सार प्रगति"],
 ["guru-gyaan","Guru Gyaan Batches","गुरु ज्ञान बैच","🎓","batches annual syllabus class guru gyaan pathshala"],
 ["courses","Courses","कोर्स","📚","courses pathshala learn class"],
 ["live","Live Classes","लाइव कक्षाएँ","▶","live classes timetable class"],
 ["material","Study Material & DPP","अध्ययन सामग्री व DPP","📝","study material notes dpp practice worksheet"],
 ["tests","Test Series","परीक्षा शृंखला","🧪","test series mock exam timer quiz"],
 ["store","Gurukul Store","गुरुकुल स्टोर","🛒","store shop cart wishlist dukaan kharid buy"],
 ["about","About the Gurukul","गुरुकुल के बारे में","॥","about vision mission philosophy"]
];
function buildSearchIndex(){
 var idx=[];
 function add(e){e.kw=fold(e.kw+" "+e.title+" "+(e.deva||""));idx.push(e)}
 if(typeof BOOKS!=="undefined")BOOKS.forEach(function(b){
  var complete=typeof bookIsCompleteShelf==="function"&&bookIsCompleteShelf(b);
   add({kind:"book",glyph:b.glyph,title:L(b.t),deva:b.dev,langs:["sa","hi","en"],
    level:complete?"advanced":"beginner",dur:null,
   sub:b.dev+" · "+b.cat+" · "+(complete?T("Complete text","संपूर्ण पाठ"):T("Guided selection","मार्गदर्शित चयन")),
   kw:b.t.en+" "+b.t.hi+" "+b.dev+" "+b.cat+" "+b.about.en+" "+b.about.hi+" "+
      (typeof BOOK_ALIASES!=="undefined"?(BOOK_ALIASES[b.id]||""):"")+" "+
      (typeof BOOK_AUTHORS!=="undefined"&&BOOK_AUTHORS[b.id]?BOOK_AUTHORS[b.id].en+" "+BOOK_AUTHORS[b.id].hi:"")+
      " book kitab granth",
   act:function(){openBook(b.id)}});
 });
 if(typeof LECTURES!=="undefined")LECTURES.forEach(function(l){
   add({kind:"lecture",glyph:l.glyph,title:L(l.title),deva:"",langs:["hi","en","multi"],
    level:"beginner",dur:l.mins,
   sub:l.cat+" · "+l.mins+" "+T("min","मिनट"),
   kw:l.title.en+" "+l.title.hi+" "+l.cat+" "+l.desc.en+" "+l.desc.hi+" lecture pravachan vyakhyan",
   act:function(){goHash("lectures",function(){openLecture(l.id)})}});
 });
 if(typeof COURSES!=="undefined")COURSES.forEach(function(c){
   var courseMins=0;(c.modules||[]).forEach(function(m){(m.lessons||[]).forEach(function(l){courseMins+=l.mins||0})});
   add({kind:"course",glyph:"📚",title:(hi()?c.hi:c.en),deva:hi()?c.en:c.hi,langs:["hi","en"],
    level:c.level,dur:courseMins||null,
   sub:(hi()?c.en:c.hi)+" · "+c.cat,
   kw:c.en+" "+c.hi+" "+c.cat+" course pathshala class padhai",
   act:function(){goHash("courses",function(){if(typeof openCourse==="function")openCourse(c.id)})}});
 });
 if(typeof HERBS!=="undefined")HERBS.forEach(function(h,i){
   add({kind:"herb",glyph:h.sa.charAt(0),title:h.n+" · "+h.sa,deva:h.hi,langs:["sa","hi","en"],level:null,dur:null,
   sub:h.hi+" · "+h.en+" · "+h.s,
   kw:(typeof herbHay==="function"?herbHay(h):h.n+" "+h.sa+" "+h.hi+" "+h.en+" "+h.s)+
      " herb aushadhi dawai "+(HERB_ALIAS_EXTRA[h.n]||""),
   act:function(){goHash("ayurveda",function(){openHerb(i)})}});
 });
 var yoga=(window.__dgYoga&&window.__dgYoga.practices)||[];
 yoga.forEach(function(p){
   add({kind:"practice",glyph:p.deva.charAt(0),title:p.name+" · "+p.deva,deva:p.hindi,langs:["hi","en"],
    level:String(p.level||"").toLowerCase()||null,dur:gParseMins(p.minutes),
   sub:p.type+" · "+p.level+" · "+p.minutes,
   kw:p.name+" "+p.deva+" "+p.hindi+" "+p.meaning+" "+p.type+" "+p.level+" "+(p.keywords||"")+" yoga practice dhyan",
   act:function(){goHash("yoga",function(){if(window.dg68YogaJump)window.dg68YogaJump(p.id)})}});
 });
 if(typeof PRODUCTS!=="undefined")PRODUCTS.filter(function(p){return typeof dgSellable==="function"&&dgSellable(p)}).forEach(function(p){
   add({kind:"store",glyph:p.glyph,title:(hi()?p.hi:p.en),deva:hi()?p.en:p.hi,langs:["hi","en"],level:null,dur:null,
   sub:(typeof dgPartnerName==="function"?dgPartnerName(p.partner):"")+" · "+T("Gurukul Store","गुरुकुल स्टोर"),
   kw:p.en+" "+p.hi+" "+(p.desc?p.desc.en+" "+p.desc.hi:"")+" store shop dukaan buy kharid",
   act:function(){goHash("store",function(){if(typeof openProduct==="function")openProduct(p.id)})}});
 });
 KALA_DATA.forEach(function(k,i){
   add({kind:"kala",glyph:k[1].charAt(0),title:k[0]+" · "+k[1],deva:k[1],langs:["hi","en"],level:null,dur:null,
   sub:k[2]+" · "+T("one of the 64 Kalas","64 कलाओं में से एक"),
   kw:k[0]+" "+k[1]+" "+k[2]+" "+k[3]+" "+(KALA_HINDI[k[0]]||"")+" kala kalas",
   act:function(){goHash("kalas",function(){window.dg911OpenKala(i,true)})}});
 });
 SANSKRIT_STEPS.forEach(function(s,i){
   add({kind:"course",glyph:s.deva.charAt(0),title:T("Sanskrit: ","संस्कृत: ")+s.title.replace(/^Step \d+ — /,""),deva:s.deva,langs:["sa","hi","en"],
    level:i<2?"beginner":i<4?"intermediate":"advanced",dur:null,
   sub:s.goal,
   kw:s.title+" "+s.deva+" "+s.goal+" "+s.keywords+" sanskrit vyakarana",
   act:function(){goHash("scriptures",function(){setTab("sanskrit");window.dg911OpenStep(i,true)})}});
 });
 DARSHANA_DATA.forEach(function(d,i){
   add({kind:"section",glyph:d.deva.charAt(0),title:d.name+" "+T("Darshana","दर्शन"),deva:d.deva,langs:["sa","hi","en"],level:"advanced",dur:null,
   sub:d.founder+" · "+d.sutra,
   kw:d.name+" "+d.deva+" "+d.founder+" "+d.sutra+" "+d.keywords+" darshana philosophy darshan",
   act:function(){goHash("scriptures",function(){setTab("darshana");window.dg911SelectDarshana(i,true)})}});
 });
 if(typeof WISDOM!=="undefined"&&WISDOM.length){
   add({kind:"section",glyph:"☀",title:T("Daily Wisdom","दैनिक ज्ञान"),deva:"दैनिक ज्ञानम्",langs:["sa","hi","en","multi"],level:"beginner",dur:null,
   sub:T("Shloka of the day, Gita verse and Sanskrit word","आज का श्लोक, गीता श्लोक व संस्कृत शब्द"),
   kw:"daily wisdom aaj ka gyaan today shloka "+WISDOM.map(function(w){
     return w.shloka+" "+w.en+" "+w.hi+" "+w.word+" "+w.wen+" "+w.whi+" "+w.gita;
   }).join(" "),
   act:function(){goHash("wisdom")}});
 }
 SEARCH_SECTIONS.forEach(function(x){
   add({kind:"section",glyph:x[3],title:hi()?x[2]:x[1],deva:x[2],sub:"Divine Gurukul",langs:["hi","en","multi"],level:null,dur:null,
   kw:x[1]+" "+x[2]+" "+x[4],
   act:function(){goHash(x[0])}});
 });
 return idx;
}
var HERB_ALIAS_EXTRA={
 "Guduchi":"giloy गिलोय","Amalaki":"amla awla आँवला","Haridra":"haldi हल्दी",
 "Ashwagandha":"asgandh अश्वगन्धा","Tulsi":"tulasi तुलसी","Neem":"nim नीम",
 "Shunthi / Ardraka":"adrak sonth अदरक सोंठ","Haritaki":"harad हरड़",
 "Yashtimadhu":"mulethi मुलेठी","Kumari":"aloe vera ghritkumari घृतकुमारी"
};
var POPULAR=["Bhagavad Gita","Gita 2.47","Vamana Purana 92.1","Varaha Purana 114.1","Sushruta Samhita","गिलोय","Hanuman Chalisa","Karma Yoga","Meditation","Ramayana","Ashwagandha"];
var recentSearches=[]; 
var gBox=$("#gSearch"),gResults=$("#gResults"),gItems=[],gActive=0,gLastFocus=null,gInput=null;
var gKindFilter="all",gLangFilter="all",gLevelFilter="all",gDurFilter="all";
window.dgSetKindFilter=function(k){gKindFilter=k;renderSearch(gInput?gInput.value:"")};
window.dgSetLangFilter=function(k){gLangFilter=k;renderSearch(gInput?gInput.value:"")};
window.dgSetLevelFilter=function(k){gLevelFilter=k;renderSearch(gInput?gInput.value:"")};
window.dgSetDurFilter=function(k){gDurFilter=k;renderSearch(gInput?gInput.value:"")};
window.dgClearSearchFilters=function(){gKindFilter="all";gLangFilter="all";gLevelFilter="all";gDurFilter="all";renderSearch(gInput?gInput.value:"")};
function gDurBucket(mins){
 if(mins===null||mins===undefined||isNaN(mins))return null;
 return mins<10?"lt10":mins<=30?"10-30":"gt30";
}
function gParseMins(s){
 var str=String(s||"");
 if(/teacher|rounds/i.test(str))return null;
 var nums=str.match(/\d+(\.\d+)?/g);
 if(!nums)return null;
 var v=Math.max.apply(null,nums.map(Number));
 if(/sec/i.test(str))v=v/60;
 return v;
}
function gFilterChips(){
 var kinds=[["all",T("All sections","सभी खण्ड")],["book",T("Books","पुस्तकें")],["lecture",T("Lectures","व्याख्यान")],
  ["course",T("Courses","कोर्स")],["herb",T("Aushadhi","औषधि")],["practice",T("Yoga","योग")],["kala",T("Kalas","कलाएँ")]];
 var langs=[["all",T("All languages","सभी भाषाएँ")],["sa",T("Sanskrit text","संस्कृत पाठ")],
  ["hi",T("Hindi","हिन्दी")],["en",T("English","English")],
  ["multi",T("11-language narration and interface","11 भाषाओं में वाचन व इंटरफ़ेस")]];
 var levels=[["all",T("All levels","सभी स्तर")],["beginner",T("Beginner","प्रारंभिक")],
  ["intermediate",T("Intermediate","मध्यम")],["advanced",T("Advanced","उन्नत")]];
 var durs=[["all",T("Any duration","कोई भी अवधि")],["lt10",T("Under 10 minutes","10 मिनट से कम")],
  ["10-30",T("10 to 30 minutes","10 से 30 मिनट")],["gt30",T("Over 30 minutes","30 मिनट से अधिक")]];
 function row(label,items,cur,fn){
  return '<div class="gFilterRow" role="group" aria-label="'+esc(label)+'"><span class="gFilterLbl">'+esc(label)+'</span>'
   +items.map(function(x){
     return '<button type="button" class="gChip'+(cur===x[0]?" on":"")+'" aria-pressed="'+(cur===x[0])
      +'" onclick="'+fn+'(\''+x[0]+'\')">'+esc(x[1])+"</button>";
    }).join("")+"</div>";
 }
 var active=gKindFilter!=="all"||gLangFilter!=="all"||gLevelFilter!=="all"||gDurFilter!=="all";
 return row(T("Filter by section","खण्ड के अनुसार छाँटें"),kinds,gKindFilter,"dgSetKindFilter")
  +row(T("Filter by language","भाषा के अनुसार छाँटें"),langs,gLangFilter,"dgSetLangFilter")
  +row(T("Filter by level","स्तर के अनुसार छाँटें"),levels,gLevelFilter,"dgSetLevelFilter")
  +row(T("Filter by duration","अवधि के अनुसार छाँटें"),durs,gDurFilter,"dgSetDurFilter")
  +(gDurFilter!=="all"?'<p class="gFilterNote">'+esc(T("Duration applies to lectures, courses and yoga practices; other results hide while a duration filter is on.","अवधि व्याख्यान, कोर्स व योग अभ्यास पर लागू है; अवधि फ़िल्टर चालू रहने पर अन्य परिणाम छिप जाते हैं।"))+"</p>":"")
  +(active?'<div class="gFilterRow"><button type="button" class="gChip" onclick="dgClearSearchFilters()">'+esc(T("Clear all filters","सभी फ़िल्टर साफ़ करें"))+"</button></div>":"");
}
function renderSearch(qRaw){
 if(!gResults)return;
 var q=fold(String(qRaw||"").trim());
 var clearBtn=$("#gClearBtn");if(clearBtn)clearBtn.style.visibility=q?"visible":"hidden";
 if(q.length<2){
  gItems=[];gActive=0;
  var html="";
  if(recentSearches.length){
   html+='<div class="gMetaRow"><p class="gHint">'+esc(T("Searches in this visit only","इस यात्रा की खोजें ही"))+'</p>'
    +'<button type="button" class="gClearRecent" id="gClearRecent">'+esc(T("Clear","साफ़ करें"))+"</button></div>"
    +'<div class="gChips">'+recentSearches.map(function(r){
       return '<button type="button" class="gChip" data-gq="'+esc(r)+'">↺ '+esc(r)+"</button>";
     }).join("")+"</div>";
  }
  html+=gFilterChips();
  html+='<p class="gHint" style="padding:4px 8px">'+esc(T("Seekers often look for","खोजकर्ता अक्सर खोजते हैं"))+"</p>"
   +'<div class="gChips">'+POPULAR.map(function(p){
      return '<button type="button" class="gChip" data-gq="'+esc(p)+'">'+esc(p)+"</button>";
    }).join("")+"</div>"
   +'<p class="gHint" style="padding:6px 8px 10px;line-height:1.65">'+esc(T(
      "Books, verses, lectures, aushadhis and sections — try \u201cGita 2.47\u201d.",
      "पुस्तकें, श्लोक, व्याख्यान, औषधि व खण्ड — \u201cGita 2.47\u201d आज़माएँ।"))+"</p>";
  gResults.innerHTML=html;
  gResults.querySelectorAll("[data-gq]").forEach(function(b){
   b.addEventListener("click",function(){if(gInput){gInput.value=b.getAttribute("data-gq");renderSearch(gInput.value);gInput.focus()}});
  });
  var cr=$("#gClearRecent");
  if(cr)cr.addEventListener("click",function(){recentSearches=[];renderSearch("")});
  return;
 }
 var verse=(window.parseVerseRef||parseVerseRef)(qRaw);
 var terms=q.split(/\s+/).filter(Boolean).filter(function(t){return !/^\d+([.:]\d+)*$/.test(t)});
 var idx=buildSearchIndex(),scored=[];
 idx.forEach(function(e){
  if(terms.length&&!terms.every(function(t){
   return termAlts(t).some(function(alt){return hayIncludes(e.kw,alt)});
  }))return;
  if(!terms.length&&!verse)return;
  var title=fold(e.title),score=0;
  if(title===q)score+=100;
  if(title.indexOf(q)===0)score+=60;
  if(title.indexOf(q)>-1)score+=40;
  if(e.deva&&String(qRaw).trim()===e.deva)score+=80;
  score+=(KIND_ORDER.length-KIND_ORDER.indexOf(e.kind))*2;
  scored.push({e:e,score:score});
 });
  if(gKindFilter!=="all")scored=scored.filter(function(s){return s.e.kind===gKindFilter});
  if(gLangFilter!=="all")scored=scored.filter(function(s){return (s.e.langs||[]).indexOf(gLangFilter)>-1});
  if(gLevelFilter!=="all")scored=scored.filter(function(s){return s.e.level===gLevelFilter});
  if(gDurFilter!=="all")scored=scored.filter(function(s){return gDurBucket(s.e.dur)===gDurFilter});
 scored.sort(function(a,b){return b.score-a.score});
 var perKind={},out=[];
 scored.forEach(function(s){
  var n=perKind[s.e.kind]||0;
  if(n>=6||out.length>=24)return;
  perKind[s.e.kind]=n+1;out.push(s.e);
 });
  if(verse){
   verse.langs=["sa","hi","en"];verse.level=null;verse.dur=null;
   var verseOk=(gKindFilter==="all"||gKindFilter==="book")
    &&(gLangFilter==="all"||verse.langs.indexOf(gLangFilter)>-1)
    &&gLevelFilter==="all"&&gDurFilter==="all";
   if(verseOk)out.unshift(verse);
  }
 out.sort(function(a,b){return KIND_ORDER.indexOf(a.kind)-KIND_ORDER.indexOf(b.kind)});
 gItems=out;gActive=0;
 if(!out.length){
   gResults.innerHTML='<div class="gEmpty"><p class="dev" style="font-size:1.8rem;color:#f3d58b;margin:0">अन्वेषणम्</p>'
   +"<p><b>"+esc(T("Nothing found for ","कुछ नहीं मिला: "))+"“"+esc(String(qRaw).trim())+"”</b></p>"
   +"<p>"+esc(T("Try a shorter word — “gita”, “veda”, “tulsi”, “yoga” — a verse reference like “2.47”, or browse the Granthagar shelf.",
               "छोटा शब्द आज़माएँ — “गीता”, “वेद”, “तुलसी”, “योग” — “2.47” जैसा श्लोक-सन्दर्भ, या ग्रन्थागार देखें।"))+"</p>"
   +'<button type="button" class="gChip" id="gOpenShelf">'+esc(T("Open the Granthagar","ग्रन्थागार खोलें"))+'</button></div><details class="gFiltersBox"><summary>'+esc(T("Filters","फ़िल्टर"))+'</summary>'+gFilterChips()+'</details>';
  var os=$("#gOpenShelf");
  if(os)os.addEventListener("click",function(){closeSearch();goHash("books")});
  return;
 }
 var html2='<p class="gHint" role="status" style="padding:4px 8px">'+out.length+" "+
  esc(out.length===1?T("result for","परिणाम"):T("results for","परिणाम"))+" “"+esc(String(qRaw).trim())+"”"
  +(verse?" · "+esc(T("verse reference","श्लोक-सन्दर्भ")):"")+"</p>";
 var flat=0;
 KIND_ORDER.forEach(function(kind){
  var group=out.filter(function(x){return x.kind===kind});
  if(!group.length)return;
  html2+='<h3 class="gGroupHead">'+esc(kindLabel(kind))+"</h3>";
  group.forEach(function(x){
   var i=flat++;
   html2+='<button type="button" class="gItem'+(i===0?" on":"")+'" role="option" data-gi="'+i+'" aria-selected="'+(i===0)+'">'
    +'<span class="gGlyph" aria-hidden="true">'+esc(x.glyph||"ॐ")+"</span><span><b>"+esc(x.title)+"</b><small>"+esc(x.sub||"")+"</small></span>"
    +'<span class="gType">'+esc(kindLabel(kind).split(" —")[0])+"</span></button>";
  });
 });
 gResults.innerHTML=html2+'<details class="gFiltersBox"><summary>'+esc(T("Filters","फ़िल्टर"))+'</summary>'+gFilterChips()+'</details>';
 gResults.querySelectorAll(".gItem").forEach(function(b){
  var i=+b.getAttribute("data-gi");
  b.addEventListener("mouseenter",function(){setGActive(i)});
  b.addEventListener("click",function(){chooseG(i)});
 });
}
function setGActive(i){
 if(!gItems.length)return;
 gActive=Math.max(0,Math.min(gItems.length-1,i));
 gResults.querySelectorAll(".gItem").forEach(function(el){
  var on=+el.getAttribute("data-gi")===gActive;
  el.classList.toggle("on",on);el.setAttribute("aria-selected",on?"true":"false");
  if(on)el.scrollIntoView({block:"nearest"});
 });
}
function chooseG(i){
 var x=gItems[i];if(!x)return;
 var q=gInput?gInput.value.trim():"";
 if(q.length>=2){
  recentSearches=[q].concat(recentSearches.filter(function(r){return fold(r)!==fold(q)})).slice(0,8);
 }
 closeSearch();x.act();
}
function openSearch(){
 if(!gBox||!gBox.hidden)return;
 gLastFocus=document.activeElement;
 gBox.hidden=false;gBox.classList.add("open");document.body.style.overflow="hidden";
 if(gInput){gInput.value="";gInput.placeholder=T("Search — Gita 2.47, गिलोय, kitab, dhyan…","खोजें — Gita 2.47, गिलोय, kitab, dhyan…")}
 renderSearch("");
 setTimeout(function(){if(gInput)gInput.focus()},30);
}
function closeSearch(){
 if(!gBox||gBox.hidden)return;
 gBox.hidden=true;gBox.classList.remove("open");document.body.style.overflow="";
 if(gLastFocus&&gLastFocus.focus)gLastFocus.focus();
}
window.dg911OpenSearch=openSearch;
function mountSearch(){
 if(!gBox||gBox.getAttribute("data-dg911"))return;
 gBox.setAttribute("data-dg911","1");
 var oldInput=$("#gInput"),oldClose=$("#gClose");
 if(oldInput){
  gInput=oldInput.cloneNode(true);gInput.id="gInput";
  oldInput.parentNode.replaceChild(gInput,oldInput);
  var clear=document.createElement("button");
  clear.type="button";clear.id="gClearBtn";clear.className="gClear";clear.textContent="⌫";
  clear.setAttribute("aria-label",T("Clear the search","खोज साफ़ करें"));
  clear.style.visibility="hidden";
  gInput.parentNode.insertBefore(clear,oldClose||null);
  clear.addEventListener("click",function(){gInput.value="";renderSearch("");gInput.focus()});
  gInput.addEventListener("input",function(){renderSearch(gInput.value)});
  gInput.addEventListener("keydown",function(ev){
   if(ev.key==="ArrowDown"){ev.preventDefault();setGActive(gActive+1)}
   else if(ev.key==="ArrowUp"){ev.preventDefault();setGActive(gActive-1)}
   else if(ev.key==="Enter"){ev.preventDefault();chooseG(gActive)}
   else if(ev.key==="Escape"){ev.preventDefault();closeSearch()}
  });
 }
 if(oldClose){
  var nc=oldClose.cloneNode(true);nc.id="gClose";
  oldClose.parentNode.replaceChild(nc,oldClose);
  nc.addEventListener("click",closeSearch);
 }
 var btn=$("#globalSearchBtn");
 if(btn){
  var nb=btn.cloneNode(true);nb.id="globalSearchBtn";
  btn.parentNode.replaceChild(nb,btn);
  nb.addEventListener("click",openSearch);
 }
 gBox.addEventListener("click",function(ev){if(ev.target===gBox)closeSearch()});
 document.addEventListener("keydown",function(ev){
  var tag=(ev.target&&ev.target.tagName)||"";
  var typing=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||ev.target.isContentEditable;
  if(ev.key==="Escape"&&gBox&&!gBox.hidden){ev.preventDefault();ev.stopPropagation();closeSearch();return}
  if(typing)return;
  if(typeof curBook!=="undefined"&&curBook)return;
  if((ev.key==="/"&&!ev.metaKey&&!ev.ctrlKey)||((ev.metaKey||ev.ctrlKey)&&String(ev.key).toLowerCase()==="k")){
   ev.preventDefault();ev.stopPropagation();openSearch();
  }
 },true);
 var hint=gBox.querySelector(".gHint");
 if(hint)hint.textContent=T("Books, verses, lectures, courses, aushadhis, yoga, Store, Kalas and sections — try “Gita 2.47”. Ctrl/⌘ K anywhere.",
                            "पुस्तकें, श्लोक, व्याख्यान, कोर्स, औषधि, योग, स्टोर, कलाएँ व खण्ड — “Gita 2.47” आज़माएँ। कहीं भी Ctrl/⌘ K।");
}


function renderSabMenu(){
 var menu=$("#mobileMenu");if(!menu)return;
 var langGrid=$("#langGrid");
 function link(href,en,hiText,tab){
  return '<a href="'+href+'"'+(tab?' data-dg911-tab="'+tab+'"':"")+">"+esc(T(en,hiText))+"</a>";
 }
 var groups=[
  [T("Study","अध्ययन")+" · अध्ययन",
   link("#wisdom","Daily Wisdom","दैनिक ज्ञान")+link("#lectures","Lectures","व्याख्यान")
   +link("#paths","Learning Paths & Quiz","अध्ययन मार्ग व प्रश्नोत्तरी")
   +link("#adhyayan","Pathshala — Adhyayan","पाठशाला — अध्ययन")
   +link("#guru-gyaan","Guru Gyaan Batches","गुरु ज्ञान बैच")
   +link("#courses","Courses","कोर्स")+link("#live","Live Classes","लाइव कक्षाएँ")
   +link("#material","Study Material + DPP","अध्ययन सामग्री + DPP")
   +link("#tests","Test Series","परीक्षा शृंखला")],
  [T("Scriptures","ग्रन्थ")+" · ग्रन्थ",
   link("#books","Books — Granthagar","पुस्तकें — ग्रन्थागार")
   +link("#scriptures","Granth — Veda, Gita, Purana","ग्रन्थ — वेद, गीता, पुराण")
   +link("#scriptures","Sanskrit & Vyakarana","संस्कृत व व्याकरण","sanskrit")
   +link("#scriptures","Darshana — Six Schools","दर्शन — छह विद्यालय","darshana")
   +link("#library","Knowledge Library","ज्ञान पुस्तकालय")
   +link("#autobiographies","Autobiographies","आत्मकथाएँ")
   +link("#kalas","64 Kalas","64 कलाएँ")],
  [T("Living","जीवन")+" · जीवन",
   link("#ayurveda","Ayurveda & Aushadhi","आयुर्वेद व औषधि")
   +link("#yoga","Yoga & Dhyan","योग व ध्यान")
   +link("#gurukul","Gurukul Life","गुरुकुल जीवन")
   +link("#store","Gurukul Store","गुरुकुल स्टोर")
   +'<a href="#store" data-dg911-cart="1">🧺 '+esc(T("Cart","कार्ट"))+"</a>"],
  [T("The Gurukul","गुरुकुल")+" · गुरुकुल",
   link("#top","Home","मुख्य पृष्ठ")+link("#about","About","परिचय")
   +'<button type="button" class="st-linkBtn" style="color:#e9dec4;text-align:left;padding:11px 6px" onclick="toggleCredits()">'
   +esc(T("Photo Credits","तस्वीर श्रेय"))+"</button>"]
 ];
 menu.innerHTML=groups.map(function(g){
  return "<h4>"+esc(g[0])+'</h4><div class="mmGrid">'+g[1]+"</div>";
 }).join("");
 if(langGrid)menu.appendChild(langGrid);
 menu.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click",function(){
   menu.classList.remove("open");
   var burger=$("#burger");if(burger)burger.setAttribute("aria-expanded","false");
   var sb=$("#sabBtn");if(sb)sb.setAttribute("aria-expanded","false");
   var tab=a.getAttribute("data-dg911-tab");
   if(tab)setTimeout(function(){if(typeof setTab==="function")setTab(tab)},60);
   if(a.getAttribute("data-dg911-cart")&&typeof openCart==="function")setTimeout(openCart,80);
  });
 });
}

function verseCrumbText(){
 if(typeof curBook==="undefined"||!curBook||typeof curPage==="undefined"||curPage<0)return "";
 try{
  if(curBook.id==="gita"&&typeof gitaCh!=="undefined")
   return T("Chapter ","अध्याय ")+(gitaCh+1)+" · "+gitaChapterName(gitaCh)+" · "+T("Verse ","श्लोक ")+(typeof gitaVerse!=="undefined"?gitaVerse:1)+" ("+(gitaCh+1)+"."+(typeof gitaVerse!=="undefined"?gitaVerse:1)+")";
  if(curBook.id==="yoga-sutras"&&typeof yogaPada!=="undefined")
   return T("Pada ","पाद ")+(yogaPada+1)+" · "+T("Sutra ","सूत्र ")+(typeof yogaSutra!=="undefined"?yogaSutra:1);
  if(curBook.id==="hatha-pradipika"&&typeof hathaUp!=="undefined")
   return T("Upadesha ","उपदेश ")+(hathaUp+1)+" · "+T("Verse ","श्लोक ")+(typeof hathaVerse!=="undefined"?hathaVerse:1);
  if(curBook.id==="brahma-sutras"&&typeof brahmaPada!=="undefined")
   return T("Adhyaya ","अध्याय ")+(Math.floor(brahmaPada/4)+1)+" · "+T("Pada ","पाद ")+((brahmaPada%4)+1)+" · "+T("Sutra ","सूत्र ")+(typeof brahmaSutra!=="undefined"?brahmaSutra:1);
  if(curBook.id==="ashtadhyayi"&&typeof ashtaPada!=="undefined")
   return T("Adhyaya ","अध्याय ")+(Math.floor(ashtaPada/4)+1)+" · "+T("Pada ","पाद ")+((ashtaPada%4)+1)+" · "+T("Sutra ","सूत्र ")+(typeof ashtaSutra!=="undefined"?ashtaSutra:1);
  if(typeof UP_DATA!=="undefined"&&UP_DATA[curBook.id]&&typeof upSec!=="undefined"){
   var sec=UP_DATA[curBook.id].sections[upSec];
   return (sec?(hi()?sec.hi:sec.en):"")+" · "+T("Mantra ","मन्त्र ")+(typeof upCurRef==="function"?upCurRef(curBook):"");
  }
 }catch(e){}
 return "";
}
function enhanceBookCrumb(){
 var shell=$("#bookShell");if(!shell)return;
 var crumb=shell.querySelector(".crumb");if(!crumb)return;
 var txt=verseCrumbText();if(!txt)return;
 var last=crumb.querySelector("b");
 if(last&&last.textContent!==txt)last.textContent=txt;
}


var SANSKRIT_STEPS=[
 {id:"varnamala",deva:"वर्णमाला",title:"Step 1 — Varnamala & Uchcharana",
  goal:"Know every sound of Sanskrit and where in the mouth it is born.",
  goalHi:"संस्कृत की हर ध्वनि और मुख में उसका स्थान जानें।",
  practice:"Tap each letter below, repeat it aloud three times, and recite one varga a day until the whole varnamala flows without looking.",
  practiceHi:"नीचे हर वर्ण छूकर तीन बार बोलें; रोज़ एक वर्ग बोलें, जब तक पूरी वर्णमाला बिना देखे बहने लगे।",
  points:[
   ["13 svaras (vowels) carry sound by themselves; 33 vyanjanas (consonants) need a vowel — क is really क् + अ.","13 स्वर स्वयं ध्वनि धारण करते हैं; 33 व्यञ्जनों को स्वर चाहिए — क वास्तव में क् + अ है।"],
   ["The order is a map of the mouth: throat (ka-varga), palate (ca-varga), roof of the mouth (ṭa-varga), teeth (ta-varga), lips (pa-varga).","क्रम मुख का मानचित्र है: कण्ठ (कवर्ग), तालु (चवर्ग), मूर्धा (टवर्ग), दन्त (तवर्ग), ओष्ठ (पवर्ग)।"],
   ["Aspirated and unaspirated, voiced and unvoiced sounds stay distinct — क, ख, ग, घ, ङ are five different letters.","महाप्राण-अल्पप्राण व घोष-अघोष अलग रहते हैं — क, ख, ग, घ, ङ पाँच भिन्न वर्ण हैं।"],
   ["Anusvara (अं) and visarga (अः) complete the list; they are ayogavaha, sounds riding on a preceding vowel.","अनुस्वार (अं) व विसर्ग (अः) सूची पूर्ण करते हैं; ये अयोगवाह हैं — पूर्व स्वर पर आश्रित ध्वनियाँ।"]],
  keywords:"varnamala alphabet letters uchcharana pronunciation svara vyanjana sounds devanagari वर्णमाला उच्चारण"},
 {id:"matra",deva:"मात्रा",title:"Step 2 — Matras & Samyukta Akshara",
  goal:"Read any Devanagari word by joining consonants with vowel signs.",
  goalHi:"व्यञ्जनों में मात्रा जोड़कर कोई भी देवनागरी शब्द पढ़ें।",
  practice:"Read the क-row below aloud, then find the same matras in one shloka of the Gita and read it slowly, syllable by syllable.",
  practiceHi:"नीचे क-पंक्ति बोलकर पढ़ें, फिर गीता के एक श्लोक में वही मात्राएँ खोजकर धीरे-धीरे पढ़ें।",
  points:[
   ["A matra is the written sign of a vowel after a consonant: क + ि = कि, क + ू = कू. The vowel अ needs no sign — it is already inside every consonant.","मात्रा व्यञ्जन के बाद स्वर का चिह्न है: क + ि = कि, क + ू = कू। अ को चिह्न नहीं चाहिए — वह हर व्यञ्जन में है।"],
   ["Two consonants without a vowel between them join into a conjunct: क् + ष = क्ष, त् + र = त्र, ज् + ञ = ज्ञ, श् + र = श्र.","बीच में स्वर न हो तो दो व्यञ्जन संयुक्ताक्षर बनते हैं: क् + ष = क्ष, त् + र = त्र, ज् + ञ = ज्ञ, श् + र = श्र।"],
   ["क्ष, त्र and ज्ञ are conjuncts, not extra letters of the varnamala.","क्ष, त्र व ज्ञ संयुक्ताक्षर हैं, वर्णमाला के अतिरिक्त वर्ण नहीं।"],
   ["The halant (्) silences the inherent अ: राम् is the bare stem, रामः the finished word.","हलन्त (्) अन्तर्निहित अ को शान्त करता है: राम् मूल रूप है, रामः पूर्ण शब्द।"]],
  keywords:"matra vowel signs samyukta akshara conjunct ksha tra gya halant reading मात्रा संयुक्ताक्षर"},
 {id:"shabdaroopa",deva:"शब्दरूप",title:"Step 3 — Shabda-roopa: the Seven Vibhaktis",
  goal:"See how a noun changes its ending to show its work in the sentence.",
  goalHi:"देखें कि संज्ञा वाक्य में अपना कार्य दिखाने के लिए अन्त कैसे बदलती है।",
  practice:"Recite the Rama table row by row — first down the vibhaktis, then across ekavachana, dvivachana, bahuvachana — until the endings are memorised. Tap any form to hear it.",
  practiceHi:"राम-तालिका पंक्ति-दर-पंक्ति बोलें — पहले विभक्तियाँ, फिर एकवचन-द्विवचन-बहुवचन — जब तक अन्त याद न हों। कोई रूप छूकर सुनें।",
  points:[
   ["Sanskrit has three numbers: ekavachana (one), dvivachana (two), bahuvachana (many) — रामः, रामौ, रामाः.","संस्कृत में तीन वचन हैं: एकवचन, द्विवचन, बहुवचन — रामः, रामौ, रामाः।"],
   ["Seven vibhaktis mark a word's role: karta (doer), karma (object), karana (instrument), sampradana (recipient), apadana (source), sambandha (relation), adhikarana (location); sambodhana is address.","सात विभक्तियाँ शब्द की भूमिका बताती हैं: कर्ता, कर्म, करण, सम्प्रदान, अपादान, सम्बन्ध, अधिकरण; सम्बोधन सम्बोधन है।"],
   ["Because endings carry meaning, word order is free: रामः वनं गच्छति and वनं रामः गच्छति say the same.","अन्त अर्थ वहन करते हैं, इसलिए शब्द-क्रम स्वतन्त्र है: रामः वनं गच्छति और वनं रामः गच्छति एक ही बात है।"],
   ["Learn one model per ending — Rama, Phala, Nadi — and hundreds of nouns follow.","हर अन्त का एक आदर्श सीखें — राम, फल, नदी — सैकड़ों संज्ञाएँ उसी से चलेंगी।"]],
  keywords:"shabdaroopa shabda roopa vibhakti declension rama table karaka grammar noun cases शब्दरूप विभक्ति"},
 {id:"dhatu",deva:"धातु",title:"Step 4 — Dhatu & Lakara: Roots and Tenses",
  goal:"Build verbs from roots the way Panini's grammar does.",
  goalHi:"पाणिनि के व्याकरण की तरह धातुओं से क्रियाएँ बनाएँ।",
  practice:"Recite the भू table below, then make the same nine forms with पठ् (pathati — reads) and लिख् (likhati — writes).",
  practiceHi:"नीचे भू-तालिका बोलें, फिर पठ् (पठति) व लिख् (लिखति) से वही नौ रूप बनाएँ।",
  points:[
   ["Every verb grows from a dhatu (root): भू (to be), गम् (to go), पठ् (to read), दृश् (to see), कृ (to do). The Dhatupatha lists about two thousand roots.","हर क्रिया धातु से बनती है: भू, गम्, पठ्, दृश्, कृ। धातुपाठ में लगभग दो हज़ार धातुएँ हैं।"],
   ["Ten lakaras (tense-moods): laṭ (present), loṭ (command), laṅ (past), vidhi-liṅ (should), lṛṭ (future) and others; leṭ is Vedic only.","दस लकार: लट् (वर्तमान), लोट् (आज्ञा), लङ् (भूत), विधिलिङ्, लृट् आदि; लेट् केवल वेद में है।"],
   ["A verb form shows person and number: भवति, भवसि, भवामि — no separate word for 'he' or 'I' is needed.","क्रिया-रूप पुरुष व वचन बताता है: भवति, भवसि, भवामि — 'वह' या 'मैं' अलग से नहीं चाहिए।"],
   ["Prefixes (upasarga) bend a root: गच्छति goes, आगच्छति comes, निर्गच्छति goes out.","उपसर्ग धातु का अर्थ मोड़ते हैं: गच्छति जाता है, आगच्छति आता है, निर्गच्छति निकलता है।"]],
  keywords:"dhatu roots lakara tense verb bhu bhavati conjugation panini grammar धातु लकार"},
 {id:"sandhi-samasa",deva:"सन्धि · समास",title:"Step 5 — Sandhi & Samasa: How Words Join",
  goal:"Split the long joined words of shlokas back into their parts.",
  goalHi:"श्लोकों के लम्बे जुड़े शब्दों को उनके भागों में तोड़ें।",
  practice:"Take विद्यालयः, देवेंद्रः and नमस्ते below, split each aloud, then join them again. Do the same with one compound from a Gita verse.",
  practiceHi:"नीचे विद्यालयः, देवेंद्रः व नमस्ते को बोलकर तोड़ें, फिर जोड़ें। गीता के एक समास से भी यही करें।",
  points:[
   ["Sandhi is the change of sound where two words meet: svara, vyanjana and visarga sandhi.","सन्धि दो शब्दों के मिलने पर ध्वनि-परिवर्तन है: स्वर, व्यञ्जन व विसर्ग सन्धि।"],
   ["Samasa joins words into one compound, dropping case endings between them: राज्ञः पुत्रः becomes राजपुत्रः.","समास शब्दों को एक बनाता है, बीच की विभक्तियाँ गिर जाती हैं: राज्ञः पुत्रः → राजपुत्रः।"],
   ["Main samasas: avyayibhava, tatpurusha, karmadharaya, dvigu, dvandva, bahuvrihi — the type tells you how to translate.","मुख्य समास: अव्ययीभाव, तत्पुरुष, कर्मधारय, द्विगु, द्वन्द्व, बहुव्रीहि — प्रकार ही अनुवाद बताता है।"],
   ["Reading a shloka means first undoing sandhi and samasa (padaccheda), then hearing the sentence.","श्लोक पढ़ना अर्थात पहले सन्धि-समास खोलना (पदच्छेद), फिर वाक्य सुनना।"]],
  keywords:"sandhi samasa compound joining splitting padaccheda grammar vidyalaya namaste सन्धि समास"},
 {id:"chanting",deva:"पाठ",title:"Step 6 — Shloka Patha: Chanting with Meaning",
  goal:"Recite verses aloud, in metre, knowing what every word means.",
  goalHi:"छन्द में, हर शब्द का अर्थ जानते हुए, श्लोक बोलकर पढ़ें।",
  practice:"Choose one subhashita below. Listen, repeat line by line, read the meaning, then recite it at dawn for seven days — the Gurukul way.",
  practiceHi:"नीचे एक सुभाषित चुनें। सुनें, पंक्ति-दर-पंक्ति दोहराएँ, अर्थ पढ़ें, फिर सात दिन भोर में बोलें — गुरुकुल की रीति।",
  points:[
   ["Anushtubh, the commonest metre, has eight syllables in each of four padas — the Gita and epics are largely sung in it.","अनुष्टुभ् सबसे सामान्य छन्द है — चार पादों में आठ-आठ अक्षर; गीता व महाकाव्य अधिकतर इसी में हैं।"],
   ["Learning moves in four steps: shravana (listening), patha (reciting), artha (understanding), manana (reflecting into conduct).","अध्ययन चार चरणों में: श्रवण, पाठ, अर्थ, मनन — जब तक आचरण न बन जाए।"],
   ["Chant slowly enough to hear every sandhi. Speed comes by itself; clarity must be protected.","इतना धीरे बोलें कि हर सन्धि सुनाई दे। गति स्वयं आएगी; स्पष्टता बचानी है।"],
   ["Begin spoken Sanskrit with living phrases — सुप्रभातम्, भवान् कथम् अस्ति? — the language lives when spoken.","बोलचाल सुप्रभातम्, भवान् कथम् अस्ति? से शुरू करें — भाषा बोलने से जीवित रहती है।"]],
  keywords:"chanting shloka patha recitation metre anushtubh subhashita spoken sanskrit conversation पाठ सुभाषित"}
];
var VARNAMALA_GROUPS=[
 ["Svaras — Vowels","स्वर","13 vowels, then anusvara and visarga","13 स्वर, फिर अनुस्वार व विसर्ग",
  [["अ","a"],["आ","ā"],["इ","i"],["ई","ī"],["उ","u"],["ऊ","ū"],["ऋ","ṛ"],["ॠ","ṝ"],["ऌ","ḷ"],["ए","e"],["ऐ","ai"],["ओ","o"],["औ","au"],["अं","aṁ"],["अः","aḥ"]]],
 ["Kavarga — Gutturals","कवर्ग","Kantha — from the throat","कण्ठ — गले से",
  [["क","ka"],["ख","kha"],["ग","ga"],["घ","gha"],["ङ","ṅa"]]],
 ["Cavarga — Palatals","चवर्ग","Talu — from the palate","तालु — तालु से",
  [["च","ca"],["छ","cha"],["ज","ja"],["झ","jha"],["ञ","ña"]]],
 ["Ṭavarga — Retroflexes","टवर्ग","Murdha — tongue curled to the roof of the mouth","मूर्धा — जीभ मुड़कर मुख-छत से",
  [["ट","ṭa"],["ठ","ṭha"],["ड","ḍa"],["ढ","ḍha"],["ण","ṇa"]]],
 ["Tavarga — Dentals","तवर्ग","Danta — tongue against the teeth","दन्त — जीभ दाँतों से",
  [["त","ta"],["थ","tha"],["द","da"],["ध","dha"],["न","na"]]],
 ["Pavarga — Labials","पवर्ग","Oshtha — from the lips","ओष्ठ — होंठों से",
  [["प","pa"],["फ","pha"],["ब","ba"],["भ","bha"],["म","ma"]]],
 ["Antahstha — Semivowels","अन्तःस्था","Between vowel and consonant","स्वर व व्यञ्जन के बीच",
  [["य","ya"],["र","ra"],["ल","la"],["व","va"]]],
 ["Ushman — Sibilants & Aspirate","ऊष्मन्","Breathed sounds — śa, ṣa, sa and ha","ऊष्म ध्वनियाँ — श, ष, स, ह",
  [["श","śa"],["ष","ṣa"],["स","sa"],["ह","ha"]]]
];
var MATRA_ROW=[["क","ka"],["का","kā"],["कि","ki"],["की","kī"],["कु","ku"],["कू","kū"],["कृ","kṛ"],["के","ke"],["कै","kai"],["को","ko"],["कौ","kau"],["कं","kaṁ"],["कः","kaḥ"]];
var CONJUNCTS=[["क्ष","क् + ष","kṣa"],["त्र","त् + र","tra"],["ज्ञ","ज् + ञ","jña"],["श्र","श् + र","śra"],["द्य","द् + य","dya"],["द्ध","द् + ध","ddha"]];
var RAMA_TABLE=[
 ["प्रथमा","Karta — the doer","कर्ता","रामः","रामौ","रामाः"],
 ["द्वितीया","Karma — the object","कर्म","रामम्","रामौ","रामान्"],
 ["तृतीया","Karana — by/with","करण","रामेण","रामाभ्याम्","रामैः"],
 ["चतुर्थी","Sampradana — for/to","सम्प्रदान","रामाय","रामाभ्याम्","रामेभ्यः"],
 ["पञ्चमी","Apadana — from","अपादान","रामात्","रामाभ्याम्","रामेभ्यः"],
 ["षष्ठी","Sambandha — of","सम्बन्ध","रामस्य","रामयोः","रामाणाम्"],
 ["सप्तमी","Adhikarana — in/on","अधिकरण","रामे","रामयोः","रामेषु"],
 ["सम्बोधन","Sambodhana — O Rama!","सम्बोधन","हे राम","हे रामौ","हे रामाः"]];
var BHU_TABLE=[
 ["Prathama — he/she/it","प्रथम पुरुष","भवति","भवतः","भवन्ति"],
 ["Madhyama — you","मध्यम पुरुष","भवसि","भवथः","भवथ"],
 ["Uttama — I/we","उत्तम पुरुष","भवामि","भवावः","भवामः"]];
var SANDHI_EX=[
 ["Dirgha sandhi","विद्यालयः","विद्या + आलयः","आ + आ lengthens to आ — the abode of learning.","आ + आ = आ — विद्या का आलय।"],
 ["Guna sandhi","देवेन्द्रः","देव + इन्द्रः","अ + इ becomes ए — Indra, lord of the devas.","अ + इ = ए — देवों के इन्द्र।"],
 ["Vriddhi sandhi","सदैव","सदा + एव","आ + ए becomes ऐ — always, indeed.","आ + ए = ऐ — सदा ही।"],
 ["Yan sandhi","इत्यादि","इति + आदि","इ before a vowel becomes य् — 'and so on'.","स्वर से पहले इ → य् — 'आदि'।"],
 ["Vyanjana sandhi","सच्चिदानन्दः","सत् + चित् + आनन्दः","त् before च् becomes च् — existence, consciousness, bliss.","च् से पहले त् → च् — सत्, चित्, आनन्द।"],
 ["Visarga sandhi","नमस्ते","नमः + ते","ः before त becomes स् — salutation to you.","त से पहले ः → स् — आपको नमस्कार।"]];
var SAMASA_EX=[
 ["Avyayibhava","यथाशक्ति","शक्तिम् अनतिक्रम्य","According to one's ability.","शक्ति के अनुसार।"],
 ["Tatpurusha","राजपुत्रः","राज्ञः पुत्रः","The king's son.","राजा का पुत्र।"],
 ["Karmadharaya","नीलोत्पलम्","नीलम् उत्पलम्","A blue lotus.","नीला कमल।"],
 ["Dvigu","त्रिलोकः","त्रयाणां लोकानां समाहारः","The three worlds together.","तीनों लोक एक साथ।"],
 ["Dvandva","रामलक्ष्मणौ","रामः च लक्ष्मणः च","Rama and Lakshmana.","राम और लक्ष्मण।"],
 ["Bahuvrihi","पीताम्बरः","पीतम् अम्बरं यस्य सः","He whose garment is yellow — Vishnu.","जिसका वस्त्र पीला है — विष्णु।"]];
var SPOKEN=[
 ["सुप्रभातम्","suprabhātam","Good morning","सुप्रभात"],
 ["नमस्ते","namaste","Salutations to you","आपको नमस्कार"],
 ["भवान् कथम् अस्ति?","bhavān katham asti?","How are you? (to a man)","आप कैसे हैं? (पुरुष से)"],
 ["भवती कथम् अस्ति?","bhavatī katham asti?","How are you? (to a woman)","आप कैसी हैं? (स्त्री से)"],
 ["अहं कुशली अस्मि","ahaṁ kuśalī asmi","I am well","मैं कुशल हूँ"],
 ["कृपया","kṛpayā","Please","कृपया"],
 ["धन्यवादः","dhanyavādaḥ","Thank you","धन्यवाद"],
 ["क्षम्यताम्","kṣamyatām","Please forgive me / excuse me","क्षमा करें"],
 ["पुनः मिलामः","punaḥ milāmaḥ","Let us meet again","फिर मिलते हैं"],
 ["शुभरात्रिः","śubha-rātriḥ","Good night","शुभ रात्रि"]];
var SUBHASHITAS=[
 ["विद्या विनयेन शोभते।","Vidyā vinayena śobhate.","Knowledge shines through humility.","विद्या विनय से शोभित होती है।"],
 ["परोपकाराय सतां विभूतयः।","Paropakārāya satāṁ vibhūtayaḥ.","The wealth of the good exists for the welfare of others.","सज्जनों की सम्पत्ति परोपकार के लिए होती है।"],
 ["शनैः पन्थाः शनैः कन्था शनैः पर्वतमस्तके। शनैर्विद्या शनैर्वित्तं पञ्चैतानि शनैः शनैः॥","Śanaiḥ panthāḥ śanaiḥ kanthā śanaiḥ parvata-mastake, śanair vidyā śanair vittaṁ pañcaitāni śanaiḥ śanaiḥ.","Slowly the road, slowly the garment, slowly the mountain peak; slowly learning, slowly wealth — these five come slowly.","मार्ग, वस्त्र, पर्वत-शिखर, विद्या व धन — ये पाँच धीरे-धीरे प्राप्त होते हैं।"],
 ["अतिदर्पे हता लङ्का अतिमाने च कौरवाः। अतिदाने बलिर्बद्धः सर्वमत्यन्तगर्हितम्॥","Ati-darpe hatā Laṅkā ati-māne ca Kauravāḥ, ati-dāne Balir baddhaḥ sarvam atyanta-garhitam.","Excessive pride destroyed Lanka, arrogance the Kauravas; excessive giving bound Bali. Excess in anything is to be avoided.","अति दर्प से लंका, अति मान से कौरव नष्ट हुए; अति दान से बलि बँधे। अति सर्वत्र वर्जित है।"]];
var stepDone={},openStepIdx=0,varnaQ="",quizState=null,quizBest=null; 
function hearBtn(form,label){
 return '<button type="button" class="dg911Hear" onclick="dg911Speak(\''+form.replace(/'/g,"\\'")+'\')" aria-label="'+
  esc(T("Hear ","सुनें ")+(label||form))+'"><span class="dev" data-no-translate>'+esc(form)+"</span> 🔊</button>";
}
function stepExtraHTML(id){
 if(id==="matra"){
  return '<h4 class="dg911GroupHead">'+esc(T("The क-row — one consonant, every matra","क-पंक्ति — एक व्यञ्जन, हर मात्रा"))+"</h4>"
   +'<div class="dg911Tiles">'+MATRA_ROW.map(function(m){
      return '<button type="button" class="dg911Tile" onclick="dg911Speak(\''+m[0]+'\')" aria-label="'+esc(T("Hear ","सुनें ")+m[0]+" "+m[1])+'"><span class="dev" data-no-translate>'+m[0]+"</span><small data-no-translate>"+m[1]+"</small></button>";
    }).join("")+"</div>"
   +'<h4 class="dg911GroupHead">'+esc(T("Conjuncts — samyukta akshara","संयुक्ताक्षर"))+"</h4>"
   +'<div class="dg911Tiles">'+CONJUNCTS.map(function(c){
      return '<button type="button" class="dg911Tile" onclick="dg911Speak(\''+c[0]+'\')" aria-label="'+esc(T("Hear ","सुनें ")+c[0]+" "+c[2])+'"><span class="dev" data-no-translate>'+c[0]+'</span><small data-no-translate>'+esc(c[1])+" · "+c[2]+"</small></button>";
    }).join("")+"</div>";
 }
 if(id==="shabdaroopa"){
  return '<div class="dg911Table" role="table" aria-label="'+esc(T("Rama shabda-roopa table","राम शब्दरूप तालिका"))+'">'
   +'<div class="dg911Row head"><span>'+esc(T("Vibhakti","विभक्ति"))+'</span><span>'+esc(T("Ekavachana","एकवचन"))+'</span><span>'+esc(T("Dvivachana","द्विवचन"))+'</span><span>'+esc(T("Bahuvachana","बहुवचन"))+"</span></div>"
   +RAMA_TABLE.map(function(r){
      return '<div class="dg911Row"><span><span class="dev" data-no-translate>'+r[0]+'</span> <span class="role" style="color:var(--muted)">'+esc(hi()?r[2]:r[1])+"</span></span>"
       +"<span>"+hearBtn(r[3])+"</span><span>"+hearBtn(r[4])+"</span><span>"+hearBtn(r[5])+"</span></div>";
    }).join("")+"</div>";
 }
 if(id==="dhatu"){
  return '<div class="dg911Table" role="table" aria-label="'+esc(T("Bhu dhatu, present tense","भू धातु, लट् लकार"))+'">'
   +'<div class="dg911Row head"><span>'+esc(T("Person","पुरुष"))+'</span><span>'+esc(T("Ekavachana","एकवचन"))+'</span><span>'+esc(T("Dvivachana","द्विवचन"))+'</span><span>'+esc(T("Bahuvachana","बहुवचन"))+"</span></div>"
   +BHU_TABLE.map(function(r){
      return '<div class="dg911Row"><span>'+esc(hi()?r[1]:r[0])+"</span>"
       +"<span>"+hearBtn(r[2])+"</span><span>"+hearBtn(r[3])+"</span><span>"+hearBtn(r[4])+"</span></div>";
    }).join("")+"</div>";
 }
 if(id==="sandhi-samasa"){
  function exList(title,rows){
   return '<h4 class="dg911GroupHead">'+esc(title)+"</h4>"+rows.map(function(r){
    return '<p style="line-height:1.65;margin:10px 0"><b>'+esc(r[0])+"</b> · "+hearBtn(r[1])
     +' <span style="color:var(--muted)">= <span class="dev" data-no-translate>'+esc(r[2])+"</span> — "+esc(hi()?r[4]:r[3])+"</span></p>";
   }).join("");
  }
  return exList(T("Sandhi examples","सन्धि के उदाहरण"),SANDHI_EX)
        +exList(T("Samasa examples","समास के उदाहरण"),SAMASA_EX);
 }
 if(id==="chanting"){
  return '<h4 class="dg911GroupHead">'+esc(T("Spoken Sanskrit — tap to hear","बोली जाने वाली संस्कृत — छूकर सुनें"))+"</h4>"
   +SPOKEN.map(function(p){
      return '<p style="line-height:1.65;margin:10px 0">'+hearBtn(p[0])
       +' <i style="color:var(--muted)" data-no-translate>'+esc(p[1])+"</i> — "+esc(hi()?p[3]:p[2])+"</p>";
    }).join("");
 }
 if(id==="varnamala"){
  return '<div class="btnRow"><button type="button" class="tab" onclick="dg911ScrollTo(\'dg911Varnamala\')">↓ '
   +esc(T("Tap-to-Hear Varnamala","छूकर सुनें — वर्णमाला"))+"</button></div>";
 }
 return "";
}
window.dg911ScrollTo=function(id){
 var el=document.getElementById(id);
 if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
};
window.dg911OpenStep=function(i,scroll){
 openStepIdx=openStepIdx===i&&!scroll?-1:i;
 renderSanskrit();
 if(scroll)setTimeout(function(){window.dg911ScrollTo("dg911-step-"+SANSKRIT_STEPS[i].id)},60);
};
window.dg911ToggleStepDone=function(i){
 var id=SANSKRIT_STEPS[i].id;stepDone[id]=!stepDone[id];renderSanskrit();
};
function varnamalaHTML(){
 var q=fold(varnaQ.trim());
 var visible=0;
 var groups=VARNAMALA_GROUPS.map(function(g){
  var letters=g[4].filter(function(l){
   if(!q)return true;
   var hay=fold(l[0]+" "+l[1]+" "+g[0]+" "+g[1]+" "+g[2]+" "+g[3]);
   return hay.indexOf(q)>-1;
  });
  visible+=letters.length;
  if(!letters.length)return "";
  return '<h4 class="dg911GroupHead">'+esc(g[0])+' <span class="dev" data-no-translate>'+g[1]+"</span> <span>· "+esc(hi()?g[3]:g[2])+"</span></h4>"
   +'<div class="dg911Tiles">'+letters.map(function(l){
      return '<button type="button" class="dg911Tile" onclick="dg911Speak(\''+l[0]+'\')" aria-label="'+esc(T("Hear the Sanskrit letter ","संस्कृत वर्ण सुनें ")+l[0]+" "+l[1])+'"><span class="dev" data-no-translate>'+l[0]+"</span><small data-no-translate>"+l[1]+"</small></button>";
    }).join("")+"</div>";
 }).join("");
 return '<p class="dg911Note" role="status">'+esc(q
   ? visible+" "+T(visible===1?"letter matching":"letters matching",visible===1?"वर्ण मिला":"वर्ण मिले")+" “"+varnaQ.trim()+"”"
   : T("46 varnas with anusvara and visarga — tap any letter to hear it","अनुस्वार-विसर्ग सहित 46 वर्ण — कोई वर्ण छूकर सुनें"))+"</p>"
  +(visible?groups:'<div class="dg911Card" style="text-align:center"><p class="dev" style="font-size:2rem;color:var(--saffron);margin:0">वर्णः</p><h3>'
    +esc(T("No letter matches","कोई वर्ण नहीं मिला"))+" “"+esc(varnaQ.trim())+"”</h3><p>"
    +esc(T("Try a sound like “kha” or “sha”, a Devanagari letter like “ट”, or a group like “vowel” or “labial”.",
           "“kha”, “sha” जैसी ध्वनि, “ट” जैसा वर्ण, या “स्वर”, “ओष्ठ” जैसा वर्ग आज़माएँ।"))
    +'</p><button type="button" class="tab" onclick="dg911VarnaClear()">'+esc(T("Show Whole Varnamala","पूरी वर्णमाला दिखाएँ"))+"</button></div>");
}
window.dg911VarnaClear=function(){varnaQ="";renderSanskrit()};
function makeQuiz(seed){
 var s=(seed*2654435761)%4294967296;
 function rand(){s=(s*1664525+1013904223)%4294967296;return s/4294967296}
 var pool=[];
 VARNAMALA_GROUPS.forEach(function(g){g[4].forEach(function(l){
  if(l[0]!=="अं"&&l[0]!=="अः")pool.push(l);
 })});
 var picked=[];
 while(picked.length<5&&pool.length){
  var idx=Math.floor(rand()*pool.length);picked.push(pool.splice(idx,1)[0]);
 }
 return picked.map(function(q){
  var all=[];VARNAMALA_GROUPS.forEach(function(g){g[4].forEach(function(l){if(l[0]!==q[0])all.push(l[0])})});
  var options=[q[0]];
  while(options.length<4){
   var cand=all[Math.floor(rand()*all.length)];
   if(options.indexOf(cand)<0)options.push(cand);
  }
  for(var i=options.length-1;i>0;i--){
   var j=Math.floor(rand()*(i+1)),tmp=options[i];options[i]=options[j];options[j]=tmp;
  }
  return {deva:q[0],iast:q[1],options:options};
 });
}
window.dg911QuizStart=function(){
 var seed=quizState?quizState.seed+1:1;
 quizState={seed:seed,qs:makeQuiz(seed),idx:0,picked:null,score:0};
 renderSanskrit();
 setTimeout(function(){window.dg911ScrollTo("dg911Quiz")},60);
};
window.dg911QuizPick=function(opt){
 if(!quizState||quizState.picked!==null)return;
 var q=quizState.qs[quizState.idx];
 quizState.picked=opt;
 if(opt===q.deva)quizState.score++;
 renderSanskrit();
};
window.dg911QuizNext=function(){
 if(!quizState)return;
 quizState.idx++;quizState.picked=null;
 if(quizState.idx>=quizState.qs.length){
  var pct=Math.round(quizState.score/quizState.qs.length*100);
  if(quizBest===null||pct>quizBest)quizBest=pct;
 }
 renderSanskrit();
};
function quizHTML(){
 var head='<h3 class="dg68Head" style="text-align:center">'+esc(T("Self-Check — Which Letter?","आत्म-परीक्षा — कौन-सा वर्ण?"))+"</h3>"
  +'<p class="dg911Note" style="text-align:center">'+esc(T(
    "Five letters, chosen afresh each round. Your best score is kept for this visit only — nothing is stored.",
    "पाँच वर्ण, हर बार नए। सर्वश्रेष्ठ अंक केवल इस यात्रा के लिए — कुछ संग्रहित नहीं होता।"))
  +(quizBest!==null?" <b>"+esc(T("Best this visit: ","इस यात्रा में सर्वश्रेष्ठ: "))+quizBest+"%</b>":"")+"</p>";
 if(!quizState||quizState.idx>=quizState.qs.length){
  var done=quizState&&quizState.idx>=quizState.qs.length;
  return head+(done?'<p role="status" style="text-align:center;font-size:1.15rem"><b>'
    +esc(T("You scored ","आपका अंक "))+quizState.score+" / "+quizState.qs.length+" ("+
    Math.round(quizState.score/quizState.qs.length*100)+"%)</b></p>":"")
   +'<div class="btnRow" style="justify-content:center"><button type="button" class="cta" onclick="dg911QuizStart()">'
   +esc(done?T("Try Again","फिर आज़माएँ"):T("Begin Self-Check","आत्म-परीक्षा शुरू करें"))+"</button></div>";
 }
 var q=quizState.qs[quizState.idx];
 return head+'<p class="dg911Note" role="status" style="text-align:center">'
  +esc(T("Question ","प्रश्न "))+(quizState.idx+1)+" / "+quizState.qs.length+" · "
  +esc(T("Score ","अंक "))+quizState.score+"</p>"
  +'<p style="text-align:center;font-size:1.2rem">'+esc(T("Which letter sounds like ","कौन-सा वर्ण सुनाई देता है "))
  +'<b data-no-translate>“'+q.iast+'”</b>?</p>'
  +q.options.map(function(o){
     var cls="dg911QuizOpt";
     if(quizState.picked!==null){
      if(o===q.deva)cls+=" right";else if(o===quizState.picked)cls+=" wrong";
     }
     return '<button type="button" class="'+cls+'" onclick="dg911QuizPick(\''+o+'\')" aria-label="'+esc(T("Answer ","उत्तर ")+o)+'"><span class="dev" data-no-translate>'+o+"</span>"
      +(quizState.picked!==null&&o===q.deva?" ✓":"")+"</button>";
   }).join("")
  +(quizState.picked!==null
    ?'<p role="status" style="text-align:center">'+esc(quizState.picked===q.deva
       ?T("Correct — ","सही — ")+q.deva+" is “"+q.iast+"”."
       :T("Not quite — ","पूरी तरह नहीं — ")+q.deva+" is “"+q.iast+"”.")
     +'</p><div class="btnRow" style="justify-content:center"><button type="button" class="cta" onclick="dg911QuizNext()">'
     +esc(quizState.idx+1>=quizState.qs.length?T("See Result","परिणाम देखें"):T("Next Letter →","अगला वर्ण →"))+"</button></div>"
    :"");
}
function bookLinkHTML(id,note){
 var b=(typeof BOOKS!=="undefined")?BOOKS.filter(function(x){return x.id===id})[0]:null;
 if(!b)return "";
 return '<li style="margin:8px 0;line-height:1.6"><button type="button" class="dg911BookLink" onclick="openBook(\''+id+'\')" aria-label="'+
  esc(T("Open the ","खोलें: ")+L(b.t))+'">📖 '+esc(L(b.t))+"</button> "
  +'<span style="color:var(--muted)">'+esc(note)+"</span></li>";
}
function renderSanskrit(){
 var host=$("#dg911Sanskrit");if(!host)return;
 var doneCount=SANSKRIT_STEPS.filter(function(s){return stepDone[s.id]}).length;
 var next=SANSKRIT_STEPS.filter(function(s){return !stepDone[s.id]})[0];
 var html='<nav class="dg911Crumb" aria-label="Breadcrumb"><button type="button" onclick="location.hash=\'#top\'">'
  +esc(T("Home","मुख्य"))+'</button><span aria-hidden="true">›</span><button type="button" onclick="setTab(\'vedas\')">'
  +esc(T("Ancient Scriptures","प्राचीन ग्रन्थ"))+'</button><span aria-hidden="true">›</span><b>'
  +esc(T("Sanskrit & Vyakarana","संस्कृत व व्याकरण"))+"</b></nav>"
  +'<p class="dg911Note" style="font-size:1.05rem">'+esc(T(
    "The deva-bhasha — perfected by Panini's Ashtadhyayi into the most precise grammar ever devised. Six steps, from the first letter to chanting a shloka with meaning.",
    "देवभाषा — पाणिनि की अष्टाध्यायी से सर्वाधिक सटीक व्याकरण बनी। छह चरण, प्रथम वर्ण से अर्थ सहित श्लोक-पाठ तक।"))+"</p>"
  +'<div class="dg911Stats">'
  +'<div class="dg911Stat"><b>13 + 33</b><span>'+esc(T("Svaras and vyanjanas","स्वर व व्यञ्जन"))+"</span></div>"
  +'<div class="dg911Stat"><b>6</b><span>'+esc(T("Steps in the path","मार्ग के चरण"))+"</span></div>"
  +'<div class="dg911Stat"><b>3,983</b><span>'+esc(T("Sutras of the Ashtadhyayi","अष्टाध्यायी के सूत्र"))+"</span></div>"
  +'<div class="dg911Stat"><b>'+doneCount+" / 6</b><span>"+esc(T("Steps completed this visit","इस यात्रा में पूर्ण चरण"))+"</span></div></div>"
  +'<div class="dg911Progress" role="progressbar" aria-valuenow="'+doneCount+'" aria-valuemin="0" aria-valuemax="6" aria-label="'
  +esc(T("Sanskrit path steps completed","संस्कृत मार्ग के पूर्ण चरण"))+'"><i style="width:'+(doneCount/6*100)+'%"></i></div>'
  +(next&&doneCount>0?'<p class="dg911Note" role="status" style="text-align:center">'
    +esc(T("Continue where you left off: ","जहाँ छोड़ा था वहीं से: "))+"<b>"+esc(next.title)+"</b></p>":"")
  +'<nav class="dg911Jump" aria-label="'+esc(T("Sanskrit section quick jump","संस्कृत खण्ड शीघ्र-जम्प"))+'">'
  +[["dg911Path",T("Learning Path","अध्ययन मार्ग")],["dg911Varnamala",T("Varnamala","वर्णमाला")],
    ["dg911Quiz",T("Self-Check","आत्म-परीक्षा")],["dg911Subhashita",T("Subhashitas","सुभाषित")],
    ["dg911GrammarBooks",T("Grammar Books","व्याकरण ग्रन्थ")]].map(function(j){
     return '<button type="button" class="tab" onclick="dg911ScrollTo(\''+j[0]+'\')">'+esc(j[1])+"</button>";
    }).join("")+"</nav>"
  +'<div id="dg911Path"><h3 class="dg68Head" style="text-align:center">'+esc(T("The Learning Path","अध्ययन मार्ग"))
  +' <span class="dev" style="color:var(--saffron)" data-no-translate>अध्ययनमार्गः</span></h3>'
  +SANSKRIT_STEPS.map(function(s,i){
     var open=openStepIdx===i,done=!!stepDone[s.id];
     var body="";
     if(open){
      body='<div class="dg911StepBody"><ul>'+s.points.map(function(p){
        return "<li>"+esc(hi()?p[1]:p[0])+"</li>";
       }).join("")+"</ul>"+stepExtraHTML(s.id)
       +'<div class="dg911Practice"><span class="tag" style="color:var(--saffron)">'
       +esc(T("Daily practice","दैनिक अभ्यास"))+"</span><p style=\"margin:6px 0 0\">"
       +esc(hi()?s.practiceHi:s.practice)+"</p></div>"
       +'<div class="btnRow"><button type="button" class="'+(done?"tab on":"cta")+'" aria-pressed="'+done
       +'" onclick="dg911ToggleStepDone('+i+')">'
       +esc(done?T("✓ Completed — tap to undo","✓ पूर्ण — हटाने के लिए छुएँ"):T("Mark Step Complete","चरण पूर्ण चिह्नित करें"))
       +"</button>"
       +(i+1<SANSKRIT_STEPS.length?'<button type="button" class="tab" onclick="dg911OpenStep('+(i+1)+',true)">'
          +esc(T("Next Step →","अगला चरण →"))+"</button>":"")
       +"</div></div>";
     }
     return '<article class="dg911Step'+(open?" open":"")+'" id="dg911-step-'+s.id+'">'
      +'<button type="button" class="dg911StepHead" aria-expanded="'+open+'" onclick="dg911OpenStep('+i+')" aria-label="'
      +esc((open?T("Close ","बन्द करें "):T("Open ","खोलें "))+s.title)+'">'
      +'<span class="dg911StepNum'+(done?" done":"")+'" aria-hidden="true">'+(done?"✓":i+1)+"</span>"
      +"<span><h3>"+esc(s.title)+' <span class="dev" style="color:var(--saffron)" data-no-translate>'+s.deva+"</span></h3>"
      +"<p>"+esc(hi()?s.goalHi:s.goal)+"</p></span>"
      +'<span aria-hidden="true" style="margin-left:auto;font-size:1.3rem;color:var(--saffron)">'+(open?"−":"+")+"</span></button>"
      +body+"</article>";
    }).join("")+"</div>"
  +'<div id="dg911Varnamala"><h3 class="dg68Head" style="text-align:center">'
  +esc(T("Varnamala — Tap to Hear","वर्णमाला — छूकर सुनें"))
  +' <span class="dev" style="color:var(--saffron)" data-no-translate>वर्णमाला</span></h3>'
  +'<p class="dg911Note" style="text-align:center">'+esc(T(
    "Arranged by the place in the mouth where each sound is born, from throat to lips. Search by letter, sound or group — try “kha”, “ट” or “labial”.",
    "मुख में ध्वनि के स्थान अनुसार, कण्ठ से ओष्ठ तक। वर्ण, ध्वनि या वर्ग से खोजें — “kha”, “ट” या “ओष्ठ” आज़माएँ।"))+"</p>"
  +'<label class="sr-only" for="dg911VarnaSearch">'+esc(T("Search the varnamala by letter, sound or group","वर्ण, ध्वनि या वर्ग से वर्णमाला खोजें"))+"</label>"
  +'<input class="lightSearch" id="dg911VarnaSearch" type="search" autocomplete="off" value="'+esc(varnaQ)+'" placeholder="'
  +esc(T("Search letters — kha, ट, retroflex…","वर्ण खोजें — kha, ट, मूर्धन्य…"))+'">'
  +(varnaQ?'<button type="button" class="tab" onclick="dg911VarnaClear()">'+esc(T("Clear","साफ़ करें"))+"</button>":"")
  +varnamalaHTML()+"</div>"
  +'<div id="dg911Quiz">'+quizHTML()+"</div>"
  +'<div id="dg911Subhashita"><h3 class="dg68Head" style="text-align:center">'
  +esc(T("Subhashitas — Well-Spoken Verses","सुभाषित — सुन्दर वचन"))
  +' <span class="dev" style="color:var(--saffron)" data-no-translate>सुभाषितानि</span></h3>'
  +'<p class="dg911Note" style="text-align:center">'+esc(T(
    "One verse a week, with meaning: recite aloud at dawn, reflect at dusk, live it through the day.",
    "सप्ताह में एक श्लोक, अर्थ सहित: भोर में बोलें, साँझ को मनन करें, दिन भर जिएँ।"))+"</p>"
  +'<div class="dg911Cards">'+SUBHASHITAS.map(function(s){
     return '<article class="dg911Card"><p class="dev" style="font-size:1.25rem;color:var(--ink);line-height:1.7" data-no-translate>'+esc(s[0])+"</p>"
      +'<p><i data-no-translate>'+esc(s[1])+"</i></p><p>"+esc(hi()?s[3]:s[2])+"</p>"
      +'<button type="button" class="tab" onclick="dg911Speak(\''+s[0].replace(/'/g,"\\'")+'\')">🔊 '
      +esc(T("Listen","सुनें"))+"</button></article>";
    }).join("")+"</div></div>"
  +'<div id="dg911GrammarBooks" class="dg911Detail"><p class="dev" style="color:var(--saffron);font-size:1.2rem;margin:0" data-no-translate>व्याकरण · कोश</p>'
  +"<h3>"+esc(T("Open the Grammar Books","व्याकरण ग्रन्थ खोलें"))+"</h3>"
  +'<p class="dg911Note">'+esc(T(
    "Panini's Ashtadhyayi, Varadaraja's Laghu Siddhanta Kaumudi — the learner's doorway into Panini — and Amarasimha's Amarakosha, the thesaurus every Gurukul student memorised, are in the Granthagar. The Panchatantra is the traditional first reading book once the path above is done.",
    "पाणिनि की अष्टाध्यायी, वरदराज की लघुसिद्धान्तकौमुदी — पाणिनि का प्रवेश-द्वार — और अमरसिंह का अमरकोश ग्रन्थागार में हैं। उपर्युक्त मार्ग के बाद पञ्चतन्त्र पारम्परिक प्रथम पाठ्य-पुस्तक है।"))+"</p><ul style=\"padding-left:18px\">"
  +bookLinkHTML("ashtadhyayi",T("3,983 sutras, complete","3,983 सूत्र, संपूर्ण"))
  +bookLinkHTML("laghu-siddhanta-kaumudi",T("grammar with vritti, section by section","वृत्ति सहित व्याकरण, खण्ड-दर-खण्ड"))
  +bookLinkHTML("amarakosha",T("3 kandas · 1,572 verse units, complete","3 काण्ड · 1,572 श्लोक-इकाई, संपूर्ण"))
  +bookLinkHTML("panchatantra",T("first reading book — stories in Sanskrit","प्रथम पाठ्य-पुस्तक — संस्कृत कथाएँ"))
  +'</ul><div class="btnRow">'
  +'<button type="button" class="cta" onclick="dg911GoLecture(8)">▶ '+esc(T("Lecture — Architecture of Sound","व्याख्यान — ध्वनि की वास्तुकला"))+"</button>"
  +'<button type="button" class="tab" onclick="dg911GoCourse(\'sanskrit-prarambh\')">'
  +esc(T("Sanskrit Prarambh Course →","संस्कृत प्रारंभ कोर्स →"))+"</button></div></div>";
 host.innerHTML=html;
 var input=$("#dg911VarnaSearch");
 if(input)input.addEventListener("input",function(){
  varnaQ=input.value;var pos=input.selectionStart;renderSanskrit();
  var again=$("#dg911VarnaSearch");
  if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}
 });
}
window.dg911GoLecture=function(id){goHash("lectures",function(){openLecture(id)})};
window.dg911GoCourse=function(id){goHash("courses",function(){if(typeof openCourse==="function")openCourse(id)})};
var DARSHANA_DATA=[
 {name:"Nyaya",deva:"न्याय",founder:"Sage Gautama (Akshapada)",founderHi:"महर्षि गौतम (अक्षपाद)",sutra:"Nyaya Sutras",
  pair:"Logic & the Real",pairHi:"तर्क व यथार्थ",
  question:"How do we know truly, and how does right knowledge end suffering?",
  questionHi:"हम सत्य कैसे जानें, और सम्यक् ज्ञान दुःख कैसे समाप्त करता है?",
  core:"The school of logic and epistemology. Nyaya defines four pramanas — valid means of knowledge: perception, inference, comparison, and testimony — and a rigorous five-step syllogism that shaped all Indian debate.",
  coreHi:"तर्क व प्रमाणशास्त्र का विद्यालय। न्याय चार प्रमाण बताता है — प्रत्यक्ष, अनुमान, उपमान, शब्द — और पाँच-अवयव अनुमान, जिसने समस्त भारतीय शास्त्रार्थ को आकार दिया।",
  pramanas:"Four pramanas: pratyaksha (perception), anumana (inference), upamana (comparison), shabda (reliable testimony).",
  pramanasHi:"चार प्रमाण: प्रत्यक्ष, अनुमान, उपमान, शब्द।",
  concepts:[
   ["Pramana","प्रमाण","A valid means of knowledge — Nyaya's central concern.","ज्ञान का वैध साधन — न्याय का केन्द्रीय विषय।"],
   ["Anumana","अनुमान","Inference: seeing smoke, knowing fire — argued in five steps.","धूम देखकर अग्नि जानना — पाँच अवयवों में तर्क।"],
   ["Hetvabhasa","हेत्वाभास","A fallacious reason — the ways arguments go wrong, catalogued.","दोषपूर्ण हेतु — तर्क बिगड़ने के मार्गों की सूची।"],
   ["Apavarga","अपवर्ग","Final release, when false knowledge and its chain of faults are destroyed.","मिथ्या ज्ञान व दोष-शृंखला नष्ट होने पर परम मुक्ति।"]],
  commentators:"Vatsyayana's Bhashya, Uddyotakara and Jayanta Bhatta; Gangesha's Tattvachintamani later founded Navya-Nyaya, the 'new logic'.",
  commentatorsHi:"वात्स्यायन का भाष्य, उद्योतकर व जयन्त भट्ट; गङ्गेश की तत्त्वचिन्तामणि से नव्य-न्याय बना।",
  path:"Liberation through right knowledge: when false cognition ends, suffering ends.",
  pathHi:"सम्यक् ज्ञान से मुक्ति: मिथ्या ज्ञान समाप्त, तो दुःख समाप्त।",
  books:[["nyaya-sutras","The root text — 5 adhyayas, 533 sutras, complete in the Granthagar.","मूल ग्रन्थ — 5 अध्याय, 533 सूत्र, ग्रन्थागार में संपूर्ण।"],
         ["tarka-sangraha","Annambhatta's primer — all 70 sections, complete; the classic first book of Nyaya-Vaisheshika.","अन्नम्भट्ट की प्रवेश-पुस्तक — 70 खण्ड, संपूर्ण।"],
         ["brahma-sutras","Vedanta answers Nyaya's questions on Brahman and the Self.","वेदान्त ब्रह्म व आत्मा पर न्याय के प्रश्नों का उत्तर देता है।"]],
  photo:null,keywords:"nyaya logic pramana anumana inference gautama akshapada debate tarka न्याय तर्क प्रमाण"},
 {name:"Vaisheshika",deva:"वैशेषिक",founder:"Sage Kanada",founderHi:"महर्षि कणाद",sutra:"Vaisheshika Sutras",
  pair:"Logic & the Real",pairHi:"तर्क व यथार्थ",
  question:"What is the world made of, and into what kinds does everything fall?",
  questionHi:"जगत किससे बना है, और सब कुछ किन वर्गों में बँटता है?",
  core:"The school of categories and atoms. Kanada proposed that the world is built of eternal atoms (anu) combining into all substances — an atomic theory articulated in ancient Bharat — classified under seven padarthas.",
  coreHi:"पदार्थ व परमाणु का विद्यालय। कणाद ने कहा जगत शाश्वत परमाणुओं से बना है — प्राचीन भारत का परमाणुवाद — सात पदार्थों में वर्गीकृत।",
  pramanas:"Two pramanas: pratyaksha (perception) and anumana (inference); testimony is treated under inference.",
  pramanasHi:"दो प्रमाण: प्रत्यक्ष व अनुमान; शब्द अनुमान के अन्तर्गत।",
  concepts:[
   ["Padartha","पदार्थ","Categories of reality: dravya, guna, karma, samanya, vishesha, samavaya — abhava added later.","यथार्थ के वर्ग: द्रव्य, गुण, कर्म, सामान्य, विशेष, समवाय — अभाव बाद में जुड़ा।"],
   ["Paramanu","परमाणु","The eternal atom — earth, water, fire and air are built from indivisible paramanus.","शाश्वत परमाणु — पृथ्वी, जल, अग्नि, वायु अविभाज्य परमाणुओं से बने हैं।"],
   ["Nava-dravya","नवद्रव्य","Nine substances: five elements, time, space, atman and manas.","नौ द्रव्य: पञ्चतत्त्व, काल, दिक्, आत्मा, मन।"],
   ["Adrishta","अदृष्ट","The unseen force of karma that joins atoms and ripens deeds.","कर्म की अदृश्य शक्ति, जो परमाणु जोड़ती व कर्म फलित करती है।"]],
  commentators:"Prashastapada's Padarthadharma-sangraha systematised the school; later it merged closely with Nyaya.",
  commentatorsHi:"प्रशस्तपाद के पदार्थधर्मसङ्ग्रह ने विद्यालय को व्यवस्थित किया; बाद में न्याय से घनिष्ठ हुआ।",
  path:"Liberation through knowledge of reality's categories, freeing the soul from karma.",
  pathHi:"पदार्थों के ज्ञान से मुक्ति, आत्मा कर्म से मुक्त।",
  books:[["vaisheshika-sutras","The root text — 10 adhyayas, 20 ahnikas, complete in the Granthagar.","मूल ग्रन्थ — 10 अध्याय, 20 आह्निक, ग्रन्थागार में संपूर्ण।"],
         ["nyaya-sutras","Its sister school — read Nyaya for the shared logic of the pair.","सहोदर विद्यालय — साझा तर्क के लिए न्याय पढ़ें।"],
         ["tarka-sangraha","The seven padarthas and four pramanas in 70 sections, complete.","सात पदार्थ व चार प्रमाण, 70 खण्डों में, संपूर्ण।"]],
  photo:null,keywords:"vaisheshika kanada atom paramanu padartha categories physics वैशेषिक कणाद परमाणु"},
 {name:"Samkhya",deva:"साङ्ख्य",founder:"Sage Kapila",founderHi:"महर्षि कपिल",sutra:"Samkhya Karika (Ishvarakrishna)",
  pair:"Consciousness & Practice",pairHi:"चेतना व साधना",
  question:"What am I, and what is the nature I am entangled with?",
  questionHi:"मैं क्या हूँ, और वह प्रकृति क्या है जिसमें मैं उलझा हूँ?",
  core:"The school of enumeration: reality is Purusha (pure consciousness) and Prakriti (primordial nature), which evolves into intellect, ego, mind, senses, and elements through the three gunas.",
  coreHi:"गणना का विद्यालय: यथार्थ पुरुष (शुद्ध चेतना) व प्रकृति है, जो तीन गुणों से बुद्धि, अहङ्कार, मन, इन्द्रिय व तत्त्वों में विकसित होती है।",
  pramanas:"Three pramanas: pratyaksha (perception), anumana (inference), aptavachana (reliable testimony).",
  pramanasHi:"तीन प्रमाण: प्रत्यक्ष, अनुमान, आप्तवचन।",
  concepts:[
   ["Purusha","पुरुष","Pure consciousness, the witness — many, eternal, untouched by change.","शुद्ध चेतना, साक्षी — अनेक, शाश्वत, परिवर्तन से अछूता।"],
   ["Prakriti","प्रकृति","Primordial nature, woven of sattva, rajas and tamas.","आदि प्रकृति, सत्त्व-रजस्-तमस् से बुनी।"],
   ["25 Tattvas","पञ्चविंशति तत्त्वानि","Purusha and prakriti unfold into buddhi, ahamkara, manas, ten senses, five tanmatras, five elements.","पुरुष-प्रकृति से बुद्धि, अहङ्कार, मन, दस इन्द्रिय, पञ्चतन्मात्र, पञ्चतत्त्व।"],
   ["Satkaryavada","सत्कार्यवाद","The effect already exists in its cause — curd is present in milk.","कार्य कारण में पहले से है — दही दूध में विद्यमान है।"]],
  commentators:"Kapila is honoured as founder; Ishvarakrishna's Samkhya Karika is the school's classic surviving text.",
  commentatorsHi:"कपिल संस्थापक माने जाते हैं; ईश्वरकृष्ण की साङ्ख्यकारिका विद्यालय का क्लासिक ग्रन्थ है।",
  path:"Liberation by discriminating Purusha from Prakriti — knowing 'I am not nature, I am the witness.'",
  pathHi:"पुरुष को प्रकृति से अलग जानकर मुक्ति — 'मैं प्रकृति नहीं, साक्षी हूँ।'",
  books:[["samkhya-karika","The classic text — 72 karikas, complete in the Granthagar.","क्लासिक ग्रन्थ — 72 कारिका, ग्रन्थागार में संपूर्ण।"],
         ["gita","Chapters 2, 13, 14 and 18 speak Samkhya's language of purusha, prakriti and the gunas.","अध्याय 2, 13, 14, 18 पुरुष-प्रकृति-गुण की साङ्ख्य-भाषा बोलते हैं।"],
         ["yoga-sutras","Its sister school turns Samkhya's map into a practice.","सहोदर विद्यालय साङ्ख्य के मानचित्र को साधना बनाता है।"]],
  photo:null,keywords:"samkhya sankhya kapila purusha prakriti guna tattva karika साङ्ख्य कपिल पुरुष प्रकृति"},
 {name:"Yoga",deva:"योग",founder:"Sage Patanjali",founderHi:"महर्षि पतञ्जलि",sutra:"Yoga Sutras (196 sutras)",
  pair:"Consciousness & Practice",pairHi:"चेतना व साधना",
  question:"How is the restless mind stilled, so the seer rests in its own nature?",
  questionHi:"चञ्चल मन कैसे स्थिर हो, ताकि द्रष्टा अपने स्वरूप में रहे?",
  core:"Samkhya's metaphysics turned into practice: 'Yoga is the stilling of the fluctuations of the mind.' The eight limbs (ashtanga) lead from ethical restraints to samadhi.",
  coreHi:"साङ्ख्य का तत्त्वदर्शन साधना बना: 'योगश्चित्तवृत्तिनिरोधः।' अष्टाङ्ग यम-नियम से समाधि तक ले जाता है।",
  pramanas:"Three pramanas (Yoga Sutras 1.7): pratyaksha, anumana and agama (scriptural testimony).",
  pramanasHi:"तीन प्रमाण (योगसूत्र 1.7): प्रत्यक्ष, अनुमान, आगम।",
  concepts:[
   ["Chitta-vritti-nirodha","चित्तवृत्तिनिरोधः","'Yoga is the stilling of the fluctuations of the mind' — Sutra 1.2.","'योगश्चित्तवृत्तिनिरोधः' — सूत्र 1.2।"],
   ["Ashtanga","अष्टाङ्ग","Eight limbs: yama, niyama, asana, pranayama, pratyahara, dharana, dhyana, samadhi.","आठ अङ्ग: यम, नियम, आसन, प्राणायाम, प्रत्याहार, धारणा, ध्यान, समाधि।"],
   ["Abhyasa & Vairagya","अभ्यास · वैराग्य","Practice and detachment — the two wings by which the mind is mastered.","अभ्यास व वैराग्य — मन-विजय के दो पंख।"],
   ["Kaivalya","कैवल्य","Aloneness of the seer: liberation as purusha abiding in its own nature.","द्रष्टा का कैवल्य: पुरुष का अपने स्वरूप में रहना ही मुक्ति।"]],
  commentators:"Vyasa's Bhashya is the foundation commentary; Vachaspati Mishra and King Bhoja wrote celebrated sub-commentaries.",
  commentatorsHi:"व्यास-भाष्य आधार टीका है; वाचस्पति मिश्र व राजा भोज की टीकाएँ प्रसिद्ध हैं।",
  path:"Liberation (kaivalya) through disciplined practice and detachment, culminating in samadhi.",
  pathHi:"अनुशासित अभ्यास व वैराग्य से कैवल्य, समाधि में पूर्ण।",
  books:[["yoga-sutras","Patanjali's 196 sutras, complete in the Granthagar.","पतञ्जलि के 196 सूत्र, ग्रन्थागार में संपूर्ण।"],
         ["hatha-pradipika","The later hatha tradition — 392 verses, complete.","परवर्ती हठ परम्परा — 392 श्लोक, संपूर्ण।"],
         ["gita","Chapter 6, Dhyana Yoga, teaches meditation in the Gita's voice.","अध्याय 6, ध्यानयोग, गीता की वाणी में ध्यान सिखाता है।"]],
  photo:["yoga-sutras","Yoga Sutras manuscript","योगसूत्र पाण्डुलिपि"],
  keywords:"yoga patanjali sutras ashtanga samadhi kaivalya meditation chitta योग पतञ्जलि समाधि"},
 {name:"Mimamsa",deva:"मीमांसा",founder:"Sage Jaimini",founderHi:"महर्षि जैमिनि",sutra:"Mimamsa Sutras",
  pair:"Duty & Liberation",pairHi:"कर्तव्य व मुक्ति",
  question:"What is dharma, and how does the Veda's word command and guide us?",
  questionHi:"धर्म क्या है, और वेद-वाक्य हमें कैसे आदेश व मार्गदर्शन देता है?",
  core:"The school of Vedic exegesis: dharma is known through the Veda's injunctions. Mimamsa developed India's most sophisticated philosophy of language and interpretation of sacred text.",
  coreHi:"वैदिक व्याख्या का विद्यालय: धर्म वेद की विधियों से जाना जाता है। मीमांसा ने भारत का सर्वाधिक परिष्कृत भाषा-दर्शन विकसित किया।",
  pramanas:"Kumarila counts six pramanas — perception, inference, comparison, testimony, arthapatti (postulation), anupalabdhi (non-apprehension); Prabhakara counts five.",
  pramanasHi:"कुमारिल छह प्रमाण मानते हैं — प्रत्यक्ष, अनुमान, उपमान, शब्द, अर्थापत्ति, अनुपलब्धि; प्रभाकर पाँच।",
  concepts:[
   ["Dharma & Codana","धर्म · चोदना","Dharma is known through codana, the Veda's injunction.","धर्म चोदना, वेद-विधि, से जाना जाता है।"],
   ["Apurva","अपूर्व","The unseen potency a rite creates, ripening later as its fruit.","यज्ञ से उत्पन्न अदृश्य शक्ति, जो बाद में फल बनती है।"],
   ["Shabda-nityatva","शब्दनित्यत्व","The word–meaning relation is eternal; the Veda is authorless (apaurusheya).","शब्द-अर्थ सम्बन्ध नित्य है; वेद अपौरुषेय है।"],
   ["Purva Mimamsa","पूर्वमीमांसा","The 'earlier inquiry' into ritual and duty, counterpart to Vedanta.","यज्ञ व कर्तव्य की 'पूर्व' मीमांसा, वेदान्त की सहोदर।"]],
  commentators:"Shabara's Bhashya, then the two great streams of Kumarila Bhatta and Prabhakara Mishra.",
  commentatorsHi:"शबर-भाष्य, फिर कुमारिल भट्ट व प्रभाकर मिश्र की दो महान धाराएँ।",
  path:"Merit and heaven through rightly performed dharma; later Mimamsakas accepted liberation too.",
  pathHi:"सम्यक् धर्म से पुण्य व स्वर्ग; परवर्ती मीमांसकों ने मोक्ष भी माना।",
  books:[["mimamsa-sutras","Jaimini's complete Mimamsa Sutras — 12 adhyayas, 60 padas, in the Granthagar.","जैमिनि के संपूर्ण मीमांसासूत्र — 12 अध्याय, 60 पाद, ग्रन्थागार में।"],
         ["brahma-sutras","Uttara Mimamsa — the sister inquiry, into Brahman rather than rite.","उत्तरमीमांसा — सहोदर अन्वेषण, यज्ञ के स्थान पर ब्रह्म में।"],
         ["ashtadhyayi","Panini's grammar — the science of the word Mimamsa philosophised upon.","पाणिनि का व्याकरण — शब्द-विज्ञान, जिस पर मीमांसा ने विचार किया।"]],
  photo:["yajurveda","Yajurveda manuscript — the Veda of ritual formulas Mimamsa interprets","यजुर्वेद पाण्डुलिपि — यज्ञ-मन्त्रों का वेद, जिसकी मीमांसा व्याख्या करती है"],
  keywords:"mimamsa jaimini dharma veda ritual karma kumarila prabhakara shabara मीमांसा जैमिनि धर्म"},
 {name:"Vedanta",deva:"वेदान्त",founder:"Sage Badarayana (Vyasa)",founderHi:"महर्षि बादरायण (व्यास)",sutra:"Brahma Sutras",
  pair:"Duty & Liberation",pairHi:"कर्तव्य व मुक्ति",
  question:"Who am I, what is Brahman, and how are the two related?",
  questionHi:"मैं कौन हूँ, ब्रह्म क्या है, और दोनों का सम्बन्ध क्या है?",
  core:"The culmination of the Veda: the Upanishadic teaching that Atman is Brahman. Its streams — Advaita (Shankaracharya), Vishishtadvaita (Ramanujacharya), Dvaita (Madhvacharya) — map the soul's relation to the Supreme.",
  coreHi:"वेद का सार: उपनिषद्-शिक्षा कि आत्मा ही ब्रह्म है। अद्वैत, विशिष्टाद्वैत व द्वैत धाराएँ आत्मा का परमात्मा से सम्बन्ध बताती हैं।",
  pramanas:"Scripture (shruti) is the pramana for Brahman, read with reasoning and experience; Advaita counts six pramanas in all.",
  pramanasHi:"ब्रह्म के लिए श्रुति प्रमाण है, तर्क व अनुभव सहित; अद्वैत कुल छह प्रमाण मानता है।",
  concepts:[
   ["Prasthanatrayi","प्रस्थानत्रयी","The three foundations: Upanishads, Bhagavad Gita, Brahma Sutras.","तीन आधार: उपनिषद्, भगवद्गीता, ब्रह्मसूत्र।"],
   ["Advaita","अद्वैत","Shankaracharya: Atman is Brahman, without a second.","शङ्कराचार्य: आत्मा ही ब्रह्म है, अद्वितीय।"],
   ["Vishishtadvaita","विशिष्टाद्वैत","Ramanujacharya: souls and world are real, as the body of the Supreme.","रामानुजाचार्य: जीव व जगत सत्य हैं, परमात्मा के शरीर रूप।"],
   ["Dvaita","द्वैत","Madhvacharya: God, souls and matter are eternally distinct.","मध्वाचार्य: ईश्वर, जीव व जड़ शाश्वत भिन्न हैं।"]],
  commentators:"Shankaracharya, Ramanujacharya and Madhvacharya anchor the three great streams; Nimbarka, Vallabha and Chaitanya's followers carry others.",
  commentatorsHi:"शङ्कर, रामानुज व मध्व तीन महान धाराओं के आधार हैं; निम्बार्क, वल्लभ आदि अन्य धाराएँ हैं।",
  path:"Liberation through realisation of one's true nature, aided by devotion and grace in its theistic streams.",
  pathHi:"आत्मस्वरूप के साक्षात्कार से मुक्ति; भक्ति-धाराओं में भक्ति व कृपा सहायक।",
  books:[["brahma-sutras","Badarayana's root text, complete in the Granthagar.","बादरायण का मूल ग्रन्थ, ग्रन्थागार में संपूर्ण।"],
         ["vedantasara","Sadananda's primer — all 227 sections, complete; the classic first book of Advaita.","सदानन्द की प्रवेश-पुस्तक — 227 खण्ड, संपूर्ण।"],
         ["vivekachudamani","Shankaracharya's crest-jewel of discrimination — 580 verses.","शङ्कराचार्य का विवेकचूडामणि — 580 श्लोक।"],
         ["ashtavakra-gita","Ashtavakra's dialogue with King Janaka — 298 verses.","अष्टावक्र-जनक संवाद — 298 श्लोक।"],
         ["avadhuta-gita","The avadhuta's song of non-duality — 271 verses.","अवधूत का अद्वैत-गीत — 271 श्लोक।"],
         ["ribhu-gita","Ribhu's teaching to Nidagha — the complete 50 adhyayas.","ऋभु का निदाघ को उपदेश — संपूर्ण 50 अध्याय।"],
         ["up-chandogya","The shruti foundation — Chandogya Upanishad, mantra by mantra.","श्रुति-आधार — छान्दोग्य उपनिषद्, मन्त्र-दर-मन्त्र।"],
         ["up-brihadaranyaka","Brihadaranyaka Upanishad, mantra by mantra.","बृहदारण्यक उपनिषद्, मन्त्र-दर-मन्त्र।"]],
  photo:["upanishads","Chandogya Upanishad manuscript — Vedanta's shruti foundation","छान्दोग्य उपनिषद् पाण्डुलिपि — वेदान्त का श्रुति-आधार"],
  keywords:"vedanta advaita shankaracharya ramanuja madhva brahman atman upanishad moksha वेदान्त अद्वैत मोक्ष"}
];
var DARSHANA_PAIRS=[
 ["All six","सभी छह",""],
 ["Logic & the Real","तर्क व यथार्थ","Nyaya · Vaisheshika"],
 ["Consciousness & Practice","चेतना व साधना","Samkhya · Yoga"],
 ["Duty & Liberation","कर्तव्य व मुक्ति","Mimamsa · Vedanta"]];
var COMPARE_SHORT={
 Nyaya:["4 pramanas — perception, inference, comparison, testimony","चार प्रमाण","Release through right knowledge","सम्यक् ज्ञान से अपवर्ग"],
 Vaisheshika:["2 pramanas — perception, inference","दो प्रमाण","Release through knowing the categories","पदार्थ-ज्ञान से मुक्ति"],
 Samkhya:["3 pramanas — perception, inference, testimony","तीन प्रमाण","Kaivalya — Purusha known apart from Prakriti","कैवल्य — पुरुष प्रकृति से अलग"],
 Yoga:["3 pramanas — perception, inference, scripture","तीन प्रमाण","Kaivalya through stilling the mind","मन-निरोध से कैवल्य"],
 Mimamsa:["5–6 pramanas, testimony foremost for dharma","5–6 प्रमाण","Fruit of dharma rightly performed","सम्यक् धर्म का फल"],
 Vedanta:["Shruti foremost for Brahman","श्रुति प्रधान","Moksha — Atman realised as Brahman","मोक्ष — आत्मा ही ब्रह्म"]};
var darQ="",darPair="All six",darSel=0,darExplored={}; 
window.dg911SelectDarshana=function(i,scroll){
 darSel=i;renderDarshana();
 if(scroll)setTimeout(function(){window.dg911ScrollTo("dg911DarDetail")},60);
};
window.dg911DarPair=function(p){darPair=p;renderDarshana()};
window.dg911DarClear=function(){darQ="";darPair="All six";renderDarshana()};
window.dg911DarExplored=function(i){
 var n=DARSHANA_DATA[i].name;darExplored[n]=!darExplored[n];renderDarshana();
};
window.dg911DarShare=function(i,btn){
 var d=DARSHANA_DATA[i];
 shareText(d.name+" Darshana",
  d.deva+" "+d.name+" Darshana ("+d.founder+", "+d.sutra+") — "+d.core+" Path to liberation: "+d.path+"\n— Divine Gurukul",btn);
};
function renderDarshana(){
 var host=$("#dg911Darshana");if(!host)return;
 var explored=DARSHANA_DATA.filter(function(d){return darExplored[d.name]}).length;
 var rootInGranth=DARSHANA_DATA.filter(function(d){
  return d.books.length&&typeof BOOKS!=="undefined"&&BOOKS.some(function(b){return b.id===d.books[0][0]});
 }).length;
 var q=fold(darQ.trim());
 var visible=DARSHANA_DATA.map(function(d,i){return {d:d,i:i}}).filter(function(x){
  if(darPair!=="All six"&&x.d.pair!==darPair)return false;
  if(!q)return true;
  var hay=fold(x.d.name+" "+x.d.deva+" "+x.d.founder+" "+x.d.sutra+" "+x.d.question+" "+x.d.core+" "+
   x.d.keywords+" "+x.d.concepts.map(function(c){return c[0]+" "+c[1]+" "+c[2]}).join(" "));
  return q.split(/\s+/).filter(Boolean).every(function(t){
   return termAlts(t).some(function(alt){return hayIncludes(hay,alt)});
  });
 });
 var d=DARSHANA_DATA[darSel];
 var photoHTML=d.photo&&typeof SITE_PHOTOS!=="undefined"&&SITE_PHOTOS[d.photo[0]]
  ?'<figure class="dg911Fig"><img loading="lazy" decoding="async" class="dg911Photo" src="'+SITE_PHOTOS[d.photo[0]].src+'" alt="'+esc(hi()?d.photo[2]:d.photo[1])+'" loading="lazy" decoding="async"><figcaption>'+esc(hi()?d.photo[2]:d.photo[1])+"</figcaption></figure>"
  :'<div class="dg911Plate" role="img" aria-label="'+esc(d.name+" — "+T("original photograph awaited","मूल तस्वीर प्रतीक्षित"))+'"><span class="dev" data-no-translate>'+d.deva+"</span><small>"
   +esc(T("Original photograph awaited — no authentic photograph of this school is shown rather than a lookalike.",
          "मूल तस्वीर प्रतीक्षित — मिलती-जुलती तस्वीर के स्थान पर कोई असत्य तस्वीर नहीं।"))+"</small></div>";
 var html='<p class="dg911Note" style="font-size:1.05rem">'+esc(T(
   "Six darshanas — six ways of seeing. Bharat did not demand one answer; it built six great schools and let them debate for two thousand years.",
   "छह दर्शन — देखने के छह मार्ग। भारत ने एक उत्तर नहीं माँगा; छह महान विद्यालय बनाए और दो हज़ार वर्ष शास्त्रार्थ चलने दिया।"))+"</p>"
  +'<div class="dg911Stats">'
  +'<div class="dg911Stat"><b>6</b><span>'+esc(T("Astika darshanas","आस्तिक दर्शन"))+"</span></div>"
  +'<div class="dg911Stat"><b>3</b><span>'+esc(T("Traditional pairings","पारम्परिक युग्म"))+"</span></div>"
  +'<div class="dg911Stat"><b>'+rootInGranth+" / 6</b><span>"+esc(T("Root texts in the Granthagar","ग्रन्थागार में मूल ग्रन्थ"))+"</span></div>"
  +'<div class="dg911Stat"><b>'+explored+" / 6</b><span>"+esc(T("Schools explored this visit","इस यात्रा में देखे विद्यालय"))+"</span></div></div>"
  +'<div class="dg911Progress" role="progressbar" aria-valuenow="'+explored+'" aria-valuemin="0" aria-valuemax="6" aria-label="'
  +esc(T("Darshanas explored","देखे गए दर्शन"))+'"><i style="width:'+(explored/6*100)+'%"></i></div>'
  +'<label class="sr-only" for="dg911DarSearch">'+esc(T("Search the six darshanas","छह दर्शन खोजें"))+"</label>"
  +'<input class="lightSearch" id="dg911DarSearch" type="search" autocomplete="off" value="'+esc(darQ)+'" placeholder="'
  +esc(T("Search — advaita, atom, inference, moksha, न्याय…","खोजें — advaita, atom, inference, moksha, न्याय…"))+'">'
  +'<div class="dg68Chips" role="group" aria-label="'+esc(T("Filter darshanas by traditional pairing","पारम्परिक युग्म से छाँटें"))+'">'
  +DARSHANA_PAIRS.map(function(p){
     var count=p[0]==="All six"?6:DARSHANA_DATA.filter(function(x){return x.pair===p[0]}).length;
     var label=p[0]==="All six"?T("All six","सभी छह"):p[2]+" · "+(hi()?p[1]:p[0]);
     return '<button type="button" class="dg68Chip'+(darPair===p[0]?" on":"")+'" aria-pressed="'+(darPair===p[0])
      +'" onclick="dg911DarPair(\''+p[0]+'\')">'+esc(label)+" ("+count+")</button>";
    }).join("")
  +((darQ||darPair!=="All six")?'<button type="button" class="dg68Chip" onclick="dg911DarClear()">✕ '+esc(T("Clear all","सब साफ़ करें"))+"</button>":"")
  +"</div>"
  +'<p class="dg911Note" role="status">'+visible.length+" / 6 "+esc(T("darshanas","दर्शन"))
  +(darQ.trim()?" "+esc(T("matching","मिले"))+" “"+esc(darQ.trim())+"”":"")
  +(darPair!=="All six"?" · "+esc(hi()?DARSHANA_PAIRS.filter(function(p){return p[0]===darPair})[0][1]:darPair):"")+"</p>"
  +(visible.length
    ?'<div class="dg911Cards">'+visible.map(function(x){
       var dd=x.d;
       return '<button type="button" class="dg911Card'+(darSel===x.i?" on":"")+'" aria-pressed="'+(darSel===x.i)
        +'" onclick="dg911SelectDarshana('+x.i+',true)" aria-label="'+esc(T("Explore ","देखें ")+dd.name+" darshana")+'">'
        +'<span class="dev" style="font-size:1.9rem;color:var(--saffron)" data-no-translate>'+dd.deva+"</span>"
        +(darExplored[dd.name]?'<span aria-hidden="true" style="float:right;background:var(--gold);color:#241505;border-radius:50%;width:28px;height:28px;display:grid;place-items:center;font-weight:700">✓</span>':"")
        +"<h3>"+esc(dd.name)+'</h3><p style="text-transform:uppercase;letter-spacing:.08em;font-size:.75rem;font-weight:700">'
        +esc(hi()?dd.founderHi:dd.founder)+'</p><p style="font-family:Cormorant Garamond,serif;font-size:1.15rem;font-style:italic">'
        +esc(hi()?dd.questionHi:dd.question)+"</p><p>"+esc(hi()?dd.pairHi:dd.pair)+" · "+esc(dd.sutra)+"</p></button>";
      }).join("")+"</div>"
    :'<div class="dg911Card" style="text-align:center"><p class="dev" style="font-size:2rem;color:var(--saffron);margin:0">दर्शनम्</p><h3>'
     +esc(T("No darshana matches","कोई दर्शन नहीं मिला"))+" “"+esc(darQ.trim())+"”</h3><p>"
     +esc(T("Try a school (Nyaya, Vedanta), a founder (Kapila, Patanjali), a concept (pramana, purusha, moksha) or “न्याय”.",
            "विद्यालय (न्याय, वेदान्त), संस्थापक (कपिल, पतञ्जलि), अवधारणा (प्रमाण, पुरुष, मोक्ष) या “न्याय” आज़माएँ।"))
     +'</p><button type="button" class="tab" onclick="dg911DarClear()">'+esc(T("Show All Six","सभी छह दिखाएँ"))+"</button></div>")
  +'<article class="dg911Detail" id="dg911DarDetail" aria-live="polite">'
  +'<nav class="dg911Crumb" aria-label="Breadcrumb"><button type="button" onclick="location.hash=\'#top\'">'
  +esc(T("Home","मुख्य"))+'</button><span aria-hidden="true">›</span><button type="button" onclick="dg911ScrollTo(\'dg911DarSearch\')">'
  +esc(T("Darshana","दर्शन"))+'</button><span aria-hidden="true">›</span><b>'+esc(d.name)+"</b></nav>"
  +photoHTML
  +'<p class="dev" style="font-size:1.9rem;color:var(--saffron);margin:0" data-no-translate>'+d.deva+"</p>"
  +"<h3>"+esc(d.name)+"</h3>"
  +'<p style="text-transform:uppercase;letter-spacing:.08em;font-size:.78rem;font-weight:700;color:var(--muted)">'
  +esc(hi()?d.founderHi:d.founder)+" · "+esc(d.sutra)+" · "+esc(hi()?d.pairHi:d.pair)+"</p>"
  +'<p class="dg911Question">“'+esc(hi()?d.questionHi:d.question)+'”</p>'
  +'<p style="line-height:1.75;font-size:1.05rem">'+esc(hi()?d.coreHi:d.core)+"</p>"
  +'<div class="dg911Practice"><span class="tag" style="color:var(--saffron)">'
  +esc(T("Pramanas — how this school knows","प्रमाण — यह विद्यालय कैसे जानता है"))
  +'</span><p style="margin:6px 0 0">'+esc(hi()?d.pramanasHi:d.pramanas)+"</p></div>"
  +'<h4 class="dg911GroupHead">'+esc(T("Key Concepts","मुख्य अवधारणाएँ"))+"</h4>"
  +'<div class="dg911Concepts">'+d.concepts.map(function(c){
     return '<div class="dg911Concept"><b>'+esc(c[0])+' <span class="dev" style="color:var(--saffron)" data-no-translate>'+c[1]+"</span></b><p>"+esc(hi()?c[3]:c[2])+"</p></div>";
    }).join("")+"</div>"
  +'<p style="line-height:1.7"><span class="tag" style="color:var(--saffron)">'
  +esc(T("Great commentators","महान टीकाकार"))+"</span><br>"+esc(hi()?d.commentatorsHi:d.commentators)+"</p>"
  +'<div class="dg911Practice"><span class="tag" style="color:var(--saffron)">'
  +esc(T("Path to liberation","मुक्ति का मार्ग"))+'</span><p style="margin:6px 0 0">'+esc(hi()?d.pathHi:d.path)+"</p></div>"
  +'<h4 class="dg911GroupHead">'+esc(T("Read in the Granthagar","ग्रन्थागार में पढ़ें"))+'</h4><ul style="padding-left:18px">'
  +d.books.map(function(b){return bookLinkHTML(b[0],hi()?b[2]:b[1])}).join("")+"</ul>"
  +'<div class="btnRow"><button type="button" class="'+(darExplored[d.name]?"tab on":"cta")+'" aria-pressed="'+!!darExplored[d.name]
  +'" onclick="dg911DarExplored('+darSel+')">'
  +esc(darExplored[d.name]?T("✓ Explored — tap to undo","✓ देखा — हटाने के लिए छुएँ"):T("Mark as Explored","देखा हुआ चिह्नित करें"))
  +'</button><button type="button" class="tab" onclick="dg911DarShare('+darSel+',this)">↗ '
  +esc(T("Share","साझा करें"))+"</button>"
  +'<span style="margin-left:auto;display:flex;gap:8px"><button type="button" class="tab" onclick="dg911SelectDarshana('
  +((darSel+5)%6)+',true)" aria-label="'+esc(T("Previous darshana: ","पिछला दर्शन: ")+DARSHANA_DATA[(darSel+5)%6].name)+'">← '
  +esc(T("Prev","पिछला"))+'</button><button type="button" class="tab" onclick="dg911SelectDarshana('
  +((darSel+1)%6)+',true)" aria-label="'+esc(T("Next darshana: ","अगला दर्शन: ")+DARSHANA_DATA[(darSel+1)%6].name)+'">'
  +esc(T("Next","अगला"))+" →</button></span></div>"
  +'<p class="dg911Note" role="status">'+esc(d.name)+" · "+(darSel+1)+" / 6 · "+explored+" / 6 "
  +esc(T("explored this visit","इस यात्रा में देखे"))+"</p></article>"
  +'<h3 class="dg68Head" style="text-align:center">'+esc(T("The Six at a Glance","छहों एक दृष्टि में"))
  +' <span class="dev" style="color:var(--saffron)" data-no-translate>तुलना</span></h3>'
  +'<p class="dg911Note" style="text-align:center">'+esc(T(
    "One table, six answers — root text, means of knowledge, and the goal each school seeks.",
    "एक तालिका, छह उत्तर — मूल ग्रन्थ, ज्ञान के साधन, और प्रत्येक विद्यालय का लक्ष्य।"))+"</p>"
  +'<div class="dg911Compare">'+DARSHANA_DATA.map(function(x,i){
     var s=COMPARE_SHORT[x.name];
     return '<button type="button" class="dg911CompareRow'+(darSel===i?" on":"")+'" onclick="dg911SelectDarshana('+i+',true)" aria-label="'
      +esc(T("Compare row — open ","तुलना पंक्ति — खोलें ")+x.name)+'">'
      +'<span><span class="dev" style="color:var(--saffron)" data-no-translate>'+x.deva+"</span> <b>"+esc(x.name)+"</b>"
      +(darExplored[x.name]?" ✓":"")+"</span>"
      +"<span><small>"+esc(T("Root text · Pramanas","मूल ग्रन्थ · प्रमाण"))+"</small>"+esc(x.sutra)+" — "+esc(hi()?s[1]:s[0])+"</span>"
      +"<span><small>"+esc(T("Goal","लक्ष्य"))+"</small>"+esc(hi()?s[3]:s[2])+"</span></button>";
    }).join("")+"</div>"
  +'<h3 class="dg68Head" style="text-align:center">'+esc(T("Words Every Darshana Shares","हर दर्शन के साझा शब्द"))
  +' <span class="dev" style="color:var(--saffron)" data-no-translate>तत्त्व</span></h3>'
  +'<div class="dg911Cards">'+[
     ["Atman","आत्मा","The Self — pure consciousness, witness of body and mind.","आत्मा — शुद्ध चेतना, शरीर-मन का साक्षी।"],
     ["Brahman","ब्रह्म","The Absolute — Satyam Jnanam Anantam: Truth, Knowledge, Infinity.","परम सत्य — सत्यं ज्ञानमनन्तं ब्रह्म।"],
     ["Karma","कर्म","Action and its fruit — every deed plants a seed.","कर्म व उसका फल — हर कर्म बीज बोता है।"],
     ["Samsara","संसार","The wheel of birth and death, turned by ignorance and desire.","जन्म-मरण का चक्र, अज्ञान व इच्छा से घूमता।"],
     ["Dharma","धर्म","That which upholds — duty, order and righteousness.","जो धारण करे — कर्तव्य, व्यवस्था, धर्म।"],
     ["Moksha","मोक्ष","Liberation — freedom from samsara, the final purushartha.","मोक्ष — संसार से मुक्ति, परम पुरुषार्थ।"]
    ].map(function(c){
     return '<article class="dg911Card" style="text-align:center"><p class="dev" style="font-size:1.6rem;color:var(--saffron);margin:0" data-no-translate>'+c[1]+"</p><h3>"+c[0]+"</h3><p>"+esc(hi()?c[3]:c[2])+"</p></article>";
    }).join("")+"</div>";
 host.innerHTML=html;
 var input=$("#dg911DarSearch");
 if(input)input.addEventListener("input",function(){
  darQ=input.value;var pos=input.selectionStart;renderDarshana();
  var again=$("#dg911DarSearch");
  if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}
 });
}
var KALA_DATA=[["Gita", "गीत", "Music", "Singing — the art of vocal music, raga and tala"], ["Vadya", "वाद्य", "Music", "Playing musical instruments"], ["Nritya", "नृत्य", "Dance", "Dance — expression through rhythm and gesture"], ["Natya", "नाट्य", "Dance", "Drama and theatre, the fifth Veda of Bharata"], ["Alekhya", "आलेख्य", "Visual Arts", "Painting and drawing"], ["Visheshaka-chhedya", "विशेषकच्छेद्य", "Visual Arts", "Decorative forehead and body painting"], ["Tandula-kusuma-bali-vikara", "तण्डुलकुसुमबलिविकार", "Visual Arts", "Arranging rice and flowers in auspicious designs (rangoli)"], ["Pushpastarana", "पुष्पास्तरण", "Nature", "Preparing beds and seats of flowers"], ["Dashana-vasananga-raga", "दशनवसनाङ्गराग", "Adornment", "Colouring teeth, garments, and body with cosmetics"], ["Mani-bhumika-karma", "मणिभूमिकाकर्म", "Crafts", "Inlaying gems into floors and surfaces"], ["Shayana-rachana", "शयनरचना", "Home Arts", "Arranging beds and resting places"], ["Udaka-vadya", "उदकवाद्य", "Music", "Making music with water-filled vessels (jala-tarang)"], ["Udaka-ghata", "उदकघात", "Nature", "Striking and splashing water in play and sport"], ["Chitra-yoga", "चित्रयोग", "Visual Arts", "Applying colours and pigments; picture-making"], ["Malya-grathana-vikalpa", "माल्यग्रथनविकल्प", "Adornment", "Garland-making in varied designs"], ["Shekhara-apida-yojana", "शेखरापीडयोजना", "Adornment", "Arranging crests and garlands in the hair"], ["Nepathya-prayoga", "नेपथ्यप्रयोग", "Adornment", "Costuming and dressing for stage and occasion"], ["Karnapatra-bhanga", "कर्णपत्रभङ्ग", "Adornment", "Designing ear ornaments from leaves and materials"], ["Sugandha-yukti", "सुगन्धयुक्ति", "Crafts", "Perfumery — blending fragrances and incense"], ["Bhushana-yojana", "भूषणयोजना", "Adornment", "Wearing and arranging jewellery"], ["Aindra-jala", "ऐन्द्रजाल", "Performance", "Magic, illusion, and sleight of hand"], ["Kauchumara", "कौचुमार", "Crafts", "Making the body appear deformed or transformed for performance"], ["Hasta-laghava", "हस्तलाघव", "Performance", "Dexterity of hand — juggling and manual skill"], ["Chitra-shakapa-pupa-bhakshya-vikara-kriya", "चित्रशाकापूपभक्ष्यविकारक्रिया", "Culinary", "Preparing varied vegetables, cakes, and delicacies"], ["Panaka-rasa-raga-asava-yojana", "पानकरसरागासवयोजना", "Culinary", "Preparing drinks, juices, and fermented beverages"], ["Suchi-vaya-karma", "सूचीवायकर्म", "Crafts", "Needlework, sewing, and weaving"], ["Sutra-krida", "सूत्रक्रीडा", "Games", "Games with thread and string figures"], ["Vina-damaruka-vadya", "वीणाडमरुकवाद्य", "Music", "Playing the vina and damaru drum"], ["Prahelika", "प्रहेलिका", "Intellectual", "Riddles and enigmatic questions"], ["Pratimala", "प्रतिमाला", "Intellectual", "Verse-capping games — completing another's verse"], ["Durvachaka-yoga", "दुर्वाचकयोग", "Intellectual", "Composing and reciting difficult verses"], ["Pustaka-vachana", "पुस्तकवाचन", "Literature", "Reading and reciting books aloud"], ["Natika-akhyayika-darshana", "नाटिकाख्यायिकादर्शन", "Literature", "Enacting plays and narrating tales"], ["Kavya-samasya-purana", "काव्यसमस्यापूरण", "Literature", "Completing a given line into a full poem"], ["Pattika-vetra-vana-vikalpa", "पट्टिकावेत्रवनविकल्प", "Crafts", "Making shields, cane-work, and woven goods"], ["Tarku-karma", "तर्कुकर्म", "Crafts", "Spinning thread on the spindle"], ["Takshana", "तक्षण", "Crafts", "Carpentry and woodwork"], ["Vastu-vidya", "वास्तुविद्या", "Architecture", "Architecture and building science (Vastu Shastra)"], ["Rupya-ratna-pariksha", "रूप्यरत्नपरीक्षा", "Knowledge", "Testing silver, gems, and precious stones"], ["Dhatu-vada", "धातुवाद", "Knowledge", "Metallurgy and alchemy of metals"], ["Mani-raga-ajnana", "मणिरागज्ञान", "Knowledge", "Knowledge of gem colours and their qualities"], ["Akara-jnana", "आकरज्ञान", "Knowledge", "Knowledge of mines and mineral sources"], ["Vrikshayurveda-yoga", "वृक्षायुर्वेदयोग", "Nature", "Care and healing of trees and plants"], ["Mesha-kukkuta-lavaka-yuddha-vidhi", "मेषकुक्कुटलावकयुद्धविधि", "Games", "Training animals for traditional contests"], ["Shuka-sarika-pralapana", "शुकसारिकाप्रलापन", "Nature", "Teaching parrots and mynas to speak"], ["Utsadana", "उत्सादन", "Wellness", "Massage and anointing the body"], ["Kesha-marjana-kaushala", "केशमार्जनकौशल", "Adornment", "Hair care, dressing, and styling"], ["Akshara-mushtika-kathana", "अक्षरमुष्टिकाकथन", "Communication", "Communicating by finger-signs and coded letters"], ["Mlecchita-vikalpa", "म्लेच्छितविकल्प", "Communication", "Secret codes and cipher writing"], ["Desha-bhasha-jnana", "देशभाषाज्ञान", "Communication", "Knowledge of regional languages and dialects"], ["Pushpa-shakatika-nimitta-jnana", "पुष्पशकटिकानिमित्तज्ञान", "Knowledge", "Omens and signs from flowers and carts"], ["Yantra-matrika", "यन्त्रमातृका", "Knowledge", "Mechanics — making machines and devices"], ["Dharana-matrika", "धारणमातृका", "Intellectual", "Memory arts — holding and recalling much"], ["Sampathya", "सम्पाठ्य", "Literature", "Reciting in chorus; responsive recitation"], ["Manasi-kavya-kriya", "मानसीकाव्यक्रिया", "Literature", "Composing poetry mentally, without writing"], ["Abhidhana-kosha-chhanda-jnana", "अभिधानकोशच्छन्दोज्ञान", "Literature", "Lexicons, synonyms, and metres of poetry"], ["Kriya-vikalpa", "क्रियाविकल्प", "Literature", "Poetic devices and figures of speech"], ["Chhalitaka-yoga", "छलितकयोग", "Performance", "Disguise and impersonation"], ["Vastra-gopana", "वस्त्रगोपन", "Adornment", "Draping and concealing with garments artfully"], ["Dyuta-vishesha", "द्यूतविशेष", "Games", "Games of dice and chance"], ["Akarsha-krida", "आकर्षक्रीडा", "Games", "Board games of attraction and strategy"], ["Balaka-kridanaka", "बालकक्रीडनक", "Games", "Children's games and toys"], ["Vainayiki-vidya", "वैनयिकीविद्या", "Knowledge", "Discipline, conduct, and training in manners"], ["Vaijayiki-vidya", "वैजायिकीविद्या", "Knowledge", "The science of victory — strategy and statecraft"]];
var KALA_HINDI={
 Gita:"गीत गायन संगीत gana",Vadya:"वाद्य बाजा संगीत",Nritya:"नृत्य नाच डांस",Natya:"नाट्य नाटक रंगमंच",
 Alekhya:"आलेख्य चित्रकला पेंटिंग","Sugandha-yukti":"सुगन्ध इत्र खुशबू",Takshana:"तक्षण बढ़ई लकड़ी",
 "Vastu-vidya":"वास्तु भवन","Dharana-matrika":"धारण स्मरण याददाश्त",Prahelika:"प्रहेलिका पहेली",
 "Dyuta-vishesha":"द्यूत पासा जुआ","Akarsha-krida":"आकर्ष बोर्ड खेल शतरंज","Balaka-kridanaka":"बालक खिलौने खेल",
 "Suchi-vaya-karma":"सूची सिलाई बुनाई","Pustaka-vachana":"पुस्तक पढ़ना पाठ","Desha-bhasha-jnana":"देशभाषा भाषा बोली",
 "Vrikshayurveda-yoga":"वृक्षायुर्वेद पेड़ पौधे बागवानी",Utsadana:"उत्सादन मालिश","Yantra-matrika":"यन्त्र मशीन",
 "Vaijayiki-vidya":"वैजायिकी विजय रणनीति","Chitra-shakapa-pupa-bhakshya-vikara-kriya":"भक्ष्य खाना पकवान रसोई"};

var KALA_PHOTO={
 "Vadya":["veena","Veena — the instrument of Vadya","वीणा — वाद्य कला का यन्त्र"],
 "Nritya":["ghungroo","Ghungroo — dancer's ankle bells","घुँघरू — नर्तक के पायल-घंटियाँ"],
 "Alekhya":["miniature","Ganesha miniature painting — Alekhya","गणेश लघुचित्र — आलेख्य"],
 "Visheshaka-chhedya":["none","Mehndi — decorative body painting","मेहंदी — शरीर-सज्जा चित्रण"],
 "Tandula-kusuma-bali-vikara":["rangoli","Rangoli — rice and flower design","रंगोली — चावल-पुष्प डिज़ाइन"],
 "Pushpastarana":["garden","A bed of flowers","फूलों की क्यारी"],
 "Chitra-yoga":["kalamkari","Kalamkari painting — colours and pigments","कलमकारी चित्र — रंग व वर्णक"],
 "Malya-grathana-vikalpa":["garland","Floral garlands — Malya-grathana","पुष्प-मालाएँ — माल्यग्रथन"],
 "Nepathya-prayoga":["textile","Paithani saree border — costume art","पैठणी साड़ी किनारा — वेशभूषा कला"],
 "Sugandha-yukti":["attar","Attar perfume bottles — Sugandha-yukti","इत्र की शीशियाँ — सुगन्धयुक्ति"],
 "Chitra-shakapa-pupa-bhakshya-vikara-kriya":["thali","A plate of Indian food — the culinary kala","भारतीय भोजन की थाली — पाक कला"],
 "Suchi-vaya-karma":["sewing","Needle and thread — Suchi-vaya-karma","सुई-धागा — सूचीवायकर्म"],
 "Pustaka-vachana":["manuscript","Palm-leaf manuscript — Pustaka-vachana","ताड़पत्र पाण्डुलिपि — पुस्तकवाचन"],
 "Pattika-vetra-vana-vikalpa":["loom","Handloom weaving setup — woven goods","हथकरघा — बुनी वस्तुएँ"],
 "Takshana":["carpentry","Woodworking tools on timber — Takshana","लकड़ी पर बढ़ई औज़ार — तक्षण"],
 "Vastu-vidya":["temple","Martand Sun Temple ruins — Vastu-vidya in stone","मार्तण्ड सूर्य मन्दिर अवशेष — पत्थर में वास्तुविद्या"],
 "Rupya-ratna-pariksha":["gemstones","Uncut gemstones — Rupya-ratna-pariksha","अनकटे रत्न — रूप्यरत्नपरीक्षा"],
 "Dhatu-vada":["forge","Blacksmith's tools — Dhatu-vada, metallurgy","लोहार के औज़ार — धातुवाद"],
 "Akara-jnana":["mining","A mine tunnel — Akara-jnana","खदान सुरंग — आकरज्ञान"],
 "Vrikshayurveda-yoga":["herb-garden","Ayurvedic herb garden — care of trees and plants","आयुर्वेदिक औषधि-वाटिका — वृक्ष-वनस्पति सेवा"],
 "Yantra-matrika":["armillary","Jantar Mantar, Jaipur — instruments of Indian science","जन्तर मन्तर, जयपुर — भारतीय विज्ञान यन्त्र"],
 "Akarsha-krida":["chess","Chess board with pieces — board-game kala","शतरंज बोर्ड — बोर्ड-खेल कला"],
 "Vaijayiki-vidya":["arthashastra","Arthashastra manuscript — strategy and statecraft","अर्थशास्त्र पाण्डुलिपि — रणनीति व राज्यशास्त्र"]};
var kalaQ="",kalaCat="All",kalaOpen=-1;
window.dg911KalaCat=function(c){kalaCat=c;renderKalas()};
window.dg911KalaClear=function(){kalaQ="";kalaCat="All";renderKalas()};
window.dg911OpenKala=function(i,scroll){
 kalaOpen=kalaOpen===i&&!scroll?-1:i;
 renderKalas();
 if(scroll)setTimeout(function(){window.dg911ScrollTo("dg911KalaDetail")},60);
};
function kalaPhotoHTML(k,big){
 var p=KALA_PHOTO[k[0]];
 if(p&&typeof SITE_PHOTOS!=="undefined"&&SITE_PHOTOS[p[0]])
  return '<figure class="dg911Fig"><img loading="lazy" decoding="async" class="dg911Photo"'+(big?' style="height:240px"':"")+' src="'+SITE_PHOTOS[p[0]].src
   +'" alt="'+esc(hi()?p[2]:p[1])+'" loading="lazy" decoding="async"><figcaption>'+esc(hi()?p[2]:p[1])+"</figcaption></figure>";
 return '<div class="dg911Plate" role="img" aria-label="'+esc(k[0]+" — "+T("original photograph awaited","मूल तस्वीर प्रतीक्षित"))
  +'"><span class="dev" data-no-translate>'+k[1]+"</span><small>"
  +esc(T("Original photograph awaited","मूल तस्वीर प्रतीक्षित"))+"</small></div>";
}

/* Detailed 64 Kalas (Sachait, 2026-12-16): per-kala EN/HI detail. Lists of the 64 differ between texts; this follows the Kama Sutra enumeration already used in KALA_DATA. */
var KALA_DETAIL=[["गायन — राग और ताल के साथ कंठ-संगीत की कला।", "Voice training, raga, tala, shruti and bhava — singing with correct pitch, rhythm and feeling.", "स्वर-साधना, राग, ताल, श्रुति और भाव — सही सुर, लय और भाव के साथ गायन।", "Hindustani and Carnatic vocal music, bhajan, kirtan and film/playback singing all grow from this root.", "हिन्दुस्तानी व कर्नाटक गायन, भजन, कीर्तन और पार्श्व-गायन सब इसी मूल से निकले हैं।"], ["वाद्य बजाने की कला।", "String, wind, percussion and solid instruments — veena, flute, mridangam, manjira and their tuning and fingering.", "तार, सुषिर, अवनद्ध व घन वाद्य — वीणा, बाँसुरी, मृदंग, मंजीरा, उनकी तान और उँगली-चालन।", "Every concert, recording studio and orchestra still rests on instrumental mastery.", "हर संगीत-सभा, रिकॉर्डिंग स्टूडियो और वाद्य-वृंद आज भी वाद्य-निपुणता पर टिका है।"], ["नृत्य — लय और मुद्रा से भाव की अभिव्यक्ति।", "Footwork, mudras, abhinaya, rhythm and expression of rasa through the whole body.", "पद-चालन, मुद्राएँ, अभिनय, लय और पूरे शरीर से रस की अभिव्यक्ति।", "Bharatanatyam, Kathak, Odissi and other classical forms carry this kala worldwide.", "भरतनाट्यम, कथक, ओडिसी आदि शास्त्रीय नृत्य इस कला को विश्व भर में ले जाते हैं।"], ["नाट्य — नाटक और रंगमंच, भरत का पंचम वेद।", "Acting, dialogue, stagecraft, costume, make-up and direction of a complete play.", "अभिनय, संवाद, मंच-सज्जा, वेशभूषा, रूप-सज्जा और पूर्ण नाटक का निर्देशन।", "Theatre, cinema and web series are its modern heirs.", "रंगमंच, सिनेमा और वेब-शृंखलाएँ इसके आधुनिक उत्तराधिकारी हैं।"], ["आलेख्य — चित्रकला और रेखांकन।", "Line, colour, proportion, shading and composition on wall, cloth, paper or palm leaf.", "भित्ति, वस्त्र, काग़ज़ या ताड़पत्र पर रेखा, रंग, अनुपात, छाया और संयोजन।", "Miniature, Madhubani, Warli and modern illustration continue this lineage.", "लघुचित्र, मधुबनी, वारली और आधुनिक चित्रण इसी परंपरा को आगे बढ़ाते हैं।"], ["विशेषकच्छेद्य — माथे व शरीर पर सज्जा-चित्रण।", "Tilak and decorative marks on forehead and body, drawn with sandal, kumkum and pigments.", "चंदन, कुमकुम व रंगों से माथे और शरीर पर तिलक व सज्जा-चिह्न बनाना।", "Mehndi, tilak and festive body decoration keep it alive in daily life.", "मेहंदी, तिलक और उत्सवों की शरीर-सज्जा इसे रोज़ के जीवन में जीवित रखती है।"], ["तण्डुलकुसुमबलिविकार — चावल व फूलों से मंगल-आकृतियाँ (रंगोली)।", "Arranging rice, flour and flowers into auspicious floor designs for worship and welcome.", "पूजा व स्वागत हेतु चावल, आटे और फूलों से भूमि पर मंगल-आकृतियाँ बनाना।", "Rangoli, kolam and alpana at doorsteps and festivals are this kala today.", "द्वार व उत्सवों पर रंगोली, कोलम और अल्पना आज यही कला है।"], ["पुष्पास्तरण — फूलों की शय्या व आसन सजाना।", "Spreading petals and arranging flower beds, seats and resting places.", "पंखुड़ियाँ बिछाना और फूलों की शय्या, आसन व विश्राम-स्थान सजाना।", "Floral decoration for weddings, temples and events descends from it.", "विवाह, मंदिर व आयोजनों की पुष्प-सज्जा इसी से आई है।"], ["दशनवसनाङ्गराग — दाँत, वस्त्र व शरीर रंगना।", "Colouring teeth, garments and body — dyes, cosmetics and care of appearance.", "दाँत, वस्त्र व शरीर को रंगना — रंग, प्रसाधन और रूप की देखभाल।", "Textile dyeing, cosmetics and personal grooming are its modern forms.", "वस्त्र-रंगाई, प्रसाधन-सामग्री और व्यक्तिगत साज-सज्जा इसके आधुनिक रूप हैं।"], ["मणिभूमिकाकर्म — भूमि व सतहों में रत्न जड़ना।", "Inlaying gems and coloured stones into floors, walls and objects.", "फ़र्श, दीवारों व वस्तुओं में रत्न व रंगीन पत्थर जड़ना।", "Pietra dura inlay, as in the Taj Mahal and Rajasthani craft, is this art.", "ताजमहल व राजस्थानी शिल्प की पच्चीकारी यही कला है।"], ["शयनरचना — शय्या व विश्राम-स्थान सजाना।", "Arranging beds, cushions and resting places for comfort and beauty.", "सुख व सौंदर्य हेतु शय्या, गद्दे-तकिए व विश्राम-स्थान सजाना।", "Interior design and hospitality still practise this quiet art.", "आंतरिक सज्जा और आतिथ्य-सेवा आज भी इस शांत कला का अभ्यास करते हैं।"], ["उदकवाद्य — जल-भरे पात्रों से संगीत (जलतरंग)।", "Playing tuned water-filled bowls with sticks to produce melody.", "सुर में मिलाए जल-भरे कटोरों को छड़ियों से बजाकर धुन निकालना।", "Jala-tarang remains a rare, delicate concert instrument.", "जलतरंग आज भी दुर्लभ, कोमल संगीत-वाद्य है।"], ["उदकघात — जल में खेल व क्रीड़ा।", "Striking, splashing and playing in water — swimming sports and water games.", "जल को मारना, छींटे उड़ाना व जल-क्रीड़ा — तैराकी व जल-खेल।", "Swimming and water sports are its living form.", "तैराकी और जल-खेल इसका जीवित रूप हैं।"], ["चित्रयोग — रंग व वर्णक लगाना; चित्र बनाना।", "Preparing pigments and applying colour — the material craft behind painting.", "वर्णक तैयार करना व रंग लगाना — चित्रकला के पीछे का सामग्री-शिल्प।", "Natural-pigment painting and mural restoration use this knowledge.", "प्राकृतिक वर्णकों की चित्रकला व भित्तिचित्र-पुनरुद्धार में यह ज्ञान काम आता है।"], ["माल्यग्रथनविकल्प — विविध डिज़ाइन में माला गूँथना।", "Stringing garlands of flowers in many patterns for deity, guest and celebration.", "देव, अतिथि व उत्सव हेतु अनेक आकृतियों में पुष्प-मालाएँ गूँथना।", "Temple and wedding garland-making is a daily livelihood art.", "मंदिर व विवाह की माला-गूँथना आज भी रोज़ी का शिल्प है।"], ["शेखरापीडयोजना — केशों में मुकुट व माला सजाना।", "Arranging crests, flowers and garlands in the hair.", "केशों में शिखा-मुकुट, फूल व मालाएँ सजाना।", "Bridal hair styling and classical-dance coiffure continue it.", "वधू-केशसज्जा व शास्त्रीय नृत्य की केश-रचना इसे आगे बढ़ाती है।"], ["नेपथ्यप्रयोग — मंच व अवसर हेतु वेशभूषा।", "Costuming and dressing appropriately for stage, role and occasion.", "मंच, भूमिका व अवसर के अनुरूप वेशभूषा धारण करना।", "Costume design for theatre, dance and film is this kala.", "रंगमंच, नृत्य व फ़िल्म की वेशभूषा-रचना यही कला है।"], ["कर्णपत्रभङ्ग — पत्तों व सामग्री से कर्णाभूषण बनाना।", "Designing ear ornaments from leaves, ivory and other materials.", "पत्तों, हाथीदाँत व अन्य सामग्री से कर्णाभूषण बनाना।", "Jewellery design begins in such small, inventive ornament craft.", "आभूषण-रचना ऐसे ही छोटे, आविष्कारशील अलंकार-शिल्प से शुरू होती है।"], ["सुगन्धयुक्ति — इत्र व धूप का मिश्रण।", "Blending perfumes, attars, incense and scented oils from flowers and woods.", "फूलों व लकड़ियों से इत्र, अत्तर, धूप व सुगंधित तेल मिलाना।", "Kannauj attar and incense-making preserve this craft.", "कन्नौज का इत्र व अगरबत्ती-निर्माण इस शिल्प को बचाए है।"], ["भूषणयोजना — आभूषण पहनना व सजाना।", "Choosing, wearing and arranging jewellery with taste and occasion.", "रुचि व अवसर के अनुसार आभूषण चुनना, पहनना व सजाना।", "Styling and jewellery presentation are its modern face.", "स्टाइलिंग व आभूषण-प्रस्तुति इसका आधुनिक रूप है।"], ["ऐन्द्रजाल — जादू, माया व हाथ की सफ़ाई।", "Magic, illusion and sleight of hand performed for wonder.", "आश्चर्य हेतु जादू, माया व हाथ की सफ़ाई का प्रदर्शन।", "Stage magic and mentalism descend from this art.", "मंच-जादू व मानसिक-प्रदर्शन इसी कला से आए हैं।"], ["कौचुमार — प्रदर्शन हेतु शरीर-रूप बदलना।", "Making the body appear deformed or transformed for performance and disguise.", "प्रदर्शन व वेश बदलने हेतु शरीर को विकृत या परिवर्तित दिखाना।", "Character make-up and prosthetics in cinema carry it forward.", "सिनेमा का चरित्र-रूप व कृत्रिम अंग-सज्जा इसे आगे ले जाते हैं।"], ["हस्तलाघव — हाथ की निपुणता, करतब।", "Dexterity of hand — juggling, balancing and manual skill.", "हाथ की निपुणता — करतब, संतुलन व हस्त-कौशल।", "Circus arts, juggling and fine manual crafts rest on it.", "सर्कस-कला, करतब व सूक्ष्म हस्त-शिल्प इसी पर टिके हैं।"], ["चित्रशाकापूपभक्ष्यविकारक्रिया — विविध शाक, पूप व पकवान बनाना।", "Preparing varied vegetables, cakes, breads and delicacies — the culinary art.", "विविध शाक, केक, रोटी व पकवान बनाना — पाक-कला।", "Indian regional cuisines and professional cookery are its heirs.", "भारतीय क्षेत्रीय व्यंजन व व्यावसायिक पाक-कला इसके उत्तराधिकारी हैं।"], ["पानकरसरागासवयोजना — पेय, रस व आसव बनाना।", "Preparing drinks, juices, sherbets and fermented beverages.", "पेय, रस, शरबत व आसव तैयार करना।", "Sherbets, juices and traditional fermented drinks continue it.", "शरबत, रस व पारंपरिक आसव-पेय इसे जारी रखते हैं।"], ["सूचीवायकर्म — सिलाई व बुनाई।", "Needlework, sewing, embroidery and weaving of cloth.", "सुई का काम, सिलाई, कढ़ाई व वस्त्र बुनना।", "Handloom weaving and embroidery traditions are this kala.", "हथकरघा बुनाई व कढ़ाई परंपराएँ यही कला हैं।"], ["सूत्रक्रीडा — धागे के खेल व आकृतियाँ।", "Games with thread and string figures made between the fingers.", "उँगलियों के बीच धागे से आकृतियाँ बनाने के खेल।", "String games survive as children's play across the world.", "धागे के खेल विश्व भर में बच्चों के खेल के रूप में जीवित हैं।"], ["वीणाडमरुकवाद्य — वीणा व डमरू बजाना।", "Playing the veena and the damaru drum with mastery.", "निपुणता से वीणा व डमरू बजाना।", "Veena remains central to Carnatic music; damaru to Shaiva tradition.", "वीणा कर्नाटक संगीत का केंद्र है; डमरू शैव परंपरा का।"], ["प्रहेलिका — पहेलियाँ व गूढ़ प्रश्न।", "Riddles and enigmatic questions that test wit.", "बुद्धि परखने वाली पहेलियाँ व गूढ़ प्रश्न।", "Puzzles, quizzes and riddle traditions keep it alive.", "पहेली, प्रश्नोत्तरी व बुझौवल परंपराएँ इसे जीवित रखती हैं।"], ["प्रतिमाला — श्लोक-पूर्ति का खेल।", "Verse-capping — completing or answering another's verse in kind.", "दूसरे के श्लोक को पूरा करना या उसी छंद में उत्तर देना।", "Antakshari and poetic duels are its popular descendants.", "अंताक्षरी व कवि-दंगल इसके लोकप्रिय वंशज हैं।"], ["दुर्वाचकयोग — कठिन श्लोक रचना व पाठ।", "Composing and reciting difficult, tongue-testing verses.", "कठिन, जिह्वा-परीक्षक श्लोक रचना व पाठ करना।", "Tongue-twisters and virtuoso recitation preserve the skill.", "जीभ-मरोड़ व निपुण पाठ इस कौशल को बचाए हैं।"], ["पुस्तकवाचन — पुस्तकें पढ़ना व सुनाना।", "Reading and reciting books aloud with clarity and expression.", "स्पष्टता व भाव से पुस्तकें पढ़ना व सुनाना।", "Audiobooks, storytelling and public reading continue it.", "ऑडियोबुक, कथा-वाचन व सार्वजनिक पाठ इसे जारी रखते हैं।"], ["नाटिकाख्यायिकादर्शन — नाटिका व कथा का प्रदर्शन।", "Enacting short plays and narrating tales before an audience.", "दर्शकों के सामने लघु-नाटक व कथाओं का प्रदर्शन।", "Street theatre, katha and serialised storytelling descend from it.", "नुक्कड़-नाटक, कथा व धारावाहिक कथा-वाचन इसी से आए हैं।"], ["काव्यसमस्यापूरण — दी गई पंक्ति से पूर्ण कविता।", "Completing a given line into a full poem in the same metre.", "दी गई पंक्ति को उसी छंद में पूर्ण कविता बनाना।", "Poetry challenges and improvisation games practise this today.", "कविता-चुनौतियाँ व आशु-कविता खेल आज इसका अभ्यास करते हैं।"], ["पट्टिकावेत्रवनविकल्प — ढाल, बेंत व बुनी वस्तुएँ।", "Making shields, cane-work, baskets and woven goods.", "ढाल, बेंत का काम, टोकरी व बुनी वस्तुएँ बनाना।", "Cane, bamboo and basket crafts remain rural livelihood arts.", "बेंत, बाँस व टोकरी शिल्प आज भी ग्रामीण रोज़ी की कलाएँ हैं।"], ["तर्कुकर्म — तकली पर धागा कातना।", "Spinning thread on the spindle and spinning wheel.", "तकली व चरखे पर धागा कातना।", "Khadi spinning revived this kala as self-reliance.", "खादी-कताई ने इस कला को आत्मनिर्भरता के रूप में पुनर्जीवित किया।"], ["तक्षण — बढ़ईगीरी व काष्ठ-शिल्प।", "Carpentry and woodwork — shaping timber into useful, beautiful things.", "बढ़ईगीरी व काष्ठ-शिल्प — लकड़ी को उपयोगी, सुंदर वस्तुओं में ढालना।", "Furniture, temple woodwork and joinery continue it.", "फ़र्नीचर, मंदिर काष्ठ-शिल्प व जोड़-काम इसे जारी रखते हैं।"], ["वास्तुविद्या — वास्तु व भवन-विज्ञान।", "Architecture and building science — site, proportion, direction and construction.", "वास्तु व भवन-विज्ञान — स्थान, अनुपात, दिशा व निर्माण।", "Temple architecture and Vastu-influenced building draw on it.", "मंदिर-वास्तु व वास्तु-प्रेरित भवन-निर्माण इससे प्रेरणा लेते हैं।"], ["रूप्यरत्नपरीक्षा — चाँदी व रत्नों की परख।", "Testing silver, gems and precious stones for genuineness and value.", "चाँदी, रत्न व बहुमूल्य पत्थरों की असलियत व मूल्य की परख।", "Gemology and hallmarking are its scientific heirs.", "रत्न-विज्ञान व हॉलमार्किंग इसके वैज्ञानिक उत्तराधिकारी हैं।"], ["धातुवाद — धातु-विज्ञान व रसायन।", "Metallurgy and alchemy of metals — smelting, alloying and refining.", "धातुओं का विज्ञान व रसायन — गलाना, मिश्रधातु व शुद्धिकरण।", "India's iron pillar and bronze casting show its ancient height; metallurgy continues it.", "दिल्ली का लौह-स्तंभ व काँसा-ढलाई इसकी प्राचीन ऊँचाई दिखाते हैं; धातु-विज्ञान इसे आगे बढ़ाता है।"], ["मणिरागज्ञान — रत्नों के रंग व गुण का ज्ञान।", "Knowledge of gem colours, lustre and qualities.", "रत्नों के रंग, चमक व गुणों का ज्ञान।", "Gem grading by colour and clarity is this knowledge today.", "रंग व स्पष्टता से रत्न-श्रेणीकरण आज यही ज्ञान है।"], ["आकरज्ञान — खानों व खनिज-स्रोतों का ज्ञान।", "Knowledge of mines and mineral sources — where metals and gems are found.", "खानों व खनिज-स्रोतों का ज्ञान — धातु व रत्न कहाँ मिलते हैं।", "Geology and mining science are its modern forms.", "भूविज्ञान व खनन-विज्ञान इसके आधुनिक रूप हैं।"], ["वृक्षायुर्वेदयोग — वृक्षों व पौधों की देखभाल व चिकित्सा।", "Care and healing of trees and plants — planting, nourishing and treating disease.", "वृक्षों व पौधों की देखभाल व चिकित्सा — रोपण, पोषण व रोग-उपचार।", "Organic farming, gardening and plant medicine revive it.", "जैविक खेती, बागवानी व पादप-चिकित्सा इसे पुनर्जीवित करते हैं।"], ["मेषकुक्कुटलावकयुद्धविधि — पारंपरिक पशु-प्रतियोगिताओं का प्रशिक्षण।", "Training rams, cocks and quails for traditional contests of an earlier age.", "प्राचीन काल की पारंपरिक प्रतियोगिताओं हेतु मेढ़े, मुर्गे व बटेर का प्रशिक्षण।", "Studied today as history; animal contests are now restricted by law and compassion.", "आज यह इतिहास के रूप में पढ़ा जाता है; पशु-प्रतियोगिताएँ अब कानून व करुणा से सीमित हैं।"], ["शुकसारिकाप्रलापन — तोते व मैना को बोलना सिखाना।", "Teaching parrots and mynas to speak and mimic.", "तोते व मैना को बोलना व नकल करना सिखाना।", "Bird-keeping lore remembers it; wild birds are now protected by law.", "पक्षी-पालन परंपरा इसे याद रखती है; वन्य पक्षी अब कानून से संरक्षित हैं।"], ["उत्सादन — मालिश व शरीर-लेप।", "Massage and anointing the body with oils for health and relaxation.", "स्वास्थ्य व विश्राम हेतु तेल से मालिश व शरीर-लेप।", "Ayurvedic abhyanga and wellness massage continue it.", "आयुर्वेदिक अभ्यंग व कल्याण-मालिश इसे जारी रखते हैं।"], ["केशमार्जनकौशल — केशों की देखभाल व सज्जा।", "Hair care, washing, dressing and styling.", "केशों की देखभाल, धोना, सँवारना व सज्जा।", "Hair styling and care industries rest on this art.", "केश-सज्जा व देखभाल उद्योग इसी कला पर टिके हैं।"], ["अक्षरमुष्टिकाकथन — उँगली-संकेत व सांकेतिक अक्षरों से संवाद।", "Communicating by finger-signs and coded letters without speech.", "बिना बोले उँगली-संकेत व सांकेतिक अक्षरों से संवाद।", "Sign languages and silent signalling echo this skill.", "सांकेतिक भाषाएँ व मूक-संकेत इस कौशल की गूँज हैं।"], ["म्लेच्छितविकल्प — गुप्त संकेत व कूट-लेखन।", "Secret codes and cipher writing to conceal a message.", "संदेश छिपाने हेतु गुप्त संकेत व कूट-लेखन।", "Cryptography and secure communication are its heirs.", "कूट-विज्ञान व सुरक्षित संचार इसके उत्तराधिकारी हैं।"], ["देशभाषाज्ञान — क्षेत्रीय भाषाओं व बोलियों का ज्ञान।", "Knowledge of regional languages and dialects.", "क्षेत्रीय भाषाओं व बोलियों का ज्ञान।", "Multilingual India still lives this kala daily.", "बहुभाषी भारत आज भी रोज़ इस कला को जीता है।"], ["पुष्पशकटिकानिमित्तज्ञान — फूलों व शकट से शकुन-ज्ञान।", "Reading omens and signs from flowers, carts and happenings.", "फूलों, गाड़ियों व घटनाओं से शकुन व संकेत पढ़ना।", "Remembered as folk belief; it is not a verified science.", "यह लोक-विश्वास के रूप में याद है; यह सत्यापित विज्ञान नहीं है।"], ["यन्त्रमातृका — यन्त्र व उपकरण बनाने की कला।", "Mechanics — making machines, devices and automata.", "यन्त्र-विज्ञान — मशीनें, उपकरण व स्वचालित यन्त्र बनाना।", "Mechanical engineering descends from this making-knowledge.", "यांत्रिक अभियांत्रिकी इसी निर्माण-ज्ञान से आई है।"], ["धारणमातृका — स्मरण-कला।", "Memory arts — holding and recalling much, accurately.", "स्मरण-कला — बहुत कुछ ठीक-ठीक धारण व स्मरण करना।", "Vedic recitation, memory sport and study technique practise it.", "वैदिक पाठ, स्मरण-खेल व अध्ययन-तकनीक इसका अभ्यास करते हैं।"], ["सम्पाठ्य — सामूहिक व उत्तर-प्रत्युत्तर पाठ।", "Reciting in chorus and responsive recitation, verse answering verse.", "समूह में पाठ व उत्तर-प्रत्युत्तर पाठ, श्लोक के उत्तर में श्लोक।", "Choir, kirtan and group chanting continue it.", "गायक-मंडली, कीर्तन व सामूहिक जप इसे जारी रखते हैं।"], ["मानसीकाव्यक्रिया — बिना लिखे मन में कविता रचना।", "Composing poetry mentally, without writing it down.", "बिना लिखे मन ही मन कविता रचना।", "Improvised poetry and oral composition keep it alive.", "आशु-कविता व मौखिक रचना इसे जीवित रखती है।"], ["अभिधानकोशच्छन्दोज्ञान — शब्दकोश, पर्याय व छंद का ज्ञान।", "Lexicons, synonyms and the metres of poetry.", "शब्दकोश, पर्यायवाची व काव्य-छंदों का ज्ञान।", "Dictionary-making and prosody studies continue it.", "शब्दकोश-निर्माण व छंद-शास्त्र अध्ययन इसे जारी रखते हैं।"], ["क्रियाविकल्प — काव्य-युक्तियाँ व अलंकार।", "Poetic devices, figures of speech and turns of expression.", "काव्य-युक्तियाँ, अलंकार व अभिव्यक्ति के मोड़।", "Rhetoric and creative writing teach this today.", "वक्तृत्व-कला व सृजनात्मक लेखन आज यह सिखाते हैं।"], ["छलितकयोग — वेश बदलना व अभिनय-छल।", "Disguise and impersonation — becoming another in appearance and manner.", "वेश बदलना व रूप धारण करना — रूप व व्यवहार में दूसरा बन जाना।", "Character acting and disguise craft in theatre and film continue it.", "रंगमंच व फ़िल्म का चरित्र-अभिनय व वेश-शिल्प इसे जारी रखते हैं।"], ["वस्त्रगोपन — वस्त्रों से कलात्मक आवरण।", "Draping and concealing with garments artfully.", "वस्त्रों से कलात्मक ढंग से आवरण व लपेटना।", "Saree and dhoti draping traditions are living examples.", "साड़ी व धोती पहनने की परंपराएँ इसके जीवित उदाहरण हैं।"], ["द्यूतविशेष — पासा व संयोग के खेल।", "Games of dice and chance, with their rules and stakes.", "पासा व संयोग के खेल, उनके नियम व दाँव सहित।", "Studied as game history; gambling itself brings harm and is best avoided.", "यह खेल-इतिहास के रूप में पढ़ा जाता है; जुआ हानि लाता है, इससे बचना ही श्रेयस्कर है।"], ["आकर्षक्रीडा — आकर्षण व रणनीति के पट-खेल।", "Board games of attraction and strategy played with pieces.", "मोहरों से खेले जाने वाले आकर्षण व रणनीति के पट-खेल।", "Chess and chaupar traditions grow from such board play.", "शतरंज व चौपड़ परंपराएँ ऐसे ही पट-खेल से निकली हैं।"], ["बालकक्रीडनक — बच्चों के खेल व खिलौने।", "Children's games and toys, made and played with imagination.", "कल्पना से बनाए व खेले जाने वाले बच्चों के खेल व खिलौने।", "Traditional toys and play-based learning continue it.", "पारंपरिक खिलौने व खेल-आधारित शिक्षा इसे जारी रखते हैं।"], ["वैनयिकीविद्या — अनुशासन, आचरण व शिष्टाचार का प्रशिक्षण।", "Discipline, conduct and training in manners.", "अनुशासन, आचरण व शिष्टाचार का प्रशिक्षण।", "Character education and etiquette are its modern names.", "चरित्र-शिक्षा व शिष्टाचार इसके आधुनिक नाम हैं।"], ["वैजायिकीविद्या — विजय का विज्ञान, रणनीति व राज्य-कला।", "The science of victory — strategy, counsel and statecraft.", "विजय का विज्ञान — रणनीति, परामर्श व राज्य-कला।", "Strategic studies and leadership training descend from it.", "रणनीतिक अध्ययन व नेतृत्व-प्रशिक्षण इसी से आए हैं।"]];
var KALA_LEARN={"Music": ["Begin with shruti and tala: daily swara practice with a tanpura, then simple compositions under a guru or a structured course; record and listen to yourself.", "श्रुति व ताल से आरंभ करें: तानपूरे के साथ रोज़ स्वर-साधना, फिर गुरु या क्रमबद्ध पाठ्यक्रम में सरल रचनाएँ; स्वयं को रिकॉर्ड कर सुनें।"], "Dance": ["Learn posture, footwork and mudras step by step with a teacher; practise to tala daily and study the stories you enact.", "गुरु के साथ क्रमशः मुद्रा, पद-चालन व हस्त-मुद्राएँ सीखें; रोज़ ताल पर अभ्यास करें व जिन कथाओं का अभिनय करें उन्हें पढ़ें।"], "Visual Arts": ["Start with line and proportion: copy traditional motifs, then natural pigments and composition, keeping a daily sketch practice.", "रेखा व अनुपात से आरंभ करें: पारंपरिक आकृतियों की नकल, फिर प्राकृतिक वर्णक व संयोजन; रोज़ रेखांकन का अभ्यास रखें।"], "Nature": ["Observe seasons and plants closely, learn from gardeners and traditional texts, and practise small — one bed, one tree, one season at a time.", "ऋतुओं व पौधों को निकट से देखें, माली व पारंपरिक ग्रंथों से सीखें, और छोटा अभ्यास करें — एक क्यारी, एक वृक्ष, एक ऋतु।"], "Adornment": ["Practise on yourself and family for festivals; learn materials, safety of skin and cloth, and the meaning of each mark and ornament.", "उत्सवों पर स्वयं व परिवार पर अभ्यास करें; सामग्री, त्वचा व वस्त्र की सुरक्षा, और हर चिह्न व आभूषण का अर्थ सीखें।"], "Crafts": ["Apprentice with a working craftsperson if possible; master tools and materials first, then finish one small piece completely.", "संभव हो तो कार्यरत शिल्पी के पास सीखें; पहले औज़ार व सामग्री में निपुणता, फिर एक छोटी कृति पूरी करें।"], "Home Arts": ["Practise in daily home life: order, cleanliness and beauty in small arrangements, learning from elders.", "रोज़ के घर-जीवन में अभ्यास करें: छोटे आयोजनों में व्यवस्था, स्वच्छता व सौंदर्य, बड़ों से सीखते हुए।"], "Performance": ["Practise short pieces before a small audience; timing, practice and honest feedback are the teachers.", "छोटे दर्शक-समूह के सामने लघु-प्रस्तुतियों का अभ्यास करें; समय, अभ्यास व ईमानदार प्रतिक्रिया ही गुरु हैं।"], "Culinary": ["Cook one dish repeatedly until it is yours; learn ingredients, seasons and balance of the six tastes.", "एक व्यंजन बार-बार बनाएँ जब तक वह आपका न हो जाए; सामग्री, ऋतु व षड्रस का संतुलन सीखें।"], "Games": ["Play with elders and friends, learn rules and strategy, and keep play joyful and fair.", "बड़ों व मित्रों के साथ खेलें, नियम व रणनीति सीखें, और खेल को आनंदमय व न्यायपूर्ण रखें।"], "Intellectual": ["Daily practice in small doses: riddles, verses and memory drills, gradually increasing difficulty.", "छोटी मात्रा में रोज़ अभ्यास: पहेलियाँ, श्लोक व स्मरण-अभ्यास, धीरे-धीरे कठिनाई बढ़ाते हुए।"], "Literature": ["Read aloud daily, memorise fine verses, and write a little every day in metre and prose.", "रोज़ सस्वर पढ़ें, उत्तम श्लोक स्मरण करें, और रोज़ थोड़ा छंद व गद्य लिखें।"], "Architecture": ["Study measured drawings of temples and old houses, learn proportion and materials, and observe before designing.", "मंदिरों व पुराने घरों के माप-चित्रों का अध्ययन करें, अनुपात व सामग्री सीखें, और रचना से पहले अवलोकन करें।"], "Knowledge": ["Read the classical texts with a teacher, verify by observation, and keep honest notes of what is known and what is not.", "गुरु के साथ शास्त्रीय ग्रंथ पढ़ें, अवलोकन से जाँचें, और जो ज्ञात है व जो नहीं, उसका ईमानदार लेखा रखें।"], "Wellness": ["Learn from a qualified Ayurvedic practitioner; practise gently, with clean oils and respect for the body.", "योग्य आयुर्वेद-चिकित्सक से सीखें; स्वच्छ तेलों से, शरीर के सम्मान के साथ कोमल अभ्यास करें।"], "Communication": ["Practise daily conversation and listening; learn one script, sign set or language at a time, with native speakers where possible.", "रोज़ वार्तालाप व श्रवण का अभ्यास करें; एक बार में एक लिपि, संकेत-समूह या भाषा, संभव हो तो मूल-भाषियों के साथ सीखें।"]};
var KALA_SRC={"Gita": ["The Kama Sutra (1.3) lists it first among the 64; the Natya Shastra treats music within performance.", "कामसूत्र (1.3) इसे 64 में प्रथम रखता है; नाट्यशास्त्र प्रदर्शन में संगीत का विवेचन करता है।"], "Nritya": ["Listed in the Kama Sutra; Bharata's Natya Shastra is its great classical treatise.", "कामसूत्र में गिनाई गई; भरत का नाट्यशास्त्र इसका महान शास्त्रीय ग्रंथ है।"], "Natya": ["Listed in the Kama Sutra; the Natya Shastra calls drama the fifth Veda.", "कामसूत्र में गिनाई गई; नाट्यशास्त्र नाटक को पंचम वेद कहता है।"], "Vastu-vidya": ["Listed in the Kama Sutra; Vastu texts such as the Manasara and Mayamata elaborate it.", "कामसूत्र में गिनाई गई; मानसार व मयमत जैसे वास्तु-ग्रंथ इसका विस्तार करते हैं।"], "Vrikshayurveda-yoga": ["Listed in the Kama Sutra; Surapala's Vrikshayurveda is devoted to it.", "कामसूत्र में गिनाई गई; सुरपाल का वृक्षायुर्वेद इसी पर समर्पित है।"], "Dhatu-vada": ["Listed in the Kama Sutra; rasa-shastra texts treat metals and alchemy in detail.", "कामसूत्र में गिनाई गई; रस-शास्त्र ग्रंथ धातुओं व रसायन का विस्तार से विवेचन करते हैं।"], "Vaijayiki-vidya": ["Listed last in the Kama Sutra; Kautilya's Arthashastra is the great text of statecraft.", "कामसूत्र में अंतिम गिनाई गई; कौटिल्य का अर्थशास्त्र राज्य-कला का महान ग्रंथ है।"]};
function kalaDetailHTML(open){
 var i=KALA_DATA.indexOf(open);var d=KALA_DETAIL[i];if(!d)return "";
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 var src=KALA_SRC[open[0]]||["Enumerated among the 64 kalas in Vatsyayana's Kama Sutra (1.3); other texts, such as the Bhagavata Purana's account of Krishna's education, give their own lists — the lists differ, the idea of the complete person is the same.","वात्स्यायन के कामसूत्र (1.3) में 64 कलाओं में गिनाई गई; भागवत पुराण में श्रीकृष्ण की शिक्षा जैसे अन्य ग्रंथ अपनी सूचियाँ देते हैं — सूचियाँ भिन्न हैं, पूर्ण मनुष्य का भाव एक है।"];
 var learn=KALA_LEARN[open[2]]||KALA_LEARN["Knowledge"];
 function sec(h,en,hiT){return '<h4 class="dg911GroupHead">'+esc(h)+'</h4><p style="line-height:1.75">'+esc(hi?hiT:en)+"</p>"}
 return sec(hi?"अर्थ":"Meaning",open[3]+".",d[0])
  +sec(hi?"प्राचीन संदर्भ":"Ancient context",src[0],src[1])
  +sec(hi?"इसमें क्या-क्या आता है":"What it includes",d[1],d[2])
  +sec(hi?"आज के समय में":"In today's world",d[3],d[4])
  +sec(hi?"सीखने का रास्ता":"Learning path",learn[0],learn[1]);
}
function renderKalas(){
 var host=$("#dg911Kalas");if(!host)return;
 var cats=["All"];
 KALA_DATA.forEach(function(k){if(cats.indexOf(k[2])<0)cats.push(k[2])});
 var q=fold(kalaQ.trim());
 var shown=KALA_DATA.map(function(k,i){return {k:k,i:i}}).filter(function(x){
  if(kalaCat!=="All"&&x.k[2]!==kalaCat)return false;
  if(!q)return true;
  var hay=fold(x.k[0]+" "+x.k[1]+" "+x.k[2]+" "+x.k[3]+" "+(KALA_HINDI[x.k[0]]||""));
  return q.split(/\s+/).filter(Boolean).every(function(t){
   return termAlts(t).some(function(alt){return hayIncludes(hay,alt)});
  });
 });
 var photoCount=KALA_DATA.filter(function(k){return KALA_PHOTO[k[0]]}).length;
 var open=kalaOpen>=0?KALA_DATA[kalaOpen]:null;
 var related=open?KALA_DATA.map(function(k,i){return {k:k,i:i}})
   .filter(function(x){return x.k[2]===open[2]&&x.i!==kalaOpen}).slice(0,6):[];
 var html='<p class="dg911Note" style="font-size:1.02rem">'+esc(T(
   "Enumerated in the Kama Sutra and the Puranas, the chausath kala defined the cultivated person: artist, thinker, craftsperson, and citizen in one. A Gurukul education was incomplete without them.",
   "कामसूत्र व पुराणों में गिनाई गई चौसठ कलाएँ सुसंस्कृत मनुष्य की पहचान थीं: कलाकार, विचारक, शिल्पी व नागरिक एक साथ। इनके बिना गुरुकुल शिक्षा अधूरी थी।"))+"</p>"
  +'<p class="dg911Note" role="status">'+photoCount+" / 64 "+esc(T(
    "kalas carry a photograph of the art itself; the rest show a clearly labelled plate until a true photograph is found — never a lookalike.",
    "कलाओं में कला की ही तस्वीर है; शेष में सच्ची तस्वीर मिलने तक स्पष्ट चिह्नित पट्टिका है — मिलती-जुलती तस्वीर कभी नहीं।"))+"</p>"
  +'<label class="sr-only" for="dg911KalaSearch">'+esc(T("Search the 64 Kalas","64 कलाएँ खोजें"))+"</label>"
  +'<input class="lightSearch" id="dg911KalaSearch" type="search" autocomplete="off" value="'+esc(kalaQ)+'" placeholder="'
  +esc(T("Search painting, चित्रकला, music, स्मरण, games…","खोजें painting, चित्रकला, music, स्मरण, games…"))+'">'
  +'<div class="dg68Chips" role="group" aria-label="'+esc(T("Kala categories","कला श्रेणियाँ"))+'">'
  +cats.map(function(c){
     var n=c==="All"?KALA_DATA.length:KALA_DATA.filter(function(k){return k[2]===c}).length;
     return '<button type="button" class="dg68Chip'+(kalaCat===c?" on":"")+'" aria-pressed="'+(kalaCat===c)
      +'" onclick="dg911KalaCat(\''+c.replace(/'/g,"\\'")+'\')">'+esc(c==="All"?T("All","सभी"):c)+" ("+n+")</button>";
    }).join("")+"</div>"
  +'<p class="dg911Note" role="status">'+esc(T("Showing ","दिख रही हैं "))+shown.length+" / 64 "+esc(T("kalas","कलाएँ"))+"</p>";
 if(open){
  html+='<section class="dg911Detail" id="dg911KalaDetail" aria-label="'+esc(open[0]+" kala detail")+'">'
   +'<nav class="dg911Crumb" aria-label="Breadcrumb"><button type="button" onclick="location.hash=\'#top\'">'
   +esc(T("Home","मुख्य"))+'</button><span aria-hidden="true">›</span><button type="button" onclick="dg911ScrollTo(\'kalas\')">'
   +esc(T("64 Kalas","64 कलाएँ"))+'</button><span aria-hidden="true">›</span><b>'+esc(open[0])+"</b></nav>"
   +kalaPhotoHTML(open,true)
   +'<p class="tag" style="color:var(--saffron)">'+esc(T("Kala ","कला "))+(kalaOpen+1)+" / 64 · "+esc(open[2])+"</p>"
   +"<h3>"+esc(open[0])+'</h3><p class="dev" style="font-size:1.35rem;color:var(--saffron);margin:0" data-no-translate>'+open[1]+"</p>"
   +'<p style="line-height:1.75;font-size:1.05rem">'+esc(open[3])+".</p>"
   +kalaDetailHTML(open)
   +'<p class="dg911Note">'+esc(T(
     "One of the chausath kala listed in the Kama Sutra tradition — the arts a complete Gurukul education once cultivated alongside shastra.",
     "कामसूत्र परम्परा की चौसठ कलाओं में से एक — वे कलाएँ जो पूर्ण गुरुकुल शिक्षा शास्त्र के साथ सिखाती थी।"))+"</p>"
   +'<div class="btnRow"><button type="button" class="tab" onclick="openBook(\'natya-shastra\')">📖 '
   +esc(T("Natya Shastra","नाट्यशास्त्र"))+'</button><button type="button" class="tab" onclick="location.hash=\'#courses\'">'
   +esc(T("Pathshala Courses","पाठशाला कोर्स"))+'</button><button type="button" class="tab" onclick="location.hash=\'#paths\'">'
   +esc(T("Learning Paths","अध्ययन मार्ग"))+'</button><button type="button" class="tab" onclick="dg911OpenKala('+kalaOpen+')">'
   +esc(T("Close","बन्द करें"))+"</button></div>"
   +(related.length?'<h4 class="dg911GroupHead">'+esc(T("Related kalas","सम्बन्धित कलाएँ"))+'</h4><div class="dg68Chips">'
     +related.map(function(x){
        return '<button type="button" class="dg68Chip" onclick="dg911OpenKala('+x.i+',true)">'+esc(x.k[0])+"</button>";
       }).join("")+"</div>":"")
   +"</section>";
 }
 html+=shown.length
  ?'<div class="dg911KalaGrid">'+shown.map(function(x){
     var k=x.k;
     return '<article class="dg911Kala">'+kalaPhotoHTML(k,false)
      +'<p style="margin:0"><b style="color:var(--saffron);font-family:Cinzel,serif">'+(x.i+1)+"</b> "
      +'<span class="tag" style="color:var(--saffron)">'+esc(k[2])+"</span></p>"
      +"<h3>"+esc(k[0])+'</h3><p class="dev" style="color:var(--saffron);margin:0" data-no-translate>'+k[1]+"</p>"
      +"<p>"+esc(k[3])+"</p>"
      +'<button type="button" class="tab" aria-expanded="'+(kalaOpen===x.i)+'" onclick="dg911OpenKala('+x.i+',true)" aria-label="'
      +esc(T("Open details of ","विवरण खोलें: ")+k[0])+'">'
      +esc(kalaOpen===x.i?T("Close Detail","विवरण बन्द करें"):T("View Detail →","विवरण देखें →"))+"</button></article>";
    }).join("")+"</div>"
  :'<div class="dg911Card" style="text-align:center"><p>'+esc(T(
     "No kala matches that search. Try “music”, “चित्रकला”, or clear the filter.",
     "कोई कला नहीं मिली। “music”, “चित्रकला” आज़माएँ या छाँट साफ़ करें।"))
    +'</p><button type="button" class="tab" onclick="dg911KalaClear()">'+esc(T("Show All 64 Kalas","सभी 64 कलाएँ दिखाएँ"))+"</button></div>"
  +'<div class="btnRow" style="justify-content:center;margin-top:18px">'
  +'<button type="button" class="cta" onclick="location.hash=\'#paths\'">'+esc(T("Learn a Kala — Begin a Path","कला सीखें — मार्ग शुरू करें"))+"</button>"
  +'<button type="button" class="tab" onclick="openBook(\'natya-shastra\')">📖 '+esc(T("Natya Shastra — Complete Book","नाट्यशास्त्र — संपूर्ण ग्रन्थ"))+"</button></div>";
 host.innerHTML=html;
 var input=$("#dg911KalaSearch");
 if(input)input.addEventListener("input",function(){
  kalaQ=input.value;var pos=input.selectionStart;renderKalas();
  var again=$("#dg911KalaSearch");
  if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}
 });
}


function liveCounts911(){
 var books=(typeof BOOKS!=="undefined")?BOOKS.length:0;
 var complete=(typeof BOOKS!=="undefined"&&typeof bookIsCompleteShelf==="function")
  ?BOOKS.filter(function(b){return bookIsCompleteShelf(b)}).length:0;
 return {books:books,complete:complete,guided:books-complete,
  herbs:(typeof HERBS!=="undefined")?HERBS.length:0,
  kalas:KALA_DATA.length,
  lectures:(typeof LECTURES!=="undefined")?LECTURES.length:0,
  courses:(typeof COURSES!=="undefined")?COURSES.length:0};
}
function renderAbout(){
 var host=$("#dg911About");if(!host)return;
 var c=liveCounts911();
 host.innerHTML=
  '<div style="max-width:820px;margin:0 auto;line-height:1.8;font-size:1.05rem">'
  +"<p>"+esc(T(
    "The Divine Gurukul is a digital sanctuary of Bharatiya knowledge — a meeting place of the ancient Gurukul, the manuscript library, the Himalayan ashram, and the modern classroom. It exists for one purpose: that the wisdom of the Vedas, Upanishads, Bhagavad Gita, Ayurveda, Yoga, Sanskrit, and the sixty-four kalas should remain a living inheritance, not a museum piece.",
    "दिव्य गुरुकुल भारतीय ज्ञान का डिजिटल अभयारण्य है — प्राचीन गुरुकुल, पाण्डुलिपि-पुस्तकालय, हिमालयी आश्रम व आधुनिक कक्षा का संगम। इसका एक उद्देश्य है: वेद, उपनिषद्, भगवद्गीता, आयुर्वेद, योग, संस्कृत व चौसठ कलाओं का ज्ञान जीवित विरासत रहे, संग्रहालय की वस्तु नहीं।"))+"</p>"
  +"<p>"+esc(T(
    "For millennia, Bharat's knowledge travelled by voice — from Guru to shishya, seated beneath the banyan, memorised with precision, tested in debate, and embodied in conduct. Nalanda and Takshashila drew students from across Asia. This Gurukul carries that parampara into the digital age: scripture with translation, herbs with honest safety notes, philosophy with its six great schools, and arts with their true photographs where they exist.",
    "सहस्राब्दियों तक भारत का ज्ञान वाणी से चला — गुरु से शिष्य तक, वट के नीचे बैठकर, सटीक स्मरण, शास्त्रार्थ में परीक्षा, आचरण में मूर्त। नालन्दा व तक्षशिला एशिया भर से विद्यार्थी खींचते थे। यह गुरुकुल उस परम्परा को डिजिटल युग में लाता है: अनुवाद सहित शास्त्र, ईमानदार सुरक्षा-टिप्पणी सहित औषधि, छह महान विद्यालयों सहित दर्शन, और जहाँ हों वहाँ सच्ची तस्वीरों सहित कलाएँ।"))+"</p></div>"
  +'<div class="dg911Detail"><h3>'+esc(T("How We Teach","हम कैसे सिखाते हैं"))+'</h3><ul style="line-height:1.8;padding-left:20px">'
  +"<li><b>Shravana</b> — "+esc(T("listening: scripture recited and read with translation, Hindi and English beside the Sanskrit.","श्रवण: अनुवाद सहित शास्त्र-पाठ, संस्कृत के साथ हिन्दी व अंग्रेज़ी।"))+"</li>"
  +"<li><b>Manana</b> — "+esc(T("reflection: chapter teachings, word-by-word study, and honest questions welcomed.","मनन: अध्याय-शिक्षा, शब्द-दर-शब्द अध्ययन, ईमानदार प्रश्न स्वागतयोग्य।"))+"</li>"
  +"<li><b>Nididhyasana</b> — "+esc(T("contemplation: daily wisdom, meditation, and practice that carries knowledge into life.","निदिध्यासन: दैनिक ज्ञान, ध्यान, और ज्ञान को जीवन में उतारने वाला अभ्यास।"))+"</li>"
  +"<li><b>Seva</b> — "+esc(T("service: knowledge completed by giving — teach someone, tend a plant, share a shloka.","सेवा: देने से पूर्ण ज्ञान — किसी को सिखाएँ, पौधा सींचें, श्लोक साझा करें।"))+"</li></ul>"
  +'<p class="dg911Note">'+esc(T(
    "A note on content: the Granthagar holds "+c.books+" granthas — "+c.complete+" complete texts (the Bhagavad Gita with all 701 verses, the Yoga Sutras, Hatha Yoga Pradipika, Brahma, Nyaya, Vaisheshika and Mimamsa Sutras, Ashtadhyayi, all ten Principal Upanishads, darshana, grammar, story-treasuries, Kalidasa's kavyas, Bharavi's Kiratarjuniya, Magha's Shishupala Vadha and Sriharsha's Naishadhiyacharita — the Panchamahakavya — Bhatti's Bhattikavya (Ravanavadha) and Kalidasa's Abhijnanashakuntalam, Vikramorvashiyam and Malavikagnimitram and Vishakhadatta's Mudrarakshasa, Shudraka's Mricchakatika and Bhavabhuti's Uttararamacharita and Harshavardhana's Ratnavali and Bhatta Narayana's Venisamhara, the Yajnavalkya Smriti and Manusmriti for historical study, and Vagbhata's Ashtanga Hridaya, the Charaka Samhita and the Sushruta Samhita — the Brihat Trayi complete — for educational study among them), with the remaining "+c.guided+" honestly labelled guided selections — never presented as complete. Texts come from verified public-domain sources, with Sanskrit, transliteration and meaning. Ayurvedic material presents traditional descriptions from classical literature, clearly distinguished from established medical evidence.",
    "सामग्री पर टिप्पणी: ग्रन्थागार में "+c.books+" ग्रन्थ हैं — "+c.complete+" संपूर्ण पाठ (701 श्लोकों सहित भगवद्गीता, योगसूत्र, हठयोगप्रदीपिका, ब्रह्म, न्याय, वैशेषिक व मीमांसा सूत्र, अष्टाध्यायी, दसों मुख्य उपनिषद्, दर्शन, व्याकरण, कथा-कोश, कालिदास के काव्य, भारवि का किरातार्जुनीय, माघ का शिशुपालवध व श्रीहर्ष का नैषधीयचरित — पञ्चमहाकाव्य — भट्टि का भट्टिकाव्य (रावणवध) तथा कालिदास के संपूर्ण नाटक अभिज्ञानशाकुन्तलम्, विक्रमोर्वशीयम् व मालविकाग्निमित्रम् इनमें हैं), शेष "+c.guided+" ईमानदारी से मार्गदर्शित चयन चिह्नित हैं — कभी संपूर्ण नहीं बताए जाते। पाठ सत्यापित सार्वजनिक-स्रोतों से हैं, संस्कृत, लिप्यंतरण व अर्थ सहित। आयुर्वेदिक सामग्री शास्त्रीय साहित्य के पारम्परिक वर्णन प्रस्तुत करती है, स्थापित चिकित्सा-प्रमाण से स्पष्ट अलग।"))+"</p></div>"
  +'<div style="text-align:center;margin-top:26px"><p class="dev" style="font-size:1.9rem;color:var(--saffron);margin:0" data-no-translate>तमसो मा ज्योतिर्गमय</p>'
  +'<p style="font-style:italic;color:var(--muted)">'+esc(T("Lead us from darkness to light.","हमें अन्धकार से प्रकाश की ओर ले चलो।"))+"</p>"
  +'<div class="btnRow" style="justify-content:center">'
  +'<button type="button" class="cta" onclick="location.hash=\'#paths\'">'+esc(T("Begin Learning","अध्ययन शुरू करें"))+"</button>"
  +'<button type="button" class="tab" onclick="openBook(\'gita\')">📖 '+esc(T("Open the Gita","गीता खोलें"))+"</button>"
  +'<button type="button" class="tab" onclick="location.hash=\'#kalas\'">'+esc(T("The 64 Kalas","64 कलाएँ"))+"</button>"
  +'<button type="button" class="tab" onclick="toggleCredits()">'+esc(T("Photo Credits","तस्वीर श्रेय"))+"</button>"
  +"</div></div>";
}
function renderFooter911(){
 var footer=document.querySelector("footer");if(!footer)return;
 var c=liveCounts911();
 var count=$("#dg911FootCount");
 if(!count){
  count=document.createElement("p");count.id="dg911FootCount";
  count.style.color="#d8c5a3";
  footer.appendChild(count);
 }
 count.textContent="";
 var end=$("#dg911FootEnd");
 if(!end){
  
  end=footer.querySelector(".dev");
  if(!end){end=document.createElement("div");end.className="dev";end.textContent="तमसो मा ज्योतिर्गमय"}
  end.id="dg911FootEnd";end.setAttribute("data-no-translate","");
 }
 if(footer.lastElementChild!==end)footer.appendChild(end);
}

function mount911(){
 var sansPanel=document.querySelector('.panel[data-panel="sanskrit"]');
 if(sansPanel&&!$("#dg911Sanskrit")){
  var oldVarna=$("#varna"),oldBox=$("#varnaBox");
  [oldVarna,oldBox].forEach(function(el){
   if(el){el.style.display="none";el.setAttribute("aria-hidden","true")}
  });
  var sh=document.createElement("div");sh.id="dg911Sanskrit";
  sansPanel.appendChild(sh);
 }
 var darPanel=document.querySelector('.panel[data-panel="darshana"]');
 if(darPanel&&!$("#dg911Darshana")){
  var oldGrid=$("#darGrid");
  if(oldGrid){oldGrid.style.display="none";oldGrid.setAttribute("aria-hidden","true")}
  var dh=document.createElement("div");dh.id="dg911Darshana";
  darPanel.appendChild(dh);
 }
 var kalaSec=$("#kalas");
 if(kalaSec&&!$("#dg911Kalas")){
  var oldKala=$("#kalaGrid");
  if(oldKala){oldKala.style.display="none";oldKala.setAttribute("aria-hidden","true")}
  var kh=document.createElement("div");kh.id="dg911Kalas";
  kalaSec.appendChild(kh);
 }
 var aboutSec=$("#about");
 if(aboutSec&&!$("#dg911About")){
  var ah=document.createElement("div");ah.id="dg911About";
  var grid=aboutSec.querySelector(".grid");
  if(grid)aboutSec.insertBefore(ah,grid);else aboutSec.appendChild(ah);
 }
}
function refresh911(){
 mount911();
 renderSabMenu();
 renderSanskrit();
 renderDarshana();
 renderKalas();
 renderAbout();
 renderFooter911();
 var hint=gBox?gBox.querySelector(".gHint"):null;
 if(hint)hint.textContent=T("Books, verses, lectures, courses, aushadhis, yoga, Store, Kalas and sections — try “Gita 2.47”. Ctrl/⌘ K anywhere.",
                            "पुस्तकें, श्लोक, व्याख्यान, कोर्स, औषधि, योग, स्टोर, कलाएँ व खण्ड — “Gita 2.47” आज़माएँ। कहीं भी Ctrl/⌘ K।");
}
mount911();
mountSearch();
refresh911();
if("MutationObserver" in window){
 var shell=$("#bookShell");
 if(shell){
  var mo=new MutationObserver(function(){enhanceBookCrumb()});
  mo.observe(shell,{childList:true,subtree:true});
 }
}
if(typeof applyLang==="function"){
 var _applyLang911=applyLang;
 applyLang=function(code){_applyLang911(code);refresh911()};
}
/* Expose verse-jump helpers so later grantha blocks can wrap
   parseVerseRef (Agni, Narada, Brahma, Markandeya, Vishnu Puranas). */
window.verseEntry=verseEntry;
window.latinDigits=latinDigits;
window.fold=fold;
if(!window.parseVerseRef)window.parseVerseRef=parseVerseRef;
})();
