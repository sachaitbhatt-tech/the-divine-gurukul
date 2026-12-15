

var CR={q:'',level:'all',cat:'all',done:{},quizAns:{},detail:null};
var CR_UI={
 note:{en:'Every course here is free to read — sample courses with a real syllabus and linked books and lectures open to read. No payment is taken.',hi:'यहाँ हर कोर्स निःशुल्क पढ़ सकते हैं — नमूना कोर्स, असली पाठ-क्रम तथा जुड़े ग्रंथ व व्याख्यान खुले हैं। कोई भुगतान नहीं लिया जाता।'},
 search:{en:'Search courses…',hi:'कोर्स खोजें…'},allLevels:{en:'All levels',hi:'सभी स्तर'},
 allCats:{en:'All categories',hi:'सभी श्रेणियाँ'},beginner:{en:'Beginner',hi:'प्रारंभिक'},
 intermediate:{en:'Intermediate',hi:'मध्यम'},advanced:{en:'Advanced',hi:'उन्नत'},
 lessons:{en:'lessons',hi:'पाठ'},free:{en:'FREE',hi:'मुफ़्त'},preview:{en:'Free preview',hi:'मुफ़्त झलक'},
 avail:{en:'Availability',hi:'उपलब्धता'},
 sevaNote:{en:'All lessons and the syllabus are open to read here; linked books and lectures open in the Granthagar and Lecture Theatre.',hi:'सभी पाठ व पाठ-क्रम यहाँ खुले हैं; जुड़े ग्रंथ व व्याख्यान ग्रन्थागार व व्याख्यान-गृह में खुलते हैं।'},
 learn:{en:'What you will learn',hi:'आप क्या सीखेंगे'},curriculum:{en:'Curriculum',hi:'पाठ्यक्रम'},
 guidance:{en:'Guidance: recorded Gurukul lessons',hi:'मार्गदर्शन: रिकॉर्डेड गुरुकुल पाठ'},
 markDone:{en:'Mark complete',hi:'पूर्ण चिह्नित करें'},done:{en:'Completed',hi:'पूर्ण हुआ'},
 openLinked:{en:'Open linked lesson',hi:'जुड़ा पाठ खोलें'},downloadNotes:{en:'Download notes',hi:'नोट्स डाउनलोड करें'},
 quiz:{en:'Module quiz',hi:'मॉड्यूल प्रश्नोत्तरी'},
 related:{en:'Related courses',hi:'संबंधित कोर्स'},progress:{en:'Progress in this visit',hi:'इस यात्रा में प्रगति'},
 samplePrice:{en:'sample price',hi:'नमूना मूल्य'},assignment:{en:'Reflection / assignment',hi:'चिंतन / अभ्यास-कार्य'},
 video:{en:'Video',hi:'वीडियो'},audio:{en:'Audio',hi:'ऑडियो'},read:{en:'Read',hi:'पठन'},mins:{en:'min',hi:'मिनट'}
};
function crT(k){return su(CR_UI[k]||{en:k,hi:k})}
function L2(en,hi,type,mins,kind,id){return{t:{en:en,hi:hi},type:type,mins:mins,kind:kind||'',link:id||''}}
function MOD(en,hi,lessons){return{t:{en:en,hi:hi},lessons:lessons}}
function COURSE(id,cat,level,en,hi,img,price,mrp,durEn,durHi,dEn,dHi,learn,modules,quiz){
 return{id:id,cat:cat,level:level,en:en,hi:hi,img:img,price:price,mrp:mrp,
 dur:{en:durEn,hi:durHi},desc:{en:dEn,hi:dHi},learn:learn,modules:modules,quiz:quiz}}
