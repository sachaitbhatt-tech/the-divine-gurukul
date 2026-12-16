

(function(){
"use strict";
var META={
 en:{native:"English",english:"English",bcp:"en-IN"},
 hi:{native:"हिन्दी",english:"Hindi",bcp:"hi-IN"},
 sa:{native:"संस्कृतम्",english:"Sanskrit",bcp:"sa-IN"},
 mr:{native:"मराठी",english:"Marathi",bcp:"mr-IN"},
 bn:{native:"বাংলা",english:"Bengali",bcp:"bn-IN"},
 ta:{native:"தமிழ்",english:"Tamil",bcp:"ta-IN"},
 te:{native:"తెలుగు",english:"Telugu",bcp:"te-IN"},
 gu:{native:"ગુજરાતી",english:"Gujarati",bcp:"gu-IN"},
 kn:{native:"ಕನ್ನಡ",english:"Kannada",bcp:"kn-IN"},
 ml:{native:"മലയാളം",english:"Malayalam",bcp:"ml-IN"},
 pa:{native:"ਪੰਜਾਬੀ",english:"Punjabi",bcp:"pa-IN"}
};
var LABELS={
en:{home:"Home",books:"Books",lectures:"Lectures",pathshala:"Pathshala",store:"Store",everything:"Everything",ayurveda:"Ayurveda & Aushadhi",yogaLife:"Yoga & Daily Life",about:"About",open:"Open",cart:"Cart",search:"Search",downloadBook:"Download Complete Book",contents:"Contents",chapter:"Chapter",verse:"Verse",original:"Original Sanskrit",transliteration:"Transliteration",meaning:"Meaning",close:"Close",backShelf:"← Back to bookshelf",beginReading:"Begin reading →",searchBooks:"Search Gita, Veda, Ramayana…",searchLectures:"Search lectures…",noResults:"Nothing found — try another word.",all:"All",featured:"Featured Series",myList:"+ Saved for this visit",inList:"✓ Saved for this visit",topPicks:"Top Picks at the Gurukul",continueReading:"Continue Reading",watchVideo:"▶ Watch Video",read:"📖 Read",play:"Play",pause:"Pause",captions:"Captions",narration:"Narration",courses:"Courses",batches:"Batches",liveClasses:"Live Classes",studyMaterial:"Study Material",tests:"Tests",adhyayan:"Adhyayan",library:"Library",scriptures:"Scriptures",wisdom:"Daily Wisdom",language:"Language",sevaTitle:"This service is not available yet",sevaStore:"Sorry — work on this service is in progress, this service will be available soon. Until then, add items to the cart list and keep it ready for this visit.",sevaCourse:"Work on this service is in progress. Until then, enjoy the free lessons, books and lectures.",ok:"OK",viewCart:"View Cart",translating:"Translating the whole Gurukul into your language…",ready:"Your language is ready everywhere.",paused:"Translation paused — some parts are still in English.",retry:"Retry",preparing:"Preparing your book in your language…",downloadReady:"Download ready — check your downloads.",part:"Part",entries:"entries",sections:"sections",completeText:"Complete text",guidedSelection:"Guided selection — not yet full text",aboutBook:"About this book",structure:"Structure of the Book",sample:"Namaste. Narration is working. Press Play to hear the full lecture.",keyVerse:"Key verse",summary:"Summary",explanation:"Explanation",openBooks:"Open the Books",beginHere:"Begin here",todayWisdom:"Today’s wisdom",lectureTheatre:"Lecture Theatre",meditate:"Meditate",searchBig:"Search granth, lecture, aushadhi…",journeyInto:"Journey Into Wisdom",heroTrans:"Knowledge is the supreme strength.",heroSub:"Rediscover the Eternal Wisdom of Bharat",heroEyebrow:"Ancient Wisdom · Eternal Knowledge · A Conscious Future",skip:"Skip to content",searchHint:"Books, lectures, courses, store, Aushadhi herbs and sections — or jump straight to a Gita verse like 2.47. Use ↑ ↓ and Enter.",searchPh:"Search books, lectures, courses, store, herbs…  (try 2.47)",popular:"Popular right now",openGita:"Open the Bhagavad Gita",statBooks:"granthas to open",statVerses:"Gita verses, complete",statLec:"guided lectures",statLang:"languages",backTop:"Back to top",dlPdfBtn:"Download PDF (book-style)",dlTxt:"Download Text (.txt)",dlParts:"Large book — part-wise download",dlComplete:"The complete text available here — every chapter, with original Sanskrit, transliteration in your script and the meaning first in your language — in one file for offline reading.",dlGuided:"This book is presently a guided selection here, so the download contains that selection with its complete structure — the full original text is still being added.",dlPdf:"PDF and Text only — the PDF is a proper book: cover, title page, contents, chapter openings, page numbers and a closing page, in your chosen language and script wherever the stored text allows.",heroDesc:"Explore the timeless knowledge of the Vedas, Upanishads, Bhagavad Gita, Ayurveda, Yoga, Sanskrit, and the ancient Gurukul tradition — a journey towards knowledge, character, harmony, and self-realization.",catBooks:"Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.",catLectures:"Guided lectures — watch as video or read, episode by episode.",catPathshala:"Annual batches, courses, live classes, study material and tests.",catAyurveda:"Aushadhi plants with photos, dosha and the classical texts.",catYoga:"Daily wisdom, meditation timer, pranayama and the 64 Kalas.",catStore:"Printed granth, living plants, yoga and puja essentials.",searchTry:"try “Gita”, “Tulsi” or 2.47",langNote:"Change the language and the whole Gurukul changes — books, transliteration in your script, meanings first in your language, lectures, courses and store. Sanskrit shlokas stay in original Devanagari, labelled as original."},
hi:{home:"मुख्य पृष्ठ",books:"पुस्तकें",lectures:"व्याख्यान",pathshala:"पाठशाला",store:"स्टोर",everything:"सब कुछ",ayurveda:"आयुर्वेद व औषधि",yogaLife:"योग व दैनिक जीवन",about:"परिचय",open:"खोलें",cart:"कार्ट",search:"खोजें",downloadBook:"पूरी पुस्तक डाउनलोड करें",contents:"विषय-सूची",chapter:"अध्याय",verse:"श्लोक",original:"मूल संस्कृत",transliteration:"लिप्यंतरण",meaning:"हिन्दी अर्थ",close:"बंद करें",backShelf:"← पुस्तक-शेल्फ पर लौटें",beginReading:"पढ़ना शुरू करें →",searchBooks:"गीता, वेद, रामायण खोजें…",searchLectures:"व्याख्यान खोजें…",noResults:"कुछ नहीं मिला — दूसरा शब्द आज़माएँ।",all:"सभी",featured:"विशेष श्रृंखला",myList:"+ इस यात्रा के लिए सहेजा",inList:"✓ इस यात्रा के लिए सहेजा",topPicks:"गुरुकुल के शीर्ष चयन",continueReading:"पढ़ना जारी रखें",watchVideo:"▶ वीडियो देखें",read:"📖 पढ़ें",play:"चलाएँ",pause:"रोकें",captions:"उपशीर्षक",narration:"वाचन",courses:"कोर्स",batches:"बैच",liveClasses:"लाइव कक्षाएँ",studyMaterial:"अध्ययन सामग्री",tests:"परीक्षाएँ",adhyayan:"अध्ययन",library:"पुस्तकालय",scriptures:"ग्रंथ",wisdom:"दैनिक ज्ञान",language:"भाषा",sevaTitle:"यह सेवा अभी उपलब्ध नहीं है",sevaStore:"क्षमा करें — अभी इस सेवा पर काम चल रहा है, यह सेवा जल्द उपलब्ध होगी। तब तक वस्तुएँ कार्ट-सूची में जोड़कर इस यात्रा हेतु तैयार रखें।",sevaCourse:"इस सेवा पर अभी काम चल रहा है। तब तक मुफ़्त पाठ, ग्रंथ और व्याख्यान पढ़ें।",ok:"ठीक है",viewCart:"कार्ट देखें",translating:"पूरे गुरुकुल का आपकी भाषा में अनुवाद हो रहा है…",ready:"आपकी भाषा हर जगह तैयार है।",paused:"अनुवाद रुका है — कुछ भाग अभी अंग्रेज़ी में हैं।",retry:"पुनः प्रयास",preparing:"आपकी भाषा में पुस्तक तैयार हो रही है…",downloadReady:"डाउनलोड तैयार है — अपने डाउनलोड देखें।",part:"भाग",entries:"प्रविष्टियाँ",sections:"खण्ड",completeText:"संपूर्ण पाठ",guidedSelection:"मार्गदर्शित चयन — अभी पूर्ण पाठ नहीं",aboutBook:"इस पुस्तक के बारे में",structure:"ग्रन्थ-संरचना",sample:"नमस्ते। वाचन चालू है। पूरा व्याख्यान सुनने के लिए चलाएँ दबाएँ।",keyVerse:"मुख्य श्लोक",summary:"सार",explanation:"व्याख्या",openBooks:"पुस्तकें खोलें",beginHere:"यहाँ से शुरू करें",todayWisdom:"आज का ज्ञान",lectureTheatre:"व्याख्यान रंगमंच",meditate:"ध्यान करें",searchBig:"ग्रन्थ, व्याख्यान, औषधि खोजें…",journeyInto:"ज्ञान की ओर यात्रा",heroTrans:"ज्ञान ही परम बल है।",heroSub:"भारत की शाश्वत विद्या को पुनः खोजें",heroEyebrow:"प्राचीन ज्ञान · शाश्वत विद्या · सचेत भविष्य",skip:"मुख्य सामग्री पर जाएँ",searchHint:"पुस्तकें, व्याख्यान, कोर्स, स्टोर, औषधि और खंड खोजें — या सीधे 2.47 जैसे गीता श्लोक पर जाएँ। ↑ ↓ और Enter उपयोग करें।",searchPh:"पुस्तक, व्याख्यान, कोर्स, स्टोर, औषधि खोजें…  (2.47 आज़माएँ)",popular:"अभी लोकप्रिय",openGita:"भगवद्गीता खोलें",statBooks:"ग्रन्थ खोलने के लिए",statVerses:"गीता श्लोक, संपूर्ण",statLec:"निर्देशित व्याख्यान",statLang:"भाषाएँ",backTop:"ऊपर जाएँ",dlPdfBtn:"PDF डाउनलोड करें (पुस्तक-रूप)",dlTxt:"टेक्स्ट डाउनलोड करें (.txt)",dlParts:"बड़ी पुस्तक — भागों में डाउनलोड",dlComplete:"यहाँ उपलब्ध संपूर्ण पाठ — प्रत्येक अध्याय, मूल संस्कृत, आपकी लिपि में लिप्यंतरण तथा अर्थ पहले आपकी भाषा में — ऑफ़लाइन पढ़ने हेतु एक फ़ाइल में।",dlGuided:"यह पुस्तक यहाँ अभी मार्गदर्शित चयन के रूप में है, इसलिए डाउनलोड में वही चयन उसकी संपूर्ण संरचना सहित मिलेगा — पूर्ण मूल पाठ अभी जोड़ा जा रहा है।",dlPdf:"केवल PDF और Text — PDF एक वास्तविक पुस्तक है: आवरण, शीर्षक-पृष्ठ, विषय-सूची, अध्याय-आरंभ, पृष्ठ-संख्या और समापन-पृष्ठ, जहाँ संचित पाठ अनुमति दे वहाँ आपकी भाषा और लिपि में।",heroDesc:"वेद, उपनिषद, भगवद्गीता, आयुर्वेद, योग, संस्कृत और प्राचीन गुरुकुल परंपरा का कालातीत ज्ञान — ज्ञान, चरित्र, सामंजस्य और आत्म-साक्षात्कार की यात्रा।",catBooks:"गीता, वेद, रामायण, महाभारत, पुराण और अधिक, पढ़ने के लिए खुले।",catLectures:"निर्देशित व्याख्यान — वीडियो देखें या पढ़ें, एक-एक एपिसोड।",catPathshala:"वार्षिक बैच, कोर्स, लाइव कक्षाएँ, अध्ययन सामग्री व परीक्षाएँ।",catAyurveda:"तस्वीरों सहित औषधि पौधे, दोष व शास्त्रीय ग्रन्थ।",catYoga:"दैनिक ज्ञान, ध्यान टाइमर, प्राणायाम व 64 कलाएँ।",catStore:"मुद्रित ग्रन्थ, जीवित पौधे, योग व पूजा आवश्यक वस्तुएँ।",searchTry:"“गीता”, “तुलसी” या 2.47 आज़माएँ",langNote:"भाषा बदलें तो पूरा गुरुकुल बदलता है — पुस्तकें, आपकी लिपि में लिप्यंतरण, अर्थ पहले आपकी भाषा में, व्याख्यान, कोर्स और स्टोर। संस्कृत श्लोक मूल देवनागरी में रहते हैं, मूल के रूप में चिह्नित।"},
sa:{home:"गृहम्",books:"पुस्तकानि",lectures:"व्याख्यानानि",pathshala:"पाठशाला",store:"विपणिः",everything:"सर्वम्",ayurveda:"आयुर्वेदः औषधिः च",yogaLife:"योगः दैनिकजीवनं च",about:"परिचयः",open:"उद्घाटयतु",cart:"क्रयसूची",search:"अन्वेषणम्",downloadBook:"सम्पूर्णग्रन्थस्य अवतारणम्",contents:"विषयसूची",chapter:"अध्यायः",verse:"श्लोकः",original:"मूलसंस्कृतम्",transliteration:"लिप्यन्तरणम्",meaning:"संस्कृतार्थः",close:"समापयतु",backShelf:"← पुस्तकानि प्रति",beginReading:"पठनं आरभताम् →",searchBooks:"गीतां वेदं रामायणं अन्विष्यतु…",searchLectures:"व्याख्यानानि अन्विष्यतु…",noResults:"किमपि न प्राप्तम् — अन्यं शब्दं प्रयतताम्।",all:"सर्वम्",featured:"विशेषशृङ्खला",myList:"+ अस्यां यात्रायां रक्षितम्",inList:"✓ अस्यां यात्रायां रक्षितम्",topPicks:"गुरुकुले शीर्षचयनानि",continueReading:"पठनं अनुवर्तताम्",watchVideo:"▶ दृश्यं पश्यतु",read:"📖 पठतु",play:"चालयतु",pause:"विरमतु",captions:"उपशीर्षकाणि",narration:"वाचनम्",courses:"पाठ्यक्रमाः",batches:"वर्गाः",liveClasses:"सजीवकक्षाः",studyMaterial:"अध्ययनसामग्री",tests:"परीक्षाः",adhyayan:"अध्ययनम्",library:"ग्रन्थागारः",scriptures:"ग्रन्थाः",wisdom:"दैनिकज्ञानम्",language:"भाषा",sevaTitle:"इयं सेवा अधुना न उपलब्धा",sevaStore:"अस्यां सेवायां कार्यं प्रचलति। तावत् वस्तूनि क्रयसूच्यां योजयित्वा सूचीं सज्जां रक्षतु।",sevaCourse:"अस्यां सेवायां कार्यं प्रचलति। तावत् निःशुल्कपाठान् ग्रन्थान् व्याख्यानानि च पठतु।",ok:"अस्तु",viewCart:"क्रयसूचीं पश्यतु",translating:"सम्पूर्णं गुरुकुलं भवतः भाषायां अनूद्यते…",ready:"भवतः भाषा सर्वत्र सज्जा।",paused:"अनुवादः स्थगितः — केचन भागाः अद्यापि आङ्ग्लभाषायाम् सन्ति।",retry:"पुनः प्रयतताम्",preparing:"भवतः भाषायां पुस्तकं सज्जीक्रियते…",downloadReady:"अवतारणं सज्जम् — अवतारणानि पश्यतु।",part:"भागः",entries:"प्रविष्टयः",sections:"खण्डाः",completeText:"सम्पूर्णपाठः",guidedSelection:"मार्गदर्शितचयनम् — नाद्यापि सम्पूर्णपाठः",aboutBook:"अस्य पुस्तकस्य विषये",structure:"ग्रन्थसंरचना",sample:"नमस्ते। वाचनं कार्यं करोति। सम्पूर्णं व्याख्यानं श्रोतुं चालयतु इति नुदतु।",keyVerse:"मुख्यश्लोकः",summary:"सारांशः",explanation:"व्याख्या",openBooks:"पुस्तकानि उद्घाटयतु",beginHere:"अत्र आरभताम्",todayWisdom:"अद्यतनज्ञानम्",lectureTheatre:"व्याख्यानरङ्गमञ्चः",meditate:"ध्यानं करोतु",searchBig:"ग्रन्थं व्याख्यानं औषधिं अन्विष्यतु…",journeyInto:"ज्ञानयात्रा",heroTrans:"ज्ञानं परमं बलम्।",heroSub:"भारतस्य शाश्वतीं विद्यां पुनः अन्विष्यतु",heroEyebrow:"प्राचीनज्ञानम् · शाश्वती विद्या · सचेतनं भविष्यम्",skip:"मुख्यसामग्रीं गच्छतु",searchHint:"पुस्तकानि व्याख्यानानि औषधीः खण्डान् च अन्विष्यतु — अथवा 2.47 इव गीताश्लोकं प्रत्यक्षं गच्छतु। ↑ ↓ Enter च उपयुज्यताम्।",searchPh:"पुस्तकानि व्याख्यानानि औषधीः खण्डान् अन्विष्यतु… (2.47 प्रयतताम्)",popular:"अधुना लोकप्रियाणि",openGita:"भगवद्गीतां उद्घाटयतु",statBooks:"उद्घाटनीयानि ग्रन्थानि",statVerses:"गीताश्लोकाः सम्पूर्णाः",statLec:"मार्गदर्शितव्याख्यानानि",statLang:"भाषाः",backTop:"उपरि गच्छतु",dlPdfBtn:"PDF अवतारयतु (ग्रन्थरूपम्)",dlTxt:"पाठं अवतारयतु (.txt)",dlParts:"बृहत्पुस्तकम् — भागशः अवतारणम्",dlComplete:"अत्र उपलब्धः सम्पूर्णपाठः — प्रत्येकः अध्यायः, मूलसंस्कृतम्, भवतः लिप्यां लिप्यन्तरणम्, अर्थः प्रथमं भवतः भाषायाम् — एकस्यां सञ्चिकायाम्।",dlGuided:"इदं पुस्तकम् अत्र अधुना मार्गदर्शितचयनरूपेण अस्ति; अवतारणे तदेव चयनं सम्पूर्णसंरचनया सह लभ्यते — सम्पूर्णमूलपाठः अद्यापि योज्यते।",dlPdf:"केवलं PDF Text च — PDF वास्तविकं पुस्तकम्: आवरणम्, शीर्षकपृष्ठम्, विषयसूची, अध्यायारम्भाः, पृष्ठसङ्ख्याः, समापनपृष्ठं च, यत्र सङ्गृहीतः पाठः अनुमन्यते तत्र भवतः भाषायां लिप्यां च।",heroDesc:"वेदानाम् उपनिषदां भगवद्गीतायाः आयुर्वेदस्य योगस्य संस्कृतस्य प्राचीनगुरुकुलपरम्परायाः च कालातीतं ज्ञानम् अन्विष्यतु — ज्ञानस्य चरित्रस्य सामञ्जस्यस्य आत्मसाक्षात्कारस्य च यात्रा।",catBooks:"गीता वेदाः रामायणं महाभारतं पुराणानि च, पठनाय उद्घाटिताः।",catLectures:"मार्गदर्शितव्याख्यानानि — दृश्यरूपेण पश्यतु अथवा पठतु, क्रमेण।",catPathshala:"वार्षिकवर्गाः पाठ्यक्रमाः सजीवकक्षाः अध्ययनसामग्री परीक्षाः च।",catAyurveda:"चित्रैः सह औषधिवनस्पतयः, दोषाः शास्त्रीयग्रन्थाः च।",catYoga:"दैनिकज्ञानं ध्यानकालमापकं प्राणायामः चतुःषष्टिः कलाः च।",catStore:"मुद्रितग्रन्थाः जीवितवनस्पतयः योगपूजावश्यकवस्तूनि च।",searchTry:"“गीताम्”, “तुलसीम्” अथवा 2.47 प्रयतताम्",langNote:"भाषा परिवर्तिता चेत् सम्पूर्णं गुरुकुलं परिवर्तते — पुस्तकानि, भवतः लिप्यां लिप्यन्तरणम्, अर्थाः, व्याख्यानानि, पाठ्यक्रमाः विपणिः च। संस्कृतश्लोकाः मूलदेवनागर्यां एव तिष्ठन्ति।"},
mr:{home:"मुख्य पृष्ठ",books:"पुस्तके",lectures:"व्याख्याने",pathshala:"पाठशाळा",store:"दुकान",everything:"सर्व काही",ayurveda:"आयुर्वेद व औषधी",yogaLife:"योग व दैनंदिन जीवन",about:"परिचय",open:"उघडा",cart:"कार्ट",search:"शोधा",downloadBook:"संपूर्ण पुस्तक डाउनलोड करा",contents:"अनुक्रमणिका",chapter:"अध्याय",verse:"श्लोक",original:"मूळ संस्कृत",transliteration:"लिप्यंतरण",meaning:"मराठी अर्थ",close:"बंद करा",backShelf:"← पुस्तकांकडे परत",beginReading:"वाचायला सुरुवात करा →",searchBooks:"गीता, वेद, रामायण शोधा…",searchLectures:"व्याख्याने शोधा…",noResults:"काही सापडले नाही — दुसरा शब्द वापरून पहा.",all:"सर्व",featured:"विशेष मालिका",myList:"+ या भेटीसाठी जतन केले",inList:"✓ या भेटीसाठी जतन केले",topPicks:"गुरुकुलातील शीर्ष निवडी",continueReading:"वाचन सुरू ठेवा",watchVideo:"▶ व्हिडिओ पहा",read:"📖 वाचा",play:"चालवा",pause:"थांबवा",captions:"उपशीर्षके",narration:"वाचन",courses:"अभ्यासक्रम",batches:"तुकड्या",liveClasses:"थेट वर्ग",studyMaterial:"अभ्यास साहित्य",tests:"चाचण्या",adhyayan:"अभ्यास",library:"ग्रंथालय",scriptures:"ग्रंथ",wisdom:"दैनिक ज्ञान",language:"भाषा",sevaTitle:"ही सेवा सध्या उपलब्ध नाही",sevaStore:"या सेवेवर काम सुरू आहे. तोपर्यंत वस्तू कार्ट-यादीत टाकून या भेटीसाठी तयार ठेवा.",sevaCourse:"या सेवेवर काम सुरू आहे. तोपर्यंत मोफत पाठ, ग्रंथ व व्याख्याने वाचा.",ok:"ठीक आहे",viewCart:"कार्ट पहा",translating:"संपूर्ण गुरुकुलाचा तुमच्या भाषेत अनुवाद होत आहे…",ready:"तुमची भाषा सर्वत्र तयार आहे.",paused:"अनुवाद थांबला आहे — काही भाग अजून इंग्रजीत आहेत.",retry:"पुन्हा प्रयत्न करा",preparing:"तुमच्या भाषेत पुस्तक तयार होत आहे…",downloadReady:"डाउनलोड तयार आहे — तुमचे डाउनलोड पहा.",part:"भाग",entries:"नोंदी",sections:"विभाग",completeText:"संपूर्ण मजकूर",guidedSelection:"मार्गदर्शित निवड — अद्याप संपूर्ण मजकूर नाही",aboutBook:"या पुस्तकाविषयी",structure:"ग्रंथरचना",sample:"नमस्ते. वाचन सुरू आहे. संपूर्ण व्याख्यान ऐकण्यासाठी चालवा दाबा.",keyVerse:"मुख्य श्लोक",summary:"सारांश",explanation:"स्पष्टीकरण",openBooks:"पुस्तके उघडा",beginHere:"येथून सुरुवात करा",todayWisdom:"आजचे ज्ञान",lectureTheatre:"व्याख्यान रंगमंच",meditate:"ध्यान करा",searchBig:"ग्रंथ, व्याख्यान, औषधी शोधा…",journeyInto:"ज्ञानाकडे यात्रा",heroTrans:"ज्ञान हेच परम बळ आहे.",heroSub:"भारताच्या शाश्वत विद्येचा पुन्हा शोध घ्या",heroEyebrow:"प्राचीन ज्ञान · शाश्वत विद्या · सचेत भविष्य",skip:"मुख्य मजकुराकडे जा",searchHint:"पुस्तके, व्याख्याने, औषधी व विभाग शोधा — किंवा 2.47 सारख्या गीता श्लोकावर थेट जा. ↑ ↓ व Enter वापरा.",searchPh:"पुस्तके, व्याख्याने, औषधी, विभाग शोधा… (2.47 वापरून पहा)",popular:"आता लोकप्रिय",openGita:"भगवद्गीता उघडा",statBooks:"उघडण्यासाठी ग्रंथ",statVerses:"गीता श्लोक, संपूर्ण",statLec:"मार्गदर्शित व्याख्याने",statLang:"भाषा",backTop:"वर जा",dlPdfBtn:"PDF डाउनलोड करा (पुस्तकरूप)",dlTxt:"मजकूर डाउनलोड करा (.txt)",dlParts:"मोठे पुस्तक — भागांमध्ये डाउनलोड",dlComplete:"येथे उपलब्ध संपूर्ण मजकूर — प्रत्येक अध्याय, मूळ संस्कृत, तुमच्या लिपीत लिप्यंतरण आणि अर्थ प्रथम तुमच्या भाषेत — ऑफलाइन वाचनासाठी एका फाइलमध्ये.",dlGuided:"हे पुस्तक येथे सध्या मार्गदर्शित निवड म्हणून आहे, त्यामुळे डाउनलोडमध्ये तीच निवड संपूर्ण रचनेसह मिळेल — संपूर्ण मूळ मजकूर अजून जोडला जात आहे.",dlPdf:"फक्त PDF आणि Text — PDF हे खरे पुस्तक आहे: मुखपृष्ठ, शीर्षक पृष्ठ, अनुक्रमणिका, अध्याय आरंभ, पृष्ठ क्रमांक आणि समापन पृष्ठ, जिथे साठवलेला मजकूर परवानगी देतो तिथे तुमच्या भाषा व लिपीत.",heroDesc:"वेद, उपनिषदे, भगवद्गीता, आयुर्वेद, योग, संस्कृत आणि प्राचीन गुरुकुल परंपरेचे कालातीत ज्ञान शोधा — ज्ञान, चारित्र्य, सुसंवाद आणि आत्मसाक्षात्काराची यात्रा.",catBooks:"गीता, वेद, रामायण, महाभारत, पुराणे आणि अधिक, वाचण्यासाठी खुले.",catLectures:"मार्गदर्शित व्याख्याने — व्हिडिओ पहा किंवा वाचा, एक-एक एपिसोड.",catPathshala:"वार्षिक तुकड्या, अभ्यासक्रम, थेट वर्ग, अभ्यास साहित्य व चाचण्या.",catAyurveda:"फोटोंसह औषधी वनस्पती, दोष व शास्त्रीय ग्रंथ.",catYoga:"दैनिक ज्ञान, ध्यान टायमर, प्राणायाम व 64 कला.",catStore:"मुद्रित ग्रंथ, जिवंत वनस्पती, योग व पूजा आवश्यक वस्तू.",searchTry:"“गीता”, “तुळस” किंवा 2.47 वापरून पहा",langNote:"भाषा बदला आणि संपूर्ण गुरुकुल बदलते — पुस्तके, तुमच्या लिपीत लिप्यंतरण, अर्थ प्रथम तुमच्या भाषेत, व्याख्याने, अभ्यासक्रम व दुकान. संस्कृत श्लोक मूळ देवनागरीत राहतात, मूळ म्हणून चिन्हांकित."},
bn:{home:"প্রধান পৃষ্ঠা",books:"বই",lectures:"বক্তৃতা",pathshala:"পাঠশালা",store:"দোকান",everything:"সবকিছু",ayurveda:"আয়ুর্বেদ ও ঔষধি",yogaLife:"যোগ ও দৈনন্দিন জীবন",about:"পরিচিতি",open:"খুলুন",cart:"কার্ট",search:"খুঁজুন",downloadBook:"সম্পূর্ণ বই ডাউনলোড করুন",contents:"সূচিপত্র",chapter:"অধ্যায়",verse:"শ্লোক",original:"মূল সংস্কৃত",transliteration:"লিপ্যন্তর",meaning:"বাংলা অর্থ",close:"বন্ধ করুন",backShelf:"← বইয়ের তাকে ফিরুন",beginReading:"পড়া শুরু করুন →",searchBooks:"গীতা, বেদ, রামায়ণ খুঁজুন…",searchLectures:"বক্তৃতা খুঁজুন…",noResults:"কিছু পাওয়া যায়নি — অন্য শব্দ চেষ্টা করুন।",all:"সব",featured:"বিশেষ ধারাবাহিক",myList:"+ এই সফরের জন্য সংরক্ষিত",inList:"✓ এই সফরের জন্য সংরক্ষিত",topPicks:"গুরুকুলের শীর্ষ পছন্দ",continueReading:"পড়া চালিয়ে যান",watchVideo:"▶ ভিডিও দেখুন",read:"📖 পড়ুন",play:"চালান",pause:"থামান",captions:"সাবটাইটেল",narration:"পাঠ",courses:"কোর্স",batches:"ব্যাচ",liveClasses:"লাইভ ক্লাস",studyMaterial:"অধ্যয়ন উপকরণ",tests:"পরীক্ষা",adhyayan:"অধ্যয়ন",library:"গ্রন্থাগার",scriptures:"গ্রন্থ",wisdom:"দৈনিক জ্ঞান",language:"ভাষা",sevaTitle:"এই সেবা এখনো উপলব্ধ নয়",sevaStore:"এই সেবার কাজ চলছে। ততদিন জিনিস কার্ট-তালিকায় যোগ করে এই ভ্রমণের জন্য তৈরি রাখুন।",sevaCourse:"এই সেবার কাজ চলছে। ততদিন বিনামূল্যের পাঠ, গ্রন্থ ও বক্তৃতা পড়ুন।",ok:"ঠিক আছে",viewCart:"কার্ট দেখুন",translating:"সম্পূর্ণ গুরুকুল আপনার ভাষায় অনূদিত হচ্ছে…",ready:"আপনার ভাষা সর্বত্র প্রস্তুত।",paused:"অনুবাদ থেমেছে — কিছু অংশ এখনো ইংরেজিতে আছে।",retry:"আবার চেষ্টা করুন",preparing:"আপনার ভাষায় বই প্রস্তুত হচ্ছে…",downloadReady:"ডাউনলোড প্রস্তুত — ডাউনলোড দেখুন।",part:"অংশ",entries:"ভুক্তি",sections:"খণ্ড",completeText:"সম্পূর্ণ পাঠ",guidedSelection:"নির্দেশিত নির্বাচন — এখনো সম্পূর্ণ পাঠ নয়",aboutBook:"এই বই সম্পর্কে",structure:"গ্রন্থের গঠন",sample:"নমস্তে। পাঠ চলছে। সম্পূর্ণ বক্তৃতা শুনতে চালান চাপুন।",keyVerse:"মূল শ্লোক",summary:"সারসংক্ষেপ",explanation:"ব্যাখ্যা",openBooks:"বই খুলুন",beginHere:"এখান থেকে শুরু করুন",todayWisdom:"আজকের জ্ঞান",lectureTheatre:"বক্তৃতা মঞ্চ",meditate:"ধ্যান করুন",searchBig:"গ্রন্থ, বক্তৃতা, ঔষধি খুঁজুন…",journeyInto:"জ্ঞানের যাত্রা",heroTrans:"জ্ঞানই পরম শক্তি।",heroSub:"ভারতের শাশ্বত বিদ্যা আবার আবিষ্কার করুন",heroEyebrow:"প্রাচীন জ্ঞান · শাশ্বত বিদ্যা · সচেতন ভবিষ্যৎ",skip:"মূল বিষয়ে যান",searchHint:"বই, বক্তৃতা, ঔষধি ও খণ্ড খুঁজুন — অথবা 2.47-এর মতো গীতা শ্লোকে সরাসরি যান। ↑ ↓ ও Enter ব্যবহার করুন।",searchPh:"বই, বক্তৃতা, ঔষধি, খণ্ড খুঁজুন… (2.47 চেষ্টা করুন)",popular:"এখন জনপ্রিয়",openGita:"ভগবদ্গীতা খুলুন",statBooks:"খোলার গ্রন্থ",statVerses:"গীতা শ্লোক, সম্পূর্ণ",statLec:"নির্দেশিত বক্তৃতা",statLang:"ভাষা",backTop:"উপরে যান",dlPdfBtn:"PDF ডাউনলোড করুন (বইয়ের রূপে)",dlTxt:"টেক্সট ডাউনলোড করুন (.txt)",dlParts:"বড় বই — অংশে অংশে ডাউনলোড",dlComplete:"এখানে উপলব্ধ সম্পূর্ণ পাঠ — প্রতিটি অধ্যায়, মূল সংস্কৃত, আপনার লিপিতে লিপ্যন্তর এবং অর্থ প্রথমে আপনার ভাষায় — অফলাইন পড়ার জন্য একটি ফাইলে।",dlGuided:"এই বই এখানে এখন নির্দেশিত নির্বাচন হিসেবে আছে, তাই ডাউনলোডে সেই নির্বাচন সম্পূর্ণ গঠনসহ পাবেন — সম্পূর্ণ মূল পাঠ এখনো যোগ হচ্ছে।",dlPdf:"শুধু PDF ও Text — PDF একটি প্রকৃত বই: প্রচ্ছদ, শিরোনাম পৃষ্ঠা, সূচিপত্র, অধ্যায়ের সূচনা, পৃষ্ঠা নম্বর ও সমাপনী পৃষ্ঠা, সংরক্ষিত পাঠ যেখানে অনুমতি দেয় সেখানে আপনার ভাষা ও লিপিতে।",heroDesc:"বেদ, উপনিষদ, ভগবদ্গীতা, আয়ুর্বেদ, যোগ, সংস্কৃত ও প্রাচীন গুরুকুল ঐতিহ্যের কালাতীত জ্ঞান অন্বেষণ করুন — জ্ঞান, চরিত্র, সামঞ্জস্য ও আত্মোপলব্ধির যাত্রা।",catBooks:"গীতা, বেদ, রামায়ণ, মহাভারত, পুরাণ ও আরও, পড়ার জন্য খোলা।",catLectures:"নির্দেশিত বক্তৃতা — ভিডিও দেখুন বা পড়ুন, পর্বে পর্বে।",catPathshala:"বার্ষিক ব্যাচ, কোর্স, লাইভ ক্লাস, অধ্যয়ন উপকরণ ও পরীক্ষা।",catAyurveda:"ছবিসহ ঔষধি উদ্ভিদ, দোষ ও শাস্ত্রীয় গ্রন্থ।",catYoga:"দৈনিক জ্ঞান, ধ্যান টাইমার, প্রাণায়াম ও 64 কলা।",catStore:"মুদ্রিত গ্রন্থ, জীবন্ত উদ্ভিদ, যোগ ও পূজার প্রয়োজনীয় জিনিস।",searchTry:"“গীতা”, “তুলসী” বা 2.47 চেষ্টা করুন",langNote:"ভাষা বদলালে সম্পূর্ণ গুরুকুল বদলে যায় — বই, আপনার লিপিতে লিপ্যন্তর, অর্থ প্রথমে আপনার ভাষায়, বক্তৃতা, কোর্স ও দোকান। সংস্কৃত শ্লোক মূল দেবনাগরীতে থাকে, মূল হিসেবে চিহ্নিত।"},
ta:{home:"முகப்பு",books:"புத்தகங்கள்",lectures:"சொற்பொழிவுகள்",pathshala:"பாடசாலை",store:"கடை",everything:"எல்லாம்",ayurveda:"ஆயுர்வேதம் மற்றும் மூலிகை",yogaLife:"யோகம் மற்றும் அன்றாட வாழ்க்கை",about:"அறிமுகம்",open:"திறக்கவும்",cart:"வண்டி",search:"தேடவும்",downloadBook:"முழு புத்தகத்தைப் பதிவிறக்கவும்",contents:"பொருளடக்கம்",chapter:"அத்தியாயம்",verse:"சுலோகம்",original:"மூல சமஸ்கிருதம்",transliteration:"எழுத்துப் பெயர்ப்பு",meaning:"தமிழ் பொருள்",close:"மூடவும்",backShelf:"← புத்தக அலமாரிக்குத் திரும்பவும்",beginReading:"படிக்கத் தொடங்கவும் →",searchBooks:"கீதை, வேதம், இராமாயணம் தேடவும்…",searchLectures:"சொற்பொழிவுகளைத் தேடவும்…",noResults:"எதுவும் கிடைக்கவில்லை — வேறு சொல்லை முயற்சிக்கவும்.",all:"அனைத்தும்",featured:"சிறப்புத் தொடர்",myList:"+ இந்த வருகைக்காகச் சேமிக்கப்பட்டது",inList:"✓ இந்த வருகைக்காகச் சேமிக்கப்பட்டது",topPicks:"குருகுலத்தின் முதன்மைத் தேர்வுகள்",continueReading:"தொடர்ந்து படிக்கவும்",watchVideo:"▶ காணொளி பார்க்கவும்",read:"📖 படிக்கவும்",play:"இயக்கவும்",pause:"இடைநிறுத்தவும்",captions:"வசன வரிகள்",narration:"வாசிப்பு",courses:"பாடநெறிகள்",batches:"வகுப்புகள்",liveClasses:"நேரடி வகுப்புகள்",studyMaterial:"படிப்புப் பொருள்",tests:"தேர்வுகள்",adhyayan:"படிப்பு",library:"நூலகம்",scriptures:"நூல்கள்",wisdom:"தினசரி ஞானம்",language:"மொழி",sevaTitle:"இந்தச் சேவை இன்னும் கிடைக்கவில்லை",sevaStore:"இந்தச் சேவையில் வேலை நடக்கிறது. அதுவரை பொருட்களைப் பட்டியலில் சேர்த்து இந்த வருகைக்குத் தயாராக வைக்கவும்.",sevaCourse:"இந்தச் சேவையில் வேலை நடக்கிறது. அதுவரை இலவசப் பாடங்கள், நூல்கள், சொற்பொழிவுகளைப் படிக்கவும்.",ok:"சரி",viewCart:"வண்டியைப் பார்க்கவும்",translating:"முழு குருகுலமும் உங்கள் மொழியில் மொழிபெயர்க்கப்படுகிறது…",ready:"உங்கள் மொழி எங்கும் தயார்.",paused:"மொழிபெயர்ப்பு நின்றது — சில பகுதிகள் இன்னும் ஆங்கிலத்தில் உள்ளன.",retry:"மீண்டும் முயற்சிக்கவும்",preparing:"உங்கள் மொழியில் புத்தகம் தயாராகிறது…",downloadReady:"பதிவிறக்கம் தயார் — பதிவிறக்கங்களைப் பார்க்கவும்.",part:"பகுதி",entries:"பதிவுகள்",sections:"பிரிவுகள்",completeText:"முழு உரை",guidedSelection:"வழிகாட்டப்பட்ட தேர்வு — இன்னும் முழு உரை அல்ல",aboutBook:"இந்தப் புத்தகம் பற்றி",structure:"நூலின் அமைப்பு",sample:"நமஸ்தே. வாசிப்பு இயங்குகிறது. முழு சொற்பொழிவையும் கேட்க இயக்கவும் என்பதை அழுத்தவும்.",keyVerse:"முக்கிய சுலோகம்",summary:"சுருக்கம்",explanation:"விளக்கம்",openBooks:"புத்தகங்களைத் திறக்கவும்",beginHere:"இங்கிருந்து தொடங்கவும்",todayWisdom:"இன்றைய ஞானம்",lectureTheatre:"சொற்பொழிவு அரங்கம்",meditate:"தியானம் செய்யவும்",searchBig:"நூல், சொற்பொழிவு, மூலிகை தேடவும்…",journeyInto:"ஞானப் பயணம்",heroTrans:"ஞானமே உயர்ந்த வலிமை.",heroSub:"பாரதத்தின் நித்திய ஞானத்தை மீண்டும் கண்டறியவும்",heroEyebrow:"பண்டைய ஞானம் · நித்திய வித்தை · விழிப்புணர்வு எதிர்காலம்",skip:"முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்",searchHint:"புத்தகங்கள், சொற்பொழிவுகள், மூலிகைகள், பிரிவுகளைத் தேடவும் — அல்லது 2.47 போன்ற கீதை சுலோகத்திற்கு நேரடியாகச் செல்லவும். ↑ ↓ மற்றும் Enter பயன்படுத்தவும்.",searchPh:"புத்தகங்கள், சொற்பொழிவுகள், மூலிகைகள், பிரிவுகளைத் தேடவும்… (2.47 முயற்சிக்கவும்)",popular:"இப்போது பிரபலம்",openGita:"பகவத் கீதையைத் திறக்கவும்",statBooks:"திறக்க நூல்கள்",statVerses:"கீதை சுலோகங்கள், முழுமை",statLec:"வழிகாட்டப்பட்ட சொற்பொழிவுகள்",statLang:"மொழிகள்",backTop:"மேலே செல்லவும்",dlPdfBtn:"PDF பதிவிறக்கவும் (நூல் வடிவில்)",dlTxt:"உரை பதிவிறக்கவும் (.txt)",dlParts:"பெரிய புத்தகம் — பகுதிகளாகப் பதிவிறக்கம்",dlComplete:"இங்கு கிடைக்கும் முழு உரை — ஒவ்வொரு அத்தியாயமும், மூல சமஸ்கிருதம், உங்கள் எழுத்தில் எழுத்துப் பெயர்ப்பு, பொருள் முதலில் உங்கள் மொழியில் — ஆஃப்லைன் வாசிப்புக்கு ஒரு கோப்பில்.",dlGuided:"இந்தப் புத்தகம் இங்கு இப்போது வழிகாட்டப்பட்ட தேர்வாக உள்ளது; பதிவிறக்கத்தில் அந்தத் தேர்வு முழு அமைப்புடன் கிடைக்கும் — முழு மூல உரை இன்னும் சேர்க்கப்படுகிறது.",dlPdf:"PDF மற்றும் Text மட்டும் — PDF ஒரு உண்மையான நூல்: அட்டை, தலைப்புப் பக்கம், உள்ளடக்கம், அத்தியாயத் தொடக்கங்கள், பக்க எண்கள் மற்றும் நிறைவுப் பக்கம், சேமிக்கப்பட்ட உரை அனுமதிக்கும் இடங்களில் உங்கள் மொழியிலும் எழுத்திலும்.",heroDesc:"வேதங்கள், உபநிடதங்கள், பகவத் கீதை, ஆயுர்வேதம், யோகம், சமஸ்கிருதம் மற்றும் பண்டைய குருகுல மரபின் காலமற்ற ஞானத்தை ஆராயவும் — ஞானம், குணம், இணக்கம், சுய உணர்வு நோக்கிய பயணம்.",catBooks:"கீதை, வேதங்கள், இராமாயணம், மகாபாரதம், புராணங்கள் மேலும் பல, படிக்கத் திறந்தவை.",catLectures:"வழிகாட்டப்பட்ட சொற்பொழிவுகள் — காணொளியாகப் பார்க்கவும் அல்லது படிக்கவும், அத்தியாயம் அத்தியாயமாக.",catPathshala:"ஆண்டு வகுப்புகள், பாடநெறிகள், நேரடி வகுப்புகள், படிப்புப் பொருள், தேர்வுகள்.",catAyurveda:"படங்களுடன் மூலிகைத் தாவரங்கள், தோஷம், சாஸ்திர நூல்கள்.",catYoga:"தினசரி ஞானம், தியான நேரமானி, பிராணாயாமம், 64 கலைகள்.",catStore:"அச்சிட்ட நூல்கள், உயிருள்ள தாவரங்கள், யோகம், பூஜைப் பொருட்கள்.",searchTry:"“கீதை”, “துளசி” அல்லது 2.47 முயற்சிக்கவும்",langNote:"மொழியை மாற்றினால் முழு குருகுலமும் மாறும் — புத்தகங்கள், உங்கள் எழுத்தில் எழுத்துப் பெயர்ப்பு, பொருள் முதலில் உங்கள் மொழியில், சொற்பொழிவுகள், பாடநெறிகள், கடை. சமஸ்கிருத சுலோகங்கள் மூல தேவநாகரியில் இருக்கும், மூலம் எனக் குறிக்கப்பட்டு."},
te:{home:"ప్రధాన పేజీ",books:"పుస్తకాలు",lectures:"ప్రసంగాలు",pathshala:"పాఠశాల",store:"దుకాణం",everything:"అన్నీ",ayurveda:"ఆయుర్వేదం మరియు ఔషధి",yogaLife:"యోగం మరియు దైనందిన జీవితం",about:"పరిచయం",open:"తెరవండి",cart:"కార్ట్",search:"వెతకండి",downloadBook:"పూర్తి పుస్తకాన్ని డౌన్‌లోడ్ చేయండి",contents:"విషయసూచిక",chapter:"అధ్యాయం",verse:"శ్లోకం",original:"మూల సంస్కృతం",transliteration:"లిప్యంతరీకరణ",meaning:"తెలుగు అర్థం",close:"మూసివేయండి",backShelf:"← పుస్తకాల అరకు తిరిగి",beginReading:"చదవడం ప్రారంభించండి →",searchBooks:"గీత, వేదం, రామాయణం వెతకండి…",searchLectures:"ప్రసంగాలు వెతకండి…",noResults:"ఏదీ దొరకలేదు — మరో పదం ప్రయత్నించండి.",all:"అన్నీ",featured:"ప్రత్యేక శ్రేణి",myList:"+ ఈ సందర్శన కోసం భద్రపరచబడింది",inList:"✓ ఈ సందర్శన కోసం భద్రపరచబడింది",topPicks:"గురుకులంలో అగ్ర ఎంపికలు",continueReading:"చదవడం కొనసాగించండి",watchVideo:"▶ వీడియో చూడండి",read:"📖 చదవండి",play:"ప్లే చేయండి",pause:"ఆపండి",captions:"ఉపశీర్షికలు",narration:"పఠనం",courses:"కోర్సులు",batches:"బ్యాచ్‌లు",liveClasses:"లైవ్ తరగతులు",studyMaterial:"అధ్యయన సామగ్రి",tests:"పరీక్షలు",adhyayan:"అధ్యయనం",library:"గ్రంథాలయం",scriptures:"గ్రంథాలు",wisdom:"దైనందిన జ్ఞానం",language:"భాష",sevaTitle:"ఈ సేవ ఇంకా అందుబాటులో లేదు",sevaStore:"ఈ సేవపై పని జరుగుతోంది. అప్పటివరకు వస్తువులను జాబితాలో చేర్చి ఈ సందర్శనకు సిద్ధంగా ఉంచండి.",sevaCourse:"ఈ సేవపై పని జరుగుతోంది. అప్పటివరకు ఉచిత పాఠాలు, గ్రంథాలు, ప్రసంగాలు చదవండి.",ok:"సరే",viewCart:"కార్ట్ చూడండి",translating:"మొత్తం గురుకులం మీ భాషలోకి అనువదించబడుతోంది…",ready:"మీ భాష అన్నిచోట్లా సిద్ధంగా ఉంది.",paused:"అనువాదం ఆగింది — కొన్ని భాగాలు ఇంకా ఇంగ్లీషులో ఉన్నాయి.",retry:"మళ్లీ ప్రయత్నించండి",preparing:"మీ భాషలో పుస్తకం సిద్ధమవుతోంది…",downloadReady:"డౌన్‌లోడ్ సిద్ధం — డౌన్‌లోడ్‌లు చూడండి.",part:"భాగం",entries:"నమోదులు",sections:"విభాగాలు",completeText:"పూర్తి పాఠం",guidedSelection:"మార్గదర్శిత ఎంపిక — ఇంకా పూర్తి పాఠం కాదు",aboutBook:"ఈ పుస్తకం గురించి",structure:"గ్రంథ నిర్మాణం",sample:"నమస్తే. పఠనం పనిచేస్తోంది. పూర్తి ప్రసంగం వినడానికి ప్లే నొక్కండి.",keyVerse:"ముఖ్య శ్లోకం",summary:"సారాంశం",explanation:"వివరణ",openBooks:"పుస్తకాలు తెరవండి",beginHere:"ఇక్కడ ప్రారంభించండి",todayWisdom:"నేటి జ్ఞానం",lectureTheatre:"ప్రసంగ వేదిక",meditate:"ధ్యానం చేయండి",searchBig:"గ్రంథం, ప్రసంగం, ఔషధి వెతకండి…",journeyInto:"జ్ఞాన యాత్ర",heroTrans:"జ్ఞానమే పరమ బలం.",heroSub:"భారత శాశ్వత విద్యను మళ్లీ కనుగొనండి",heroEyebrow:"ప్రాచీన జ్ఞానం · శాశ్వత విద్య · చైతన్య భవిష్యత్తు",skip:"ప్రధాన విషయానికి వెళ్లండి",searchHint:"పుస్తకాలు, ప్రసంగాలు, ఔషధులు, విభాగాలు వెతకండి — లేదా 2.47 వంటి గీతా శ్లోకానికి నేరుగా వెళ్లండి. ↑ ↓ మరియు Enter వాడండి.",searchPh:"పుస్తకాలు, ప్రసంగాలు, ఔషధులు, విభాగాలు వెతకండి… (2.47 ప్రయత్నించండి)",popular:"ఇప్పుడు ప్రాచుర్యం",openGita:"భగవద్గీత తెరవండి",statBooks:"తెరవడానికి గ్రంథాలు",statVerses:"గీతా శ్లోకాలు, పూర్తి",statLec:"మార్గదర్శిత ప్రసంగాలు",statLang:"భాషలు",backTop:"పైకి వెళ్లండి",dlPdfBtn:"PDF డౌన్‌లోడ్ చేయండి (పుస్తక రూపంలో)",dlTxt:"వచనం డౌన్‌లోడ్ చేయండి (.txt)",dlParts:"పెద్ద పుస్తకం — భాగాలుగా డౌన్‌లోడ్",dlComplete:"ఇక్కడ అందుబాటులో ఉన్న పూర్తి పాఠం — ప్రతి అధ్యాయం, మూల సంస్కృతం, మీ లిపిలో లిప్యంతరీకరణ, అర్థం ముందు మీ భాషలో — ఆఫ్‌లైన్ చదవడానికి ఒక ఫైల్‌లో.",dlGuided:"ఈ పుస్తకం ఇక్కడ ప్రస్తుతం మార్గదర్శిత ఎంపికగా ఉంది; డౌన్‌లోడ్‌లో ఆ ఎంపిక పూర్తి నిర్మాణంతో లభిస్తుంది — పూర్తి మూల పాఠం ఇంకా చేర్చబడుతోంది.",dlPdf:"PDF మరియు Text మాత్రమే — PDF ఒక నిజమైన పుస్తకం: ముఖచిత్రం, శీర్షిక పేజీ, విషయసూచిక, అధ్యాయ ప్రారంభాలు, పేజీ సంఖ్యలు మరియు ముగింపు పేజీ, నిల్వ చేసిన పాఠం అనుమతించే చోట మీ భాషలో, లిపిలో.",heroDesc:"వేదాలు, ఉపనిషత్తులు, భగవద్గీత, ఆయుర్వేదం, యోగం, సంస్కృతం మరియు ప్రాచీన గురుకుల సంప్రదాయ కాలాతీత జ్ఞానాన్ని అన్వేషించండి — జ్ఞానం, చరిత్ర, సామరస్యం, ఆత్మసాక్షాత్కారం వైపు యాత్ర.",catBooks:"గీత, వేదాలు, రామాయణం, మహాభారతం, పురాణాలు మరిన్ని, చదవడానికి తెరిచి ఉన్నాయి.",catLectures:"మార్గదర్శిత ప్రసంగాలు — వీడియోగా చూడండి లేదా చదవండి, ఎపిసోడ్‌గా.",catPathshala:"వార్షిక బ్యాచ్‌లు, కోర్సులు, లైవ్ తరగతులు, అధ్యయన సామగ్రి, పరీక్షలు.",catAyurveda:"ఫోటోలతో ఔషధ మొక్కలు, దోషం, శాస్త్ర గ్రంథాలు.",catYoga:"దైనందిన జ్ఞానం, ధ్యాన టైమర్, ప్రాణాయామం, 64 కళలు.",catStore:"ముద్రిత గ్రంథాలు, సజీవ మొక్కలు, యోగం, పూజా వస్తువులు.",searchTry:"“గీత”, “తులసి” లేదా 2.47 ప్రయత్నించండి",langNote:"భాష మార్చితే మొత్తం గురుకులం మారుతుంది — పుస్తకాలు, మీ లిపిలో లిప్యంతరీకరణ, అర్థం ముందు మీ భాషలో, ప్రసంగాలు, కోర్సులు, దుకాణం. సంస్కృత శ్లోకాలు మూల దేవనాగరిలో ఉంటాయి, మూలంగా గుర్తించబడి."},
gu:{home:"મુખ્ય પૃષ્ઠ",books:"પુસ્તકો",lectures:"વ્યાખ્યાનો",pathshala:"પાઠશાળા",store:"દુકાન",everything:"બધું",ayurveda:"આયુર્વેદ અને ઔષધિ",yogaLife:"યોગ અને દૈનિક જીવન",about:"પરિચય",open:"ખોલો",cart:"કાર્ટ",search:"શોધો",downloadBook:"સંપૂર્ણ પુસ્તક ડાઉનલોડ કરો",contents:"અનુક્રમણિકા",chapter:"અધ્યાય",verse:"શ્લોક",original:"મૂળ સંસ્કૃત",transliteration:"લિપ્યંતરણ",meaning:"ગુજરાતી અર્થ",close:"બંધ કરો",backShelf:"← પુસ્તક છાજલી પર પાછા",beginReading:"વાંચવાનું શરૂ કરો →",searchBooks:"ગીતા, વેદ, રામાયણ શોધો…",searchLectures:"વ્યાખ્યાનો શોધો…",noResults:"કંઈ મળ્યું નથી — બીજો શબ્દ અજમાવો.",all:"બધા",featured:"વિશેષ શ્રેણી",myList:"+ આ મુલાકાત માટે સાચવ્યું",inList:"✓ આ મુલાકાત માટે સાચવ્યું",topPicks:"ગુરુકુલની ટોચની પસંદગીઓ",continueReading:"વાંચન ચાલુ રાખો",watchVideo:"▶ વિડિઓ જુઓ",read:"📖 વાંચો",play:"ચલાવો",pause:"રોકો",captions:"ઉપશીર્ષકો",narration:"વાચન",courses:"અભ્યાસક્રમો",batches:"બેચ",liveClasses:"લાઇવ વર્ગો",studyMaterial:"અભ્યાસ સામગ્રી",tests:"પરીક્ષાઓ",adhyayan:"અભ્યાસ",library:"ગ્રંથાલય",scriptures:"ગ્રંથો",wisdom:"દૈનિક જ્ઞાન",language:"ભાષા",sevaTitle:"આ સેવા હજુ ઉપલબ્ધ નથી",sevaStore:"આ સેવા પર કામ ચાલુ છે. ત્યાં સુધી વસ્તુઓ યાદીમાં ઉમેરી આ મુલાકાત માટે તૈયાર રાખો.",sevaCourse:"આ સેવા પર કામ ચાલુ છે. ત્યાં સુધી મફત પાઠો, ગ્રંથો અને વ્યાખ્યાનો વાંચો.",ok:"ઠીક છે",viewCart:"કાર્ટ જુઓ",translating:"આખા ગુરુકુલનો તમારી ભાષામાં અનુવાદ થઈ રહ્યો છે…",ready:"તમારી ભાષા બધે તૈયાર છે.",paused:"અનુવાદ અટક્યો છે — કેટલાક ભાગો હજુ અંગ્રેજીમાં છે.",retry:"ફરી પ્રયત્ન કરો",preparing:"તમારી ભાષામાં પુસ્તક તૈયાર થઈ રહ્યું છે…",downloadReady:"ડાઉનલોડ તૈયાર છે — ડાઉનલોડ જુઓ.",part:"ભાગ",entries:"નોંધો",sections:"ખંડો",completeText:"સંપૂર્ણ પાઠ",guidedSelection:"માર્ગદર્શિત પસંદગી — હજુ સંપૂર્ણ પાઠ નથી",aboutBook:"આ પુસ્તક વિશે",structure:"ગ્રંથરચના",sample:"નમસ્તે. વાચન ચાલુ છે. સંપૂર્ણ વ્યાખ્યાન સાંભળવા ચલાવો દબાવો.",keyVerse:"મુખ્ય શ્લોક",summary:"સારાંશ",explanation:"સમજૂતી",openBooks:"પુસ્તકો ખોલો",beginHere:"અહીંથી શરૂ કરો",todayWisdom:"આજનું જ્ઞાન",lectureTheatre:"વ્યાખ્યાન રંગમંચ",meditate:"ધ્યાન કરો",searchBig:"ગ્રંથ, વ્યાખ્યાન, ઔષધિ શોધો…",journeyInto:"જ્ઞાનની યાત્રા",heroTrans:"જ્ઞાન જ પરમ બળ છે.",heroSub:"ભારતની શાશ્વત વિદ્યાને ફરી શોધો",heroEyebrow:"પ્રાચીન જ્ઞાન · શાશ્વત વિદ્યા · સચેત ભવિષ્ય",skip:"મુખ્ય સામગ્રી પર જાઓ",searchHint:"પુસ્તકો, વ્યાખ્યાનો, ઔષધિ અને ખંડો શોધો — અથવા 2.47 જેવા ગીતા શ્લોક પર સીધા જાઓ. ↑ ↓ અને Enter વાપરો.",searchPh:"પુસ્તકો, વ્યાખ્યાનો, ઔષધિ, ખંડો શોધો… (2.47 અજમાવો)",popular:"હમણાં લોકપ્રિય",openGita:"ભગવદ્ગીતા ખોલો",statBooks:"ખોલવા માટે ગ્રંથો",statVerses:"ગીતા શ્લોકો, સંપૂર્ણ",statLec:"માર્ગદર્શિત વ્યાખ્યાનો",statLang:"ભાષાઓ",backTop:"ઉપર જાઓ",dlPdfBtn:"PDF ડાઉનલોડ કરો (પુસ્તક રૂપે)",dlTxt:"લખાણ ડાઉનલોડ કરો (.txt)",dlParts:"મોટું પુસ્તક — ભાગોમાં ડાઉનલોડ",dlComplete:"અહીં ઉપલબ્ધ સંપૂર્ણ પાઠ — દરેક અધ્યાય, મૂળ સંસ્કૃત, તમારી લિપિમાં લિપ્યંતરણ અને અર્થ પહેલા તમારી ભાષામાં — ઑફલાઇન વાંચન માટે એક ફાઇલમાં.",dlGuided:"આ પુસ્તક અહીં હાલમાં માર્ગદર્શિત પસંદગી તરીકે છે, તેથી ડાઉનલોડમાં તે જ પસંદગી સંપૂર્ણ રચના સાથે મળશે — સંપૂર્ણ મૂળ પાઠ હજુ ઉમેરાઈ રહ્યો છે.",dlPdf:"ફક્ત PDF અને Text — PDF એક વાસ્તવિક પુસ્તક છે: આવરણ, શીર્ષક પૃષ્ઠ, વિષયસૂચિ, અધ્યાય આરંભ, પૃષ્ઠ નંબરો અને સમાપન પૃષ્ઠ, સંગ્રહિત પાઠ જ્યાં પરવાનગી આપે ત્યાં તમારી ભાષા અને લિપિમાં.",heroDesc:"વેદ, ઉપનિષદ, ભગવદ્ગીતા, આયુર્વેદ, યોગ, સંસ્કૃત અને પ્રાચીન ગુરુકુલ પરંપરાનું કાલાતીત જ્ઞાન શોધો — જ્ઞાન, ચરિત્ર, સામંજસ્ય અને આત્મસાક્ષાત્કારની યાત્રા.",catBooks:"ગીતા, વેદ, રામાયણ, મહાભારત, પુરાણો અને વધુ, વાંચવા માટે ખુલ્લા.",catLectures:"માર્ગદર્શિત વ્યાખ્યાનો — વિડિઓ જુઓ અથવા વાંચો, એપિસોડ-દર-એપિસોડ.",catPathshala:"વાર્ષિક બેચ, અભ્યાસક્રમો, લાઇવ વર્ગો, અભ્યાસ સામગ્રી અને પરીક્ષાઓ.",catAyurveda:"ફોટા સાથે ઔષધિ વનસ્પતિઓ, દોષ અને શાસ્ત્રીય ગ્રંથો.",catYoga:"દૈનિક જ્ઞાન, ધ્યાન ટાઇમર, પ્રાણાયામ અને 64 કળાઓ.",catStore:"મુદ્રિત ગ્રંથો, જીવંત વનસ્પતિઓ, યોગ અને પૂજા આવશ્યક વસ્તુઓ.",searchTry:"“ગીતા”, “તુલસી” અથવા 2.47 અજમાવો",langNote:"ભાષા બદલો અને આખું ગુરુકુલ બદલાય છે — પુસ્તકો, તમારી લિપિમાં લિપ્યંતરણ, અર્થ પહેલા તમારી ભાષામાં, વ્યાખ્યાનો, અભ્યાસક્રમો અને દુકાન. સંસ્કૃત શ્લોકો મૂળ દેવનાગરીમાં રહે છે, મૂળ તરીકે ચિહ્નિત."},
kn:{home:"ಮುಖಪುಟ",books:"ಪುಸ್ತಕಗಳು",lectures:"ಉಪನ್ಯಾಸಗಳು",pathshala:"ಪಾಠಶಾಲೆ",store:"ಅಂಗಡಿ",everything:"ಎಲ್ಲವೂ",ayurveda:"ಆಯುರ್ವೇದ ಮತ್ತು ಔಷಧಿ",yogaLife:"ಯೋಗ ಮತ್ತು ದೈನಂದಿನ ಜೀವನ",about:"ಪರಿಚಯ",open:"ತೆರೆಯಿರಿ",cart:"ಕಾರ್ಟ್",search:"ಹುಡುಕಿ",downloadBook:"ಸಂಪೂರ್ಣ ಪುಸ್ತಕವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",contents:"ಪರಿವಿಡಿ",chapter:"ಅಧ್ಯಾಯ",verse:"ಶ್ಲೋಕ",original:"ಮೂಲ ಸಂಸ್ಕೃತ",transliteration:"ಲಿಪ್ಯಂತರ",meaning:"ಕನ್ನಡ ಅರ್ಥ",close:"ಮುಚ್ಚಿ",backShelf:"← ಪುಸ್ತಕ ಕಪಾಟಿಗೆ ಹಿಂತಿರುಗಿ",beginReading:"ಓದಲು ಪ್ರಾರಂಭಿಸಿ →",searchBooks:"ಗೀತೆ, ವೇದ, ರಾಮಾಯಣ ಹುಡುಕಿ…",searchLectures:"ಉಪನ್ಯಾಸಗಳನ್ನು ಹುಡುಕಿ…",noResults:"ಏನೂ ಸಿಗಲಿಲ್ಲ — ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ.",all:"ಎಲ್ಲಾ",featured:"ವಿಶೇಷ ಸರಣಿ",myList:"+ ಈ ಭೇಟಿಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ",inList:"✓ ಈ ಭೇಟಿಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ",topPicks:"ಗುರುಕುಲದ ಅಗ್ರ ಆಯ್ಕೆಗಳು",continueReading:"ಓದುವುದನ್ನು ಮುಂದುವರಿಸಿ",watchVideo:"▶ ವೀಡಿಯೊ ನೋಡಿ",read:"📖 ಓದಿ",play:"ಚಲಾಯಿಸಿ",pause:"ನಿಲ್ಲಿಸಿ",captions:"ಉಪಶೀರ್ಷಿಕೆಗಳು",narration:"ಪಠಣ",courses:"ಪಠ್ಯಕ್ರಮಗಳು",batches:"ಬ್ಯಾಚ್‌ಗಳು",liveClasses:"ನೇರ ತರಗತಿಗಳು",studyMaterial:"ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ",tests:"ಪರೀಕ್ಷೆಗಳು",adhyayan:"ಅಧ್ಯಯನ",library:"ಗ್ರಂಥಾಲಯ",scriptures:"ಗ್ರಂಥಗಳು",wisdom:"ದೈನಂದಿನ ಜ್ಞಾನ",language:"ಭಾಷೆ",sevaTitle:"ಈ ಸೇವೆ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ",sevaStore:"ಈ ಸೇವೆಯಲ್ಲಿ ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ. ಅಲ್ಲಿಯವರೆಗೆ ವಸ್ತುಗಳನ್ನು ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ ಈ ಭೇಟಿಗೆ ಸಿದ್ಧವಾಗಿಡಿ.",sevaCourse:"ಈ ಸೇವೆಯಲ್ಲಿ ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ. ಅಲ್ಲಿಯವರೆಗೆ ಉಚಿತ ಪಾಠಗಳು, ಗ್ರಂಥಗಳು, ಉಪನ್ಯಾಸಗಳನ್ನು ಓದಿ.",ok:"ಸರಿ",viewCart:"ಕಾರ್ಟ್ ನೋಡಿ",translating:"ಇಡೀ ಗುರುಕುಲ ನಿಮ್ಮ ಭಾಷೆಗೆ ಅನುವಾದವಾಗುತ್ತಿದೆ…",ready:"ನಿಮ್ಮ ಭಾಷೆ ಎಲ್ಲೆಡೆ ಸಿದ್ಧವಾಗಿದೆ.",paused:"ಅನುವಾದ ನಿಂತಿದೆ — ಕೆಲವು ಭಾಗಗಳು ಇನ್ನೂ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ.",retry:"ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",preparing:"ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಪುಸ್ತಕ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…",downloadReady:"ಡೌನ್‌ಲೋಡ್ ಸಿದ್ಧ — ಡೌನ್‌ಲೋಡ್‌ಗಳನ್ನು ನೋಡಿ.",part:"ಭಾಗ",entries:"ನಮೂದುಗಳು",sections:"ವಿಭಾಗಗಳು",completeText:"ಸಂಪೂರ್ಣ ಪಠ್ಯ",guidedSelection:"ಮಾರ್ಗದರ್ಶಿತ ಆಯ್ಕೆ — ಇನ್ನೂ ಸಂಪೂರ್ಣ ಪಠ್ಯವಲ್ಲ",aboutBook:"ಈ ಪುಸ್ತಕದ ಬಗ್ಗೆ",structure:"ಗ್ರಂಥ ರಚನೆ",sample:"ನಮಸ್ತೆ. ಪಠಣ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ. ಸಂಪೂರ್ಣ ಉಪನ್ಯಾಸ ಕೇಳಲು ಚಲಾಯಿಸಿ ಒತ್ತಿ.",keyVerse:"ಮುಖ್ಯ ಶ್ಲೋಕ",summary:"ಸಾರಾಂಶ",explanation:"ವಿವರಣೆ",openBooks:"ಪುಸ್ತಕಗಳನ್ನು ತೆರೆಯಿರಿ",beginHere:"ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಿ",todayWisdom:"ಇಂದಿನ ಜ್ಞಾನ",lectureTheatre:"ಉಪನ್ಯಾಸ ರಂಗಮಂಚ",meditate:"ಧ್ಯಾನ ಮಾಡಿ",searchBig:"ಗ್ರಂಥ, ಉಪನ್ಯಾಸ, ಔಷಧಿ ಹುಡುಕಿ…",journeyInto:"ಜ್ಞಾನ ಯಾತ್ರೆ",heroTrans:"ಜ್ಞಾನವೇ ಪರಮ ಬಲ.",heroSub:"ಭಾರತದ ಶಾಶ್ವತ ವಿದ್ಯೆಯನ್ನು ಮತ್ತೆ ಕಂಡುಕೊಳ್ಳಿ",heroEyebrow:"ಪ್ರಾಚೀನ ಜ್ಞಾನ · ಶಾಶ್ವತ ವಿದ್ಯೆ · ಚೇತನ ಭವಿಷ್ಯ",skip:"ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ",searchHint:"ಪುಸ್ತಕಗಳು, ಉಪನ್ಯಾಸಗಳು, ಔಷಧಿಗಳು, ವಿಭಾಗಗಳನ್ನು ಹುಡುಕಿ — ಅಥವಾ 2.47 ರಂತಹ ಗೀತಾ ಶ್ಲೋಕಕ್ಕೆ ನೇರವಾಗಿ ಹೋಗಿ. ↑ ↓ ಮತ್ತು Enter ಬಳಸಿ.",searchPh:"ಪುಸ್ತಕಗಳು, ಉಪನ್ಯಾಸಗಳು, ಔಷಧಿಗಳು, ವಿಭಾಗಗಳನ್ನು ಹುಡುಕಿ… (2.47 ಪ್ರಯತ್ನಿಸಿ)",popular:"ಈಗ ಜನಪ್ರಿಯ",openGita:"ಭಗವದ್ಗೀತೆ ತೆರೆಯಿರಿ",statBooks:"ತೆರೆಯಲು ಗ್ರಂಥಗಳು",statVerses:"ಗೀತಾ ಶ್ಲೋಕಗಳು, ಸಂಪೂರ್ಣ",statLec:"ಮಾರ್ಗದರ್ಶಿತ ಉಪನ್ಯಾಸಗಳು",statLang:"ಭಾಷೆಗಳು",backTop:"ಮೇಲಕ್ಕೆ ಹೋಗಿ",dlPdfBtn:"PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (ಪುಸ್ತಕ ರೂಪದಲ್ಲಿ)",dlTxt:"ಪಠ್ಯ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (.txt)",dlParts:"ದೊಡ್ಡ ಪುಸ್ತಕ — ಭಾಗಗಳಲ್ಲಿ ಡೌನ್‌ಲೋಡ್",dlComplete:"ಇಲ್ಲಿ ಲಭ್ಯವಿರುವ ಸಂಪೂರ್ಣ ಪಠ್ಯ — ಪ್ರತಿ ಅಧ್ಯಾಯ, ಮೂಲ ಸಂಸ್ಕೃತ, ನಿಮ್ಮ ಲಿಪಿಯಲ್ಲಿ ಲಿಪ್ಯಂತರ, ಅರ್ಥ ಮೊದಲು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ — ಆಫ್‌ಲೈನ್ ಓದಲು ಒಂದು ಕಡತದಲ್ಲಿ.",dlGuided:"ಈ ಪುಸ್ತಕ ಇಲ್ಲಿ ಸದ್ಯ ಮಾರ್ಗದರ್ಶಿತ ಆಯ್ಕೆಯಾಗಿದೆ; ಡೌನ್‌ಲೋಡ್‌ನಲ್ಲಿ ಅದೇ ಆಯ್ಕೆ ಸಂಪೂರ್ಣ ರಚನೆಯೊಂದಿಗೆ ಸಿಗುತ್ತದೆ — ಸಂಪೂರ್ಣ ಮೂಲ ಪಠ್ಯ ಇನ್ನೂ ಸೇರಿಸಲಾಗುತ್ತಿದೆ.",dlPdf:"PDF ಮತ್ತು Text ಮಾತ್ರ — PDF ಒಂದು ನಿಜವಾದ ಪುಸ್ತಕ: ಮುಖಪುಟ, ಶೀರ್ಷಿಕೆ ಪುಟ, ವಿಷಯಸೂಚಿ, ಅಧ್ಯಾಯ ಆರಂಭಗಳು, ಪುಟ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಸಮಾಪನ ಪುಟ, ಸಂಗ್ರಹಿಸಿದ ಪಠ್ಯ ಅನುಮತಿಸುವಲ್ಲಿ ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ಲಿಪಿಯಲ್ಲಿ.",heroDesc:"ವೇದಗಳು, ಉಪನಿಷತ್ತುಗಳು, ಭಗವದ್ಗೀತೆ, ಆಯುರ್ವೇದ, ಯೋಗ, ಸಂಸ್ಕೃತ ಮತ್ತು ಪ್ರಾಚೀನ ಗುರುಕುಲ ಪರಂಪರೆಯ ಕಾಲಾತೀತ ಜ್ಞಾನವನ್ನು ಅನ್ವೇಷಿಸಿ — ಜ್ಞಾನ, ಚಾರಿತ್ರ್ಯ, ಸಾಮರಸ್ಯ, ಆತ್ಮಸಾಕ್ಷಾತ್ಕಾರದ ಯಾತ್ರೆ.",catBooks:"ಗೀತೆ, ವೇದಗಳು, ರಾಮಾಯಣ, ಮಹಾಭಾರತ, ಪುರಾಣಗಳು ಮತ್ತು ಹೆಚ್ಚು, ಓದಲು ತೆರೆದಿವೆ.",catLectures:"ಮಾರ್ಗದರ್ಶಿತ ಉಪನ್ಯಾಸಗಳು — ವೀಡಿಯೊ ನೋಡಿ ಅಥವಾ ಓದಿ, ಸಂಚಿಕೆ ಸಂಚಿಕೆಯಾಗಿ.",catPathshala:"ವಾರ್ಷಿಕ ಬ್ಯಾಚ್‌ಗಳು, ಪಠ್ಯಕ್ರಮಗಳು, ನೇರ ತರಗತಿಗಳು, ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ, ಪರೀಕ್ಷೆಗಳು.",catAyurveda:"ಫೋಟೋಗಳೊಂದಿಗೆ ಔಷಧಿ ಸಸ್ಯಗಳು, ದೋಷ, ಶಾಸ್ತ್ರ ಗ್ರಂಥಗಳು.",catYoga:"ದೈನಂದಿನ ಜ್ಞಾನ, ಧ್ಯಾನ ಟೈಮರ್, ಪ್ರಾಣಾಯಾಮ, 64 ಕಲೆಗಳು.",catStore:"ಮುದ್ರಿತ ಗ್ರಂಥಗಳು, ಜೀವಂತ ಸಸ್ಯಗಳು, ಯೋಗ, ಪೂಜಾ ವಸ್ತುಗಳು.",searchTry:"“ಗೀತೆ”, “ತುಳಸಿ” ಅಥವಾ 2.47 ಪ್ರಯತ್ನಿಸಿ",langNote:"ಭಾಷೆ ಬದಲಾಯಿಸಿದರೆ ಇಡೀ ಗುರುಕುಲ ಬದಲಾಗುತ್ತದೆ — ಪುಸ್ತಕಗಳು, ನಿಮ್ಮ ಲಿಪಿಯಲ್ಲಿ ಲಿಪ್ಯಂತರ, ಅರ್ಥ ಮೊದಲು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ, ಉಪನ್ಯಾಸಗಳು, ಪಠ್ಯಕ್ರಮಗಳು, ಅಂಗಡಿ. ಸಂಸ್ಕೃತ ಶ್ಲೋಕಗಳು ಮೂಲ ದೇವನಾಗರಿಯಲ್ಲಿ ಇರುತ್ತವೆ, ಮೂಲ ಎಂದು ಗುರುತಿಸಿ."},
ml:{home:"മുഖപേജ്",books:"പുസ്തകങ്ങൾ",lectures:"പ്രഭാഷണങ്ങൾ",pathshala:"പാഠശാല",store:"കട",everything:"എല്ലാം",ayurveda:"ആയുർവേദവും ഔഷധിയും",yogaLife:"യോഗവും ദൈനംദിന ജീവിതവും",about:"പരിചയം",open:"തുറക്കുക",cart:"കാർട്ട്",search:"തിരയുക",downloadBook:"പൂർണ്ണ പുസ്തകം ഡൗൺലോഡ് ചെയ്യുക",contents:"ഉള്ളടക്കം",chapter:"അധ്യായം",verse:"ശ്ലോകം",original:"മൂല സംസ്കൃതം",transliteration:"ലിപ്യന്തരം",meaning:"മലയാള അർത്ഥം",close:"അടയ്ക്കുക",backShelf:"← പുസ്തക അലമാരിയിലേക്ക് മടങ്ങുക",beginReading:"വായന തുടങ്ങുക →",searchBooks:"ഗീത, വേദം, രാമായണം തിരയുക…",searchLectures:"പ്രഭാഷണങ്ങൾ തിരയുക…",noResults:"ഒന്നും കണ്ടെത്തിയില്ല — മറ്റൊരു വാക്ക് ശ്രമിക്കുക.",all:"എല്ലാം",featured:"പ്രത്യേക പരമ്പര",myList:"+ ഈ സന്ദർശനത്തിനായി സൂക്ഷിച്ചു",inList:"✓ ഈ സന്ദർശനത്തിനായി സൂക്ഷിച്ചു",topPicks:"ഗുരുകുലത്തിലെ മികച്ച തിരഞ്ഞെടുപ്പുകൾ",continueReading:"വായന തുടരുക",watchVideo:"▶ വീഡിയോ കാണുക",read:"📖 വായിക്കുക",play:"പ്രവർത്തിപ്പിക്കുക",pause:"നിർത്തുക",captions:"അടിക്കുറിപ്പുകൾ",narration:"വായന",courses:"കോഴ്സുകൾ",batches:"ബാച്ചുകൾ",liveClasses:"ലൈവ് ക്ലാസുകൾ",studyMaterial:"പഠന സാമഗ്രി",tests:"പരീക്ഷകൾ",adhyayan:"പഠനം",library:"ഗ്രന്ഥശാല",scriptures:"ഗ്രന്ഥങ്ങൾ",wisdom:"ദൈനംദിന ജ്ഞാനം",language:"ഭാഷ",sevaTitle:"ഈ സേവനം ഇതുവരെ ലഭ്യമല്ല",sevaStore:"ഈ സേവനത്തിൽ ജോലി നടക്കുന്നു. അതുവരെ സാധനങ്ങൾ പട്ടികയിൽ ചേർത്ത് ഈ സന്ദർശനത്തിന് തയ്യാറാക്കി വയ്ക്കുക.",sevaCourse:"ഈ സേവനത്തിൽ ജോലി നടക്കുന്നു. അതുവരെ സൗജന്യ പാഠങ്ങൾ, ഗ്രന്ഥങ്ങൾ, പ്രഭാഷണങ്ങൾ വായിക്കുക.",ok:"ശരി",viewCart:"കാർട്ട് കാണുക",translating:"മുഴുവൻ ഗുരുകുലവും നിങ്ങളുടെ ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യുന്നു…",ready:"നിങ്ങളുടെ ഭാഷ എല്ലായിടത്തും തയ്യാറാണ്.",paused:"വിവർത്തനം നിന്നു — ചില ഭാഗങ്ങൾ ഇപ്പോഴും ഇംഗ്ലീഷിലാണ്.",retry:"വീണ്ടും ശ്രമിക്കുക",preparing:"നിങ്ങളുടെ ഭാഷയിൽ പുസ്തകം തയ്യാറാകുന്നു…",downloadReady:"ഡൗൺലോഡ് തയ്യാർ — ഡൗൺലോഡുകൾ കാണുക.",part:"ഭാഗം",entries:"എൻട്രികൾ",sections:"വിഭാഗങ്ങൾ",completeText:"പൂർണ്ണ പാഠം",guidedSelection:"മാർഗനിർദ്ദേശിത തിരഞ്ഞെടുപ്പ് — ഇതുവരെ പൂർണ്ണ പാഠമല്ല",aboutBook:"ഈ പുസ്തകത്തെക്കുറിച്ച്",structure:"ഗ്രന്ഥ ഘടന",sample:"നമസ്തേ. വായന പ്രവർത്തിക്കുന്നു. പൂർണ്ണ പ്രഭാഷണം കേൾക്കാൻ പ്രവർത്തിപ്പിക്കുക അമർത്തുക.",keyVerse:"പ്രധാന ശ്ലോകം",summary:"സംഗ്രഹം",explanation:"വിശദീകരണം",openBooks:"പുസ്തകങ്ങൾ തുറക്കുക",beginHere:"ഇവിടെ നിന്ന് തുടങ്ങുക",todayWisdom:"ഇന്നത്തെ ജ്ഞാനം",lectureTheatre:"പ്രഭാഷണ വേദി",meditate:"ധ്യാനിക്കുക",searchBig:"ഗ്രന്ഥം, പ്രഭാഷണം, ഔഷധി തിരയുക…",journeyInto:"ജ്ഞാന യാത്ര",heroTrans:"ജ്ഞാനമാണ് പരമ ബലം.",heroSub:"ഭാരതത്തിന്റെ ശാശ്വത വിദ്യ വീണ്ടും കണ്ടെത്തുക",heroEyebrow:"പ്രാചീന ജ്ഞാനം · ശാശ്വത വിദ്യ · ചേതന ഭാവി",skip:"പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക",searchHint:"പുസ്തകങ്ങൾ, പ്രഭാഷണങ്ങൾ, ഔഷധികൾ, വിഭാഗങ്ങൾ തിരയുക — അല്ലെങ്കിൽ 2.47 പോലുള്ള ഗീതാ ശ്ലോകത്തിലേക്ക് നേരിട്ട് പോകുക. ↑ ↓ ഉം Enter ഉം ഉപയോഗിക്കുക.",searchPh:"പുസ്തകങ്ങൾ, പ്രഭാഷണങ്ങൾ, ഔഷധികൾ, വിഭാഗങ്ങൾ തിരയുക… (2.47 ശ്രമിക്കുക)",popular:"ഇപ്പോൾ ജനപ്രിയം",openGita:"ഭഗവദ്ഗീത തുറക്കുക",statBooks:"തുറക്കാൻ ഗ്രന്ഥങ്ങൾ",statVerses:"ഗീതാ ശ്ലോകങ്ങൾ, പൂർണ്ണം",statLec:"മാർഗനിർദ്ദേശിത പ്രഭാഷണങ്ങൾ",statLang:"ഭാഷകൾ",backTop:"മുകളിലേക്ക് പോകുക",dlPdfBtn:"PDF ഡൗൺലോഡ് ചെയ്യുക (പുസ്തക രൂപത്തിൽ)",dlTxt:"വാചകം ഡൗൺലോഡ് ചെയ്യുക (.txt)",dlParts:"വലിയ പുസ്തകം — ഭാഗങ്ങളായി ഡൗൺലോഡ്",dlComplete:"ഇവിടെ ലഭ്യമായ പൂർണ്ണ പാഠം — ഓരോ അധ്യായവും, മൂല സംസ്കൃതം, നിങ്ങളുടെ ലിപിയിൽ ലിപ്യന്തരം, അർത്ഥം ആദ്യം നിങ്ങളുടെ ഭാഷയിൽ — ഓഫ്‌ലൈൻ വായനയ്ക്ക് ഒരു ഫയലിൽ.",dlGuided:"ഈ പുസ്തകം ഇവിടെ ഇപ്പോൾ മാർഗനിർദ്ദേശിത തിരഞ്ഞെടുപ്പാണ്; ഡൗൺലോഡിൽ അതേ തിരഞ്ഞെടുപ്പ് പൂർണ്ണ ഘടനയോടെ ലഭിക്കും — പൂർണ്ണ മൂല പാഠം ഇപ്പോഴും ചേർക്കുന്നു.",dlPdf:"PDF-യും Text-ഉം മാത്രം — PDF ഒരു യഥാർത്ഥ പുസ്തകമാണ്: കവർ, ശീർഷക പേജ്, ഉള്ളടക്കം, അധ്യായ ആരംഭങ്ങൾ, പേജ് നമ്പറുകളും സമാപന പേജും, സംഭരിച്ച പാഠം അനുവദിക്കുന്നിടത്ത് നിങ്ങളുടെ ഭാഷയിലും ലിപിയിലും.",heroDesc:"വേദങ്ങൾ, ഉപനിഷത്തുകൾ, ഭഗവദ്ഗീത, ആയുർവേദം, യോഗം, സംസ്കൃതം, പ്രാചീന ഗുരുകുല പാരമ്പര്യം എന്നിവയുടെ കാലാതീത ജ്ഞാനം അന്വേഷിക്കുക — ജ്ഞാനം, സ്വഭാവം, ഐക്യം, ആത്മസാക്ഷാത്കാരം എന്നിവയിലേക്കുള്ള യാത്ര.",catBooks:"ഗീത, വേദങ്ങൾ, രാമായണം, മഹാഭാരതം, പുരാണങ്ങൾ, കൂടുതൽ, വായിക്കാൻ തുറന്നിരിക്കുന്നു.",catLectures:"മാർഗനിർദ്ദേശിത പ്രഭാഷണങ്ങൾ — വീഡിയോ കാണുക അല്ലെങ്കിൽ വായിക്കുക, എപ്പിസോഡ് തോറും.",catPathshala:"വാർഷിക ബാച്ചുകൾ, കോഴ്സുകൾ, ലൈവ് ക്ലാസുകൾ, പഠന സാമഗ്രി, പരീക്ഷകൾ.",catAyurveda:"ഫോട്ടോകളോടെ ഔഷധ സസ്യങ്ങൾ, ദോഷം, ശാസ്ത്ര ഗ്രന്ഥങ്ങൾ.",catYoga:"ദൈനംദിന ജ്ഞാനം, ധ്യാന ടൈമർ, പ്രാണായാമം, 64 കലകൾ.",catStore:"അച്ചടിച്ച ഗ്രന്ഥങ്ങൾ, ജീവനുള്ള സസ്യങ്ങൾ, യോഗം, പൂജാ വസ്തുക്കൾ.",searchTry:"“ഗീത”, “തുളസി” അല്ലെങ്കിൽ 2.47 ശ്രമിക്കുക",langNote:"ഭാഷ മാറ്റിയാൽ മുഴുവൻ ഗുരുകുലവും മാറും — പുസ്തകങ്ങൾ, നിങ്ങളുടെ ലിപിയിൽ ലിപ്യന്തരം, അർത്ഥം ആദ്യം നിങ്ങളുടെ ഭാഷയിൽ, പ്രഭാഷണങ്ങൾ, കോഴ്സുകൾ, കട. സംസ്കൃത ശ്ലോകങ്ങൾ മൂല ദേവനാഗരിയിൽ തുടരും, മൂലം എന്ന് അടയാളപ്പെടുത്തി."},
pa:{home:"ਮੁੱਖ ਪੰਨਾ",books:"ਕਿਤਾਬਾਂ",lectures:"ਵਿਆਖਿਆਨ",pathshala:"ਪਾਠਸ਼ਾਲਾ",store:"ਦੁਕਾਨ",everything:"ਸਭ ਕੁਝ",ayurveda:"ਆਯੁਰਵੇਦ ਅਤੇ ਔਸ਼ਧੀ",yogaLife:"ਯੋਗ ਅਤੇ ਰੋਜ਼ਾਨਾ ਜੀਵਨ",about:"ਜਾਣ-ਪਛਾਣ",open:"ਖੋਲ੍ਹੋ",cart:"ਕਾਰਟ",search:"ਖੋਜੋ",downloadBook:"ਪੂਰੀ ਕਿਤਾਬ ਡਾਊਨਲੋਡ ਕਰੋ",contents:"ਵਿਸ਼ਾ-ਸੂਚੀ",chapter:"ਅਧਿਆਇ",verse:"ਸ਼ਲੋਕ",original:"ਮੂਲ ਸੰਸਕ੍ਰਿਤ",transliteration:"ਲਿਪੀਅੰਤਰਨ",meaning:"ਪੰਜਾਬੀ ਅਰਥ",close:"ਬੰਦ ਕਰੋ",backShelf:"← ਕਿਤਾਬਾਂ ਵੱਲ ਵਾਪਸ",beginReading:"ਪੜ੍ਹਨਾ ਸ਼ੁਰੂ ਕਰੋ →",searchBooks:"ਗੀਤਾ, ਵੇਦ, ਰਾਮਾਇਣ ਖੋਜੋ…",searchLectures:"ਵਿਆਖਿਆਨ ਖੋਜੋ…",noResults:"ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ — ਕੋਈ ਹੋਰ ਸ਼ਬਦ ਅਜ਼ਮਾਓ।",all:"ਸਭ",featured:"ਖ਼ਾਸ ਲੜੀ",myList:"+ ਇਸ ਯਾਤਰਾ ਲਈ ਸੰਭਾਲਿਆ",inList:"✓ ਇਸ ਯਾਤਰਾ ਲਈ ਸੰਭਾਲਿਆ",topPicks:"ਗੁਰੂਕੁਲ ਦੀਆਂ ਸਿਖਰ ਚੋਣਾਂ",continueReading:"ਪੜ੍ਹਨਾ ਜਾਰੀ ਰੱਖੋ",watchVideo:"▶ ਵੀਡੀਓ ਵੇਖੋ",read:"📖 ਪੜ੍ਹੋ",play:"ਚਲਾਓ",pause:"ਰੋਕੋ",captions:"ਉਪਸਿਰਲੇਖ",narration:"ਪਾਠ",courses:"ਕੋਰਸ",batches:"ਬੈਚ",liveClasses:"ਲਾਈਵ ਕਲਾਸਾਂ",studyMaterial:"ਅਧਿਐਨ ਸਮੱਗਰੀ",tests:"ਪ੍ਰੀਖਿਆਵਾਂ",adhyayan:"ਅਧਿਐਨ",library:"ਗ੍ਰੰਥਾਲਾ",scriptures:"ਗ੍ਰੰਥ",wisdom:"ਰੋਜ਼ਾਨਾ ਗਿਆਨ",language:"ਭਾਸ਼ਾ",sevaTitle:"ਇਹ ਸੇਵਾ ਅਜੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ",sevaStore:"ਇਸ ਸੇਵਾ 'ਤੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ। ਉਦੋਂ ਤੱਕ ਚੀਜ਼ਾਂ ਸੂਚੀ ਵਿੱਚ ਪਾ ਕੇ ਇਸ ਮੁਲਾਕਾਤ ਲਈ ਤਿਆਰ ਰੱਖੋ।",sevaCourse:"ਇਸ ਸੇਵਾ 'ਤੇ ਕੰਮ ਚੱਲ ਰਿਹਾ ਹੈ। ਉਦੋਂ ਤੱਕ ਮੁਫ਼ਤ ਪਾਠ, ਗ੍ਰੰਥ ਅਤੇ ਵਿਆਖਿਆਨ ਪੜ੍ਹੋ।",ok:"ਠੀਕ ਹੈ",viewCart:"ਕਾਰਟ ਵੇਖੋ",translating:"ਪੂਰੇ ਗੁਰੂਕੁਲ ਦਾ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ…",ready:"ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਹਰ ਥਾਂ ਤਿਆਰ ਹੈ।",paused:"ਅਨੁਵਾਦ ਰੁਕਿਆ ਹੈ — ਕੁਝ ਹਿੱਸੇ ਅਜੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹਨ।",retry:"ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ",preparing:"ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਕਿਤਾਬ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ…",downloadReady:"ਡਾਊਨਲੋਡ ਤਿਆਰ ਹੈ — ਆਪਣੇ ਡਾਊਨਲੋਡ ਵੇਖੋ।",part:"ਭਾਗ",entries:"ਇੰਦਰਾਜ਼",sections:"ਖੰਡ",completeText:"ਸੰਪੂਰਨ ਪਾਠ",guidedSelection:"ਸੇਧਿਤ ਚੋਣ — ਅਜੇ ਪੂਰਾ ਪਾਠ ਨਹੀਂ",aboutBook:"ਇਸ ਕਿਤਾਬ ਬਾਰੇ",structure:"ਗ੍ਰੰਥ ਬਣਤਰ",sample:"ਨਮਸਤੇ। ਪਾਠ ਚੱਲ ਰਿਹਾ ਹੈ। ਪੂਰਾ ਵਿਆਖਿਆਨ ਸੁਣਨ ਲਈ ਚਲਾਓ ਦਬਾਓ।",keyVerse:"ਮੁੱਖ ਸ਼ਲੋਕ",summary:"ਸਾਰ",explanation:"ਵਿਆਖਿਆ",openBooks:"ਕਿਤਾਬਾਂ ਖੋਲ੍ਹੋ",beginHere:"ਇੱਥੋਂ ਸ਼ੁਰੂ ਕਰੋ",todayWisdom:"ਅੱਜ ਦਾ ਗਿਆਨ",lectureTheatre:"ਵਿਆਖਿਆਨ ਰੰਗਮੰਚ",meditate:"ਧਿਆਨ ਕਰੋ",searchBig:"ਗ੍ਰੰਥ, ਵਿਆਖਿਆਨ, ਔਸ਼ਧੀ ਖੋਜੋ…",journeyInto:"ਗਿਆਨ ਦੀ ਯਾਤਰਾ",heroTrans:"ਗਿਆਨ ਹੀ ਪਰਮ ਬਲ ਹੈ।",heroSub:"ਭਾਰਤ ਦੀ ਸ਼ਾਸ਼ਵਤ ਵਿਦਿਆ ਨੂੰ ਮੁੜ ਖੋਜੋ",heroEyebrow:"ਪ੍ਰਾਚੀਨ ਗਿਆਨ · ਸ਼ਾਸ਼ਵਤ ਵਿਦਿਆ · ਸਚੇਤ ਭਵਿੱਖ",skip:"ਮੁੱਖ ਸਮੱਗਰੀ ਵੱਲ ਜਾਓ",searchHint:"ਕਿਤਾਬਾਂ, ਵਿਆਖਿਆਨ, ਔਸ਼ਧੀ ਅਤੇ ਖੰਡ ਖੋਜੋ — ਜਾਂ 2.47 ਵਰਗੇ ਗੀਤਾ ਸ਼ਲੋਕ 'ਤੇ ਸਿੱਧਾ ਜਾਓ। ↑ ↓ ਅਤੇ Enter ਵਰਤੋ।",searchPh:"ਕਿਤਾਬਾਂ, ਵਿਆਖਿਆਨ, ਔਸ਼ਧੀ, ਖੰਡ ਖੋਜੋ… (2.47 ਅਜ਼ਮਾਓ)",popular:"ਹੁਣ ਲੋਕਪ੍ਰਿਯ",openGita:"ਭਗਵਦਗੀਤਾ ਖੋਲ੍ਹੋ",statBooks:"ਖੋਲ੍ਹਣ ਲਈ ਗ੍ਰੰਥ",statVerses:"ਗੀਤਾ ਸ਼ਲੋਕ, ਸੰਪੂਰਨ",statLec:"ਸੇਧਿਤ ਵਿਆਖਿਆਨ",statLang:"ਭਾਸ਼ਾਵਾਂ",backTop:"ਉੱਪਰ ਜਾਓ",dlPdfBtn:"PDF ਡਾਊਨਲੋਡ ਕਰੋ (ਕਿਤਾਬ ਰੂਪ ਵਿੱਚ)",dlTxt:"ਪਾਠ ਡਾਊਨਲੋਡ ਕਰੋ (.txt)",dlParts:"ਵੱਡੀ ਕਿਤਾਬ — ਹਿੱਸਿਆਂ ਵਿੱਚ ਡਾਊਨਲੋਡ",dlComplete:"ਇੱਥੇ ਉਪਲਬਧ ਸੰਪੂਰਨ ਪਾਠ — ਹਰ ਅਧਿਆਇ, ਮੂਲ ਸੰਸਕ੍ਰਿਤ, ਤੁਹਾਡੀ ਲਿਪੀ ਵਿੱਚ ਲਿਪੀਅੰਤਰਨ ਅਤੇ ਅਰਥ ਪਹਿਲਾਂ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ — ਔਫਲਾਈਨ ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਫ਼ਾਈਲ ਵਿੱਚ।",dlGuided:"ਇਹ ਕਿਤਾਬ ਇੱਥੇ ਇਸ ਵੇਲੇ ਸੇਧਿਤ ਚੋਣ ਵਜੋਂ ਹੈ, ਇਸ ਲਈ ਡਾਊਨਲੋਡ ਵਿੱਚ ਉਹੀ ਚੋਣ ਪੂਰੀ ਬਣਤਰ ਸਮੇਤ ਮਿਲੇਗੀ — ਪੂਰਾ ਮੂਲ ਪਾਠ ਅਜੇ ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ।",dlPdf:"ਸਿਰਫ਼ PDF ਅਤੇ Text — PDF ਇੱਕ ਅਸਲੀ ਕਿਤਾਬ ਹੈ: ਕਵਰ, ਸਿਰਲੇਖ ਪੰਨਾ, ਵਿਸ਼ਾ-ਸੂਚੀ, ਅਧਿਆਇ ਆਰੰਭ, ਪੰਨਾ ਨੰਬਰ ਅਤੇ ਸਮਾਪਤੀ ਪੰਨਾ, ਜਿੱਥੇ ਸੰਭਾਲਿਆ ਪਾਠ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ ਉੱਥੇ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਅਤੇ ਲਿਪੀ ਵਿੱਚ।",heroDesc:"ਵੇਦ, ਉਪਨਿਸ਼ਦ, ਭਗਵਦਗੀਤਾ, ਆਯੁਰਵੇਦ, ਯੋਗ, ਸੰਸਕ੍ਰਿਤ ਅਤੇ ਪ੍ਰਾਚੀਨ ਗੁਰੂਕੁਲ ਪਰੰਪਰਾ ਦਾ ਕਾਲਾਤੀਤ ਗਿਆਨ ਖੋਜੋ — ਗਿਆਨ, ਚਰਿੱਤਰ, ਸਾਮੰਜਸ ਅਤੇ ਆਤਮ-ਸਾਕਸ਼ਾਤਕਾਰ ਦੀ ਯਾਤਰਾ।",catBooks:"ਗੀਤਾ, ਵੇਦ, ਰਾਮਾਇਣ, ਮਹਾਭਾਰਤ, ਪੁਰਾਣ ਅਤੇ ਹੋਰ, ਪੜ੍ਹਨ ਲਈ ਖੁੱਲ੍ਹੇ।",catLectures:"ਸੇਧਿਤ ਵਿਆਖਿਆਨ — ਵੀਡੀਓ ਵੇਖੋ ਜਾਂ ਪੜ੍ਹੋ, ਐਪੀਸੋਡ-ਦਰ-ਐਪੀਸੋਡ।",catPathshala:"ਸਾਲਾਨਾ ਬੈਚ, ਕੋਰਸ, ਲਾਈਵ ਕਲਾਸਾਂ, ਅਧਿਐਨ ਸਮੱਗਰੀ ਅਤੇ ਪ੍ਰੀਖਿਆਵਾਂ।",catAyurveda:"ਤਸਵੀਰਾਂ ਸਮੇਤ ਔਸ਼ਧੀ ਪੌਦੇ, ਦੋਸ਼ ਅਤੇ ਸ਼ਾਸਤਰੀ ਗ੍ਰੰਥ।",catYoga:"ਰੋਜ਼ਾਨਾ ਗਿਆਨ, ਧਿਆਨ ਟਾਈਮਰ, ਪ੍ਰਾਣਾਯਾਮ ਅਤੇ 64 ਕਲਾਵਾਂ।",catStore:"ਛਪੇ ਗ੍ਰੰਥ, ਜਿਉਂਦੇ ਪੌਦੇ, ਯੋਗ ਅਤੇ ਪੂਜਾ ਜ਼ਰੂਰੀ ਵਸਤਾਂ।",searchTry:"“ਗੀਤਾ”, “ਤੁਲਸੀ” ਜਾਂ 2.47 ਅਜ਼ਮਾਓ",langNote:"ਭਾਸ਼ਾ ਬਦਲੋ ਤਾਂ ਪੂਰਾ ਗੁਰੂਕੁਲ ਬਦਲਦਾ ਹੈ — ਕਿਤਾਬਾਂ, ਤੁਹਾਡੀ ਲਿਪੀ ਵਿੱਚ ਲਿਪੀਅੰਤਰਨ, ਅਰਥ ਪਹਿਲਾਂ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ, ਵਿਆਖਿਆਨ, ਕੋਰਸ ਅਤੇ ਦੁਕਾਨ। ਸੰਸਕ੍ਰਿਤ ਸ਼ਲੋਕ ਮੂਲ ਦੇਵਨਾਗਰੀ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ, ਮੂਲ ਵਜੋਂ ਚਿੰਨ੍ਹਿਤ।"}
};
function dgLabel(k,code){var d=LABELS[code||lang]||LABELS.en;return d[k]||LABELS.en[k]||k}
window.dgLabel=dgLabel;window.dgMeta=META;
/* Honest language notes in all 11 languages: verse meanings and some long
   explanations are stored in Hindi/English; say so in the chosen language
   instead of promising a whole-site translation that may not happen. */
var DG_NOTES={"bn":{"langNote":"ভাষা বদলালে গুরুকুলের ইন্টারফেসও বদলে যায় — নেভিগেশন, শিরোনাম, নিয়ন্ত্রণ, অনুসন্ধান, পাঠক, বক্তৃতা, কোর্স ও দোকান। সংস্কৃত শ্লোক মূল দেবনাগরীতে থাকে, মূল হিসেবে চিহ্নিত, আপনার লিপিতে লিপ্যন্তরসহ। শ্লোকের অর্থ এখন হিন্দি ও ইংরেজিতে সংরক্ষিত আছে, এবং ডিভাইসে অনুবাদ না থাকলে কিছু দীর্ঘ ব্যাখ্যা ইংরেজিতে থেকে যেতে পারে।","meaningNote":"শ্লোকের অর্থ এখন হিন্দি ও ইংরেজিতে সংরক্ষিত আছে। যেখানে ডিভাইসে অনুবাদ পাওয়া যায় না, সেখানে সেগুলি নিচে হিন্দি ও ইংরেজিতে দেখা যাবে; মূল সংস্কৃত এবং আপনার লিপিতে লিপ্যন্তর সবসময় দেখা যায়।","partialNote":"গুরুকুলের ইন্টারফেস আপনার ভাষায় আছে। কিছু দীর্ঘ ব্যাখ্যা এই ডিভাইসে ইংরেজিতে থেকে যায়।","summaryNote":"এই সারসংক্ষেপ এখন হিন্দি ও ইংরেজিতে সংরক্ষিত আছে। যেখানে ডিভাইসে অনুবাদ পাওয়া যায় না, সেখানে এটি নিচে হিন্দি ও ইংরেজিতেই থাকবে।","dlComplete":"এখানে উপলব্ধ সম্পূর্ণ পাঠ — প্রতিটি অধ্যায়, মূল সংস্কৃত, আপনার লিপিতে লিপ্যন্তর এবং হিন্দি–ইংরেজি অর্থসহ (ডিভাইসে অনুবাদ পাওয়া গেলে আপনার ভাষায়) — অফলাইনে পড়ার জন্য একটি ফাইলে।","preparing":"আপনার বই প্রস্তুত হচ্ছে…"},"en":{"langNote":"Change the language and the Gurukul interface changes with it — navigation, headings, controls, search, reader, lectures, courses and store. Sanskrit shlokas stay in original Devanagari, labelled as original, with transliteration in your script. Verse meanings are stored in Hindi and English for now, and some long explanations may remain in English on devices without on-device translation.","meaningNote":"Verse meanings are stored in Hindi and English for now. Where on-device translation is unavailable, they appear below in Hindi and English; the original Sanskrit and the transliteration in your script are always shown.","partialNote":"The Gurukul interface is in your language. Some long explanations remain in English on this device.","summaryNote":"This summary is stored in Hindi and English for now. Where on-device translation is unavailable, it remains in Hindi and English below.","dlComplete":"The complete text available here — every chapter, with original Sanskrit, transliteration in your script and meanings in Hindi and English (in your language where on-device translation is available) — in one file for offline reading.","preparing":"Preparing your book…"},"gu":{"langNote":"ભાષા બદલો અને ગુરુકુલનો ઇન્ટરફેસ પણ બદલાય છે — નેવિગેશન, શીર્ષકો, નિયંત્રણો, શોધ, વાચક, વ્યાખ્યાનો, કોર્સ અને દુકાન. સંસ્કૃત શ્લોકો મૂળ દેવનાગરીમાં રહે છે, મૂળ તરીકે ચિહ્નિત, તમારી લિપિમાં લિપ્યંતરણ સાથે. શ્લોકના અર્થો હાલમાં હિન્દી અને અંગ્રેજીમાં સંગ્રહિત છે, અને ડિવાઇસ પર અનુવાદ ન હોય તો કેટલાક લાંબા સ્પષ્ટીકરણો અંગ્રેજીમાં રહી શકે છે.","meaningNote":"શ્લોકના અર્થો હાલમાં હિન્દી અને અંગ્રેજીમાં સંગ્રહિત છે. જ્યાં ડિવાઇસ પર અનુવાદ ઉપલબ્ધ નથી, ત્યાં તે નીચે હિન્દી અને અંગ્રેજીમાં દેખાશે; મૂળ સંસ્કૃત અને તમારી લિપિમાં લિપ્યંતરણ હંમેશા દેખાય છે.","partialNote":"ગુરુકુલનો ઇન્ટરફેસ તમારી ભાષામાં છે. કેટલાક લાંબા સ્પષ્ટીકરણો આ ડિવાઇસ પર અંગ્રેજીમાં રહે છે.","summaryNote":"આ સારાંશ હાલમાં હિન્દી અને અંગ્રેજીમાં સંગ્રહિત છે. જ્યાં ડિવાઇસ પર અનુવાદ ઉપલબ્ધ નથી, ત્યાં તે નીચે હિન્દી અને અંગ્રેજીમાં જ રહેશે.","dlComplete":"અહીં ઉપલબ્ધ સંપૂર્ણ પાઠ — દરેક અધ્યાય, મૂળ સંસ્કૃત, તમારી લિપિમાં લિપ્યંતરણ અને હિન્દી–અંગ્રેજી અર્થ સાથે (ડિવાઇસ પર અનુવાદ ઉપલબ્ધ હોય તો તમારી ભાષામાં) — ઑફલાઇન વાંચવા માટે એક ફાઇલમાં.","preparing":"તમારું પુસ્તક તૈયાર થઈ રહ્યું છે…"},"hi":{"langNote":"भाषा बदलें तो गुरुकुल का इंटरफ़ेस भी बदलता है — नेविगेशन, शीर्षक, नियंत्रण, खोज, पाठक, व्याख्यान, कोर्स और स्टोर। संस्कृत श्लोक मूल देवनागरी में रहते हैं, मूल के रूप में चिह्नित, आपकी लिपि में लिप्यंतरण सहित। श्लोक-अर्थ अभी हिन्दी और अंग्रेज़ी में संचित हैं, और डिवाइस पर अनुवाद न होने पर कुछ लंबे विवरण अंग्रेज़ी में रह सकते हैं।","meaningNote":"श्लोक-अर्थ अभी हिन्दी और अंग्रेज़ी में संचित हैं। जहाँ डिवाइस पर अनुवाद उपलब्ध नहीं है, वहाँ वे नीचे हिन्दी और अंग्रेज़ी में दिखेंगे; मूल संस्कृत और आपकी लिपि में लिप्यंतरण सदैव दिखता है।","partialNote":"गुरुकुल का इंटरफ़ेस आपकी भाषा में है। कुछ लंबे विवरण इस डिवाइस पर अंग्रेज़ी में रहते हैं।","summaryNote":"यह सार अभी हिन्दी और अंग्रेज़ी में संचित है। जहाँ डिवाइस पर अनुवाद उपलब्ध नहीं है, वहाँ यह नीचे हिन्दी और अंग्रेज़ी में रहेगा।","dlComplete":"यहाँ उपलब्ध संपूर्ण पाठ — प्रत्येक अध्याय, मूल संस्कृत, आपकी लिपि में लिप्यंतरण तथा हिन्दी–अंग्रेज़ी अर्थ सहित (डिवाइस पर अनुवाद उपलब्ध होने पर आपकी भाषा में) — ऑफ़लाइन पढ़ने हेतु एक फ़ाइल में।","preparing":"आपकी पुस्तक तैयार हो रही है…"},"kn":{"langNote":"ಭಾಷೆ ಬದಲಾಯಿಸಿದರೆ ಗುರುಕುಲ ಇಂಟರ್‌ಫೇಸ್ ಕೂಡ ಬದಲಾಗುತ್ತದೆ — ನ್ಯಾವಿಗೇಷನ್, ಶೀರ್ಷಿಕೆಗಳು, ನಿಯಂತ್ರಣಗಳು, ಹುಡುಕಾಟ, ಓದುಗ, ಉಪನ್ಯಾಸಗಳು, ಪಠ್ಯಕ್ರಮಗಳು ಮತ್ತು ಅಂಗಡಿ. ಸಂಸ್ಕೃತ ಶ್ಲೋಕಗಳು ಮೂಲ ದೇವನಾಗರಿಯಲ್ಲಿ ಇರುತ್ತವೆ, ಮೂಲ ಎಂದು ಗುರುತಿಸಿ, ನಿಮ್ಮ ಲಿಪಿಯಲ್ಲಿ ಲಿಪ್ಯಂತರದೊಂದಿಗೆ. ಶ್ಲೋಕ ಅರ್ಥಗಳು ಸದ್ಯಕ್ಕೆ ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ, ಮತ್ತು ಸಾಧನದಲ್ಲಿ ಅನುವಾದ ಇಲ್ಲದಿದ್ದರೆ ಕೆಲವು ದೀರ್ಘ ವಿವರಣೆಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲೇ ಇರಬಹುದು.","meaningNote":"ಶ್ಲೋಕ ಅರ್ಥಗಳು ಸದ್ಯಕ್ಕೆ ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಸಾಧನದಲ್ಲಿ ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ಅವು ಕೆಳಗೆ ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ; ಮೂಲ ಸಂಸ್ಕೃತ ಮತ್ತು ನಿಮ್ಮ ಲಿಪಿಯಲ್ಲಿ ಲಿಪ್ಯಂತರ ಯಾವಾಗಲೂ ತೋರಿಸಲಾಗುತ್ತದೆ.","partialNote":"ಗುರುಕುಲ ಇಂಟರ್‌ಫೇಸ್ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿದೆ. ಕೆಲವು ದೀರ್ಘ ವಿವರಣೆಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲೇ ಇರುತ್ತವೆ.","summaryNote":"ಈ ಸಾರಾಂಶ ಸದ್ಯಕ್ಕೆ ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ. ಸಾಧನದಲ್ಲಿ ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ಇದು ಕೆಳಗೆ ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ.","dlComplete":"ಇಲ್ಲಿ ಲಭ್ಯವಿರುವ ಸಂಪೂರ್ಣ ಪಠ್ಯ — ಪ್ರತಿ ಅಧ್ಯಾಯ, ಮೂಲ ಸಂಸ್ಕೃತ, ನಿಮ್ಮ ಲಿಪಿಯಲ್ಲಿ ಲಿಪ್ಯಂತರ ಮತ್ತು ಹಿಂದಿ–ಇಂಗ್ಲಿಷ್ ಅರ್ಥದೊಂದಿಗೆ (ಸಾಧನದಲ್ಲಿ ಅನುವಾದ ಲಭ್ಯವಿದ್ದರೆ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ) — ಆಫ್‌ಲೈನ್ ಓದಲು ಒಂದು ಫೈಲ್‌ನಲ್ಲಿ.","preparing":"ನಿಮ್ಮ ಪುಸ್ತಕ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…"},"ml":{"langNote":"ഭാഷ മാറ്റിയാൽ ഗുരുകുല ഇന്റർഫേസും മാറും — നാവിഗേഷൻ, ശീർഷകങ്ങൾ, നിയന്ത്രണങ്ങൾ, തിരയൽ, വായനക്കാരൻ, പ്രഭാഷണങ്ങൾ, കോഴ്സുകൾ, കട. സംസ്കൃത ശ്ലോകങ്ങൾ മൂല ദേവനാഗരിയിൽ തുടരും, മൂലം എന്ന് അടയാളപ്പെടുത്തി, നിങ്ങളുടെ ലിപിയിലെ ലിപ്യന്തരത്തോടെ. ശ്ലോക അർത്ഥങ്ങൾ ഇപ്പോൾ ഹിന്ദിയിലും ഇംഗ്ലീഷിലും സംഭരിച്ചിരിക്കുന്നു, ഉപകരണത്തിൽ വിവർത്തനം ഇല്ലെങ്കിൽ ചില ദീർഘ വിശദീകരണങ്ങൾ ഇംഗ്ലീഷിൽ തന്നെ നിലനിൽക്കാം.","meaningNote":"ശ്ലോക അർത്ഥങ്ങൾ ഇപ്പോൾ ഹിന്ദിയിലും ഇംഗ്ലീഷിലും സംഭരിച്ചിരിക്കുന്നു. ഉപകരണത്തിൽ വിവർത്തനം ലഭ്യമല്ലാത്തിടത്ത്, അവ താഴെ ഹിന്ദിയിലും ഇംഗ്ലീഷിലും കാണും; മൂല സംസ്കൃതവും നിങ്ങളുടെ ലിപിയിലെ ലിപ്യന്തരവും എല്ലായ്പ്പോഴും കാണിക്കും.","partialNote":"ഗുരുകുല ഇന്റർഫേസ് നിങ്ങളുടെ ഭാഷയിലാണ്. ചില ദീർഘ വിശദീകരണങ്ങൾ ഈ ഉപകരണത്തിൽ ഇംഗ്ലീഷിൽ തന്നെ നിലനിൽക്കുന്നു.","summaryNote":"ഈ സംഗ്രഹം ഇപ്പോൾ ഹിന്ദിയിലും ഇംഗ്ലീഷിലും സംഭരിച്ചിരിക്കുന്നു. ഉപകരണത്തിൽ വിവർത്തനം ലഭ്യമല്ലാത്തിടത്ത്, ഇത് താഴെ ഹിന്ദിയിലും ഇംഗ്ലീഷിലും തന്നെ നിലനിൽക്കും.","dlComplete":"ഇവിടെ ലഭ്യമായ പൂർണ്ണ പാഠം — ഓരോ അധ്യായവും, മൂല സംസ്കൃതം, നിങ്ങളുടെ ലിപിയിലെ ലിപ്യന്തരവും ഹിന്ദി–ഇംഗ്ലീഷ് അർത്ഥവും സഹിതം (ഉപകരണത്തിൽ വിവർത്തനം ലഭ്യമെങ്കിൽ നിങ്ങളുടെ ഭാഷയിൽ) — ഓഫ്‌ലൈനായി വായിക്കാൻ ഒരു ഫയലിൽ.","preparing":"നിങ്ങളുടെ പുസ്തകം തയ്യാറാകുന്നു…"},"mr":{"langNote":"भाषा बदला आणि गुरुकुलचा इंटरफेसही बदलतो — नेव्हिगेशन, शीर्षके, नियंत्रणे, शोध, वाचक, व्याख्याने, अभ्यासक्रम आणि दुकान. संस्कृत श्लोक मूळ देवनागरीत राहतात, मूळ म्हणून चिन्हांकित, तुमच्या लिपीतील लिप्यंतरणासह. श्लोकांचे अर्थ सध्या हिंदी आणि इंग्रजीमध्ये साठवले आहेत, आणि डिव्हाइसवर भाषांतर नसल्यास काही लांब स्पष्टीकरणे इंग्रजीमध्ये राहू शकतात.","meaningNote":"श्लोकांचे अर्थ सध्या हिंदी आणि इंग्रजीमध्ये साठवले आहेत. जिथे डिव्हाइसवर भाषांतर उपलब्ध नाही, तिथे ते खाली हिंदी आणि इंग्रजीमध्ये दिसतील; मूळ संस्कृत आणि तुमच्या लिपीतील लिप्यंतरण नेहमी दिसते.","partialNote":"गुरुकुलचा इंटरफेस तुमच्या भाषेत आहे. काही लांब स्पष्टीकरणे या डिव्हाइसवर इंग्रजीमध्ये राहतात.","summaryNote":"हा सारांश सध्या हिंदी आणि इंग्रजीमध्ये साठवला आहे. जिथे डिव्हाइसवर भाषांतर उपलब्ध नाही, तिथे तो खाली हिंदी आणि इंग्रजीमध्येच राहील.","dlComplete":"येथे उपलब्ध संपूर्ण पाठ — प्रत्येक अध्याय, मूळ संस्कृत, तुमच्या लिपीतील लिप्यंतरण आणि हिंदी–इंग्रजी अर्थासह (डिव्हाइसवर भाषांतर उपलब्ध असल्यास तुमच्या भाषेत) — ऑफलाइन वाचनासाठी एका फाइलमध्ये.","preparing":"तुमचे पुस्तक तयार होत आहे…"},"pa":{"langNote":"ਭਾਸ਼ਾ ਬਦਲੋ ਤਾਂ ਗੁਰੂਕੁਲ ਇੰਟਰਫੇਸ ਵੀ ਬਦਲਦਾ ਹੈ — ਨੈਵੀਗੇਸ਼ਨ, ਸਿਰਲੇਖ, ਨਿਯੰਤਰਣ, ਖੋਜ, ਪਾਠਕ, ਭਾਸ਼ਣ, ਪਾਠਕ੍ਰਮ ਅਤੇ ਦੁਕਾਨ। ਸੰਸਕ੍ਰਿਤ ਸ਼ਲੋਕ ਮੂਲ ਦੇਵਨਾਗਰੀ ਵਿੱਚ ਰਹਿੰਦੇ ਹਨ, ਮੂਲ ਵਜੋਂ ਅੰਕਿਤ, ਤੁਹਾਡੀ ਲਿਪੀ ਵਿੱਚ ਲਿਪੀਅੰਤਰਨ ਸਮੇਤ। ਸ਼ਲੋਕ ਅਰਥ ਇਸ ਸਮੇਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸੰਭਾਲੇ ਗਏ ਹਨ, ਅਤੇ ਯੰਤਰ 'ਤੇ ਅਨੁਵਾਦ ਨਾ ਹੋਵੇ ਤਾਂ ਕੁਝ ਲੰਬੇ ਵੇਰਵੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੀ ਰਹਿ ਸਕਦੇ ਹਨ।","meaningNote":"ਸ਼ਲੋਕ ਅਰਥ ਇਸ ਸਮੇਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸੰਭਾਲੇ ਗਏ ਹਨ। ਜਿੱਥੇ ਯੰਤਰ 'ਤੇ ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ, ਉੱਥੇ ਉਹ ਹੇਠਾਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਦਿਖਣਗੇ; ਮੂਲ ਸੰਸਕ੍ਰਿਤ ਅਤੇ ਤੁਹਾਡੀ ਲਿਪੀ ਵਿੱਚ ਲਿਪੀਅੰਤਰਨ ਹਮੇਸ਼ਾ ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ।","partialNote":"ਗੁਰੂਕੁਲ ਇੰਟਰਫੇਸ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਹੈ। ਕੁਝ ਲੰਬੇ ਵੇਰਵੇ ਇਸ ਯੰਤਰ 'ਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੀ ਰਹਿੰਦੇ ਹਨ।","summaryNote":"ਇਹ ਸਾਰ ਇਸ ਸਮੇਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸੰਭਾਲਿਆ ਗਿਆ ਹੈ। ਜਿੱਥੇ ਯੰਤਰ 'ਤੇ ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ, ਉੱਥੇ ਇਹ ਹੇਠਾਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੀ ਰਹੇਗਾ।","dlComplete":"ਇੱਥੇ ਉਪਲਬਧ ਸੰਪੂਰਨ ਪਾਠ — ਹਰ ਅਧਿਆਇ, ਮੂਲ ਸੰਸਕ੍ਰਿਤ, ਤੁਹਾਡੀ ਲਿਪੀ ਵਿੱਚ ਲਿਪੀਅੰਤਰਨ ਅਤੇ ਹਿੰਦੀ–ਅੰਗਰੇਜ਼ੀ ਅਰਥ ਸਮੇਤ (ਯੰਤਰ 'ਤੇ ਅਨੁਵਾਦ ਉਪਲਬਧ ਹੋਵੇ ਤਾਂ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ) — ਆਫ਼ਲਾਈਨ ਪੜ੍ਹਨ ਲਈ ਇੱਕ ਫਾਈਲ ਵਿੱਚ।","preparing":"ਤੁਹਾਡੀ ਕਿਤਾਬ ਤਿਆਰ ਹੋ ਰਹੀ ਹੈ…"},"sa":{"langNote":"भाषा परिवर्तिता चेत् गुरुकुलस्य अन्तरापृष्ठम् अपि परिवर्तते — सञ्चालनम्, शीर्षकाणि, नियन्त्रणानि, अन्वेषणम्, पाठकम्, व्याख्यानानि, पाठ्यक्रमाः विपणिः च। संस्कृतश्लोकाः मूलदेवनागर्यां एव तिष्ठन्ति, मूलम् इति चिह्निताः, भवतः लिप्यां लिप्यन्तरणेन सह। श्लोकार्थाः सम्प्रति हिन्दी-आङ्ग्लभाषयोः एव सङ्गृहीताः सन्ति, यन्त्रे अनुवादाभावे केचन दीर्घाः विवरणाः आङ्ग्लभाषायाम् एव स्थातुं शक्नुवन्ति।","meaningNote":"श्लोकार्थाः सम्प्रति हिन्दी-आङ्ग्लभाषयोः एव सङ्गृहीताः सन्ति। यत्र यन्त्रे अनुवादः न उपलभ्यते, तत्र ते अधः हिन्दी-आङ्ग्लभाषयोः दृश्यन्ते; मूलसंस्कृतं भवतः लिप्यां लिप्यन्तरणं च सदैव दृश्यते।","partialNote":"गुरुकुलस्य अन्तरापृष्ठं भवतः भाषायाम् अस्ति। केचन दीर्घाः विवरणाः अस्मिन् यन्त्रे आङ्ग्लभाषायाम् एव तिष्ठन्ति।","summaryNote":"अयं सारः सम्प्रति हिन्दी-आङ्ग्लभाषयोः एव सङ्गृहीतः अस्ति। यत्र यन्त्रे अनुवादः न उपलभ्यते, तत्र सः अधः हिन्दी-आङ्ग्लभाषयोः एव तिष्ठति।","dlComplete":"अत्र उपलब्धः सम्पूर्णपाठः — प्रत्येकः अध्यायः, मूलसंस्कृतम्, भवतः लिप्यां लिप्यन्तरणम्, हिन्दी-आङ्ग्लार्थश्च (यन्त्रे अनुवादे उपलब्धे भवतः भाषायाम्) — एकस्यां सञ्चिकायाम्।","preparing":"भवतः पुस्तकं सज्जीक्रियते…"},"ta":{"langNote":"மொழியை மாற்றினால் குருகுல இடைமுகமும் மாறும் — வழிசெலுத்தல், தலைப்புகள், கட்டுப்பாடுகள், தேடல், வாசிப்பான், சொற்பொழிவுகள், பாடநெறிகள் மற்றும் கடை. சமஸ்கிருத சுலோகங்கள் மூல தேவநாகரியில் இருக்கும், மூலம் என்று குறிக்கப்பட்டு, உங்கள் எழுத்தில் எழுத்துப் பெயர்ப்புடன். சுலோகப் பொருள்கள் இப்போதைக்கு இந்தி மற்றும் ஆங்கிலத்தில் சேமிக்கப்பட்டுள்ளன, சாதனத்தில் மொழிபெயர்ப்பு இல்லையெனில் சில நீண்ட விளக்கங்கள் ஆங்கிலத்திலேயே இருக்கலாம்.","meaningNote":"சுலோகப் பொருள்கள் இப்போதைக்கு இந்தி மற்றும் ஆங்கிலத்தில் சேமிக்கப்பட்டுள்ளன. சாதனத்தில் மொழிபெயர்ப்பு கிடைக்காத இடத்தில், அவை கீழே இந்தி மற்றும் ஆங்கிலத்தில் தோன்றும்; மூல சமஸ்கிருதமும் உங்கள் எழுத்தில் எழுத்துப் பெயர்ப்பும் எப்போதும் காட்டப்படும்.","partialNote":"குருகுல இடைமுகம் உங்கள் மொழியில் உள்ளது. சில நீண்ட விளக்கங்கள் இந்தச் சாதனத்தில் ஆங்கிலத்திலேயே உள்ளன.","summaryNote":"இந்தச் சுருக்கம் இப்போதைக்கு இந்தி மற்றும் ஆங்கிலத்தில் சேமிக்கப்பட்டுள்ளது. சாதனத்தில் மொழிபெயர்ப்பு கிடைக்காத இடத்தில், இது கீழே இந்தி மற்றும் ஆங்கிலத்திலேயே இருக்கும்.","dlComplete":"இங்கு கிடைக்கும் முழு உரை — ஒவ்வொரு அத்தியாயமும், மூல சமஸ்கிருதம், உங்கள் எழுத்தில் எழுத்துப் பெயர்ப்பு மற்றும் இந்தி–ஆங்கிலப் பொருளுடன் (சாதனத்தில் மொழிபெயர்ப்பு கிடைத்தால் உங்கள் மொழியில்) — ஆஃப்லைனில் படிக்க ஒரு கோப்பில்.","preparing":"உங்கள் புத்தகம் தயாராகிறது…"},"te":{"langNote":"భాష మార్చితే గురుకుల ఇంటర్‌ఫేస్ కూడా మారుతుంది — నావిగేషన్, శీర్షికలు, నియంత్రణలు, శోధన, పాఠకుడు, ప్రసంగాలు, కోర్సులు మరియు దుకాణం. సంస్కృత శ్లోకాలు మూల దేవనాగరిలో ఉంటాయి, మూలంగా గుర్తించబడి, మీ లిపిలో లిప్యంతరీకరణతో. శ్లోక అర్థాలు ప్రస్తుతం హిందీ మరియు ఇంగ్లీషులో నిల్వ చేయబడ్డాయి, పరికరంలో అనువాదం లేకపోతే కొన్ని పొడవైన వివరణలు ఇంగ్లీషులోనే ఉండవచ్చు.","meaningNote":"శ్లోక అర్థాలు ప్రస్తుతం హిందీ మరియు ఇంగ్లీషులో నిల్వ చేయబడ్డాయి. పరికరంలో అనువాదం అందుబాటులో లేని చోట, అవి కింద హిందీ మరియు ఇంగ్లీషులో కనిపిస్తాయి; మూల సంస్కృతం మరియు మీ లిపిలో లిప్యంతరీకరణ ఎల్లప్పుడూ చూపబడతాయి.","partialNote":"గురుకుల ఇంటర్‌ఫేస్ మీ భాషలో ఉంది. కొన్ని పొడవైన వివరణలు ఈ పరికరంలో ఇంగ్లీషులోనే ఉంటాయి.","summaryNote":"ఈ సారాంశం ప్రస్తుతం హిందీ మరియు ఇంగ్లీషులో నిల్వ చేయబడింది. పరికరంలో అనువాదం అందుబాటులో లేని చోట, ఇది కింద హిందీ మరియు ఇంగ్లీషులోనే ఉంటుంది.","dlComplete":"ఇక్కడ అందుబాటులో ఉన్న పూర్తి పాఠం — ప్రతి అధ్యాయం, మూల సంస్కృతం, మీ లిపిలో లిప్యంతరీకరణ మరియు హిందీ–ఇంగ్లీషు అర్థంతో (పరికరంలో అనువాదం అందుబాటులో ఉంటే మీ భాషలో) — ఆఫ్‌లైన్ చదవడానికి ఒక ఫైల్‌లో.","preparing":"మీ పుస్తకం సిద్ధమవుతోంది…"}};
Object.keys(DG_NOTES).forEach(function(c){if(!LABELS[c])return;
 Object.keys(DG_NOTES[c]).forEach(function(k){LABELS[c][k]=DG_NOTES[c][k]})});
var EN2KEY={};Object.keys(LABELS.en).forEach(function(k){EN2KEY[LABELS.en[k]]=k});

var EXTRA={
 "Sab Kuch":"everything","Search":"search","Books":"books","Lectures":"lectures","Pathshala":"pathshala","Store":"store",
 "Ayurveda & Aushadhi":"ayurveda","Yoga & Daily Life":"yogaLife","About":"about","Open":"open","Cart":"cart",
 "Download Complete Book":"downloadBook","⬇ Download Complete Book":"downloadBook","Contents":"contents",
 "Chapter":"chapter","Verse":"verse","Close":"close","All":"all","Featured Series":"featured",
 "Top Picks at the Gurukul":"topPicks","Continue Reading":"continueReading","▶ Watch Video":"watchVideo",
 "📖 Read":"read","Play":"play","Pause":"pause","Courses":"courses","Batches":"batches","Live Classes":"liveClasses",
 "Study Material":"studyMaterial","Tests":"tests","Adhyayan":"adhyayan","Library":"library",
 "Scriptures":"scriptures","Daily Wisdom":"wisdom","Language":"language","Nothing found — try another word.":"noResults",
 "Search lectures…":"searchLectures","Search Gita, Veda, Ramayana…":"searchBooks",
 "← Back to bookshelf":"backShelf","Begin reading →":"beginReading","About this book":"aboutBook",
 "Key verse / theme":"keyVerse","Key verse":"keyVerse",
 "Open the Books":"openBooks","Begin here":"beginHere","Today’s wisdom":"todayWisdom",
 "Lecture Theatre":"lectureTheatre","Meditate":"meditate",
 "Search granth, lecture, aushadhi…":"searchBig","Journey Into Wisdom":"journeyInto",
 "Knowledge is the supreme strength.":"heroTrans","Rediscover the Eternal Wisdom of Bharat":"heroSub",
 "Ancient Wisdom · Eternal Knowledge · A Conscious Future":"heroEyebrow",
 "Skip to content":"skip","Popular right now":"popular","Open the Bhagavad Gita":"openGita",
 "granthas to open":"statBooks","Gita verses, complete":"statVerses","guided lectures":"statLec",
 "languages":"statLang","Back to top":"backTop",
 "Books, lectures, Aushadhi herbs and sections — or jump straight to a Gita verse like 2.47. Use ↑ ↓ and Enter.":"searchHint",
 "Search books, lectures, herbs, sections…  (try 2.47)":"searchPh",
 "Learning Paths & Quiz":"pathshala",
 "Explore the timeless knowledge of the Vedas, Upanishads, Bhagavad Gita, Ayurveda, Yoga, Sanskrit, and the ancient Gurukul tradition — a journey towards knowledge, character, harmony, and self-realization.":"heroDesc",
 "Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read.":"catBooks",
 "Guided lectures — watch as video or read, episode by episode.":"catLectures",
 "Annual batches, courses, live classes, study material and tests.":"catPathshala",
 "Aushadhi plants with photos, dosha and the classical texts.":"catAyurveda",
 "Daily wisdom, meditation timer, pranayama and the 64 Kalas.":"catYoga",
 "Printed granth, living plants, yoga and puja essentials.":"catStore",
 "try “Gita”, “Tulsi” or 2.47":"searchTry"
};


var OFFSETS={bn:0x80,pa:0x100,gu:0x180,te:0x300,kn:0x380,ml:0x400};
var NUKTA_BASE={0x0958:0x0915,0x0959:0x0916,0x095a:0x0917,0x095b:0x091c,0x095c:0x0921,0x095d:0x0922,0x095e:0x092b,0x095f:0x092f};
var TAMIL={"अ":"அ","आ":"ஆ","इ":"இ","ई":"ஈ","उ":"உ","ऊ":"ஊ","ऋ":"ரு","ॠ":"ரூ","ऌ":"லு","ए":"எ","ऐ":"ஐ","ओ":"ஒ","औ":"ஔ","क":"க","ख":"க","ग":"க","घ":"க","ङ":"ங","च":"ச","छ":"ச","ज":"ஜ","झ":"ஜ","ञ":"ஞ","ट":"ட","ठ":"ட","ड":"ட","ढ":"ட","ण":"ண","त":"த","थ":"த","द":"த","ध":"த","न":"ந","प":"ப","फ":"ப","ब":"ப","भ":"ப","म":"ம","य":"ய","र":"ர","ल":"ல","व":"வ","श":"ஶ","ष":"ஷ","स":"ஸ","ह":"ஹ","ळ":"ள","ा":"ா","ि":"ி","ी":"ீ","ु":"ு","ू":"ூ","ृ":"௃","े":"ெ","ै":"ை","ो":"ொ","ौ":"ௌ","ं":"ஂ","ः":"ஃ","्":"்","ँ":"ஂ","ऽ":"'","०":"௦","१":"௧","२":"௨","३":"௩","४":"௪","५":"௫","६":"௬","७":"௭","८":"௮","९":"௯","ॐ":"ௐ","।":"।","॥":"॥","़":""};
function devToScript(text,code){
 code=code||lang;if(!text)return text;
 if(code==="ta"){var o="";for(var i=0;i<text.length;i++){var ch=text[i];o+=(ch in TAMIL)?TAMIL[ch]:ch}return o}
 var off=OFFSETS[code];if(off===undefined)return text;
 var out="";
 for(var j=0;j<text.length;j++){
  var c=text[j],cp=c.codePointAt(0);
  if(cp===0x0964||cp===0x0965)out+=c;
  else if(code==="bn"&&cp===0x0935)out+="ব";
  else if(code==="bn"&&cp===0x0933)out+="ল";
  else if(cp>=0x0900&&cp<=0x097f){
   var base=NUKTA_BASE[cp];
   if(base!==undefined)out+=String.fromCodePoint(base+off,0x093c+off);
   else out+=String.fromCodePoint(cp+off);
  }else out+=c;
 }
 return out;
}
window.dgScript=devToScript;

function dgTranslit(dev,iast,code){
 code=code||lang;
 if(code==="en")return iast||null;
 if(code==="hi"||code==="mr"||code==="sa")return null;
 var conv=devToScript(dev,code);
 return conv===dev?(iast||null):conv;
}
window.dgTranslit=dgTranslit;


var WORDS={
 sa:{cover:"आवरणम्",page:"पृष्ठम्",prev:"पूर्वः",next:"अग्रिमः",verse:"श्लोकः",verses:"श्लोकाः",chapter:"अध्यायः",chapters:"अध्यायाः",sutra:"सूत्रम्",sutras:"सूत्राणि",pada:"पादः",padas:"पादाः",upadesha:"उपदेशः",upadeshas:"उपदेशाः",read:"पठितम्",all:"सर्वे",jump:"प्रत्यक्षं गच्छतु",go:"गच्छतु",structure:"ग्रन्थसंरचना",results:"अन्वेषणपरिणामाः",mins:"निमेषपठनम्",complete:"पूर्णं चिह्नयतु",completed:"✓ पूर्णम्",watch:"▶ व्याख्यानं पठतु",video:"दृश्यम्",restart:"पुनः आरभताम्",speed:"गतिः",fullscreen:"पूर्णपटलम्",exitFs:"पूर्णपटलात् निर्गच्छतु",title:"शीर्षकम्",teaching:"शिक्षा",closing:"समापनचिन्तनम्",replay:"↺ पुनः पश्यतु",nextVideo:"अग्रिमं व्याख्यानदृश्यम् →",seek:"अग्रे-पश्चात्",of:"मध्ये",voiceTest:"🔊 स्वरं परीक्षताम्"},
 mr:{cover:"मुखपृष्ठ",page:"पृष्ठ",prev:"मागील",next:"पुढील",verse:"श्लोक",verses:"श्लोक",chapter:"अध्याय",chapters:"अध्याय",sutra:"सूत्र",sutras:"सूत्रे",pada:"पाद",padas:"पाद",upadesha:"उपदेश",upadeshas:"उपदेश",read:"वाचले",all:"सर्व",jump:"थेट जा",go:"जा",structure:"ग्रंथरचना",results:"शोध निकाल",mins:"मिनिट वाचन",complete:"पूर्ण म्हणून चिन्हांकित करा",completed:"✓ पूर्ण",watch:"▶ व्याख्यान वाचा",video:"व्हिडिओ",restart:"पुन्हा सुरू करा",speed:"गती",fullscreen:"पूर्ण स्क्रीन",exitFs:"पूर्ण स्क्रीन बंद करा",title:"शीर्षक",teaching:"शिक्षण",closing:"समारोप चिंतन",replay:"↺ पुन्हा पहा",nextVideo:"पुढील व्याख्यान व्हिडिओ →",seek:"पुढे-मागे",of:"पैकी",voiceTest:"🔊 आवाज तपासा"},
 bn:{cover:"প্রচ্ছদ",page:"পৃষ্ঠা",prev:"আগের",next:"পরের",verse:"শ্লোক",verses:"শ্লোক",chapter:"অধ্যায়",chapters:"অধ্যায়",sutra:"সূত্র",sutras:"সূত্র",pada:"পাদ",padas:"পাদ",upadesha:"উপদেশ",upadeshas:"উপদেশ",read:"পড়া হয়েছে",all:"সব",jump:"সরাসরি যান",go:"যান",structure:"গ্রন্থের গঠন",results:"খোঁজার ফলাফল",mins:"মিনিট পাঠ",complete:"সম্পূর্ণ চিহ্নিত করুন",completed:"✓ সম্পূর্ণ",watch:"▶ বক্তৃতা পড়ুন",video:"ভিডিও",restart:"আবার শুরু করুন",speed:"গতি",fullscreen:"পূর্ণ স্ক্রিন",exitFs:"পূর্ণ স্ক্রিন বন্ধ করুন",title:"শিরোনাম",teaching:"শিক্ষা",closing:"সমাপনী চিন্তন",replay:"↺ আবার দেখুন",nextVideo:"পরের বক্তৃতা ভিডিও →",seek:"আগে-পিছে",of:"এর মধ্যে",voiceTest:"🔊 কণ্ঠ পরীক্ষা করুন"},
 ta:{cover:"அட்டை",page:"பக்கம்",prev:"முந்தைய",next:"அடுத்த",verse:"சுலோகம்",verses:"சுலோகங்கள்",chapter:"அத்தியாயம்",chapters:"அத்தியாயங்கள்",sutra:"சூத்திரம்",sutras:"சூத்திரங்கள்",pada:"பாதம்",padas:"பாதங்கள்",upadesha:"உபதேசம்",upadeshas:"உபதேசங்கள்",read:"படித்தது",all:"அனைத்து",jump:"நேரடியாகச் செல்லவும்",go:"செல்லவும்",structure:"நூலின் அமைப்பு",results:"தேடல் முடிவுகள்",mins:"நிமிட வாசிப்பு",complete:"முடிந்ததாகக் குறிக்கவும்",completed:"✓ முடிந்தது",watch:"▶ சொற்பொழிவைப் படிக்கவும்",video:"காணொளி",restart:"மீண்டும் தொடங்கவும்",speed:"வேகம்",fullscreen:"முழுத் திரை",exitFs:"முழுத் திரையை மூடவும்",title:"தலைப்பு",teaching:"போதனை",closing:"நிறைவு சிந்தனை",replay:"↺ மீண்டும் பார்க்கவும்",nextVideo:"அடுத்த சொற்பொழிவு காணொளி →",seek:"முன்-பின்",of:"இல்",voiceTest:"🔊 குரலைச் சோதிக்கவும்"},
 te:{cover:"ముఖచిత్రం",page:"పేజీ",prev:"మునుపటి",next:"తదుపరి",verse:"శ్లోకం",verses:"శ్లోకాలు",chapter:"అధ్యాయం",chapters:"అధ్యాయాలు",sutra:"సూత్రం",sutras:"సూత్రాలు",pada:"పాదం",padas:"పాదాలు",upadesha:"ఉపదేశం",upadeshas:"ఉపదేశాలు",read:"చదివారు",all:"అన్ని",jump:"నేరుగా వెళ్లండి",go:"వెళ్లండి",structure:"గ్రంథ నిర్మాణం",results:"వెతుకు ఫలితాలు",mins:"నిమిషాల పఠనం",complete:"పూర్తిగా గుర్తించండి",completed:"✓ పూర్తి",watch:"▶ ప్రసంగం చదవండి",video:"వీడియో",restart:"మళ్లీ ప్రారంభించండి",speed:"వేగం",fullscreen:"పూర్తి స్క్రీన్",exitFs:"పూర్తి స్క్రీన్ మూసివేయండి",title:"శీర్షిక",teaching:"బోధన",closing:"ముగింపు చింతన",replay:"↺ మళ్లీ చూడండి",nextVideo:"తదుపరి ప్రసంగ వీడియో →",seek:"ముందు-వెనుక",of:"లో",voiceTest:"🔊 స్వరం పరీక్షించండి"},
 gu:{cover:"મુખપૃષ્ઠ",page:"પૃષ્ઠ",prev:"પાછલું",next:"આગલું",verse:"શ્લોક",verses:"શ્લોકો",chapter:"અધ્યાય",chapters:"અધ્યાયો",sutra:"સૂત્ર",sutras:"સૂત્રો",pada:"પાદ",padas:"પાદો",upadesha:"ઉપદેશ",upadeshas:"ઉપદેશો",read:"વાંચ્યું",all:"બધા",jump:"સીધા જાઓ",go:"જાઓ",structure:"ગ્રંથરચના",results:"શોધ પરિણામો",mins:"મિનિટ વાચન",complete:"પૂર્ણ ચિહ્નિત કરો",completed:"✓ પૂર્ણ",watch:"▶ વ્યાખ્યાન વાંચો",video:"વિડિઓ",restart:"ફરી શરૂ કરો",speed:"ગતિ",fullscreen:"પૂર્ણ સ્ક્રીન",exitFs:"પૂર્ણ સ્ક્રીન બંધ કરો",title:"શીર્ષક",teaching:"શિક્ષણ",closing:"સમાપન ચિંતન",replay:"↺ ફરી જુઓ",nextVideo:"આગલો વ્યાખ્યાન વિડિઓ →",seek:"આગળ-પાછળ",of:"માંથી",voiceTest:"🔊 અવાજ ચકાસો"},
 kn:{cover:"ಮುಖಪುಟ",page:"ಪುಟ",prev:"ಹಿಂದಿನ",next:"ಮುಂದಿನ",verse:"ಶ್ಲೋಕ",verses:"ಶ್ಲೋಕಗಳು",chapter:"ಅಧ್ಯಾಯ",chapters:"ಅಧ್ಯಾಯಗಳು",sutra:"ಸೂತ್ರ",sutras:"ಸೂತ್ರಗಳು",pada:"ಪಾದ",padas:"ಪಾದಗಳು",upadesha:"ಉಪದೇಶ",upadeshas:"ಉಪದೇಶಗಳು",read:"ಓದಲಾಗಿದೆ",all:"ಎಲ್ಲಾ",jump:"ನೇರವಾಗಿ ಹೋಗಿ",go:"ಹೋಗಿ",structure:"ಗ್ರಂಥ ರಚನೆ",results:"ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು",mins:"ನಿಮಿಷ ಓದು",complete:"ಪೂರ್ಣ ಎಂದು ಗುರುತಿಸಿ",completed:"✓ ಪೂರ್ಣ",watch:"▶ ಉಪನ್ಯಾಸ ಓದಿ",video:"ವೀಡಿಯೊ",restart:"ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",speed:"ವೇಗ",fullscreen:"ಪೂರ್ಣ ಪರದೆ",exitFs:"ಪೂರ್ಣ ಪರದೆ ಮುಚ್ಚಿ",title:"ಶೀರ್ಷಿಕೆ",teaching:"ಬೋಧನೆ",closing:"ಸಮಾಪನ ಚಿಂತನೆ",replay:"↺ ಮತ್ತೆ ನೋಡಿ",nextVideo:"ಮುಂದಿನ ಉಪನ್ಯಾಸ ವೀಡಿಯೊ →",seek:"ಮುಂದೆ-ಹಿಂದೆ",of:"ರಲ್ಲಿ",voiceTest:"🔊 ಧ್ವನಿ ಪರೀಕ್ಷಿಸಿ"},
 ml:{cover:"പുറംചട്ട",page:"പേജ്",prev:"മുൻ",next:"അടുത്ത",verse:"ശ്ലോകം",verses:"ശ്ലോകങ്ങൾ",chapter:"അധ്യായം",chapters:"അധ്യായങ്ങൾ",sutra:"സൂത്രം",sutras:"സൂത്രങ്ങൾ",pada:"പാദം",padas:"പാദങ്ങൾ",upadesha:"ഉപദേശം",upadeshas:"ഉപദേശങ്ങൾ",read:"വായിച്ചു",all:"എല്ലാ",jump:"നേരിട്ട് പോകുക",go:"പോകുക",structure:"ഗ്രന്ഥ ഘടന",results:"തിരയൽ ഫലങ്ങൾ",mins:"മിനിറ്റ് വായന",complete:"പൂർത്തിയായി അടയാളപ്പെടുത്തുക",completed:"✓ പൂർത്തി",watch:"▶ പ്രഭാഷണം വായിക്കുക",video:"വീഡിയോ",restart:"വീണ്ടും തുടങ്ങുക",speed:"വേഗം",fullscreen:"പൂർണ്ണ സ്ക്രീൻ",exitFs:"പൂർണ്ണ സ്ക്രീൻ അടയ്ക്കുക",title:"ശീർഷകം",teaching:"പഠിപ്പിക്കൽ",closing:"സമാപന ചിന്തനം",replay:"↺ വീണ്ടും കാണുക",nextVideo:"അടുത്ത പ്രഭാഷണ വീഡിയോ →",seek:"മുന്നോട്ട്-പിന്നോട്ട്",of:"ൽ",voiceTest:"🔊 ശബ്ദം പരീക്ഷിക്കുക"},
 pa:{cover:"ਮੁੱਖ ਪੰਨਾ",page:"ਪੰਨਾ",prev:"ਪਿਛਲਾ",next:"ਅਗਲਾ",verse:"ਸ਼ਲੋਕ",verses:"ਸ਼ਲੋਕ",chapter:"ਅਧਿਆਇ",chapters:"ਅਧਿਆਇ",sutra:"ਸੂਤਰ",sutras:"ਸੂਤਰ",pada:"ਪਾਦ",padas:"ਪਾਦ",upadesha:"ਉਪਦੇਸ਼",upadeshas:"ਉਪਦੇਸ਼",read:"ਪੜ੍ਹਿਆ",all:"ਸਭ",jump:"ਸਿੱਧਾ ਜਾਓ",go:"ਜਾਓ",structure:"ਗ੍ਰੰਥ ਬਣਤਰ",results:"ਖੋਜ ਨਤੀਜੇ",mins:"ਮਿੰਟ ਪਾਠ",complete:"ਪੂਰਾ ਚਿੰਨ੍ਹਿਤ ਕਰੋ",completed:"✓ ਪੂਰਾ",watch:"▶ ਵਿਆਖਿਆਨ ਪੜ੍ਹੋ",video:"ਵੀਡੀਓ",restart:"ਮੁੜ ਸ਼ੁਰੂ ਕਰੋ",speed:"ਗਤੀ",fullscreen:"ਪੂਰੀ ਸਕ੍ਰੀਨ",exitFs:"ਪੂਰੀ ਸਕ੍ਰੀਨ ਬੰਦ ਕਰੋ",title:"ਸਿਰਲੇਖ",teaching:"ਸਿੱਖਿਆ",closing:"ਸਮਾਪਨ ਚਿੰਤਨ",replay:"↺ ਮੁੜ ਵੇਖੋ",nextVideo:"ਅਗਲਾ ਵਿਆਖਿਆਨ ਵੀਡੀਓ →",seek:"ਅੱਗੇ-ਪਿੱਛੇ",of:"ਵਿੱਚੋਂ",voiceTest:"🔊 ਆਵਾਜ਼ ਜਾਂਚੋ"}
};
Object.keys(WORDS).forEach(function(code){
 var w=WORDS[code],L=LABELS[code];
 if(typeof PARTIAL!=="undefined"){
  PARTIAL[code]=PARTIAL[code]||{};
  var P=PARTIAL[code];
  var set=function(k,v){if(!P[k])P[k]=v};
  set("contents",L.contents);set("coverWord",w.cover);set("chapterWord",w.chapter);
  set("pageWord",w.page);set("backShelf",L.backShelf);
  set("prevPage","← "+w.prev+" "+w.page);set("nextPage",w.next+" "+w.page+" →");
  set("beginReading",L.beginReading);set("keyVerse",L.keyVerse);
  set("readOf",w.read);set("continueReading",L.continueReading);
  set("aboutBook",L.aboutBook);set("completeText","✓ "+L.completeText+" · "+w.all+" "+w.verses);
  set("guidedSelection",L.guidedSelection);
  set("verseWord",w.verse);set("versesWord",w.verses);set("chaptersWord",w.chapters);
  set("sutraWord",w.sutra);set("sutrasWord",w.sutras);set("padaWord",w.pada);set("padasWord",w.padas);
  set("upadeshaWord",w.upadesha);set("upadeshasWord",w.upadeshas);
  set("allChapters",w.all+" "+w.chapters);set("allPadas",w.all+" "+w.padas);
  set("allUpadeshas",w.all+" "+w.upadeshas);
  set("prevVerse",w.prev+" "+w.verse);set("nextVerse",w.next+" "+w.verse);
  set("prevChapter",w.prev+" "+w.chapter);set("nextChapter",w.next+" "+w.chapter);
  set("prevSutra",w.prev+" "+w.sutra);set("nextSutra",w.next+" "+w.sutra);
  set("prevPada",w.prev+" "+w.pada);set("nextPada",w.next+" "+w.pada);
  set("prevUpadesha",w.prev+" "+w.upadesha);set("nextUpadesha",w.next+" "+w.upadesha);
  set("jumpTo",w.jump);set("goWord",w.go);set("structureWord",w.structure);
  set("versesRead",w.verses+" "+w.read);set("sutrasRead",w.sutras+" "+w.read);
  set("searchResults",w.results);set("openBook",L.open);set("openBooks",L.openBooks);
  set("searchBooks",L.searchBooks);set("all",L.all);set("featured",L.featured);
  set("mins",w.mins);set("takeaways",L.summary);set("complete",w.complete);
  set("completed",w.completed);set("next",w.next+" →");set("prev","← "+w.prev);
  set("close",L.close);set("searchLec",L.searchLectures);set("noResults",L.noResults);
  set("watch",w.watch);set("myList",L.myList);set("inList",L.inList);
  set("topPicks",L.topPicks);set("continue",L.continueReading);
  set("navStore",L.store);set("navCart",L.cart);set("navCourses",L.courses);
  set("navBatches",L.batches);set("navLive",L.liveClasses);
  set("navMaterial",L.studyMaterial);set("navTests",L.tests);
  set("navAdhyayan",L.myLearning);set("begin",L.beginHere);
  set("langNote",L.langNote);
  set("booksKicker",L.library+" · "+L.books);set("lecKicker",L.lectureTheatre);
  set("wisKicker",L.wisdom);set("scrKicker",L.scriptures);set("ayuKicker",L.ayurveda);
  set("yogaKicker",L.yogaLife);set("kalaKicker","64 "+({sa:"कला",mr:"कला",bn:"কলা",ta:"கலை",te:"కళ",gu:"કલા",kn:"ಕಲೆ",ml:"കല",pa:"ਕਲਾ"}[code]||"Kala"));
  set("lifeKicker",({sa:"गुरुकुलम्",mr:"गुरुकुल",bn:"গুরুকুল",ta:"குருகுலம்",te:"గురుకులం",gu:"ગુરુકુલ",kn:"ಗುರುಕುಲ",ml:"ഗുരുകുലം",pa:"ਗੁਰੂਕੁਲ"}[code]||"Gurukul"));set("libKicker",L.library);
  set("pathKicker",L.pathshala);set("aboutKicker",L.about);set("storeKicker",L.store);
  set("courseKicker",L.pathshala);set("ggKicker",L.pathshala);
  set("liveKicker",L.liveClasses);set("matKicker",L.studyMaterial);
  set("testKicker",L.tests);set("dashKicker",L.myLearning);
  set("heroEyebrow",L.heroEyebrow);set("heroTrans",L.heroTrans);set("heroSub",L.heroSub);
  set("padachedaWord",devToScript("पदच्छेद",code));
  set("sanskritMeaning",devToScript("सरल संस्कृत अर्थ",code));
  set("hindiMeaning","हिन्दी अर्थ");set("englishMeaning","English meaning");
  set("searchGita",L.search+" · "+devToScript("गीता",code)+" …");
  set("searchYoga",L.search+" · "+devToScript("योगसूत्र",code)+" …");
  set("searchHatha",L.search+" · "+devToScript("हठयोगप्रदीपिका",code)+" …");
  set("searchBrahma",L.search+" · "+devToScript("ब्रह्मसूत्र",code)+" …");
  set("searchAshta",L.search+" · "+devToScript("अष्टाध्यायी",code)+" …");
 }
 if(typeof LV!=="undefined"){
  LV[code]={video:w.video,watchVideo:L.watchVideo,read:L.read,play:L.play,pause:L.pause,
   restart:w.restart,speed:w.speed,fullscreen:w.fullscreen,exitFullscreen:w.exitFs,
   captions:L.captions,narration:L.narration,voiceTest:w.voiceTest,chapter:w.chapter,
   title:w.title,teaching:w.teaching,takeaways:L.summary,closing:w.closing,
   replay:w.replay,nextVideo:w.nextVideo,completedVideo:w.completed,seek:w.seek,of:w.of,
   narrationOff:L.narration+" — "+L.captions,narrationOn:L.narration+" ✓",
   videoNote:L.langNote};
 }
 if(typeof NARR_UI!=="undefined"){
  NARR_UI[code]={label:L.narration+" · "+L.language,rate:L.narration+" "+w.speed,
   pitch:L.narration+" ♪",listen:"🔊 "+L.lectures,pauseVoice:"⏸ "+L.pause,
   resumeVoice:"▶ "+L.play,stopVoice:"⏹ "+L.close,
   fallback:L.langNote,noVoice:L.captions+" ✓",voiceReady:L.narration+" ✓"};
 }
});



var cache=new Map();
function cacheKey(code,src,from){return code+"\u0000"+(from||"en")+"\u0000"+src}
function baked(code,source){
 if(code==="en")return undefined;
 var ui=window.__dgUI&&window.__dgUI[code];
 if(ui&&ui[source])return ui[source];
 var key=EN2KEY[source]||EXTRA[source];
 if(key)return dgLabel(key,code);
 var m=source.match(/^([⬇↓↑▶📖♡♥⧉←→✓·✕★☆\s]+)(.+)$/);
 if(m){var r=baked(code,m[2]);if(r)return m[1]+r}
 var m2=source.match(/^(.+?)(\s*[→▾↓›]+)$/);
 if(m2){var r2=baked(code,m2[1]);if(r2)return r2+m2[2]}
 if(ui){
  /* category-card descriptions carry a live count */
  var cm=source.match(/^(\d+) (granthas — Gita, Vedas, Ramayana, Mahabharata, Puranas and more, open to read\.|guided lectures — watch as video or read, episode by episode\.|Aushadhi plants with photos, dosha and the classical texts\.)$/);
  if(cm){var full=ui["78 "+cm[2]]||ui["12 "+cm[2]]||ui["143 "+cm[2]];
   if(full)return full.replace(/78|12|143/,cm[1])}
  /* stats line with live counts */
  var sm=source.match(/^(\d+) granthas · (\d+) complete texts · (\d+) aushadhis · (\d+) kalas · (\d+) lectures · (\d+) courses$/);
  if(sm)return sm[1]+" "+(ui["Granthas"]||"granthas")+" · "+sm[2]+" "+dgLabel("completeText",code)+
   " · "+sm[3]+" "+(ui["aushadhis"]||"aushadhis")+" · "+sm[4]+" "+(ui["Kalas"]||"kalas")+
   " · "+sm[5]+" "+(ui["Lectures"]||"lectures")+" · "+sm[6]+" "+(ui["Courses"]||"courses");
  /* lecture category + count / reading time */
  var lm=source.match(/^(.{2,30}?) · (\d+)$/);
  if(lm&&ui[lm[1]])return ui[lm[1]]+" · "+lm[2];
  var rm=source.match(/^(.{2,30}?) · (\d+) min read$/);
  if(rm)return (ui[rm[1]]||rm[1])+" · "+rm[2]+" "+((WORDS[code]&&WORDS[code].mins)||"min");
  /* reader counts */
  var nm=source.match(/^(\d+) (verses|sutras|padas|upadeshas|chapters)$/);
  if(nm&&WORDS[code]&&WORDS[code][nm[2]])return nm[1]+" "+WORDS[code][nm[2]];
  /* chapter contents lines keep the chapter name, translate the frame */
  var chm=source.match(/^Chapter (\d+) · (.+)$/);
  if(chm)return dgLabel("chapter",code)+" "+chm[1]+" · "+chm[2];
  /* photograph placeholders keep the proper name */
  var pm=source.match(/^(.+) — original photograph awaited$/);
  if(pm&&ui["Original photograph awaited"])return pm[1]+" — "+ui["Original photograph awaited"];
  var pm2=source.match(/^Original photograph awaited — (.+)$/);
  if(pm2&&ui["Original photograph awaited"])return ui["Original photograph awaited"]+" — "+pm2[1];
  /* today strip composites */
  var bm=source.match(/^Begin reading · (.+?)(\s*→)?$/);
  if(bm)return (ui["Begin reading"]||dgLabel("beginReading",code))+" · "+bm[1]+(bm[2]||"");
  var tm=source.match(/^Today’s practice: (.+)$/);
  if(tm&&ui["Today’s practice:"])return ui["Today’s practice:"]+" "+tm[1];
  /* counts, durations and other composite chrome */
  var qm=source.match(/^(\d+) questions · (\d+) min$/);
  if(qm&&ui["questions"])return qm[1]+" "+ui["questions"]+" · "+qm[2]+" "+(ui["min"]||"min");
  var wm=source.match(/^(\d+) weeks · (\d+) episodes$/);
  if(wm&&ui["weeks"])return wm[1]+" "+ui["weeks"]+" · "+wm[2]+" "+ui["episodes"];
  var om=source.match(/^(\d+)% off( · .+)?$/);
  if(om&&ui["off"])return om[1]+"% "+ui["off"]+(om[2]||"");
  var shm=source.match(/^Showing (\d+) of (\d+) practices$/);
  if(shm&&ui["practices"])return (ui["Showing"]||"Showing")+" "+shm[1]+" "+(ui["of"]||"of")+" "+shm[2]+" "+ui["practices"];
  var dm=source.match(/^(\d+) (day|days)$/);
  if(dm&&ui[dm[2]])return dm[1]+" "+ui[dm[2]];
  var am=source.match(/^· About (\d+) minutes$/);
  if(am&&ui["minutes"])return "· "+(ui["About"]||"About")+" "+am[1]+" "+ui["minutes"];
  var esm=source.match(/^([\d–-]+) min each side$/);
  if(esm&&ui["each side"])return esm[1]+" "+(ui["min"]||"min")+" "+ui["each side"];
  var mm2=source.match(/^(\d+(?:–\d+)?) min$/);
  if(mm2&&ui["min"])return mm2[1]+" "+ui["min"];
  var wlm=source.match(/^Wishlist: (.+)$/);
  if(wlm&&ui["Wishlist"])return ui["Wishlist"]+": "+wlm[1];
  var ccm=source.match(/^(.*— )Chapter (\d+) · (.+)$/);
  if(ccm)return ccm[1]+dgLabel("chapter",code)+" "+ccm[2]+" · "+ccm[3];
  var osm=source.match(/^One search across (\d+) granthas and their verses, (\d+) lectures, courses, the Aushadhi encyclopedia, yoga practices, the Store, the 64 Kalas and Daily Wisdom\. Try “Gita 2\.47”, “गीता २\.४७”, “गिलोय”, or Hinglish like “kitab” and “dhyan”\. Use ↑ ↓ and Enter, Esc to close\.$/);
  if(osm){var tpl=ui["One search across {0} granthas and their verses, {1} lectures, courses, the Aushadhi encyclopedia, yoga practices, the Store, the 64 Kalas and Daily Wisdom. Try “Gita 2.47”, “गीता २.४७”, “गिलोय”, or Hinglish like “kitab” and “dhyan”. Use ↑ ↓ and Enter, Esc to close."];
   if(tpl)return tpl.replace("{0}",osm[1]).replace("{1}",osm[2])}
  var tdm=source.match(/^(.+?) · Today (\d{1,2} [A-Z][a-z]{2})$/);
  if(tdm&&ui["Today"])return (ui[tdm[1]]||tdm[1])+" · "+ui["Today"]+" "+tdm[2];
  /* book extent lines: "18 sargas · 1,040 verses · complete" */
  if(/^\d/.test(source)&&source.indexOf(" · ")>-1){
   var parts=source.split(" · "),ok=true,any=false,out=[];
   for(var pi=0;pi<parts.length;pi++){
    var p=parts[pi],em=p.match(/^([\d,]+) (.+)$/);
    if(em&&ui[em[2]]){out.push(em[1]+" "+ui[em[2]]);any=true}
    else if(ui[p]){out.push(ui[p]);any=true}
    else if(/^[A-Z]/.test(p)&&!/\d/.test(p))out.push(p);
    else{ok=false;break}
   }
   if(ok&&any)return out.join(" · ");
  }
 }
 return undefined;
}
function lookup(code,source,from){
 var hit=cache.get(cacheKey(code,source,from));
 if(hit!==undefined)return hit;
 if((from||"en")==="en")return baked(code,source);
 return undefined;
}
/* No external translation service is contacted. Only the baked-in labels
   and the device's own on-device translation (browserTranslate) are used.
   Anything neither can translate stays in its original language and the
   result is marked failed, so the pill can say so honestly. */

function translateTexts(texts,code,from,onProgress){
 code=code||lang;from=from||"en";
 var out=texts.map(function(t){return lookup(code,t,from)});
 var missingIdx=[];
 out.forEach(function(v,i){if(v===undefined)missingIdx.push(i)});
 if(code==="en"||code===from||!missingIdx.length){
  return Promise.resolve(texts.map(function(t,i){return out[i]!==undefined?out[i]:t}));
 }
 var missingTexts=missingIdx.map(function(i){return texts[i]});
 return browserTranslate(missingTexts,code,from).then(function(res){
  var failed=false;
  if(res){
   missingIdx.forEach(function(idx,k){
    if(res[k]){out[idx]=res[k];cache.set(cacheKey(code,texts[idx],from),res[k])}
    else failed=true;
   });
  }else failed=true;
  if(onProgress)onProgress(total0(),total0());
  var result=texts.map(function(t,i){return out[i]!==undefined?out[i]:t});
  result.failed=failed;
  return result;
 });
 function total0(){return missingIdx.length}
}
var browserTranslators={},browserUnavailable={};
function browserTranslate(texts,code,from){
 if(!window.Translator||typeof Translator.availability!=="function")return Promise.resolve(null);
 var key=from+"->"+code;
 if(browserUnavailable[key])return Promise.resolve(null);
 function run(tr){
  var out=new Array(texts.length),nextIdx=0;
  function worker(){
   if(nextIdx>=texts.length)return Promise.resolve();
   var idx=nextIdx++;
   return tr.translate(texts[idx]).then(function(v){out[idx]=v;return worker()});
  }
  return Promise.all([worker(),worker(),worker(),worker()]).then(function(){return out});
 }
 var ready;
 if(browserTranslators[key])ready=browserTranslators[key];
 else{
  ready=Translator.availability({sourceLanguage:from,targetLanguage:code}).then(function(av){
   if(av==="unavailable"){browserUnavailable[key]=true;return null}
   var created=Translator.create({sourceLanguage:from,targetLanguage:code});
   browserTranslators[key]=created;
   return created;
  });
 }
 /* Only the availability/model step is time-boxed. If the device cannot
    provide a translator quickly, mark the pair unavailable for this visit
    (an explicit language switch retries) and let the pill say so honestly,
    instead of spinning while long text stays English. */
 var timeout=new Promise(function(resolve){setTimeout(function(){resolve(null)},4000)});
 return Promise.race([ready,timeout]).then(function(tr){
  if(!tr){browserUnavailable[key]=true;return null}
  var runTimeout=new Promise(function(resolve){setTimeout(function(){resolve(null)},12000)});
  return Promise.race([run(tr),runTimeout]).then(function(res){
   if(res===null)browserUnavailable[key]=true;
   return res;
  });
 }).catch(function(){
  delete browserTranslators[key];browserUnavailable[key]=true;return null;
 });
}
function dgCanTranslate(code){
 return !!(window.Translator&&typeof Translator.availability==="function"&&
  !browserUnavailable["en->"+(code||lang)]);
}
window.dgTranslate=translateTexts;
window.dgCached=function(text,code,from){return lookup(code||lang,text,from)};


var verseState=new WeakMap();
function makeLabel(text){
 var s=document.createElement("span");
 s.className="dgLab dgInserted";s.setAttribute("data-no-translate","");
 s.textContent=text;return s;
}
function meaningBlock(labelText,sourceText,srcLang){
 var d=document.createElement("div");
 d.className="meaning dgInserted";
 var lab=document.createElement("span");lab.className="tag";
 lab.setAttribute("data-no-translate","");lab.textContent=labelText;
 var p=document.createElement("p");p.textContent=sourceText;
 if(srcLang)p.setAttribute("data-dg-src",srcLang);
 d.appendChild(lab);d.appendChild(p);return d;
}
function dgNote(text){
 var d=document.createElement("p");
 d.className="dgInserted dgLangNote";d.setAttribute("data-no-translate","");
 d.textContent=text;return d;
}
function dgNoteNeeded(item,text){
 var scope=item.closest?item.closest("#bookShell,#sheet,main"):null;
 if(!scope)scope=item.parentNode;
 if(!scope)return true;
 var notes=scope.querySelectorAll(".dgLangNote");
 for(var i=0;i<notes.length;i++){if(notes[i].textContent===text)return false}
 return true;
}
function prepareVerse(item){
 if(item.dataset.dgLang===lang)return;
 var devEl=item.querySelector("p.dev");
 if(!devEl)return;
 var transEl=item.querySelector("p.translit");
 var meanings=Array.prototype.slice.call(item.querySelectorAll(":scope > .meaning:not(.dgInserted)"));
 var st=verseState.get(item);
 if(!st){
  st={dev:devEl.textContent.trim(),iast:transEl?transEl.textContent.trim():"",
      blocks:meanings.map(function(m){
       var lab=m.querySelector(".tag"),p=m.querySelector("p");
       return {el:m,label:lab?lab.textContent.trim():"",text:p?p.textContent.trim():""};
      })};
  verseState.set(item,st);
 }
 
 Array.prototype.slice.call(item.querySelectorAll(".dgInserted")).forEach(function(n){n.remove()});
 devEl.textContent=st.dev;
 devEl.setAttribute("data-no-translate","");
 devEl.parentNode.insertBefore(makeLabel(dgLabel("original")),devEl);
 if(transEl){
  var line=dgTranslit(st.dev,st.iast);
  if(line){
   transEl.style.display="";transEl.textContent=line;
   transEl.setAttribute("data-no-translate","");
   transEl.parentNode.insertBefore(makeLabel(dgLabel("transliteration")),transEl);
  }else transEl.style.display="none";
 }
 var hi=null,en=null,sa=null,other=[];
 st.blocks.forEach(function(b){
  if(/हिन्दी|Hindi/.test(b.label))hi=b;
  else if(/English/.test(b.label))en=b;
  else if(/संस्कृत|Sanskrit/.test(b.label))sa=b;
  else other.push(b);
 });
 st.blocks.forEach(function(b){if(b.el.parentNode)b.el.remove()});
 var order=[];
 if(lang==="en"){if(en)order.push(en.el);if(sa)order.push(sa.el);if(hi)order.push(hi.el)}
 else if(lang==="hi"){if(hi)order.push(hi.el);if(en)order.push(en.el);if(sa)order.push(sa.el)}
 else if(lang==="sa"&&sa){order.push(sa.el);if(hi)order.push(hi.el);if(en)order.push(en.el)}
 else{
  var noteText=dgLabel("meaningNote");
  if(dgNoteNeeded(item,noteText))order.push(dgNote(noteText));
  if(en)order.push(meaningBlock(dgLabel("meaning"),en.text));
  else if(item.classList.contains("verseItem"))order.push(meaningBlock(dgLabel("meaning"),st.dev,"sa"));
  if(hi)order.push(hi.el);
  if(en)order.push(en.el);
  if(sa)order.push(sa.el);
 }
 other.forEach(function(b){order.push(b.el)});
 order.forEach(function(el){item.appendChild(el)});
 item.dataset.dgLang=lang;
}
function prepareGeneric(){
 
 document.querySelectorAll("[data-dg-pair]").forEach(function(box){
  if(box.dataset.dgLang===lang)return;
  Array.prototype.slice.call(box.querySelectorAll(".dgInserted")).forEach(function(n){n.remove()});
  var en=box.querySelector('[data-dg-role="en"]'),hi=box.querySelector('[data-dg-role="hi"]');
  if(!en&&!hi)return;
  var label=box.getAttribute("data-dg-pair")==="summary"?dgLabel("summary"):dgLabel("explanation");
  if(lang!=="en"&&lang!=="hi"&&en){
   var clone=meaningBlock(label,en.textContent.trim());
   clone.classList.add("dgPairClone");
   box.insertBefore(clone,box.firstChild);
   var sNote=dgLabel("summaryNote");
   if(dgNoteNeeded(box,sNote))box.insertBefore(dgNote(sNote),clone.nextSibling);
   if(hi)box.appendChild(hi);
   if(en)box.appendChild(en);
  }else if(lang==="hi"){
   if(hi)box.insertBefore(hi,box.firstChild);
   if(en)box.appendChild(en);
  }else{
   if(en)box.insertBefore(en,box.firstChild);
   if(hi)box.appendChild(hi);
  }
  box.dataset.dgLang=lang;
 });
}
function convertShortDev(){
 var keepOriginal=".verseItem,.verseCard,.shantiBox,.wCard,#verseBox,.capHi,.lecVidBig,#bookShell .pageIn";
 document.querySelectorAll(".dev,.mandala,.brand small,.glyph,.bigGlyph,.gGlyph").forEach(function(el){
  if(el.closest(keepOriginal))return;
  if(!el.dataset.dgDev)el.dataset.dgDev=el.textContent;
  var orig=el.dataset.dgDev;
  if(!/[\u0900-\u097F]/.test(orig))return;
  el.setAttribute("data-no-translate","");
  var nv2=(lang==="en"||lang==="hi"||lang==="mr"||lang==="sa")?orig:devToScript(orig,lang);
  if(el.textContent!==nv2)el.textContent=nv2;
 });
 
 document.querySelectorAll(".wCard p.dev,#verseBox p.dev").forEach(function(devEl){
  var card=devEl.parentNode;
  if(card.dataset.dgLang===lang)return;
  Array.prototype.slice.call(card.querySelectorAll(":scope > .dgInserted")).forEach(function(n){n.remove()});
  devEl.setAttribute("data-no-translate","");
  card.insertBefore(makeLabel(dgLabel("original")),devEl);
  var line=dgTranslit(devEl.textContent.trim(),"");
  if(line){
   var p=document.createElement("p");
   p.className="translit dgInserted";p.setAttribute("data-no-translate","");
   p.textContent=line;
   devEl.parentNode.insertBefore(makeLabel(dgLabel("transliteration")),devEl.nextSibling);
   devEl.parentNode.insertBefore(p,devEl.nextSibling.nextSibling);
  }
  card.dataset.dgLang=lang;
 });
 
 document.querySelectorAll("#varna button,#varnaBox p").forEach(function(el){
  if(!el.dataset.dgDev)el.dataset.dgDev=el.textContent;
  var orig=el.dataset.dgDev;
  el.setAttribute("data-no-translate","");
  var nv3=(lang==="en"||lang==="hi"||lang==="mr"||lang==="sa")?orig:devToScript(orig,lang);
  if(el.textContent!==nv3)el.textContent=nv3;
 });
}
function convertCoverTitles(){
 document.querySelectorAll(".cover").forEach(function(cover){
  var h=cover.querySelector("h3"),dev=cover.querySelector(".bDev");
  if(!h||!dev)return;
  if(!dev.dataset.dgDev)dev.dataset.dgDev=dev.textContent;
  dev.setAttribute("data-no-translate","");
  if(!h.dataset.dgTitle)h.dataset.dgTitle=h.textContent;
  var orig=h.dataset.dgTitle;
  var nv=(lang==="en"||lang==="hi"||lang==="mr"||lang==="sa")?orig:devToScript(dev.dataset.dgDev,lang);
  if(h.textContent!==nv)h.textContent=nv;
  h.setAttribute("data-no-translate","");
 });
}
function prepareChapterTitles(){
 
 var CATDEV={"Gita":"गीता","Veda":"वेद","Upanishad":"उपनिषद्","Itihasa & Purana":"इतिहास · पुराण",
  "Yoga & Darshana":"योग · दर्शन","Ayurveda":"आयुर्वेद","Language & Arts":"भाषा · कला",
  "Bhakti & Stotra":"भक्ति · स्तोत्र","Foundations":"आधार","Ayurveda & Yoga":"आयुर्वेद · योग",
  "Sanskrit":"संस्कृत","Yoga":"योग"};
 document.querySelectorAll(".cover .bCat").forEach(function(el){
  if(!el.dataset.dgCat)el.dataset.dgCat=el.textContent.trim();
  var dev=CATDEV[el.dataset.dgCat];
  if(!dev)return;
  var nv=(lang==="en"||lang==="hi")?el.dataset.dgCat:devToScript(dev,lang);
  if(el.textContent!==nv)el.textContent=nv;
  el.setAttribute("data-no-translate","");
 });
 if(typeof curBook==="undefined"||!curBook)return;
 var devNames=null;
 try{
  if(curBook.id==="gita")devNames=CHAPTERS.map(function(c){return c[2]});
  else if(curBook.id==="yoga-sutras")devNames=YOGA_PADAS.map(function(c){return c.dev});
  else if(curBook.id==="hatha-pradipika")devNames=HATHA_UPS.map(function(c){return c.dev});
  else if(curBook.id==="brahma-sutras")devNames=BRAHMA_PADAS.map(function(c){return c.dev});
  else if(curBook.id==="ashtadhyayi")devNames=ASHTA_PADAS.map(function(c){return c.dev});
  else if(typeof UP_DATA!=="undefined"&&UP_DATA[curBook.id])devNames=UP_DATA[curBook.id].sections.map(function(c){return c.dev});
  else if(curBook.ch)devNames=curBook.ch.map(function(c){return c[1]});
 }catch(e){devNames=null}
 if(devNames&&lang!=="en"&&lang!=="hi"){
  document.querySelectorAll("#bookShell .tocBtn").forEach(function(btn,i){
   if(i===0||!devNames[i-1])return;
   var span=btn.querySelector("span");
   if(!span)return;
   var nv=devToScript(devNames[i-1],lang);
   
   var small=span.querySelector("small");
   if(small){
    if(span.firstChild&&span.firstChild.nodeType===3&&span.firstChild.nodeValue!==nv)
     span.firstChild.nodeValue=nv;
   }else if(span.textContent!==nv)span.textContent=nv;
   span.setAttribute("data-no-translate","");
  });
 }
 document.querySelectorAll("#bookShell .pageIn > h3").forEach(function(h){
  var sib=h.nextElementSibling;
  if(!sib||!sib.classList.contains("dev"))return;
  var dev=(sib.dataset.dgDev||sib.textContent).trim();
  if(dev.length<3)return;
  if(!h.dataset.dgTitle)h.dataset.dgTitle=h.textContent;
  var nv=(lang==="en"||lang==="hi"||lang==="mr"||lang==="sa")?h.dataset.dgTitle:devToScript(dev,lang);
  if(h.textContent!==nv)h.textContent=nv;
  h.setAttribute("data-no-translate","");
 });
}
function prepareCaptions(){
 document.querySelectorAll(".lecVidCaps").forEach(function(box){
  if(box.dataset.dgLang===lang)return;
  var en=box.querySelector(".capEn"),hi=box.querySelector(".capHi");
  if(en&&hi){
   if(lang==="hi"){box.insertBefore(hi,box.firstChild)}
   else{box.insertBefore(en,box.firstChild)}
   en.classList.toggle("dgCapFirst",lang!=="hi");
   hi.classList.toggle("dgCapFirst",lang==="hi");
  }
  box.dataset.dgLang=lang;
 });
 
 var ccEn=document.getElementById("lecCcEN"),ccHi=document.getElementById("lecCcHI");
 var ccEnT="CC "+(lang==="en"?"English":META[lang].native);
 if(ccEn&&ccEn.textContent!==ccEnT)ccEn.textContent=ccEnT;
 if(ccHi&&ccHi.textContent!=="CC हिन्दी")ccHi.textContent="CC हिन्दी";
}
function prepareDOM(){
 document.querySelectorAll(".verseItem,.verseCard,.shantiBox").forEach(prepareVerse);
 prepareGeneric();
 convertShortDev();
 convertCoverTitles();
 prepareChapterTitles();
 prepareCaptions();
 var sel=document.getElementById("langSel");
 if(sel&&sel.getAttribute("aria-label")!==dgLabel("language"))sel.setAttribute("aria-label",dgLabel("language"));
 var note=document.querySelector("#langGrid p");
 if(note){if(note.textContent!==dgLabel("langNote"))note.textContent=dgLabel("langNote");note.setAttribute("data-no-translate","")}
}


var nodeState=new WeakMap(),attrState=new WeakMap();
var textNodes=new Set(),attrEls=new Set();
var runId=0,busy=false,pending=false;
function normalize(raw){return raw.trim().replace(/\s+/g," ")}
function isTranslatable(source,from){
 if(source.length<2)return false;
 if(from==="sa")return /[\u0900-\u097F]/.test(source);
 if(!/[A-Za-z]/.test(source))return false;
 if(/^https?:\/\//i.test(source)||source.indexOf("@")>-1)return false;
 if(source.length<=4&&/^[A-Z0-9 .%\/-]+$/.test(source))return false;
 if(/^(THE DIVINE GURUKUL|Divine Gurukul|HTML|TXT|PDF|CC|DPP|IAST)$/.test(source))return false;
 return true;
}
function visibleRoots(){
 var roots=[];
 [".skipLink","header","footer","#bottomNav"].forEach(function(sel){
  var el=document.querySelector(sel);if(el)roots.push(el);
 });
 var hero=document.querySelector(".hero");
 if(hero&&hero.style.display!=="none")roots.push(hero);
 document.querySelectorAll(".layerHome.layerOn,main>section.layerOn,.crumbBar.layerOn").forEach(function(el){roots.push(el)});
 ["#mobileMenu.open","#gSearch.open","#bookReader.open","#reader.open","#herbReader.open",
  "#herbLightbox.open","#dlModal.open","#sevaModal.open","#stDetail.open","#stCartWrap.open",
  "#stToast"].forEach(function(sel){
  var el=document.querySelector(sel);if(el)roots.push(el);
 });
 
 document.querySelectorAll("body>.qpOverlay.open,body>.reader.open").forEach(function(el){
  if(roots.indexOf(el)<0)roots.push(el);
 });
 return roots;
}
function skipEl(el){
 return !el||!!el.closest("[data-no-translate],script,style,textarea,kbd,.brand,.bPub,.vNum,.dgLab,#langGrid,#langSel,#narrLangSel,select");
}
function scanAndApply(code){
 prepareDOM();
 var missing=new Map(); 
 function need(source,from){
  if(lookup(code,source,from)===undefined)missing.set(cacheKey(code,source,from),{source:source,from:from});
 }
 visibleRoots().forEach(function(root){
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{
   acceptNode:function(node){
    var parent=node.parentElement;
    if(skipEl(parent))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
   }
  });
  var node;
  while((node=walker.nextNode())){
   var value=node.nodeValue||"";
   var prev=nodeState.get(node);
   var source=prev&&value===prev.applied?prev.source:normalize(value);
   var fromEl=node.parentElement.closest("[data-dg-src]");
   var from=fromEl?fromEl.getAttribute("data-dg-src"):"en";
   if(!isTranslatable(source,from))continue;
   var translated=lookup(code,source,from);
   if(translated===undefined){need(source,from);continue}
   var original=prev&&value===prev.applied?prev.original:value;
   var lead=original.match(/^\s*/)[0],trail=original.match(/\s*$/)[0];
   var applied=lead+translated+trail;
   if(value!==applied)node.nodeValue=applied;
   nodeState.set(node,{original:original,source:source,applied:applied,from:from});
   textNodes.add(node);
  }
  root.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(function(el){
   if(skipEl(el))return;
   ["placeholder","aria-label","title","alt"].forEach(function(attr){
    var value=el.getAttribute(attr);if(!value)return;
    var byAttr=attrState.get(el),prev=byAttr&&byAttr.get(attr);
    var source=prev&&value===prev.applied?prev.source:normalize(value);
    if(!isTranslatable(source,"en"))return;
    var translated=lookup(code,source,"en");
    if(translated===undefined){need(source,"en");return}
    if(value!==translated)el.setAttribute(attr,translated);
    if(!byAttr){byAttr=new Map();attrState.set(el,byAttr)}
    byAttr.set(attr,{original:prev&&value===prev.applied?prev.original:value,source:source,applied:translated});
    attrEls.add(el);
   });
  });
 });
 return Array.from(missing.values());
}
function restoreOriginals(){
 textNodes.forEach(function(node){
  var st=nodeState.get(node);
  if(st&&node.isConnected&&node.nodeValue===st.applied)node.nodeValue=st.original;
 });
 textNodes.clear();
 attrEls.forEach(function(el){
  var byAttr=attrState.get(el);if(!byAttr||!el.isConnected)return;
  byAttr.forEach(function(st,attr){
   if(el.getAttribute(attr)===st.applied)el.setAttribute(attr,st.original);
  });
 });
 attrEls.clear();
}

var pill=null,pillTimer=null,partialShownFor=null;
function showPill(kind,done,total){
 if(!pill){
  pill=document.createElement("div");
  pill.id="dgLangPill";pill.setAttribute("data-no-translate","");
  pill.setAttribute("role","status");
  document.body.appendChild(pill);
 }
 clearTimeout(pillTimer);
 if(kind==="hide"){pill.dataset.kind="";if(pill.classList.contains("on"))pill.classList.remove("on");return}
 var html="";
 if(kind==="working"){
  html='<span class="dgSpin" aria-hidden="true"></span><span>'+dgLabel("translating")+
   (total?" "+done+"/"+total:"")+"</span>";
 }else if(kind==="done"){
  html="<span>✓ "+dgLabel("ready")+"</span>";
  pillTimer=setTimeout(function(){showPill("hide")},2600);
 }else if(kind==="error"){
  html="<span>"+dgLabel("paused")+'</span><button type="button" id="dgRetry">'+dgLabel("retry")+"</button>";
 }else if(kind==="partial"){
  html="<span>"+dgLabel("partialNote",lang)+"</span>";
  pillTimer=setTimeout(function(){showPill("hide")},7000);
 }
 pill.dataset.kind=kind;pill.dataset.code=lang;
 pill.innerHTML=html;pill.classList.add("on");
 var r=document.getElementById("dgRetry");
 if(r)r.addEventListener("click",function(){process()});
}
function process(){
 var code=lang;
 if(code==="en"){showPill("hide");return Promise.resolve()}
 if(busy){pending=true;scanAndApply(code);return Promise.resolve()}
 busy=true;
 var run=runId;
 var missing=scanAndApply(code);
 if(!missing.length){busy=false;showPill("hide");return Promise.resolve()}
 if(dgCanTranslate(code))showPill("working",0,missing.length);
 var byFrom={};
 missing.forEach(function(m){(byFrom[m.from]=byFrom[m.from]||[]).push(m.source)});
 var total=missing.length,doneAll=0,anyFail=false;
 var jobs=Object.keys(byFrom).map(function(from){
  return translateTexts(byFrom[from],code,from,function(done){
   if(run===runId&&lang===code&&dgCanTranslate(code))showPill("working",Math.min(doneAll+done,total),total);
  }).then(function(res){
   doneAll+=byFrom[from].length;
   if(res.failed)anyFail=true;
   if(run===runId&&lang===code)scanAndApply(code);
  });
 });
 return Promise.all(jobs).then(function(){
  busy=false;
  if(run!==runId||lang!==code)return;
  var left=scanAndApply(code);
  if(!left.length)showPill("done");
  else if(dgCanTranslate(code))showPill(anyFail?"error":"partial");
  else if(partialShownFor!==code){partialShownFor=code;showPill("partial")}
  else if(!(pill&&pill.classList.contains("on")&&pill.dataset.kind==="partial"&&pill.dataset.code===code))showPill("hide");
  if(pending){pending=false;process()}
 }).catch(function(){
  busy=false;
  if(run===runId&&lang===code){
   if(dgCanTranslate(code))showPill("error");
   else{partialShownFor=code;showPill("partial")}
  }
 });
}
var scanTimer=null;
function schedule(){
 clearTimeout(scanTimer);
 scanTimer=setTimeout(function(){
  prepareDOM();
  if(lang==="en")return;
  scanAndApply(lang);
  process();
 },320);
}
var observer=new MutationObserver(function(mutations){
 var meaningful=mutations.some(function(m){
  if(m.type==="characterData"){
   var st=nodeState.get(m.target);
   return !st||m.target.nodeValue!==st.applied;
  }
  if(m.type==="attributes"){
   if(m.target.id==="dgLangPill")return false;
   return true;
  }
  return m.addedNodes.length>0&&!(m.target.id==="dgLangPill");
 });
 if(meaningful)schedule();
});
observer.observe(document.body,{
 childList:true,subtree:true,characterData:true,attributes:true,
 attributeFilter:["placeholder","aria-label","title","alt","class"]
});


function prefetchLecture(id){
 if(lang==="en"||lang==="hi"||typeof LECTURES==="undefined")return Promise.resolve();
 var l=LECTURES.filter(function(x){return x.id===id})[0];
 if(!l||typeof lecScenes!=="function")return Promise.resolve();
 var texts=lecScenes(l).scenes.map(function(s){return s.en});
 return translateTexts(texts,lang,"en").then(function(){scanAndApply(lang)});
}
if(typeof narrText==="function"){
 narrText=function(scene){
  var code=(typeof lecVid!=="undefined"&&lecVid.narrLang)||lang;
  if(code==="en")return scene.en;
  if(code==="hi")return scene.hi;
  return lookup(code,scene.en,"en")||scene.en;
 };
}
if(typeof lecVidSpeak==="function"){
 var _lecVidSpeak=lecVidSpeak;
 lecVidSpeak=function(scene,force){
  var code=(typeof lecVid!=="undefined"&&lecVid.narrLang)||lang;
  if(scene&&code!=="en"&&code!=="hi"&&lookup(code,scene.en,"en")===undefined){
   translateTexts([scene.en],code,"en").then(function(){
    if(lecVid.voice&&(lecVid.playing||force))_lecVidSpeak(scene,force);
   });
   return;
  }
  _lecVidSpeak(scene,force);
 };
}
if(typeof readListenToggle==="function"){
 var _readListenToggle=readListenToggle;
 readListenToggle=function(id){
  if(lang!=="en"&&lang!=="hi"&&typeof readSpeak!=="undefined"&&!readSpeak.on){
   prefetchLecture(id).then(function(){_readListenToggle(id)});
   return;
  }
  _readListenToggle(id);
 };
}
if(typeof lecVoiceTest==="function"){
 lecVoiceTest=function(){
  if(!window.speechSynthesis){var n=document.getElementById("narrNote");if(n)n.textContent=nv("noVoice");return}
  lecVid.voice=true;
  var cb=document.getElementById("lecVoiceToggle");if(cb)cb.checked=true;
  var sample=dgLabel("sample");
  cache.set(cacheKey(lang,sample,"en"),sample);
  lecVidSpeak({en:sample,hi:sample},true);
  var note=document.getElementById("lecVidVoiceNote");
  if(note){note.textContent=lv("narrationOn");schedule()}
 };
}
if(typeof narrNoteText==="function"){
 narrNoteText=function(){
  if(!window.speechSynthesis)return nv("noVoice");
  var ui=window.__dgUI&&window.__dgUI[lang];
  var base=lang==="hi"
   ?"वाचन और उपशीर्षक आपकी चुनी भाषा का अनुसरण करते हैं; उपशीर्षक पहले आपकी भाषा में, फिर हिन्दी में।"
   :((ui&&ui["Narration and captions follow your chosen language; captions show your language first, then Hindi."])||
     "Narration and captions follow your chosen language; captions show your language first, then Hindi.");
  return base+" "+(narrVoice()?nv("voiceReady"):nv("noVoice"));
 };
}
if(typeof openLecture==="function"){
 var _openLecture=openLecture;
 openLecture=function(id,keep,mode){
  if(typeof lecVid!=="undefined")lecVid.narrLang=lang;
  _openLecture(id,keep,mode);
  prepareDOM();schedule();prefetchLecture(id);
 };
}
if(typeof lecVidRenderScene==="function"){
 var _lecVidRenderScene=lecVidRenderScene;
 lecVidRenderScene=function(force){
  var before=typeof lecVid!=="undefined"?lecVid.scene:-1;
  _lecVidRenderScene(force);
  if(force||(typeof lecVid!=="undefined"&&lecVid.scene!==before)){
   prepareDOM();
   if(lang!=="en")scanAndApply(lang);
  }
 };
}


window.dgPrepareDownload=function(b,data,from,to,onProgress,codeOverride){
 var code=codeOverride||lang;
 var secs=data.sections.slice(from,to).map(function(sec,i){
  return {en:sec.en,hi:sec.hi,dev:sec.dev,sumEn:sec.sumEn,sumHi:sec.sumHi,
   dgIdx:from+i,entries:sec.entries.map(function(e){
    return {ref:e.ref,dev:e.dev,iast:e.iast,hi:e.hi,en:e.en,
     dgTranslit:dgTranslit(e.dev,e.iast,code),dgMeaning:null};
   })};
 });
 var totalEntries=secs.reduce(function(n,s){return n+s.entries.length},0);
 var dg={
  code:code,labels:LABELS[code]||LABELS.en,
  title:code==="en"?b.t.en:code==="sa"?b.dev:(code==="hi"||code==="mr")?b.t.hi:devToScript(b.dev,code),
  about:code==="hi"?b.about.hi:b.about.en,
  cat:b.cat,extent:"",contents:dgLabel("contents",code),noteLarge:"",
  languageNote:(typeof dlT==="function"?dlT("languageNote",code):""),
  sourceNote:code==="hi"?(data.noteHi||""):(data.noteEn||""),
  author:(typeof BOOK_AUTHORS!=="undefined"&&BOOK_AUTHORS[b.id])?(code==="hi"?BOOK_AUTHORS[b.id].hi:BOOK_AUTHORS[b.id].en):"",
  structTitle:dgLabel("structure",code),structLine:"",structItems:[]
 };
 var out={sections:secs,total:data.total,complete:data.complete,dg:dg,from:from,to:to};
 if(code==="en"||code==="hi"){
  secs.forEach(function(sec){
   sec.dgTitle=code==="hi"?sec.hi:sec.en;
   sec.dgSum=code==="hi"?sec.sumHi:sec.sumEn;
   sec.entries.forEach(function(e){e.dgMeaning=code==="hi"?e.hi:e.en});
  });
  dg.extent=dgLabel(data.complete?"completeText":"guidedSelection",code);
  if(typeof STRUCT!=="undefined"&&STRUCT[b.id]){
   dg.structLine=code==="hi"?STRUCT[b.id].t.hi:STRUCT[b.id].t.en;
   dg.structItems=STRUCT[b.id].items.slice();
  }
  return Promise.resolve(out);
 }
 var jobs=[],setters=[];
 function job(text,set,fromLang){
  if(!text)return;
  jobs.push({text:text,from:fromLang||"en"});setters.push(set);
 }
 job(b.about.en,function(v,failed){dg.about=failed&&v===b.about.en?v+" — "+dgLabel("partialNote",lang):v});
  if(dg.sourceNote)job(dg.sourceNote,function(v,failed){dg.sourceNote=failed&&v===dg.sourceNote?v+" — "+dgLabel("partialNote",lang):v});
  if(dg.author)job(dg.author,function(v){dg.author=v});
 job(b.cat,function(v){dg.cat=v});
 job(data.complete?"Complete text — every section available here.":"Guided selection — the full original text is still being added.",
     function(v){dg.extent=v});
 if(typeof STRUCT!=="undefined"&&STRUCT[b.id]){
  job(STRUCT[b.id].t.en,function(v){dg.structLine=v});
  STRUCT[b.id].items.forEach(function(item,i){
   dg.structItems[i]=item;
   job(item,function(v){dg.structItems[i]=v});
  });
 }
 secs.forEach(function(sec){
  job(sec.en,function(v){sec.dgTitle=v});
  if(sec.sumEn)job(sec.sumEn,function(v,failed){sec.dgSum=failed&&v===sec.sumEn?null:v});
 });
 var meaningJobs=[],meaningSetters=[],devJobs=[],devSetters=[];
 var capMeanings=totalEntries<=900;
 if(capMeanings){
  secs.forEach(function(sec){
   sec.entries.forEach(function(e){
    if(e.en){meaningJobs.push(e.en);meaningSetters.push(function(v,failed){e.dgMeaning=failed&&v===e.en?null:v})}
    else if(e.dev){devJobs.push(e.dev);devSetters.push(function(v,failed){e.dgMeaning=failed?null:v})}
   });
  });
 }else{
  job("This is a very large grantha, so the meanings below stay in Hindi and English; the transliteration follows your script, and in the reader the meaning comes first in your language, verse by verse.",
      function(v){dg.noteLarge=v});
 }
 function runJobs(list,setList,fromLang,progressBase,progressSpan){
  if(!list.length)return Promise.resolve();
  return translateTexts(list,code,fromLang,function(done,total){
   if(onProgress)onProgress(progressBase+Math.round(done/total*progressSpan));
  }).then(function(res){
   setList.forEach(function(set,i){set(res[i],res.failed)});
  });
 }
 var enTexts=jobs.map(function(j){return j.text});
 return runJobs(enTexts,setters,"en",0,20)
  .then(function(){return runJobs(meaningJobs,meaningSetters,"en",20,70)})
  .then(function(){return runJobs(devJobs,devSetters,"sa",90,10)})
  .then(function(){if(onProgress)onProgress(100);return out});
};


function localizeTitle(){
 var title=document.title;
 if(lang==="en")return;
 var parts=title.split(" · ");
 if(parts.length>1&&parts[parts.length-1]==="The Divine Gurukul"){
  var head=parts.slice(0,-1).join(" · ");
  var hit=baked(lang,head)||lookup(lang,head,"en");
  if(hit){document.title=hit+" · The Divine Gurukul";return}
  translateTexts([head],lang,"en").then(function(res){
   if(document.title===title&&res[0])document.title=res[0]+" · The Divine Gurukul";
  });
 }
}
window.addEventListener("hashchange",function(){setTimeout(localizeTitle,80)});
var _applyLangFull=applyLang;
applyLang=function(code){
 if(!META[code])code="en";
 runId++;pending=false;partialShownFor=null;delete browserUnavailable["en->"+code];delete browserUnavailable["sa->"+code];
 restoreOriginals();
 _applyLangFull(code);
 document.documentElement.lang=code;
 try{
  var params=new URLSearchParams(window.location.search);
  params.set("lang",code);
  window.history.replaceState(null,"",window.location.pathname+"?"+params.toString()+window.location.hash);
 }catch(e){}
 if(typeof lecVid!=="undefined")lecVid.narrLang=code;
 var narrSel=document.getElementById("narrLangSel");
 if(narrSel)narrSel.value=code;
 var wisDate=document.getElementById("wisDate");
 if(wisDate){
  try{wisDate.textContent=new Date().toLocaleDateString(META[code].bcp,
   {weekday:"long",day:"numeric",month:"long",year:"numeric"})}catch(e){}
 }
 prepareDOM();
 localizeTitle();
 if(code==="en")showPill("hide");
 else process();
 if(typeof curLec!=="undefined"&&curLec)prefetchLecture(curLec);
};

var initial=null;
try{initial=new URLSearchParams(window.location.search).get("lang")}catch(e){}
if(!initial||!META[initial]){ initial="en"; }
if(initial!=="en")applyLang(initial);
else{prepareDOM()}
})();
