

var GG={level:'prarambhik',picked:{},marked:{},testAns:{},testDone:{},dppAns:{}};
var GG_UI={
 para:{en:'Para Vidya — knowledge of the Self: Veda, Upanishad, Gita, Darshana, dhyaan and character. Apara Vidya — knowledge for life: languages, ganit, prakriti vigyaan, kala, Ayurveda and practical skills. In the Gurukul both grow together, like two wings of one bird.',
       hi:'परा विद्या — आत्म-ज्ञान: वेद, उपनिषद, गीता, दर्शन, ध्यान व चरित्र। अपरा विद्या — जीवन-ज्ञान: भाषाएँ, गणित, प्रकृति विज्ञान, कला, आयुर्वेद व व्यावहारिक कौशल। गुरुकुल में दोनों साथ बढ़ते हैं, एक ही पक्षी के दो पंखों की तरह।'},
 batch:{en:'Batch',hi:'बैच'},starts:{en:'Starts',hi:'आरंभ'},validity:{en:'Full academic year',hi:'पूर्ण शैक्षणिक वर्ष'},
 medium:{en:'Hindi + English + Sanskrit',hi:'हिन्दी + अंग्रेज़ी + संस्कृत'},
 viewSyllabus:{en:'View syllabus',hi:'पाठ्यक्रम देखें'},pickBatch:{en:'Pick this batch',hi:'यह बैच चुनें'},
 picked:{en:'Picked for this visit',hi:'इस यात्रा हेतु चुना गया'},
 sevaNote:{en:'All lessons and the syllabus are open to read here; linked books and lectures open in the Granthagar and Lecture Theatre.',hi:'सभी पाठ व पाठ-क्रम यहाँ खुले हैं; जुड़े ग्रंथ व व्याख्यान ग्रन्थागार व व्याख्यान-गृह में खुलते हैं।'},
 subjects:{en:'Subjects',hi:'विषय'},term1:{en:'Term 1 (Apr–Jul)',hi:'सत्र 1 (अप्रैल–जुलाई)'},
 term2:{en:'Term 2 (Aug–Nov)',hi:'सत्र 2 (अगस्त–नवंबर)'},term3:{en:'Term 3 (Dec–Mar)',hi:'सत्र 3 (दिसंबर–मार्च)'},
 subject:{en:'Subject',hi:'विषय'},timetable:{en:'Weekly timetable',hi:'साप्ताहिक समय-सारणी'},
 dincharya:{en:'Gurukul dincharya',hi:'गुरुकुल दिनचर्या'},calendar:{en:'Annual calendar',hi:'वार्षिक कैलेंडर'},
 beginStudy:{en:'How study begins',hi:'अध्ययन कैसे आरंभ करें'},graduate:{en:'Qualities of a Gurukul graduate',hi:'गुरुकुल स्नातक के गुण'},
 homeTrack:{en:'Ghar par Gurukul shiksha (home-study track)',hi:'घर पर गुरुकुल शिक्षा (गृह-अध्ययन)'},
 languages:{en:'Languages track',hi:'भाषा-पथ'},exams:{en:'Assessments & promotion',hi:'मूल्यांकन व प्रोन्नति'},
 studySummary:{en:'Study summary (this visit)',hi:'अध्ययन-सार (इस यात्रा)'},
 downloadSyllabus:{en:'Download syllabus',hi:'पाठ्यक्रम डाउनलोड करें'},
 affordable:{en:'Gyaan for every home — open to read for everyone. Sample fees only show how a batch could be structured; there is no admission form and no payment anywhere in the Gurukul.',hi:'हर घर हेतु ज्ञान — सबके लिए पढ़ने को खुला। नमूना शुल्क केवल बैच की संरचना दिखाते हैं; गुरुकुल में कहीं कोई प्रवेश-फ़ॉर्म या भुगतान नहीं है।'}
};
function ggT(k){return su(GG_UI[k]||{en:k,hi:k})}
var GG_LEVELS=[
 {id:'prarambhik',en:'Prarambhik (Class 1–4)',hi:'प्रारंभिक (कक्षा 1–4)',classes:[1,2,3,4],img:'/assets/img/7400f0aa1ed24eb690c0.webp'},
 {id:'madhyama',en:'Madhyama (Class 5–8)',hi:'मध्यमा (कक्षा 5–8)',classes:[5,6,7,8],img:'/assets/img/c47e8d476803d1eb48b4.webp'},
 {id:'uttama',en:'Uttama (Class 9–12)',hi:'उत्तमा (कक्षा 9–12)',classes:[9,10,11,12],img:'/assets/img/50cd6c8c91d52b467f23.webp'}
];
var GG_SUBJECTS=[
 ['Sanskrit Bhasha & Vyakaran','संस्कृत भाषा व व्याकरण','Para+Apara'],
 ['Veda & Mantra','वेद व मंत्र','Para'],
 ['Bhagavad Gita & Upanishad','भगवद्गीता व उपनिषद','Para'],
 ['Itihasa-Purana','इतिहास-पुराण','Para+Apara'],
 ['Darshana','दर्शन','Para'],
 ['Ayurveda & Aushadhi','आयुर्वेद व औषधि','Apara'],
 ['Yoga & Dhyaan','योग व ध्यान','Para+Apara'],
 ['Shastra & Shastra — scripture & disciplined strength','शास्त्र व शस्त्र — ग्रंथ व अनुशासित शक्ति','Apara'],
 ['Kala & Sangeet (64 Kalas)','कला व संगीत (64 कलाएँ)','Apara'],
 ['Languages — Hindi, English & more','भाषाएँ — हिन्दी, अंग्रेज़ी व अन्य','Apara'],
 ['Ganit','गणित','Apara'],
 ['Prakriti Vigyaan','प्रकृति विज्ञान','Apara'],
 ['Seva & Charitra','सेवा व चरित्र','Para']
];
var GG_UNITS={
 'Sanskrit Bhasha & Vyakaran':[['Varnamala, shabda-roop basics','वर्णमाला, शब्द-रूप मूल'],['Sandhi, karaka, simple vakya','संधि, कारक, सरल वाक्य'],['Samasa, dhatu-roop, conversation','समास, धातु-रूप, वार्तालाप']],
 'Veda & Mantra':[['Shanti mantras, Gayatri','शांति मंत्र, गायत्री'],['Selected Rigveda suktas','चयनित ऋग्वेद सूक्त'],['Svara and chanting practice','स्वर व पाठ अभ्यास']],
 'Bhagavad Gita & Upanishad':[['Gita chapters 1–6 with meaning','गीता अध्याय 1–6 अर्थ सहित'],['Gita chapters 7–12, Isha-Kena','गीता अध्याय 7–12, ईश-केन'],['Gita chapters 13–18, Katha-Mandukya','गीता अध्याय 13–18, कठ-माण्डूक्य']],
 'Itihasa-Purana':[['Ramayana — Bala to Sundara kand','रामायण — बाल से सुंदर कांड'],['Mahabharata — main parvas','महाभारत — मुख्य पर्व'],['Bhagavata and Purana stories','भागवत व पुराण कथाएँ']],
 'Darshana':[['Six darshanas introduction','षड्दर्शन परिचय'],['Yoga and Samkhya basics','योग व सांख्य मूल'],['Vedanta — Atman and Brahman','वेदांत — आत्मा व ब्रह्म']],
 'Ayurveda & Aushadhi':[['Dinacharya and ritucharya','दिनचर्या व ऋतुचर्या'],['Tridosha and food wisdom','त्रिदोष व आहार-ज्ञान'],['Aushadhi identification and safety','औषधि पहचान व सुरक्षा']],
 'Yoga & Dhyaan':[['Asana foundation and Surya Namaskar','आसन आधार व सूर्य नमस्कार'],['Pranayama and dharana','प्राणायाम व धारणा'],['Dhyaan, yoga nidra, Yoga Sutras','ध्यान, योग निद्रा, योग सूत्र']],
 'Shastra & Shastra — scripture & disciplined strength':[['Shastra study habits; safe physical discipline, akhada exercise and self-defence awareness (educational, supervised)','शास्त्र अध्ययन आदतें; सुरक्षित शारीरिक अनुशासन, अखाड़ा व्यायाम व आत्मरक्षा जागरूकता (शैक्षणिक, निरीक्षण सहित)'],['Traditional games, lathi basics with safety rules','पारंपरिक खेल, सुरक्षा नियमों सहित लाठी मूल'],['Strength, courage and restraint — shakti with dharma','शक्ति, साहस व संयम — धर्म सहित शक्ति']],
 'Kala & Sangeet (64 Kalas)':[['Drawing, rangoli, basic sangeet','चित्रकला, रंगोली, मूल संगीत'],['Veena/vocal basics, nritya introduction','वीणा/गायन मूल, नृत्य परिचय'],['Chosen kala specialisation','चयनित कला विशेषज्ञता']],
 'Languages — Hindi, English & more':[['Hindi reading-writing, English basics','हिन्दी पठन-लेखन, अंग्रेज़ी मूल'],['One Indian language added (Marathi/Bengali/Tamil/Telugu/Gujarati/Kannada/Malayalam/Punjabi)','एक भारतीय भाषा जोड़ी जाती है (मराठी/बंगाली/तमिल/तेलुगु/गुजराती/कन्नड़/मलयालम/पंजाबी)'],['Progressive multi-language track towards many languages, one by one','क्रमिक बहु-भाषा पथ — एक-एक करके अनेक भाषाएँ']],
 'Ganit':[['Numbers, Vedic ganit tricks','संख्या, वैदिक गणित युक्तियाँ'],['Algebra and geometry basics','बीजगणित व ज्यामिति मूल'],['Applied ganit and reasoning','व्यावहारिक गणित व तर्क']],
 'Prakriti Vigyaan':[['Plants, water, seasons observation','पौधे, जल, ऋतु अवलोकन'],['Earth, sky and simple experiments','पृथ्वी, आकाश व सरल प्रयोग'],['Environment and sustainable living','पर्यावरण व सतत जीवन']],
 'Seva & Charitra':[['Cleanliness, helping, gratitude','स्वच्छता, सहायता, कृतज्ञता'],['Seva projects and teamwork','सेवा परियोजनाएँ व टीम-कार्य'],['Leadership with humility','विनम्रता सहित नेतृत्व']]
};
function ggBatchFee(cls){return 4999+cls*500}
function ggBatchCard(cls){var lvl=GG_LEVELS.filter(function(l){return l.classes.indexOf(cls)>=0})[0];
 var fee=ggBatchFee(cls),mrp=Math.round(fee*1.8);
 return '<article class="cr-card"><button type="button" class="ph" onclick="openBatch('+cls+')" aria-label="Class '+cls+'"><img src="'+lvl.img+'" alt="Class '+cls+' Gurukul batch" loading="lazy"></button>'
 +'<div class="st-body"><span class="cr-meta"><span class="cr-chip">'+esc(su(lvl))+'</span><span class="cr-chip">'+ggT('medium')+'</span></span>'
 +'<button type="button" class="st-title" onclick="openBatch('+cls+')">'+(lang==='hi'?'कक्षा '+cls+' बैच — गुरु ज्ञान':'Class '+cls+' Batch — Guru Gyaan')+'</button>'
 +'<span class="st-hi">'+ggT('starts')+': '+(lang==='hi'?'अप्रैल (नया शैक्षणिक वर्ष)':'April (new academic year)')+' · '+ggT('validity')+'</span>'
 +'<span class="st-hi">✓ '+GG_SUBJECTS.length+' '+ggT('subjects')+' · ✓ '+(lang==='hi'?'साप्ताहिक समय-सारणी':'Weekly timetable')+' · ✓ '+(lang==='hi'?'परीक्षा व अध्ययन-सार':'Exams & study summary')+'</span>'
 +'<span class="st-priceRow"><span class="st-del">'+(lang==='hi'?'यहाँ निःशुल्क पढ़ें · नमूना पाठ्यक्रम, कोई भुगतान नहीं':'Free to read here · sample syllabus, no payment')+'</span></span>'
 +'<span class="st-actions"><button type="button" class="st-add" onclick="openBatch('+cls+')">'+ggT('viewSyllabus')+'</button>'
 +'<button type="button" class="st-buy" onclick="batchSeva('+cls+')">'+(GG.picked[cls]?'✓ '+ggT('picked'):ggT('pickBatch'))+'</button></span></div></article>'}