var COURSES=[
COURSE('sanskrit-prarambh','Language','beginner','Sanskrit Prarambh — Devanagari to Conversation','संस्कृत प्रारंभ — देवनागरी से वार्तालाप','/assets/img/53091193621b86919730.webp',999,1999,'8 weeks','8 सप्ताह','Read, write and speak simple Sanskrit step by step, from varnamala to daily conversation.','वर्णमाला से दैनिक वार्तालाप तक — संस्कृत पढ़ना, लिखना व बोलना चरणबद्ध सीखें।',
 [['Varnamala and correct pronunciation','वर्णमाला व शुद्ध उच्चारण'],['Daily words and simple sentences','दैनिक शब्द व सरल वाक्य'],['Reading shlokas with understanding','अर्थ सहित श्लोक-पठन']],
 [MOD('Foundation','आधार',[L2('Varnamala — vowels and consonants','वर्णमाला — स्वर व व्यंजन','video',25,'section','scriptures'),L2('Matras and conjunct letters','मात्राएँ व संयुक्ताक्षर','read',20,'book','ashtadhyayi')]),
  MOD('Speaking','बोलना',[L2('Introductions and daily sentences','परिचय व दैनिक वाक्य','audio',30,'',''),L2('Questions, answers and conversation','प्रश्न, उत्तर व वार्तालाप','video',35,'','')]),
  MOD('Reading shastras','शास्त्र-पठन',[L2('Reading the Gita in Sanskrit','गीता संस्कृत में पढ़ना','read',40,'book','gita'),L2('Simple stotra reading','सरल स्तोत्र-पठन','audio',25,'book','hanuman-chalisa')])],
 [['How many vowels are traditionally counted in Sanskrit varnamala?','संस्कृत वर्णमाला में परंपरागत रूप से कितने स्वर गिने जाते हैं?',[['9','9'],['13','13'],['21','21'],['33','33']],1],
  ['"Aham" means…','"अहम्" का अर्थ है…',[['You','तुम'],['He','वह'],['I','मैं'],['We','हम']],2]]),
COURSE('gita-adhyayan','Shastra','beginner','Bhagavad Gita Adhyayan — All 18 Chapters','भगवद्गीता अध्ययन — सभी 18 अध्याय','/assets/img/5d57de8f7bfac91c82b1.webp',1499,2999,'12 weeks','12 सप्ताह','Chapter-by-chapter study of the Gita with Sanskrit, meaning and life application.','गीता का अध्याय-दर-अध्याय अध्ययन — संस्कृत, अर्थ व जीवन-प्रयोग सहित।',
 [['Karma, jnana and bhakti yoga','कर्म, ज्ञान व भक्ति योग'],['Steady wisdom in daily decisions','दैनिक निर्णयों में स्थितप्रज्ञता'],['Key verses by heart','मुख्य श्लोक कंठस्थ']],
 [MOD('Chapters 1–6','अध्याय 1–6',[L2('Arjuna\'s dilemma and the eternal Self','अर्जुन का संशय व शाश्वत आत्मा','video',45,'lecture',2),L2('Karma Yoga — action without attachment','कर्म योग — आसक्ति रहित कर्म','video',45,'lecture',1)]),
  MOD('Chapters 7–12','अध्याय 7–12',[L2('Knowledge and devotion','ज्ञान व भक्ति','read',40,'book','gita'),L2('The universal form','विश्वरूप दर्शन','audio',35,'book','gita')]),
  MOD('Chapters 13–18','अध्याय 13–18',[L2('Field and knower of the field','क्षेत्र व क्षेत्रज्ञ','read',40,'book','gita'),L2('Surrender and strength','शरणागति व शक्ति','video',40,'lecture',4)])],
 [['Gita 2.47 teaches…','गीता 2.47 सिखाती है…',[['Right to fruits only','केवल फल का अधिकार'],['Right to action, not fruits','कर्म का अधिकार, फल का नहीं'],['No action at all','कर्म ही न करना'],['Action for fame','यश हेतु कर्म']],1],
  ['How many chapters are in the Gita?','गीता में कितने अध्याय हैं?',[['12','12'],['16','16'],['18','18'],['21','21']],2]]),
COURSE('yoga-sadhana','Yoga','beginner','Yoga Sadhana — Asana, Pranayama, Meditation','योग साधना — आसन, प्राणायाम, ध्यान','/assets/img/25170a91c125bb699b2e.webp',1199,2399,'10 weeks','10 सप्ताह','A safe, progressive daily sadhana from posture to breath to meditation.','आसन से श्वास व ध्यान तक — सुरक्षित, क्रमिक दैनिक साधना।',
 [['Foundational asanas with alignment','संरेखण सहित मूल आसन'],['Pranayama for calm and energy','शांति व ऊर्जा हेतु प्राणायाम'],['Meditation and yoga nidra','ध्यान व योग निद्रा']],
 [MOD('Body','शरीर',[L2('Surya Namaskar and standing asanas','सूर्य नमस्कार व खड़े आसन','video',40,'section','yoga'),L2('Seated asanas and spine care','बैठे आसन व मेरुदंड देखभाल','video',35,'','')]),
  MOD('Breath','श्वास',[L2('Nadi shodhana and bhramari','नाड़ी शोधन व भ्रामरी','audio',25,'',''),L2('Kapalabhati — cautions and practice','कपालभाति — सावधानी व अभ्यास','video',20,'','')]),
  MOD('Mind','मन',[L2('Dharana — one-pointed attention','धारणा — एकाग्रता','audio',30,'book','yoga-sutras'),L2('Yoga nidra deep relaxation','योग निद्रा गहन विश्राम','audio',35,'','')])],
 [['Yoga Sutras define yoga as…','योग सूत्रों में योग की परिभाषा है…',[['Physical exercise','शारीरिक व्यायाम'],['Stilling of mind\'s fluctuations','चित्त-वृत्तियों का निरोध'],['Breath holding only','केवल श्वास रोकना'],['Flexibility','लचीलापन']],1],
  ['Before pranayama one should…','प्राणायाम से पहले चाहिए…',[['Eat heavily','भरपेट भोजन'],['Sit steady and comfortable','स्थिर व सुखद आसन'],['Run fast','तेज़ दौड़'],['Sleep','नींद']],1]]),
COURSE('ayurveda-parichay','Ayurveda','beginner','Ayurveda Parichay — Balance for Daily Life','आयुर्वेद परिचय — दैनिक जीवन में संतुलन','/assets/img/5348eb8eea17ddb26d15.webp',999,1999,'6 weeks','6 सप्ताह','Dosha, dinacharya, ritucharya and food wisdom for everyday balance. Educational, not medical training.','दोष, दिनचर्या, ऋतुचर्या व आहार-ज्ञान — दैनिक संतुलन हेतु। शैक्षणिक, चिकित्सा-प्रशिक्षण नहीं।',
 [['Tridosha basics','त्रिदोष मूल'],['Dinacharya and ritucharya','दिनचर्या व ऋतुचर्या'],['Food as daily medicine','आहार ही दैनिक औषधि']],
 [MOD('Foundations','आधार',[L2('Vata, Pitta, Kapha simply','वात, पित्त, कफ सरलता से','video',35,'section','ayurveda'),L2('Agni and ama','अग्नि व आम','read',25,'book','charaka')]),
  MOD('Daily life','दैनिक जीवन',[L2('Dinacharya — the ideal day','दिनचर्या — आदर्श दिन','video',30,'',''),L2('Seasonal living','ऋतु अनुसार जीवन','audio',25,'','')])],
 [['The three doshas are…','तीन दोष हैं…',[['Sattva Rajas Tamas','सत्त्व रजस तमस'],['Vata Pitta Kapha','वात पित्त कफ'],['Rasa Guna Virya','रस गुण वीर्य'],['Dhatu Mala Agni','धातु मल अग्नि']],1],
  ['Dinacharya means…','दिनचर्या का अर्थ है…',[['Seasonal routine','ऋतुचर्या'],['Daily routine','दैनिक दिनचर्या'],['Night routine only','केवल रात्रिचर्या'],['Fasting','उपवास']],1]]),
COURSE('aushadhi-pehchan','Ayurveda','intermediate','Aushadhi Pehchan — Identify Medicinal Plants','औषधि पहचान — औषधीय पौधे पहचानें','/assets/img/bc6cb92a054dba929d66.webp',1299,2599,'8 weeks','8 सप्ताह','Identify common aushadhis by leaf, flower and family, with safety awareness.','पत्ते, फूल व कुल से सामान्य औषधियाँ पहचानें, सुरक्षा-जागरूकता सहित।',
 [['50 common plants by sight','50 सामान्य पौधे पहचान से'],['Botanical names and families','वनस्पति नाम व कुल'],['Poisonous look-alikes and safety','विषाक्त मिलते-जुलते पौधे व सुरक्षा']],
 [MOD('Home garden','गृह-बाग',[L2('Tulsi, Neem, Amla, Brahmi','तुलसी, नीम, आँवला, ब्राह्मी','video',35,'section','ayurveda'),L2('Ashwagandha and Shatavari','अश्वगंधा व शतावरी','read',30,'','')]),
  MOD('Field identification','क्षेत्र-पहचान',[L2('Leaf, flower, fruit clues','पत्ता, फूल, फल के संकेत','video',40,'',''),L2('Safety: poisonous plants','सुरक्षा: विषाक्त पौधे','read',25,'','')])],
 [['Tulsi\'s botanical name is…','तुलसी का वनस्पति नाम है…',[['Azadirachta indica','Azadirachta indica'],['Ocimum tenuiflorum','Ocimum tenuiflorum'],['Withania somnifera','Withania somnifera'],['Bacopa monnieri','Bacopa monnieri']],1],
  ['With an unknown plant one should…','अज्ञात पौधे के साथ चाहिए…',[['Taste it','चखना'],['Never ingest; verify identity first','कभी न खाएँ; पहले पहचान सत्यापित करें'],['Boil and drink','उबालकर पीना'],['Apply on skin','त्वचा पर लगाना']],1]]),
COURSE('upanishad-chintan','Shastra','intermediate','Upanishad Chintan — Who Am I?','उपनिषद चिंतन — मैं कौन हूँ?','/assets/img/f70818a446f6e9f753a2.webp',1499,2999,'10 weeks','10 सप्ताह','Guided contemplation of the principal Upanishads — Atman, Brahman and freedom.','प्रमुख उपनिषदों का मार्गदर्शित चिंतन — आत्मा, ब्रह्म व मुक्ति।',
 [['Isha and Kena — the inner ruler','ईश व केन — अंतर्यामी'],['Katha — Nachiketa\'s questions','कठ — नचिकेता के प्रश्न'],['Mandukya — the four states','माण्डूक्य — चार अवस्थाएँ']],
 [MOD('Short Upanishads','लघु उपनिषद',[L2('Isha — enjoy through renunciation','ईश — त्यागपूर्वक भोग','read',35,'book','up-isha'),L2('Kena — by whom?','केन — किसके द्वारा?','audio',30,'book','up-isha')]),
  MOD('Dialogues','संवाद',[L2('Katha — death and the Self','कठ — मृत्यु व आत्मा','video',45,'',''),L2('Prashna and Mundaka','प्रश्न व मुण्डक','read',40,'','')])],
 [['"Tat tvam asi" appears in…','"तत्त्वमसि" आता है…',[['Isha','ईश'],['Chandogya','छान्दोग्य'],['Kena','केन'],['Mandukya','माण्डूक्य']],1],
  ['Nachiketa questions…','नचिकेता प्रश्न पूछता है…',[['Indra','इन्द्र से'],['Yama','यम से'],['Brahma','ब्रह्मा से'],['Varuna','वरुण से']],1]]),
COURSE('vedic-chanting','Shastra','intermediate','Vedic Chanting — Svar and Rhythm','वैदिक पाठ — स्वर व लय','/assets/img/7c034bbf15a12ad85191.webp',1199,2399,'8 weeks','8 सप्ताह','Learn correct svara, rhythm and pronunciation of selected mantras and suktas.','चयनित मंत्रों व सूक्तों का शुद्ध स्वर, लय व उच्चारण सीखें।',
 [['Udatta, anudatta, svarita','उदात्त, अनुदात्त, स्वरित'],['Gayatri and Shanti mantras','गायत्री व शांति मंत्र'],['Selected suktas with meaning','अर्थ सहित चयनित सूक्त']],
 [MOD('Svara basics','स्वर मूल',[L2('The three svaras','तीन स्वर','audio',30,'book','rigveda'),L2('Gayatri mantra chanting','गायत्री मंत्र पाठ','audio',25,'','')]),
  MOD('Suktas','सूक्त',[L2('Purushasukta introduction','पुरुषसूक्त परिचय','read',35,'',''),L2('Shanti path','शांति पाठ','audio',20,'','')])],
 [['The three Vedic svaras are…','तीन वैदिक स्वर हैं…',[['Sa Ri Ga','सा रे ग'],['Udatta Anudatta Svarita','उदात्त अनुदात्त स्वरित'],['Mandra Madhya Tara','मन्द्र मध्य तार'],['Aroha Avaroha','आरोह अवरोह']],1],
  ['Gayatri mantra is from…','गायत्री मंत्र है…',[['Yajurveda','यजुर्वेद'],['Samaveda','सामवेद'],['Rigveda','ऋग्वेद'],['Atharvaveda','अथर्ववेद']],2]]),
COURSE('chalisa-aarti-path','Bhakti','beginner','Chalisa & Aarti Path — Daily Bhakti','चालीसा व आरती पाठ — दैनिक भक्ति','/assets/img/f673b74105947a74391e.webp',499,999,'4 weeks','4 सप्ताह','Learn correct recitation and meaning of Hanuman Chalisa, other chalisas and daily aartis.','हनुमान चालीसा, अन्य चालीसाओं व दैनिक आरतियों का शुद्ध पाठ व अर्थ सीखें।',
 [['Hanuman Chalisa with meaning','अर्थ सहित हनुमान चालीसा'],['Durga, Shiv, Ganesh, Lakshmi chalisa','दुर्गा, शिव, गणेश, लक्ष्मी चालीसा'],['Morning-evening aarti routine','प्रातः-संध्या आरती दिनचर्या']],
 [MOD('Chalisa','चालीसा',[L2('Hanuman Chalisa — doha and chaupai','हनुमान चालीसा — दोहा व चौपाई','audio',30,'book','hanuman-chalisa'),L2('Durga and Shiv Chalisa','दुर्गा व शिव चालीसा','read',30,'book','durga-chalisa')]),
  MOD('Aarti','आरती',[L2('Om Jai Jagdish and Jai Ganesh','ॐ जय जगदीश व जय गणेश','audio',20,'book','aarti-sangrah'),L2('Building a home aarti routine','घर की आरती दिनचर्या बनाना','video',20,'','')])],
 [['Hanuman Chalisa has how many chaupais?','हनुमान चालीसा में कितनी चौपाइयाँ हैं?',[['21','21'],['40','40'],['51','51'],['108','108']],1],
  ['"Om Jai Jagdish Hare" is aarti of…','"ॐ जय जगदीश हरे" आरती है…',[['Shiv','शिव'],['Vishnu','विष्णु'],['Ganesh','गणेश'],['Surya','सूर्य']],1]]),
COURSE('jyotish-parichay','Shastra','beginner','Jyotish Parichay — Sky, Time and Calendar','ज्योतिष परिचय — आकाश, काल व पंचांग','/assets/img/69a20a36f64a97cf73ba.webp',999,1999,'6 weeks','6 सप्ताह','An educational introduction to graha, rashi, nakshatra and the panchanga calendar.','ग्रह, राशि, नक्षत्र व पंचांग का शैक्षणिक परिचय।',
 [['Graha and rashi basics','ग्रह व राशि मूल'],['Nakshatra and tithi','नक्षत्र व तिथि'],['Reading a panchanga','पंचांग पढ़ना']],
 [MOD('Sky basics','आकाश मूल',[L2('Nine grahas, twelve rashis','नवग्रह, द्वादश राशि','video',35,'',''),L2('27 nakshatras','27 नक्षत्र','read',30,'','')]),
  MOD('Calendar','पंचांग',[L2('Tithi, vara, yoga, karana','तिथि, वार, योग, करण','video',30,'',''),L2('Festivals and muhurta idea','पर्व व मुहूर्त विचार','audio',25,'','')])],
 [['How many rashis are there?','राशियाँ कितनी हैं?',[['9','9'],['12','12'],['27','27'],['7','7']],1],
  ['Nakshatras are…','नक्षत्र हैं…',[['12','12'],['9','9'],['27','27'],['30','30']],2]]),
COURSE('ekagrata-focus','Life Skills','beginner','Ekagrata — Laser Focus Sadhana','एकाग्रता — लेज़र फोकस साधना','/assets/img/f71baec3d87825a04a72.webp',999,2499,'6 weeks · 12 episodes','6 सप्ताह · 12 एपिसोड','Attention training from Yoga Sutras and Gita, applied to study, work and phone habits. Hindi-first episodes with shloka references and worksheets.','योग सूत्र व गीता से ध्यान-प्रशिक्षण — पढ़ाई, कार्य व फोन-आदतों में प्रयोग। हिन्दी-प्रधान एपिसोड, श्लोक-संदर्भ व वर्कशीट सहित।',
 [['Dharana practice daily','दैनिक धारणा अभ्यास'],['Distraction audit and deep work','विक्षेप-जाँच व गहन कार्य'],['Study focus routine','अध्ययन एकाग्रता दिनचर्या']],
 [MOD('Episodes 1–4 · Attention','एपिसोड 1–4 · ध्यान',[L2('Ep 1: Why the mind wanders (Gita 6.34)','एप 1: मन क्यों भटकता है (गीता 6.34)','video',28,'book','gita'),L2('Ep 2: Dharana — binding attention (Yoga Sutra 3.1)','एप 2: धारणा — ध्यान बाँधना (योग सूत्र 3.1)','video',30,'book','yoga-sutras')]),
  MOD('Episodes 5–8 · Practice','एपिसोड 5–8 · अभ्यास',[L2('Ep 5: Trataka and breath counting','एप 5: त्राटक व श्वास-गणना','audio',25,'',''),L2('Ep 6: Phone and distraction design','एप 6: फोन व विक्षेप-व्यवस्था','video',26,'','')]),
  MOD('Episodes 9–12 · Mastery','एपिसोड 9–12 · सिद्धि',[L2('Ep 9: Deep study blocks','एप 9: गहन अध्ययन खंड','video',30,'',''),L2('Ep 12: Focus sadhana plan','एप 12: एकाग्रता साधना योजना','read',20,'','')])],
 [['Dharana in Yoga Sutras means…','योग सूत्रों में धारणा का अर्थ है…',[['Sleep','नींद'],['Binding attention to one place','चित्त को एक स्थान पर बाँधना'],['Breath retention','कुंभक'],['Posture','आसन']],1],
  ['Arjuna calls the mind… (Gita 6.34)','अर्जुन मन को कहते हैं… (गीता 6.34)',[['Steady','स्थिर'],['Restless and strong','चंचल व बलवान'],['Empty','रिक्त'],['Silent','मौन']],1]]),
COURSE('nirnay-shakti','Life Skills','intermediate','Nirnay Shakti — Sahi Faisla Kaise Lein','निर्णय शक्ति — सही फैसला कैसे लें','/assets/img/55eca2a9e9126f067f33.webp',999,2499,'6 weeks · 12 episodes','6 सप्ताह · 12 एपिसोड','Decision-making wisdom from the Gita and Mahabharata for career, family and life choices. Hindi-first, episode-based, with reflection worksheets.','गीता व महाभारत से निर्णय-ज्ञान — करियर, परिवार व जीवन-चुनावों हेतु। हिन्दी-प्रधान, एपिसोड-आधारित, चिंतन-वर्कशीट सहित।',
 [['Sattvic decision framework','सात्त्विक निर्णय ढाँचा'],['Dharma vs desire analysis','धर्म बनाम इच्छा विश्लेषण'],['Deciding under uncertainty','अनिश्चितता में निर्णय']],
 [MOD('Episodes 1–4 · Clarity','एपिसोड 1–4 · स्पष्टता',[L2('Ep 1: Arjuna\'s confusion, our confusion','एप 1: अर्जुन का संशय, हमारा संशय','video',30,'lecture',3),L2('Ep 2: Buddhi, manas and ahankara','एप 2: बुद्धि, मन व अहंकार','video',28,'book','gita')]),
  MOD('Episodes 5–8 · Framework','एपिसोड 5–8 · ढाँचा',[L2('Ep 5: Three gunas in decisions (Gita 18)','एप 5: निर्णयों में त्रिगुण (गीता 18)','read',30,'book','gita'),L2('Ep 6: Vidura niti for practical choices','एप 6: व्यावहारिक चुनावों हेतु विदुर नीति','audio',27,'','')]),
  MOD('Episodes 9–12 · Action','एपिसोड 9–12 · कर्म',[L2('Ep 9: Decide, act, release the fruit','एप 9: निर्णय करो, कर्म करो, फल छोड़ो','video',29,'lecture',1),L2('Ep 12: Your decision journal','एप 12: आपकी निर्णय-डायरी','read',20,'','')])],
 [['Sattvic buddhi knows… (Gita 18.30)','सात्त्विक बुद्धि जानती है… (गीता 18.30)',[['Only profit','केवल लाभ'],['What to do and what not to do','क्या करना है, क्या नहीं'],['Fame','यश'],['Nothing','कुछ नहीं']],1],
  ['Karma yoga decision rule is…','कर्मयोग निर्णय-नियम है…',[['Delay forever','सदा टालना'],['Act by dharma, release fruits','धर्म से कर्म, फल का त्याग'],['Copy others','दूसरों की नकल'],['Avoid all risk','हर जोखिम से बचना']],1]]),
COURSE('shastra-anuvaad','Shastra','intermediate','Shastra Adhyayan — Sahi Anuvaad Kaise Chunein','शास्त्र अध्ययन — सही अनुवाद कैसे चुनें','/assets/img/58f4f5433d1341d0253f.webp',799,1999,'5 weeks · 10 episodes','5 सप्ताह · 10 एपिसोड','How to choose translations and commentaries, read Sanskrit with help, and study shastras without confusion.','अनुवाद व टीका कैसे चुनें, सहायता से संस्कृत कैसे पढ़ें और शास्त्र बिना भ्रम कैसे पढ़ें।',
 [['Translation vs commentary','अनुवाद बनाम टीका'],['Reading with anvaya','अन्वय सहित पठन'],['Building a home shastra shelf','घर की शास्त्र-अलमारी']],
 [MOD('Episodes 1–5','एपिसोड 1–5',[L2('Ep 1: Why translations differ','एप 1: अनुवाद क्यों भिन्न होते हैं','video',27,'',''),L2('Ep 2: Word-by-word reading (anvaya)','एप 2: शब्द-दर-शब्द पठन (अन्वय)','read',30,'book','gita')]),
  MOD('Episodes 6–10','एपिसोड 6–10',[L2('Ep 6: Choosing a commentary','एप 6: टीका चुनना','video',26,'',''),L2('Ep 10: Your study plan','एप 10: आपकी अध्ययन योजना','read',20,'','')])],
 [['Anvaya means…','अन्वय का अर्थ है…',[['Memorising','कंठस्थ करना'],['Arranging words in prose order','शब्दों को गद्य-क्रम में रखना'],['Singing','गाना'],['Translating freely','स्वतंत्र अनुवाद']],1],
  ['A good translation should…','अच्छा अनुवाद चाहिए…',[['Hide the Sanskrit','संस्कृत छिपाए'],['Show original with meaning','मूल सहित अर्थ दे'],['Add own opinions silently','चुपके से मत जोड़े'],['Skip hard verses','कठिन श्लोक छोड़े']],1]]),
COURSE('sanatan-jeevan','Life Skills','beginner','Sanatan Jeevan Shaili — Dharma in Modern Life','सनातन जीवन शैली — आधुनिक जीवन में धर्म','/assets/img/c40a04286208dc572b5b.webp',999,2499,'8 weeks · 16 episodes','8 सप्ताह · 16 एपिसोड','Dinacharya, grihastha dharma, festivals, food, family and work — a shastra-based way of living for today. Hindi-first episodes with daily-life assignments.','दिनचर्या, गृहस्थ धर्म, पर्व, आहार, परिवार व कार्य — आज के लिए शास्त्र-आधारित जीवन-पद्धति। हिन्दी-प्रधान एपिसोड, दैनिक जीवन अभ्यास सहित।',
 [['Dinacharya that fits modern work','आधुनिक कार्य में ढलती दिनचर्या'],['Grihastha dharma and family','गृहस्थ धर्म व परिवार'],['Festivals with meaning','अर्थ सहित पर्व']],
 [MOD('Episodes 1–6 · Dinacharya','एपिसोड 1–6 · दिनचर्या',[L2('Ep 1: Brahma muhurta in city life','एप 1: शहर के जीवन में ब्रह्म मुहूर्त','video',28,'',''),L2('Ep 2: Food, sleep and screens','एप 2: आहार, नींद व स्क्रीन','video',27,'','')]),
  MOD('Episodes 7–12 · Grihastha','एपिसोड 7–12 · गृहस्थ',[L2('Ep 7: Dharma, artha, kama, moksha balance','एप 7: धर्म-अर्थ-काम-मोक्ष संतुलन','read',30,'',''),L2('Ep 8: Seva and daan at home','एप 8: घर में सेवा व दान','audio',24,'','')]),
  MOD('Episodes 13–16 · Varsha','एपिसोड 13–16 · वर्ष',[L2('Ep 13: Ritucharya through the year','एप 13: वर्ष भर ऋतुचर्या','video',26,'',''),L2('Ep 16: Your sanatan year plan','एप 16: आपकी सनातन वर्ष-योजना','read',20,'','')])],
 [['The four purusharthas are…','चार पुरुषार्थ हैं…',[['Dharma Artha Kama Moksha','धर्म अर्थ काम मोक्ष'],['Vata Pitta Kapha','वात पित्त कफ'],['Sattva Rajas Tamas','सत्त्व रजस तमस'],['Rasa Guna Virya','रस गुण वीर्य']],0],
  ['Brahma muhurta is…','ब्रह्म मुहूर्त है…',[['Midnight','मध्यरात्रि'],['Pre-dawn time','उषा-पूर्व काल'],['Noon','दोपहर'],['Sunset','सूर्यास्त']],1]])
];
function courseById(id){return COURSES.filter(function(c){return c.id===id})[0]}
function courseLessons(c){var n=0;c.modules.forEach(function(m){n+=m.lessons.length});return n}
function courseProgress(c){var total=courseLessons(c),done=0;
 c.modules.forEach(function(m,mi){m.lessons.forEach(function(l,li){if(CR.done[c.id+':'+mi+':'+li])done++})});
 return{done:done,total:total,pct:total?Math.round(done/total*100):0}}
