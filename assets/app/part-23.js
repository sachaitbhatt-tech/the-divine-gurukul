/* The Divine Gurukul — app code part 76 of 78 (original order).
   Split out of index.html so the shell/splash paint first; loaded with defer.
   One file per original script on purpose: merging them changes function
   hoisting and breaks boot. Keep order; bump ?v= in index.html + sw.js together. */

(function(){
"use strict";
if(typeof lecVid==="undefined"||typeof LECTURES==="undefined")return;

/* ---------- state ---------- */
var DG={
 prefs:{},              /* code -> {gender:'female'|'male', voiceName:''} */
 narrUserSet:false,
 prepared:{},           /* lecId|code -> {texts:[], spokenCode, fallback:bool} */
 preparing:{},
 seq:0,
 currentIdx:0,
 mode:null,             /* 'voice' | 'caption' */
 queueActive:false,
 utterances:[],
 sceneBaseElapsed:0,
 sceneStartedAt:0,
 progressTimer:null,
 captionTimer:null,
 watchdog:null,
 watchdogRetries:0,
 testing:false,
 resumeAfterTest:false,
 quality:"clear",       /* 'clear' (0.92, default) | 'normal' (1.0) */
 lastQueue:null,        /* last queued narration, for verification */
 streak:0,
 completed:{},
 lastVoiceCount:-1,
 run:null,              /* rolling-window speech run (see engine below) */
 speakId:null,          /* id of the short dgSpeakText item now speaking */
 speakOnState:null,     /* its button-state callback ('playing'|'stopped') */
 voiceRefreshTimer:null,
 sleepLeftSec:0,        /* sleep timer: seconds of listening left */
 sleepEndLecture:false, /* z117: stop at this lecture's natural end */
 sleepEndChapter:false, /* z147: stop when this chapter ends */
 capSize:1,             /* caption size step 0 small, 1 normal, 2 large */
 repeat:false,          /* repeat lecture: loop from the start at the end */
 loopSentenceIdx:-1,    /* z89: sentence being looped, -1 = off (not saved) */
 loopLecId:null, loopCount:0,
 abA:-1, abB:-1, abLecId:null, abCount:0, /* z150: A-B passage repeat (not saved) */
 autoNext:false,        /* auto-next: open+play the next lecture at the end */
 pauseRepeat:false,     /* z98: pause after each sentence to repeat it aloud */
 keepAwake:false,       /* z101: keep screen awake while lecture plays (opt-in) */
 breath:"natural",      /* z121: breath pauses natural|short|none (trim-silence pattern) */
 sleepFade:false,       /* z124: gentle volume fade in sleep timer last 30s (opt-in) */
 voiceVol:"full",       /* z127: narration volume full|gentle|soft (device volume untouched) */
 capStyle:"gurukul",    /* z136: caption style gurukul|solid|light (caption-appearance pattern) */
 capPos:"bottom",       /* z141: caption position bottom|top (movable-captions pattern) */
 trSize:"normal",       /* z159: transcript text size normal|large|xlarge (resizable-text pattern) */
 skipSec:10,            /* z169: skip buttons/double-tap/J-L step 10|15|30s (Pocket Casts custom skip pattern); 10 = unchanged default */
 trFollow:true,         /* z162: transcript auto-scrolls to the spoken sentence; off = read ahead freely, highlight stays */
 resumeRecap:false,     /* z144: after a long pause, replay previous sentence first (opt-in) */
 pausedAt:0,            /* z144: when the lecture was last paused (not saved) */
 speedByLec:{},         /* z153: opt-in per-lecture speed (Pocket Casts custom-for-this-podcast pattern) */
 globalSpeed:1,         /* z153: speed for lectures without their own */
 wakeSentinel:null, wakePending:false,
 tapTimer:null,tapSide:0,
 sleepInt:null
};
lecVid.pitch=1; /* never pitch-shifted */
if(!lecVid.narrLang)lecVid.narrLang=(typeof lang!=="undefined"?lang:"en");
/* Remembered on this device: narration language + women's/men's choice
   per language (women's is the default when nothing is remembered). */
var DG_PREF_KEY="dgVoicePrefsV1";
function dgSavePrefs(){
 try{localStorage.setItem(DG_PREF_KEY,JSON.stringify({
  prefs:DG.prefs,narrLang:lecVid.narrLang,narrUserSet:DG.narrUserSet,
  quality:DG.quality,rate:dgQualityRate(),speed:lecVid.speed,capSize:DG.capSize,repeat:DG.repeat,autoNext:DG.autoNext,pauseRepeat:DG.pauseRepeat,keepAwake:DG.keepAwake,breath:DG.breath,sleepFade:DG.sleepFade,voiceVol:DG.voiceVol,capStyle:DG.capStyle,capPos:DG.capPos,trSize:DG.trSize,trFollow:DG.trFollow,skipSec:DG.skipSec,resumeRecap:DG.resumeRecap,speedByLec:DG.speedByLec,globalSpeed:DG.globalSpeed}))}catch(e){}
}
(function dgLoadPrefs(){
 try{
  var saved=JSON.parse(localStorage.getItem(DG_PREF_KEY)||"null");
  if(!saved)return;
  if(saved.prefs)DG.prefs=saved.prefs;
  if(saved.narrUserSet&&saved.narrLang){lecVid.narrLang=saved.narrLang;DG.narrUserSet=true}
  if(saved.quality==="normal"||saved.quality==="clear")DG.quality=saved.quality;
  if(saved.speed)lecVid.speed=saved.speed;
  if(saved.capSize===0||saved.capSize===1||saved.capSize===2)DG.capSize=saved.capSize;
  if(saved.repeat===true)DG.repeat=true;
  if(saved.autoNext===true)DG.autoNext=true;
  if(saved.pauseRepeat===true)DG.pauseRepeat=true;
  if(saved.keepAwake===true)DG.keepAwake=true;
  if(saved.breath==="natural"||saved.breath==="short"||saved.breath==="none")DG.breath=saved.breath;
  if(saved.sleepFade===true)DG.sleepFade=true;
  if(saved.voiceVol==="full"||saved.voiceVol==="gentle"||saved.voiceVol==="soft")DG.voiceVol=saved.voiceVol;
  if(saved.capStyle==="gurukul"||saved.capStyle==="solid"||saved.capStyle==="light")DG.capStyle=saved.capStyle;
  if(saved.capPos==="bottom"||saved.capPos==="top")DG.capPos=saved.capPos;
  if(saved.trSize==="normal"||saved.trSize==="large"||saved.trSize==="xlarge")DG.trSize=saved.trSize;
  if(saved.trFollow===false)DG.trFollow=false;
  if([10,15,30].indexOf(saved.skipSec)>-1)DG.skipSec=saved.skipSec;
  if(saved.resumeRecap===true)DG.resumeRecap=true;
  if(saved.speedByLec&&typeof saved.speedByLec==="object"){
   Object.keys(saved.speedByLec).forEach(function(k){
    if([0.75,0.85,1,1.15,1.25,1.5].indexOf(saved.speedByLec[k])>-1)DG.speedByLec[k]=saved.speedByLec[k];
   });
  }
  if([0.75,0.85,1,1.15,1.25,1.5].indexOf(saved.globalSpeed)>-1)DG.globalSpeed=saved.globalSpeed;
  else if([0.75,0.85,1,1.15,1.25,1.5].indexOf(saved.speed)>-1)DG.globalSpeed=saved.speed;
 }catch(e){}
})();
lecVid.rate=dgQualityRate(); /* steady base rate; Clear is the default */
/* z114: 0.75x slow shravan for dense shlokas, 1.5x for revision; pitch stays 1.0 */
if([0.75,0.85,1,1.15,1.25,1.5].indexOf(lecVid.speed)<0)lecVid.speed=1;
if([0.75,0.85,1,1.15,1.25,1.5].indexOf(DG.globalSpeed)<0)DG.globalSpeed=lecVid.speed;

function dgPref(code){
 if(!DG.prefs[code])DG.prefs[code]={gender:"female",voiceName:""};
 return DG.prefs[code];
}
/* Voice Quality: Clear speaks slightly slower and steady (0.92) so every
   word lands; Normal is the device's natural pace (1.0). Pitch is always
   1.0 — never shifted. The rate is computed once per queue and applied
   unchanged to every phrase, so there are no rate jumps mid-lecture. */
function dgQualityRate(){return DG.quality==="normal"?1:0.92}
function dgSpeechRate(includeSpeed){
 var r=dgQualityRate()*(includeSpeed?(lecVid.speed||1):1);
 return Math.min(1.8,Math.max(0.5,r));
}
function dgEscA(s){return esc(s).replace(/"/g,"&quot;")}
function dgCode(){return lecVid.narrLang||"en"}
function dgBcpFor(code){
 var f=NARR_LANGS.filter(function(x){return x[0]===code})[0];
 return f?f[2]:"en-IN";
}
function dgLangName(code){
 var f=NARR_LANGS.filter(function(x){return x[0]===code})[0];
 return f?f[1]:code;
}

/* ---------- labels (all 11 languages for the voice controls) ---------- */
var DGT={
 women:{en:"Women's voice",hi:"महिला स्वर",sa:"स्त्रीस्वरः",mr:"महिला आवाज",bn:"মহিলা কণ্ঠ",ta:"பெண் குரல்",te:"మహిళా స్వరం",gu:"મહિલા અવાજ",kn:"ಮಹಿಳಾ ಧ್ವನಿ",ml:"സ്ത്രീ ശബ്ദം",pa:"ਔਰਤ ਆਵਾਜ਼"},
 men:{en:"Men's voice",hi:"पुरुष स्वर",sa:"पुरुषस्वरः",mr:"पुरुष आवाज",bn:"পুরুষ কণ্ঠ",ta:"ஆண் குரல்",te:"పురుష స్వరం",gu:"પુરુષ અવાજ",kn:"ಪುರುಷ ಧ್ವನಿ",ml:"പുരുഷ ശബ്ദം",pa:"ਮਰਦ ਆਵਾਜ਼"},
 voice:{en:"Voice",hi:"आवाज़",sa:"स्वरः",mr:"आवाज",bn:"কণ্ঠ",ta:"குரல்",te:"స్వరం",gu:"અવાજ",kn:"ಧ್ವನಿ",ml:"ശബ്ദം",pa:"ਆਵਾਜ਼"},
 exactVoice:{en:"Device voice",hi:"डिवाइस की आवाज़",sa:"यन्त्रस्वरः",mr:"डिव्हाइस आवाज",bn:"ডিভাইসের কণ্ঠ",ta:"சாதனக் குரல்",te:"పరికర స్వరం",gu:"ડિવાઇસ અવાજ",kn:"ಸಾಧನ ಧ್ವನಿ",ml:"ഉപകരണ ശബ്ദം",pa:"ਡਿਵਾਈਸ ਆਵਾਜ਼"},
 autoVoice:{en:"Auto (best match)",hi:"स्वचालित (सर्वोत्तम)",sa:"स्वयम्",mr:"स्वयंचलित",bn:"স্বয়ংক্রিয়",ta:"தானியங்கி",te:"స్వయంచాలకం",gu:"સ્વયંસંચાલિત",kn:"ಸ್ವಯಂಚಾಲಿತ",ml:"സ്വയം",pa:"ਆਟੋ"},
 testAll:{en:"Test voice in every language",hi:"हर भाषा में आवाज़ जाँचें",sa:"सर्वभाषासु स्वरपरीक्षा",mr:"प्रत्येक भाषेत आवाज तपासा",bn:"প্রতিটি ভাষায় কণ্ঠ পরীক্ষা",ta:"ஒவ்வொரு மொழியிலும் குரல் சோதனை",te:"ప్రతి భాషలో స్వర పరీక్ష",gu:"દરેક ભાષામાં અવાજ ચકાસો",kn:"ಪ್ರತಿ ಭಾಷೆಯಲ್ಲಿ ಧ್ವನಿ ಪರೀಕ್ಷೆ",ml:"ഓരോ ഭാഷയിലും ശബ്ദ പരീക്ഷ",pa:"ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ ਆਵਾਜ਼ ਜਾਂਚੋ"},
 transcript:{en:"Transcript — tap a sentence to play from there",hi:"पाठ — किसी वाक्य को छुएँ, वहीं से चलेगा",sa:"पाठः — वाक्यं स्पृशतु",mr:"पाठ — वाक्यावर टिचकी द्या",bn:"পাঠ — বাক্যে স্পর্শ করুন",ta:"உரை — வாக்கியத்தைத் தொடவும்",te:"పాఠ్యం — వాక్యాన్ని తాకండి",gu:"પાઠ — વાક્યને સ્પર્શો",kn:"ಪಠ್ಯ — ವಾಕ್ಯವನ್ನು ಮುಟ್ಟಿ",ml:"പാഠം — വാക്യം തൊടുക",pa:"ਪਾਠ — ਵਾਕ ਨੂੰ ਛੂਹੋ"},
 preparing:{en:"Preparing narration…",hi:"वाचन तैयार हो रहा है…",sa:"वाचनं सज्जीभवति…",mr:"वाचन तयार होत आहे…",bn:"বর্ণনা প্রস্তুত হচ্ছে…",ta:"விவரணை தயாராகிறது…",te:"వివరణ సిద్ధమవుతోంది…",gu:"વર્ણન તૈયાર થઈ રહ્યું છે…",kn:"ವಿವರಣೆ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…",ml:"വിവരണം തയ്യാറാകുന്നു…",pa:"ਬਿਆਨ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…"},
 quality:{en:"Voice quality",hi:"आवाज़ की गुणवत्ता",sa:"स्वरगुणः",mr:"आवाज गुणवत्ता",bn:"কণ্ঠের মান",ta:"குரல் தரம்",te:"స్వర నాణ్యత",gu:"અવાજ ગુણવત્તા",kn:"ಧ್ವನಿ ಗುಣಮಟ್ಟ",ml:"ശബ്ദ നിലവാരം",pa:"ਆਵਾਜ਼ ਗੁਣਵੱਤਾ"},
 clear:{en:"Clear",hi:"स्पष्ट",sa:"स्पष्टम्",mr:"स्पष्ट",bn:"স্পষ্ট",ta:"தெளிவு",te:"స్పష్టం",gu:"સ્પષ્ટ",kn:"ಸ್ಪಷ್ಟ",ml:"വ്യക്തം",pa:"ਸਪੱਸ਼ਟ"},
 normal:{en:"Normal",hi:"सामान्य",sa:"सामान्यम्",mr:"सामान्य",bn:"সাধারণ",ta:"சாதாரணம்",te:"సాధారణం",gu:"સામાન્ય",kn:"ಸಾಮಾನ್ಯ",ml:"സാധാരണ",pa:"ਆਮ"},
 sleepTimer:{en:"Sleep timer",hi:"स्लीप टाइमर"},
 breathPauses:{en:"Breath pauses",hi:"साँस के विराम"},
 breathNatural:{en:"Natural",hi:"स्वाभाविक"},
 breathShort:{en:"Short",hi:"छोटे"},
 breathNone:{en:"None — continuous",hi:"कोई नहीं — लगातार"},
 breathNote:{en:"Breath pauses — Natural keeps a short breath between sentences, Short halves it, and None speaks continuously with no gap. Pause to repeat still waits as before.",hi:"साँस के विराम — स्वाभाविक में वाक्यों के बीच छोटी साँस रहती है, छोटे में आधी, और कोई नहीं में आवाज़ बिना अंतर लगातार बोलती है। रुककर दोहराना पहले जैसा ही रहेगा।"},
 repeat:{en:"Repeat",hi:"दोहराएँ"},
 autoNext:{en:"Auto-next",hi:"अगला अपने-आप"},
 autoNextNote:{en:"Auto-next on — when this lecture ends, the next lecture opens and plays by itself. Tap Auto-next to turn it off. If Repeat is also on, this lecture repeats instead.",hi:"अगला अपने-आप चालू — यह व्याख्यान समाप्त होते ही अगला व्याख्यान अपने-आप खुलेगा और चलेगा। बंद करने के लिए फिर दबाएँ। दोहराव भी चालू हो तो यही व्याख्यान दोहराएगा।"},
 repeatNote:{en:"Repeat on — this lecture starts again when it ends. Tap Repeat to turn it off.",hi:"दोहराव चालू — व्याख्यान समाप्त होते ही फिर शुरू होगा। बंद करने के लिए दोहराएँ दबाएँ।"},
 capSize:{en:"Caption size",hi:"उपशीर्षक आकार"},
 settings:{en:"Lecture settings",hi:"व्याख्यान सेटिंग"},
 deviceVoiceNote:{en:"Device voice — narration uses the voice installed on your phone, so quality depends on your device.",hi:"डिवाइस की आवाज़ — वाचन आपके फोन में लगी आवाज़ से होता है, इसलिए गुणवत्ता डिवाइस पर निर्भर है।"},
 back10:{en:"Back 10 seconds",hi:"10 सेकंड पीछे"},
 fwd10:{en:"Forward 10 seconds",hi:"10 सेकंड आगे"},
 sleepOff:{en:"Off",hi:"बंद"},
 sleepLeft:{en:"left",hi:"शेष"},
 sleepDone:{en:"Paused by the sleep timer. Press Play to continue from here.",hi:"स्लीप टाइमर से रोका गया। यहीं से जारी रखने के लिए Play दबाएँ।"},
 sleepEnd:{en:"End of lecture",hi:"व्याख्यान के अंत तक"},
 sleepChapter:{en:"End of chapter",hi:"अध्याय के अंत तक"},
 sleepChapterDone:{en:"Sleep timer: this chapter has finished, so playback paused here. Press Play to continue into the next chapter.",hi:"स्लीप टाइमर: यह अध्याय समाप्त हो गया, इसलिए यहाँ रोक दिया गया। अगले अध्याय के लिए Play दबाएँ।"},
 sleepEndDone:{en:"Sleep timer: this lecture has finished, so playback stopped here instead of continuing.",hi:"स्लीप टाइमर: यह व्याख्यान समाप्त हो गया, इसलिए आगे चलने के बजाय यहीं रुक गया।"},
 sleepFade:{en:"Fade out gently",hi:"धीरे-धीरे धीमा करें"},
 voiceVol:{en:"Voice volume",hi:"आवाज़ का वॉल्यूम"},
 volFull:{en:"Full",hi:"पूरा"},
 volGentle:{en:"Gentle",hi:"हल्का"},
 volSoft:{en:"Soft",hi:"धीमा"},
 capStyle:{en:"Caption style",hi:"उपशीर्षक शैली"},
 capGurukul:{en:"Gurukul",hi:"गुरुकुल"},
 capSolid:{en:"Solid black",hi:"गहरा काला"},
 capLight:{en:"Light",hi:"हल्का"},
 capPos:{en:"Caption position",hi:"उपशीर्षक स्थान"},
 trSize:{en:"Transcript size",hi:"पाठ आकार"},
 trLarge:{en:"Large",hi:"बड़ा"},
 trXLarge:{en:"Extra large",hi:"अति बड़ा"},
 skipStep:{en:"Skip step",hi:"आगे-पीछे कदम"},
 skipStepNote:{en:"Skip step — how far the back and forward buttons, double-tap and J/L keys jump. 10 seconds catches a missed sentence; 15 or 30 seconds moves faster through a long lecture. Remembered on this device.",hi:"आगे-पीछे कदम — पीछे और आगे बटन, डबल-टैप और J/L कुंजियाँ कितनी दूर जाएँ। 10 सेकंड छूटा वाक्य पकड़ता है; 15 या 30 सेकंड लंबे व्याख्यान में तेज़ आगे बढ़ाता है। इस डिवाइस पर सहेजा है।"},
 trFollow:{en:"Follow transcript",hi:"पाठ साथ चले"},
 trFollowNote:{en:"Follow transcript on — the text below scrolls by itself to keep the spoken sentence in view. Turn it off to scroll and read ahead while listening; the spoken sentence still stays highlighted. Remembered on this device.",hi:"पाठ साथ चले चालू — नीचे का पाठ बोले जा रहे वाक्य को सामने रखने के लिए अपने-आप खिसकता है। सुनते समय आगे पढ़ने के लिए इसे बंद करें; बोला जा रहा वाक्य फिर भी चिह्नित रहेगा। इस डिवाइस पर सहेजा है।"},
 trSizeNote:{en:"Transcript size — Large and Extra large make the lecture text below easier to read while listening, for elders and low-vision listeners. Normal is the usual size. Remembered on this device.",hi:"पाठ आकार — बड़ा और अति बड़ा सुनते समय नीचे का व्याख्यान-पाठ पढ़ना आसान करते हैं, बुज़ुर्गों और कम दृष्टि वालों के लिए। सामान्य ही प्रचलित आकार है। इस डिवाइस पर याद रहेगा।"},
 capBottom:{en:"Bottom",hi:"नीचे"},
 capTop:{en:"Top",hi:"ऊपर"},
 resumeRecap:{en:"Resume recap",hi:"फिर शुरू पर सार"},
 speedThisLec:{en:"Speed for this lecture only",hi:"गति केवल इस व्याख्यान के लिए"},
 speedThisLecNote:{en:"Speed for this lecture only is on — changing the speed now is remembered for this lecture alone, so a slow shloka lecture and a fast revision lecture each keep their own pace. Other lectures keep the usual speed. Remembered on this device.",hi:"गति केवल इस व्याख्यान के लिए चालू है — अब गति बदलना केवल इसी व्याख्यान के लिए सहेजा जाएगा, ताकि धीमा श्लोक-व्याख्यान और तेज़ दोहराव-व्याख्यान अपनी-अपनी गति रखें। अन्य व्याख्यान सामान्य गति पर रहेंगे। इस डिवाइस पर सहेजा है।"},
 speedThisLecOff:{en:"Speed for this lecture only is off — this lecture is back to the usual speed used for every lecture.",hi:"गति केवल इस व्याख्यान के लिए बंद है — यह व्याख्यान हर व्याख्यान वाली सामान्य गति पर लौट आया है।"},
 resumeRecapNote:{en:"Resume recap on — after a pause of a minute or more, Play first replays the previous sentence so the thread comes back, then continues from where you stopped. Short pauses resume exactly as before. Remembered on this device.",hi:"फिर शुरू पर सार चालू — एक मिनट या अधिक के विराम के बाद Play पहले पिछला वाक्य सुनाएगा ताकि सूत्र वापस आए, फिर वहीं से आगे बढ़ेगा जहाँ रुके थे। छोटे विराम पहले जैसे ही रहेंगे। इस डिवाइस पर सहेजा है।"},
 resumeRecapDone:{en:"Resuming with the previous sentence, so the thread comes back.",hi:"पिछले वाक्य से फिर शुरू कर रहे हैं, ताकि सूत्र वापस आए।"},
 capPosNote:{en:"Caption position — Top moves the words to the top of the scene, away from the controls and the lower part of the picture; Bottom is the usual place. Remembered on this device.",hi:"उपशीर्षक स्थान — ऊपर शब्दों को दृश्य के ऊपरी भाग में ले जाता है, नियंत्रणों और तस्वीर के निचले भाग से दूर; नीचे सामान्य स्थान है। इस डिवाइस पर सहेजा है।"},
 capStyleNote:{en:"Caption style — Solid black puts white words on a plain black box for the clearest reading over bright scenes; Light puts dark words on ivory. Gurukul is the usual style. Remembered on this device.",hi:"उपशीर्षक शैली — गहरा काला उजले दृश्यों पर सबसे साफ़ पढ़ने के लिए सफ़ेद शब्द काले बॉक्स पर रखता है; हल्का गहरे शब्द हाथीदांत रंग पर रखता है। गुरुकुल सामान्य शैली है। इस डिवाइस पर सहेजा है।"},
 voiceVolNote:{en:"Voice volume — Gentle and Soft speak more quietly without changing your phone's volume, for night or shared-room listening. Full is the device voice at its normal level; no setting can make it louder than your phone volume. Some device voices ignore volume.",hi:"आवाज़ का वॉल्यूम — हल्का और धीमा फोन का वॉल्यूम बदले बिना आवाज़ धीमी करते हैं, रात या साझा कमरे में सुनने के लिए। पूरा डिवाइस आवाज़ का सामान्य स्तर है; कोई सेटिंग फोन वॉल्यूम से तेज़ नहीं कर सकती। कुछ डिवाइस आवाज़ें वॉल्यूम नहीं मानतीं।"},
 sleepFadeNote:{en:"Fade out gently on — in the sleep timer's last 30 seconds each new sentence is spoken a little softer, so the voice settles instead of stopping suddenly. Some device voices ignore volume; then it simply pauses as before.",hi:"धीरे-धीरे धीमा करना चालू — स्लीप टाइमर के अंतिम 30 सेकंड में हर नया वाक्य थोड़ा धीमा बोला जाएगा, ताकि आवाज़ अचानक न रुके। कुछ डिवाइस आवाज़ें वॉल्यूम नहीं मानतीं; तब पहले की तरह ही रुकेगा।"},
 timeLeft:{en:"left",hi:"शेष"},
 timeLeftNote:{en:"Time left at the current speed",hi:"वर्तमान गति पर शेष समय"},
 shareHere:{en:"Share from here",hi:"यहाँ से साझा करें"},
 shareHereNote:{en:"Share from here — the link opens this lecture at this very sentence, so the person you send it to hears the same line first. Nothing plays by itself; they press Play.",hi:"यहाँ से साझा करें — लिंक यह व्याख्यान ठीक इसी वाक्य से खुलेगा, ताकि जिसे भेजें वह पहले यही पंक्ति सुने। कुछ अपने-आप नहीं चलेगा; वे Play दबाएँगे।"},
 shareCopied:{en:"Link copied — it opens this lecture at this sentence:",hi:"लिंक कॉपी हो गया — यह व्याख्यान इस वाक्य से खुलेगा:"},
 shareArrived:{en:"A shared lecture, opened at the sentence that was shared. Press Play to listen from here.",hi:"साझा किया गया व्याख्यान, उसी वाक्य पर खुला है जो साझा किया गया था। यहाँ से सुनने के लिए Play दबाएँ।"},
 markMoment:{en:"Mark moment",hi:"क्षण सहेजें"},
 markedMoments:{en:"Saved moments",hi:"सहेजे क्षण"},
 markNote:{en:"Tap Mark moment while listening to save this sentence here. Tap a saved moment to hear it again. Saved on this device.",hi:"सुनते समय ‘क्षण सहेजें’ दबाकर यह वाक्य यहाँ सहेजें। सहेजे क्षण को छूकर फिर सुनें। इस डिवाइस पर सहेजा है।"},
 markSaved:{en:"Moment saved at",hi:"क्षण सहेजा गया —"},
 markDelete:{en:"Remove saved moment at",hi:"सहेजा क्षण हटाएँ —"},
 trSearch:{en:"Search in this lecture…",hi:"इस व्याख्यान में खोजें…"},
 trSearchClear:{en:"Clear transcript search",hi:"पाठ खोज साफ़ करें"},
 trNoMatch:{en:"No sentence matches — try another word.",hi:"कोई वाक्य नहीं मिला — दूसरा शब्द आज़माएँ।"},
 trMatches:{en:"sentences match — tap one to play from there",hi:"वाक्य मिले — छूकर वहीं से सुनें"},
 loopSentence:{en:"Loop sentence",hi:"वाक्य दोहराएँ"},
 abRepeat:{en:"A\u2013B repeat",hi:"A\u2013B दोहराएँ"},
 abSetA:{en:"A set \u00b7 tap at end",hi:"A तय \u00b7 अंत पर दबाएँ"},
 abOn:{en:"A\u2013B on \u00b7 tap to clear",hi:"A\u2013B चालू \u00b7 बंद करने को दबाएँ"},
 abNoteA:{en:"A is set at this sentence. Play or jump to the last sentence of the passage, then tap A\u2013B repeat again to loop the whole passage.",hi:"A इस वाक्य पर तय है। अंश के अंतिम वाक्य तक चलाएँ या जाएँ, फिर पूरा अंश दोहराने के लिए A\u2013B दोहराएँ फिर दबाएँ।"},
 abNoteOn:{en:"A\u2013B repeat on \u2014 this passage repeats until you tap A\u2013B repeat again to clear it.",hi:"A\u2013B दोहराव चालू \u2014 यह अंश बार-बार सुनाई देगा, बंद करने के लिए A\u2013B दोहराएँ फिर दबाएँ।"},
 loopSentenceNote:{en:"Sentence loop on — this one sentence repeats until you tap Loop sentence again. Jumping to another sentence moves the loop there.",hi:"वाक्य-दोहराव चालू — यही वाक्य बार-बार सुनाई देगा, बंद करने के लिए फिर दबाएँ। दूसरे वाक्य पर जाने से दोहराव वहीं चला जाएगा।"},
 prevSentence:{en:"Previous sentence",hi:"पिछला वाक्य"},
 nextSentence:{en:"Next sentence",hi:"अगला वाक्य"},
 prevSentenceNote:{en:"Hear this sentence again from its start; tap again near the start to go to the previous sentence.",hi:"यह वाक्य शुरू से फिर सुनें; शुरुआत के पास फिर दबाने से पिछला वाक्य आएगा।"},
 nextSentenceNote:{en:"Skip to the next sentence.",hi:"अगले वाक्य पर जाएँ।"},
 pauseRepeat:{en:"Pause to repeat",hi:"रुककर दोहराएँ"},
 pauseRepeatNote:{en:"Pause to repeat on — after each sentence the voice waits, about as long as the sentence, so you can say it aloud yourself. Tap again to turn it off.",hi:"रुककर दोहराना चालू — हर वाक्य के बाद आवाज़ उतनी देर रुकेगी जितना वाक्य था, ताकि आप स्वयं बोलकर दोहरा सकें। बंद करने के लिए फिर दबाएँ।"},
 trDownload:{en:"Download transcript",hi:"पाठ डाउनलोड करें"},
 trDownloadNote:{en:"Save this lecture as a text file — every sentence with its time, both languages, and your saved moments.",hi:"इस व्याख्यान को टेक्स्ट फ़ाइल में सहेजें — हर वाक्य समय के साथ, दोनों भाषाओं में, और आपके सहेजे क्षण।"},
 trDownloaded:{en:"Transcript downloaded.",hi:"पाठ डाउनलोड हो गया।"},
 keepAwake:{en:"Keep screen awake",hi:"स्क्रीन चालू रखें"},
 keepAwakeNote:{en:"Keep screen awake on — while the lecture plays, the screen will not dim or lock, so captions stay in front of you. It releases when you pause. Tap again to turn it off.",hi:"स्क्रीन चालू रखना चालू — व्याख्यान चलते समय स्क्रीन धुंधली या बंद नहीं होगी, उपशीर्षक सामने रहेंगे। रोकने पर यह छूट जाएगा। बंद करने के लिए फिर दबाएँ।"},
 keepAwakeUnsupported:{en:"This browser cannot keep the screen awake. The lecture still plays; your phone may dim the screen as usual.",hi:"यह ब्राउज़र स्क्रीन चालू नहीं रख सकता। व्याख्यान फिर भी चलेगा; फोन सामान्य रूप से स्क्रीन धुंधली कर सकता है।"},
 trMatchOne:{en:"sentence matches — tap it to play from there",hi:"वाक्य मिला — छूकर वहीं से सुनें"},
 streak:{en:"Lectures completed this visit",hi:"इस यात्रा में पूर्ण व्याख्यान",sa:"अस्मिन् आगमने पूर्णानि व्याख्यानानि",mr:"या भेटीत पूर्ण व्याख्याने",bn:"এই সফরে সম্পূর্ণ বক্তৃতা",ta:"இந்த வருகையில் முடிந்த சொற்பொழிவுகள்",te:"ఈ సందర్శనలో పూర్తయిన ప్రసంగాలు",gu:"આ મુલાકાતમાં પૂર્ણ વ્યાખ્યાનો",kn:"ಈ ಭೇಟಿಯಲ್ಲಿ ಪೂರ್ಣಗೊಂಡ ಉಪನ್ಯಾಸಗಳು",ml:"ഈ സന്ദർശനത്തിൽ പൂർത്തിയായ പ്രഭാഷണങ്ങൾ",pa:"ਇਸ ਫੇਰੀ ਵਿੱਚ ਪੂਰੇ ਵਿਆਖਿਆਨ"}
};
function dgT(k){
 var d=DGT[k]||{};
 if(typeof lang!=="undefined"&&d[lang])return d[lang];
 var u=(typeof dgUIT==="function")?dgUIT(d.en):null;
 return u||d.en||k;
}
function dgSkipLabel(dir){
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 if(hi)return DG.skipSec+" सेकंड "+(dir<0?"पीछे":"आगे");
 return (dir<0?"Back ":"Forward ")+DG.skipSec+" seconds";
}
var DG_NOTES_TXT={
 noMen:{en:"No men's voice for this language was found on this device, so the available device voice is used unchanged. Add a men's voice in your device settings to use it here.",
        hi:"इस डिवाइस पर इस भाषा का पुरुष स्वर नहीं मिला, इसलिए उपलब्ध डिवाइस आवाज़ बिना बदले उपयोग हो रही है। डिवाइस सेटिंग में पुरुष स्वर जोड़ें।"},
 noWomen:{en:"No women's voice for this language was found on this device, so the available device voice is used unchanged. Add a women's voice in your device settings to use it here.",
        hi:"इस डिवाइस पर इस भाषा का महिला स्वर नहीं मिला, इसलिए उपलब्ध डिवाइस आवाज़ बिना बदले उपयोग हो रही है। डिवाइस सेटिंग में महिला स्वर जोड़ें।"},
 saVoice:{en:"No Sanskrit voice was found on this device, so a Hindi device voice reads the narration.",
        hi:"इस डिवाइस पर संस्कृत आवाज़ नहीं मिली, इसलिए हिन्दी डिवाइस आवाज़ वाचन पढ़ती है।"},
 fallbackHi:{en:"Lecture text in this language is not available on this device yet, so narration uses Hindi text and voice. The voice test above still tests this language's voice. Captions and transcript stay fully available.",
        hi:"इस भाषा में व्याख्यान-पाठ इस डिवाइस पर अभी उपलब्ध नहीं है, इसलिए वाचन हिन्दी पाठ और आवाज़ में है। ऊपर की आवाज़-जाँच इसी भाषा की आवाज़ जाँचती है।"},
 voiceDidNotStart:{en:"The device voice did not start, so captions carry the lecture. Tap Test voice, or try Hindi or English narration.",
        hi:"डिवाइस की आवाज़ शुरू नहीं हुई, इसलिए उपशीर्षक व्याख्यान को आगे बढ़ाते हैं। आवाज़ जाँचें, या हिन्दी/अंग्रेज़ी वाचन आज़माएँ।"}
};
function dgNote(k){
 var d=DG_NOTES_TXT[k]||{};
 if(typeof lang!=="undefined"&&d[lang])return d[lang];
 var u=(typeof dgUIT==="function")?dgUIT(d.en):null;
 return u||d.en||k;
}

/* ---------- voice samples: one welcome line per language ---------- */
var DG_SAMPLE={
 en:"Welcome to The Divine Gurukul. In today's lecture, we will understand the deep meaning of the Bhagavad Gita.",
 hi:"द डिवाइन गुरुकुल में आपका स्वागत है। आज के व्याख्यान में हम भगवद्गीता का गहरा अर्थ समझेंगे।",
 sa:"दिव्यगुरुकुले स्वागतम्। अद्य व्याख्याने वयं भगवद्गीतायाः गूढार्थं ज्ञास्यामः।",
 mr:"द डिव्हाइन गुरुकुलमध्ये तुमचे स्वागत आहे. आजच्या व्याख्यानात आपण भगवद्गीतेचा गहन अर्थ समजून घेऊ.",
 bn:"দ্য ডিভাইন গুরুকুলে আপনাকে স্বাগতম। আজকের বক্তৃতায় আমরা ভগবদ্গীতার গভীর অর্থ বুঝব।",
 ta:"தி டிவைன் குருகுலத்திற்கு வரவேற்கிறோம். இன்றைய சொற்பொழிவில் பகவத்கீதையின் ஆழ்ந்த பொருளைப் புரிந்துகொள்வோம்.",
 te:"ది డివైన్ గురుకులానికి స్వాగతం. నేటి ప్రసంగంలో మనం భగవద్గీత యొక్క లోతైన అర్థాన్ని అర్థం చేసుకుంటాం.",
 gu:"ધ ડિવાઇન ગુરુકુળમાં તમારું સ્વાગત છે. આજના વ્યાખ્યાનમાં આપણે ભગવદ્ગીતાનો ઊંડો અર્થ સમજીશું.",
 kn:"ದಿ ಡಿವೈನ್ ಗುರುಕುಲಕ್ಕೆ ಸ್ವಾಗತ. ಇಂದಿನ ಉಪನ್ಯಾಸದಲ್ಲಿ ನಾವು ಭಗವದ್ಗೀತೆಯ ಆಳವಾದ ಅರ್ಥವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ.",
 ml:"ദി ഡിവൈൻ ഗുരുകുലത്തിലേക്ക് സ്വാഗതം. ഇന്നത്തെ പ്രഭാഷണത്തിൽ നാം ഭഗവദ്ഗീതയുടെ ആഴത്തിലുള്ള അർത്ഥം മനസ്സിലാക്കും.",
 pa:"ਦੀ ਡਿਵਾਈਨ ਗੁਰੂਕੁਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ। ਅੱਜ ਦੇ ਵਿਆਖਿਆਨ ਵਿੱਚ ਅਸੀਂ ਭਗਵਦ ਗੀਤਾ ਦਾ ਡੂੰਘਾ ਅਰਥ ਸਮਝਾਂਗੇ।"
};

/* ---------- device voice discovery + gender classification ---------- */
var DG_FEMALE=["female","woman","veena","lekha","priya","neerja","swara","aarohi","tanishaa","tanisha","pallavi","shruti","sapna","sobhana","dhwani","kalpana","heera","zira","samantha","karen","moira","fiona","tessa","vani","ananya","divya","kavya","meera","sangeeta","aditi","ishita","riya","sneha","pooja","rekha","sunita","geeta","lakshmi","laxmi","saraswati","ambika","chitra","nandini","shreya","vaishnavi","harini","janani","keerti","malini","padma","radha","uma","vidya","yamini","gayatri","indira","kamala","lalita","manjula","nalini","rohini","seeta","sita","tara","usha","vasanti","bharti","deepa","gauri","hema","jaya","lata","mamta","neha","rashmi","shanti","tulsi","varsha","aisha","bina","durga","esha","gita","hansa","jyoti","kajal","leela","maya","nisha","parul","rani","simran","tanvi","urvashi","vibha","amrita","bindu","charu","devika","ekta","garima","indu","komal","lavanya","namita","priti","sakshi","vandana","manisha","nidhi","rachna","shilpa","tanya","vaidehi","kiran","anjali","archana","asha","bhavna","chetna","darshana","gitanjali","harsha","jagruti","kanchan","latika","ojaswini","padmini","rajni","savita","shobha","smita","sudha","suman","supriya","ujwala","vimala","yamuna","zeenat","farah","yasmin","zoya","wafa"];
var DG_MALE=["male","man","madhur","manohar","bashkar","bhaskar","valluvar","mohan","gagan","midhun","niranjan","hemant","ravi","prabhat","rishi","david","daniel","alex","fred","thomas","arjun","rohit","amit","rahul","vikram","sanjay","rajesh","suresh","anil","sunil","prasad","krishna","shiva","vishnu","ganesh","karthik","surya","aditya","varun","nikhil","pradeep","deepak","ashok","manoj","vijay","ajay","sachin","naveen","praveen","harish","girish","satish","ramesh","mahesh","dinesh","rakesh","mukesh","yogesh","lokesh","bhavesh","jignesh","alpesh","kalpesh","ritesh","hitesh","mitesh","nilesh","paresh","shankar","narayan","balaji","venkat","srinivas","anand","chandra","prakash","kishore","manish","ashish","nitin","vipin","arun","tarun","karan","gaurav","saurav","abhishek","vivek","alok","pankaj","neeraj","dheeraj","suraj","balram","jagdish","narendra","surendra","mahendra","rajendra","devendra","jitendra","dharmendra","virendra","upendra","lokendra","yogendra","bhupendra","raghavendra","shailendra","kumar","raj","dev","omkar","sandeep","kuldeep","pradeep","rajiv","sanjiv","ashutosh","avinash","bharat","chetan","dattatraya","eknath","gajanan","hanuman","indrajeet","jayant","kailas","laxman","madhav","nagnath","pandurang","ramdas","shridhar","tukaram","uttam","vasant","yashwant","abdul","imran","salman","shahrukh","aamir","irfan","javed","kabir","nadeem","osman","raheem","sameer","tariq","wasim","yusuf","zafar","anwar","bilal","faisal","hamid","iqbal","jamal","khalid","latif","majid","nasir","qasim","rashid","sajid","tahir","umar","wahid","yasin","zahid"];
DG_FEMALE.push("aria","jenny","sonia","libby","emma","ava","joanna","amy","nicole","michelle","ana","clara","natasha","allison","susan","catherine","isha","aanya","diya","kiara","myra","saanvi","advika","anika","navya","prisha","aadhya","ira","mira","naina","tanya","zara");
DG_MALE.push("ryan","christopher","eric","guy","brian","matthew","justin","joey","kevin","george","arthur","kabir","aarav","vivaan","aditya","vihaan","reyansh","krishna","ishaan","shaurya","atharv","advait","dhruv","kabir","rudra","yash","om","devansh","aayan","shlok");
function dgClassify(voice){
 var n=" "+String((voice&&voice.name)||"").toLowerCase().replace(/[^a-z]+/g," ")+" ";
 var i;
 for(i=0;i<DG_FEMALE.length;i++)if(n.indexOf(" "+DG_FEMALE[i]+" ")>-1)return "female";
 for(i=0;i<DG_MALE.length;i++)if(n.indexOf(" "+DG_MALE[i]+" ")>-1)return "male";
 return null;
}
function dgAllVoices(){
 if(!window.speechSynthesis)return [];
 try{return speechSynthesis.getVoices()||[]}catch(e){return []}
}
function dgVoicesFor(code){
 var prefix=dgBcpFor(code).split("-")[0].toLowerCase();
 var list=dgAllVoices().filter(function(v){
  return (v.lang||"").toLowerCase().replace("_","-").indexOf(prefix)===0;
 });
 var fallback=false;
 if(!list.length&&code==="sa"){
  list=dgAllVoices().filter(function(v){return (v.lang||"").toLowerCase().indexOf("hi")===0});
  fallback=list.length>0;
 }
 return {list:list,fallback:fallback};
}
/* Rank device voices by clarity: exact locale first, then natural/neural
   engine names (Natural, Neural, WaveNet, Google, Microsoft, Enhanced),
   with robotic/compact engines pushed to the bottom. Gender choice is
   honoured inside this ranking — women's voice by default, men's voice
   only when chosen, pitch never shifted to fake either. */
function dgVoiceScore(v,code){
 var n=String((v&&v.name)||"").toLowerCase();
 var lang=String((v&&v.lang)||"").toLowerCase().replace(/_/g,"-");
 var bcp=dgBcpFor(code).toLowerCase(),score=0;
 if(lang===bcp)score+=60;
 else if(lang.split("-")[0]===bcp.split("-")[0])score+=12;
 if(/natural/.test(n))score+=50;
 if(/neural/.test(n))score+=48;
 if(/wavenet|studio|journey/.test(n))score+=44;
 if(/\bgoogle\b/.test(n))score+=40;
 if(/\bmicrosoft\b/.test(n))score+=36;
 if(/enhanced|premium/.test(n))score+=34;
 if(/\bonline\b/.test(n))score+=24;
 if(/\bsiri\b/.test(n))score+=18;
 if(/swara|neerja|kalpana|lekha|veena|pallavi|shruti|madhur|prabhat|aarohi|dhwani/.test(n))score+=18;
 if(/compact/.test(n))score-=45;
 if(/espeak|robot|synthetic|festival|flite|eloquence|sapi/.test(n))score-=55;
 if(/\bdesktop\b/.test(n))score-=6;
 if(v&&v.default)score+=4;
 if(v&&v.localService)score+=8; /* on-device: no network stutter */
 return score;
}
function dgRankedVoices(code){
 var got=dgVoicesFor(code);
 var sorted=got.list.slice().sort(function(a,b){
  var d=dgVoiceScore(b,code)-dgVoiceScore(a,code);
  if(d)return d;
  return String(a.name||"").localeCompare(String(b.name||""));
 });
 return {list:sorted,fallback:got.fallback};
}
function dgPickVoice(code,genderWanted,exactName){
 var got=dgRankedVoices(code),list=got.list;
 if(!list.length)return {voice:null,list:list,fallback:got.fallback,genderMatched:false};
 if(exactName){
  var exact=list.filter(function(v){return v.name===exactName})[0];
  if(exact)return {voice:exact,list:list,fallback:got.fallback,
   genderMatched:dgClassify(exact)===genderWanted,exact:true,
   score:dgVoiceScore(exact,code)};
 }
 var matched=list.filter(function(v){return dgClassify(v)===genderWanted});
 if(matched.length)return {voice:matched[0],list:list,fallback:got.fallback,
  genderMatched:true,score:dgVoiceScore(matched[0],code)};
 return {voice:list[0],list:list,fallback:got.fallback,genderMatched:false,
  score:dgVoiceScore(list[0],code)};
}
function dgCurrentPick(){
 var code=dgCode(),pref=dgPref(code);
 var prep=dgPreparedSync();
 var spokenCode=prep?prep.spokenCode:code;
 return dgPickVoice(spokenCode,pref.gender,pref.voiceName);
}

/* ---------- narration text preparation (before Play, never mid-sentence) ---------- */
function dgLecture(){return LECTURES.filter(function(x){return x.id===lecVid.id})[0]||null}
function dgPreparedSync(){
 if(!lecVid.id)return null;
 return DG.prepared[lecVid.id+"|"+dgCode()]||null;
}
function dgPrepare(lec,code){
 if(!lec)return Promise.resolve(null);
 var key=lec.id+"|"+code;
 if(DG.prepared[key])return Promise.resolve(DG.prepared[key]);
 if(DG.preparing[key])return DG.preparing[key];
 var scenes=(lecVid.id===lec.id&&lecVid.scenes&&lecVid.scenes.length)?lecVid.scenes:lecScenes(lec).scenes;
 var p;
 if(code==="en"||code==="hi"){
  p=Promise.resolve({texts:scenes.map(function(s){return code==="en"?s.en:s.hi}),
   spokenCode:code,fallback:false});
 }else if(typeof window.dgTranslate==="function"){
  p=window.dgTranslate(scenes.map(function(s){return s.en}),code,"en").then(function(res){
   var ok=res&&!res.failed&&res.some(function(t,i){return t&&t!==scenes[i].en});
   if(ok)return {texts:res.slice(),spokenCode:code,fallback:false};
   return {texts:scenes.map(function(s){return s.hi}),spokenCode:"hi",fallback:true};
  }).catch(function(){
   return {texts:scenes.map(function(s){return s.hi}),spokenCode:"hi",fallback:true};
  });
 }else{
  p=Promise.resolve({texts:scenes.map(function(s){return s.hi}),spokenCode:"hi",fallback:true});
 }
 DG.preparing[key]=p.then(function(prep){
  DG.prepared[key]=prep;delete DG.preparing[key];return prep;
 });
 return DG.preparing[key];
}
function dgSpokenText(idx){
 var prep=dgPreparedSync(),s=lecVid.scenes[idx];
 if(prep&&prep.texts[idx])return prep.texts[idx];
 if(!s)return "";
 return dgCode()==="en"?s.en:s.hi;
}


/* ---------- narration text cleaning + smooth phrase splitting ----------
   The displayed subtitle/transcript keeps the original text; only the
   spoken copy is cleaned. Symbols, markdown, brackets and doubled
   punctuation that make TTS stumble are removed, common abbreviations
   are expanded, and long sentences are split at natural commas and
   conjunctions into short phrases. A quoted shloka and its meaning are
   separate utterances. Every phrase of the whole lecture is still
   held in the rolling queue, so splitting never opens an air gap. */
function dgCleanSpeechText(text,code){
 var deva=(code==="hi"||code==="sa"||code==="mr");
 var t=String(text||"");
 t=t.replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1");
 /* bare web addresses are print furniture (source notes); a listener
    cannot use a percent-encoded URL, so it is not spoken. An email
    address is spoken in words so it can be noted down. */
 t=t.replace(/\b(?:https?:\/\/|www\.)[^\s<>"')\]]+/gi," ");
 t=t.replace(/\b([\w.+-]+)@([\w-]+(?:\.[\w-]+)+)\b/g,function(m,user,host){
  host=host.replace(/thedivinegurukul/i,"the divine gurukul");
  return user.replace(/[._+-]+/g," ")+" at "+host.replace(/\./g," dot ")});
 t=t.replace(/\bthedivinegurukul\.in\b/gi,"the divine gurukul dot in");
 t=t.replace(/\[\s*\d+\s*\]/g," ");                 /* citation markers */
 t=t.replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g," "); /* emoji */
 t=t.replace(/[•·▪◦●○◆◇■□★☆✓✔✕✖✗→←↑↓↔⇒▶⏸⏹♥♡⚠❧⬇⧉↺⛶⌕▾›\uFE0F]/g," ");
 t=t.replace(/ॐ/g,deva?"ओम्":"Om");
 /* IAST diacritics (Rāma, Gītā, Kṛṣṇa) are mangled or skipped by most
    device voices; speak them as plain letters with long vowels kept:
    Rāma -> Raama, Gītā -> Geetaa, Kṛṣṇa -> Krishna, Śiva -> Shiva.
    Devanagari text is untouched (different codepoints). */
 var iast={"ā":"aa","ī":"ee","ū":"oo","ṛ":"ri","ṝ":"ree","ḷ":"li",
  "ṅ":"n","ñ":"n","ṭ":"t","ḍ":"d","ṇ":"n","ś":"sh","ṣ":"sh",
  "ḥ":"h","ṃ":"m","ṁ":"m","ḹ":"lee","ē":"e","ō":"o","Ā":"Aa","Ī":"Ee","Ū":"Oo","Ṛ":"Ri","Ṝ":"Ree",
  "Ḷ":"Li","Ḹ":"Lee","Ṁ":"M","Ē":"E","Ō":"O","Ṅ":"N","Ñ":"N","Ṭ":"T","Ḍ":"D","Ṇ":"N","Ś":"Sh",
  "Ṣ":"Sh","Ḥ":"H","Ṃ":"M","é":"e","è":"e","ê":"e","á":"a",
  "à":"a","í":"i","ó":"o","ú":"u"};
 t=t.replace(/[āīūṛṝḷḹṅñṭḍṇśṣḥṃṁēōĀĪŪṚṜḶḸṀĒŌṄÑṬḌṆŚṢḤṂéèêáàíóú]/g,
  function(c){return iast[c]||c});
 /* common abbreviations, expanded so they are spoken as words */
 t=t.replace(/\be\.g\./gi,"for example").replace(/\bi\.e\./gi,"that is")
  .replace(/\betc\./gi,"and so on").replace(/\bvs\./gi,"versus")
  .replace(/\bapprox\./gi,"approximately").replace(/\bDr\./g,"Doctor")
  .replace(/\bProf\./g,"Professor").replace(/\bMr\./g,"Mister")
  .replace(/\bMrs\./g,"Missus").replace(/\bMs\./g,"Miss")
  .replace(/\bSr\./g,"Senior").replace(/\bJr\./g,"Junior")
  .replace(/\bNo\.(?=\s*\d)/g,"Number").replace(/\bfig\./gi,"figure")
  .replace(/डॉ\./g,"डॉक्टर").replace(/प्रो\./g,"प्रोफेसर");
 /* scholarly abbreviations found in the book source notes: pp./vol./
    viz. would otherwise be spelled letter by letter or split the
    sentence at the dot */
 t=t.replace(/\bpp\.(?=\s*[0-9०-९])/gi,deva?"पृष्ठ":"pages")
  .replace(/\bp\.(?=\s*[0-9०-९])/gi,deva?"पृष्ठ":"page")
  .replace(/\bvol\.(?=\s*[0-9०-९])/gi,deva?"खंड":"volume")
  .replace(/\bch\.(?=\s*[0-9०-९])/gi,deva?"अध्याय":"chapter")
  .replace(/\bviz\./gi,deva?"अर्थात":"namely")
  .replace(/\bcf\./gi,deva?"तुलना करें":"compare");
 /* author initials, ISO dates, grouped numbers, units and licence
    strings in spoken form: "T. Ganapati" and "M. M. Pathak" must not
    split into one-letter sentences at each dot, 2026-12-15 is a date
    not a range, 3,983 / 1,00,000 is one number the phrase splitter
    must never cut at its comma, and 500g / 30 ml are words. */
 t=t.replace(/\bed\.\s*(?=[A-Z(])/gi,deva?"संपादक ":"edited by ")
  .replace(/(\d(?:st|nd|rd|th))\s+ed\./gi,"$1 edition")
  .replace(/\btrans\.\s*(?=[A-Z(])/gi,deva?"अनुवादक ":"translated by ")
  .replace(/\b(?:c|ca)\.\s*(?=[0-9०-९])/gi,deva?"लगभग ":"about ");
 t=t.replace(/\b([A-Z])\.\s*(?=[A-Z]\.)/g,"$1 ")
  .replace(/\b([A-Z])\.\s+(?=[A-Z][a-z]{2,})/g,function(m,ini,off,str){
   var next=str.slice(off+m.length);
   return /^(The|This|That|Then|There|It|In|On|For|And|But|He|She|They|We|You|His|Her|Its)\b/.test(next)?m:ini+" "});
 var dgMonths=deva?["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"]
  :["January","February","March","April","May","June","July","August","September","October","November","December"];
 t=t.replace(/\b((?:19|20)\d\d)-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\b/g,
  function(m,y,mo,d){return (+d)+" "+dgMonths[+mo-1]+" "+y});
 t=t.replace(/(?<![0-9०-९,])[0-9०-९]{1,3}(?:,[0-9०-९]{2,3})+(?![0-9०-९,])/g,
  function(m){return m.replace(/,/g,"")});
 /* math symbols and per-unit rates in spoken form, before the unit
    expansion below can break them: 60 km/h is "60 kilometres per
    hour" (never "kilometres or h"), 0.75x speed labels and 2 x 3 are
    "times", Rosa x centifolia keeps only the names, Rs 10/- drops
    the print slash, -5 and +91 keep their sign as a word, and
    comparisons keep their meaning instead of being stripped with
    the brackets further down. */
 var dgPerUnit=deva?{km:"किलोमीटर",m:"मीटर",cm:"सेंटीमीटर",mm:"मिलीमीटर",
   kg:"किलोग्राम",g:"ग्राम",mg:"मिलीग्राम",ml:"मिलीलीटर",l:"लीटर",
   hr:"घंटा",h:"घंटा",min:"मिनट",s:"सेकंड",day:"दिन"}
  :{km:"kilometres",m:"metres",cm:"centimetres",mm:"millimetres",
   kg:"kilograms",g:"grams",mg:"milligrams",ml:"millilitres",l:"litres",
   hr:"hour",h:"hour",min:"minute",s:"second",day:"day"};
 t=t.replace(/([0-9०-९]+(?:\.[0-9]+)?)\s*(km|cm|mm|kg|mg|ml|hr|min|m|g|l|h|s)\s*\/\s*(km|cm|mm|kg|mg|ml|hr|min|day|m|g|l|h|s)\b/gi,
  function(m,n,a,b){
   var wa=dgPerUnit[a.toLowerCase()],wb=dgPerUnit[b.toLowerCase()];
   if(!deva){if(+n===1)wa=wa.replace(/s$/,"");wb=wb.replace(/s$/,"")}
   return n+" "+wa+" "+(deva?"प्रति":"per")+" "+wb});
 t=t.replace(/\b([A-Za-z]+)\/(day|hour|week|month|year)\b/gi,
   "$1 "+(deva?"प्रति":"per")+" $2");
 t=t.replace(/\/-/g," ");
 t=t.replace(/([0-9०-९]+)\s*×\s*([0-9०-९]+)/g,
    "$1 "+(deva?"गुणा":"times")+" $2")
  .replace(/([0-9]+)\s*x\s*([0-9]+)/g,function(m,a,b){
    /* 192x192 is a size ("by"), 2x3 a sum ("times") */
    var w=(a.length>1||b.length>1)?(deva?"बाय":"by"):(deva?"गुणा":"times");
    return a+" "+w+" "+b})
  .replace(/([0-9०-९])\s*×(?![0-9०-९A-Za-z])/g,
    "$1 "+(deva?"गुणा":"times"))
  .replace(/([A-Za-z])\s*×\s*([A-Za-z])/g,"$1 $2")
  .replace(/([0-9०-९]+)\s*÷\s*([0-9०-९]+)/g,
    "$1 "+(deva?"बटा":"divided by")+" $2");
 if(deva){
  t=t.replace(/([0-9०-९]+|[A-Za-z])\s*≤\s*([0-9०-९]+|[A-Za-z])/g,"$1, $2 से कम या बराबर")
   .replace(/([0-9०-९]+|[A-Za-z])\s*≥\s*([0-9०-९]+|[A-Za-z])/g,"$1, $2 से अधिक या बराबर")
   .replace(/([0-9०-९]+|[A-Za-z])\s*≠\s*([0-9०-९]+|[A-Za-z])/g,"$1, $2 के बराबर नहीं")
   .replace(/([0-9०-९]+|[A-Za-z])\s*<\s*([0-9०-९]+|[A-Za-z])/g,"$1, $2 से कम")
   .replace(/([0-9०-९]+|[A-Za-z])\s*>\s*([0-9०-९]+|[A-Za-z])/g,"$1, $2 से अधिक");
 }else{
  t=t.replace(/([0-9]+|[A-Za-z])\s*≤\s*([0-9]+|[A-Za-z])/g,"$1 less than or equal to $2")
   .replace(/([0-9]+|[A-Za-z])\s*≥\s*([0-9]+|[A-Za-z])/g,"$1 greater than or equal to $2")
   .replace(/([0-9]+|[A-Za-z])\s*≠\s*([0-9]+|[A-Za-z])/g,"$1 not equal to $2")
   .replace(/([0-9]+|[A-Za-z])\s*<\s*([0-9]+|[A-Za-z])/g,"$1 less than $2")
   .replace(/([0-9]+|[A-Za-z])\s*>\s*([0-9]+|[A-Za-z])/g,"$1 greater than $2");
 }
 t=t.replace(/≈\s*/g,deva?"लगभग ":"approximately ")
  .replace(/√\s*/g,deva?"वर्गमूल ":"square root of ")
  .replace(/∞/g,deva?" अनंत ":" infinity ")
  .replace(/[½]/g,deva?" आधा ":" one half ")
  .replace(/[¼]/g,deva?" एक चौथाई ":" one quarter ")
  .replace(/[¾]/g,deva?" तीन चौथाई ":" three quarters ")
  .replace(/[⅓]/g,deva?" एक तिहाई ":" one third ")
  .replace(/[⅔]/g,deva?" दो तिहाई ":" two thirds ")
  .replace(/[₀₁₂₃₄₅₆₇₈₉]/g,function(c){
    return "₀₁₂₃₄₅₆₇₈₉".indexOf(c)});
 t=t.replace(/(^|[\s(,])[-−](?=[0-9०-९₹$])/g,
    "$1"+(deva?"ऋण ":"minus "))
  .replace(/([A-Za-z])−(?![0-9०-९])/g,"$1 "+(deva?"ऋण":"minus"))
  .replace(/([A-Za-z])\+(?![0-9A-Za-z])/g,"$1 "+(deva?"धन":"plus"))
  .replace(/(^|[\s(,])\+(?=[0-9०-९])/g,
    "$1"+(deva?"धन ":"plus "))
  .replace(/([0-9A-Za-z])\s*=\s*([0-9A-Za-z])/g,
    "$1 "+(deva?"बराबर":"equals")+" $2");
 var dgUnits=deva?{ml:"मिलीलीटर",mg:"मिलीग्राम",kg:"किलोग्राम",km:"किलोमीटर",
   cm:"सेंटीमीटर",mm:"मिलीमीटर",g:"ग्राम"}
  :{ml:"millilitres",mg:"milligrams",kg:"kilograms",km:"kilometres",
   cm:"centimetres",mm:"millimetres",g:"grams"};
 t=t.replace(/([0-9०-९]+(?:\.[0-9]+)?)\s*(ml|mg|kg|km|cm|mm|g)\b/gi,
  function(m,n,u){var w=dgUnits[u.toLowerCase()];
   if(!deva&&+n===1)w=w.replace(/s$/,"");return n+" "+w});
 /* remaining measures, Hindi dotted units, the era mark and the
    acronyms a listener actually meets: 6 ft and 4.5 m are words
    (m/l need the space, so version strings stay untouched), a Hindi
    voice says इंच for inch, 30 मि.ली. must not split at its dots,
    शताब्दी ई. is ईस्वी, and PDF/UPI/MRP are spelled letter by letter
    instead of guessed as words. Displayed text is untouched. */
 t=t.replace(/([0-9०-९]+(?:\.[0-9]+)?)\s*ft\b/gi,function(m,n){
   return n+" "+(deva?"फ़ीट":(+n===1?"foot":"feet"))})
  .replace(/([0-9०-९]+(?:\.[0-9]+)?)\s+(m|l)\b/gi,function(m,n,u){
   var w=u.toLowerCase()==="m"?(deva?"मीटर":"metres"):(deva?"लीटर":"litres");
   if(!deva&&+n===1)w=w.replace(/s$/,"");return n+" "+w});
 if(deva)t=t.replace(/([0-9०-९]+(?:\.[0-9]+)?)\s*inch(?:es)?\b/gi,"$1 इंच");
 t=t.replace(/मि\.ली\./g,"मिलीलीटर").replace(/मि\.ग्रा\./g,"मिलीग्राम")
  .replace(/से\.मी\./g,"सेंटीमीटर").replace(/कि\.मी\./g,"किलोमीटर")
  .replace(/कि\.ग्रा\./g,"किलोग्राम")
  .replace(/ई\.पू\./g,"ईसा पूर्व")
  .replace(/(शताब्दी|सदी|[0-9०-९])\s*ई\.(?![\u0900-\u097F])/g,"$1 ईस्वी");
 t=t.replace(/\bPDF\b/g,"P D F").replace(/\bUPI\b/g,"U P I")
  .replace(/\bMRP\b/g,"M R P");
 t=t.replace(/\bCC\s+BY(-NC)?(-SA)?\b/g,function(m,nc,sa){
  return "C C B Y"+(nc?" N C":"")+(sa?" S A":"")});
 /* money is spoken amount-first: ₹10 is "10 rupees" (never "rupees
    10"), $1 is "1 dollar", ₹89.75 is rupees and paise, $18.40 is
    dollars and cents, and a scale word keeps the decimal spoken as
    a point (₹1.5 crore). Runs after grouped numbers are ungrouped
    and before the decimal-point rule below. */
 var dgCurNum=function(s){return +String(s).replace(/[०-९]/g,
  function(d){return "०१२३४५६७८९".indexOf(d)})};
 var dgMoney=function(sym,whole,frac,scale){
  var rupee=(sym==="₹"||/^rs/i.test(sym)||/^inr$/i.test(sym));
  var unit=rupee?(deva?"रुपये":"rupees"):(deva?"डॉलर":"dollars");
  var one=rupee?(deva?"रुपया":"rupee"):(deva?"डॉलर":"dollar");
  var sub=rupee?(deva?"पैसे":"paise"):(deva?"सेंट":"cents");
  var and=deva?"और":"and";
  if(scale)return whole+(frac?"."+frac:"")+" "+scale+" "+unit;
  var subVal=frac?dgCurNum((frac+"0").slice(0,2)):0;
  if(dgCurNum(whole)===0&&subVal)return subVal+" "+sub;
  var main=whole+" "+(dgCurNum(whole)===1&&!subVal?one:unit);
  return subVal?main+" "+and+" "+subVal+" "+sub:main};
 t=t.replace(/(₹|\$|\bRs\.?|\bINR)\s*([0-9०-९]+)\s*[-–—]\s*(?:₹|\$)?\s*([0-9०-९]+)\b/gi,
   function(m,sym,a,b){return a+" "+(deva?"से":"to")+" "+
    dgMoney(sym,b,null,null)});
 t=t.replace(/(₹|\$|\bRs\.?|\bINR)\s*([0-9०-९]+)(?:\.([0-9०-९]{1,2}))?(?:\s+(lakh|crore|thousand|million|billion)\b)?/gi,
   function(m,sym,whole,frac,scale){
    return dgMoney(sym,whole,frac,scale?scale.toLowerCase():null)});
 /* Roman numerals are read as letters ("Aksharachandas eye eye");
    speak the number instead. Multi-letter numerals convert anywhere,
    single I/V/X only after a division word so the pronoun I and
    versus stay untouched. Digits let each language voice say the
    number in its own tongue. */
 var roman={II:2,III:3,IV:4,VI:6,VII:7,VIII:8,IX:9,XI:11,XII:12,
  XIII:13,XIV:14,XV:15,XVI:16,XVII:17,XVIII:18,XIX:19,XX:20};
 t=t.replace(/\b(Part|Chapter|Book|Volume|Canto|Adhyaya|Section)\s+(I|V|X)\b/g,
   function(m,w,r){return w+" "+({I:1,V:5,X:10}[r])});
 t=t.replace(/\b(II|III|IV|VI|VII|VIII|IX|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX)\b/g,
   function(m){return String(roman[m])});
 /* print symbols: degrees and powers are words, footnote daggers and
    section/paragraph marks are furniture and are not spoken */
 t=t.replace(/°\s*C\b/g,deva?" डिग्री सेल्सियस":" degrees Celsius")
  .replace(/°\s*F\b/g,deva?" डिग्री फ़ारेनहाइट":" degrees Fahrenheit")
  .replace(/°/g,deva?" डिग्री ":" degrees ")
  .replace(/²/g,deva?" वर्ग ":" squared ")
  .replace(/³/g,deva?" घन ":" cubed ")
  .replace(/[¹⁴⁵⁶⁷⁸⁹⁰]/g," ")
  .replace(/±/g,deva?" धन या ऋण ":" plus or minus ")
  .replace(/[†‡§¶]/g," ")
  .replace(/\u00a0/g," ").replace(/\u00ad/g,"");
 /* clock times, durations, abbreviated months and IST in spoken
    form: the daily timeline (04:30 Brahma Muhurta ... 19:30), the
    panchanga (~19:16 IST, 14 Dec 2026) and the timer buttons
    (5 min) must not be left for the voice to guess at. A bare
    H:MM with hour 1-12 is left alone — it may be a verse reference
    (Gita 2:47) — unless am/pm, IST or बजे marks it as a clock. */
 var dgClock=function(h24,min,sec){
  var period=deva?(h24>=4&&h24<12?"सुबह":h24>=12&&h24<17?"दोपहर":
    h24>=17&&h24<21?"शाम":"रात")
   :(h24>=4&&h24<12?"in the morning":h24>=12&&h24<17?"in the afternoon":
    h24>=17&&h24<21?"in the evening":"at night");
  var h12=h24%12;if(h12===0)h12=12;
  if(deva)return period+" "+h12+(min===0?" बजे":" बजकर "+min+" मिनट")+
   (sec?" "+sec+" सेकंड":"");
  var spoken=h12+(min===0?" o'clock":min<10?" oh "+min:" "+min)+
   (sec?" and "+sec+" seconds":"");
  return spoken+" "+period};
 t=t.replace(/\b(0?\d|1\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?\s*([ap])\.?m\.?\b/gi,
   function(m,h,min,sec,ap){
    var h24=(+h)%12;if(ap.toLowerCase()==="p")h24+=12;
    return dgClock(h24,+min,sec?+sec:0)});
 t=t.replace(/\b(0\d|1[3-9]|2[0-3]):([0-5]\d)(?::([0-5]\d))?\b/g,
   function(m,h,min,sec){return dgClock(+h,+min,sec?+sec:0)});
 t=t.replace(/\b(1[0-2]|[1-9]):([0-5]\d)(?=\s*(?:IST\b|बजे))/g,
   function(m,h,min){return dgClock(+h,+min,0)});
 t=t.replace(/\b(1[0-2]|0?[1-9])\s*([ap])\.?m\.?\b/gi,function(m,h,ap){
   var h24=(+h)%12;if(ap.toLowerCase()==="p")h24+=12;
   return dgClock(h24,0,0)});
 t=t.replace(/\bIST\b/g,deva?"भारतीय मानक समय":"Indian Standard Time");
 var dgMonthAbbr={jan:0,feb:1,mar:2,apr:3,jun:5,jul:6,aug:7,sep:8,
  sept:8,oct:9,nov:10,dec:11};
 t=t.replace(/\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+(\d{4})\b/gi,
   function(m,d,mo,y){return d+" "+dgMonths[dgMonthAbbr[mo.toLowerCase()]]+" "+y})
  .replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/gi,
   function(m,mo,d,y){return d+" "+dgMonths[dgMonthAbbr[mo.toLowerCase()]]+" "+y});
 t=t.replace(/\b(\d+)\s*(hrs?|mins?|secs?)\b/gi,function(m,n,u){
   var kind=u.toLowerCase().charAt(0);
   var w=deva?(kind==="h"?"घंटे":kind==="m"?"मिनट":"सेकंड")
    :(kind==="h"?"hours":kind==="m"?"minutes":"seconds");
   if(!deva&&+n===1)w=w.replace(/s$/,"");
   return n+" "+w})
  .replace(/\b(\d{1,3})s\b/g,function(m,n){
   return n+" "+(deva?"सेकंड":(+n===1?"second":"seconds"))});
 /* symbols spoken as words */
 t=t.replace(/&/g,deva?" और ":" and ")
  .replace(/%/g,deva?" प्रतिशत ":" percent ")
  .replace(/₹/g,deva?" रुपये ":" rupees ")
  .replace(/\$/g," dollars ")
  .replace(/\s=\s/g," equals ").replace(/\s\+\s/g," plus ");
 /* brackets: keep the words, drop the fences, breathe with commas */
 t=t.replace(/[\[\]{}【】「」<>]/g," ")
  .replace(/\(/g,", ").replace(/\)/g,", ");
 t=t.replace(/[“”"]/g," ").replace(/’/g,"'");
 /* verse-number markers first, before dashes become commas:
    ॥१॥, ॥ 1 ॥, ॥१.२॥, ॥१–२॥ and ।१। / । १ । forms are print
    furniture, never spoken; meaningful prose numbers stay */
 t=t.replace(/॥\s*[०-९0-9]+(?:\s*[.,\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*॥/g,". ")
  .replace(/।\s*[०-९0-9]+(?:\s*[.,\-–—:/]\s*[०-९0-9]+)*\s*[.]?\s*।/g,"। ");
 t=t.replace(/॥/g,". ");
 /* a numeric range with an en/em dash is "to", not a comma pause */
 t=t.replace(/([0-9०-९])\s*[–—]\s*([0-9०-९])/g,
   "$1 "+(deva?"से":"to")+" $2");
 t=t.replace(/[—–]/g,", ").replace(/\s-\s/g,", ");
 t=t.replace(/\.{3,}|…/g,". ");
 /* numbers in spoken form, after verse markers are gone: a reference
    like 2.47 must not split into two sentences at the dot, a range
    1-3 is "1 to 3" (never "1 minus 3"), 24+44 is a sum, 1/2 a half,
    and era marks are words. Displayed text is untouched. */
 var DIG="[0-9०-९]";
 t=t.replace(new RegExp("("+DIG+")\\.("+DIG+")","g"),
    "$1 "+(deva?"दशमलव":"point")+" $2")
  .replace(new RegExp("("+DIG+")\s*[-]\s*("+DIG+")","g"),
    "$1 "+(deva?"से":"to")+" $2")
  .replace(new RegExp("("+DIG+")\s*\\+\s*("+DIG+")","g"),
    "$1 "+(deva?"जोड़":"plus")+" $2")
  .replace(new RegExp("("+DIG+")\\+(?![0-9०-९])","g"),
    "$1 "+(deva?"से अधिक":"plus"))
  .replace(new RegExp("~\s*("+DIG+")","g"),
    (deva?"लगभग ":"approximately ")+"$1");
 var frac={"1/2":deva?"आधा":"one half","1/3":deva?"एक तिहाई":"one third",
  "1/4":deva?"एक चौथाई":"one quarter","3/4":deva?"तीन चौथाई":"three quarters",
  "१/२":"आधा","१/३":"एक तिहाई","१/४":"एक चौथाई","३/४":"तीन चौथाई"};
 t=t.replace(new RegExp("("+DIG+"+)\s*/\s*("+DIG+"+)","g"),
  function(m,a,b){return frac[a+"/"+b]||(a+" "+(deva?"बटा":"by")+" "+b)});
 t=t.replace(/\bBCE\b/g,deva?"ईसा पूर्व":"before the common era")
  .replace(/\bCE\b/g,deva?"ईस्वी":"of the common era")
  .replace(/\bBC\b/g,deva?"ईसा पूर्व":"before Christ")
  .replace(/\bAD\b/g,deva?"ईस्वी":"anno Domini")
  .replace(/पृ\.(?=\s*[0-9०-९])/g,"पृष्ठ");
 t=t.replace(/(\d):(\d)/g,"$1\u2236$2").replace(/[:;]/g,", ").replace(/\u2236/g,":");
 t=t.replace(/([A-Za-z\u0900-\u097F])\/([A-Za-z\u0900-\u097F])/g,
   "$1 "+(deva?"या":"or")+" $2").replace(/\//g," ");
 t=t.replace(/[*_`#~^|\\]/g," ");
 /* ordinals and shouted words are read as plain words: every ordinal
    keeps its ordinal sound (11th eleventh, 21st twenty-first, 101st
    one hundred first), Hindi ordinals in Hindi speech */
 var dgOrdEn=function(n){
  var o=["","first","second","third","fourth","fifth","sixth","seventh",
   "eighth","ninth","tenth","eleventh","twelfth","thirteenth","fourteenth",
   "fifteenth","sixteenth","seventeenth","eighteenth","nineteenth"],
  c=["","one","two","three","four","five","six","seven","eight","nine",
   "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen",
   "seventeen","eighteen","nineteen"],
  tensO=["","","twentieth","thirtieth","fortieth","fiftieth","sixtieth",
   "seventieth","eightieth","ninetieth"],
  tensC=["","","twenty","thirty","forty","fifty","sixty","seventy",
   "eighty","ninety"];
  if(n<20)return o[n];
  if(n<100){var r=n%10;return r?tensC[(n-r)/10]+"-"+o[r]:tensO[n/10]}
  if(n<1000){var h=Math.floor(n/100),m=n%100;
   return c[h]+" hundred"+(m?" "+dgOrdEn(m):"th")}
  if(n<10000){var k=Math.floor(n/1000),q=n%1000;
   return c[k]+" thousand"+(q?" "+dgOrdEn(q):"th")}
  return null};
 var dgOrdHi={1:"पहला",2:"दूसरा",3:"तीसरा",4:"चौथा",5:"पाँचवाँ",6:"छठा",
  7:"सातवाँ",8:"आठवाँ",9:"नौवाँ",10:"दसवाँ",11:"ग्यारहवाँ",12:"बारहवाँ",
  13:"तेरहवाँ",14:"चौदहवाँ",15:"पंद्रहवाँ",16:"सोलहवाँ",17:"सत्रहवाँ",
  18:"अठारहवाँ",19:"उन्नीसवाँ",20:"बीसवाँ",21:"इक्कीसवाँ",22:"बाईसवाँ",
  23:"तेईसवाँ",24:"चौबीसवाँ",25:"पच्चीसवाँ",26:"छब्बीसवाँ",27:"सत्ताईसवाँ",
  28:"अट्ठाईसवाँ",29:"उनतीसवाँ",30:"तीसवाँ",31:"इकतीसवाँ",40:"चालीसवाँ",
  50:"पचासवाँ",60:"साठवाँ",70:"सत्तरवाँ",80:"अस्सीवाँ",90:"नब्बेवाँ",
  100:"सौवाँ",1000:"हज़ारवाँ"};
 t=t.replace(/\b(\d{1,4})(?:st|nd|rd|th)\b/gi,function(m,n){
   n=+n;if(!n)return m;
   if(deva)return dgOrdHi[n]||(n+"वाँ");
   return dgOrdEn(n)||m})
  /* Hindi digit-ordinals (11वीं शताब्दी, १ला अध्याय) are read digit
     by digit plus a stray suffix; speak the ordinal word, keeping
     the gender/oblique form the suffix carries */
  .replace(/([0-9०-९]{1,4})(ला|ली|ले|रा|री|रे|था|थी|थे|वाँ|वीं|वें|वा|वी|वे)(?![\u0900-\u097F])/g,
   function(m,num,suf){
    var n=+String(num).replace(/[०-९]/g,function(d){
     return "०१२३४५६७८९".indexOf(d)});
    if(!n)return m;
    if(!deva)return dgOrdEn(n)||m;
    var base=dgOrdHi[n];
    if(!base)return n+suf;
    if(/ीं?$/.test(suf))return base.replace(/ाँ$/,"ीं").replace(/ा$/,"ी");
    if(/ें?$/.test(suf))return base.replace(/ाँ$/,"ें").replace(/ा$/,"े");
    return base})
  .replace(/\b[A-Z]{4,}\b/g,function(w){
    return w.charAt(0)+w.slice(1).toLowerCase()});
 /* tidy punctuation so the voice never trips on it */
 t=t.replace(/([.!?,।])\1+/g,"$1").replace(/\?!|!\?/g,"?")
  .replace(/।\s*\./g,"।").replace(/\.\s*।/g,"।")
  .replace(/\s+([,.!?।])/g,"$1").replace(/,\s*,/g,",")
  .replace(/,\s*([.!?।])/g,"$1").replace(/([.!?।])\s*,/g,"$1 ")
  .replace(/\s+/g," ").replace(/^[\s,.!?।]+/,"").replace(/[\s,]+$/,"").trim();
 return t;
}
function dgPackPhrases(parts,maxLen){
 var out=[],cur="";
 parts.forEach(function(part){
  part=String(part||"").trim();if(!part)return;
  if(!cur){cur=part;return}
  if((cur+", "+part).length<=maxLen)cur=cur+", "+part;
  else{out.push(cur);cur=part}
 });
 if(cur)out.push(cur);
 /* a tiny trailing fragment rides with the previous phrase */
 if(out.length>1&&out[out.length-1].length<20&&
    (out[out.length-2].length+out[out.length-1].length)<=maxLen+15){
  out[out.length-2]=out[out.length-2]+", "+out.pop();
 }
 return out;
}
function dgSplitLongSentence(sentence){
 var m=String(sentence).match(/^(.*?)([.!?।])?$/);
 var body=(m?m[1]:sentence).trim(),term=(m&&m[2])?m[2]:".";
 if(body.length<=120)return [body+term];
 var parts=dgPackPhrases(body.split(/,\s+/),105);
 var finer=[];
 parts.forEach(function(part){
  if(part.length<=120){finer.push(part);return}
  var bits=part.split(/\s+(and|but|because|which|when|while|so that|yet|और|लेकिन|क्योंकि|जब|ताकि|इसलिए|अर्थात्|फिर)\s+/);
  var rebuilt=[];
  for(var i=0;i<bits.length;i++){
   if(i%2===1&&i+1<bits.length)rebuilt.push(bits[i]+" "+bits[i+1]),i++;
   else if(bits[i])rebuilt.push(bits[i]);
  }
  dgPackPhrases(rebuilt,105).forEach(function(x){finer.push(x)});
 });
 var out=[];
 finer.forEach(function(part){
  while(part.length>120){ /* last resort: break at a word boundary */
   var cut=part.lastIndexOf(" ",110);
   if(cut<50)cut=part.indexOf(" ",70);
   if(cut<1)cut=120; /* one very long word: hard cut, never over-long */
   out.push(part.slice(0,cut).trim());
   part=part.slice(cut+1).trim();
  }
  if(part)out.push(part);
 });
 return out.map(function(part,i){
  return part+(i===out.length-1?term:",");
 });
}
function dgScriptRuns(text){
 /* Separate a Devanagari shloka from a Latin-script meaning (or the
    reverse) when both sides carry real words. */
 var words=String(text).split(/\s+/).filter(Boolean);
 if(words.length<4)return [text];
 function scriptOf(w){
  if(/[\u0900-\u097F]/.test(w))return "deva";
  if(/[A-Za-z]/.test(w))return "latin";
  return "other";
 }
 var runs=[],cur=[],curScript=null;
 words.forEach(function(w){
  var sc=scriptOf(w);
  if(sc==="other")sc=curScript||"other";
  if(curScript&&sc!==curScript&&cur.join(" ").length>=15){
   runs.push(cur.join(" "));cur=[w];curScript=sc;
  }else{cur.push(w);if(!curScript||curScript==="other")curScript=sc}
 });
 if(cur.length)runs.push(cur.join(" "));
 if(runs.length>1&&runs[runs.length-1].length<15){
  runs[runs.length-2]+=" "+runs.pop();
 }
 return runs;
}
function dgSpeechChunks(text,code){
 var raw=String(text||"");
 /* quoted verse first: a shloka in quotes is spoken on its own */
 var segments=[],re=/[“"]([^”"]{4,})[”"]/g,last=0,m;
 while((m=re.exec(raw))!==null){
  var quoted=m[1];
  if(quoted.length>=12||/[\u0900-\u097F]/.test(quoted)){
   if(m.index>last)segments.push(raw.slice(last,m.index));
   segments.push(quoted);
   last=m.index+m[0].length;
  }
 }
 if(last<raw.length)segments.push(raw.slice(last));
 if(!segments.length)segments=[raw];
 var chunks=[];
 segments.forEach(function(seg){
  var clean=dgCleanSpeechText(seg,code);
  if(!clean)return;
  dgScriptRuns(clean).forEach(function(run){
   var sentences=run.match(/[^.!?।]+[.!?।]+|[^.!?।]+$/g)||[run];
   sentences.forEach(function(sentence){
    sentence=sentence.trim();
    if(!sentence||/^[.!?।,\s]+$/.test(sentence))return;
    dgSplitLongSentence(sentence).forEach(function(c){
     c=c.trim();
     if(c&&!/^[.!?।,\s]+$/.test(c))chunks.push(c);
    });
   });
  });
 });
 return chunks;
}

/* ---------- honest voice note ---------- */
function dgVoiceNoteText(){
 var code=dgCode(),pref=dgPref(code);
 if(!window.speechSynthesis)return nv("noVoice");
 var prep=dgPreparedSync();
 var parts=[];
 if(prep&&prep.fallback)parts.push(dgNote("fallbackHi"));
 var pick=dgCurrentPick();
 if(!pick.voice){parts.push(nv("noVoice"));return parts.join(" ")}
 if(code==="sa"&&pick.fallback)parts.push(dgNote("saVoice"));
 if(!pick.genderMatched&&!pick.exact)
  parts.push(dgNote(pref.gender==="male"?"noMen":"noWomen"));
 else parts.push(nv("voiceReady")+" ("+pick.voice.name+")");
 return parts.join(" ");
}
narrNoteText=function(){return dgVoiceNoteText()};
narrVoice=function(){var p=dgCurrentPick();return p.voice||null};
narrText=function(scene){
 var idx=lecVid.scenes?lecVid.scenes.indexOf(scene):-1;
 if(idx>-1)return dgSpokenText(idx);
 return dgCode()==="en"?scene.en:scene.hi;
};

/* ---------- voice controls (language + women's/men's + exact voice + test) ---------- */
function dgGenderButtonsHTML(){
 var pref=dgPref(dgCode());
 return '<span class="dgGenderSeg" role="group" aria-label="'+dgEscA(dgT("voice"))+'">'
  +'<button type="button" class="'+(pref.gender==="female"?"on":"")+'" aria-pressed="'+(pref.gender==="female")+'" onclick="dgSetVoiceGender(\'female\')">'+esc(dgT("women"))+'</button>'
  +'<button type="button" class="'+(pref.gender==="male"?"on":"")+'" aria-pressed="'+(pref.gender==="male")+'" onclick="dgSetVoiceGender(\'male\')">'+esc(dgT("men"))+'</button></span>';
}
narrControlsHTML=function(){
 var code=dgCode(),pref=dgPref(code);
 var prep=dgPreparedSync();
 var spokenCode=prep?prep.spokenCode:code;
 var voices=dgRankedVoices(spokenCode).list; /* clearest first */
 var exactOpts='<option value="">'+esc(dgT("autoVoice"))+'</option>'
  +voices.map(function(v){
     var g=dgClassify(v);
     var suffix=g==="female"?" · "+dgT("women"):g==="male"?" · "+dgT("men"):"";
     return '<option value="'+dgEscA(v.name)+'"'+(v.name===pref.voiceName?" selected":"")+'>'
      +esc(v.name+" ("+(v.lang||"")+")"+suffix)+'</option>';
    }).join("");
 var testAll=NARR_LANGS.map(function(x){
  return '<button type="button" onclick="dgVoiceTestLang(\''+x[0]+'\')" aria-label="'
   +dgEscA(lv("voiceTest")+": "+x[1])+'">🔊 '+esc(x[1])+'</button>';
 }).join("");
 return '<div class="dgNarrWrap" id="dgNarrWrap"><div class="dgVoiceBar">'
  +'<label>'+esc(nv("label"))+' <select id="narrLangSel" onchange="lecVidSetNarrLang(this.value)" aria-label="'+dgEscA(nv("label"))+'">'
  +NARR_LANGS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===code?" selected":"")+'>'+esc(x[1])+'</option>'}).join("")
  +'</select></label>'
  +'<label>'+esc(dgT("voice"))+' '+dgGenderButtonsHTML()+'</label>'
  +'<label>'+esc(dgT("exactVoice"))+' <select id="dgExactVoiceSel" onchange="dgSetExactVoice(this.value)" aria-label="'+dgEscA(dgT("exactVoice"))+'">'
  +exactOpts+'</select></label>'
  +'<label>'+esc(dgT("quality"))+' <span class="dgGenderSeg" role="group" aria-label="'+dgEscA(dgT("quality"))+'">'
  +'<button type="button" class="'+(DG.quality==="clear"?"on":"")+'" aria-pressed="'+(DG.quality==="clear")+'" onclick="dgSetVoiceQuality(\'clear\')">'+esc(dgT("clear"))+'</button>'
  +'<button type="button" class="'+(DG.quality==="normal"?"on":"")+'" aria-pressed="'+(DG.quality==="normal")+'" onclick="dgSetVoiceQuality(\'normal\')">'+esc(dgT("normal"))+'</button></span></label>'
  +'<button type="button" class="tab dgVoiceTestBtn" onclick="lecVoiceTest()">'+esc(lv("voiceTest"))+'</button>'
  +'</div>'
  +'<details class="dgTestAll"><summary>'+esc(dgT("testAll"))+'</summary>'
  +'<div class="dgTestAllGrid">'+testAll+'</div></details>'
  +'<p class="note" id="narrNote">'+esc(dgVoiceNoteText())+'</p></div>';
};
function dgRefreshVoiceUI(){
 var wrap=document.getElementById("dgNarrWrap");
 if(wrap)wrap.outerHTML=narrControlsHTML();
 DG.lastVoiceCount=dgAllVoices().length;
}
function dgInvalidatePausedQueue(){
 if(!lecVid.playing&&DG.queueActive){DG.seq++;dgCancelSpeech();DG.mode=null}
}
window.dgSetVoiceGender=function(gender){
 var code=dgCode(),pref=dgPref(code);
 pref.gender=(gender==="male"?"male":"female");
 pref.voiceName=""; /* gender choice re-picks the best device voice */
 dgSavePrefs();
 dgRefreshVoiceUI();dgInvalidatePausedQueue();
 if(lecVid.playing&&DG.mode==="voice")dgQueueVoice(DG.currentIdx);
 else if(readSpeak.on)dgRestartRead();
};
window.dgSetExactVoice=function(name){
 var code=dgCode(),pref=dgPref(code);
 pref.voiceName=name||"";
 if(name){
  var v=dgAllVoices().filter(function(x){return x.name===name})[0];
  var g=v?dgClassify(v):null;
  if(g)pref.gender=g;
 }
 dgSavePrefs();
 dgRefreshVoiceUI();dgInvalidatePausedQueue();
 if(lecVid.playing&&DG.mode==="voice")dgQueueVoice(DG.currentIdx);
 else if(readSpeak.on)dgRestartRead();
};
window.dgSetVoiceQuality=function(q){
 DG.quality=(q==="normal"?"normal":"clear");
 lecVid.rate=dgQualityRate();
 dgSavePrefs();dgRefreshVoiceUI();dgInvalidatePausedQueue();
 if(lecVid.playing&&DG.mode==="voice")dgQueueVoice(DG.currentIdx);
 else if(readSpeak.on)dgRestartRead();
};
window.dgSetVoiceRate=function(v){
 window.dgSetVoiceQuality((+v||1)<=0.95?"clear":"normal");
};
lecVidSetNarrLang=function(v){
 lecVid.narrLang=v;DG.narrUserSet=true;dgSavePrefs();dgInvalidatePausedQueue();
 if(v==="en")lecVid.ccEn=true;else lecVid.ccHi=true;
 var lec=dgLecture();
 dgRefreshVoiceUI();
 if(lec)dgPrepare(lec,v).then(function(){
  if(dgCode()!==v)return;
  dgRefreshVoiceUI();dgRenderTranscript();dgRenderScene(DG.currentIdx);
  if(lecVid.playing)dgStartFrom(DG.currentIdx);
  else if(readSpeak.on)dgRestartRead();
 });
 else if(lecVid.playing)dgStartFrom(DG.currentIdx);
};


/* ---------- sleep timer (audiobook pattern: Audible / Play Books) ----------
   Choose minutes in the player; the countdown runs only while the
   lecture or read-mode narration is actually playing, and at zero the
   narration pauses cleanly with the place saved, so Play resumes
   from the same spot. Off cancels. Nothing is saved to disk. */
function dgSleepPlaying(){
 return !!lecVid.playing||
  (typeof readSpeak!=="undefined"&&readSpeak.on&&!readSpeak.paused);
}
function dgSleepRender(){
 var el=document.getElementById("dgSleepLeft");
 if(!el)return;
 if(DG.sleepEndChapter){
  el.textContent="\u00b7 "+dgT("sleepChapter");
 }else if(DG.sleepEndLecture){
  el.textContent="\u00b7 "+dgT("sleepEnd");
 }else if(DG.sleepLeftSec>0){
  var m=Math.floor(DG.sleepLeftSec/60),sec=DG.sleepLeftSec%60;
  el.textContent="\u00b7 "+m+":"+(sec<10?"0":"")+sec+" "+dgT("sleepLeft");
 }else el.textContent="";
}
function dgSleepExpire(){
 DG.sleepLeftSec=0;DG.sleepEndLecture=false;DG.sleepEndChapter=false;
 if(DG.sleepInt){clearInterval(DG.sleepInt);DG.sleepInt=null}
 var sel=document.getElementById("dgSleepSel");if(sel)sel.value="0";
 dgSleepRender();
 if(lecVid.playing)dgPauseLecture();
 if(typeof readSpeak!=="undefined"&&readSpeak.on&&!readSpeak.paused){
  dgPauseRun();readSpeak.paused=true;
  if(typeof readListenBtn==="function")readListenBtn();
 }
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("sleepDone");
}
function dgSleepChapterStop(idx){
 /* z147: pause on the first sentence of the next chapter, place
    saved there, so Play continues into it. Disarms itself. */
 DG.sleepEndChapter=false;
 var sel=document.getElementById("dgSleepSel");if(sel)sel.value="0";
 dgSleepRender();
 DG.sceneBaseElapsed=0;DG.sceneStartedAt=Date.now();
 dgRenderScene(idx);
 dgPauseLecture();
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("sleepChapterDone");
}
window.dgSetSleepTimer=function(min){
 /* z117 (Audible/Apple Books pattern): "End of lecture" waits for the
    natural finish instead of cutting mid-sentence; Repeat, Auto-next
    and a looped final sentence then stay underneath for that ending. */
 var endOfLecture=(String(min)==="end");
 /* z147 (Audible/Apple Books pattern): "End of chapter" beside the
    fixed minutes — night listening stops at the chapter's natural
    break, not mid-thought. Manual jumps simply move the boundary
    to the chapter you land in; only a natural advance across a
    chapter line pauses. Last chapter ends as end-of-lecture. */
 var endOfChapter=(String(min)==="chapter");
 min=(endOfLecture||endOfChapter)?0:(+min||0);
 if(DG.sleepInt){clearInterval(DG.sleepInt);DG.sleepInt=null}
 DG.sleepEndLecture=endOfLecture;
 DG.sleepEndChapter=endOfChapter;
 DG.sleepLeftSec=min>0?Math.round(min*60):0;
 dgSleepRender();
 if(!DG.sleepLeftSec)return;
 DG.sleepInt=setInterval(function(){
  if(!dgSleepPlaying())return; /* manual pause holds the countdown */
  DG.sleepLeftSec--;
  if(DG.sleepLeftSec<=0){dgSleepExpire();return}
  dgSleepRender();
 },1000);
};
window.dgSleepState=function(){
 return {leftSec:DG.sleepLeftSec,endLecture:!!DG.sleepEndLecture,endChapter:!!DG.sleepEndChapter,running:!!DG.sleepInt,playing:dgSleepPlaying()};
};
/* z124 (Apple Books / audiobook fade-out pattern): opt-in only.
   In the timed sleep timer's last 30 seconds each newly queued
   sentence is a little softer (floor 0.15, never silent), so night
   listening settles instead of cutting off mid-thought. Volume is
   per-utterance on device voices; engines that ignore it simply
   pause at zero as before. End-of-lecture mode never fades. */
function dgSleepVolume(){
 if(!DG.sleepFade||DG.sleepEndLecture||DG.sleepLeftSec<=0||DG.sleepLeftSec>30)return 1;
 return Math.max(0.15,Math.min(1,DG.sleepLeftSec/30));
}
window.dgToggleSleepFade=function(on){
 DG.sleepFade=!!on;dgSavePrefs();
 var cb=document.getElementById("dgSleepFadeToggle");if(cb)cb.checked=DG.sleepFade;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=DG.sleepFade?dgT("sleepFadeNote"):lv(lecVid.voice?"narrationOn":"narrationOff");
};
/* z127 (Pocket Casts Volume Boost / Overcast Voice Boost pattern,
   adapted honestly): device voices cannot speak above the phone's
   volume, so the choice runs the other way — Full (normal, default),
   Gentle, Soft — quieter narration without touching device volume,
   for night listening. Multiplies with the z124 sleep fade, which
   still floors at 0.15 of the chosen level; pitch never shifted. */
function dgVoiceVolume(){
 var base=DG.voiceVol==="gentle"?0.7:(DG.voiceVol==="soft"?0.45:1);
 return Math.max(0.05,Math.min(1,base*dgSleepVolume()));
}
window.dgSetVoiceVol=function(v){
 if(v!=="full"&&v!=="gentle"&&v!=="soft")return;
 DG.voiceVol=v;dgSavePrefs();
 var sel=document.getElementById("dgVoiceVolSel");if(sel)sel.value=v;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("voiceVolNote");
};

/* z69 (podcast-player pattern): "time left" is wall-clock time at the
   chosen speed (and voice-quality rate when narration is on), so
   1.25x honestly shows less time remaining. Elapsed/total stay in
   lecture time; narration itself is untouched. */
function dgLecTimeText(t,total){
 var eff=lecVid.voice?dgSpeechRate(true):Math.max(0.5,lecVid.speed||1);
 var leftSec=Math.max(0,(total-t)/Math.max(0.5,eff));
 return lecFmt(t)+" / "+lecFmt(total)+" · −"+lecFmt(leftSec)+" "+dgT("timeLeft");
}


/* ---------- z64 (ChatGPT salah): descriptive chapters + Gita pilot ----------
   One Gita lecture rebuilt as a pilot: hook -> learning goal -> main
   teaching -> example -> practical meaning -> three-point summary ->
   reflection / next lecture. Other lectures keep their own text. */
var DG_CHAPTERS={
 title:{en:"Title",hi:"शीर्षक"},teaching:{en:"Teaching",hi:"शिक्षा"},
 takeaways:{en:"Key takeaways",hi:"मुख्य बिंदु"},closing:{en:"Closing reflection",hi:"समापन चिंतन"},
 hook:{en:"The question",hi:"प्रश्न"},goal:{en:"What we will learn",hi:"आज क्या सीखेंगे"},
 main:{en:"The main teaching",hi:"मुख्य शिक्षा"},example:{en:"An example",hi:"एक उदाहरण"},
 practice:{en:"In daily life",hi:"दैनिक जीवन में"},summary:{en:"Three points to remember",hi:"तीन बातें याद रखें"},
 reflection:{en:"Reflection & next lecture",hi:"मनन और अगला व्याख्यान"}
};
function dgChapterLabel(ch){
 var d=DG_CHAPTERS[ch];
 if(d)return (typeof lang!=="undefined"&&d[lang])?d[lang]:d.en;
 return lv(ch);
}
var _dgLecScenes=lecScenes;
lecScenes=function(l){
 if(!l||l.id!==1)return _dgLecScenes(l);
 var rows=[
  ["hook","Karma Yoga: Action Without Attachment","कर्म योग: आसक्ति के बिना कर्म","गी"],
  ["hook","Why does hard work still leave us anxious?","कड़ी मेहनत के बाद भी मन चिंतित क्यों रहता है?","?"],
  ["goal","Today we will learn one teaching of Gita 2.47.","आज हम गीता 2.47 की एक शिक्षा सीखेंगे।","2.47"],
  ["goal","Work fully. Hold the result lightly.","कर्म पूरा करें। परिणाम को हल्के से थामें।","2.47"],
  ["main","“You have a right to action alone, never to its fruits.”","“कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।”","कर्म"],
  ["main","Effort is yours. The outcome is shared with circumstance.","प्रयास आपका है। परिणाम परिस्थितियों के साथ साझा है।","कर्म"],
  ["main","This is not indifference. It is precision.","यह उदासीनता नहीं है। यह सटीकता है।","ध्यान"],
  ["example","A farmer sows with full care. Rain is not in his hands.","किसान पूरी देखभाल से बोता है। वर्षा उसके हाथ में नहीं है।","उदाहरण"],
  ["example","He still sows well. Worry does not make the crop grow.","फिर भी वह अच्छे से बोता है। चिंता से फसल नहीं बढ़ती।","उदाहरण"],
  ["practice","Before a task, name your duty in one line.","कार्य से पहले, अपना कर्तव्य एक पंक्ति में कहें।","अभ्यास"],
  ["practice","Do the work completely. Then release the scoreboard for one hour.","कर्म पूर्ण करें। फिर एक घंटे के लिए परिणाम की चिंता छोड़ दें।","अभ्यास"],
  ["summary","One: effort is yours.","एक: प्रयास आपका है।","१"],
  ["summary","Two: detachment improves focus. It does not reduce care.","दो: वैराग्य ध्यान बढ़ाता है। देखभाल कम नहीं करता।","२"],
  ["summary","Three: release the scoreboard. Keep the standard.","तीन: परिणाम की चिंता छोड़ें। स्तर बनाए रखें।","३"],
  ["reflection","Sit quietly for one minute. Which result are you gripping today?","एक मिनट शांत बैठें। आज आप किस परिणाम को पकड़े हुए हैं?","मनन"],
  ["reflection","Next, we meet the Self that cannot be cut.","अगले व्याख्यान में हम उस आत्मा से मिलेंगे जो कट नहीं सकती।","अगला"]
 ];
 var scenes=rows.map(function(r){
  var words=Math.max(r[1].split(/\s+/).length,r[2].split(/\s+/).length);
  return {chapter:r[0],en:r[1],hi:r[2],big:r[3],
   dur:Math.min(15,Math.max(5,2.6+words*0.42))};
 });
 var acc=0;scenes.forEach(function(x){x.start=acc;acc+=x.dur;x.end=acc});
 return {scenes:scenes,total:acc};
};

/* ---------- player HTML (billboard/rails/chapters/seek/speed/fullscreen kept) ---------- */
lecVideoHTML=function(l,idx){
 var built=lecScenes(l);
 if(lecVid.id!==l.id){
  DG.loopSentenceIdx=-1;DG.loopLecId=null;DG.loopCount=0; /* z89: loop never follows into another lecture */
  DG.abA=-1;DG.abB=-1;DG.abLecId=null;DG.abCount=0; /* z150: A-B never follows either */
  /* z153: a lecture with its own remembered speed opens at that
     speed; every other lecture opens at the usual global speed. */
  lecVid.speed=([0.75,0.85,1,1.15,1.25,1.5].indexOf(DG.speedByLec[l.id])>-1)?DG.speedByLec[l.id]:DG.globalSpeed;
  lecVid.id=l.id;
  lecVid.t=(lecPos[l.id]&&lecPos[l.id]>2&&lecPos[l.id]<built.total-2)?lecPos[l.id]:0;
  lecVid.scene=-1;lecVid.ended=false;
 }
 lecVid.scenes=built.scenes;lecVid.total=built.total;
 DG.currentIdx=lecVidSceneAt(lecVid.t);
 var chapters=[];
 built.scenes.forEach(function(x){if(chapters.indexOf(x.chapter)<0)chapters.push(x.chapter)});
 var markers=chapters.map(function(ch){
  var s=built.scenes.filter(function(x){return x.chapter===ch})[0];if(!s)return "";
  return '<button type="button" class="lecVidMark" style="left:'+(s.start/built.total*100)
   +'%" onclick="lecVidJumpChapter(\''+ch+'\')" aria-label="'+dgEscA(lv("chapter")+": "+dgChapterLabel(ch))
   +'" title="'+dgEscA(lv(ch))+'"></button>';
 }).join("");
 var next=idx<LECTURES.length-1?LECTURES[idx+1]:null;
 return '<div class="lecVidPlayer dgLec63" id="lecVidPlayer">'
  +'<div class="lecVidStage" id="lecVidStage" onclick="dgStageTap(event)" role="button" aria-label="'+dgEscA(lv("play")+" / "+lv("pause"))+'"></div>'
  +'<div class="lecVidEnd" id="lecVidEnd" style="display:none"><p>'+esc(lv("completedVideo"))+'</p>'
  +'<div class="btnRow" style="justify-content:center"><button type="button" class="cta" onclick="lecVidRestart()">'+esc(lv("replay"))+'</button>'
  +(next?'<button type="button" class="tab" onclick="openLectureVideo('+next.id+')">'+esc(lv("nextVideo"))+'</button>':"")
  +'</div></div>'
  +'<div class="lecVidControls">'
  /* z74 (podcast/audiobook pattern): visible -10s/+10s beside Play.
     Skip already existed via double-tap, keyboard J/L and lock-screen,
     but a phone listener had no button to tap; labels back10/fwd10
     were defined and unused. Same dgSeekBy path, clamped, narration
     restarts from the landed sentence, place saved as before. */
  /* z95 (HearLoop/shadowing pattern): one tap jumps a whole
     sentence — the unit shravan actually repeats — instead of a
     blind 10 seconds that can land mid-line. Previous restarts the
     current sentence when well into it (podcast previous-track
     convention), otherwise steps back one. */
  +'<button type="button" class="chip" id="dgPrevSentenceBtn" onclick="dgStepSentence(-1)" aria-label="'+dgEscA(dgT("prevSentence"))+'" title="'+dgEscA(dgT("prevSentenceNote"))+'" style="min-height:44px">\u23ee '+esc(dgT("prevSentence"))+'</button>'
  +'<button type="button" class="tab dgSkipBtn" id="dgSkipBackBtn" onclick="dgSeekBy(-dgSkipSecState())" aria-label="'+dgEscA(dgSkipLabel(-1))+'" title="'+dgEscA(dgSkipLabel(-1))+'">\u23ea '+DG.skipSec+'s</button>'
  +'<button type="button" class="cta" id="lecVidPlay" onclick="lecVidPlayPause()">▶ '+esc(lv("play"))+'</button>'
  +'<button type="button" class="tab dgSkipBtn" id="dgSkipFwdBtn" onclick="dgSeekBy(dgSkipSecState())" aria-label="'+dgEscA(dgSkipLabel(1))+'" title="'+dgEscA(dgSkipLabel(1))+'">'+DG.skipSec+'s \u23e9</button>'
  +'<button type="button" class="chip" id="dgNextSentenceBtn" onclick="dgStepSentence(1)" aria-label="'+dgEscA(dgT("nextSentence"))+'" title="'+dgEscA(dgT("nextSentenceNote"))+'" style="min-height:44px">'+esc(dgT("nextSentence"))+' \u23ed</button>'
  +'<button type="button" class="tab" onclick="lecVidRestart()" aria-label="'+dgEscA(lv("restart"))+'">↺</button>'
  /* z77 (YouTube loop / Spotify repeat pattern): shravan is repetition —
     one quiet toggle loops the lecture from the start instead of the
     end screen; off by default, remembered on this device. */
  +'<button type="button" class="chip'+(DG.repeat?" on":"")+'" id="dgRepeatBtn" aria-pressed="'+DG.repeat+'" onclick="dgToggleRepeat()" title="'+dgEscA(dgT("repeatNote"))+'">\u21bb '+esc(dgT("repeat"))+'</button>'
  /* z80 (YouTube auto-play / Spotify autoplay pattern, Gurukul-calm):
     OFF by default — nothing starts by itself until the listener asks.
     When on, the next lecture opens and plays at the end, so a morning
     listening routine needs no tap between lectures. Repeat wins. */
  +'<button type="button" class="chip'+(DG.autoNext?" on":"")+'" id="dgAutoNextBtn" aria-pressed="'+DG.autoNext+'" onclick="dgToggleAutoNext()" title="'+dgEscA(dgT("autoNextNote"))+'">\u25b6\u25b6 '+esc(dgT("autoNext"))+'</button>'
  /* z83: save this sentence as a moment to return to (see module) */
  +'<button type="button" class="chip" id="dgMarkBtn" onclick="dgMarkMoment()" title="'+dgEscA(dgT("markNote"))+'">\u2691 '+esc(dgT("markMoment"))+'</button>'
  /* z156 (YouTube "Start at" / Pocket Casts share-at-position
     pattern): a shared lecture should land on the sentence that
     mattered, not at the beginning. The link carries the lecture
     and sentence; opening it never autoplays. */
  +'<button type="button" class="chip" id="dgShareHereBtn" onclick="dgShareFromHere()" title="'+dgEscA(dgT("shareHereNote"))+'" style="min-height:44px">\u2197 '+esc(dgT("shareHere"))+'</button>'
  /* z89 (shadowing-player pattern: HearLoop/ShadowMate/Rehear —
     tap a sentence to loop just that sentence): shravan and Sanskrit
     practice repeat ONE line, not the whole lecture. Off by default,
     never saved; jumping moves the loop, Restart clears it. */
  +'<button type="button" class="chip'+(DG.loopSentenceIdx>=0?" on":"")+'" id="dgLoopSentenceBtn" aria-pressed="'+(DG.loopSentenceIdx>=0)+'" onclick="dgToggleLoopSentence()" title="'+dgEscA(dgT("loopSentenceNote"))+'" style="min-height:44px">\u21bb\u00b9 '+esc(dgT("loopSentence"))+'</button>'
  /* z150 (Rehear/Reeplo A-B repeat pattern): one sentence loops
     (z89), but a shloka with its meaning is a passage — tap once
     to set A here, tap again at the last sentence to loop A-B,
     tap a third time to clear. Session only, never saved. */
  +'<button type="button" class="chip'+(DG.abA>=0?" on":"")+'" id="dgAbRepeatBtn" aria-pressed="'+(DG.abA>=0&&DG.abB>=0)+'" onclick="dgToggleAbRepeat()" title="'+dgEscA(dgT("abNoteA"))+'" style="min-height:44px">\u21bbA\u2013B '+esc(dgT(DG.abB>=0?"abOn":DG.abA>=0?"abSetA":"abRepeat"))+'</button>'
  /* z98 (shadowing pattern: HearLoop/Reprise "pause to speak"):
     after each sentence the voice waits about as long as the
     sentence itself, so the listener says it aloud — shravan
     becoming uchcharan. Off by default, remembered on device;
     normal listening keeps its natural short breaths. */
  +'<button type="button" class="chip'+(DG.pauseRepeat?" on":"")+'" id="dgPauseRepeatBtn" aria-pressed="'+DG.pauseRepeat+'" onclick="dgTogglePauseRepeat()" title="'+dgEscA(dgT("pauseRepeatNote"))+'" style="min-height:44px">\u23f8 '+esc(dgT("pauseRepeat"))+'</button>'
  /* z101 (video-player / MDN Wake Lock pattern): TTS lectures are
     not media playback, so the phone dims and locks mid-lecture and
     captions vanish. Opt-in only (battery is the listener's): while
     playing, hold a screen wake lock; release on pause/end, and
     re-acquire when the tab becomes visible again. */
  +'<button type="button" class="chip'+(DG.keepAwake?" on":"")+'" id="dgKeepAwakeBtn" aria-pressed="'+DG.keepAwake+'" onclick="dgToggleKeepAwake()" title="'+dgEscA(dgT("keepAwakeNote"))+'" style="min-height:44px">\u2600 '+esc(dgT("keepAwake"))+'</button>'
  +'<span class="lecVidTime" id="lecVidTime" title="'+dgEscA(dgT("timeLeftNote"))+'">'+esc(dgLecTimeText(lecVid.t||0,built.total))+'</span>'
  +'<span class="lecVidPct" id="lecVidPct">0%</span>'
  +'<label class="lecVidSpeed">'+esc(lv("speed"))+' <select id="dgSpeedSel" onchange="lecVidSetSpeed(this.value)" aria-label="'+dgEscA(lv("speed"))+'">'
  +[0.75,0.85,1,1.15,1.25,1.5].map(function(v){return '<option value="'+v+'"'+(v===lecVid.speed?" selected":"")+">"+v+"×</option>"}).join("")
  +'</select></label>'
  +'<span class="lecVidCc" role="group" aria-label="'+dgEscA(lv("captions"))+'">'
  +'<button type="button" id="lecCcEN" class="chip'+(lecVid.ccEn?" on":"")+'" aria-pressed="'+lecVid.ccEn+'" onclick="lecVidToggleCC(\'en\')">CC EN</button>'
  +'<button type="button" id="lecCcHI" class="chip'+(lecVid.ccHi?" on":"")+'" aria-pressed="'+lecVid.ccHi+'" onclick="lecVidToggleCC(\'hi\')">CC हिन्दी</button></span>'
  +'<button type="button" class="chip" id="dgCapSizeBtn" onclick="dgCycleCapSize()" aria-label="'+dgEscA(dgT("capSize"))+'" title="'+dgEscA(dgT("capSize"))+'">Aa</button>'
  +'<button type="button" class="tab" id="lecVidFsBtn" onclick="lecVidFullscreen()" aria-label="'+dgEscA(lv("fullscreen"))+'">⛶ '+esc(lv("fullscreen"))+'</button>'
  +'</div>'
  +'<div class="lecVidSeekWrap"><span class="dgSeekBubble" id="dgSeekBubble" hidden></span><input type="range" id="lecVidSeek" min="0" max="1000" value="0" step="1" oninput="dgSeekPreview(this.value)" onchange="dgSeekCommit(this.value)" aria-label="'+dgEscA(lv("seek"))+'">'+markers+'</div>'
  +'<div class="lecVidChapters">'+chapters.map(function(ch){
     return '<button type="button" class="chip" onclick="lecVidJumpChapter(\''+ch+'\')">'+esc(dgChapterLabel(ch))+'</button>';
    }).join("")+'</div>'
  +'<details class="dgLecSettings"><summary>'+esc(dgT("settings"))+'</summary>'
  +'<label class="lecVidVoice"><input type="checkbox" id="lecVoiceToggle" '+(lecVid.voice?"checked ":"")
  +'onchange="lecVidToggleVoice(this.checked)"> '+esc(lv("narration"))+'</label>'
  +'<label class="lecVidSpeed">'+esc(dgT("sleepTimer"))+' <select id="dgSleepSel" onchange="dgSetSleepTimer(this.value)" aria-label="'+dgEscA(dgT("sleepTimer"))+'">'
  +'<option value="0">'+esc(dgT("sleepOff"))+'</option>'
  +[5,10,15,30,45,60].map(function(v){return '<option value="'+v+'">'+v+' min</option>'}).join("")
  +'<option value="chapter"'+(DG.sleepEndChapter?' selected':"")+'>'+esc(dgT("sleepChapter"))+'</option>'
  +'<option value="end"'+(DG.sleepEndLecture?' selected':"")+'>'+esc(dgT("sleepEnd"))+'</option>'
  +'</select> <span id="dgSleepLeft" aria-live="off"></span></label>'
  +'<label class="lecVidVoice" title="'+dgEscA(dgT("sleepFadeNote"))+'" style="min-height:44px"><input type="checkbox" id="dgSleepFadeToggle" '+(DG.sleepFade?"checked ":"")+'onchange="dgToggleSleepFade(this.checked)"> '+esc(dgT("sleepFade"))+'</label>'
  /* z121 (Pocket Casts Trim Silence / Overcast Smart Speed pattern):
     silence between sentences is the listener's choice — Natural
     (the z64 breath, default), Short (half), or None (continuous,
     the original zero-gap manner). Voice speed/pitch untouched. */
  +'<label class="lecVidSpeed">'+esc(dgT("breathPauses"))+' <select id="dgBreathSel" onchange="dgSetBreath(this.value)" aria-label="'+dgEscA(dgT("breathPauses"))+'" title="'+dgEscA(dgT("breathNote"))+'" style="min-height:44px">'
  +[["natural","breathNatural"],["short","breathShort"],["none","breathNone"]].map(function(o){return '<option value="'+o[0]+'"'+(DG.breath===o[0]?' selected':"")+'>'+esc(dgT(o[1]))+'</option>'}).join("")
  +'</select></label>'
  /* z127: narration volume choice, beside breath pauses */
  +'<label class="lecVidSpeed">'+esc(dgT("voiceVol"))+' <select id="dgVoiceVolSel" onchange="dgSetVoiceVol(this.value)" aria-label="'+dgEscA(dgT("voiceVol"))+'" title="'+dgEscA(dgT("voiceVolNote"))+'" style="min-height:44px">'
  +[["full","volFull"],["gentle","volGentle"],["soft","volSoft"]].map(function(o){return '<option value="'+o[0]+'"'+(DG.voiceVol===o[0]?' selected':"")+'>'+esc(dgT(o[1]))+'</option>'}).join("")
  +'</select></label>'
  /* z136 (Netflix/YouTube caption-appearance pattern): background
     contrast is the biggest caption-readability lever; size already
     existed (Aa), style did not. Gurukul default unchanged. */
  +'<label class="lecVidSpeed">'+esc(dgT("capStyle"))+' <select id="dgCapStyleSel" onchange="dgSetCapStyle(this.value)" aria-label="'+dgEscA(dgT("capStyle"))+'" title="'+dgEscA(dgT("capStyleNote"))+'" style="min-height:44px">'
  +[["gurukul","capGurukul"],["solid","capSolid"],["light","capLight"]].map(function(o){return '<option value="'+o[0]+'"'+(DG.capStyle===o[0]?' selected':"")+'>'+esc(dgT(o[1]))+'</option>'}).join("")
  +'</select></label>'
  /* z141 (movable-captions pattern): top keeps words clear of the
     controls/lower picture; bottom stays the default. */
  +'<label class="lecVidSpeed">'+esc(dgT("capPos"))+' <select id="dgCapPosSel" onchange="dgSetCapPos(this.value)" aria-label="'+dgEscA(dgT("capPos"))+'" title="'+dgEscA(dgT("capPosNote"))+'" style="min-height:44px">'
  +[["bottom","capBottom"],["top","capTop"]].map(function(o){return '<option value="'+o[0]+'"'+(DG.capPos===o[0]?' selected':"")+'>'+esc(dgT(o[1]))+'</option>'}).join("")
  +'</select></label>'
  /* z159 (Pocket Casts resizable-text pattern): captions had a size
     (Aa) but the transcript below did not; elders following the text
     while listening get Large / Extra large. Normal unchanged. */
  +'<label class="lecVidSpeed">'+esc(dgT("trSize"))+' <select id="dgTrSizeSel" onchange="dgSetTrSize(this.value)" aria-label="'+dgEscA(dgT("trSize"))+'" title="'+dgEscA(dgT("trSizeNote"))+'" style="min-height:44px">'
  +[["normal","normal"],["large","trLarge"],["xlarge","trXLarge"]].map(function(o){return '<option value="'+o[0]+'"'+(DG.trSize===o[0]?' selected':"")+'>'+esc(dgT(o[1]))+'</option>'}).join("")
  +'</select></label>'
  /* z162 (follow-playback pattern): auto-scroll is helpful until the
     listener wants to read ahead; off keeps the highlight, stops the
     yanking. On (today's behaviour) stays the default. */
  /* z169 (Pocket Casts custom skip pattern): one step choice for
     buttons, double-tap and J/L; 10s stays the default. */
  +'<label class="lecVidSpeed">'+esc(dgT("skipStep"))+' <select id="dgSkipStepSel" onchange="dgSetSkipSec(this.value)" aria-label="'+dgEscA(dgT("skipStep"))+'" title="'+dgEscA(dgT("skipStepNote"))+'" style="min-height:44px">'
  +[10,15,30].map(function(n){return '<option value="'+n+'"'+(DG.skipSec===n?' selected':"")+'>'+n+'s</option>'}).join("")
  +'</select></label>'
  +'<label class="lecVidVoice" title="'+dgEscA(dgT("trFollowNote"))+'" style="min-height:44px"><input type="checkbox" id="dgTrFollowToggle" '+(DG.trFollow?"checked ":"")+'onchange="dgToggleTrFollow(this.checked)"> '+esc(dgT("trFollow"))+'</label>'
  /* z144 (Pocket Casts Intelligent Resumption pattern): a long
     pause loses the thread; opt-in recap replays one sentence. */
  +'<label class="lecVidVoice" title="'+dgEscA(dgT("resumeRecapNote"))+'" style="min-height:44px"><input type="checkbox" id="dgResumeRecapToggle" '+(DG.resumeRecap?"checked ":"")+'onchange="dgToggleResumeRecap(this.checked)"> '+esc(dgT("resumeRecap"))+'</label>'
  /* z153 (Pocket Casts "Custom for this podcast" pattern): opt-in
     per-lecture speed — dense shloka lectures slow, revision fast,
     without changing the usual speed for every other lecture. */
  +'<label class="lecVidVoice" title="'+dgEscA(dgT("speedThisLecNote"))+'" style="min-height:44px"><input type="checkbox" id="dgSpeedThisLecToggle" '+((lecVid.id!=null&&DG.speedByLec[lecVid.id]!=null)?"checked ":"")+'onchange="dgToggleSpeedThisLec(this.checked)"> '+esc(dgT("speedThisLec"))+'</label>'
  +narrControlsHTML()
  +'<p class="note">'+esc(dgT("deviceVoiceNote"))+'</p></details>'
  +'<p class="note" id="lecVidVoiceNote">'+esc(lv(lecVid.voice?"narrationOn":"narrationOff"))+'</p>'
  +'<div class="dgTranscript" id="dgTranscript"></div>'
  +'<div class="dgTranscript dgMarks" id="dgMarks">'+dgMarksHTML()+'</div>'
  +'<p class="note">'+esc(lv("videoNote"))+'</p>'
  +'<p class="note">Keyboard: K play/pause · J/L or ←/→ 10s · F fullscreen · M narration · C captions · R repeat · A auto-next · B mark moment · S loop sentence · X A–B repeat · W keep screen awake · , . prev/next sentence · [ ] speed · 0–9 seek</p>'
  +'</div>';
};

/* ---------- scene + subtitle rendering (driven by utterance start) ---------- */
function dgSceneImage(idx){
 var l=dgLecture();if(!l)return "";
 var imgs=[LECTURE_PHOTOS[l.id],"himalaya","manuscript","temple","lotus","river"];
 /* z64: the visual changes when the concept changes (about every
    two sentences / 8-15s, and at chapter turns), not on every
    sentence; a quoted shloka keeps the screen steady. */
 var scenes=lecVid.scenes||[],concept=0,run=0;
 for(var i=1;i<=idx&&i<scenes.length;i++){
  run++;
  if(scenes[i].chapter!==scenes[i-1].chapter||run>=2){concept++;run=0}
 }
 var key=imgs[concept%imgs.length];
 return SITE_PHOTOS[key]?SITE_PHOTOS[key].src:IMG[l.img];
}
function dgCapHTML(text){
 /* Sanskrit (Devanagari) words in gold inside the ivory subtitle */
 return esc(text).replace(/[\u0900-\u097F][\u0900-\u097F\s।॥]*/g,
  function(m){return '<span class="dgSans">'+m+'</span>'});
}
function dgSetLoading(on){
 var stage=document.getElementById("lecVidStage");if(!stage)return;
 var el=stage.querySelector(".dgLecLoading");
 if(on&&!el){
  el=document.createElement("div");el.className="dgLecLoading";
  el.setAttribute("role","status");
  el.innerHTML='<span class="dgLecSpin" aria-hidden="true"></span>'+esc(dgT("preparing"));
  stage.appendChild(el);
 }else if(!on&&el)el.remove();
}
function dgCapSizeClass(){return DG.capSize===0?"dgCapS":DG.capSize===2?"dgCapL":"dgCapM"}
function dgCapStyleClass(){return DG.capStyle==="solid"?"dgCapSolid":DG.capStyle==="light"?"dgCapLight":""}
function dgCapClass(){return "lecVidCaps "+dgCapSizeClass()+(dgCapStyleClass()?" "+dgCapStyleClass():"")+(DG.capPos==="top"?" dgCapTop":"")}
/* z136 caption styles: solid = white on plain black (highest contrast),
   light = forest-green words on ivory; Sanskrit gold adjusted per style
   so it stays readable. Injected here so no other file changes. */
(function(){
 var st=document.createElement("style");st.id="dgCapStyleCss";
 st.textContent=".lecVidCaps.dgCapSolid p{background:#000!important;color:#fff!important;border-color:#000!important}"
  +".lecVidCaps.dgCapSolid .capSub{color:#fff!important}"
  +".lecVidCaps.dgCapSolid .dgSans{color:#FFD97A!important}"
  +".lecVidCaps.dgCapLight p{background:#FBF6E9!important;color:#173D2C!important;border-color:#C5A15A!important;text-shadow:none!important}"
  +".lecVidCaps.dgCapLight .capSub{color:#173D2C!important}"
  +".lecVidCaps.dgCapLight .dgSans{color:#8A6414!important}"
  +".lecVidCaps.dgCapTop{top:12px!important;bottom:auto!important}";
 (document.head||document.documentElement).appendChild(st);
})();
window.dgSetCapStyle=function(v){
 if(v!=="gurukul"&&v!=="solid"&&v!=="light")return;
 DG.capStyle=v;dgSavePrefs();
 var sel=document.getElementById("dgCapStyleSel");if(sel)sel.value=v;
 var caps=document.querySelector(".lecVidCaps");if(caps)caps.className=dgCapClass();
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("capStyleNote");
};
window.dgSetCapPos=function(v){
 if(v!=="bottom"&&v!=="top")return;
 DG.capPos=v;dgSavePrefs();
 var sel=document.getElementById("dgCapPosSel");if(sel)sel.value=v;
 var caps=document.querySelector(".lecVidCaps");if(caps)caps.className=dgCapClass();
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("capPosNote");
};
window.dgToggleResumeRecap=function(on){
 DG.resumeRecap=!!on;dgSavePrefs();
 var cb=document.getElementById("dgResumeRecapToggle");if(cb)cb.checked=DG.resumeRecap;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=DG.resumeRecap?dgT("resumeRecapNote"):lv(lecVid.voice?"narrationOn":"narrationOff");
};
window.dgResumeRecapState=function(){return {on:DG.resumeRecap,pausedAt:DG.pausedAt,currentIdx:DG.currentIdx}};
window.dgCycleCapSize=function(){
 DG.capSize=(DG.capSize+1)%3;dgSavePrefs();
 var caps=document.querySelector(".lecVidCaps");
 if(caps)caps.className=dgCapClass();
 var b=document.getElementById("dgCapSizeBtn");
 if(b)b.textContent=DG.capSize===0?"Aa−":DG.capSize===2?"Aa+":"Aa";
};
function dgSyncRepeatBtn(){
 var b=document.getElementById("dgRepeatBtn");
 if(b){b.classList.toggle("on",DG.repeat);b.setAttribute("aria-pressed",DG.repeat)}
}
window.dgToggleRepeat=function(){
 DG.repeat=!DG.repeat;dgSavePrefs();dgSyncRepeatBtn();
 var note=document.getElementById("lecVidVoiceNote");
 if(note&&DG.repeat)note.textContent=dgT("repeatNote");
 else if(note)note.textContent=lv(lecVid.voice?"narrationOn":"narrationOff");
};
function dgSyncAutoNextBtn(){
 var b=document.getElementById("dgAutoNextBtn");
 if(b){b.classList.toggle("on",DG.autoNext);b.setAttribute("aria-pressed",DG.autoNext)}
}
window.dgToggleAutoNext=function(){
 DG.autoNext=!DG.autoNext;dgSavePrefs();dgSyncAutoNextBtn();
 var note=document.getElementById("lecVidVoiceNote");
 if(note&&DG.autoNext)note.textContent=dgT("autoNextNote");
 else if(note)note.textContent=lv(lecVid.voice?"narrationOn":"narrationOff");
};
function dgSyncLoopSentenceBtn(){
 var b=document.getElementById("dgLoopSentenceBtn");
 if(b){var on=DG.loopSentenceIdx>=0;
  b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)}
}
window.dgToggleLoopSentence=function(){
 if(DG.loopSentenceIdx>=0){DG.loopSentenceIdx=-1;DG.loopLecId=null}
 else if(lecVid.scenes&&lecVid.scenes.length){
  DG.loopSentenceIdx=Math.max(0,Math.min(DG.currentIdx,lecVid.scenes.length-1));
  DG.loopLecId=lecVid.id;DG.loopCount=0;
  DG.abA=-1;DG.abB=-1;DG.abLecId=null;dgSyncAbRepeatBtn(); /* z150: one loop at a time */
 }
 dgSyncLoopSentenceBtn();
 var note=document.getElementById("lecVidVoiceNote");
 if(note&&DG.loopSentenceIdx>=0)note.textContent=dgT("loopSentenceNote");
 else if(note)note.textContent=lv(lecVid.voice?"narrationOn":"narrationOff");
};
function dgLoopArmedFor(idx){
 return DG.loopSentenceIdx===idx&&DG.loopLecId===lecVid.id;
}
/* z150: A-B passage repeat. Tap 1 sets A at the current sentence,
   tap 2 sets B (earlier tap swaps, so the range is always A..B)
   and loops the passage; tap 3 clears. Arming it clears the
   one-sentence loop — only one loop ever runs. */
function dgAbArmed(){return DG.abA>=0&&DG.abB>=DG.abA&&DG.abLecId===lecVid.id}
function dgSyncAbRepeatBtn(){
 var b=document.getElementById("dgAbRepeatBtn");if(!b)return;
 var on=DG.abA>=0;
 b.classList.toggle("on",on);
 b.setAttribute("aria-pressed",dgAbArmed());
 b.textContent="\u21bbA\u2013B "+dgT(DG.abB>=0?"abOn":DG.abA>=0?"abSetA":"abRepeat");
}
window.dgToggleAbRepeat=function(){
 if(!lecVid.scenes||!lecVid.scenes.length)return;
 var cur=Math.max(0,Math.min(DG.currentIdx,lecVid.scenes.length-1));
 var note=document.getElementById("lecVidVoiceNote");
 if(DG.abA>=0&&DG.abB>=0){DG.abA=-1;DG.abB=-1;DG.abLecId=null;DG.abCount=0}
 else if(DG.abA>=0&&DG.abLecId===lecVid.id){
  DG.abB=Math.max(DG.abA,cur);DG.abA=Math.min(DG.abA,cur);DG.abCount=0;
  DG.loopSentenceIdx=-1;DG.loopLecId=null;dgSyncLoopSentenceBtn();
 }else{
  DG.abA=cur;DG.abB=-1;DG.abLecId=lecVid.id;DG.abCount=0;
  DG.loopSentenceIdx=-1;DG.loopLecId=null;dgSyncLoopSentenceBtn();
 }
 dgSyncAbRepeatBtn();
 if(note)note.textContent=dgAbArmed()?dgT("abNoteOn"):DG.abA>=0?dgT("abNoteA"):lv(lecVid.voice?"narrationOn":"narrationOff");
};
function dgSyncPauseRepeatBtn(){
 var b=document.getElementById("dgPauseRepeatBtn");
 if(b){b.classList.toggle("on",DG.pauseRepeat);b.setAttribute("aria-pressed",DG.pauseRepeat)}
}
window.dgTogglePauseRepeat=function(){
 DG.pauseRepeat=!DG.pauseRepeat;dgSavePrefs();dgSyncPauseRepeatBtn();
 var note=document.getElementById("lecVidVoiceNote");
 if(note&&DG.pauseRepeat)note.textContent=dgT("pauseRepeatNote");
 else if(note)note.textContent=lv(lecVid.voice?"narrationOn":"narrationOff");
};
/* z121: breath-pause choice applies from the next sentence onward;
   an already-queued phrase is never cut. Remembered on device. */
window.dgSetBreath=function(v){
 if(v!=="natural"&&v!=="short"&&v!=="none")return;
 DG.breath=v;dgSavePrefs();
 var sel=document.getElementById("dgBreathSel");if(sel)sel.value=v;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("breathNote");
};
function dgSyncKeepAwakeBtn(){
 var b=document.getElementById("dgKeepAwakeBtn");
 if(b){b.classList.toggle("on",DG.keepAwake);b.setAttribute("aria-pressed",DG.keepAwake)}
}
function dgWakeSupported(){return !!(navigator&&navigator.wakeLock&&navigator.wakeLock.request)}
/* z101: desired state is separate from the sentinel — the browser
   drops the lock when the tab hides, so visibilitychange re-asks
   only while the listener still wants it and playback continues. */
function dgSyncWakeLock(){
 var want=DG.keepAwake&&lecVid.playing&&document.visibilityState==="visible";
 if(want&&!DG.wakeSentinel&&!DG.wakePending&&dgWakeSupported()){
  DG.wakePending=true;
  navigator.wakeLock.request("screen").then(function(sentinel){
   DG.wakePending=false;DG.wakeSentinel=sentinel;
   sentinel.addEventListener("release",function(){
    if(DG.wakeSentinel===sentinel)DG.wakeSentinel=null;
   });
   dgSyncWakeLock(); /* pause may have landed while requesting */
  }).catch(function(){DG.wakePending=false;DG.wakeSentinel=null});
 }else if(!want&&DG.wakeSentinel){
  var s=DG.wakeSentinel;DG.wakeSentinel=null;
  try{s.release()}catch(e){}
 }
}
document.addEventListener("visibilitychange",function(){dgSyncWakeLock()});
window.dgToggleKeepAwake=function(){
 var note=document.getElementById("lecVidVoiceNote");
 if(!DG.keepAwake&&!dgWakeSupported()){
  if(note)note.textContent=dgT("keepAwakeUnsupported");
  return;
 }
 DG.keepAwake=!DG.keepAwake;dgSavePrefs();dgSyncKeepAwakeBtn();dgSyncWakeLock();
 if(note&&DG.keepAwake)note.textContent=dgT("keepAwakeNote");
 else if(note)note.textContent=lv(lecVid.voice?"narrationOn":"narrationOff");
};
/* z98: repeat pause sized to the sentence just heard (scene dur),
   held between 2.5s and 12s so a long line never stalls listening */
function dgRepeatPauseMs(idx){
 var sc=(lecVid.scenes||[])[idx];
 var ms=sc&&sc.dur?sc.dur*1000:4000;
 return Math.round(Math.min(12000,Math.max(2500,ms))/Math.max(0.6,lecVid.speed||1));
}
/* ---------- z83 (podcast-bookmark pattern: Pocket Casts Smart
   Bookmarks) — shravan is returning to the one sentence that landed.
   Mark moment saves the current sentence with its time, chapter and
   words on this device; the list under the player jumps straight
   back to it. No account, nothing leaves the phone. ---------- */
var DG_MARKS_KEY="dgLecMarksV1";
function dgMarksLoad(){
 try{var m=JSON.parse(localStorage.getItem(DG_MARKS_KEY)||"{}");
  return (m&&typeof m==="object")?m:{}}catch(e){return {}}
}
function dgMarksSave(m){try{localStorage.setItem(DG_MARKS_KEY,JSON.stringify(m))}catch(e){}}
function dgMarksFor(id){
 var list=dgMarksLoad()[id];
 return Array.isArray(list)?list.filter(function(x){return x&&typeof x.idx==="number"}):[];
}
function dgMarksHTML(){
 var list=dgMarksFor(lecVid.id);
 if(!list.length)return "";
 return '<h5>'+esc(dgT("markedMoments"))+'</h5>'
  +list.map(function(m){
    return '<div class="dgMarkRow">'
     +'<button type="button" class="dgMarkJump" onclick="dgMarkJump('+m.idx+')" aria-label="'
     +dgEscA(dgT("markedMoments")+": "+lecFmt(m.t||0))+'">'
     +'<span class="dgTrChap">'+esc(lecFmt(m.t||0))+" · "+esc(dgChapterLabel(m.chap||""))+'</span>'
     +esc(m.text||"")+'</button>'
     +'<button type="button" class="dgMarkDel" onclick="dgMarkDelete('+m.idx+')" aria-label="'
     +dgEscA(dgT("markDelete")+" "+lecFmt(m.t||0))+'" title="'
     +dgEscA(dgT("markDelete")+" "+lecFmt(m.t||0))+'">\u00d7</button></div>';
   }).join("")
  +'<p class="dgTrHint">'+esc(dgT("markNote"))+'</p>';
}
function dgRenderMarks(){
 var host=document.getElementById("dgMarks");
 if(host)host.innerHTML=dgMarksHTML();
}
window.dgMarkMoment=function(){
 if(!lecVid.id||!lecVid.scenes||!lecVid.scenes.length)return;
 var idx=Math.max(0,Math.min(DG.currentIdx,lecVid.scenes.length-1));
 var sc=lecVid.scenes[idx],t=Math.round(dgCurrentTime());
 var text=String(dgSpokenText(idx)||"").trim();
 if(text.length>160)text=text.slice(0,157)+"\u2026";
 var all=dgMarksLoad(),list=dgMarksFor(lecVid.id)
  .filter(function(m){return m.idx!==idx});
 list.push({idx:idx,t:t,chap:sc?sc.chapter:"",text:text,at:Date.now()});
 list.sort(function(a,b){return (a.t||0)-(b.t||0)});
 all[lecVid.id]=list.slice(-50);
 dgMarksSave(all);dgRenderMarks();
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("markSaved")+" "+lecFmt(t)+".";
};
window.dgMarkJump=function(idx){dgJumpTo(idx)};
window.dgMarkDelete=function(idx){
 var all=dgMarksLoad();
 all[lecVid.id]=dgMarksFor(lecVid.id).filter(function(m){return m.idx!==idx});
 if(!all[lecVid.id].length)delete all[lecVid.id];
 dgMarksSave(all);dgRenderMarks();
};
window.dgMarksState=function(){return dgMarksFor(lecVid.id)};
/* z156: share this lecture from this sentence. Sentence index, not
   seconds — narration pace differs per device voice, but the
   sentence is the same line for everyone. */
function dgShareLink(){
 if(!lecVid.id||!lecVid.scenes||!lecVid.scenes.length)return "";
 var idx=Math.max(0,Math.min(DG.currentIdx,lecVid.scenes.length-1));
 var origin=(location.protocol==="http:"||location.protocol==="https:")
  ?location.origin:"https://thedivinegurukul.in";
 return origin+"/lectures?lec="+encodeURIComponent(lecVid.id)+"&s="+idx;
}
window.dgShareFromHere=function(){
 var url=dgShareLink();if(!url)return;
 var l=dgLecture();
 var title=l?L(l.title):"The Divine Gurukul";
 var note=document.getElementById("lecVidVoiceNote");
 function copied(){
  if(note)note.textContent=dgT("shareCopied")+" "+url;
 }
 if(navigator.share){
  navigator.share({title:title,text:title+" — The Divine Gurukul",url:url})
   .then(function(){if(note)note.textContent=dgT("shareHereNote")})
   .catch(function(){/* listener closed the share sheet: stay quiet */});
 }else if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(url).then(copied,function(){
   if(note)note.textContent=dgT("shareHereNote")+" "+url;
  });
 }else if(note){
  note.textContent=dgT("shareHereNote")+" "+url;
 }
};
window.dgShareState=function(){
 return {lecId:lecVid.id,idx:DG.currentIdx,link:dgShareLink()};
};
function dgRenderScene(idx){
 var stage=document.getElementById("lecVidStage");
 if(!stage||!lecVid.scenes.length)return;
 idx=Math.max(0,Math.min(idx,lecVid.scenes.length-1));
 DG.currentIdx=idx;lecVid.scene=idx;
 var l=dgLecture(),s=lecVid.scenes[idx];
 var prep=dgPreparedSync();
 var spokenCode=prep?prep.spokenCode:dgCode();
 var main=dgSpokenText(idx);
 var sub=(spokenCode==="hi")?s.en:s.hi;
 var showMain=(lecVid.ccEn||lecVid.ccHi);
 var showSub=(spokenCode==="hi")?lecVid.ccEn:lecVid.ccHi;
 if(main===sub)showSub=false;
 var src=dgSceneImage(idx);
 var img=stage.querySelector("img.lecVidImg");
 var overlay=stage.querySelector(".lecVidOverlay");
 var caps=stage.querySelector(".lecVidCaps");
 if(!img||!overlay||!caps){
  stage.innerHTML='<img class="lecVidImg" src="'+src+'" alt="'+esc(l?L(l.title):"Lecture")+'" decoding="async">'
   +'<div class="lecVidShade"></div><div class="lecVidMandala" aria-hidden="true"></div>'
   +'<div class="lecVidOverlay"></div><div class="lecVidCaps" aria-live="polite"></div>';
  img=stage.querySelector("img.lecVidImg");
  overlay=stage.querySelector(".lecVidOverlay");
  caps=stage.querySelector(".lecVidCaps");
 }else if(img.getAttribute("src")!==src){
  /* smooth crossfade: new visual fades in over the old, no blank cut */
  var old=img,nu=document.createElement("img");
  nu.className="lecVidImg dgLecFadeIn";nu.src=src;nu.alt=old.alt;
  nu.decoding="async";
  old.parentNode.insertBefore(nu,old.nextSibling);
  setTimeout(function(){if(old.parentNode)old.remove()},650);
  img=nu;
 }
 overlay.innerHTML='<span class="lecVidKicker">'+esc(l?l.cat:"")+" · "+esc(dgChapterLabel(s.chapter))
  +" · "+(idx+1)+" / "+lecVid.scenes.length+'</span>'
  +'<div class="lecVidBig dev">'+esc(s.big)+'</div>'
  +"<h4>"+esc(l?L(l.title):"")+"</h4>";
 caps.className=dgCapClass();
 caps.innerHTML=(showMain?'<p class="capMain">'+dgCapHTML(main)+"</p>":"")
  +(showSub?'<p class="capSub dev">'+dgCapHTML(sub)+"</p>":"");
 /* preload the next visual so it changes under continuous speech */
 if(idx+1<lecVid.scenes.length){var im=new Image();im.src=dgSceneImage(idx+1)}
 dgHighlightTranscript();
 dgUpdateBar();
}
/* Tap the stage to play/pause; double-tap left/right to seek 10s
   (the pattern every video app teaches), with a small ripple label. */
window.dgStageTap=function(ev){
 var stage=document.getElementById("lecVidStage");if(!stage)return;
 var r=stage.getBoundingClientRect();
 var side=(ev.clientX-r.left)<r.width/3?-1:(ev.clientX-r.left)>r.width*2/3?1:0;
 if(DG.tapTimer&&side!==0&&side===DG.tapSide){
  clearTimeout(DG.tapTimer);DG.tapTimer=null;
  dgSeekBy(side*DG.skipSec);
  var rip=document.createElement("div");
  rip.className="dgLecRipple "+(side<0?"dgRipL":"dgRipR");
  rip.textContent=(side<0?"⏪ ":"⏩ ")+DG.skipSec+"s";
  stage.appendChild(rip);
  setTimeout(function(){if(rip.parentNode)rip.remove()},650);
  return;
 }
 DG.tapSide=side;
 if(DG.tapTimer)clearTimeout(DG.tapTimer);
 DG.tapTimer=setTimeout(function(){
  DG.tapTimer=null;lecVidPlayPause();
 },side===0?0:280);
};
window.dgSeekBy=function(sec){
 var t=Math.max(0,Math.min(lecVid.total-0.1,dgCurrentTime()+sec));
 dgJumpTo(lecVidSceneAt(t));
};
window.dgSeekPreview=function(v){
 var t=lecVid.total*(+v)/1000;
 var idx=lecVidSceneAt(t),sc=lecVid.scenes[idx];
 var b=document.getElementById("dgSeekBubble");
 if(b){
  b.hidden=false;
  b.textContent=lecFmt(t)+(sc?" · "+dgChapterLabel(sc.chapter):"");
  b.style.left=Math.max(4,Math.min(96,(+v)/10))+"%";
 }
 var time=document.getElementById("lecVidTime");
 if(time)time.textContent=dgLecTimeText(t,lecVid.total);
};
window.dgSeekCommit=function(v){
 var b=document.getElementById("dgSeekBubble");if(b)b.hidden=true;
 lecVidSeek(v);
};
lecVidRenderScene=function(force){
 if(!lecVid.scenes||!lecVid.scenes.length)return;
 if(force||lecVid.scene!==DG.currentIdx)dgRenderScene(DG.currentIdx);
 else dgUpdateBar();
};

/* ---------- tap-a-sentence transcript ---------- */
/* z86 (YouTube transcript pattern): a phone has no Ctrl+F, so the
   transcript carries its own search — type a word, only matching
   sentences stay, tap one and the lecture plays from there. Both
   languages are searched, diacritics folded (karma finds karmā). */
var DG_TR_Q="";
function dgTrFold(t){
 return String(t||"").toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
}
function dgTrMatch(i,q){
 if(!q)return true;
 var s=lecVid.scenes[i];if(!s)return false;
 return dgTrFold((s.en||"")+" "+(s.hi||"")+" "+dgChapterLabel(s.chapter)).indexOf(q)>-1;
}
window.dgTrSearch=function(v){
 DG_TR_Q=dgTrFold(v);
 var list=document.getElementById("dgTrList");if(!list)return;
 var btns=list.querySelectorAll("button[data-dgtr]"),shown=0;
 for(var i=0;i<btns.length;i++){
  var on=dgTrMatch(+btns[i].getAttribute("data-dgtr"),DG_TR_Q);
  btns[i].style.display=on?"":"none";if(on)shown++;
 }
 var count=document.getElementById("dgTrCount");
 if(count)count.textContent=!DG_TR_Q?""
  :shown===0?dgT("trNoMatch")
  :shown+" "+dgT(shown===1?"trMatchOne":"trMatches");
 var clear=document.getElementById("dgTrClear");
 if(clear)clear.hidden=!DG_TR_Q;
};
window.dgTrClearSearch=function(){
 var input=document.getElementById("dgTrSearch");
 if(input){input.value="";input.focus()}
 dgTrSearch("");
};
window.dgTrSearchState=function(){return DG_TR_Q};
function dgTrSizeClass(){return DG.trSize==="large"?" dgTrLarge":DG.trSize==="xlarge"?" dgTrXLarge":""}
function dgTrSizeCss(){
 if(document.getElementById("dgTrSizeCss"))return;
 var st=document.createElement("style");st.id="dgTrSizeCss";
 st.textContent=".dgTranscript.dgTrLarge .dgTrList button,.dgTranscript.dgTrLarge .dgMarkJump{font-size:1.08rem;line-height:1.6}"
  +".dgTranscript.dgTrXLarge .dgTrList button,.dgTranscript.dgTrXLarge .dgMarkJump{font-size:1.22rem;line-height:1.65}"
  +".dgTranscript.dgTrLarge .dgTrHint{font-size:.9rem}"
  +".dgTranscript.dgTrXLarge .dgTrHint{font-size:1rem}";
 document.head.appendChild(st);
}
window.dgSetTrSize=function(v){
 if(v!=="normal"&&v!=="large"&&v!=="xlarge")return;
 DG.trSize=v;dgSavePrefs();dgTrSizeCss();
 var sel=document.getElementById("dgTrSizeSel");if(sel)sel.value=v;
 ["dgTranscript","dgMarks"].forEach(function(id){
  var host=document.getElementById(id);
  if(host)host.className=host.className.replace(/\s*dgTr(Large|XLarge)/g,"")+dgTrSizeClass();
 });
};
window.dgTrSizeState=function(){return DG.trSize};
window.dgToggleTrFollow=function(on){DG.trFollow=!!on;dgSavePrefs();var t=document.getElementById("dgTrFollowToggle");if(t)t.checked=DG.trFollow;if(DG.trFollow)dgHighlightTranscript()};
window.dgTrFollowState=function(){return DG.trFollow};
window.dgSetSkipSec=function(v){
 var n=parseInt(v,10);if([10,15,30].indexOf(n)<0)return;
 DG.skipSec=n;dgSavePrefs();
 var sel=document.getElementById("dgSkipStepSel");if(sel)sel.value=String(n);
 var b=document.getElementById("dgSkipBackBtn"),f=document.getElementById("dgSkipFwdBtn");
 if(b){b.textContent="\u23ea "+n+"s";b.setAttribute("aria-label",dgSkipLabel(-1));b.title=dgSkipLabel(-1)}
 if(f){f.textContent=n+"s \u23e9";f.setAttribute("aria-label",dgSkipLabel(1));f.title=dgSkipLabel(1)}
};
window.dgSkipSecState=function(){return DG.skipSec};
function dgRenderTranscript(){
 var host=document.getElementById("dgTranscript");
 if(!host||!lecVid.scenes.length)return;
 dgTrSizeCss();
 host.className="dgTranscript"+dgTrSizeClass();
 var marks=document.getElementById("dgMarks");
 if(marks)marks.className="dgTranscript dgMarks"+dgTrSizeClass();
 host.innerHTML="<h5>"+esc(dgT("transcript"))+'</h5>'
  /* z92 (audiobook-player pattern: AudioM/Bloox export the
     transcript): shravan notes belong to the listener — one tap
     saves the whole lecture text, with times and saved moments,
     as a plain text file on the phone. Nothing leaves the device
     except into the listener's own file. */
  +'<button type="button" class="chip" id="dgTrDownloadBtn" onclick="dgDownloadTranscript()" title="'+dgEscA(dgT("trDownloadNote"))+'" style="min-height:44px">\u2b07 '+esc(dgT("trDownload"))+'</button>'
  +'<div class="dgTrSearchRow"><input type="search" id="dgTrSearch"'
  +' placeholder="'+dgEscA(dgT("trSearch"))+'" aria-label="'+dgEscA(dgT("trSearch"))+'"'
  +' autocomplete="off" oninput="dgTrSearch(this.value)">'
  +'<button type="button" id="dgTrClear" hidden onclick="dgTrClearSearch()"'
  +' aria-label="'+dgEscA(dgT("trSearchClear"))+'" title="'+dgEscA(dgT("trSearchClear"))+'">\u00d7</button></div>'
  +'<p class="dgTrHint" id="dgTrCount" aria-live="polite"></p>'
  +'<div class="dgTrList" id="dgTrList">'
  +lecVid.scenes.map(function(s,i){
    return '<button type="button" data-dgtr="'+i+'" onclick="dgTranscriptJump('+i+')">'
     +'<span class="dgTrChap">'+esc(dgChapterLabel(s.chapter))+" · "+(i+1)+"</span>"
     +esc(dgSpokenText(i))+"</button>";
   }).join("")
  +"</div>";
 if(DG_TR_Q){
  var input=document.getElementById("dgTrSearch");
  if(input)input.value=DG_TR_Q;
  dgTrSearch(DG_TR_Q);
 }
 dgHighlightTranscript();
}
function dgHighlightTranscript(){
 var list=document.getElementById("dgTrList");if(!list)return;
 var btns=list.querySelectorAll("button[data-dgtr]");
 for(var i=0;i<btns.length;i++){
  var on=+btns[i].getAttribute("data-dgtr")===DG.currentIdx;
  btns[i].classList.toggle("on",on);
  if(on&&DG.trFollow&&(lecVid.playing)){
   var top=btns[i].offsetTop-list.offsetTop;
   if(top<list.scrollTop||top>list.scrollTop+list.clientHeight-60)
    list.scrollTop=Math.max(0,top-40);
  }
 }
}
window.dgTranscriptJump=function(idx){dgJumpTo(idx)};
function dgTranscriptText(){
 var l=dgLecture();if(!l||!lecVid.scenes.length)return "";
 var hi=(typeof lang!=="undefined"&&lang==="hi");
 var title=L(l.title),lines=[];
 lines.push(hi?"The Divine Gurukul — व्याख्यान पाठ":"The Divine Gurukul — Lecture Transcript");
 lines.push(title);
 if(l.cat)lines.push(l.cat+" \u00b7 thedivinegurukul.in");
 lines.push("");
 var lastChap=null;
 lecVid.scenes.forEach(function(sc,i){
  if(sc.chapter!==lastChap){
   lastChap=sc.chapter;
   lines.push("");lines.push("## "+dgChapterLabel(sc.chapter));lines.push("");
  }
  var main=String(dgSpokenText(i)||"").trim();
  var other=(dgCode()==="en"?sc.hi:sc.en);
  lines.push("["+lecFmt(sc.start||0)+"] "+main);
  if(other&&String(other).trim()&&String(other).trim()!==main)
   lines.push("        "+String(other).trim());
 });
 var marks=dgMarksFor(lecVid.id);
 if(marks.length){
  lines.push("");lines.push("## "+dgT("markedMoments"));lines.push("");
  marks.forEach(function(m){
   lines.push("["+lecFmt(m.t||0)+"] "+(m.text||""));
  });
 }
 lines.push("");
 return lines.join("\n");
}
function dgTranscriptFileName(){
 var l=dgLecture();
 var en=(l&&l.title&&l.title.en)?l.title.en:"lecture";
 var slug=String(en).toLowerCase().replace(/[^a-z0-9]+/g,"-")
  .replace(/^-+|-+$/g,"").slice(0,60).replace(/-+$/,"");
 return (slug||"lecture")+"-transcript.txt";
}
window.dgDownloadTranscript=function(){
 var text=dgTranscriptText();if(!text)return false;
 var blob=new Blob(["\ufeff"+text],{type:"text/plain;charset=utf-8"});
 var url=URL.createObjectURL(blob);
 var a=document.createElement("a");
 a.href=url;a.download=dgTranscriptFileName();
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(url)},4000);
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("trDownloaded");
 return true;
};
window.dgTranscriptState=function(){
 return {fileName:dgTranscriptFileName(),
  chars:dgTranscriptText().length,
  scenes:lecVid.scenes?lecVid.scenes.length:0};
};

/* ---------- progress bar (display only; never drives narration) ---------- */
function dgSceneElapsed(){
 if(!lecVid.playing)return DG.sceneBaseElapsed;
 return DG.sceneBaseElapsed+(Date.now()-DG.sceneStartedAt)/1000*lecVid.speed*lecVid.rate;
}
function dgCurrentTime(){
 var s=lecVid.scenes[DG.currentIdx];if(!s)return lecVid.t||0;
 return Math.min(lecVid.total,s.start+Math.min(s.dur,dgSceneElapsed()));
}
function dgUpdateBar(){
 lecVid.t=dgCurrentTime();
 var seek=document.getElementById("lecVidSeek");
 if(seek&&document.activeElement!==seek)
  seek.value=lecVid.total?Math.round(lecVid.t/lecVid.total*1000):0;
 var time=document.getElementById("lecVidTime");
 if(time){
  time.textContent=dgLecTimeText(lecVid.t,lecVid.total);
  time.title=dgT("timeLeftNote");
 }
 var btn=document.getElementById("lecVidPlay");
 if(btn){
  btn.textContent=lecVid.playing?"⏸ "+lv("pause"):"▶ "+lv("play");
  btn.setAttribute("aria-label",lecVid.playing?lv("pause"):lv("play"));
 }
 var pct=document.getElementById("lecVidPct");
 if(pct)pct.textContent=Math.round(lecVid.total?lecVid.t/lecVid.total*100:0)+"%";
 dgSyncWakeLock(); /* z101: lock follows play/pause/end */
 var streak=document.getElementById("dgStreak");
 if(streak)streak.textContent=dgT("streak")+": "+DG.streak;
}
lecVidUpdateBar=dgUpdateBar;
function dgStartProgress(){
 dgStopProgress();
 DG.progressTimer=setInterval(function(){
  if(lecVid.id&&lecVid.t>2&&!lecVid.ended)lecPos[lecVid.id]=dgCurrentTime();
  /* gentle keep-alive for engines that auto-pause long queues */
  if(DG.mode==="voice"&&lecVid.playing&&window.speechSynthesis){
   try{if(speechSynthesis.speaking&&speechSynthesis.paused)speechSynthesis.resume()}catch(e){}
  }
  dgUpdateBar();
 },250);
}
function dgStopProgress(){
 if(DG.progressTimer){clearInterval(DG.progressTimer);DG.progressTimer=null}
}

/* ---------- narration engine: natural breath, never a cut ----------
   z64 (ChatGPT salah, Sachait ko batakar): pure zero-air-gap speech
   can sound robotic, so a lecture now breathes — a short pause after
   a comma phrase, a longer one after a full sentence, and a brief
   one after an important line (scene/chapter end, shloka, takeaway).
   z128 (Sachait, 2026-12-19: "ek line bolke dusri line bolne mein
   jada time lete ho"): all breaths tightened to roughly half.
   Pauses stay small; the voice never cuts mid-phrase, and the old
   continuous manner can be restored if Sachait prefers it.
   Other speech (reader, voice test) keeps the rolling window. */
function dgPauseAfterMs(run,pos){
 if(!run||run.kind!=="lecture")return 0;
 var entry=run.plan[pos],next=run.plan[pos+1];
 if(!entry||!next)return 0;
 var t=String(entry.text||"").trim();
 var ms;
 if(next.idx!==entry.idx&&DG.pauseRepeat)return Math.round(dgRepeatPauseMs(entry.idx)/Math.max(0.6,run.rate||1)); /* z98 repeat wait wins over breath choice */
 if(next.idx!==entry.idx)ms=300;              /* scene breath (z128: was 650 — Sachait: line-to-line gap too long) */
 else if(/[!?।.]$/.test(t))ms=180;            /* full sentence (z128: was 420) */
 else if(/[,;:]$/.test(t))ms=80;              /* comma phrase (z128: was 180) */
 else ms=60;                                  /* z128: was 120 */
 /* z121 trim-silence choice: Short halves every breath, None removes
    it for continuous speech; Natural keeps the tighter z128 values. */
 if(DG.breath==="none")return 0;
 if(DG.breath==="short")ms=Math.round(ms/2);
 return Math.round(ms/Math.max(0.6,run.rate||1));
}
function dgClearCaptionTimer(){
 if(DG.captionTimer){clearTimeout(DG.captionTimer);DG.captionTimer=null}
}
function dgClearWatchdog(){
 if(DG.watchdog){clearTimeout(DG.watchdog);DG.watchdog=null}
}
function dgCancelSpeech(){
 DG.queueActive=false;DG.utterances=[];
 if(DG.run){dgClearRunTimers(DG.run);DG.run=null}
 /* a short dgSpeakText item (Daily Wisdom, varnamala) ends here too:
    its button must fall back from Stop to Listen, never stay stuck */
 if(DG.speakOnState){
  var cb=DG.speakOnState;DG.speakId=null;DG.speakOnState=null;
  try{cb("stopped")}catch(e){}
 }
 if(window.speechSynthesis){try{speechSynthesis.cancel()}catch(e){}}
}
function dgClearRunTimers(run){
 if(run.watchdogTimer){clearTimeout(run.watchdogTimer);run.watchdogTimer=null}
 if(run.startTimer){clearTimeout(run.startTimer);run.startTimer=null}
 if(run.refillTimer){clearTimeout(run.refillTimer);run.refillTimer=null}
 if(run.idleTimer){clearInterval(run.idleTimer);run.idleTimer=null}
}
/* Rolling-window speech runner (lecture, read mode and voice test all
   share it). Only the next DG_WINDOW chunks sit in speechSynthesis at
   any moment — pre-queuing a whole lecture makes Android TTS drop
   utterances, and one-at-a-time opens an air gap. Three queued chunks
   keep speech continuous while each chunk end refills the window.
   Every callback checks the run token (DG.seq): seek / speed /
   language / voice changes cancel first and bump the token, so stale
   callbacks from the old voice can never overlap, repeat or skip. */
var DG_WINDOW=4;
function dgWindowFor(run){return run&&run.kind==="lecture"?1:DG_WINDOW}
function dgRunIsLive(run){return DG.run===run&&run.seq===DG.seq&&!run.paused}
function dgArmWatchdog(run,pos){
 if(run.watchdogTimer)clearTimeout(run.watchdogTimer);
 var entry=run.plan[pos];if(!entry)return;
 /* Generous ceiling for this chunk: ~110ms per character at rate 1
    plus grace. A healthy chunk always ends well before this; only a
    chunk stuck without end/error (speaking stuck true, or silently
    dropped) ever reaches it. */
 var ms=Math.min(60000,Math.max(8000,entry.text.length*95/run.rate))+5000;
 run.watchdogTimer=setTimeout(function(){
  if(!dgRunIsLive(run))return;
  if(run.current!==pos)return; /* speech moved on: not stuck */
  dgRecoverStuck(run,pos);
 },ms);
}
function dgRecoverStuck(run,pos){
 /* Restart cleanly from the stuck chunk; after two failed restarts of
    the same chunk, skip it so narration can never wedge on one phrase. */
 run.retries[pos]=(run.retries[pos]||0)+1;
 var from=run.retries[pos]>2?pos+1:pos;
 DG.seq++;run.seq=DG.seq;
 dgClearRunTimers(run);
 run.queued={};DG.utterances=[];run.current=null;run.next=from;
 run.chunkStartedAt=Date.now();run.idleChecks=0;
 try{speechSynthesis.cancel()}catch(e){}
 if(from>=run.plan.length){dgFinishRun(run);return}
 run.refillTimer=setTimeout(function(){
  if(dgRunIsLive(run))dgRefillRun(run);
 },80);
}
function dgFinishRun(run){
 if(DG.run!==run)return;
 dgClearRunTimers(run);
 DG.run=null;DG.queueActive=false;DG.utterances=[];
 var done=run.onDone;run.onDone=null;
 if(done)done();
}
function dgChunkDone(run,pos,failed){
 if(!dgRunIsLive(run))return;
 run.startedAny=true;run.chunkStartedAt=Date.now();run.idleChecks=0;
 if(run.startTimer){clearTimeout(run.startTimer);run.startTimer=null}
 delete run.queued[pos];
 DG.utterances=Object.keys(run.queued).map(function(k){return run.queued[k]});
 if(pos>=run.plan.length-1){dgFinishRun(run);return}
 /* Some Android engines skip onstart: advance scene/subtitle and the
    watchdog from the previous chunk's end, so sync never lags. */
 var pauseMs=dgPauseAfterMs(run,pos);
 /* z98: during a repeat wait the heard sentence stays on screen and
    the watchdog waits too — the next chunk's onstart renders it */
 var repeatWait=DG.pauseRepeat&&run.kind==="lecture"&&pauseMs>1500;
 if(run.current===pos||run.current==null){
  var nextEntry=run.plan[pos+1];
  run.current=pos+1;
  /* z204: some engines skip onstart; report the sentence now current
     so a caller can remember the listening place without guessing. */
  if(!repeatWait&&run.onChunk)run.onChunk(pos+1,run.plan.length);
  if(!repeatWait&&nextEntry&&run.onScene&&nextEntry.firstOfScene&&nextEntry.idx!==run.renderedIdx){
   run.renderedIdx=nextEntry.idx;run.onScene(nextEntry.idx);
  }
  if(!repeatWait)dgArmWatchdog(run,pos+1);
 }
 if(pauseMs>0&&run.next<run.plan.length){
  run.chunkStartedAt=Date.now(); /* breath is not a stuck queue */
  if(run.refillTimer)clearTimeout(run.refillTimer);
  run.refillTimer=setTimeout(function(){
   if(dgRunIsLive(run)){dgRefillRun(run);if(repeatWait)dgArmWatchdog(run,pos+1)}
  },pauseMs);
 }else dgRefillRun(run);
}
function dgRefillRun(run){
 if(!dgRunIsLive(run))return;
 while(Object.keys(run.queued).length<dgWindowFor(run)&&run.next<run.plan.length){
  dgEnqueueChunk(run,run.next);
  run.next++;
 }
 try{speechSynthesis.resume()}catch(e){}
}
function dgEnqueueChunk(run,pos){
 var entry=run.plan[pos];
 var u=new SpeechSynthesisUtterance(entry.text);
 /* per-segment voice/lang/rate (reader: shloka voice, then meaning
    voice — Sachait 2026-12-17); lecture chunks fall back to run's */
 u.lang=entry.lang||run.lang;u.voice=entry.voice||run.voice;
 u.rate=entry.rate||run.rate;u.pitch=1;u.volume=dgVoiceVolume(); /* pitch never shifted; z127 volume x z124 sleep fade */
 run.queued[pos]=u; /* keep the reference: GC'd utterances lose events */
 DG.utterances.push(u);
 u.onstart=function(){
  if(!dgRunIsLive(run))return;
  run.startedAny=true;run.current=pos;
 run.chunkStartedAt=Date.now();run.idleChecks=0;
  if(run.startTimer){clearTimeout(run.startTimer);run.startTimer=null}
  dgArmWatchdog(run,pos);
  if(run.onChunk)run.onChunk(pos,run.plan.length);
  if(run.onScene&&(entry.firstOfScene||entry.idx!==run.renderedIdx)){
   run.renderedIdx=entry.idx;run.onScene(entry.idx);
  }
 };
 u.onend=function(){dgChunkDone(run,pos,false)};
 u.onerror=function(ev){
  if(!dgRunIsLive(run))return;
  var err=ev&&ev.error;
  if(err==="interrupted"||err==="canceled")return; /* our own cancel */
  if(!run.startedAny&&run.onNeverStarted){dgNeverStarted(run);return}
  dgChunkDone(run,pos,true); /* skip the failed chunk, keep narrating */
 };
 speechSynthesis.speak(u);
}
function dgNeverStarted(run){
 /* The voice never began (dropped first queue, or engine refusal):
    retry the whole run once from the same place, then hand over to
    the caller's fallback (captions for a lecture) — never a stuck UI. */
 if(run.neverStartedRetries<1){
  run.neverStartedRetries++;
  DG.seq++;run.seq=DG.seq;
  dgClearRunTimers(run);
  run.queued={};DG.utterances=[];run.current=null;run.next=run.fromPos;
  try{speechSynthesis.cancel()}catch(e){}
  run.refillTimer=setTimeout(function(){
   if(!dgRunIsLive(run))return;
   dgRefillRun(run);dgArmStartWatchdog(run);
  },120);
  return;
 }
 var fallback=run.onNeverStarted;run.onNeverStarted=null;
 dgClearRunTimers(run);
 if(DG.run===run){DG.run=null;DG.queueActive=false;DG.utterances=[]}
 try{speechSynthesis.cancel()}catch(e){}
 if(fallback)fallback();
}
function dgArmStartWatchdog(run){
 if(run.startTimer)clearTimeout(run.startTimer);
 run.startTimer=setTimeout(function(){
  if(!dgRunIsLive(run)||run.startedAny)return;
  /* Busy but never started is just as stuck as idle: recover either way. */
  dgNeverStarted(run);
 },3500);
}
function dgStartRun(opts){
 var wasBusy=false;
 try{wasBusy=!!(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))}catch(e){}
 dgCancelSpeech();
 var run={
  seq:++DG.seq,kind:opts.kind,plan:opts.plan,voice:opts.voice,
  lang:opts.lang,rate:opts.rate,next:0,fromPos:0,current:null,
  queued:{},paused:false,startedAny:false,neverStartedRetries:0,
  retries:{},renderedIdx:opts.renderedIdx,
  onScene:opts.onScene||null,onChunk:opts.onChunk||null,onDone:opts.onDone||null,
  onNeverStarted:opts.onNeverStarted||null,
  watchdogTimer:null,startTimer:null,refillTimer:null,idleTimer:null,
  chunkStartedAt:Date.now(),idleChecks:0
 };
 DG.run=run;DG.queueActive=true;
 /* Fast drop detector: if the engine goes completely idle mid-run
    (not speaking, nothing pending) for a couple of seconds with no
    end event, the queue was silently dropped — restart from the
    current chunk at once instead of waiting out the long watchdog.
    Skipped while the tab is hidden, where timers are throttled. */
 run.idleTimer=setInterval(function(){
  if(!dgRunIsLive(run)||!run.startedAny)return;
  if(typeof document!=="undefined"&&document.hidden)return;
  var busy=false;
  try{busy=!!(speechSynthesis.speaking||speechSynthesis.pending)}catch(e){}
  if(busy||Date.now()-run.chunkStartedAt<2000){run.idleChecks=0;return}
  if(++run.idleChecks>=2){
   run.idleChecks=0;
   var pos=run.current;
   if(pos==null){
    var keys=Object.keys(run.queued).map(Number);
    pos=keys.length?Math.min.apply(null,keys):run.next;
   }
   if(pos<run.plan.length)dgRecoverStuck(run,pos);
  }
 },1000);
 DG.lastQueue={voice:opts.voice.name,lang:opts.lang,rate:opts.rate,
  pitch:1,quality:DG.quality,chunks:opts.plan.length,window:DG_WINDOW,
  maxChunk:opts.plan.reduce(function(m,x){return Math.max(m,x.text.length)},0),
  scenes:opts.scenes,test:!!opts.test,
  texts:opts.plan.map(function(x){return x.text})};
 /* After a cancel, Chrome Android can drop an utterance spoken in the
    same tick; a breath of 70ms on a change (never between chunks)
    makes the new voice start reliably. */
 if(wasBusy){
  run.refillTimer=setTimeout(function(){
   if(dgRunIsLive(run)){dgRefillRun(run);dgArmStartWatchdog(run)}
  },70);
 }else{
  dgRefillRun(run);dgArmStartWatchdog(run);
 }
 return run;
}
/* Pause that works everywhere: speechSynthesis.pause() is unreliable
   (notably Chrome Android), so pause cancels and remembers the current
   chunk; resume speaks that same chunk again from its start. Chunks
   are short, so the repeat is a phrase at most. */
function dgPauseRun(){
 var run=DG.run;if(!run||run.paused)return false;
 var pos=run.current;
 if(pos==null){
  var keys=Object.keys(run.queued).map(Number);
  pos=keys.length?Math.min.apply(null,keys):run.next;
 }
 run.paused=true;run.fromPos=Math.min(pos,run.plan.length-1);
 run.next=run.fromPos;run.current=null;run.queued={};DG.utterances=[];
 DG.seq++;run.seq=DG.seq; /* stale callbacks from the cancelled queue */
 dgClearRunTimers(run);
 try{speechSynthesis.cancel()}catch(e){}
 return true;
}
function dgResumeRun(){
 var run=DG.run;if(!run||!run.paused)return false;
 run.paused=false;run.startedAny=false;run.neverStartedRetries=0;
 run.chunkStartedAt=Date.now();run.idleChecks=0;
 run.next=run.fromPos;run.current=null;
 DG.seq++;run.seq=DG.seq;
 run.refillTimer=setTimeout(function(){
  if(dgRunIsLive(run)){dgRefillRun(run);dgArmStartWatchdog(run)}
 },70);
 return true;
}
function dgQueueVoice(fromIdx,isRetry){
 var lec=dgLecture();if(!lec)return;
 var prep=dgPreparedSync();
 if(!prep){dgStartFrom(fromIdx);return}
 var code=dgCode(),pref=dgPref(code);
 var pick=dgPickVoice(prep.spokenCode,pref.gender,pref.voiceName);
 if(!window.speechSynthesis||!pick.voice){
  var note=document.getElementById("narrNote");
  if(note)note.textContent=dgVoiceNoteText();
  dgStartCaptionMode(fromIdx);
  return;
 }
 dgClearCaptionTimer();dgClearWatchdog();
 DG.mode="voice";if(!isRetry)DG.watchdogRetries=0;dgSetLoading(false);
 DG.sceneBaseElapsed=0;DG.sceneStartedAt=Date.now();
 dgRenderScene(fromIdx);
 var plan=[];
 for(var i=fromIdx;i<lecVid.scenes.length;i++){
  var chunks=dgSpeechChunks(prep.texts[i]||dgSpokenText(i),prep.spokenCode);
  chunks.forEach(function(text,j){
   plan.push({idx:i,text:text,firstOfScene:j===0});
  });
 }
 if(!plan.length){dgStartCaptionMode(fromIdx);return}
 dgStartRun({
  kind:"lecture",plan:plan,voice:pick.voice,
  lang:dgBcpFor(prep.spokenCode),rate:dgSpeechRate(true),
  scenes:lecVid.scenes.length-fromIdx,renderedIdx:fromIdx,
  onScene:function(idx){
   /* z89: advancing past the looped sentence restarts it;
      dgStartFrom cancels the queued speech underneath */
   if(DG.loopSentenceIdx>=0&&idx===DG.loopSentenceIdx+1
      &&dgLoopArmedFor(DG.loopSentenceIdx)){
    DG.loopCount++;dgStartFrom(DG.loopSentenceIdx);return;
   }
   /* z150: advancing past B restarts the passage at A */
   if(dgAbArmed()&&idx===DG.abB+1){DG.abCount++;dgStartFrom(DG.abA);return;}
   /* z147: natural advance across a chapter line pauses there;
      a manual jump sets currentIdx first, so it never triggers */
   if(DG.sleepEndChapter&&idx===DG.currentIdx+1
      &&lecVid.scenes[idx]&&lecVid.scenes[idx-1]
      &&lecVid.scenes[idx].chapter!==lecVid.scenes[idx-1].chapter){
    dgSleepChapterStop(idx);return;
   }
   DG.sceneBaseElapsed=0;DG.sceneStartedAt=Date.now();
   dgRenderScene(idx);
  },
  onDone:function(){dgFinishLecture()},
  onNeverStarted:function(){
   var note=document.getElementById("lecVidVoiceNote");
   if(note)note.textContent=dgNote("voiceDidNotStart");
   DG.mode=null;
   dgStartCaptionMode(DG.currentIdx);
  }
 });
}
function dgStartCaptionMode(fromIdx){
 DG.mode="caption";DG.queueActive=false;dgSetLoading(false);
 dgCancelSpeech();dgClearCaptionTimer();
 DG.sceneBaseElapsed=0;DG.sceneStartedAt=Date.now();
 dgRenderScene(fromIdx);
 dgCaptionStep(fromIdx);
}
function dgCaptionStep(idx){
 dgClearCaptionTimer();
 var s=lecVid.scenes[idx];if(!s)return;
 var ms=Math.max(1200,(s.dur-DG.sceneBaseElapsed)*1000/Math.max(0.5,lecVid.speed));
 DG.captionTimer=setTimeout(function(){
  if(!lecVid.playing||DG.mode!=="caption")return;
  if(dgLoopArmedFor(idx)){DG.loopCount++;dgStartFrom(idx);return} /* z89 */
  if(dgAbArmed()&&idx===DG.abB){DG.abCount++;dgStartFrom(DG.abA);return} /* z150 */
  if(idx>=lecVid.scenes.length-1){dgFinishLecture();return}
  if(DG.sleepEndChapter&&lecVid.scenes[idx+1]
     &&lecVid.scenes[idx+1].chapter!==lecVid.scenes[idx].chapter){
   dgSleepChapterStop(idx+1);return; /* z147 */
  }
  DG.sceneBaseElapsed=0;DG.sceneStartedAt=Date.now();
  dgRenderScene(idx+1);
  dgCaptionStep(idx+1);
 },ms);
}
function dgStartFrom(idx){
 var lec=dgLecture();if(!lec)return;
 idx=Math.max(0,Math.min(idx,lecVid.scenes.length-1));
 DG.currentIdx=idx;lecVid.ended=false;
 var end=document.getElementById("lecVidEnd");
 if(end)end.style.display="none";
 lecVid.playing=true;
 dgRenderScene(idx);dgUpdateBar();dgStartProgress();
 if(!lecVid.voice){dgStartCaptionMode(idx);return}
 var prep=dgPreparedSync();
 if(prep){dgQueueVoice(idx);return}
 var seq=++DG.seq;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=dgT("preparing");
 dgSetLoading(true);
 dgPrepare(lec,dgCode()).then(function(){
  if(seq!==DG.seq||!lecVid.playing)return;
  var n=document.getElementById("lecVidVoiceNote");
  if(n)n.textContent=lv("narrationOn");
  dgRefreshVoiceUI();dgRenderTranscript();
  dgQueueVoice(DG.currentIdx);
 });
}
function dgFinishLecture(){
 /* z117: an armed end-of-lecture sleep timer wins over every
    keep-going setting for this ending, then disarms itself. */
 var _sleepChap=!!DG.sleepEndChapter;
 var _sleepEnd=!!DG.sleepEndLecture||_sleepChap;
 if(_sleepEnd){
  DG.sleepEndLecture=false;DG.sleepEndChapter=false;
  var _sel=document.getElementById("dgSleepSel");if(_sel)_sel.value="0";
  dgSleepRender();
 }
 /* z89: looping the final sentence restarts it directly — no
    completion/streak recorded, Repeat/Auto-next stay underneath */
 if(!_sleepEnd&&lecVid.scenes&&dgLoopArmedFor(lecVid.scenes.length-1)){
  DG.loopCount++;dgStartFrom(DG.loopSentenceIdx);return;
 }
 if(!_sleepEnd&&lecVid.scenes&&dgAbArmed()&&DG.abB>=lecVid.scenes.length-1){
  DG.abCount++;dgStartFrom(DG.abA);return; /* z150 */
 }
 dgSetLoading(false);
 lecVid.playing=false;lecVid.ended=true;DG.mode=null;DG.queueActive=false;
 dgClearCaptionTimer();dgClearWatchdog();dgStopProgress();
 if(lecVid.id){
  delete lecPos[lecVid.id];
  if(!DG.completed[lecVid.id]){DG.completed[lecVid.id]=true;DG.streak++}
  if(!done[lecVid.id]){done[lecVid.id]=true;if(typeof renderLectures==="function")renderLectures()}
 }
 if(!_sleepEnd&&DG.repeat){dgStartFrom(0);return} /* loop: completion already recorded above */
 if(!_sleepEnd&&DG.autoNext&&typeof openLectureVideo==="function"
    &&typeof curLec!=="undefined"&&curLec===lecVid.id
    &&document.getElementById("lecVidPlayer")){
  var _idx=LECTURES.map(function(x){return x.id}).indexOf(lecVid.id);
  var _next=_idx>=0&&_idx<LECTURES.length-1?LECTURES[_idx+1]:null;
  if(_next){
   openLectureVideo(_next.id); /* renders next player, restores its saved place */
   dgStartFrom(DG.currentIdx); /* and plays it — the whole point of the toggle */
   return;
  }
  /* last lecture: fall through to the honest end screen */
 }
 lecVid.t=lecVid.total;
 var end=document.getElementById("lecVidEnd");
 if(end)end.style.display="flex";
 if(_sleepEnd){
  var _note=document.getElementById("lecVidVoiceNote");
  if(_note)_note.textContent=dgT(_sleepChap?"sleepChapterDone":"sleepEndDone");
 }
 dgUpdateBar();
}
function dgPauseLecture(){
 DG.pausedAt=Date.now(); /* z144: long-pause recap measures from here */
 dgSetLoading(false);
 DG.sceneBaseElapsed=dgSceneElapsed();
 lecVid.playing=false;
 dgClearCaptionTimer();dgStopProgress();
 if(DG.mode==="voice")dgPauseRun(); /* cancel + remember chunk (pause() is unreliable) */
 if(lecVid.id&&lecVid.t>2)lecPos[lecVid.id]=dgCurrentTime();
 dgUpdateBar();
}
function dgResumeLecture(){
 /* z144: opt-in recap — after 60s+ paused, replay the previous
    sentence first (never at the start, never while a sentence
    loop is armed); short pauses resume exactly as before. */
 if(DG.resumeRecap&&DG.pausedAt&&Date.now()-DG.pausedAt>=60000
    &&DG.currentIdx>0&&!(DG.loopSentenceIdx>=0&&DG.loopLecId===lecVid.id)&&!dgAbArmed()){
  DG.pausedAt=0;DG.sceneBaseElapsed=0;
  dgStartFrom(DG.currentIdx-1);
  var _n=document.getElementById("lecVidVoiceNote");
  if(_n)_n.textContent=dgT("resumeRecapDone");
  return;
 }
 DG.pausedAt=0;
 lecVid.playing=true;lecVid.ended=false;
 DG.sceneStartedAt=Date.now();
 dgStartProgress();dgUpdateBar();
 if(DG.mode==="caption"){dgCaptionStep(DG.currentIdx);return}
 if(DG.mode==="voice"&&DG.run&&DG.run.kind==="lecture"&&dgResumeRun())return;
 dgStartFrom(DG.currentIdx);
}
lecVidPlayPause=function(){
 if(lecVid.ended||lecVid.t>=lecVid.total){lecVidRestart();return}
 if(lecVid.playing)dgPauseLecture();
 else if(DG.mode)dgResumeLecture();
 else dgStartFrom(DG.currentIdx);
};
lecVidRestart=function(){
 DG.loopSentenceIdx=-1;DG.loopLecId=null;dgSyncLoopSentenceBtn(); /* z89 */
 DG.abA=-1;DG.abB=-1;DG.abLecId=null;dgSyncAbRepeatBtn(); /* z150 */
 DG.seq++;dgCancelSpeech();dgClearCaptionTimer();dgClearWatchdog();
 if(lecVid.id)delete lecPos[lecVid.id];
 lecVid.t=0;lecVid.ended=false;DG.mode=null;DG.sceneBaseElapsed=0;
 var end=document.getElementById("lecVidEnd");
 if(end)end.style.display="none";
 dgStartFrom(0);
};
function dgJumpTo(idx){
 idx=Math.max(0,Math.min(idx,lecVid.scenes.length-1));
 if(DG.loopSentenceIdx>=0&&DG.loopLecId===lecVid.id)
  DG.loopSentenceIdx=idx; /* z89: deliberate jump moves the loop */
 lecVid.ended=false;
 var end=document.getElementById("lecVidEnd");
 if(end)end.style.display="none";
 DG.sceneBaseElapsed=0;
 if(lecVid.playing){dgStartFrom(idx);return}
 DG.seq++;dgCancelSpeech();dgClearCaptionTimer();DG.mode=null;
 DG.currentIdx=idx;
 lecVid.t=lecVid.scenes[idx]?lecVid.scenes[idx].start:0;
 if(lecVid.id&&lecVid.t>2)lecPos[lecVid.id]=lecVid.t;
 dgRenderScene(idx);dgUpdateBar();
}
window.dgStepSentence=function(dir){
 if(!lecVid.scenes||!lecVid.scenes.length)return;
 var cur=DG.currentIdx||0,target;
 if(dir<0)target=(cur===0||dgSceneElapsed()>3)?cur:cur-1;
 else{
  target=Math.min(lecVid.scenes.length-1,cur+1);
  if(target===cur)return; /* last sentence: nothing after it */
 }
 dgJumpTo(target); /* playing: speaks from there; paused: moves
    place only. A deliberate jump also moves an armed sentence
    loop, as with transcript taps (z89). */
};
lecVidSeek=function(v){
 var t=lecVid.total*(+v)/1000;
 dgJumpTo(lecVidSceneAt(t));
};
lecVidJumpChapter=function(ch){
 for(var i=0;i<lecVid.scenes.length;i++)
  if(lecVid.scenes[i].chapter===ch){dgJumpTo(i);return}
};
lecVidSetSpeed=function(v){
 lecVid.speed=+v||1;
 if([0.75,0.85,1,1.15,1.25,1.5].indexOf(lecVid.speed)<0)lecVid.speed=1;
 /* z153: with per-lecture speed on, only this lecture remembers
    the change; otherwise it becomes the usual speed everywhere. */
 if(lecVid.id!=null&&DG.speedByLec[lecVid.id]!=null)DG.speedByLec[lecVid.id]=lecVid.speed;
 else DG.globalSpeed=lecVid.speed;
 dgSavePrefs();dgInvalidatePausedQueue();
 if(lecVid.playing&&DG.mode==="voice"&&DG.run&&DG.run.kind==="lecture"){
  /* same phrase, new speed — no scene restart, no repeated sentence */
  if(dgPauseRun()){DG.run.rate=dgSpeechRate(true);dgResumeRun();return}
 }
 if(lecVid.playing)dgStartFrom(DG.currentIdx);
 dgUpdateBar(); /* refresh speed-aware time-left even while paused */
};
lecVidToggleCC=function(which){
 if(which==="en")lecVid.ccEn=!lecVid.ccEn;else lecVid.ccHi=!lecVid.ccHi;
 var b=document.getElementById("lecCc"+which.toUpperCase());
 if(b){
  b.classList.toggle("on",which==="en"?lecVid.ccEn:lecVid.ccHi);
  b.setAttribute("aria-pressed",which==="en"?lecVid.ccEn:lecVid.ccHi);
 }
 dgRenderScene(DG.currentIdx);
};
lecVidToggleVoice=function(on){
 lecVid.voice=!!on;dgInvalidatePausedQueue();
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=lecVid.voice?lv("narrationOn"):lv("narrationOff");
 if(lecVid.playing)dgStartFrom(DG.currentIdx);
};
lecVidStop=function(cancelVoice){
 if(lecVid.id&&lecVid.t>2&&!lecVid.ended)lecPos[lecVid.id]=dgCurrentTime();
 lecVid.playing=false;DG.mode=null;DG.seq++;
 dgClearCaptionTimer();dgClearWatchdog();dgStopProgress();
 DG.queueActive=false;DG.utterances=[];DG.testing=false;DG.resumeAfterTest=false;
 if(cancelVoice&&window.speechSynthesis){try{speechSynthesis.cancel()}catch(e){}}
 if(typeof readSpeak!=="undefined"){readSpeak.on=false;readSpeak.paused=false}
};
lecVidSpeak=function(scene,force){
 var idx=lecVid.scenes?lecVid.scenes.indexOf(scene):-1;
 if(idx<0)idx=DG.currentIdx;
 if(lecVid.playing||force)dgStartFrom(idx);
 else dgJumpTo(idx);
};

/* ---------- voice test (every language, chosen gender, device voice only) ---------- */
window.dgVoiceTestLang=function(code){
 if(!window.speechSynthesis){
  var n=document.getElementById("narrNote");if(n)n.textContent=nv("noVoice");return;
 }
 var pref=dgPref(code);
 var pick=dgPickVoice(code,pref.gender,pref.voiceName);
 var note=document.getElementById("narrNote");
 if(!pick.voice){
  if(note)note.textContent=dgLangName(code)+": "+nv("noVoice");
  return;
 }
 if(lecVid.playing&&DG.mode==="voice"){
  DG.seq++;dgCancelSpeech();dgClearWatchdog();
  DG.resumeAfterTest=true;
 }else if(lecVid.playing&&DG.mode==="caption"){
  dgPauseLecture();DG.resumeAfterTest="caption";
 }
 if(readSpeak.on){readSpeak.on=false;readSpeak.paused=false;readListenBtn()}
 DG.testing=true;
 try{speechSynthesis.cancel()}catch(e){}
 /* The test uses exactly the lecture settings: same ranked voice,
    same cleaned short phrases, same steady rate, pitch 1.0, and the
    same rolling-window runner. */
 var testChunks=dgSpeechChunks(DG_SAMPLE[code]||DG_SAMPLE.en,code);
 if(!testChunks.length)testChunks=[DG_SAMPLE[code]||DG_SAMPLE.en];
 var testRate=dgSpeechRate(false);
 function after(){
  if(!DG.testing)return;
  DG.testing=false;
  if(DG.resumeAfterTest==="caption"){
   DG.resumeAfterTest=false;dgResumeLecture();
  }else if(DG.resumeAfterTest){
   DG.resumeAfterTest=false;
   if(lecVid.playing)dgQueueVoice(DG.currentIdx);
  }
 }
 dgStartRun({
  kind:"test",test:true,voice:pick.voice,lang:dgBcpFor(code),
  rate:testRate,renderedIdx:-1,
  plan:testChunks.map(function(text){return {idx:-1,text:text,firstOfScene:false}}),
  onDone:after,onNeverStarted:after
 });
 if(note){
  var msg=dgLangName(code)+" · "+(pref.gender==="male"?dgT("men"):dgT("women"))
   +" · "+pick.voice.name+" · "+dgT(DG.quality==="normal"?"normal":"clear");
  if(code==="sa"&&pick.fallback)msg+=" — "+dgNote("saVoice");
  else if(!pick.genderMatched&&!pick.exact)
   msg+=" — "+dgNote(pref.gender==="male"?"noMen":"noWomen");
  note.textContent=msg;
 }
};
lecVoiceTest=function(){
 lecVid.voice=true;
 var cb=document.getElementById("lecVoiceToggle");if(cb)cb.checked=true;
 var note=document.getElementById("lecVidVoiceNote");
 if(note)note.textContent=lv("narrationOn");
 window.dgVoiceTestLang(dgCode());
};

/* ---------- Read-mode listening: same rolling-window narration ---------- */
function dgRestartRead(){
 if(typeof curLec!=="undefined"&&curLec!=null){
  readSpeak.on=false;readSpeak.paused=false;
  readListenToggle(curLec);
 }
}
readListenToggle=function(id){
 if(!window.speechSynthesis){
  var n=document.getElementById("narrNote");if(n)n.textContent=nv("noVoice");return;
 }
 if(readSpeak.on&&!readSpeak.paused){
  dgPauseRun(); /* cancel + remember chunk; resume repeats that phrase */
  readSpeak.paused=true;readListenBtn();return;
 }
 if(readSpeak.on&&readSpeak.paused){
  readSpeak.paused=false;readListenBtn();
  if(!(DG.run&&DG.run.kind==="read"&&dgResumeRun()))dgRestartRead();
  return;
 }
 var lec=LECTURES.filter(function(x){return x.id===id})[0];if(!lec)return;
 var built=lecScenes(lec);
 if(lecVid.id!==id){lecVid.id=id;lecVid.scenes=built.scenes;lecVid.total=built.total}
 var seq=++DG.seq;
 readSpeak.on=true;readSpeak.paused=false;readListenBtn();
 dgPrepare(lec,dgCode()).then(function(prep){
  if(seq!==DG.seq||!readSpeak.on)return;
  if(readSpeak.paused){readSpeak.on=false;readSpeak.paused=false;readListenBtn();return}
  dgRefreshVoiceUI();
  var pref=dgPref(dgCode());
  var pick=dgPickVoice(prep.spokenCode,pref.gender,pref.voiceName);
  if(!pick.voice){
   readSpeak.on=false;readSpeak.paused=false;readListenBtn();
   var note=document.getElementById("narrNote");
   if(note)note.textContent=dgVoiceNoteText();
   return;
  }
  var readPlan=[];
  prep.texts.forEach(function(text,i){
   dgSpeechChunks(text,prep.spokenCode).forEach(function(c,j){
    readPlan.push({idx:i,text:c,firstOfScene:j===0});
   });
  });
  if(!readPlan.length){
   readSpeak.on=false;readSpeak.paused=false;readListenBtn();return;
  }
  dgStartRun({
   kind:"read",plan:readPlan,voice:pick.voice,
   lang:dgBcpFor(prep.spokenCode),rate:dgSpeechRate(false),
   scenes:prep.texts.length,renderedIdx:-1,
   onDone:function(){
    readSpeak.on=false;readSpeak.paused=false;readListenBtn();
   },
   onNeverStarted:function(){
    readSpeak.on=false;readSpeak.paused=false;readListenBtn();
    var note=document.getElementById("narrNote");
    if(note)note.textContent=dgNote("voiceDidNotStart");
   }
  });
 });
};
readListenStop=function(){
 DG.seq++;dgCancelSpeech();
 readSpeak.on=false;readSpeak.paused=false;readListenBtn();
};

/* ---------- short spoken items: Daily Wisdom, varnamala ----------
   These used to speak one raw utterance with the device default voice
   (often a male English voice mangling Devanagari) or the first voice
   in the list, with no way to stop. They now share the lecture path:
   ranked clearest voice for the language, women's voice by default,
   men's only when chosen, pitch never shifted, cleaned short phrases
   in the rolling queue. Tapping the same item again stops it; tapping
   a different item speaks that one. Returns true when speech started,
   false when it stopped or no voice exists for the language (the
   caller then shows the honest no-voice note — never a wrong-language
   voice). opts: {id, rate, startChunk, onChunk(index,total),
   onDone(), onState('playing'|'stopped'|'novoice')}. onDone fires
   only when the item finishes by itself, never on a manual stop, so
   callers can remember a resume place and clear it at the true end. */
window.dgSpeakText=function(text,code,opts){
 opts=opts||{};
 var id=opts.id||"speak";
 if(!window.speechSynthesis){
  if(opts.onState)opts.onState("novoice");
  return false;
 }
 if(DG.speakId===id&&DG.run&&DG.run.kind==="speak"){
  DG.seq++;dgCancelSpeech(); /* toggle: same item again = stop */
  return false;
 }
 var pref=dgPref(code);
 var pick=dgPickVoice(code,pref.gender,pref.voiceName);
 if(!pick.voice){
  if(opts.onState)opts.onState("novoice");
  return false;
 }
 var chunks=dgSpeechChunks(text,code);
 if(!chunks.length){
  if(opts.onState)opts.onState("stopped");
  return false;
 }
 var startChunk=Math.max(0,Math.min(chunks.length-1,parseInt(opts.startChunk,10)||0));
 if(lecVid.playing&&DG.mode==="voice")dgPauseLecture();
 if(typeof readSpeak!=="undefined"&&readSpeak.on){
  readSpeak.on=false;readSpeak.paused=false;readListenBtn();
 }
 dgStartRun({
  kind:"speak",
  plan:chunks.slice(startChunk).map(function(c){return {idx:-1,text:c,firstOfScene:false}}),
  voice:pick.voice,lang:dgBcpFor(code),
  rate:opts.rate||dgSpeechRate(false),renderedIdx:-1,scenes:1,
  onChunk:opts.onChunk?function(pos){opts.onChunk(startChunk+pos,chunks.length)}:null,
  onDone:function(){
   if(DG.speakId===id){
    var cb=DG.speakOnState;DG.speakId=null;DG.speakOnState=null;
    if(opts.onDone)opts.onDone();
    if(cb)cb("stopped");
   }
  },
  onNeverStarted:function(){
   if(DG.speakId===id){
    var cb=DG.speakOnState;DG.speakId=null;DG.speakOnState=null;
    if(cb)cb("novoice");
   }
  }
 });
 DG.speakId=id;DG.speakOnState=opts.onState||null;
 if(opts.onState)opts.onState("playing");
 return true;
};

/* ---------- segmented spoken items: shloka, then meaning ----------
   Sachait 2026-12-17: on a reader page, Voice speaks ONLY the shloka
   and then the meaning — and each part in the voice that speaks it
   best. Segments: [{text,code,rate}] spoken in order, each chunked
   and voiced for its own language: shloka code "sa" picks the best
   Sanskrit voice, honestly falling back to the best Hindi voice when
   the device has no Sanskrit voice (dgVoicesFor); meaning picks the
   best Hindi/English voice for its language. Women's voice default
   per language, men's only when chosen, pitch never shifted. A
   segment with no device voice is skipped, never read in a wrong
   language; if nothing can speak, onState("novoice"). Same toggle
   and page-end stop as dgSpeakText. */
window.dgSpeakSegments=function(segments,opts){
 opts=opts||{};
 var id=opts.id||"speak";
 if(!window.speechSynthesis){
  if(opts.onState)opts.onState("novoice");
  return false;
 }
 if(DG.speakId===id&&DG.run&&DG.run.kind==="speak"){
  DG.seq++;dgCancelSpeech(); /* toggle: same item again = stop */
  return false;
 }
 var plan=[],firstPick=null;
 (segments||[]).forEach(function(seg){
  if(!seg||!seg.text)return;
  var pref=dgPref(seg.code);
  var pick=dgPickVoice(seg.code,pref.gender,pref.voiceName);
  if(!pick.voice)return; /* no voice for this part: skip honestly */
  if(!firstPick)firstPick=pick;
  dgSpeechChunks(seg.text,seg.code).forEach(function(c){
   plan.push({idx:-1,text:c,firstOfScene:false,seg:seg.code,
    voice:pick.voice,
    /* fallback voice (Hindi for Sanskrit) speaks in its own lang */
    lang:pick.fallback?(pick.voice.lang||dgBcpFor(seg.code)):dgBcpFor(seg.code),
    rate:seg.rate||dgSpeechRate(false)});
  });
 });
 if(!plan.length){
  if(opts.onState)opts.onState("novoice");
  return false;
 }
 if(lecVid.playing&&DG.mode==="voice")dgPauseLecture();
 if(typeof readSpeak!=="undefined"&&readSpeak.on){
  readSpeak.on=false;readSpeak.paused=false;readListenBtn();
 }
 dgStartRun({
  kind:"speak",plan:plan,
  voice:firstPick.voice,lang:plan[0].lang,rate:plan[0].rate,
  renderedIdx:-1,scenes:1,
  onDone:function(){
   if(DG.speakId===id){
    var cb=DG.speakOnState;DG.speakId=null;DG.speakOnState=null;
    if(cb)cb("stopped");
   }
  },
  onNeverStarted:function(){
   if(DG.speakId===id){
    var cb=DG.speakOnState;DG.speakId=null;DG.speakOnState=null;
    if(cb)cb("novoice");
   }
  }
 });
 DG.speakId=id;DG.speakOnState=opts.onState||null;
 if(opts.onState)opts.onState("playing");
 return true;
};

/* ---------- wiring: open/close, site language, device voices arriving ---------- */
var _dgOpenLecture=openLecture;
openLecture=function(id,keep,mode){
 var remembered=DG.narrUserSet?lecVid.narrLang:null;
 _dgOpenLecture(id,keep,mode);
 if(remembered)lecVid.narrLang=remembered;
 else if(typeof lang!=="undefined")lecVid.narrLang=lang;
 DG.mode=null;DG.sceneBaseElapsed=0;
 dgRefreshVoiceUI();
 if(typeof lecMode!=="undefined"&&lecMode==="video"){
  dgRenderScene(DG.currentIdx);
  dgRenderTranscript();
  dgUpdateBar();
 }
 var lec=dgLecture();
 if(lec)dgPrepare(lec,dgCode()).then(function(){
  if(!dgLecture()||dgLecture().id!==lec.id)return;
  dgRefreshVoiceUI();
  if(typeof lecMode!=="undefined"&&lecMode==="video"&&!lecVid.playing){
   dgRenderTranscript();dgRenderScene(DG.currentIdx);
  }
 });
};
var _dgCloseReader=(typeof closeReader==="function")?closeReader:null;
if(_dgCloseReader){
 closeReader=function(){
  DG.seq++;dgCancelSpeech();dgClearCaptionTimer();dgClearWatchdog();dgStopProgress();
  DG.testing=false;DG.resumeAfterTest=false;DG.mode=null;
  _dgCloseReader();
 };
}
if(typeof window.applyLang==="function"){
 var _dgApplyLang=window.applyLang;
 window.applyLang=function(code){
  var r=_dgApplyLang.apply(this,arguments);
  if(typeof curLec!=="undefined"&&curLec!=null&&!DG.narrUserSet){
   lecVid.narrLang=code;
   var lec=dgLecture();
   dgRefreshVoiceUI();
   if(lec)dgPrepare(lec,code).then(function(){
    if(dgCode()!==code)return;
    dgRefreshVoiceUI();dgRenderTranscript();
    if(lecVid.playing)dgStartFrom(DG.currentIdx);
    else dgRenderScene(DG.currentIdx);
   });
  }else if(typeof curLec!=="undefined"&&curLec!=null){
   dgRefreshVoiceUI();dgRenderTranscript();
   if(!lecVid.playing)dgRenderScene(DG.currentIdx);
  }
  return r;
 };
}
if(window.speechSynthesis&&speechSynthesis.addEventListener){
 speechSynthesis.addEventListener("voiceschanged",function(){
  /* Refresh on every change (a same-count swap still matters), but
     debounced: Android fires this in bursts while voices load. A
     playing lecture keeps its voice; the list is for the next start. */
  if(DG.voiceRefreshTimer)clearTimeout(DG.voiceRefreshTimer);
  DG.voiceRefreshTimer=setTimeout(function(){
   DG.voiceRefreshTimer=null;
   if(document.getElementById("dgNarrWrap"))dgRefreshVoiceUI();
   else DG.lastVoiceCount=dgAllVoices().length;
  },250);
 });
}
window.dgToggleSpeedThisLec=function(on){
 if(lecVid.id==null)return;
 var note=document.getElementById("lecVidVoiceNote");
 if(on){
  DG.speedByLec[lecVid.id]=lecVid.speed;dgSavePrefs();
  if(note)note.textContent=dgT("speedThisLecNote");
 }else{
  delete DG.speedByLec[lecVid.id];dgSavePrefs();
  if(note)note.textContent=dgT("speedThisLecOff");
  lecVidSetSpeed(DG.globalSpeed); /* back to the usual speed now */
  var sel=document.getElementById("dgSpeedSel");if(sel)sel.value=String(lecVid.speed);
 }
 var cb=document.getElementById("dgSpeedThisLecToggle");
 if(cb)cb.checked=DG.speedByLec[lecVid.id]!=null;
};
window.dgSpeedMemoryState=function(){
 return {lecId:lecVid.id,speed:lecVid.speed,globalSpeed:DG.globalSpeed,
  thisLec:(lecVid.id!=null&&DG.speedByLec[lecVid.id]!=null)?DG.speedByLec[lecVid.id]:null,
  speedByLec:Object.assign({},DG.speedByLec)};
};
function dgSyncSpeedSel(){
 var sel=document.getElementById("dgSpeedSel")||document.querySelector(".lecVidSpeed select");
 if(sel)sel.value=String(lecVid.speed);
}
document.addEventListener("keydown",function(e){
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 if(typeof curLec==="undefined"||curLec==null)return;
 if(typeof lecMode==="undefined"||lecMode!=="video")return;
 if(!document.getElementById("lecVidPlayer"))return;
 var t=e.target,tag=t&&t.tagName;
 if(tag==="INPUT"||tag==="SELECT"||tag==="TEXTAREA"||(t&&t.isContentEditable))return;
 var k=(e.key||"").toLowerCase();
 if(k==="k"||(k===" "&&tag!=="BUTTON")){e.preventDefault();lecVidPlayPause()}
 else if(k==="j"||k==="arrowleft"){e.preventDefault();dgJumpTo(lecVidSceneAt(Math.max(0,dgCurrentTime()-DG.skipSec)))}
 else if(k==="l"||k==="arrowright"){e.preventDefault();dgJumpTo(lecVidSceneAt(Math.min(lecVid.total-0.1,dgCurrentTime()+DG.skipSec)))}
 else if(k==="f"){e.preventDefault();lecVidFullscreen()}
 else if(k==="r"){e.preventDefault();window.dgToggleRepeat()}
 else if(k==="a"){e.preventDefault();window.dgToggleAutoNext()}
 else if(k==="b"){e.preventDefault();window.dgMarkMoment()}
 else if(k==="s"){e.preventDefault();window.dgToggleLoopSentence()}
 else if(k==="x"){e.preventDefault();window.dgToggleAbRepeat()}
 else if(k==="w"){e.preventDefault();window.dgToggleKeepAwake()}
 else if(k===","){e.preventDefault();window.dgStepSentence(-1)}
 else if(k==="."){e.preventDefault();window.dgStepSentence(1)}
 else if(k==="m"){e.preventDefault();var cb=document.getElementById("lecVoiceToggle");if(cb){cb.checked=!cb.checked;lecVidToggleVoice(cb.checked)}}
 else if(k==="["){e.preventDefault();var sp=[0.75,0.85,1,1.15,1.25,1.5],i=sp.indexOf(lecVid.speed);lecVidSetSpeed(sp[Math.max(0,(i<0?1:i)-1)]);dgSyncSpeedSel()}
 else if(k==="]"){e.preventDefault();var sp2=[0.75,0.85,1,1.15,1.25,1.5],j=sp2.indexOf(lecVid.speed);lecVidSetSpeed(sp2[Math.min(sp2.length-1,(j<0?1:j)+1)]);dgSyncSpeedSel()}
 else if(/^[0-9]$/.test(k)){e.preventDefault();dgJumpTo(lecVidSceneAt(lecVid.total*(+k)/10))}
 else if(k==="c"){e.preventDefault();var on=!(lecVid.ccEn||lecVid.ccHi);lecVid.ccEn=on;lecVid.ccHi=on;
  ["EN","HI"].forEach(function(w){var b=document.getElementById("lecCc"+w);if(b){b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)}});
  dgRenderScene(DG.currentIdx)}
});
/* z156 receiver: /lectures?lec=<id>&s=<sentence> opens that lecture
   paused at the shared sentence. The receiver's own saved place for
   the lecture is restored afterwards, so a shared link never steals
   where they themselves had reached. No autoplay, ever. */
(function dgOpenSharedLecture(){
 try{
  var q=new URLSearchParams(location.search||"");
  var lecId=parseInt(q.get("lec"),10),s=parseInt(q.get("s"),10);
  if(!isFinite(lecId)||!isFinite(s)||s<0)return;
  if(!LECTURES.filter(function(x){return x.id===lecId})[0])return;
  var tries=0;
  (function attempt(){
   tries++;
   if(typeof openLectureVideo==="function"){
    var savedPlace=(typeof lecPos!=="undefined")?lecPos[lecId]:undefined;
    openLectureVideo(lecId);
    if(lecVid.id===lecId&&lecVid.scenes&&lecVid.scenes.length){
     dgJumpTo(Math.min(s,lecVid.scenes.length-1));
     if(typeof lecPos!=="undefined"){
      if(savedPlace==null)delete lecPos[lecId];
      else lecPos[lecId]=savedPlace;
     }
     var note=document.getElementById("lecVidVoiceNote");
     if(note)note.textContent=dgT("shareArrived");
     return;
    }
   }
   if(tries<60)setTimeout(attempt,100);
  })();
 }catch(e){}
})();
/* Invisible verification hooks: ranking, cleaning, rate, last queue. */
window.dgVoiceDebug={
 sleep:function(){return window.dgSleepState()},
 finishLecture:function(){dgFinishLecture()},
 repeat:function(){return !!DG.repeat},
 loopSentence:function(){return {idx:DG.loopSentenceIdx,lecId:DG.loopLecId,count:DG.loopCount,currentIdx:DG.currentIdx}},
 abRepeat:function(){return {a:DG.abA,b:DG.abB,lecId:DG.abLecId,count:DG.abCount,armed:dgAbArmed(),currentIdx:DG.currentIdx}},
 pauseRepeat:function(){return {on:DG.pauseRepeat,pauseFor:dgRepeatPauseMs(DG.currentIdx)}},
 keepAwake:function(){return {on:DG.keepAwake,supported:dgWakeSupported(),held:!!DG.wakeSentinel,playing:!!lecVid.playing}},
 breath:function(){return DG.breath},
 skipSec:function(){return DG.skipSec},
 speedMemory:function(){return window.dgSpeedMemoryState()},
 share:function(){return window.dgShareState()},
 capStyle:function(){return DG.capStyle},
 sleepFade:function(){return {on:DG.sleepFade,volume:dgSleepVolume()}},
 pauseAfter:function(text,sameIdx){var r={kind:"lecture",rate:1,plan:[{idx:0,text:text},{idx:sameIdx?0:1,text:"next"}]};return dgPauseAfterMs(r,0)},
 clean:dgCleanSpeechText,
 chunks:dgSpeechChunks,
 score:dgVoiceScore,
 rank:function(code){
  return dgRankedVoices(code).list.map(function(v){
   return {name:v.name,lang:v.lang,score:dgVoiceScore(v,code),
    gender:dgClassify(v)};
  });
 },
 pick:function(code,gender){
  var p=dgPickVoice(code,gender||"female","");
  return p.voice?{name:p.voice.name,lang:p.voice.lang,
   genderMatched:p.genderMatched,score:p.score}:null;
 },
 rate:function(){return dgSpeechRate(true)},
 quality:function(){return DG.quality},
 lastQueue:function(){return DG.lastQueue},
 run:function(){
  var r=DG.run;if(!r)return null;
  return {kind:r.kind,plan:r.plan.length,next:r.next,current:r.current,
   queued:Object.keys(r.queued).length,paused:r.paused,
   startedAny:r.startedAny,window:dgWindowFor(r),
   pauses:r.plan.map(function(_,i){return dgPauseAfterMs(r,i)})};
 }
};
/* warm the voice list so the first Play never waits for it */
dgAllVoices();
DG.lastVoiceCount=dgAllVoices().length;
})();

