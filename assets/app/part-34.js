/* Big ideas z164 (Sachait: idea 1 share-card he does himself; apply 2-10).
   2 Gita Yatra 3 Sadhana diya 4 Topic hubs 5 Ek search 6 Aaj suniye
   7 Panchang 8 Roz ek shabd 9 Bachon games 10 Acharya Q&A (curated). */
(function(){
"use strict";
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function t(en,h){return hi()?h:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function todayKey(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function dayNum(){return Math.floor(Date.now()/86400000)}

/* ---- verified Gita verses (standard text) ---- */
var YATRA=[
 {ref:"2.47",title:["Karma — your right is to the action","कर्म — अधिकार कर्म पर है"],v:"कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥",m:["You have a right to your actions, never to their fruits. Do not let the fruit be your motive, nor be attached to inaction.","तुम्हारा अधिकार केवल कर्म पर है, फल पर कभी नहीं। फल को कर्म का कारण मत बनाओ, और अकर्म में भी आसक्ति मत रखो।"],q:["Today, which one duty will you do fully, without worrying about the result?","आज कौन-सा एक कर्तव्य तुम फल की चिंता छोड़े पूरे मन से करोगे?"]},
 {ref:"2.48",title:["Samatva — evenness of mind","समत्व — मन की समता"],v:"योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥",m:["Established in yoga, perform actions abandoning attachment, even in success and failure. Evenness is called yoga.","आसक्ति छोड़कर, सिद्धि-असिद्धि में सम रहते हुए कर्म करो। समत्व ही योग कहलाता है।"],q:["Where did praise or blame move your mind today?","आज प्रशंसा या निंदा ने तुम्हारे मन को कहाँ हिलाया?"]},
 {ref:"6.5",title:["Lift yourself by yourself","अपने द्वारा अपना उद्धार"],v:"उद्धरेदात्मनात्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः॥",m:["Lift yourself by your own self; do not degrade yourself. The self is its own friend, and its own enemy.","अपने द्वारा अपना उद्धार करो, अपने को नीचे मत गिराओ। मनुष्य स्वयं अपना मित्र है, स्वयं अपना शत्रु।"],q:["What is one small habit that lifts you, starting today?","आज से कौन-सी एक छोटी आदत तुम्हें ऊपर उठाएगी?"]},
 {ref:"2.14",title:["Joys and sorrows pass","सुख-दुःख आते-जाते हैं"],v:"मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः। आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत॥",m:["Contacts of the senses give cold and heat, pleasure and pain. They come and go, impermanent — bear them calmly.","इन्द्रियों के स्पर्श सर्दी-गर्मी, सुख-दुःख देते हैं। वे आने-जाने वाले, अनित्य हैं — उन्हें शांत भाव से सहो।"],q:["Which passing feeling can you simply watch today, without reacting?","आज किस आती-जाती भावना को तुम बिना प्रतिक्रिया केवल देख सकते हो?"]},
 {ref:"3.19",title:["Act without attachment","अनासक्त होकर कर्म"],v:"तस्मादसक्तः सततं कार्यं कर्म समाचर। असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः॥",m:["Therefore, always perform the work that ought to be done, without attachment; acting thus, one attains the highest.","इसलिए आसक्ति रहित होकर सदा कर्तव्य कर्म करो; अनासक्त कर्म से मनुष्य परम को प्राप्त होता है।"],q:["Whom can your work serve today, beyond yourself?","आज तुम्हारा काम अपने से आगे किसकी सेवा कर सकता है?"]},
 {ref:"4.7",title:["Whenever dharma declines","जब-जब धर्म की हानि होती है"],v:"यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥",m:["Whenever there is a decline of dharma and rise of adharma, O Bharata, then I manifest Myself.","हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं अपने को प्रकट करता हूँ।"],q:["Where can you stand for what is right today, quietly?","आज तुम शांति से सत्य के पक्ष में कहाँ खड़े हो सकते हो?"]},
 {ref:"2.71",title:["Peace — free from craving","शांति — इच्छा से मुक्त"],v:"विहाय कामान्यः सर्वान्पुमांश्चरति निःस्पृहः। निर्ममो निरहङ्कारः स शान्तिमधिगच्छति॥",m:["One who moves free from all desires, without mine-ness and ego, attains peace.","जो सब कामनाएँ छोड़कर निःस्पृह, ममता और अहंकार से रहित विचरता है, वह शांति प्राप्त करता है।"],q:["What one craving can you set down for today?","आज के लिए कौन-सी एक इच्छा तुम छोड़ सकते हो?"]}
];
var WORDS=[
 ["शान्तिः","śāntiḥ","peace","शांति","शान्तिर्मनसि वसति।","Peace dwells in the mind."],
 ["ज्ञानम्","jñānam","knowledge","ज्ञान","ज्ञानं परमं बलम्।","Knowledge is the supreme strength."],
 ["धर्मः","dharmaḥ","duty, righteousness","धर्म","धर्मो रक्षति रक्षितः।","Dharma protects those who protect it."],
 ["सत्यम्","satyam","truth","सत्य","सत्यमेव जयते।","Truth alone triumphs."],
 ["अहिंसा","ahiṁsā","non-violence","अहिंसा","अहिंसा परमो धर्मः।","Non-violence is the highest dharma."],
 ["गुरुः","guruḥ","teacher","गुरु","गुरुर्ब्रह्मा गुरुर्विष्णुः।","The guru is Brahma, the guru is Vishnu."],
 ["पुस्तकम्","pustakam","book","पुस्तक","पुस्तकं पठामि।","I read a book."],
 ["जलम्","jalam","water","जल","जलं जीवनम्।","Water is life."],
 ["सूर्यः","sūryaḥ","sun","सूर्य","सूर्यः उदेति।","The sun rises."],
 ["चन्द्रः","candraḥ","moon","चंद्र","चन्द्रः शीतलः।","The moon is cool."],
 ["मित्रः","mitraḥ","friend","मित्र","मित्रं सुखं ददाति।","A friend gives happiness."],
 ["विद्या","vidyā","learning","विद्या","सा विद्या या विमुक्तये।","That is learning which liberates."],
 ["योगः","yogaḥ","union, discipline","योग","योगः कर्मसु कौशलम्।","Yoga is excellence in action."],
 ["प्रेम","prema","love","प्रेम","प्रेम सर्वं जयति।","Love conquers all."]
];
var FEST=[
 ["2026-12-20","Gita Jayanti · Mokshada Ekadashi","गीता जयंती · मोक्षदा एकादशी","/books/gita"],
 ["2027-01-15","Makar Sankranti","मकर संक्रांति","/daily-wisdom"],
 ["2027-02-11","Vasant Panchami","वसंत पंचमी","/books"],
 ["2027-03-06","Maha Shivaratri","महाशिवरात्रि","/books/shiva-purana"],
 ["2027-03-22","Holi","होली","/daily-wisdom"],
 ["2027-04-15","Ram Navami","राम नवमी","/books/ramayana"],
 ["2027-08-17","Raksha Bandhan","रक्षा बंधन","/daily-wisdom"],
 ["2027-08-24","Janmashtami","जन्माष्टमी","/books/bhagavata"],
 ["2027-09-04","Ganesh Chaturthi","गणेश चतुर्थी","/daily-wisdom"],
 ["2027-09-30","Sharad Navratri begins","शारदीय नवरात्रि आरंभ","/books/devi-mahatmyam"],
 ["2027-10-09","Dussehra · Vijayadashami","दशहरा · विजयादशमी","/books/ramayana"],
 ["2027-10-29","Diwali · Lakshmi Puja","दीपावली · लक्ष्मी पूजा","/daily-wisdom"]
];
var TITHI=["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi","Purnima"];
var TITHI_HI=["प्रतिपदा","द्वितीया","तृतीया","चतुर्थी","पंचमी","षष्ठी","सप्तमी","अष्टमी","नवमी","दशमी","एकादशी","द्वादशी","त्रयोदशी","चतुर्दशी","पूर्णिमा"];
var SEARCH=[
 ["Bhagavad Gita","भगवद्गीता","Grantha","/books/gita","gita geeta krishna arjun karma 2.47"],
 ["Rigveda","ऋग्वेद","Grantha","/books/rigveda","veda rig"],
 ["Ramayana","रामायण","Grantha","/books/ramayana","ram sita hanuman"],
 ["Mahabharata","महाभारत","Grantha","/books/mahabharata","kurukshetra pandav"],
 ["Bhagavata Purana","भागवत पुराण","Grantha","/books/bhagavata","krishna bhakti"],
 ["Shiva Purana","शिव पुराण","Grantha","/books/shiva-purana","shiva shiv"],
 ["Devi Mahatmyam","देवी माहात्म्य","Grantha","/books/devi-mahatmyam","durga devi navratri"],
 ["Yoga Sutras","योग सूत्र","Grantha","/books/yoga-sutras","patanjali dhyan meditation"],
 ["Upanishads","उपनिषद","Grantha","/books/up-katha","katha atma brahman"],
 ["Lectures","व्याख्यान","Lecture","/lectures","pravachan suniye audio karma yoga"],
 ["Daily Wisdom","दैनिक ज्ञान","Wisdom","/daily-wisdom","aaj ka shlok verse today"],
 ["Aushadhi — Tulsi & herbs","औषधि — तुलसी व जड़ी-बूटी","Aushadhi","/ayurveda","tulsi ayurveda herb aushadhi"],
 ["Ayurveda","आयुर्वेद","Aushadhi","/ayurveda","charaka dosha health"],
 ["Pathshala","पाठशाला","Learn","/pathshala","sanskrit seekhein course bachon"],
 ["Autobiographies","आत्मकथाएँ","Jeevani","/autobiographies","vivekananda kabir mirabai jeevani"],
 ["64 Kalas","६४ कला","Kala","/kalas","kala art music"],
 ["Store","दुकान","Store","/store","buy puja book"],
 ["Yoga & Meditation","योग व ध्यान","Yoga","/yoga","dhyan pranayama shanti"]
];
var MOODS=[
 ["Man ashant hai","मन अशांत है",[["Gita 2.71 — Peace","/books/gita"],["Yoga & Meditation","/yoga"],["Aaj Suniye — listen calmly","#dgBig"]]],
 ["Neend nahi aa rahi","नींद नहीं आ रही",[["Daily Wisdom","/daily-wisdom"],["Yoga Nidra path — Yoga","/yoga"],["Lectures — listen slowly","/lectures"]]],
 ["Ekagrata chahiye","एकाग्रता चाहिए",[["Gita 6.5 — lift yourself","/books/gita"],["Yoga Sutras","/books/yoga-sutras"],["Pathshala","/pathshala"]]],
 ["Dukh / mushkil samay","दुःख / कठिन समय",[["Gita 2.14 — this too passes","/books/gita"],["Autobiographies — sant jeevani","/autobiographies"],["Daily Wisdom","/daily-wisdom"]]]
];
var QA=[
 [["What is karma yoga in simple words?","कर्म योग सरल शब्दों में क्या है?"],["Doing your duty fully, without clinging to the result. Gita 2.47: your right is to the action, never to its fruits.","अपना कर्तव्य पूरे मन से करना, फल से चिपके बिना। गीता 2.47: अधिकार कर्म पर है, फल पर कभी नहीं।"]],
 [["Where should a beginner start reading?","शुरुआत कहाँ से करूँ?"],["Begin with the 7-day Gita Yatra above, one verse a day, then open the full Gita. Small and daily beats large and rare.","ऊपर की 7-दिन गीता यात्रा से शुरू करें, रोज़ एक श्लोक, फिर पूरी गीता खोलें। छोटा और रोज़, बड़े और कभी-कभी से अच्छा है।"]],
 [["Is Aushadhi information medical advice?","क्या औषधि जानकारी चिकित्सा सलाह है?"],["No. It is educational, traditional knowledge only. Never self-medicate; for illness, consult a qualified doctor. Poisonous plants are marked and must never be prepared at home.","नहीं। यह केवल शैक्षणिक, पारंपरिक ज्ञान है। स्वयं औषधि न लें; बीमारी में योग्य चिकित्सक से सलाह लें। विषैले पौधे चिह्नित हैं, घर पर कभी न बनाएँ।"]],
 [["How can children learn Sanskrit here?","बच्चे संस्कृत कैसे सीखें?"],["Roz Ek Shabd (one word a day), the Pathshala games, and listening to verses aloud. Five calm minutes daily is enough to begin.","रोज़ एक शब्द, पाठशाला के खेल, और श्लोक सुनना। शुरुआत के लिए रोज़ पाँच शांत मिनट पर्याप्त हैं।"]],
 [["What does 'Ancient Wisdom. Eternal Knowledge.' mean here?","यहाँ इस वाक्य का अर्थ क्या है?"],["The Gurukul keeps verified granthas open to read free, in Hindi and English, with Sanskrit alongside — knowledge as a living practice, not a museum.","गुरुकुल सत्यापित ग्रंथों को हिंदी-अंग्रेज़ी में, संस्कृत सहित, मुफ़्त पढ़ने के लिए खुला रखता है — ज्ञान जीवंत अभ्यास है, संग्रहालय नहीं।"]]
];
var KIDS=[
 {q:["Which word begins with अ?","अ से कौन-सा शब्द शुरू होता है?"],opts:["अग्नि (fire)","किताब (book)","जल (water)","पेड़ (tree)"],a:0},
 {q:["Who taught the Gita to Arjuna?","गीता का उपदेश अर्जुन को किसने दिया?"],opts:["Shri Krishna","Ravana","Kamsa","Jarasandha"],a:0},
 {q:["Which word begins with ग?","ग से कौन-सा शब्द शुरू होता है?"],opts:["गंगा (Ganga)","नदी (river)","सूर्य (sun)","चाँद (moon)"],a:0},
 {q:["Hanuman ji carried which mountain?","हनुमान जी कौन-सा पर्वत लाए थे?"],opts:["Sanjeevani mountain","Kailash","Vindhya","Aravali"],a:0},
 {q:["Which word begins with श?","श से कौन-सा शब्द शुरू होता है?"],opts:["शांति (peace)","मित्र (friend)","विद्या (learning)","योग (yoga)"],a:0}
];

var CARDS=[
 ["yatra","🪔",["7-Day Gita Yatra","7-दिन गीता यात्रा"],["One verse a day, with a question","रोज़ एक श्लोक, एक प्रश्न के साथ"]],
 ["diya","🪔",["Sadhana Diya","साधना दीप"],["A gentle daily habit, no pressure","शांत रोज़ की आदत, कोई दबाव नहीं"]],
 ["search","🔎",["One Search, Everything","एक खोज, सब कुछ"],["Grantha, aushadhi, lecture, mood","ग्रंथ, औषधि, व्याख्यान, मन की स्थिति"]],
 ["suniye","🎧",["Aaj Suniye","आज सुनिए"],["Today's listening playlist","आज की सुनने की सूची"]],
 ["panchang","🌙",["Panchang & Festivals","पंचांग व त्योहार"],["Today's tithi and coming festivals","आज की तिथि और आने वाले त्योहार"]],
 ["shabd","अ",["Sanskrit — Word of the Day","संस्कृत — रोज़ एक शब्द"],["Word, sentence, voice, quiz","शब्द, वाक्य, आवाज़, प्रश्नोत्तरी"]],
 ["kids","🧒",["Children's Pathshala Games","बच्चों की पाठशाला खेल"],["Safe games, no ads, no chat","सुरक्षित खेल, न विज्ञापन, न चैट"]],
 ["qa","🙏",["Ask the Acharya","आचार्य से पूछें"],["Curated answers with references","संदर्भ सहित चुने हुए उत्तर"]],
 ["hubs","🧭",["Topic Hubs","विषय केंद्र"],["Gita, Tulsi, Sanskrit, 64 Kala","गीता, तुलसी, संस्कृत, ६४ कला"]]
];

function speak(text,langCode){
 try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=langCode||(hi()?"hi-IN":"en-IN");u.rate=0.92;speechSynthesis.speak(u)}catch(e){}
}
function markDiya(){var d=store("dgDiyaV1")||{};d[todayKey()]=1;store("dgDiyaV1",d)}

function panelYatra(el){
 var done=store("dgYatraV1")||{},sel=0;
 for(var i=0;i<7;i++){if(!done[i]){sel=i;break}if(i===6)sel=6}
 function render(){
  var y=YATRA[sel],allDone=YATRA.every(function(_,i){return done[i]});
  el.innerHTML="<h3>"+t("7-Day Gita Yatra","7-दिन गीता यात्रा")+"</h3><p>"+t("One verified verse a day. Read, reflect, mark the day — at your own pace, no hurry.","रोज़ एक सत्यापित श्लोक। पढ़ें, मनन करें, दिन पूर्ण करें — अपनी गति से, कोई जल्दी नहीं।")+"</p>"
  +'<div class="dgDays">'+YATRA.map(function(_,i){return '<button type="button" class="dgDay'+(i===sel?" sel":"")+(done[i]?" done":"")+'" data-day="'+i+'" aria-label="Day '+(i+1)+'">'+(done[i]?"✓":(i+1))+"</button>"}).join("")+"</div>"
  +"<p><b>"+t("Day","दिन")+" "+(sel+1)+" · "+esc(hi()?y.title[1]:y.title[0])+" · Gita "+y.ref+"</b></p>"
  +'<div class="dgVerse">'+esc(y.v)+"</div><p>"+esc(hi()?y.m[1]:y.m[0])+"</p>"
  +'<p class="dgNote">💭 '+esc(hi()?y.q[1]:y.q[0])+"</p>"
  +'<button type="button" class="dgBigBtn" id="dgYListen">🔊 '+t("Listen","सुनें")+'</button>'
  +'<a class="dgBigBtn ghost" href="/books/gita">'+t("Open full Gita","पूरी गीता खोलें")+"</a>"
  +'<button type="button" class="dgBigBtn'+(done[sel]?" done":"")+'" id="dgYDone">'+(done[sel]?"✓ "+t("Day complete","दिन पूर्ण"):t("Mark day complete","दिन पूर्ण करें"))+"</button>"
  +(allDone?'<p class="dgNote">🪔 '+t("Yatra complete. Begin again any time — the Gita gives something new each reading.","यात्रा पूर्ण। कभी भी फिर शुरू करें — गीता हर पाठ में कुछ नया देती है।")+"</p>":"");
  el.querySelectorAll(".dgDay").forEach(function(b){b.onclick=function(){sel=+b.getAttribute("data-day");render()}});
  el.querySelector("#dgYListen").onclick=function(){speak(y.v+" "+(hi()?y.m[1]:y.m[0]),"hi-IN")};
  el.querySelector("#dgYDone").onclick=function(){done[sel]=1;store("dgYatraV1",done);markDiya();render()};
 }
 render();
}
function panelDiya(el){
 var d=store("dgDiyaV1")||{},goal=store("dgDiyaGoal")||5;
 var now=new Date(),week=[];
 for(var i=6;i>=0;i--){var dt=new Date(now.getTime()-i*86400000);week.push(dt.getFullYear()+"-"+(dt.getMonth()+1)+"-"+dt.getDate())}
 var lit=week.filter(function(k){return d[k]}).length, today=!!d[todayKey()];
 el.innerHTML="<h3>"+t("Sadhana Diya","साधना दीप")+'</h3><div class="dgDiya">'+(today?"🪔":"🕯️")+"</div>"
 +"<p style='text-align:center'>"+(today?t("Today's diya is lit. Well done, quietly.","आज का दीप जल गया। शांत भाव से, बहुत बढ़िया।"):t("Light today's diya with two calm minutes of reading or listening.","दो शांत मिनट पढ़कर या सुनकर आज का दीप जलाएँ।"))+"</p>"
 +'<div class="dgDays" style="justify-content:center">'+week.map(function(k){return '<span class="dgDay'+(d[k]?" done":"")+'" style="display:inline-flex;align-items:center;justify-content:center">'+(d[k]?"🪔":"·")+"</span>"}).join("")+"</div>"
 +"<p class='dgNote'>"+t("This week: "+lit+" of your chosen "+goal+" days. Missed a day? No punishment, no guilt — the diya simply waits for you.","इस सप्ताह: आपके चुने "+goal+" दिनों में से "+lit+"। कोई दिन छूट गया? कोई सज़ा नहीं, कोई ग्लानि नहीं — दीप बस आपकी प्रतीक्षा करता है।")+"</p>"
 +'<div class="dgChips">'+[3,5,7].map(function(g){return '<button type="button" class="dgChip" data-goal="'+g+'">'+t(g+" days a week","सप्ताह में "+g+" दिन")+(goal===g?" ✓":"")+"</button>"}).join("")+"</div>"
 +(today?"":'<button type="button" class="dgBigBtn" id="dgLight">'+t("I read / listened today — light the diya","आज पढ़ा / सुना — दीप जलाएँ")+"</button>");
 el.querySelectorAll("[data-goal]").forEach(function(b){b.onclick=function(){store("dgDiyaGoal",+b.getAttribute("data-goal"));panelDiya(el)}});
 var lb=el.querySelector("#dgLight");if(lb)lb.onclick=function(){markDiya();panelDiya(el)};
}
function panelSearch(el){
 el.innerHTML="<h3>"+t("One Search, Everything","एक खोज, सब कुछ")+"</h3><p>"+t("Search grantha, aushadhi, lectures and more — in English or Hindi.","ग्रंथ, औषधि, व्याख्यान और बहुत कुछ खोजें — अंग्रेज़ी या हिंदी में।")+'</p>'
 +'<input class="dgBigSearch" id="dgBigQ" type="search" placeholder="'+t("Try: Gita, Tulsi, 2.47, dhyan…","लिखें: गीता, तुलसी, 2.47, ध्यान…")+'" aria-label="Search">'
 +'<div class="dgChips">'+MOODS.map(function(m,i){return '<button type="button" class="dgChip" data-mood="'+i+'">'+esc(hi()?m[1]:m[0])+"</button>"}).join("")+"</div>"
 +'<div class="dgBigRes" id="dgBigRes"></div>'
 +'<p class="dgNote">'+t("Mood suggestions are for reading and listening only — not medical advice. For illness or distress, please seek qualified help.","मन की स्थिति के सुझाव केवल पढ़ने-सुनने के लिए हैं — चिकित्सा सलाह नहीं। बीमारी या पीड़ा में योग्य सहायता लें।")+"</p>";
 var res=el.querySelector("#dgBigRes");
 function show(list){res.innerHTML=list.map(function(s){return '<a href="'+s[3]+'"><span>'+esc(hi()?s[1]:s[0])+"</span><small>"+esc(s[2])+"</small></a>"}).join("")||"<p>"+t("Nothing found — try Gita, Tulsi or Yoga.","कुछ नहीं मिला — गीता, तुलसी या योग लिखकर देखें।")+"</p>"}
 show(SEARCH.slice(0,6));
 el.querySelector("#dgBigQ").addEventListener("input",function(e){
  var q=e.target.value.trim().toLowerCase();if(!q){show(SEARCH.slice(0,6));return}
  show(SEARCH.filter(function(s){return (s[0]+" "+s[1]+" "+s[4]).toLowerCase().indexOf(q)>-1}));
 });
 el.querySelectorAll("[data-mood]").forEach(function(b){b.onclick=function(){
  var m=MOODS[+b.getAttribute("data-mood")];
  res.innerHTML=m[2].map(function(x){return '<a href="'+x[1]+'"><span>'+esc(x[0])+"</span><small>→</small></a>"}).join("");
 }});
}
function panelSuniye(el){
 var y=YATRA[dayNum()%7],w=WORDS[dayNum()%WORDS.length];
 var items=[
  [t("Today's Gita verse ","आज का गीता श्लोक ")+y.ref,y.v+" "+(hi()?y.m[1]:y.m[0])],
  [t("Sanskrit word: ","संस्कृत शब्द: ")+w[0],w[0]+"। "+w[4]+" "+(hi()?w[3]:w[2])],
  [t("A calm thought","एक शांत विचार"),hi()?"शान्तिर्मनसि वसति। आज दो मिनट शांत बैठकर श्वास देखें।":"Peace dwells in the mind. Sit calmly for two minutes today and watch the breath."]
 ];
 el.innerHTML="<h3>"+t("Aaj Suniye — Today's Listening","आज सुनिए")+"</h3><p>"+t("A short playlist for travel, work or rest. Voice is your device's own voice, so quality depends on your phone.","यात्रा, काम या विश्राम के लिए छोटी सूची। आवाज़ आपके फ़ोन की अपनी है, इसलिए गुणवत्ता फ़ोन पर निर्भर है।")+"</p>"
 +items.map(function(it,i){return '<div class="dgFest"><b>'+esc(it[0])+'</b><button type="button" class="dgBigBtn" data-play="'+i+'">▶ '+t("Play","सुनें")+"</button></div>"}).join("")
 +'<button type="button" class="dgBigBtn" id="dgPlayAll">▶ '+t("Play all","सब सुनें")+'</button><button type="button" class="dgBigBtn ghost" id="dgStop">⏸ '+t("Stop","रोकें")+"</button>"
 +'<a class="dgBigBtn ghost" href="/lectures">'+t("Full lectures","पूरे व्याख्यान")+"</a>";
 el.querySelectorAll("[data-play]").forEach(function(b){b.onclick=function(){speak(items[+b.getAttribute("data-play")][1],"hi-IN");markDiya()}});
 el.querySelector("#dgStop").onclick=function(){try{speechSynthesis.cancel()}catch(e){}};
 el.querySelector("#dgPlayAll").onclick=function(){
  try{speechSynthesis.cancel();items.forEach(function(it){var u=new SpeechSynthesisUtterance(it[1]);u.lang="hi-IN";u.rate=0.92;speechSynthesis.speak(u)});markDiya()}catch(e){}
 };
}
function tithiToday(){
 var epoch=Date.UTC(2000,0,6,18,14),syn=29.530588853;
 var dawn=new Date();dawn.setHours(6,0,0,0);var age=((dawn.getTime()-epoch)/86400000)%syn; /* udaya (sunrise) tithi */if(age<0)age+=syn;
 var idx=Math.floor(age/syn*30); /* 0-29 */
 var paksha=idx<15?0:1,num=idx%15;
 var name=(paksha===1&&num===14)?(hi()?"अमावस्या":"Amavasya"):(hi()?TITHI_HI[num]:TITHI[num]);
 return {name:name,paksha:paksha?(hi()?"कृष्ण पक्ष":"Krishna Paksha"):(hi()?"शुक्ल पक्ष":"Shukla Paksha")};
}
function panelPanchang(el){
 var th=tithiToday(),now=new Date();
 var days=[["Sunday","रविवार"],["Monday","सोमवार"],["Tuesday","मंगलवार"],["Wednesday","बुधवार"],["Thursday","गुरुवार"],["Friday","शुक्रवार"],["Saturday","शनिवार"]];
 var iso=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
 var upcoming=FEST.filter(function(f){return f[0]>=iso}).slice(0,6);
 var todayFest=FEST.filter(function(f){return f[0]===iso})[0];
 el.innerHTML="<h3>"+t("Panchang & Festivals","पंचांग व त्योहार")+"</h3>"
 +'<div class="dgVerse" style="text-align:center">'+esc(days[now.getDay()][hi()?1:0])+" · "+esc(th.paksha)+" "+esc(th.name)+"</div>"
 +(todayFest?'<p class="dgNote">🪔 '+t("Today: ","आज: ")+esc(hi()?todayFest[2]:todayFest[1])+' — <a href="'+todayFest[3]+'">'+t("read the related grantha","संबंधित ग्रंथ पढ़ें")+"</a></p>":"")
 +"<p><b>"+t("Coming festivals","आने वाले त्योहार")+"</b></p>"
 +upcoming.map(function(f){var d=new Date(f[0]+"T00:00:00");return '<div class="dgFest"><b><a href="'+f[3]+'" style="color:#173D2C">'+esc(hi()?f[2]:f[1])+"</a></b><span>"+d.toLocaleDateString(hi()?"hi-IN":"en-IN",{day:"numeric",month:"long",year:"numeric"})+"</span></div>"}).join("")
 +'<p class="dgNote">'+t("Tithi is calculated astronomically (approx., New Delhi reference) and festival dates are cross-checked; your local panchang may differ by a day in some regions. For vrat decisions, follow your family tradition.","तिथि खगोलीय गणना से है (लगभग, नई दिल्ली संदर्भ) और त्योहार तिथियाँ मिलान की हुई हैं; कुछ क्षेत्रों में स्थानीय पंचांग एक दिन भिन्न हो सकता है। व्रत के लिए अपनी पारिवारिक परंपरा का पालन करें।")+"</p>";
}
function panelShabd(el){
 var w=WORDS[dayNum()%WORDS.length],quizOn=false,qi=0,score=0;
 function render(){
  if(!quizOn){
   el.innerHTML="<h3>"+t("Sanskrit — Word of the Day","संस्कृत — रोज़ एक शब्द")+'</h3><div class="dgWord">'+esc(w[0])+"</div>"
   +"<p style='text-align:center'><i>"+esc(w[1])+"</i> · "+esc(hi()?w[3]:w[2])+"</p>"
   +'<div class="dgVerse" style="text-align:center">'+esc(w[4])+"<br><small>"+esc(w[5])+"</small></div>"
   +'<div style="text-align:center"><button type="button" class="dgBigBtn" id="dgWordSay">🔊 '+t("Listen","सुनें")+'</button>'
   +'<button type="button" class="dgBigBtn ghost" id="dgQuiz">'+t("Weekly quiz","साप्ताहिक प्रश्नोत्तरी")+"</button>"
   +'<a class="dgBigBtn ghost" href="/pathshala">'+t("Pathshala","पाठशाला")+"</a></div>";
   el.querySelector("#dgWordSay").onclick=function(){speak(w[0]+"। "+w[4],"hi-IN");markDiya()};
   el.querySelector("#dgQuiz").onclick=function(){quizOn=true;qi=0;score=0;render()};
   return;
  }
  if(qi>=5){el.innerHTML="<h3>"+t("Quiz complete","प्रश्नोत्तरी पूर्ण")+"</h3><p class='dgNote'>🪔 "+t("You answered "+score+" of 5. Come back tomorrow for a new word.","आपने 5 में से "+score+" सही उत्तर दिए। कल नए शब्द के लिए फिर आएँ।")+'</p><button type="button" class="dgBigBtn" id="dgBack">'+t("Back to today's word","आज के शब्द पर लौटें")+"</button>";
   el.querySelector("#dgBack").onclick=function(){quizOn=false;render()};markDiya();return}
  var qw=WORDS[(dayNum()+qi*3)%WORDS.length];
  var opts=[qw,WORDS[(dayNum()+qi*3+4)%WORDS.length],WORDS[(dayNum()+qi*3+8)%WORDS.length]].sort(function(){return 0.5-Math.random()});
  el.innerHTML="<h3>"+t("What does this mean?","इसका अर्थ क्या है?")+'</h3><div class="dgWord">'+esc(qw[0])+"</div>"
  +'<div class="dgKidsOpts" style="grid-template-columns:1fr">'+opts.map(function(o){return '<button type="button" data-w="'+esc(o[0])+'">'+esc(hi()?o[3]:o[2])+"</button>"}).join("")+"</div>";
  el.querySelectorAll("[data-w]").forEach(function(b){b.onclick=function(){
   if(b.getAttribute("data-w")===qw[0]){score++;b.className="right"}else b.className="wrong";
   setTimeout(function(){qi++;render()},650);
  }});
 }
 render();
}
function panelKids(el){
 var qi=0,score=0;
 function render(){
  if(qi>=KIDS.length){el.innerHTML="<h3>"+t("Well done!","शाबाश!")+"</h3><p class='dgNote'>🌸 "+t("You finished the game with "+score+" of "+KIDS.length+" correct. Play again tomorrow with family.","खेल पूर्ण — "+KIDS.length+" में से "+score+" सही। कल परिवार के साथ फिर खेलें।")+'</p><button type="button" class="dgBigBtn" id="dgAgain">'+t("Play again","फिर खेलें")+"</button>";
   el.querySelector("#dgAgain").onclick=function(){qi=0;score=0;render()};return}
  var k=KIDS[qi];
  el.innerHTML="<h3>"+t("Children's Pathshala Games","बच्चों की पाठशाला खेल")+"</h3><p class='dgNote'>"+t("Safe for children: no ads, no chat, no data collected, no outside links in this game.","बच्चों के लिए सुरक्षित: न विज्ञापन, न चैट, न डेटा, इस खेल में कोई बाहरी लिंक नहीं।")+"</p>"
  +"<p><b>"+esc(hi()?k.q[1]:k.q[0])+"</b></p>"
  +'<div class="dgKidsOpts">'+k.opts.map(function(o,i){return '<button type="button" data-i="'+i+'">'+esc(o)+"</button>"}).join("")+"</div>";
  el.querySelectorAll("[data-i]").forEach(function(b){b.onclick=function(){
   if(+b.getAttribute("data-i")===k.a){score++;b.className="right"}else b.className="wrong";
   setTimeout(function(){qi++;render()},700);
  }});
 }
 render();
}
function panelQA(el){
 el.innerHTML="<h3>"+t("Ask the Acharya","आचार्य से पूछें")+"</h3><p>"+t("Chosen questions are answered here with grantha references. No live chat — answers are read, checked, then published.","चुने हुए प्रश्नों के उत्तर यहाँ ग्रंथ-संदर्भ सहित दिए जाते हैं। लाइव चैट नहीं — उत्तर जाँचकर प्रकाशित होते हैं।")+"</p>"
 +QA.map(function(x){return '<div class="dgQA"><b>'+esc(hi()?x[0][1]:x[0][0])+"</b><p>"+esc(hi()?x[1][1]:x[1][0])+"</p></div>"}).join("")
 +"<p><b>"+t("Your question","आपका प्रश्न")+'</b></p><textarea id="dgQText" placeholder="'+t("Write your question…","अपना प्रश्न लिखें…")+'"></textarea>'
 +'<button type="button" class="dgBigBtn" id="dgQSend">'+t("Send by email","ईमेल से भेजें")+'</button><span id="dgQMsg"></span>'
 +'<p class="dgNote">'+t("Questions open your own email app to contact@thedivinegurukul.in. Medical questions cannot be answered here — please consult a doctor.","प्रश्न आपके ईमेल ऐप से contact@thedivinegurukul.in पर जाते हैं। चिकित्सा प्रश्नों के उत्तर यहाँ नहीं दिए जा सकते — चिकित्सक से सलाह लें।")+"</p>";
 el.querySelector("#dgQSend").onclick=function(){
  var q=el.querySelector("#dgQText").value.trim();
  if(!q){el.querySelector("#dgQMsg").textContent=t("Please write a question first.","पहले प्रश्न लिखें।");return}
  location.href="mailto:contact@thedivinegurukul.in?subject="+encodeURIComponent("Acharya se prashn / Question for the Acharya")+"&body="+encodeURIComponent(q);
 };
}
function panelHubs(el){
 var hubs=[
  ["/topics/gita-hindi-arth.html","Bhagavad Gita Hindi Arth","भगवद्गीता हिंदी अर्थ","Karma, samatva, shanti — verse by verse"],
  ["/topics/tulsi-aushadhi.html","Tulsi & Aushadhi","तुलसी व औषधि","Traditional knowledge, honestly labelled"],
  ["/topics/sanskrit-seekhein.html","Learn Sanskrit","संस्कृत सीखें","Varnamala, daily word, Pathshala"],
  ["/topics/64-kala.html","64 Kalas","६४ कला","The sixty-four arts of Bharat"]
 ];
 el.innerHTML="<h3>"+t("Topic Hubs","विषय केंद्र")+"</h3><p>"+t("One door for each great subject — grantha, lecture and learning together.","हर बड़े विषय के लिए एक द्वार — ग्रंथ, व्याख्यान और शिक्षा साथ-साथ।")+"</p>"
 +'<div class="dgBigRes">'+hubs.map(function(h){return '<a href="'+h[0]+'"><span><b>'+esc(hi()?h[2]:h[1])+"</b><br><small>"+esc(h[3])+"</small></span><small>→</small></a>"}).join("")+"</div>";
}
var PANELS={yatra:panelYatra,diya:panelDiya,search:panelSearch,suniye:panelSuniye,panchang:panelPanchang,shabd:panelShabd,kids:panelKids,qa:panelQA,hubs:panelHubs};

function build(){
 if(document.getElementById("dgBig"))return;
 var anchor=document.getElementById("homeLayer");if(!anchor||!anchor.querySelector(".dgDittoHome"))return;
 var sec=document.createElement("div");sec.id="dgBig";sec.setAttribute("aria-label","Gurukul daily practice");
 sec.innerHTML='<div class="dgBigIn"><div class="dgBigEye">'+t("ROZ KA ABHYAS","रोज़ का अभ्यास")+"</div><h2>"+t("Begin today, gently","आज से शुरू करें, शांत भाव से")+'</h2><p class="dgBigSub">'+t("A seven-day journey, a daily diya, listening, panchang and learning — small steps, every day.","सात दिन की यात्रा, रोज़ का दीप, श्रवण, पंचांग और शिक्षा — छोटे कदम, हर दिन।")+'</p>'
 +'<div class="dgBigGrid">'+CARDS.map(function(c){return '<button type="button" class="dgBigCard" data-big="'+c[0]+'" aria-expanded="false"><span class="dgBigIco" aria-hidden="true">'+c[1]+"</span><b>"+esc(hi()?c[2][1]:c[2][0])+"</b><span>"+esc(hi()?c[3][1]:c[3][0])+"</span></button>"}).join("")+"</div>"
 +'<div class="dgBigPanel" id="dgBigPanel" hidden></div></div>';
 anchor.appendChild(sec);
 var panel=sec.querySelector("#dgBigPanel");
 sec.querySelectorAll("[data-big]").forEach(function(b){
  b.onclick=function(){
   var key=b.getAttribute("data-big"),was=b.getAttribute("aria-expanded")==="true";
   sec.querySelectorAll("[data-big]").forEach(function(x){x.setAttribute("aria-expanded","false")});
   if(was){panel.hidden=true;panel.innerHTML="";return}
   b.setAttribute("aria-expanded","true");panel.hidden=false;
   PANELS[key](panel);
   panel.scrollIntoView({behavior:"smooth",block:"start"});
  };
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
new MutationObserver(function(){build()}).observe(document.documentElement,{childList:true,subtree:true});
window.dgBigTithi=tithiToday;
})();