function courseCard(c){var pr=courseProgress(c);
 var freeLbl=(lang==='hi'?'यहाँ निःशुल्क पढ़ें · नमूना कोर्स, कोई भुगतान नहीं':'Free to read here · sample course, no payment');
 var paceLbl=(lang==='hi'?'स्व-गति · हिन्दी + English':'Self-paced · Hindi + English');
 return '<article class="cr-card"><button type="button" class="ph" onclick="openCourse(\''+c.id+'\')" aria-label="'+esc(c.en)+'"><img src="'+c.img+'" alt="'+esc(c.en)+'" loading="lazy"></button>'
 +'<div class="st-body"><span class="cr-meta"><span class="cr-chip">'+esc(c.cat)+'</span><span class="cr-chip">'+crT(c.level)+'</span><span class="cr-chip">'+esc(su(c.dur))+'</span><span class="cr-chip">'+paceLbl+'</span></span>'
 +'<button type="button" class="st-title" onclick="openCourse(\''+c.id+'\')">'+esc(lang==='hi'?c.hi:c.en)+'</button>'
 +'<span class="st-hi">'+esc(lang==='hi'?c.en:c.hi)+'</span><span class="st-hi">'+courseLessons(c)+' '+crT('lessons')+' · '+crT('guidance')+'</span>'
 +'<span class="st-priceRow"><span class="st-del">'+freeLbl+'</span></span>'
 +(pr.done?'<span class="cr-prog"><i style="width:'+pr.pct+'%"></i></span><span class="st-hi">'+crT('progress')+': '+pr.done+'/'+pr.total+' ('+pr.pct+'%)</span>':'')
 +'<span class="st-actions"><button type="button" class="st-buy" onclick="openCourse(\''+c.id+'\')">'+(pr.done?(lang==='hi'?'पढ़ना जारी रखें':'Continue course'):crT('preview'))+' →</button></span></div></article>'}