function renderGuruGyaan(){var grid=document.getElementById('ggGrid');if(!grid)return;
 document.getElementById('ggIntro').innerHTML='<div class="st-note">'+ggT('para')+'<br><b>'+ggT('affordable')+'</b></div>';
 document.getElementById('ggLevels').innerHTML=GG_LEVELS.map(function(l){
  return '<button type="button" role="tab" aria-selected="'+(GG.level===l.id)+'" class="st-cat'+(GG.level===l.id?' on':'')+'" onclick="setGGLevel(\''+l.id+'\')"><img src="'+l.img+'" alt="" loading="lazy"><small>'+esc(su(l))+'</small></button>'}).join('');
 var lvl=GG_LEVELS.filter(function(l){return l.id===GG.level})[0];
 grid.innerHTML=lvl.classes.map(ggBatchCard).join('');
 document.getElementById('ggMore').innerHTML=ggMoreHTML();
}
function setGGLevel(id){GG.level=id;renderGuruGyaan()}
function batchSeva(cls){sevaNotice('batch')}
function ggTable(head,rows){return '<div class="gg-tableWrap"><table class="gg-table"><thead><tr>'+head.map(function(h){return '<th>'+esc(h)+'</th>'}).join('')+'</tr></thead><tbody>'
 +rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function ggMoreHTML(){var hi=lang==='hi';
 var din=ggTable([hi?'समय':'Time',hi?'गतिविधि':'Activity'],[
  ['04:30–05:30',hi?'जागरण, शौच, स्नान, संध्या व ध्यान':'Wake, cleanliness, bath, sandhya and dhyaan'],
  ['05:30–06:30',hi?'योग, प्राणायाम व शारीरिक अनुशासन':'Yoga, pranayama and physical discipline'],
  ['06:30–08:30',hi?'वेद-पाठ व संस्कृत':'Veda path and Sanskrit'],
  ['08:30–09:30',hi?'भोजन व विश्राम':'Food and rest'],
  ['09:30–12:30',hi?'मुख्य विषय — गीता, गणित, भाषाएँ':'Main subjects — Gita, ganit, languages'],
  ['12:30–14:00',hi?'भोजन, विश्राम, सेवा':'Food, rest, seva'],
  ['14:00–16:30',hi?'आयुर्वेद, कला, प्रकृति विज्ञान':'Ayurveda, kala, prakriti vigyaan'],
  ['16:30–18:00',hi?'खेल, अखाड़ा, बाग-सेवा':'Games, akhada, garden seva'],
  ['18:00–19:30',hi?'आरती, चालीसा-पाठ, कथा':'Aarti, chalisa path, katha'],
  ['19:30–21:00',hi?'स्वाध्याय व दिन-चिंतन':'Self-study and day reflection'],
  ['21:00',hi?'शयन':'Sleep']]);
 var cal=ggTable([hi?'माह':'Month',hi?'कार्यक्रम':'Event'],[
  [hi?'अप्रैल':'April',hi?'नया सत्र आरंभ, गुरु-पूजन':'New session begins, Guru pujan'],
  [hi?'जुलाई':'July',hi?'गुरु पूर्णिमा, सत्र 1 मूल्यांकन':'Guru Purnima, Term 1 assessment'],
  [hi?'अगस्त–सितंबर':'Aug–Sep',hi?'जन्माष्टमी, गणेश चतुर्थी, संस्कृत सप्ताह':'Janmashtami, Ganesh Chaturthi, Sanskrit week'],
  [hi?'अक्टूबर–नवंबर':'Oct–Nov',hi?'नवरात्रि, दीपावली अवकाश, सत्र 2 परीक्षा':'Navratri, Deepavali break, Term 2 exams'],
  [hi?'जनवरी':'January',hi?'मकर संक्रांति, कला-उत्सव':'Makar Sankranti, kala festival'],
  [hi?'फरवरी–मार्च':'Feb–Mar',hi?'महाशिवरात्रि, वार्षिक परीक्षा, प्रोन्नति व समापन':'Mahashivaratri, annual exams, promotion and closing']]);
 function card(title,body){return '<div class="card"><h3>'+title+'</h3><p>'+body+'</p></div>'}
 return '<h3 style="font-family:Cormorant Garamond,serif;font-size:1.8rem;margin:28px 0 4px">'+ggT('dincharya')+'</h3>'+din
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.8rem;margin:24px 0 4px">'+ggT('calendar')+'</h3>'+cal
 +'<div class="gg-cards">'
 +card(ggT('beginStudy'),hi?'1) बैच चुनें और पाठ्यक्रम पढ़ें। 2) दिनचर्या व साप्ताहिक समय-सारणी घर पर अपनाएँ। 3) जुड़े ग्रंथ व व्याख्यान पढ़ें। 4) इस यात्रा में अभ्यास-परीक्षाएँ दें। घर से पढ़ने वालों हेतु गृह-अध्ययन पथ भी दिया गया है।':'1) Choose a batch and read the syllabus. 2) Follow the dincharya and weekly timetable at home. 3) Read the linked granthas and lectures. 4) Take the practice tests in this visit. A home-study track is also given.')
 +card(ggT('graduate'),hi?'शास्त्र-ज्ञान, संस्कृत-संवाद, अनुशासन, सेवा-भाव, साहस व संयम, कला-कौशल, प्रकृति-प्रेम और धर्म सहित निर्णय-क्षमता — गुरुकुल स्नातक के गुण हैं।':'Shastra knowledge, Sanskrit conversation, discipline, seva, courage with restraint, kala skills, love of nature and dharmic decision-making — the qualities of a Gurukul graduate.')
 +card(ggT('homeTrack'),hi?'घर पर: प्रातः दिनचर्या, 30 मिनट संस्कृत, 30 मिनट गीता/कथा, योग व ध्यान, सप्ताहांत आरती-चालीसा पाठ, और मासिक प्रगति-चिंतन। बड़ों का मार्गदर्शन गुरु-भाव से हो।':'At home: morning dincharya, 30 minutes Sanskrit, 30 minutes Gita/katha, yoga and dhyaan, weekend aarti-chalisa path, and monthly progress reflection, guided by elders in the spirit of the guru.')
 +card(ggT('languages'),hi?'संस्कृत व हिन्दी से आरंभ, फिर अंग्रेज़ी, फिर एक-एक करके अन्य भारतीय भाषाएँ — प्रेरणा अनेक भाषाएँ सीखने की है, गति विद्यार्थी की क्षमता अनुसार।':'Begin with Sanskrit and Hindi, then English, then other Indian languages one by one — inspired by learning many languages, at a pace suited to the student.')
 +card(ggT('exams'),hi?'प्रत्येक सत्र के अंत में विषय-मूल्यांकन, वार्षिक परीक्षा, पाठ व आचरण मूल्यांकन। प्रोन्नति हेतु: न्यूनतम 60% अंक, नियमित उपस्थिति/अभ्यास, और गुरु-मूल्यांकन में संतोषजनक चरित्र व सेवा।':'Subject assessment at each term end, annual examination, recitation and conduct assessment. Promotion needs: minimum 60% marks, regular attendance/practice, and satisfactory character and seva in guru assessment.')
 +'</div>';
}
function openBatch(cls){var lvl=GG_LEVELS.filter(function(l){return l.classes.indexOf(cls)>=0})[0];var hi=lang==='hi';
 var rows=GG_SUBJECTS.map(function(s){var u=GG_UNITS[s[0]];
  return [(hi?s[1]:s[0])+' ('+s[2]+')',hi?u[0][1]:u[0][0],hi?u[1][1]:u[1][0],hi?u[2][1]:u[2][0]]});
 var tt=ggTable([hi?'दिन':'Day',hi?'प्रातः':'Morning',hi?'मध्य':'Midday',hi?'सायं':'Evening'],[
  [hi?'सोम':'Mon','Sanskrit + Veda','Gita + Ganit','Yoga + Aarti'],
  [hi?'मंगल':'Tue','Sanskrit + Mantra','Languages + Prakriti','Kala + Chalisa'],
  [hi?'बुध':'Wed','Veda + Darshana','Ayurveda + Ganit','Shastra discipline + Seva'],
  [hi?'गुरु':'Thu','Sanskrit + Gita','Itihasa-Purana + Languages','Sangeet + Dhyaan'],
  [hi?'शुक्र':'Fri','Upanishad + Mantra','Ganit + Prakriti','Kala + Katha'],
  [hi?'शनि':'Sat','Revision + Path','Seva project + Games','Aarti Sangrah + Reflection'],
  [hi?'रवि':'Sun',hi?'विश्राम, चिंतन, स्वाध्याय':'Rest, reflection, self-study','','']]);
 var testsDone=Object.keys(GG.testDone).length;
 var html='<button class="closeX" onclick="closeDetail()" aria-label="'+stT('close')+'">✕</button>'
 +'<span class="tag">'+esc(su(lvl))+'</span><h3 style="font-family:Cormorant Garamond,serif;font-size:2.1rem;margin:6px 0">'
 +(hi?'कक्षा '+cls+' — वार्षिक पाठ्यक्रम':'Class '+cls+' — Annual Syllabus')+'</h3>'
 +'<p>'+ggT('para')+'</p><p><b>'+ggT('starts')+':</b> '+(hi?'अप्रैल':'April')+' · <b>'+ggT('validity')+'</b> · '+ggT('medium')
 '</p><p class="st-hi">'+(hi?'यहाँ निःशुल्क पढ़ें · नमूना पाठ्यक्रम, कोई भुगतान नहीं':'Free to read here · sample syllabus, no payment')+'</p>'
 +'<div class="st-actions" style="max-width:560px"><button type="button" class="st-buy" onclick="batchSeva('+cls+')">'+(GG.picked[cls]?'✓ '+ggT('picked'):ggT('pickBatch'))+'</button>'
 +'<button type="button" class="st-add" onclick="downloadSyllabus('+cls+')">'+ggT('downloadSyllabus')+'</button></div>'
 +'<p class="st-hi">'+ggT('sevaNote')+'</p>'
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.7rem;margin:22px 0 4px">'+ggT('subjects')+' — '+(hi?'सत्र अनुसार':'term-wise')+'</h3>'
 +ggTable([ggT('subject'),ggT('term1'),ggT('term2'),ggT('term3')],rows)
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.7rem;margin:22px 0 4px">'+ggT('timetable')+'</h3>'+tt
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.7rem;margin:22px 0 4px">'+ggT('studySummary')+'</h3>'
 +'<div class="cr-mod"><p>'+(hi?'इस यात्रा में पूर्ण पाठ: ':'Lessons completed this visit: ')+'<b>'+Object.keys(CR.done).length+'</b> · '
 +(hi?'परीक्षाएँ दीं: ':'Tests attempted: ')+'<b>'+testsDone+'</b> · '
 +(hi?'चुने बैच: ':'Picked batches: ')+'<b>'+Object.keys(GG.picked).length+'</b></p>'
 +'<p class="st-hi">'+(hi?'यह सार केवल इस यात्रा का है।':'This summary reflects only this visit.')+'</p></div>';
 document.getElementById('stDetailSheet').innerHTML=html;
 document.getElementById('stDetail').classList.add('open');
 document.getElementById('stDetail').scrollTop=0;
}
function downloadSyllabus(cls){var hi=lang==='hi';var lines=['Divine Gurukul — Guru Gyaan '+(hi?'कक्षा ':'Class ')+cls+' '+(hi?'वार्षिक पाठ्यक्रम':'Annual Syllabus'),''];
 GG_SUBJECTS.forEach(function(s){var u=GG_UNITS[s[0]];
  lines.push((hi?s[1]:s[0])+' ('+s[2]+')');
  lines.push('  '+ggT('term1')+': '+(hi?u[0][1]:u[0][0]));
  lines.push('  '+ggT('term2')+': '+(hi?u[1][1]:u[1][0]));
  lines.push('  '+ggT('term3')+': '+(hi?u[2][1]:u[2][0]));});
 lines.push('',ggT('para'));
 downloadText('guru-gyaan-class-'+cls+'-syllabus.txt',lines.join('\n'));toast(ggT('downloadSyllabus'))}

var LIVE_TPL=[
 ['06:00','Pratah Yoga & Pranayama','प्रातः योग व प्राणायाम','All batches'],
 ['07:30','Sanskrit Path — Varnamala to Vakya','संस्कृत पाठ — वर्णमाला से वाक्य','Prarambhik + Madhyama'],
 ['09:00','Bhagavad Gita Adhyayan','भगवद्गीता अध्ययन','Madhyama + Uttama'],
 ['11:00','Aushadhi Pehchan — Plant of the Day','औषधि पहचान — आज का पौधा','All batches'],
 ['16:00','Ekagrata — Focus Sadhana','एकाग्रता — फोकस साधना','Courses'],
 ['18:30','Aarti & Chalisa Path','आरती व चालीसा पाठ','All batches'],
 ['20:00','Nirnay Shakti — Decision Wisdom','निर्णय शक्ति — फैसला ज्ञान','Courses']
];
function renderLive(){var box=document.getElementById('liveList');if(!box)return;var hi=lang==='hi';
 document.getElementById('liveNote').textContent=hi
  ?'लाइव कक्षा सेवा अभी उपलब्ध नहीं है — इस पर काम चल रहा है। तब तक कक्षाएँ चिह्नित करके इस यात्रा का पठन तय करें और जुड़े ग्रंथ/व्याख्यान पढ़ें।'
   :'Live classes are not available yet — work is in progress. For now, mark classes to plan this visit\'s reading and read the linked books and lectures.';
 var today=new Date();
 box.innerHTML=LIVE_TPL.map(function(c,i){var key='live'+i;
  return '<div class="live-row"><span class="live-time">'+c[0]+' IST</span>'
  +'<span style="flex:1 1 220px"><b>'+esc(hi?c[2]:c[1])+'</b><br><small>'+esc(c[3])+' · '+(hi?'आज':'Today')+' '+today.toLocaleDateString(hi?'hi-IN':'en-IN',{day:'numeric',month:'short'})+'</small></span>'
  +'<button type="button" class="tab" onclick="toggleMark(\''+key+'\')">'+(GG.marked[key]?'🔔 '+(hi?'चिह्नित है':'Marked'):'🔕 '+(hi?'चिह्नित करें':'Mark'))+'</button>'
  +'<button type="button" class="cta" onclick="liveSeva()">'+(hi?'लाइव कक्षा विषय में':'About live classes')+'</button></div>'}).join('');
}
function toggleMark(k){GG.marked[k]=!GG.marked[k];if(!GG.marked[k])delete GG.marked[k];renderLive();renderAdhyayan()}
function liveSeva(){sevaNotice('live')}

var QBANK=[
 ['Gita 2.47 teaches right to…','गीता 2.47 अधिकार सिखाती है…',[['Fruits','फल'],['Action only','केवल कर्म'],['Fame','यश'],['Rest','विश्राम']],1,'Gita'],
 ['Steady wisdom is called…','स्थितप्रज्ञता कहलाती है…',[['Sthitaprajna','स्थितप्रज्ञ'],['Karma','कर्म'],['Maya','माया'],['Samsara','संसार']],0,'Gita'],
 ['Krishna\'s teaching to Arjuna is in…','कृष्ण का अर्जुन को उपदेश है…',[['Ramayana','रामायण'],['Bhagavad Gita','भगवद्गीता'],['Charaka','चरक'],['Ashtadhyayi','अष्टाध्यायी']],1,'Gita'],
 ['"Yogah karmasu kaushalam" means…','"योगः कर्मसु कौशलम्" का अर्थ है…',[['Yoga is sleep','योग नींद है'],['Excellence in action is yoga','कर्म में कुशलता ही योग है'],['Avoid work','कर्म छोड़ो'],['Only asana','केवल आसन']],1,'Gita'],
 ['Surrender verse is Gita…','शरणागति श्लोक गीता का है…',[['2.47','2.47'],['4.7','4.7'],['18.66','18.66'],['6.5','6.5']],2,'Gita'],
 ['Sanskrit word for "I" is…','"मैं" हेतु संस्कृत शब्द है…',[['Tvam','त्वम्'],['Aham','अहम्'],['Sah','सः'],['Vayam','वयम्']],1,'Sanskrit'],
 ['Sandhi of "deva + indra" is…','"देव + इन्द्र" की संधि है…',[['Devendra','देवेन्द्र'],['Devaindra','देवैन्द्र'],['Devindra','देविन्द्र'],['Devendraa','देवेन्द्रा']],0,'Sanskrit'],
 ['Panini wrote…','पाणिनि ने रचा…',[['Yoga Sutras','योग सूत्र'],['Ashtadhyayi','अष्टाध्यायी'],['Charaka Samhita','चरक संहिता'],['Arthashastra','अर्थशास्त्र']],1,'Sanskrit'],
 ['"Pustakam" means…','"पुस्तकम्" का अर्थ है…',[['Flower','फूल'],['Book','पुस्तक'],['Water','जल'],['Sun','सूर्य']],1,'Sanskrit'],
 ['Vowels in Sanskrit are called…','संस्कृत में स्वर कहलाते हैं…',[['Vyanjana','व्यंजन'],['Svara','स्वर'],['Sandhi','संधि'],['Karaka','कारक']],1,'Sanskrit'],
 ['Tridosha are…','त्रिदोष हैं…',[['Vata Pitta Kapha','वात पित्त कफ'],['Sattva Rajas Tamas','सत्त्व रजस तमस'],['Rasa Guna Virya','रस गुण वीर्य'],['Agni Ama Mala','अग्नि आम मल']],0,'Ayurveda'],
 ['Tulsi botanical name…','तुलसी का वनस्पति नाम…',[['Ocimum tenuiflorum','Ocimum tenuiflorum'],['Azadirachta indica','Azadirachta indica'],['Bacopa monnieri','Bacopa monnieri'],['Withania somnifera','Withania somnifera']],0,'Ayurveda'],
 ['Dinacharya means…','दिनचर्या का अर्थ है…',[['Daily routine','दैनिक दिनचर्या'],['Seasonal routine','ऋतुचर्या'],['Fasting','उपवास'],['Sleep','नींद']],0,'Ayurveda'],
 ['Charaka Samhita is a text of…','चरक संहिता ग्रंथ है…',[['Jyotish','ज्योतिष'],['Ayurveda','आयुर्वेद'],['Yoga','योग'],['Grammar','व्याकरण']],1,'Ayurveda'],
 ['Unknown plant should be…','अज्ञात पौधा चाहिए…',[['Tasted','चखना'],['Never ingested without identification','पहचान बिना कभी न खाना'],['Boiled','उबालना'],['Ignored always','सदा अनदेखा']],1,'Ayurveda'],
 ['Yoga Sutras author…','योग सूत्रों के रचयिता…',[['Panini','पाणिनि'],['Patanjali','पतंजलि'],['Charaka','चरक'],['Vyasa','व्यास']],1,'Yoga'],
 ['Yoga is defined as…','योग की परिभाषा है…',[['Asana only','केवल आसन'],['Chitta-vritti nirodha','चित्त-वृत्ति निरोध'],['Pranayama only','केवल प्राणायाम'],['Meditation only','केवल ध्यान']],1,'Yoga'],
 ['Dharana means…','धारणा का अर्थ है…',[['Binding attention','चित्त को बाँधना'],['Sleep','नींद'],['Breath hold','कुंभक'],['Posture','आसन']],0,'Yoga'],
 ['Eight limbs are called…','आठ अंग कहलाते हैं…',[['Ashtanga','अष्टांग'],['Navagraha','नवग्रह'],['Tridosha','त्रिदोष'],['Shaddarshana','षड्दर्शन']],0,'Yoga'],
 ['Pranayama should be practised…','प्राणायाम अभ्यास चाहिए…',[['After heavy food','भरपेट भोजन बाद'],['On empty stomach, steady seat','खाली पेट, स्थिर आसन में'],['While running','दौड़ते हुए'],['In sleep','नींद में']],1,'Yoga']
];
var MAT_NOTES=[
 ['Gita Notes — Chapters 1–6','गीता नोट्स — अध्याय 1–6','/assets/img/5d57de8f7bfac91c82b1.webp','gita'],
 ['Sanskrit Notes — Varnamala & Sandhi','संस्कृत नोट्स — वर्णमाला व संधि','/assets/img/53091193621b86919730.webp','ashtadhyayi'],
 ['Ayurveda Notes — Dinacharya Chart','आयुर्वेद नोट्स — दिनचर्या चार्ट','/assets/img/bc6cb92a054dba929d66.webp','charaka'],
 ['Yoga Notes — Asana & Pranayama','योग नोट्स — आसन व प्राणायाम','/assets/img/25170a91c125bb699b2e.webp','yoga-sutras'],
 ['Chalisa-Aarti Path Notes','चालीसा-आरती पाठ नोट्स','/assets/img/f673b74105947a74391e.webp','aarti-sangrah'],
 ['Upanishad Notes — Mahavakyas','उपनिषद नोट्स — महावाक्य','/assets/img/f70818a446f6e9f753a2.webp','up-isha']
];
function renderMaterial(){var grid=document.getElementById('matGrid');if(!grid)return;var hi=lang==='hi';
 grid.innerHTML=MAT_NOTES.map(function(n,i){
  return '<article class="cr-card"><button type="button" class="ph" onclick="openLessonLink(\'book\',\''+n[3]+'\')"><img src="'+n[2]+'" alt="'+esc(n[0])+'" loading="lazy"></button>'
  +'<div class="st-body"><button type="button" class="st-title" onclick="openLessonLink(\'book\',\''+n[3]+'\')">'+esc(hi?n[1]:n[0])+'</button>'
  +'<span class="st-hi">'+(hi?'पठन + छपने योग्य नोट्स':'Reading + printable notes')+'</span>'
  +'<span class="st-actions"><button type="button" class="st-add" onclick="downloadMaterial('+i+')">'+crT('downloadNotes')+'</button>'
  +'<button type="button" class="st-buy" onclick="openLessonLink(\'book\',\''+n[3]+'\')">'+(hi?'पढ़ें':'Read')+'</button></span></div></article>'}).join('');
 renderDPP();
}
function downloadMaterial(i){var n=MAT_NOTES[i];var hi=lang==='hi';
 var text='Divine Gurukul — '+(hi?n[1]:n[0])+'\n\n'
 +(hi?'मुख्य बिंदु:\n- मूल पाठ धीरे-धीरे अर्थ सहित पढ़ें।\n- कठिन शब्द अलग लिखकर अर्थ खोजें।\n- एक विचार आज के जीवन में प्रयोग करें।\n- सप्ताहांत में पुनरावृत्ति करें।'
      :'Key points:\n- Read the original text slowly with meaning.\n- Note difficult words and find their meanings.\n- Apply one idea in today\'s life.\n- Revise at the weekend.')
 +'\n\nॐ तत् सत्';
 downloadText('notes-'+(i+1)+'.txt',text);toast(crT('downloadNotes'))}
function dppQuestions(){var day=Math.floor(Date.now()/86400000);var out=[];
 for(var i=0;i<5;i++)out.push(QBANK[(day*5+i)%QBANK.length]);return out}
function renderDPP(){var box=document.getElementById('dppBox');if(!box)return;var hi=lang==='hi';
 var qs=dppQuestions();
 box.innerHTML='<b>'+(hi?'आज का दैनिक अभ्यास (DPP)':'Today\'s Daily Practice (DPP)')+'</b>'
 +qs.map(function(q,qi){var picked=GG.dppAns[qi];
  return '<div style="margin-top:12px"><b>Q'+(qi+1)+'.</b> '+esc(hi?q[1]:q[0])
  +q[2].map(function(o,oi){var cls='cr-quizOpt';
    if(picked!==undefined){if(oi===q[3])cls+=' right';else if(oi===picked)cls+=' wrong'}
    return '<button type="button" class="'+cls+'" onclick="answerDPP('+qi+','+oi+')">'+esc(hi?o[1]:o[0])+'</button>'}).join('')+'</div>'}).join('');
}
function answerDPP(qi,oi){GG.dppAns[qi]=oi;renderDPP();renderAdhyayan()}

var TESTS=[
 {id:'gita-test',cat:'Gita',en:'Gita Chapter Test',hi:'गीता अध्याय परीक्षा',img:'/assets/img/5d57de8f7bfac91c82b1.webp'},
 {id:'sanskrit-test',cat:'Sanskrit',en:'Sanskrit Basics Test',hi:'संस्कृत मूल परीक्षा',img:'/assets/img/53091193621b86919730.webp'},
 {id:'ayurveda-test',cat:'Ayurveda',en:'Ayurveda & Aushadhi Test',hi:'आयुर्वेद व औषधि परीक्षा',img:'/assets/img/bc6cb92a054dba929d66.webp'},
 {id:'yoga-test',cat:'Yoga',en:'Yoga Sutras Test',hi:'योग सूत्र परीक्षा',img:'/assets/img/25170a91c125bb699b2e.webp'},
 {id:'mock-test',cat:'Mock',en:'Full Mock Test (All Subjects)',hi:'पूर्ण मॉक परीक्षा (सभी विषय)',img:'/assets/img/c47e8d476803d1eb48b4.webp'}
];
function testQuestions(t){if(t.cat==='Mock')return QBANK.filter(function(q,i){return i%2===0}).slice(0,10);
 return QBANK.filter(function(q){return q[4]===t.cat})}
function renderTests(){var grid=document.getElementById('testGrid');if(!grid)return;var hi=lang==='hi';
 grid.innerHTML=TESTS.map(function(t){var qs=testQuestions(t);var done=GG.testDone[t.id];
  return '<article class="cr-card"><button type="button" class="ph" onclick="openTest(\''+t.id+'\')"><img src="'+t.img+'" alt="'+esc(t.en)+'" loading="lazy"></button>'
  +'<div class="st-body"><button type="button" class="st-title" onclick="openTest(\''+t.id+'\')">'+esc(hi?t.hi:t.en)+'</button>'
  +'<span class="st-hi">'+qs.length+' '+(hi?'प्रश्न':'questions')+' · '+(qs.length*2)+' '+(hi?'मिनट':'min')+(done?' · ✓ '+(hi?'अंक':'Score')+' '+done.score+'/'+done.total:'')+'</span>'
  +'<span class="st-actions"><button type="button" class="st-buy" onclick="openTest(\''+t.id+'\')">'+(done?(hi?'फिर दें':'Retake'):(hi?'परीक्षा दें':'Start test'))+'</button></span></div></article>'}).join('');
}
function openTest(id){var t=TESTS.filter(function(x){return x.id===id})[0];var hi=lang==='hi';
 var qs=testQuestions(t);GG.testAns={};
 var html='<button class="closeX" onclick="closeDetail()" aria-label="'+stT('close')+'">✕</button>'
 +'<h3 style="font-family:Cormorant Garamond,serif;font-size:2rem;margin:6px 0">'+esc(hi?t.hi:t.en)+'</h3>'
 +qs.map(function(q,qi){return '<div class="cr-mod"><b>Q'+(qi+1)+'.</b> '+esc(hi?q[1]:q[0])
   +q[2].map(function(o,oi){return '<button type="button" class="cr-quizOpt" id="tq-'+qi+'-'+oi+'" onclick="pickTest(\''+id+'\','+qi+','+oi+')">'+esc(hi?o[1]:o[0])+'</button>'}).join('')+'</div>'}).join('')
 +'<button type="button" class="cta" onclick="submitTest(\''+id+'\')">'+(hi?'उत्तर जमा करें':'Submit answers')+'</button>'
 +'<div id="testResult"></div>';
 document.getElementById('stDetailSheet').innerHTML=html;
 document.getElementById('stDetail').classList.add('open');
 document.getElementById('stDetail').scrollTop=0;
}
function pickTest(id,qi,oi){GG.testAns[qi]=oi;
 var t=TESTS.filter(function(x){return x.id===id})[0];var qs=testQuestions(t);
 qs[qi][2].forEach(function(o,i){var b=document.getElementById('tq-'+qi+'-'+i);
  if(b)b.style.borderColor=(i===oi?'var(--saffron)':'');if(b)b.style.background=(i===oi?'#d88a3222':'')})}
function submitTest(id){var t=TESTS.filter(function(x){return x.id===id})[0];var hi=lang==='hi';
 var qs=testQuestions(t);var score=0;
 qs.forEach(function(q,qi){if(GG.testAns[qi]===q[3])score++;
  q[2].forEach(function(o,oi){var b=document.getElementById('tq-'+qi+'-'+oi);if(!b)return;
   b.classList.remove('right','wrong');
   if(oi===q[3])b.classList.add('right');else if(GG.testAns[qi]===oi)b.classList.add('wrong')})});
 GG.testDone[id]={score:score,total:qs.length};
 var pct=Math.round(score/qs.length*100);
 document.getElementById('testResult').innerHTML='<div class="st-note"><b>'+(hi?'परिणाम':'Result')+': '+score+'/'+qs.length+' ('+pct+'%)</b><br>'
 +(pct>=80?(hi?'उत्तम! अगले अध्याय की ओर बढ़ें।':'Excellent! Move to the next chapter.')
  :pct>=50?(hi?'अच्छा प्रयास — हरे उत्तर देखकर पुनरावृत्ति करें।':'Good attempt — revise using the green answers.')
  :(hi?'कोई बात नहीं — जुड़ा अध्याय फिर पढ़कर पुनः प्रयास करें।':'No worry — re-read the linked chapter and try again.'))
 +'</div>';
 renderTests();renderAdhyayan();
}

function renderAdhyayan(){var box=document.getElementById('dashBox');if(!box)return;var hi=lang==='hi';
 var lessonsDone=Object.keys(CR.done).length;
 var tests=Object.keys(GG.testDone);
 var avg=tests.length?Math.round(tests.reduce(function(s,k){return s+GG.testDone[k].score/GG.testDone[k].total*100},0)/tests.length):0;
 var pickedBatches=Object.keys(GG.picked);
 var cont=COURSES.filter(function(c){var p=courseProgress(c);return p.done>0&&p.done<p.total})[0];
 function stat(v,label){return '<div class="dash-stat"><b>'+v+'</b>'+label+'</div>'}
 box.innerHTML='<div class="dash-stats">'
 +stat(pickedBatches.length,hi?'चुने बैच':'Picked batches')
 +stat(lessonsDone,hi?'पाठ पूर्ण':'Lessons completed')
 +stat(tests.length,hi?'परीक्षाएँ दीं':'Tests attempted')
 +stat(avg?avg+'%':'—',hi?'औसत अंक':'Average score')
 +stat('1 '+(hi?'दिन':'day'),hi?'अध्ययन-दिन (यह यात्रा)':'Study days (this visit)')
 +stat(Object.keys(GG.marked).length,hi?'चिह्नित कक्षाएँ':'Marked classes')
 +'</div>'
 +(pickedBatches.length?'<div class="cr-mod"><b>'+(hi?'चुने बैच':'Picked batches')+':</b> '+pickedBatches.map(function(c){return (hi?'कक्षा ':'Class ')+c}).join(', ')
   +' <button type="button" class="st-linkBtn" onclick="document.getElementById(\'guru-gyaan\').scrollIntoView({behavior:\'smooth\'})">'+ggT('viewSyllabus')+'</button></div>'
  :'<div class="cr-mod">'+(hi?'अभी कोई बैच नहीं चुना गया है। गुरु ज्ञान में बैच चुनें।':'No batch picked yet. Pick a batch in Guru Gyaan.')
   +' <button type="button" class="st-linkBtn" onclick="document.getElementById(\'guru-gyaan\').scrollIntoView({behavior:\'smooth\'})">Guru Gyaan →</button></div>')
 +(cont?'<div class="cr-mod"><b>'+(hi?'पढ़ना जारी रखें':'Continue learning')+':</b> '+esc(hi?cont.hi:cont.en)
   +' <button type="button" class="st-linkBtn" onclick="openCourse(\''+cont.id+'\')">'+(hi?'खोलें':'Open')+' →</button></div>':'')
 +'<div class="cr-mod"><p class="st-hi">'
 +(hi?'यह सार केवल इस यात्रा का है — पृष्ठ बंद करते ही यह मिट जाता है।'
     :'This summary belongs to this visit only and clears when the page is closed.')
 +'</p></div>';
}
function renderLearnAll(){renderCourses();renderGuruGyaan();renderLive();renderMaterial();renderTests();renderAdhyayan()}

