
(function(){
"use strict";
/* AstroLearn-pattern completion: panchanga tithi + Ekadashi/tyohar calendar,
   Acharya parichay in course detail. Search filters and Store sample-price
   cleanup are edited in place in their own layers above.
   Panchanga basis: tithi = 12-degree steps of Moon-minus-Sun ecliptic
   longitude (Schlyter low-precision Sun/Moon with lunar perturbation terms,
   checked against eclipse elongations and published Delhi panchanga:
   14 Dec 2026 Margashirsha Shukla Panchami ending ~19:16 IST, Mokshada
   Ekadashi 20 Dec 2026). Civil tithi is the tithi at sunrise in Delhi
   (28.6139N, 77.2090E, NOAA sunrise), IST, Purnimanta month naming with
   Lahiri ayanamsa for masa. No guessed tithi: everything is computed. */
var CODES=["hi","sa","mr","bn","ta","te","gu","kn","ml","pa"];
var TR=[
["Tithi of the day","आज की तिथि","अद्यतिथिः","आजची तिथी","আজকের তিথি","இன்றைய திதி","నేటి తిథి","આજની તિથિ","ಇಂದಿನ ತಿಥಿ","ഇന്നത്തെ തിഥി","ਅੱਜ ਦੀ ਤਿਥੀ"],
["Shukla Paksha","शुक्ल पक्ष","शुक्लपक्षः","शुक्ल पक्ष","শুক্লপক্ষ","சுக்ல பக்ஷம்","శుక్ల పక్షం","શુક્લ પક્ષ","ಶುಕ್ಲ ಪಕ್ಷ","ശുക്ലപക്ഷം","ਸ਼ੁਕਲ ਪੱਖ"],
["Krishna Paksha","कृष्ण पक्ष","कृष्णपक्षः","कृष्ण पक्ष","কৃষ্ণপক্ষ","கிருஷ்ண பக்ஷம்","కృష్ణ పక్షం","કૃષ્ણ પક્ષ","ಕೃಷ್ಣ ಪಕ್ಷ","കൃഷ്ണപക്ഷം","ਕ੍ਰਿਸ਼ਨ ਪੱਖ"],
["Purnimanta month","पूर्णिमान्त मास","पौर्णिमान्तमासः","पौर्णिमान्त महिना","পূর্ণিমান্ত মাস","பூர்ணிமாந்த மாதம்","పూర్ణిమాంత మాసం","પૂર્ણિમાન્ત માસ","ಪೂರ್ಣಿಮಾಂತ ಮಾಸ","പൂർണിമാന്ത മാസം","ਪੂਰਨਿਮਾਂਤ ਮਹੀਨਾ"],
["Sunrise in Delhi","दिल्ली में सूर्योदय","देहल्यां सूर्योदयः","दिल्लीत सूर्योदय","দিল্লিতে সূর্যোদয়","டெல்லியில் சூரிய உதயம்","ఢిల్లీలో సూర్యోదయం","દિલ્હીમાં સૂર્યોદય","ದೆಹಲಿಯಲ್ಲಿ ಸೂರ್ಯೋದಯ","ഡൽഹിയിൽ സൂര്യോദയം","ਦਿੱਲੀ ਵਿੱਚ ਸੂਰਜ ਚੜ੍ਹਨਾ"],
["Tithi ends","तिथि समाप्त","तिथिसमाप्तिः","तिथी समाप्त","তিথি শেষ","திதி முடிவு","తిథి ముగింపు","તિથિ સમાપ્ત","ತಿಥಿ ಮುಕ್ತಾಯ","തിഥി അവസാനം","ਤਿਥੀ ਸਮਾਪਤ"],
["Calculated from the positions of the Sun and Moon; tithi at sunrise in Delhi, IST. Times may differ by a few minutes by place.","सूर्य-चन्द्र की स्थिति से गणना; दिल्ली में सूर्योदय पर तिथि, IST। स्थान अनुसार समय में कुछ मिनट का अन्तर हो सकता है।","सूर्यचन्द्रयोः स्थित्या गणितम्; देहल्यां सूर्योदये तिथिः, IST। स्थानानुसारं समये कतिपयनिमेषभेदः सम्भवति।","सूर्य-चंद्राच्या स्थितीवरून गणना; दिल्लीत सूर्योदयाची तिथी, IST. ठिकाणानुसार वेळेत काही मिनिटांचा फरक असू शकतो.","সূর্য-চন্দ্রের অবস্থান থেকে গণনা; দিল্লিতে সূর্যোদয়ের তিথি, IST। স্থান অনুযায়ী সময়ে কয়েক মিনিটের পার্থক্য হতে পারে।","சூரிய-சந்திர நிலைகளிலிருந்து கணக்கீடு; டெல்லியில் சூரிய உதயத்தின் திதி, IST. இடத்திற்கேற்ப நேரத்தில் சில நிமிட வேறுபாடு இருக்கலாம்.","సూర్య-చంద్ర స్థానాల నుండి గణన; ఢిల్లీలో సూర్యోదయ తిథి, IST. ప్రదేశాన్ని బట్టి సమయంలో కొన్ని నిమిషాల తేడా ఉండవచ్చు.","સૂર્ય-ચંદ્રની સ્થિતિ પરથી ગણતરી; દિલ્હીમાં સૂર્યોદયની તિથિ, IST. સ્થળ પ્રમાણે સમયમાં થોડી મિનિટનો ફેર હોઈ શકે છે.","ಸೂರ್ಯ-ಚಂದ್ರರ ಸ್ಥಾನಗಳಿಂದ ಗಣನೆ; ದೆಹಲಿಯಲ್ಲಿ ಸೂರ್ಯೋದಯದ ತಿಥಿ, IST. ಸ್ಥಳಕ್ಕೆ ತಕ್ಕಂತೆ ಸಮಯದಲ್ಲಿ ಕೆಲವು ನಿಮಿಷಗಳ ವ್ಯತ್ಯಾಸ ಇರಬಹುದು.","സൂര്യ-ചന്ദ്ര സ്ഥാനങ്ങളിൽ നിന്ന് കണക്കുകൂട്ടൽ; ഡൽഹിയിൽ സൂര്യോദയ തിഥി, IST. സ്ഥലമനുസരിച്ച് സമയത്തിൽ ഏതാനും മിനിറ്റ് വ്യത്യാസം വരാം.","ਸੂਰਜ-ਚੰਦਰ ਦੀ ਸਥਿਤੀ ਤੋਂ ਗਣਨਾ; ਦਿੱਲੀ ਵਿੱਚ ਸੂਰਜ ਚੜ੍ਹਨ ਵੇਲੇ ਦੀ ਤਿਥੀ, IST। ਥਾਂ ਅਨੁਸਾਰ ਸਮੇਂ ਵਿੱਚ ਕੁਝ ਮਿੰਟ ਦਾ ਫ਼ਰਕ ਹੋ ਸਕਦਾ ਹੈ।"],
["Ekadashi and festival calendar","एकादशी व त्योहार कैलेंडर","एकादशीपर्वदिनदर्शिका","एकादशी व सण दिनदर्शिका","একাদশী ও উৎসব পঞ্জিকা","ஏகாதசி மற்றும் திருவிழா நாட்காட்டி","ఏకాదశి మరియు పండుగ క్యాలెండర్","એકાદશી અને તહેવાર કેલેન્ડર","ಏಕಾದಶಿ ಮತ್ತು ಹಬ್ಬದ ಕ್ಯಾಲೆಂಡರ್","ഏകാദശിയും ഉത്സവ കലണ്ടറും","ਇਕਾਦਸ਼ੀ ਅਤੇ ਤਿਉਹਾਰ ਕੈਲੰਡਰ"],
["Previous month","पिछला महीना","पूर्वमासः","मागील महिना","আগের মাস","முந்தைய மாதம்","గత నెల","પાછલો મહિનો","ಹಿಂದಿನ ತಿಂಗಳು","കഴിഞ്ഞ മാസം","ਪਿਛਲਾ ਮਹੀਨਾ"],
["Next month","अगला महीना","अग्रिममासः","पुढील महिना","পরের মাস","அடுத்த மாதம்","వచ్చే నెల","આગળનો મહિનો","ಮುಂದಿನ ತಿಂಗಳು","അടുത്ത മാസം","ਅਗਲਾ ਮਹੀਨਾ"],
["This month","यह महीना","अयं मासः","हा महिना","এই মাস","இந்த மாதம்","ఈ నెల","આ મહિનો","ಈ ತಿಂಗಳು","ഈ മാസം","ਇਹ ਮਹੀਨਾ"],
["Special days this month","इस महीने के विशेष दिन","अस्मिन् मासे विशेषदिनानि","या महिन्याचे विशेष दिवस","এই মাসের বিশেষ দিন","இந்த மாதத்தின் சிறப்பு நாட்கள்","ఈ నెలలోని విశేష దినాలు","આ મહિનાના વિશેષ દિવસો","ಈ ತಿಂಗಳ ವಿಶೇಷ ದಿನಗಳು","ഈ മാസത്തെ വിശേഷ ദിവസങ്ങൾ","ਇਸ ਮਹੀਨੇ ਦੇ ਵਿਸ਼ੇਸ਼ ਦਿਨ"],
["Festivals are indicated by tithi. Some observances follow a special time of day or regional tradition and may fall a day earlier or later — please confirm with a local panchanga.","त्योहार तिथि के आधार पर संकेत हैं। कुछ पर्व विशेष काल या क्षेत्रीय परंपरा से एक दिन आगे-पीछे हो सकते हैं — स्थानीय पंचांग से पुष्टि करें।","पर्वाणि तिथ्या सूचितानि। कानिचित् विशेषकालेन क्षेत्रीयपरम्परया वा एकदिनं पूर्वं परं वा भवितुम् अर्हन्ति — स्थानिकपञ्चाङ्गेन पुष्टिं करोतु।","सण तिथीनुसार सूचित आहेत. काही पर्व विशेष वेळ किंवा प्रादेशिक परंपरेमुळे एक दिवस आधी-मागे असू शकतात — स्थानिक पंचांगाने खात्री करा.","উৎসব তিথি অনুযায়ী নির্দেশিত। কিছু পর্ব বিশেষ সময় বা আঞ্চলিক পরম্পরায় এক দিন আগে-পরে হতে পারে — স্থানীয় পঞ্জিকা দিয়ে নিশ্চিত করুন।","திருவிழாக்கள் திதியின் அடிப்படையில் குறிக்கப்பட்டுள்ளன. சில வழிபாடுகள் சிறப்பு நேரம் அல்லது பிராந்திய மரபால் ஒரு நாள் முன்-பின் இருக்கலாம் — உள்ளூர் பஞ்சாங்கத்தில் உறுதி செய்யவும்.","పండుగలు తిథి ఆధారంగా సూచించబడ్డాయి. కొన్ని ఆచారాలు ప్రత్యేక సమయం లేదా ప్రాంతీయ సంప్రదాయం వల్ల ఒక రోజు ముందు-వెనుక ఉండవచ్చు — స్థానిక పంచాంగంతో నిర్ధారించుకోండి.","તહેવારો તિથિના આધારે સૂચવ્યા છે. કેટલાક પર્વ વિશેષ સમય કે પ્રાદેશિક પરંપરાથી એક દિવસ આગળ-પાછળ હોઈ શકે છે — સ્થાનિક પંચાંગથી ખાતરી કરો.","ಹಬ್ಬಗಳನ್ನು ತಿಥಿಯ ಆಧಾರದ ಮೇಲೆ ಸೂಚಿಸಲಾಗಿದೆ. ಕೆಲವು ಆಚರಣೆಗಳು ವಿಶೇಷ ಸಮಯ ಅಥವಾ ಪ್ರಾದೇಶಿಕ ಪರಂಪರೆಯಿಂದ ಒಂದು ದಿನ ಮುಂದೆ-ಹಿಂದೆ ಇರಬಹುದು — ಸ್ಥಳೀಯ ಪಂಚಾಂಗದಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.","ഉത്സവങ്ങൾ തിഥിയുടെ അടിസ്ഥാനത്തിൽ സൂചിപ്പിച്ചിരിക്കുന്നു. ചില ആചാരങ്ങൾ പ്രത്യേക സമയം അല്ലെങ്കിൽ പ്രാദേശിക പാരമ്പര്യം കാരണം ഒരു ദിവസം മുമ്പോ ശേഷമോ ആകാം — പ്രാദേശിക പഞ്ചാംഗത്തിൽ ഉറപ്പാക്കുക.","ਤਿਉਹਾਰ ਤਿਥੀ ਦੇ ਆਧਾਰ 'ਤੇ ਸੰਕੇਤ ਹਨ। ਕੁਝ ਪਰਵ ਵਿਸ਼ੇਸ਼ ਸਮੇਂ ਜਾਂ ਖੇਤਰੀ ਪਰੰਪਰਾ ਕਰਕੇ ਇੱਕ ਦਿਨ ਅੱਗੇ-ਪਿੱਛੇ ਹੋ ਸਕਦੇ ਹਨ — ਸਥਾਨਕ ਪੰਚਾਂਗ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।"],
["Kshaya tithi — not present at sunrise, present in the evening","क्षय तिथि — सूर्योदय पर नहीं, सन्ध्या में है","क्षयतिथिः — सूर्योदये नास्ति, सन्ध्यायाम् अस्ति","क्षय तिथी — सूर्योदयाला नाही, संध्याकाळी आहे","ক্ষয় তিথি — সূর্যোদয়ে নেই, সন্ধ্যায় আছে","க்ஷய திதி — சூரிய உதயத்தில் இல்லை, மாலையில் உள்ளது","క్షయ తిథి — సూర్యోదయంలో లేదు, సాయంత్రం ఉంది","ક્ષય તિથિ — સૂર્યોદયે નથી, સંધ્યાએ છે","ಕ್ಷಯ ತಿಥಿ — ಸೂರ್ಯೋದಯದಲ್ಲಿ ಇಲ್ಲ, ಸಂಜೆ ಇದೆ","ക്ഷയ തിഥി — സൂര്യോദയത്തിൽ ഇല്ല, വൈകുന്നേരം ഉണ്ട്","ਖਯ ਤਿਥੀ — ਸੂਰਜ ਚੜ੍ਹਨ ਵੇਲੇ ਨਹੀਂ, ਸ਼ਾਮ ਨੂੰ ਹੈ"],
["Vriddhi — tithi at two sunrises","वृद्धि — दो सूर्योदयों पर तिथि","वृद्धिः — द्वयोः सूर्योदययोः तिथिः","वृद्धी — दोन सूर्योदयांना तिथी","বৃদ্ধি — দুই সূর্যোদয়ে তিথি","விருத்தி — இரு சூரிய உதயங்களில் திதி","వృద్ధి — రెండు సూర్యోదయాలలో తిథి","વૃદ્ધિ — બે સૂર્યોદયે તિથિ","ವೃದ್ಧಿ — ಎರಡು ಸೂರ್ಯೋದಯಗಳಲ್ಲಿ ತಿಥಿ","വൃദ്ധി — രണ്ട് സൂര്യോദയങ്ങളിൽ തിഥി","ਵ੍ਰਿਧੀ — ਦੋ ਸੂਰਜ ਚੜ੍ਹਨ ਵੇਲੇ ਤਿਥੀ"],
["Filter by section","खण्ड के अनुसार छाँटें","खण्डेन छानयतु","विभागानुसार गाळा","বিভাগ অনুযায়ী ছাঁকুন","பிரிவால் வடிகட்டவும்","విభాగం ప్రకారం వడపోయండి","વિભાગ પ્રમાણે ગાળો","ವಿಭಾಗದ ಪ್ರಕಾರ ಶೋಧಿಸಿ","വിഭാഗം അനുസരിച്ച് അരിക്കുക","ਖੰਡ ਅਨੁਸਾਰ ਛਾਂਟੋ"],
["All sections","सभी खण्ड","सर्वे खण्डाः","सर्व विभाग","সব বিভাগ","அனைத்துப் பிரிவுகளும்","అన్ని విభాగాలు","બધા વિભાગો","ಎಲ್ಲಾ ವಿಭಾಗಗಳು","എല്ലാ വിഭാഗങ്ങളും","ਸਾਰੇ ਖੰਡ"],
["Filter by language","भाषा के अनुसार छाँटें","भाषया छानयतु","भाषेनुसार गाळा","ভাষা অনুযায়ী ছাঁকুন","மொழியால் வடிகட்டவும்","భాష ప్రకారం వడపోయండి","ભાષા પ્રમાણે ગાળો","ಭಾಷೆಯ ಪ್ರಕಾರ ಶೋಧಿಸಿ","ഭാഷ അനുസരിച്ച് അരിക്കുക","ਭਾਸ਼ਾ ਅਨੁਸਾਰ ਛਾਂਟੋ"],
["All languages","सभी भाषाएँ","सर्वाः भाषाः","सर्व भाषा","সব ভাষা","எல்லா மொழிகளும்","అన్ని భాషలు","બધી ભાષાઓ","ಎಲ್ಲಾ ಭಾಷೆಗಳು","എല്ലാ ഭാഷകളും","ਸਾਰੀਆਂ ਭਾਸ਼ਾਵਾਂ"],
["Sanskrit text","संस्कृत पाठ","संस्कृतपाठः","संस्कृत पाठ","সংস্কৃত পাঠ","சமஸ்கிருத உரை","సంస్కృత పాఠం","સંસ્કૃત પાઠ","ಸಂಸ್ಕೃತ ಪಾಠ","സംസ്കൃത പാഠം","ਸੰਸਕ੍ਰਿਤ ਪਾਠ"],
["Hindi","हिन्दी","हिन्दी","हिंदी","হিন্দি","இந்தி","హిందీ","હિન્દી","ಹಿಂದಿ","ഹിന്ദി","ਹਿੰਦੀ"],
["English","English","आङ्ग्लभाषा","इंग्रजी","ইংরেজি","ஆங்கிலம்","ఇంగ్లీష్","અંગ્રેજી","ಇಂಗ್ಲಿಷ್","ഇംഗ്ലീഷ്","ਅੰਗਰੇਜ਼ੀ"],
["11-language narration and interface","11 भाषाओं में वाचन व इंटरफ़ेस","एकादशभाषासु वाचनं फलकं च","11 भाषांत वाचन व इंटरफेस","11 ভাষায় পাঠ ও ইন্টারফেস","11 மொழிகளில் வாசிப்பும் இடைமுகமும்","11 భాషల్లో వాచనం మరియు ఇంటర్‌ఫేస్","11 ભાષાઓમાં વાચન અને ઇન્ટરફેસ","11 ಭಾಷೆಗಳಲ್ಲಿ ವಾಚನ ಮತ್ತು ಇಂಟರ್ಫೇಸ್","11 ഭാഷകളിൽ വായനയും ഇന്റർഫേസും","11 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਵਾਚਨ ਅਤੇ ਇੰਟਰਫੇਸ"],
["Filter by level","स्तर के अनुसार छाँटें","स्तरेण छानयतु","पातळीनुसार गाळा","স্তর অনুযায়ী ছাঁকুন","நிலையால் வடிகட்டவும்","స్థాయి ప్రకారం వడపోయండి","સ્તર પ્રમાણે ગાળો","ಮಟ್ಟದ ಪ್ರಕಾರ ಶೋಧಿಸಿ","നില അനുസരിച്ച് അരിക്കുക","ਪੱਧਰ ਅਨੁਸਾਰ ਛਾਂਟੋ"],
["All levels","सभी स्तर","सर्वे स्तराः","सर्व पातळ्या","সব স্তর","எல்லா நிலைகளும்","అన్ని స్థాయిలు","બધા સ્તર","ಎಲ್ಲಾ ಮಟ್ಟಗಳು","എല്ലാ നിലകളും","ਸਾਰੇ ਪੱਧਰ"],
["Beginner","प्रारंभिक","प्रारम्भिकः","प्रारंभिक","প্রাথমিক","தொடக்க நிலை","ప్రారంభ స్థాయి","પ્રારંભિક","ಆರಂಭಿಕ","തുടക്കം","ਸ਼ੁਰੂਆਤੀ"],
["Intermediate","मध्यम","माध्यमिकः","मध्यम","মধ্যম","இடைநிலை","మధ్యస్థాయి","મધ્યમ","ಮಧ್ಯಮ","ഇടത്തരം","ਮੱਧਮ"],
["Advanced","उन्नत","उन्नतः","प्रगत","উন্নত","மேம்பட்ட நிலை","ఉన్నత స్థాయి","ઉન્નત","ಮುಂದುವರಿದ","വിപുലം","ਉੱਨਤ"],
["Filter by duration","अवधि के अनुसार छाँटें","कालावध्या छानयतु","कालावधीनुसार गाळा","সময় অনুযায়ী ছাঁকুন","கால அளவால் வடிகட்டவும்","వ్యవధి ప్రకారం వడపోయండి","અવધિ પ્રમાણે ગાળો","ಅವಧಿಯ ಪ್ರಕಾರ ಶೋಧಿಸಿ","ദൈർഘ്യം അനുസരിച്ച് അരിക്കുക","ਮਿਆਦ ਅਨੁਸਾਰ ਛਾਂਟੋ"],
["Any duration","कोई भी अवधि","कापि कालावधिः","कोणताही कालावधी","যেকোনো সময়","எந்த கால அளவும்","ఏ వ్యవధి అయినా","કોઈપણ અવધિ","ಯಾವುದೇ ಅವಧಿ","ഏത് ദൈർഘ്യവും","ਕੋਈ ਵੀ ਮਿਆਦ"],
["Under 10 minutes","10 मिनट से कम","दशनिमेषेभ्यः न्यूनम्","10 मिनिटांपेक्षा कमी","10 মিনিটের কম","10 நிமிடங்களுக்குக் குறைவு","10 నిమిషాల లోపు","10 મિનિટથી ઓછું","10 ನಿಮಿಷಗಳಿಗಿಂತ ಕಡಿಮೆ","10 മിനിറ്റിൽ താഴെ","10 ਮਿੰਟ ਤੋਂ ਘੱਟ"],
["10 to 30 minutes","10 से 30 मिनट","दशतः त्रिंशन्निमेषाः","10 ते 30 मिनिटे","10 থেকে 30 মিনিট","10 முதல் 30 நிமிடங்கள்","10 నుండి 30 నిమిషాలు","10 થી 30 મિનિટ","10 ರಿಂದ 30 ನಿಮಿಷಗಳು","10 മുതൽ 30 മിനിറ്റ്","10 ਤੋਂ 30 ਮਿੰਟ"],
["Over 30 minutes","30 मिनट से अधिक","त्रिंशन्निमेषेभ्यः अधिकम्","30 मिनिटांपेक्षा जास्त","30 মিনিটের বেশি","30 நிமிடங்களுக்கு மேல்","30 నిమిషాల పైన","30 મિનિટથી વધુ","30 ನಿಮಿಷಗಳಿಗಿಂತ ಹೆಚ್ಚು","30 മിനിറ്റിൽ കൂടുതൽ","30 ਮਿੰਟ ਤੋਂ ਵੱਧ"],
["Duration applies to lectures, courses and yoga practices; other results hide while a duration filter is on.","अवधि व्याख्यान, कोर्स व योग अभ्यास पर लागू है; अवधि फ़िल्टर चालू रहने पर अन्य परिणाम छिप जाते हैं।","कालावधिः व्याख्यानेषु पाठ्यक्रमेषु योगाभ्यासेषु च; कालावधिच्छानने सति अन्ये परिणामाः तिरोभवन्ति।","कालावधी व्याख्याने, अभ्यासक्रम व योग अभ्यासांना लागू; कालावधी गाळणी चालू असताना इतर निकाल लपतात.","সময় বক্তৃতা, কোর্স ও যোগ অভ্যাসে প্রযোজ্য; সময়ের ছাঁকনি চালু থাকলে অন্য ফলাফল লুকিয়ে যায়।","கால அளவு சொற்பொழிவுகள், பாடநெறிகள், யோகப் பயிற்சிகளுக்கு பொருந்தும்; கால வடிகட்டி இயங்கும்போது மற்ற முடிவுகள் மறையும்.","వ్యవధి ఉపన్యాసాలు, కోర్సులు, యోగా అభ్యాసాలకు వర్తిస్తుంది; వ్యవధి వడపోత ఉన్నప్పుడు ఇతర ఫలితాలు దాగుతాయి.","અવધિ વ્યાખ્યાનો, અભ્યાસક્રમો અને યોગ અભ્યાસોને લાગુ પડે છે; અવધિ ગાળણી ચાલુ હોય ત્યારે અન્ય પરિણામો છુપાય છે.","ಅವಧಿ ಉಪನ್ಯಾಸಗಳು, ಪಠ್ಯಕ್ರಮಗಳು ಮತ್ತು ಯೋಗ ಅಭ್ಯಾಸಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ; ಅವಧಿ ಶೋಧಕ ಇದ್ದಾಗ ಇತರ ಫಲಿತಾಂಶಗಳು ಮರೆಯಾಗುತ್ತವೆ.","ദൈർഘ്യം പ്രഭാഷണങ്ങൾ, കോഴ്സുകൾ, യോഗ പരിശീലനങ്ങൾ എന്നിവയ്ക്ക് ബാധകം; ദൈർഘ്യ അരിപ്പ് ഉള്ളപ്പോൾ മറ്റ് ഫലങ്ങൾ മറയുന്നു.","ਮਿਆਦ ਵਿਆਖਿਆਨਾਂ, ਕੋਰਸਾਂ ਅਤੇ ਯੋਗ ਅਭਿਆਸਾਂ 'ਤੇ ਲਾਗੂ ਹੈ; ਮਿਆਦ ਛਾਂਟੀ ਚਾਲੂ ਰਹਿਣ 'ਤੇ ਹੋਰ ਨਤੀਜੇ ਲੁਕ ਜਾਂਦੇ ਹਨ।"],
["Clear all filters","सभी फ़िल्टर साफ़ करें","सर्वाणि छाननानि दूरीकरोतु","सर्व गाळण्या साफ करा","সব ছাঁকনি পরিষ্কার করুন","எல்லா வடிகட்டிகளையும் அழிக்கவும்","అన్ని వడపోతలు తొలగించండి","બધી ગાળણીઓ સાફ કરો","ಎಲ್ಲಾ ಶೋಧಕಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ","എല്ലാ അരിപ്പുകളും മായ്ക്കുക","ਸਾਰੀਆਂ ਛਾਂਟੀਆਂ ਸਾਫ਼ ਕਰੋ"],
["Acharya Parichay","आचार्य परिचय","आचार्यपरिचयः","आचार्य परिचय","আচার্য পরিচয়","ஆசார்ய அறிமுகம்","ఆచార్య పరిచయం","આચાર્ય પરિચય","ಆಚಾರ್ಯ ಪರಿಚಯ","ആചാര്യ പരിചയം","ਆਚਾਰਿਆ ਪਰਿਚਯ"],
["No invented face or rating here. Guidance comes from the Gurukul's recorded lessons and the source granthas linked in each lesson.","यहाँ कोई बनावटी चेहरा या रेटिंग नहीं है। मार्गदर्शन गुरुकुल के रिकॉर्ड किए गए पाठों और हर पाठ से जुड़े मूल ग्रन्थों से आता है।","अत्र कल्पितं मुखं मूल्याङ्कनं वा नास्ति। मार्गदर्शनं गुरुकुलस्य अभिलिखितपाठेभ्यः प्रत्येकपाठे सम्बद्धमूलग्रन्थेभ्यश्च आगच्छति।","येथे बनावट चेहरा किंवा रेटिंग नाही. मार्गदर्शन गुरुकुलाच्या ध्वनिमुद्रित पाठांतून आणि प्रत्येक पाठाशी जोडलेल्या मूळ ग्रंथांतून येते.","এখানে কোনো বানানো মুখ বা রেটিং নেই। নির্দেশনা গুরুকুলের রেকর্ড করা পাঠ ও প্রতিটি পাঠে যুক্ত মূল গ্রন্থ থেকে আসে।","இங்கு கற்பனை முகமோ மதிப்பீடோ இல்லை. வழிகாட்டுதல் குருகுலத்தின் பதிவு செய்த பாடங்களிலிருந்தும் ஒவ்வொரு பாடத்திலும் இணைந்த மூல நூல்களிலிருந்தும் வருகிறது.","ఇక్కడ కల్పిత ముఖం లేదా రేటింగ్ లేదు. మార్గదర్శనం గురుకులం రికార్డ్ చేసిన పాఠాల నుండి మరియు ప్రతి పాఠంలో లింక్ చేసిన మూల గ్రంథాల నుండి వస్తుంది.","અહીં બનાવટી ચહેરો કે રેટિંગ નથી. માર્ગદર્શન ગુરુકુળના રેકોર્ડ કરેલા પાઠો અને દરેક પાઠમાં જોડાયેલા મૂળ ગ્રંથોમાંથી આવે છે.","ಇಲ್ಲಿ ಕಲ್ಪಿತ ಮುಖ ಅಥವಾ ರೇಟಿಂಗ್ ಇಲ್ಲ. ಮಾರ್ಗದರ್ಶನ ಗುರುಕುಲದ ದಾಖಲಿತ ಪಾಠಗಳಿಂದ ಮತ್ತು ಪ್ರತಿ ಪಾಠದಲ್ಲಿ ಜೋಡಿಸಿದ ಮೂಲ ಗ್ರಂಥಗಳಿಂದ ಬರುತ್ತದೆ.","ഇവിടെ കെട്ടിച്ചമച്ച മുഖമോ റേറ്റിങ്ങോ ഇല്ല. മാർഗനിർദേശം ഗുരുകുലത്തിന്റെ റെക്കോർഡ് ചെയ്ത പാഠങ്ങളിൽ നിന്നും ഓരോ പാഠത്തിലും ബന്ധിപ്പിച്ച മൂലഗ്രന്ഥങ്ങളിൽ നിന്നും വരുന്നു.","ਇੱਥੇ ਕੋਈ ਬਣਾਵਟੀ ਚਿਹਰਾ ਜਾਂ ਰੇਟਿੰਗ ਨਹੀਂ ਹੈ। ਮਾਰਗਦਰਸ਼ਨ ਗੁਰੂਕੁਲ ਦੇ ਰਿਕਾਰਡ ਕੀਤੇ ਪਾਠਾਂ ਅਤੇ ਹਰ ਪਾਠ ਨਾਲ ਜੁੜੇ ਮੂਲ ਗ੍ਰੰਥਾਂ ਤੋਂ ਆਉਂਦਾ ਹੈ।"],
["Study in order, read the linked grantha, write your questions in the notes for this visit, and then take the quiz.","क्रम से पढ़ें, जुड़ा ग्रन्थ खोलें, अपने प्रश्न इस यात्रा के नोट्स में लिखें, फिर प्रश्नोत्तरी दें।","क्रमेण पठतु, सम्बद्धग्रन्थं उद्घाटयतु, प्रश्नान् अस्याः यात्रायाः टिप्पणीषु लिखतु, ततः प्रश्नोत्तरं करोतु।","क्रमाने शिका, जोडलेला ग्रंथ वाचा, प्रश्न या भेटीच्या नोट्समध्ये लिहा, मग प्रश्नमंजुषा द्या.","ক্রমে পড়ুন, যুক্ত গ্রন্থ পড়ুন, প্রশ্ন এই ভ্রমণের নোটে লিখুন, তারপর কুইজ দিন।","வரிசையாகப் படியுங்கள், இணைந்த நூலைப் படியுங்கள், கேள்விகளை இந்த வருகையின் குறிப்புகளில் எழுதுங்கள், பின் வினாடி வினா எழுதுங்கள்.","క్రమంలో చదవండి, లింక్ చేసిన గ్రంథం చదవండి, ప్రశ్నలు ఈ సందర్శన నోట్స్‌లో రాయండి, తర్వాత క్విజ్ రాయండి.","ક્રમમાં ભણો, જોડાયેલો ગ્રંથ વાંચો, પ્રશ્નો આ મુલાકાતની નોંધોમાં લખો, પછી ક્વિઝ આપો.","ಕ್ರಮವಾಗಿ ಓದಿ, ಜೋಡಿಸಿದ ಗ್ರಂಥ ಓದಿ, ಪ್ರಶ್ನೆಗಳನ್ನು ಈ ಭೇಟಿಯ ಟಿಪ್ಪಣಿಗಳಲ್ಲಿ ಬರೆಯಿರಿ, ನಂತರ ರಸಪ್ರಶ್ನೆ ಬರೆಯಿರಿ.","ക്രമത്തിൽ പഠിക്കുക, ബന്ധിപ്പിച്ച ഗ്രന്ഥം വായിക്കുക, ചോദ്യങ്ങൾ ഈ സന്ദർശനത്തിന്റെ കുറിപ്പുകളിൽ എഴുതുക, പിന്നെ ക്വിസ് എഴുതുക.","ਕ੍ਰਮ ਨਾਲ ਪੜ੍ਹੋ, ਜੁੜਿਆ ਗ੍ਰੰਥ ਪੜ੍ਹੋ, ਸਵਾਲ ਇਸ ਮੁਲਾਕਾਤ ਦੇ ਨੋਟਸ ਵਿੱਚ ਲਿਖੋ, ਫਿਰ ਕਵਿਜ਼ ਦਿਓ।"],
["For practice-based subjects, learn advanced steps in person from a qualified teacher; here, study gently and safely.","अभ्यास-आधारित विषयों में उन्नत चरण योग्य शिक्षक से प्रत्यक्ष सीखें; यहाँ सौम्यता व सुरक्षा से अध्ययन करें।","अभ्यासाधारितविषयेषु उन्नतसोपानानि योग्यशिक्षकात् प्रत्यक्षं शिक्षताम्; अत्र सौम्यतया सुरक्षया च अध्ययनं करोतु।","अभ्यासाधारित विषयांत प्रगत पायऱ्या पात्र शिक्षकाकडून प्रत्यक्ष शिका; येथे सौम्यपणे व सुरक्षितपणे अभ्यास करा.","অভ্যাস-ভিত্তিক বিষয়ে উন্নত ধাপ যোগ্য শিক্ষকের কাছে সরাসরি শিখুন; এখানে কোমল ও নিরাপদভাবে অধ্যয়ন করুন।","பயிற்சி சார்ந்த பாடங்களில் மேம்பட்ட நிலைகளைத் தகுதியான ஆசிரியரிடம் நேரில் கற்கவும்; இங்கு மென்மையாகவும் பாதுகாப்பாகவும் படிக்கவும்.","అభ్యాసాధారిత విషయాల్లో ఉన్నత దశలను అర్హత గల ఉపాధ్యాయుని వద్ద నేరుగా నేర్చుకోండి; ఇక్కడ సౌమ్యంగా, సురక్షితంగా చదవండి.","અભ્યાસ-આધારિત વિષયોમાં ઉન્નત પગલાં લાયક શિક્ષક પાસેથી પ્રત્યક્ષ શીખો; અહીં સૌમ્યતા અને સુરક્ષાથી અભ્યાસ કરો.","ಅಭ್ಯಾಸಾಧಾರಿತ ವಿಷಯಗಳಲ್ಲಿ ಮುಂದುವರಿದ ಹಂತಗಳನ್ನು ಅರ್ಹ ಶಿಕ್ಷಕರಿಂದ ನೇರವಾಗಿ ಕಲಿಯಿರಿ; ಇಲ್ಲಿ ಸೌಮ್ಯವಾಗಿ, ಸುರಕ್ಷಿತವಾಗಿ ಅಧ್ಯಯನ ಮಾಡಿ.","പരിശീലനാധിഷ്ഠിത വിഷയങ്ങളിൽ വിപുല ഘട്ടങ്ങൾ യോഗ്യനായ അധ്യാപകനിൽ നിന്ന് നേരിട്ട് പഠിക്കുക; ഇവിടെ സൗമ്യമായും സുരക്ഷിതമായും പഠിക്കുക.","ਅਭਿਆਸ-ਅਧਾਰਿਤ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਉੱਨਤ ਪੜਾਅ ਯੋਗ ਅਧਿਆਪਕ ਤੋਂ ਸਿੱਧੇ ਸਿੱਖੋ; ਇੱਥੇ ਸੌਮਤਾ ਅਤੇ ਸੁਰੱਖਿਆ ਨਾਲ ਅਧਿਐਨ ਕਰੋ।"],
["Buy","खरीदें","क्रीणातु","खरेदी करा","কিনুন","வாங்கவும்","కొనండి","ખરીદો","ಖರೀದಿಸಿ","വാങ്ങുക","ਖਰੀਦੋ"],
["Sample catalogue for reading only: prices and ratings are indicative samples, with no discount claim. No orders are taken and no payment is asked for anywhere in the Gurukul — the cart is just a list for this visit.","केवल पढ़ने हेतु नमूना सूची: मूल्य व रेटिंग सांकेतिक नमूने हैं, छूट का कोई दावा नहीं। गुरुकुल में कहीं कोई ऑर्डर नहीं लिया जाता और कोई भुगतान नहीं माँगा जाता — कार्ट केवल इस यात्रा की सूची है।","केवलं पठनार्थं नमूनासूची: मूल्यानि मूल्याङ्कनानि च साङ्केतिकनमूनानि, छूटदावा नास्ति। गुरुकुले कुत्रापि आदेशः न गृह्यते, भुगतानं न याच्यते — क्रयसूची केवलम् अस्याः यात्रायाः सूची।","फक्त वाचनासाठी नमुना यादी: किंमती व रेटिंग सांकेतिक नमुने आहेत, सवलतीचा दावा नाही. गुरुकुलात कुठेही ऑर्डर घेतली जात नाही व पैसे मागितले जात नाहीत — कार्ट फक्त या भेटीची यादी आहे.","শুধু পড়ার জন্য নমুনা তালিকা: দাম ও রেটিং নির্দেশক নমুনা, ছাড়ের কোনো দাবি নেই। গুরুকুলে কোথাও অর্ডার নেওয়া হয় না, অর্থও চাওয়া হয় না — কার্ট শুধু এই ভ্রমণের তালিকা।","படிப்பதற்கான மாதிரி பட்டியல் மட்டும்: விலைகளும் மதிப்பீடுகளும் குறியீட்டு மாதிரிகள், தள்ளுபடி கோரிக்கை இல்லை. குருகுலத்தில் எங்கும் ஆர்டர் எடுக்கப்படுவதில்லை, பணமும் கேட்கப்படுவதில்லை — வண்டி இந்த வருகைக்கான பட்டியல் மட்டுமே.","చదవడానికి మాత్రమే నమూనా జాబితా: ధరలు, రేటింగ్‌లు సూచిక నమూనాలు, తగ్గింపు వాదన లేదు. గురుకులంలో ఎక్కడా ఆర్డర్ తీసుకోరు, చెల్లింపు అడగరు — కార్ట్ ఈ సందర్శన జాబితా మాత్రమే.","માત્ર વાંચવા માટે નમૂના યાદી: કિંમતો અને રેટિંગ સાંકેતિક નમૂના છે, છૂટનો દાવો નથી. ગુરુકુળમાં ક્યાંય ઓર્ડર લેવાતો નથી, ચુકવણી મંગાતી નથી — કાર્ટ માત્ર આ મુલાકાતની યાદી છે.","ಓದುವುದಕ್ಕಾಗಿ ಮಾತ್ರ ಮಾದರಿ ಪಟ್ಟಿ: ಬೆಲೆಗಳು ಮತ್ತು ರೇಟಿಂಗ್‌ಗಳು ಸೂಚಕ ಮಾದರಿಗಳು, ರಿಯಾಯಿತಿ ವಾದ ಇಲ್ಲ. ಗುರುಕುಲದಲ್ಲಿ ಎಲ್ಲೂ ಆದೇಶ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ, ಪಾವತಿ ಕೇಳುವುದಿಲ್ಲ — ಕಾರ್ಟ್ ಈ ಭೇಟಿಯ ಪಟ್ಟಿ ಮಾತ್ರ.","വായനയ്ക്ക് മാത്രമുള്ള മാതൃകാ പട്ടിക: വിലകളും റേറ്റിങ്ങുകളും സൂചക മാതൃകകൾ, കിഴിവ് അവകാശവാദമില്ല. ഗുരുകുലത്തിൽ എവിടെയും ഓർഡർ എടുക്കുന്നില്ല, പണം ചോദിക്കുന്നില്ല — കാർട്ട് ഈ സന്ദർശനത്തിന്റെ പട്ടിക മാത്രം.","ਸਿਰਫ਼ ਪੜ੍ਹਨ ਲਈ ਨਮੂਨਾ ਸੂਚੀ: ਕੀਮਤਾਂ ਅਤੇ ਰੇਟਿੰਗ ਸੰਕੇਤਕ ਨਮੂਨੇ ਹਨ, ਛੂਟ ਦਾ ਕੋਈ ਦਾਅਵਾ ਨਹੀਂ। ਗੁਰੂਕੁਲ ਵਿੱਚ ਕਿਤੇ ਕੋਈ ਆਰਡਰ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ, ਭੁਗਤਾਨ ਨਹੀਂ ਮੰਗਿਆ ਜਾਂਦਾ — ਕਾਰਟ ਸਿਰਫ਼ ਇਸ ਮੁਲਾਕਾਤ ਦੀ ਸੂਚੀ ਹੈ।"],
["Ekadashi","एकादशी","एकादशी","एकादशी","একাদশী","ஏகாதசி","ఏకాదశి","એકાદશી","ಏಕಾದಶಿ","ഏകാദശി","ਇਕਾਦਸ਼ੀ"],
["Purnima","पूर्णिमा","पूर्णिमा","पौर्णिमा","পূর্ণিমা","பௌர்ணமி","పౌర్ణమి","પૂનમ","ಹುಣ್ಣಿಮೆ","പൗർണമി","ਪੂਰਨਮਾਸ਼ੀ"],
["Amavasya","अमावस्या","अमावस्या","अमावस्या","অমাবস্যা","அமாவாசை","అమావాస్య","અમાસ","ಅಮಾವಾಸ್ಯೆ","അമാവാസി","ਅਮਾਵਸਿਆ"],
["Pradosh","प्रदोष","प्रदोषः","प्रदोष","প্রদোষ","பிரதோஷம்","ప్రదోషం","પ્રદોષ","ಪ್ರದೋಷ","പ്രദോഷം","ਪ੍ਰਦੋਸ਼"],
["Sankashti Chaturthi","संकष्टी चतुर्थी","सङ्कष्टिचतुर्थी","संकष्टी चतुर्थी","সংকষ্টি চতুর্থী","சங்கடஹர சதுர்த்தி","సంకష్టి చతుర్థి","સંકષ્ટી ચતુર્થી","ಸಂಕಷ್ಟಿ ಚತುರ್ಥಿ","സങ്കഷ്ടി ചതുർഥി","ਸੰਕਸ਼ਟੀ ਚਤੁਰਥੀ"],
["Masik Shivaratri","मासिक शिवरात्रि","मासिकशिवरात्रिः","मासिक शिवरात्र","মাসিক শিবরাত্রি","மாத சிவராத்திரி","మాసిక శివరాత్రి","માસિક શિવરાત્રિ","ಮಾಸಿಕ ಶಿವರಾತ್ರಿ","മാസിക ശിവരാത്രി","ਮਾਸਿਕ ਸ਼ਿਵਰਾਤਰੀ"],
["Vinayaka Chaturthi","विनायक चतुर्थी","विनायकचतुर्थी","विनायक चतुर्थी","বিনায়ক চতুর্থী","விநாயக சதுர்த்தி","వినాయక చతుర్థి","વિનાયક ચતુર્થી","ವಿನಾಯಕ ಚತುರ್ಥಿ","വിനായക ചതുർഥി","ਵਿਨਾਇਕ ਚਤੁਰਥੀ"],
["Masik Durgashtami","मासिक दुर्गाष्टमी","मासिकदुर्गाष्टमी","मासिक दुर्गाष्टमी","মাসিক দুর্গাষ্টমী","மாத துர்காஷ்டமி","మాసిక దుర్గాష్టమి","માસિક દુર્ગાષ્ટમી","ಮಾಸಿಕ ದುರ್ಗಾಷ್ಟಮಿ","മാസിക ദുർഗാഷ്ടമി","ਮਾਸਿਕ ਦੁਰਗਾਸ਼ਟਮੀ"]
];
if(window.__dgUI){TR.forEach(function(row){CODES.forEach(function(code,i){
 if(code==="hi")return;
 window.__dgUI[code]=window.__dgUI[code]||{};
 window.__dgUI[code][row[0]]=row[i+1];
});});}
function hi(){return typeof lang!=="undefined"&&lang==="hi"}
function T(en,hiText){if(hi())return hiText;return (typeof dgUIT==="function"&&dgUIT(en))||en}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
var BCP={en:"en-IN",hi:"hi-IN",sa:"sa-IN",mr:"mr-IN",bn:"bn-IN",ta:"ta-IN",te:"te-IN",gu:"gu-IN",kn:"kn-IN",ml:"ml-IN",pa:"pa-IN"};
function bcp(){return BCP[typeof lang!=="undefined"?lang:"en"]||"en-IN"}
function rev(x){x=x%360;return x<0?x+360:x}
function sind(x){return Math.sin(x*Math.PI/180)}
function cosd(x){return Math.cos(x*Math.PI/180)}
function atan2d(y,x){return Math.atan2(y,x)*180/Math.PI}
function sunLon(d){
 var w=282.9404+4.70935e-5*d,e=0.016709-1.151e-9*d,M=rev(356.0470+0.9856002585*d),E=M,i;
 for(i=0;i<6;i++)E=E-(E-(e*180/Math.PI)*sind(E)-M)/(1-e*cosd(E));
 var xv=cosd(E)-e,yv=Math.sqrt(1-e*e)*sind(E);
 return {lon:rev(atan2d(yv,xv)+w),M:M,w:w};
}
function moonLon(d){
 var N=125.1228-0.0529538083*d,inc=5.1454,w=318.0634+0.1643573223*d,a=60.2666,e=0.054900,M=rev(115.3654+13.0649929509*d),E=M,i;
 for(i=0;i<8;i++)E=E-(E-(e*180/Math.PI)*sind(E)-M)/(1-e*cosd(E));
 var xv=a*(cosd(E)-e),yv=a*(Math.sqrt(1-e*e)*sind(E));
 var v=atan2d(yv,xv),r=Math.sqrt(xv*xv+yv*yv);
 var xh=r*(cosd(N)*cosd(v+w)-sind(N)*sind(v+w)*cosd(inc));
 var yh=r*(sind(N)*cosd(v+w)+cosd(N)*sind(v+w)*cosd(inc));
 var lon=atan2d(yh,xh),sun=sunLon(d);
 var Lm=rev(N+w+M),Ls=rev(sun.M+sun.w),D=rev(Lm-Ls),F=rev(Lm-N),Ms=sun.M,Mm=M;
 lon+=(-1.274*sind(Mm-2*D)+0.658*sind(2*D)-0.186*sind(Ms)-0.059*sind(2*Mm-2*D)
  -0.057*sind(Mm-2*D+Ms)+0.053*sind(Mm+2*D)+0.046*sind(2*D-Ms)+0.041*sind(Mm-Ms)
  -0.035*sind(D)-0.031*sind(Mm+Ms)-0.015*sind(2*F-2*D)+0.011*sind(Mm-4*D));
 return rev(lon);
}
function elongMs(ms){
 var d=ms/86400000+2440587.5-2451543.5;
 return rev(moonLon(d)-sunLon(d).lon);
}
function crossingMs(target,approxMs){
 var lo=approxMs-3*86400000,hi=approxMs+3*86400000,i,mid;
 function val(t){var e=elongMs(t)-target;while(e>180)e-=360;while(e<-180)e+=360;return e}
 for(i=0;i<52;i++){mid=(lo+hi)/2;if(val(mid)<0)lo=mid;else hi=mid}
 return hi;
}
function sunriseMs(y,m,d){
 var lat=28.6139,lon=77.2090;
 var doy=Math.floor((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/86400000);
 var gamma=2*Math.PI/365*(doy-1-0.25);
 var eq=229.18*(0.000075+0.001868*Math.cos(gamma)-0.032077*Math.sin(gamma)-0.014615*Math.cos(2*gamma)-0.040849*Math.sin(2*gamma));
 var decl=0.006918-0.399912*Math.cos(gamma)+0.070257*Math.sin(gamma)-0.006758*Math.cos(2*gamma)+0.000907*Math.sin(2*gamma)-0.002697*Math.cos(3*gamma)+0.00148*Math.sin(3*gamma);
 var ha=Math.acos(Math.cos(90.833*Math.PI/180)/(Math.cos(lat*Math.PI/180)*Math.cos(decl))-Math.tan(lat*Math.PI/180)*Math.tan(decl))*180/Math.PI;
 var utcMin=720-4*(lon+ha)-eq;
 return Date.UTC(y,m-1,d)+utcMin*60000;
}
var TITHI=[["Pratipada","प्रतिपदा"],["Dwitiya","द्वितीया"],["Tritiya","तृतीया"],["Chaturthi","चतुर्थी"],["Panchami","पञ्चमी"],["Shashthi","षष्ठी"],["Saptami","सप्तमी"],["Ashtami","अष्टमी"],["Navami","नवमी"],["Dashami","दशमी"],["Ekadashi","एकादशी"],["Dwadashi","द्वादशी"],["Trayodashi","त्रयोदशी"],["Chaturdashi","चतुर्दशी"],["Purnima","पूर्णिमा"]];
var MASA=[["Chaitra","चैत्र"],["Vaishakha","वैशाख"],["Jyeshtha","ज्येष्ठ"],["Ashadha","आषाढ़"],["Shravana","श्रावण"],["Bhadrapada","भाद्रपद"],["Ashwin","आश्विन"],["Kartika","कार्तिक"],["Margashirsha","मार्गशीर्ष"],["Pausha","पौष"],["Magha","माघ"],["Phalguna","फाल्गुन"]];
var EKADASHI=[
 {S:["Kamada","कामदा"],K:["Papmochani","पापमोचनी"]},
 {S:["Mohini","मोहिनी"],K:["Varuthini","वरुथिनी"]},
 {S:["Nirjala","निर्जला"],K:["Apara","अपरा"]},
 {S:["Devshayani","देवशयनी"],K:["Yogini","योगिनी"]},
 {S:["Shravana Putrada","श्रावण पुत्रदा"],K:["Kamika","कामिका"]},
 {S:["Parivartini","परिवर्तिनी"],K:["Aja","अजा"]},
 {S:["Papankusha","पापांकुशा"],K:["Indira","इन्दिरा"]},
 {S:["Devutthana","देवोत्थान"],K:["Rama","रमा"]},
 {S:["Mokshada","मोक्षदा"],K:["Utpanna","उत्पन्ना"]},
 {S:["Pausha Putrada","पौष पुत्रदा"],K:["Saphala","सफला"]},
 {S:["Jaya","जया"],K:["Shattila","षट्तिला"]},
 {S:["Amalaki","आमलकी"],K:["Vijaya","विजया"]}];
var FEST={
 "0|S|1":[["Chaitra Navratri begins · Gudi Padwa · Ugadi","चैत्र नवरात्रि आरंभ · गुड़ी पड़वा · उगादी"],"m"],
 "0|S|9":[["Ram Navami","राम नवमी"],"m"],
 "0|S|15":[["Hanuman Jayanti · Chaitra Purnima","हनुमान जयंती · चैत्र पूर्णिमा"],"m"],
 "0|K|1":[["Holi","होली"],"s"],
 "1|S|3":[["Akshaya Tritiya","अक्षय तृतीया"],"m"],
 "1|S|15":[["Buddha Purnima","बुद्ध पूर्णिमा"],"e"],
 "2|S|10":[["Ganga Dussehra","गंगा दशहरा"],"m"],
 "2|S|15":[["Vat Purnima","वट पूर्णिमा"],"m"],
 "2|K|15":[["Vat Savitri","वट सावित्री"],"m"],
 "3|S|2":[["Rath Yatra","रथ यात्रा"],"m"],
 "3|S|15":[["Guru Purnima","गुरु पूर्णिमा"],"e"],
 "4|S|5":[["Nag Panchami","नाग पञ्चमी"],"m"],
 "4|S|15":[["Raksha Bandhan","रक्षा बंधन"],"m"],
 "5|K|8":[["Krishna Janmashtami","कृष्ण जन्माष्टमी"],"s"],
 "5|S|4":[["Ganesh Chaturthi","गणेश चतुर्थी"],"m"],
 "5|S|14":[["Anant Chaturdashi","अनंत चतुर्दशी"],"m"],
 "6|S|1":[["Sharad Navratri begins","शारदीय नवरात्रि आरंभ"],"m"],
 "6|S|8":[["Maha Ashtami","महा अष्टमी"],"m"],
 "6|S|9":[["Maha Navami","महा नवमी"],"m"],
 "6|S|10":[["Vijaya Dashami · Dussehra","विजयादशमी · दशहरा"],"e"],
 "6|S|15":[["Sharad Purnima","शरद पूर्णिमा"],"e"],
 "7|K|4":[["Karwa Chauth","करवा चौथ"],"e"],
 "7|K|13":[["Dhanteras","धनतेरस"],"e"],
 "7|K|14":[["Naraka Chaturdashi","नरक चतुर्दशी"],"s"],
 "7|K|15":[["Diwali · Deepawali","दीपावली"],"e"],
 "7|S|1":[["Govardhan Puja","गोवर्धन पूजा"],"m"],
 "7|S|2":[["Bhai Dooj","भाई दूज"],"m"],
 "7|S|15":[["Dev Deepawali · Kartika Purnima","देव दीपावली · कार्तिक पूर्णिमा"],"e"],
 "8|S|5":[["Vivah Panchami","विवाह पञ्चमी"],"m"],
 "8|S|11":[["Gita Jayanti","गीता जयंती"],"s"],
 "8|S|15":[["Dattatreya Jayanti · Margashirsha Purnima","दत्तात्रेय जयंती · मार्गशीर्ष पूर्णिमा"],"e"],
 "10|S|5":[["Vasant Panchami","वसंत पञ्चमी"],"m"],
 "10|S|7":[["Ratha Saptami","रथ सप्तमी"],"s"],
 "10|S|15":[["Maghi Purnima","माघी पूर्णिमा"],"e"],
 "11|K|14":[["Maha Shivaratri","महा शिवरात्रि"],"n"],
 "11|S|15":[["Holika Dahan","होलिका दहन"]]};
function ayanamsa(year){return 23.853+0.013969*(year-2000)}
function rashiAt(ms,year){
 var d=ms/86400000+2440587.5-2451543.5;
 return Math.floor(rev(sunLon(d).lon-ayanamsa(year))/30);
}
var infoCache={};
function parseKey(key){var p=key.split("-");return {y:+p[0],m:+p[1],d:+p[2]}}
function keyOf(y,m,d){return y+"-"+("0"+m).slice(-2)+"-"+("0"+d).slice(-2)}
function shiftKey(key,delta){
 var p=parseKey(key),t=new Date(Date.UTC(p.y,p.m-1,p.d+delta));
 return keyOf(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate());
}
function infoAtMs(ms,year){
 var e=elongMs(ms),idx=Math.floor(e/12);
 var approx=ms-(e/360)*29.530589*86400000;
 var nm=crossingMs(0,approx);
 var rashi=rashiAt(nm,year),amanta=(rashi+1)%12;
 var nm2=crossingMs(0,nm+29.530589*86400000);
 var adhika=rashiAt(nm2,year)===rashi;
 var paksha=idx<15?"S":"K";
 var purn=paksha==="S"?amanta:(amanta+1)%12;
 return {elong:e,idx:idx,paksha:paksha,tnum:idx%15+1,amanta:amanta,purn:purn,adhika:adhika};
}
function infoForDate(key){
 if(infoCache[key])return infoCache[key];
 var p=parseKey(key),sr=sunriseMs(p.y,p.m,p.d);
 var info=infoAtMs(sr,p.y);
 info.key=key;info.sunriseMs=sr;
 var target=(info.idx+1)*12;
 info.endMs=crossingMs(target%360,sr+((target-info.elong)/360)*29.530589*86400000);
 infoCache[key]=info;
 return info;
}
function nameOf(pair){return hi()?pair[1]:pair[0]}
function tithiName(info){
 if(info.paksha==="K"&&info.tnum===15)return hi()?"अमावस्या":"Amavasya";
 return nameOf(TITHI[info.tnum-1]);
}
function pakshaName(info){return info.paksha==="S"?T("Shukla Paksha","शुक्ल पक्ष"):T("Krishna Paksha","कृष्ण पक्ष")}
function masaName(info){
 var base=nameOf(MASA[info.purn]);
 if(info.adhika)return (hi()?"अधिक ":"Adhika ")+nameOf(MASA[info.amanta]);
 return base;
}
function fmtTime(ms){
 try{return new Date(ms).toLocaleTimeString(bcp(),{hour:"numeric",minute:"2-digit",timeZone:"Asia/Calcutta"})}catch(e){return ""}
}
function fmtDay(ms){
 try{return new Date(ms).toLocaleDateString(bcp(),{day:"numeric",month:"short",timeZone:"Asia/Calcutta"})}catch(e){return ""}
}
function istKeyOfMs(ms){
 try{return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Calcutta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(ms))}
 catch(e){return new Date(ms).toISOString().slice(0,10)}
}
function specialsFor(info,kala){
 var out=[],masa=info.purn,pak=info.paksha,n=info.tnum;
 kala=kala||"s";
 if(n===11&&kala==="s"){
  var ek=info.adhika?(pak==="S"?["Padmini","पद्मिनी"]:["Parama","परमा"]):EKADASHI[masa][pak];
  out.push(nameOf(ek)+" "+T("Ekadashi","एकादशी"));
 }
 if(!info.adhika){
  var fest=FEST[masa+"|"+pak+"|"+n];
  if(fest&&(fest[1]===kala||(fest[1]==="m"&&kala==="s")))out.push(nameOf(fest[0]));
  if(kala==="e"&&n===15&&pak==="S"&&!fest)out.push(masaName(info)+" "+T("Purnima","पूर्णिमा"));
  if(kala==="e"&&n===15&&pak==="K"&&!fest)out.push(masaName(info)+" "+T("Amavasya","अमावस्या"));
  if(kala==="s"){
   if(n===13)out.push(T("Pradosh","प्रदोष"));
   if(n===4&&pak==="K"&&masa!==7)out.push(T("Sankashti Chaturthi","संकष्टी चतुर्थी"));
   if(n===4&&pak==="S"&&masa!==5)out.push(T("Vinayaka Chaturthi","विनायक चतुर्थी"));
   if(n===14&&pak==="K"&&masa!==11&&masa!==7)out.push(T("Masik Shivaratri","मासिक शिवरात्रि"));
   if(n===8&&pak==="S"&&masa!==6)out.push(T("Masik Durgashtami","मासिक दुर्गाष्टमी"));
  }
 }else if(kala==="e"){
  if(n===15&&pak==="S")out.push(masaName(info)+" "+T("Purnima","पूर्णिमा"));
  if(n===15&&pak==="K")out.push(masaName(info)+" "+T("Amavasya","अमावस्या"));
 }
 return out;
}
function daySpecials(key){
 var info=infoForDate(key),p=parseKey(key),list=[];
 var next=infoForDate(shiftKey(key,1));
 var points=[
  ["s",info],
  ["m",infoAtMs(Date.UTC(p.y,p.m-1,p.d,6,30),p.y)],
  ["e",infoAtMs(Date.UTC(p.y,p.m-1,p.d,13,0),p.y)],
  ["n",infoAtMs(Date.UTC(p.y,p.m-1,p.d,18,30),p.y)]];
 points.forEach(function(pt){
  specialsFor(pt[1],pt[0]).forEach(function(name){
   if(list.some(function(x){return x.name===name}))return;
   var kshaya=pt[1].idx!==info.idx&&pt[1].idx!==next.idx;
   list.push({name:name,kshaya:kshaya,info:pt[1]});
  });
 });
 /* Ekadashi kshaya: begins after sunrise, ends before next sunrise. */
 var ev=points[2][1];
 if(ev.tnum===11&&ev.idx!==info.idx&&ev.idx!==next.idx){
  specialsFor(ev,"s").forEach(function(name){
   if(!list.some(function(x){return x.name===name}))list.push({name:name,kshaya:true,info:ev});
  });
 }
 return list;
}
window.dgTithiText=function(key){
 var info=infoForDate(key);
 var sp=daySpecials(key).map(function(x){return x.name});
 return T("Tithi of the day","आज की तिथि")+": "+masaName(info)+" · "+pakshaName(info)+" "+tithiName(info)
  +" ("+(info.paksha==="S"?"शुक्ल ":"कृष्ण ")+(info.paksha==="K"&&info.tnum===15?"अमावस्या":TITHI[info.tnum-1][1])+")"
  +(sp.length?" · "+sp.join(" · "):"")
  +" · "+T("Sunrise in Delhi","दिल्ली में सूर्योदय")+" "+fmtTime(info.sunriseMs)+" IST"
  +" · "+T("Tithi ends","तिथि समाप्त")+" "+fmtDay(info.endMs)+", "+fmtTime(info.endMs)+" IST";
};
window.dgTithiLineHTML=function(){
 var key=istKeyOfMs(Date.now()),info=infoForDate(key);
 var sp=daySpecials(key).map(function(x){return x.name});
 return '<p class="dgTithiLine" data-dg-tithi="1"><b>☀ '+esc(T("Tithi of the day","आज की तिथि"))+':</b> '
  +esc(masaName(info))+" · "+esc(pakshaName(info))+" "+esc(tithiName(info))
  +' <span data-no-translate>('+(info.paksha==="S"?"शुक्ल ":"कृष्ण ")+(info.paksha==="K"&&info.tnum===15?"अमावस्या":TITHI[info.tnum-1][1])+')</span>'
  +(sp.length?" · "+esc(sp.join(" · ")):"")
  +" · "+esc(T("Sunrise in Delhi","दिल्ली में सूर्योदय"))+" "+esc(fmtTime(info.sunriseMs))+" IST"
  +" · "+esc(T("Tithi ends","तिथि समाप्त"))+" "+esc(fmtTime(info.endMs))+" IST</p>";
};
window.dgPanchangaCardHTML=function(key){
 var info=infoForDate(key);
 var sp=daySpecials(key);
 return '<section class="dgPanchCard" aria-label="'+esc(T("Tithi of the day","आज की तिथि"))+'">'
  +'<span class="tag">☀ '+esc(T("Tithi of the day","आज की तिथि"))+'</span>'
  +'<p class="dgPanchMain"><b>'+esc(masaName(info))+'</b> · '+esc(pakshaName(info))+" <b>"+esc(tithiName(info))+'</b> '
  +'<span class="dev" data-no-translate>'+(info.paksha==="S"?"शुक्ल ":"कृष्ण ")+(info.paksha==="K"&&info.tnum===15?"अमावस्या":TITHI[info.tnum-1][1])+'</span></p>'
  +(sp.length?'<p><b>'+esc(sp.map(function(x){return x.name}).join(" · "))+'</b></p>':"")
  +'<p>'+esc(T("Purnimanta month","पूर्णिमान्त मास"))+": "+esc(masaName(info))
  +" · "+esc(T("Sunrise in Delhi","दिल्ली में सूर्योदय"))+" "+esc(fmtTime(info.sunriseMs))+" IST"
  +" · "+esc(T("Tithi ends","तिथि समाप्त"))+" "+esc(fmtDay(info.endMs))+", "+esc(fmtTime(info.endMs))+" IST</p>"
  +'<p class="dgPanchNote">'+esc(T("Calculated from the positions of the Sun and Moon; tithi at sunrise in Delhi, IST. Times may differ by a few minutes by place.","सूर्य-चन्द्र की स्थिति से गणना; दिल्ली में सूर्योदय पर तिथि, IST। स्थान अनुसार समय में कुछ मिनट का अन्तर हो सकता है।"))+'</p>'
  +'</section>';
};
var calYM=null,lastWisKey=null;
window.dgCalNav=function(delta){
 if(!calYM)return;
 var y=calYM.y,m=calYM.m+delta;
 while(m<1){m+=12;y--}while(m>12){m-=12;y++}
 calYM={y:y,m:m};
 if(typeof renderWisdom==="function")renderWisdom();
};
window.dgCalToday=function(){
 var p=parseKey(istKeyOfMs(Date.now()));calYM={y:p.y,m:p.m};
 if(typeof renderWisdom==="function")renderWisdom();
};
window.dgPanchangaCalHTML=function(key){
 if(key!==lastWisKey){lastWisKey=key;var kp=parseKey(key);calYM={y:kp.y,m:kp.m}}
 if(!calYM){var tp=parseKey(istKeyOfMs(Date.now()));calYM={y:tp.y,m:tp.m}}
 var y=calYM.y,m=calYM.m;
 var firstDow=new Date(Date.UTC(y,m-1,1)).getUTCDay();
 var days=new Date(Date.UTC(y,m,0)).getUTCDate();
 var todayKey=istKeyOfMs(Date.now());
 var monthTitle="";
 try{monthTitle=new Date(Date.UTC(y,m-1,15)).toLocaleDateString(bcp(),{month:"long",year:"numeric",timeZone:"UTC"})}catch(e){monthTitle=m+"/"+y}
 var dow="",i;
 for(i=0;i<7;i++){
  var wd="";
  try{wd=new Date(Date.UTC(2024,0,7+i)).toLocaleDateString(bcp(),{weekday:"short",timeZone:"UTC"})}catch(e){wd=["Su","Mo","Tu","We","Th","Fr","Sa"][i]}
  dow+='<div class="dgCalDow">'+esc(wd)+'</div>';
 }
 var cells="",specialList=[],seenSpecial={};
 for(i=0;i<firstDow;i++)cells+='<div class="dgCalCell empty"></div>';
 for(var d=1;d<=days;d++){
  var dk=keyOf(y,m,d),info=infoForDate(dk),sp=daySpecials(dk);
  var short=(info.paksha==="S"?(hi()||lang==="sa"||lang==="mr"?"शु.":"S"):(hi()||lang==="sa"||lang==="mr"?"कृ.":"K"))
   +" "+(hi()||lang==="sa"||lang==="mr"?(info.paksha==="K"&&info.tnum===15?"अमावस्या":TITHI[info.tnum-1][1]):tithiName(info));
  cells+='<div class="dgCalCell'+(dk===todayKey?" today":"")+(dk===key?" sel":"")+'" title="'+esc(masaName(info)+" · "+pakshaName(info)+" "+tithiName(info))+'">'
   +'<b>'+d+'</b><span class="dgCalTithi">'+esc(short)+'</span>'
   +(sp.length?'<span class="dgCalFest">🪔 '+esc(sp[0].name)+'</span>':"")+'</div>';
  sp.forEach(function(x){
   var sig=x.name;
   if(seenSpecial[sig]&&seenSpecial[sig].lastKey===shiftKey(dk,-1)){
    seenSpecial[sig].vriddhi=true;seenSpecial[sig].lastKey=dk;return;
   }
   var entry={key:dk,name:x.name,kshaya:x.kshaya,vriddhi:false,lastKey:dk,info:info};
   seenSpecial[sig]=entry;specialList.push(entry);
  });
 }
 var listHtml=specialList.map(function(x){
  var dateTxt="";
  try{dateTxt=new Date(x.key+"T12:00:00Z").toLocaleDateString(bcp(),{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})}catch(e){dateTxt=x.key}
  return '<li><b>'+esc(dateTxt)+'</b> · '+esc(x.name)
   +' <span style="color:#d8c5a3">('+esc(masaName(x.info))+" · "+esc(pakshaName(x.info))+" "+esc(tithiName(x.info))+')</span>'
   +(x.kshaya?' <span style="color:#f3d58b">'+esc(T("Kshaya tithi — not present at sunrise, present in the evening","क्षय तिथि — सूर्योदय पर नहीं, सन्ध्या में है"))+'</span>':"")
   +(x.vriddhi?' <span style="color:#f3d58b">'+esc(T("Vriddhi — tithi at two sunrises","वृद्धि — दो सूर्योदयों पर तिथि"))+'</span>':"")
   +'</li>';
 }).join("");
 return '<section class="dgCal" aria-label="'+esc(T("Ekadashi and festival calendar","एकादशी व त्योहार कैलेंडर"))+'">'
  +'<div class="dgCalHead"><h3>🗓 '+esc(T("Ekadashi and festival calendar","एकादशी व त्योहार कैलेंडर"))+' · '+esc(monthTitle)+'</h3>'
  +'<div class="dgCalNav">'
  +'<button type="button" class="dg68WisBtn" onclick="dgCalNav(-1)" aria-label="'+esc(T("Previous month","पिछला महीना"))+'">← '+esc(T("Previous month","पिछला महीना"))+'</button>'
  +'<button type="button" class="dg68WisBtn" onclick="dgCalToday()">'+esc(T("This month","यह महीना"))+'</button>'
  +'<button type="button" class="dg68WisBtn" onclick="dgCalNav(1)" aria-label="'+esc(T("Next month","अगला महीना"))+'">'+esc(T("Next month","अगला महीना"))+' →</button>'
  +'</div></div>'
  +'<div class="dgCalGrid">'+dow+cells+'</div>'
  +'<h4 class="serif" style="font-size:1.4rem;margin:20px 0 4px;color:#fff">'+esc(T("Special days this month","इस महीने के विशेष दिन"))+'</h4>'
  +'<ul class="dgCalList">'+listHtml+'</ul>'
  +'<p class="dgPanchNote" style="margin-top:12px">'+esc(T("Festivals are indicated by tithi. Some observances follow a special time of day or regional tradition and may fall a day earlier or later — please confirm with a local panchanga.","त्योहार तिथि के आधार पर संकेत हैं। कुछ पर्व विशेष काल या क्षेत्रीय परंपरा से एक दिन आगे-पीछे हो सकते हैं — स्थानीय पंचांग से पुष्टि करें।"))+" "
  +esc(T("Calculated from the positions of the Sun and Moon; tithi at sunrise in Delhi, IST. Times may differ by a few minutes by place.","सूर्य-चन्द्र की स्थिति से गणना; दिल्ली में सूर्योदय पर तिथि, IST। स्थान अनुसार समय में कुछ मिनट का अन्तर हो सकता है।"))+'</p>'
  +'</section>';
};
/* Acharya parichay: honest guidance, no invented teacher face/stats/rating. */
if(typeof openCourse==="function"){
 var _openCourseAcharya=openCourse;
 openCourse=function(id){
  _openCourseAcharya(id);
  var c=(typeof courseById==="function")?courseById(id):null;
  var sheet=document.getElementById("stDetailSheet");
  if(!c||!sheet||sheet.querySelector("#crAcharya"))return;
  var parichay=sheet.querySelector("#crParichay");
  if(!parichay)return;
  var meta="";
  try{
   meta=(typeof courseLessons==="function"?courseLessons(c):"")+" "+(typeof crT==="function"?crT("lessons"):"lessons")
    +" · "+(typeof su==="function"?su(c.dur):c.dur.en)
    +" · "+(typeof crT==="function"?crT(c.level):c.level)
    +" · "+(hi()?"हिन्दी + English":"Hindi + English");
  }catch(e){}
  var box=document.createElement("div");
  box.className="dgAcharya";box.id="crAcharya";
  box.setAttribute("aria-label",T("Acharya Parichay","आचार्य परिचय"));
  box.innerHTML='<h4>🪔 '+esc(T("Acharya Parichay","आचार्य परिचय"))+'</h4>'
   +(meta?'<p class="dgAchMeta">'+esc(meta)+'</p>':"")
   +'<p>'+esc(T("No invented face or rating here. Guidance comes from the Gurukul\'s recorded lessons and the source granthas linked in each lesson.","यहाँ कोई बनावटी चेहरा या रेटिंग नहीं है। मार्गदर्शन गुरुकुल के रिकॉर्ड किए गए पाठों और हर पाठ से जुड़े मूल ग्रन्थों से आता है।"))+'</p>'
   +'<p>'+esc(T("Study in order, read the linked grantha, write your questions in the notes for this visit, and then take the quiz.","क्रम से पढ़ें, जुड़ा ग्रन्थ खोलें, अपने प्रश्न इस यात्रा के नोट्स में लिखें, फिर प्रश्नोत्तरी दें।"))+'</p>'
   +'<p>'+esc(T("For practice-based subjects, learn advanced steps in person from a qualified teacher; here, study gently and safely.","अभ्यास-आधारित विषयों में उन्नत चरण योग्य शिक्षक से प्रत्यक्ष सीखें; यहाँ सौम्यता व सुरक्षा से अध्ययन करें।"))+'</p>';
  var tablist=sheet.querySelector('[role="tablist"]');
  if(tablist&&tablist.parentNode)tablist.parentNode.insertBefore(box,tablist);
  else parichay.appendChild(box);
  if(tablist&&!tablist.querySelector("[data-dg-acharya-tab]")){
   var btn=document.createElement("button");
   btn.type="button";btn.className="tab";btn.setAttribute("role","tab");
   btn.setAttribute("data-dg-acharya-tab","1");
   btn.textContent=T("Acharya Parichay","आचार्य परिचय");
   btn.addEventListener("click",function(){
    var el=document.getElementById("crAcharya");
    if(el)el.scrollIntoView({behavior:"smooth"});
   });
   if(tablist.children.length>1)tablist.insertBefore(btn,tablist.children[1]);
   else tablist.appendChild(btn);
  }
 };
}
function injectHomeTithi(){
 var strip=document.querySelector(".todayStrip .todayIn");
 if(!strip||strip.querySelector("[data-dg-tithi]"))return;
 var holder=document.createElement("div");
 holder.innerHTML=window.dgTithiLineHTML();
 var line=holder.firstChild;
 var practice=strip.querySelector(".todayPractice");
 var actions=strip.querySelector(".todayActions");
 if(practice)strip.insertBefore(line,practice);
 else if(actions)strip.insertBefore(line,actions);
 else strip.appendChild(line);
}
if(typeof applyLang==="function"){
 var _applyLangPanch=applyLang;
 applyLang=function(code){
  _applyLangPanch(code);
  injectHomeTithi();
  var det=document.getElementById("stDetail");
  if(det&&det.classList.contains("open")&&typeof CR!=="undefined"&&CR.detail
     &&document.querySelector("#crParichay")){
   openCourse(CR.detail);
  }
 };
}
injectHomeTithi();
if(typeof renderWisdom==="function")renderWisdom();
if(typeof renderStore==="function")renderStore();
})();