function renderCourses(){var grid=document.getElementById('courseGrid');if(!grid)return;
 document.getElementById('courseNote').textContent=crT('note');
 var search=document.getElementById('courseSearch');search.placeholder=crT('search');
 var lvl=document.getElementById('courseLevel');
 lvl.innerHTML='<option value="all">'+crT('allLevels')+'</option><option value="beginner">'+crT('beginner')+'</option><option value="intermediate">'+crT('intermediate')+'</option><option value="advanced">'+crT('advanced')+'</option>';
 lvl.value=CR.level;
 var cats=['all'];COURSES.forEach(function(c){if(cats.indexOf(c.cat)<0)cats.push(c.cat)});
 var cat=document.getElementById('courseCat');
 cat.innerHTML=cats.map(function(x){return '<option value="'+x+'">'+(x==='all'?crT('allCats'):x)+'</option>'}).join('');
 cat.value=CR.cat;
 var list=COURSES.filter(function(c){
  if(CR.level!=='all'&&c.level!==CR.level)return false;
  if(CR.cat!=='all'&&c.cat!==CR.cat)return false;
  if(CR.q&&(c.en+' '+c.hi+' '+c.cat).toLowerCase().indexOf(CR.q.toLowerCase())<0)return false;
  return true});
 grid.innerHTML=list.length?list.map(courseCard).join(''):'<p class="st-empty">'+stT('noResults')+'</p>';
}
function courseSeva(id){sevaNotice('course')}
function openCourse(id){var c=courseById(id);if(!c)return;CR.detail=id;var pr=courseProgress(c);
 var related=COURSES.filter(function(x){return x.cat===c.cat&&x.id!==c.id}).slice(0,3);
 var html='<button class="closeX" onclick="closeDetail()" aria-label="'+stT('close')+'">✕</button>'
 +'<div class="st-detailGrid"><div style="position:sticky;top:12px;align-self:start"><img loading="lazy" decoding="async" class="st-mainImg" src="'+c.img+'" alt="'+esc(c.en)+'">'
 +'<p class="st-priceRow" style="margin-top:14px"><span class="st-del">'+(lang==='hi'?'यहाँ निःशुल्क पढ़ें · नमूना कोर्स, कोई भुगतान नहीं':'Free to read here · sample course, no payment')+'</span></p>'
 +'<p>'+crT('guidance')+'<br>'+crT(c.level)+' · '+esc(su(c.dur))+' · '+courseLessons(c)+' '+crT('lessons')+'<br>'+(lang==='hi'?'स्व-गति · हिन्दी + English':'Self-paced · Hindi + English')+'</p>'
 +'<div class="st-actions" style="flex-direction:column;align-items:stretch">'
 +'<button type="button" class="st-buy" onclick="var el=document.getElementById(\'crPathKram\');if(el)el.scrollIntoView({behavior:\'smooth\'})">'+(pr.done?(lang==='hi'?'पढ़ना जारी रखें':'Continue'):crT('preview'))+' →</button>'
 +'<button type="button" class="st-add" onclick="var el=document.getElementById(\'crPathKram\');if(el)el.scrollIntoView({behavior:\'smooth\'})">'+(lang==='hi'?'पाठ-क्रम देखें':'See the syllabus')+'</button></div>'
 +'<p class="st-hi">'+crT('sevaNote')+'</p></div><div id="crParichay">'
 +'<span class="tag">'+esc(c.cat)+'</span><h3 style="font-family:Cormorant Garamond,serif;font-size:2rem;margin:6px 0">'+esc(lang==='hi'?c.hi:c.en)+'</h3>'
 +'<p class="st-hi" style="font-size:1rem">'+esc(lang==='hi'?c.en:c.hi)+'</p><p>'+esc(su(c.desc))+'</p>'
 +'<h4>'+crT('learn')+'</h4><ul>'+c.learn.map(function(x){return '<li>'+esc(lang==='hi'?x[1]:x[0])+'</li>'}).join('')+'</ul>'
 +'<p><b>'+crT('progress')+':</b> '+pr.done+'/'+pr.total+' ('+pr.pct+'%)</p><span class="cr-prog"><i style="width:'+pr.pct+'%"></i></span>'
 +'</div></div>'
 +'<div class="btnRow" role="tablist" aria-label="'+(lang==='hi'?'कोर्स खण्ड':'Course sections')+'" style="margin:18px 0 2px">'
 +'<button type="button" class="tab" role="tab" onclick="var el=document.getElementById(\'crParichay\');if(el)el.scrollIntoView({behavior:\'smooth\'})">'+(lang==='hi'?'परिचय':'Introduction')+'</button>'
 +'<button type="button" class="tab" role="tab" onclick="var el=document.getElementById(\'crPathKram\');if(el)el.scrollIntoView({behavior:\'smooth\'})">'+(lang==='hi'?'पाठ-क्रम':'Syllabus')+'</button>'
 +'<button type="button" class="tab" role="tab" onclick="var el=document.getElementById(\'crQuizWrap\');if(el)el.scrollIntoView({behavior:\'smooth\'})">'+crT('quiz')+'</button></div>'
 +'<h3 id="crPathKram" style="font-family:Cormorant Garamond,serif;font-size:1.7rem;margin:24px 0 4px">'+crT('curriculum')+'</h3>';
 c.modules.forEach(function(m,mi){
  html+='<div class="cr-mod"><b>'+esc(su(m.t))+'</b>';
  m.lessons.forEach(function(l,li){var key=c.id+':'+mi+':'+li;var isFree=(mi===0&&li===0);
   html+='<div class="cr-lesson"><span aria-hidden="true">'+(l.type==='video'?'▶':l.type==='audio'?'🎧':'📖')+'</span>'
   +'<span class="t"><b>'+esc(su(l.t))+'</b>'+(isFree?' <span class="cr-free">'+crT('free')+'</span>':'')
   +'<br><small>'+crT(l.type)+' · '+l.mins+' '+crT('mins')+'</small></span>'
   +(l.kind?'<button type="button" class="tab" onclick="openLessonLink(\''+l.kind+'\',\''+l.link+'\')">'+crT('openLinked')+'</button>':'')
   +'<button type="button" class="tab" onclick="downloadLessonNotes(\''+c.id+'\','+mi+','+li+')">'+crT('downloadNotes')+'</button>'
   +'<button type="button" class="tab" onclick="toggleLessonDone(\''+key+'\',\''+c.id+'\')">'+(CR.done[key]?'✓ '+crT('done'):crT('markDone'))+'</button></div>'});
  html+='<p class="st-hi"><b>'+crT('assignment')+':</b> '+(lang==='hi'?'इस मॉड्यूल के मुख्य बिंदु अपनी डायरी में लिखें और एक बिंदु आज के जीवन में प्रयोग करें।':'Write the module\'s key points in your diary and apply one point in today\'s life.')+'</p></div>'});
 html+='<h3 id="crQuizWrap" style="font-family:Cormorant Garamond,serif;font-size:1.7rem;margin:24px 0 4px">'+crT('quiz')+'</h3><div id="crQuiz">'+quizHTML(c)+'</div>'
 +(related.length?'<h3 style="font-family:Cormorant Garamond,serif;font-size:1.6rem;margin:24px 0 4px">'+crT('related')+'</h3><div class="st-related">'+related.map(courseCard).join('')+'</div>':'');
 document.getElementById('stDetailSheet').innerHTML=html;
 document.getElementById('stDetail').classList.add('open');
 document.getElementById('stDetail').scrollTop=0;
}
function quizHTML(c){return c.quiz.map(function(q,qi){
 var picked=CR.quizAns[c.id+':'+qi];
 return '<div class="cr-mod"><b>Q'+(qi+1)+'. '+esc(lang==='hi'?q[1]:q[0])+'</b>'
 +q[2].map(function(o,oi){var cls='cr-quizOpt';
   if(picked!==undefined){if(oi===q[3])cls+=' right';else if(oi===picked)cls+=' wrong'}
   return '<button type="button" class="'+cls+'" onclick="answerQuiz(\''+c.id+'\','+qi+','+oi+')">'+esc(lang==='hi'?o[1]:o[0])+'</button>'}).join('')
 +(picked!==undefined?'<p>'+(picked===q[3]?'✓ '+(lang==='hi'?'सही उत्तर':'Correct'):'✗ '+(lang==='hi'?'सही उत्तर हरा है':'Correct answer is green'))+'</p>':'')
 +'</div>'}).join('')}
function answerQuiz(cid,qi,oi){CR.quizAns[cid+':'+qi]=oi;
 var box=document.getElementById('crQuiz');if(box)box.innerHTML=quizHTML(courseById(cid));renderAdhyayan()}
function toggleLessonDone(key,cid){CR.done[key]=!CR.done[key];if(!CR.done[key])delete CR.done[key];
 openCourse(cid);renderCourses();renderAdhyayan()}
function openLessonLink(kind,id){closeDetail();
 if(kind==='book'&&typeof openBook==='function')openBook(id);
 else if(kind==='lecture'&&typeof openLecture==='function')openLecture(+id);
 else{var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth'})}}
function downloadLessonNotes(cid,mi,li){var c=courseById(cid),m=c.modules[mi],l=m.lessons[li];
 var text='Divine Gurukul — '+c.en+' / '+c.hi+'\n'+su(m.t)+'\n\n'+su(l.t)+'\n'+crT(l.type)+' · '+l.mins+' '+crT('mins')
 +'\n\n'+su(c.desc)+'\n\n'+crT('learn')+':\n'+c.learn.map(function(x){return '- '+(lang==='hi'?x[1]:x[0])}).join('\n')
 +'\n\n'+crT('assignment')+': '+(lang==='hi'?'मुख्य बिंदु लिखें, एक श्लोक/विचार चुनकर आज प्रयोग करें, और अपना चिंतन 5 पंक्तियों में लिखें।':'Write key points, choose one verse/idea to apply today, and write your reflection in 5 lines.')
 +'\n\nॐ तत् सत्';
 downloadText(cid+'-notes-'+(mi+1)+'-'+(li+1)+'.txt',text);toast(crT('downloadNotes'))}
document.addEventListener('DOMContentLoaded',function(){
 var s=document.getElementById('courseSearch');
 if(s)s.addEventListener('input',function(){CR.q=s.value.trim();renderCourses()});
 var l=document.getElementById('courseLevel');
 if(l)l.addEventListener('change',function(){CR.level=l.value;renderCourses()});
 var c=document.getElementById('courseCat');
 if(c)c.addEventListener('change',function(){CR.cat=c.value;renderCourses()});
});

