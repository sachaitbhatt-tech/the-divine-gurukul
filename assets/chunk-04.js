
var myList={},done={},catFilter='All',bbIdx=0,bbTimer=null,curLec=null;
var lecPos={},lecTotals={};
var CATS=['All','Gita','Foundations','Ayurveda & Yoga'];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

var LV={
 en:{video:'Video',watchVideo:'▶ Watch Video',read:'📖 Read',play:'Play',pause:'Pause',restart:'Restart',speed:'Speed',fullscreen:'Fullscreen',exitFullscreen:'Exit fullscreen',captions:'Captions',narration:'Narration (device voice)',narrationOff:'Narration off — captions carry the lecture',narrationOn:'Narration ON — press Play and the lecture will be read aloud in the selected language.',voiceTest:'🔊 Test voice',chapter:'Chapter',title:'Title',teaching:'Teaching',takeaways:'Key takeaways',closing:'Closing reflection',replay:'↺ Watch again',nextVideo:'Next lecture video →',completedVideo:'✓ Lecture completed',seek:'Seek',of:'of',videoNote:'A timed visual lecture from this episode’s own text, with captions in your language first and then Hindi, and narration in your chosen language.'},
 hi:{video:'वीडियो',watchVideo:'▶ वीडियो देखें',read:'📖 पढ़ें',play:'चलाएँ',pause:'रोकें',restart:'फिर से शुरू करें',speed:'गति',fullscreen:'पूर्ण स्क्रीन',exitFullscreen:'पूर्ण स्क्रीन बंद करें',captions:'उपशीर्षक',narration:'वाचन (डिवाइस की आवाज़)',narrationOff:'वाचन बंद — उपशीर्षक व्याख्यान को आगे बढ़ाते हैं',narrationOn:'वाचन चालू है — चलाएँ दबाएँ, व्याख्यान चुनी हुई भाषा में पढ़कर सुनाया जाएगा।',voiceTest:'🔊 आवाज़ जाँचें',chapter:'अध्याय',title:'शीर्षक',teaching:'शिक्षा',takeaways:'मुख्य बिंदु',closing:'समापन चिंतन',replay:'↺ फिर देखें',nextVideo:'अगला व्याख्यान वीडियो →',completedVideo:'✓ व्याख्यान पूर्ण',seek:'आगे-पीछे करें',of:'में से',videoNote:'इस एपिसोड के अपने पाठ से बना समयबद्ध दृश्य-व्याख्यान, हिन्दी और अंग्रेज़ी उपशीर्षकों व चुनी हुई भाषा में वाचन के साथ।'}
};
function lv(k){var u=dgUIT(LV.en[k]);if(u)return u;var d=LV[lang]||LV.en;return d[k]||LV.en[k]||k}
var lecMode='read';
var lecVid={id:null,t:0,playing:false,speed:1,ccEn:true,ccHi:true,voice:true,scene:-1,timer:null,scenes:[],total:0,ended:false,narrLang:'hi',rate:1,pitch:1};
function lecSplit(txt){
 var parts=String(txt).match(/[^.!?।]+[.!?।]+["”']?|[^.!?।]+$/g)||[txt];
 return parts.map(function(x){return x.trim()}).filter(function(x){return x.length>2});
}
function lecScenes(l){
 var scenes=[];
 function add(chapter,en,hi,big){
  var words=Math.max(en.split(/\s+/).length,hi.split(/\s+/).length);
  var dur=Math.min(14,Math.max(4,2.4+words*0.34));
  scenes.push({chapter:chapter,en:en,hi:hi,big:big||'',dur:dur});
 }
 add('title',l.title.en,l.title.hi,l.glyph);
 add('title',l.desc.en,l.desc.hi,l.cat);
 var be=lecSplit(l.body.en),bh=lecSplit(l.body.hi),n=Math.max(be.length,bh.length);
 for(var i=0;i<n;i++){
  var en=be[Math.min(i,be.length-1)],hi=bh[Math.min(i,bh.length-1)];
  var q=en.match(/[“"]([^”"]{4,60})[”"]/);
  add('teaching',en,hi,q?q[1]:l.cat);
 }
 for(var j=0;j<l.take.en.length;j++)add('takeaways',l.take.en[j],l.take.hi[j]||l.take.en[j],'✓ '+(j+1));
 add('closing',lang==='hi'?'आज का चिंतन: '+l.take.en[0]:'Reflection for today: '+l.take.en[0],
     'आज का चिंतन: '+(l.take.hi[0]||l.take.en[0]),l.glyph);
 var acc=0;scenes.forEach(function(s){s.start=acc;acc+=s.dur;s.end=acc});
 return {scenes:scenes,total:acc};
}
function lecFmt(sec){sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+':'+('0'+(sec%60)).slice(-2)}
function lecDuration(l){return lecFmt(lecScenes(l).total)}
function openLectureVideo(id){openLecture(id,false,'video')}
function setLecMode(mode){if(curLec!==null)openLecture(curLec,true,mode)}
function lecVidStop(cancelVoice){
 if(lecVid.id&&lecVid.t>2&&!lecVid.ended)lecPos[lecVid.id]=lecVid.t;
 lecVid.playing=false;lecSpeakSeq++;
 if(lecVid.timer){clearInterval(lecVid.timer);lecVid.timer=null}
 if(cancelVoice&&window.speechSynthesis)speechSynthesis.cancel();
}
var lecSpeakSeq=0;
function lecVidSpeak(scene,force){
 if(!lecVid.voice||!window.speechSynthesis||!scene)return;
 var seq=++lecSpeakSeq;
 var text=narrText(scene);
 function go(retry){
  if(seq!==lecSpeakSeq||!lecVid.voice)return;
  if(!lecVid.playing&&!force)return;
  try{speechSynthesis.resume()}catch(e){}
  var u=new SpeechSynthesisUtterance(text);
  u.lang=narrBcp();
  if(!retry){var v=narrVoice();if(v)u.voice=v}
  u.rate=Math.min(1.8,lecVid.speed*lecVid.rate);u.pitch=lecVid.pitch;u.volume=1;
  u.onerror=function(ev){
   if(!ev||ev.error==='interrupted'||ev.error==='canceled'||retry)return;
   setTimeout(function(){if(seq===lecSpeakSeq)go(true)},180);
  };
  speechSynthesis.speak(u);
 }
 var voices=[];
 try{voices=speechSynthesis.getVoices()||[]}catch(e){}
 var wasBusy=false;
 try{wasBusy=!!(speechSynthesis.speaking||speechSynthesis.pending)}catch(e){}
 if(wasBusy)speechSynthesis.cancel();
 if(!voices.length){
  
  var done=false;
  var h=function(){if(done)return;done=true;
   try{speechSynthesis.removeEventListener('voiceschanged',h)}catch(e){}
   if(wasBusy)setTimeout(go,80);else go()};
  try{speechSynthesis.addEventListener('voiceschanged',h)}catch(e){}
  setTimeout(h,700);
  return;
 }
 
 if(wasBusy)setTimeout(go,80);else go();
}
function lecVoiceTest(){
 if(!window.speechSynthesis){var n=$('#narrNote');if(n)n.textContent=nv('noVoice');return}
 lecVid.voice=true;
 var cb=$('#lecVoiceToggle');if(cb)cb.checked=true;
 var sample=lecVid.narrLang==='en'
  ?'Namaste. Narration is working. Press Play to hear the full lecture.'
  :'नमस्ते। वाचन चालू है। पूरा व्याख्यान सुनने के लिए चलाएँ दबाएँ।';
 lecVidSpeak({en:sample,hi:sample},true);
 var note=$('#lecVidVoiceNote');if(note)note.textContent=lv('narrationOn');
}
function lecVidSceneAt(t){
 var sc=lecVid.scenes;
 for(var i=0;i<sc.length;i++)if(t<sc[i].end)return i;
 return sc.length-1;
}
function lecVidRenderScene(force){
 var idx=lecVidSceneAt(lecVid.t);
 var stage=$('#lecVidStage');if(!stage)return;
 if(idx!==lecVid.scene||force){
  lecVid.scene=idx;
  var l=LECTURES.filter(function(x){return x.id===lecVid.id})[0];
  var s=lecVid.scenes[idx];
  var imgs=[LECTURE_PHOTOS[l.id],'himalaya','manuscript','temple','lotus','river'];
  var key=imgs[idx%imgs.length];
  var img=SITE_PHOTOS[key]?SITE_PHOTOS[key].src:IMG[l.img];
  stage.innerHTML='<img class="lecVidImg" src="'+img+'" alt="'+esc(L(l.title))+'">'
   +'<div class="lecVidShade"></div><div class="lecVidMandala" aria-hidden="true"></div>'
   +'<div class="lecVidOverlay" key="'+idx+'"><span class="lecVidKicker">'+esc(l.cat)+' · '+esc(lv(s.chapter))+' · '+(idx+1)+' / '+lecVid.scenes.length+'</span>'
   +'<div class="lecVidBig dev">'+esc(s.big)+'</div>'
   +'<h4>'+esc(L(l.title))+'</h4></div>'
   +'<div class="lecVidCaps" aria-live="polite">'
   +(lecVid.ccEn?'<p class="capEn">'+esc(s.en)+'</p>':'')
   +(lecVid.ccHi?'<p class="capHi dev">'+esc(s.hi)+'</p>':'')
   +'</div>';
  if(lecVid.playing)lecVidSpeak(s);
 }
 lecVidUpdateBar();
}
function lecVidUpdateBar(){
 var seek=$('#lecVidSeek');if(!seek)return;
 seek.value=lecVid.total?Math.round(lecVid.t/lecVid.total*1000):0;
 var time=$('#lecVidTime');if(time)time.textContent=lecFmt(lecVid.t)+' / '+lecFmt(lecVid.total);
 var btn=$('#lecVidPlay');if(btn){btn.textContent=lecVid.playing?'⏸ '+lv('pause'):'▶ '+lv('play');btn.setAttribute('aria-label',lecVid.playing?lv('pause'):lv('play'))}
 var pct=$('#lecVidPct');if(pct)pct.textContent=Math.round(lecVid.total?lecVid.t/lecVid.total*100:0)+'%';
}
function lecVidTick(){
 lecVid.t+=0.1*lecVid.speed;
 if(lecVid.voice&&window.speechSynthesis&&Math.round(lecVid.t*10)%20===0){
  try{if(speechSynthesis.speaking&&speechSynthesis.paused)speechSynthesis.resume()}catch(e){}
 }
 if(lecVid.id&&lecVid.t>2)lecPos[lecVid.id]=lecVid.t;
 if(lecVid.t>=lecVid.total){
  lecVid.t=lecVid.total;delete lecPos[lecVid.id];lecVidStop(true);lecVid.ended=true;
  if(!done[lecVid.id]){done[lecVid.id]=true;renderLectures()}
  var end=$('#lecVidEnd');if(end)end.style.display='flex';
 }
 lecVidRenderScene(false);
}
function lecVidPlayPause(){
 if(lecVid.ended||lecVid.t>=lecVid.total){lecVidRestart();return}
 lecVid.playing=!lecVid.playing;
 if(lecVid.playing){
  lecVid.timer=setInterval(lecVidTick,100);
  lecVidSpeak(lecVid.scenes[lecVidSceneAt(lecVid.t)]);
 }else lecVidStop(true);
 lecVidUpdateBar();
}
function lecVidRestart(){
 lecVidStop(true);if(lecVid.id)delete lecPos[lecVid.id];lecVid.t=0;lecVid.scene=-1;lecVid.ended=false;
 var end=$('#lecVidEnd');if(end)end.style.display='none';
 lecVidRenderScene(true);lecVidPlayPause();
}
function lecVidSeek(v){
 lecVid.t=lecVid.total*(+v)/1000;lecVid.ended=false;
 var end=$('#lecVidEnd');if(end)end.style.display='none';
 lecVidRenderScene(true);
}
function lecVidJumpChapter(ch){
 var s=lecVid.scenes.filter(function(x){return x.chapter===ch})[0];
 if(s)lecVidSeek(s.start/lecVid.total*1000);
}
function lecVidSetSpeed(v){lecVid.speed=+v;if(lecVid.playing)lecVidSpeak(lecVid.scenes[lecVidSceneAt(lecVid.t)])}
function lecVidToggleCC(which){
 if(which==='en')lecVid.ccEn=!lecVid.ccEn;else lecVid.ccHi=!lecVid.ccHi;
 var b=$('#lecCc'+which.toUpperCase());if(b){b.classList.toggle('on',which==='en'?lecVid.ccEn:lecVid.ccHi);b.setAttribute('aria-pressed',which==='en'?lecVid.ccEn:lecVid.ccHi)}
 lecVidRenderScene(true);
}
function lecVidToggleVoice(on){
 lecVid.voice=!!on;
 if(!lecVid.voice){lecSpeakSeq++;if(window.speechSynthesis)speechSynthesis.cancel()}
 else lecVidSpeak(lecVid.scenes[lecVidSceneAt(lecVid.t)],true);
 var note=$('#lecVidVoiceNote');if(note)note.textContent=lecVid.voice?lv('narrationOn'):lv('narrationOff');
}
function lecFsActive(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function lecFsBtnUpdate(){
 var b=$('#lecVidFsBtn');if(!b)return;
 var p=$('#lecVidPlayer');
 var on=lecFsActive()||(p&&p.classList.contains('lecPseudoFs'));
 b.textContent='⛶ '+lv(on?'exitFullscreen':'fullscreen');
 b.setAttribute('aria-label',lv(on?'exitFullscreen':'fullscreen'));
}
function lecPseudoFs(p){
 p.classList.add('lecPseudoFs');
 document.body.classList.add('lecFsLock');
 lecFsBtnUpdate();
}
function lecExitPseudoFs(){
 var p=$('#lecVidPlayer');
 if(p)p.classList.remove('lecPseudoFs');
 document.body.classList.remove('lecFsLock');
 lecFsBtnUpdate();
}
function lecVidFullscreen(){
 var p=$('#lecVidPlayer');if(!p)return;
 if(lecFsActive()){
  if(document.exitFullscreen)document.exitFullscreen();
  else if(document.webkitExitFullscreen)document.webkitExitFullscreen();
  return;
 }
 if(p.classList.contains('lecPseudoFs')){lecExitPseudoFs();return}
 try{
  if(screen.orientation&&screen.orientation.lock){
   var lp=screen.orientation.lock('landscape');
   if(lp&&lp.catch)lp.catch(function(){});
  }
 }catch(e){}
 var req=p.requestFullscreen||p.webkitRequestFullscreen;
 if(req&&document.fullscreenEnabled!==false){
  try{
   var r=req.call(p);
   if(r&&r.catch)r.catch(function(){lecPseudoFs(p)});
   
   setTimeout(function(){
    if(!lecFsActive()&&!p.classList.contains('lecPseudoFs'))lecPseudoFs(p);
    lecFsBtnUpdate();
   },450);
  }catch(e){lecPseudoFs(p)}
 }else lecPseudoFs(p);
}
document.addEventListener('fullscreenchange',lecFsBtnUpdate);
document.addEventListener('webkitfullscreenchange',lecFsBtnUpdate);
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  var p=$('#lecVidPlayer');
  if(p&&p.classList.contains('lecPseudoFs')){e.stopPropagation();lecExitPseudoFs()}
 }
},true);
function lecVideoHTML(l,idx){
 var built=lecScenes(l);
 if(lecVid.id!==l.id){lecVid.id=l.id;lecVid.t=(lecPos[l.id]&&lecPos[l.id]>2&&lecPos[l.id]<built.total-2)?lecPos[l.id]:0;lecVid.scene=-1;lecVid.ended=false}
 lecVid.scenes=built.scenes;lecVid.total=built.total;
 var chapters=['title','teaching','takeaways','closing'];
 var markers=chapters.map(function(ch){
  var s=built.scenes.filter(function(x){return x.chapter===ch})[0];if(!s)return '';
  return '<button type="button" class="lecVidMark" style="left:'+(s.start/built.total*100)+'%" onclick="lecVidJumpChapter(\''+ch+'\')" aria-label="'+esc(lv('chapter')+': '+lv(ch))+'" title="'+esc(lv(ch))+'"></button>';
 }).join('');
 var next=idx<LECTURES.length-1?LECTURES[idx+1]:null;
 return '<div class="lecVidPlayer" id="lecVidPlayer">'
  +'<div class="lecVidStage" id="lecVidStage"></div>'
  +'<div class="lecVidEnd" id="lecVidEnd" style="display:none"><p>'+esc(lv('completedVideo'))+'</p><div class="btnRow" style="justify-content:center"><button type="button" class="cta" onclick="lecVidRestart()">'+esc(lv('replay'))+'</button>'
  +(next?'<button type="button" class="tab" onclick="openLectureVideo('+next.id+')">'+esc(lv('nextVideo'))+'</button>':'')+'</div></div>'
  +'<div class="lecVidControls">'
  +'<button type="button" class="cta" id="lecVidPlay" onclick="lecVidPlayPause()">▶ '+esc(lv('play'))+'</button>'
  +'<button type="button" class="tab" onclick="lecVidRestart()" aria-label="'+esc(lv('restart'))+'">↺</button>'
  +'<span class="lecVidTime" id="lecVidTime">0:00 / '+lecFmt(built.total)+'</span>'
  +'<span class="lecVidPct" id="lecVidPct">0%</span>'
  +'<label class="lecVidSpeed">'+esc(lv('speed'))+' <select onchange="lecVidSetSpeed(this.value)" aria-label="'+esc(lv('speed'))+'">'
  +[0.75,1,1.25,1.5,2].map(function(v){return '<option value="'+v+'"'+(v===lecVid.speed?' selected':'')+'>'+v+'×</option>'}).join('')+'</select></label>'
  +'<span class="lecVidCc" role="group" aria-label="'+esc(lv('captions'))+'"><button type="button" id="lecCcEN" class="chip'+(lecVid.ccEn?' on':'')+'" aria-pressed="'+lecVid.ccEn+'" onclick="lecVidToggleCC(\'en\')">CC EN</button>'
  +'<button type="button" id="lecCcHI" class="chip'+(lecVid.ccHi?' on':'')+'" aria-pressed="'+lecVid.ccHi+'" onclick="lecVidToggleCC(\'hi\')">CC हिन्दी</button></span>'
  +'<button type="button" class="tab" id="lecVidFsBtn" onclick="lecVidFullscreen()" aria-label="'+esc(lv('fullscreen'))+'">⛶ '+esc(lv('fullscreen'))+'</button>'
  +'</div>'
  +'<div class="lecVidSeekWrap"><input type="range" id="lecVidSeek" min="0" max="1000" value="0" step="1" oninput="lecVidSeek(this.value)" aria-label="'+esc(lv('seek'))+'">'+markers+'</div>'
  +'<div class="lecVidChapters">'+chapters.map(function(ch){return '<button type="button" class="chip" onclick="lecVidJumpChapter(\''+ch+'\')">'+esc(lv(ch))+'</button>'}).join('')+'</div>'
  +'<label class="lecVidVoice"><input type="checkbox" id="lecVoiceToggle" '+(lecVid.voice?'checked ':'')+'onchange="lecVidToggleVoice(this.checked)"> '+esc(lv('narration'))+'</label>'
  +'<button type="button" class="tab" onclick="lecVoiceTest()">'+esc(lv('voiceTest'))+'</button>'
  +narrControlsHTML()
  +'<p class="note" id="lecVidVoiceNote">'+esc(lv(lecVid.voice?'narrationOn':'narrationOff'))+'</p>'
  +'<p class="note">'+esc(lv('videoNote'))+'</p>'
  +'</div>';
}


var NARR_LANGS=[
 ['en','English','en-IN'],['hi','हिन्दी (Hindi)','hi-IN'],['sa','संस्कृतम् (Sanskrit)','sa-IN'],
 ['mr','मराठी (Marathi)','mr-IN'],['bn','বাংলা (Bengali)','bn-IN'],['ta','தமிழ் (Tamil)','ta-IN'],
 ['te','తెలుగు (Telugu)','te-IN'],['gu','ગુજરાતી (Gujarati)','gu-IN'],['kn','ಕನ್ನಡ (Kannada)','kn-IN'],
 ['ml','മലയാളം (Malayalam)','ml-IN'],['pa','ਪੰਜਾਬੀ (Punjabi)','pa-IN']
];
var NARR_UI={
 en:{label:'Narration language',rate:'Voice rate',pitch:'Voice pitch',listen:'🔊 Listen to this lecture',pauseVoice:'⏸ Pause voice',resumeVoice:'▶ Resume voice',stopVoice:'⏹ Stop voice',
  fallback:'Narration and captions follow your chosen language; captions show your language first, then Hindi.',
  noVoice:'No voice for this language was found on this device — captions and text remain fully available. Try Hindi or English, or add the language voice in your device settings.',
  voiceReady:'Voice found on this device for the selected language.'},
 hi:{label:'वाचन की भाषा',rate:'आवाज़ की गति',pitch:'आवाज़ का स्वर',listen:'🔊 यह व्याख्यान सुनें',pauseVoice:'⏸ आवाज़ रोकें',resumeVoice:'▶ आवाज़ जारी रखें',stopVoice:'⏹ आवाज़ बंद करें',
  fallback:'व्याख्या का पाठ हिन्दी/अंग्रेज़ी में है; चुनी हुई भाषा की आवाज़ हिन्दी पाठ पढ़ेगी। उपशीर्षक हिन्दी और अंग्रेज़ी में रहेंगे।',
  noVoice:'इस डिवाइस पर इस भाषा की आवाज़ नहीं मिली — उपशीर्षक और पाठ पूरी तरह उपलब्ध हैं। हिन्दी या अंग्रेज़ी आज़माएँ, या डिवाइस सेटिंग में भाषा-आवाज़ जोड़ें।',
  voiceReady:'चुनी हुई भाषा की आवाज़ इस डिवाइस पर मिली।'}
};
function nv(k){var u=dgUIT(NARR_UI.en[k]);if(u)return u;var d=NARR_UI[lang]||NARR_UI.en;return d[k]||NARR_UI.en[k]||k}
function narrBcp(){var f=NARR_LANGS.filter(function(x){return x[0]===lecVid.narrLang})[0];return f?f[2]:'hi-IN'}
function narrText(scene){return lecVid.narrLang==='en'?scene.en:scene.hi}
function narrVoice(){
 if(!window.speechSynthesis)return null;
 var bcp=narrBcp().toLowerCase(),prefix=bcp.split('-')[0];
 var voices=speechSynthesis.getVoices()||[];
 return voices.filter(function(v){return (v.lang||'').toLowerCase()===bcp})[0]
  ||voices.filter(function(v){return (v.lang||'').toLowerCase().indexOf(prefix)===0})[0]
  ||(prefix==='sa'?voices.filter(function(v){return (v.lang||'').toLowerCase().indexOf('hi')===0})[0]:null)
  ||null;
}
function narrNoteText(){
 if(!window.speechSynthesis)return nv('noVoice');
 var parts=[];
 if(lecVid.narrLang!=='en'&&lecVid.narrLang!=='hi')parts.push(nv('fallback'));
 parts.push(narrVoice()?nv('voiceReady'):nv('noVoice'));
 return parts.join(' ');
}
function narrControlsHTML(){
 return '<div class="narrBar"><label>'+esc(nv('label'))+' <select id="narrLangSel" onchange="lecVidSetNarrLang(this.value)" aria-label="'+esc(nv('label'))+'">'
  +NARR_LANGS.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===lecVid.narrLang?' selected':'')+'>'+esc(x[1])+'</option>'}).join('')+'</select></label>'
  +'<label>'+esc(nv('rate'))+' <input type="range" min="0.7" max="1.4" step="0.05" value="'+lecVid.rate+'" oninput="lecVid.rate=+this.value" aria-label="'+esc(nv('rate'))+'"></label>'
  +'<label>'+esc(nv('pitch'))+' <input type="range" min="0.8" max="1.2" step="0.05" value="'+lecVid.pitch+'" oninput="lecVid.pitch=+this.value" aria-label="'+esc(nv('pitch'))+'"></label>'
  +'</div><p class="note" id="narrNote">'+esc(narrNoteText())+'</p>';
}
function lecVidSetNarrLang(v){
 lecVid.narrLang=v;
 
 if(v==='en'){lecVid.ccEn=true}else{lecVid.ccHi=true}
 var note=$('#narrNote');if(note)note.textContent=narrNoteText();
 if(lecMode==='video')lecVidRenderScene(true);
 if(lecVid.voice)lecVidSpeak(lecVid.scenes[lecVidSceneAt(lecVid.t)],true);
}
var readSpeak={on:false,paused:false};
function readListenToggle(id){
 if(!window.speechSynthesis){var n=$('#narrNote');if(n)n.textContent=nv('noVoice');return}
 if(readSpeak.on&&!readSpeak.paused){speechSynthesis.pause();readSpeak.paused=true;readListenBtn();return}
 if(readSpeak.on&&readSpeak.paused){speechSynthesis.resume();readSpeak.paused=false;readListenBtn();return}
 var l=LECTURES.filter(function(x){return x.id===id})[0];if(!l)return;
 speechSynthesis.cancel();
 var built=lecScenes(l);
 readSpeak.on=true;readSpeak.paused=false;
 built.scenes.forEach(function(s,i){
  var u=new SpeechSynthesisUtterance(narrText(s));
  u.lang=narrBcp();var v=narrVoice();if(v)u.voice=v;
  u.rate=lecVid.rate;u.pitch=lecVid.pitch;
  if(i===built.scenes.length-1)u.onend=function(){readSpeak.on=false;readSpeak.paused=false;readListenBtn()};
  speechSynthesis.speak(u);
 });
 readListenBtn();
}
function readListenStop(){if(window.speechSynthesis)speechSynthesis.cancel();readSpeak.on=false;readSpeak.paused=false;readListenBtn()}
function readListenBtn(){
 var b=$('#readListenBtn');if(!b)return;
 b.textContent=!readSpeak.on?nv('listen'):(readSpeak.paused?nv('resumeVoice'):nv('pauseVoice'));
}
if(window.speechSynthesis&&speechSynthesis.onvoiceschanged!==undefined){
 speechSynthesis.onvoiceschanged=function(){var n=$('#narrNote');if(n)n.textContent=narrNoteText()};
}


var EG={
 en:{fav:'♡ Save',faved:'♥ Saved',copy:'⧉ Copy text',copied:'Copied ✓',related:'Read or listen next',visit:'Your Gurukul visit',visitNote:'Small steps, daily. Progress here is for this visit only.',lecturesDone:'lectures completed',herbsSeen:'aushadhis explored',booksOpened:'granthas opened',quizResult:'⧉ Copy my quiz result',continueNext:'Continue your journey'},
 hi:{fav:'♡ सहेजें',faved:'♥ सहेजा गया',copy:'⧉ पाठ कॉपी करें',copied:'कॉपी हो गया ✓',related:'इसके बाद यह पढ़ें / सुनें',visit:'आपकी गुरुकुल यात्रा',visitNote:'छोटे कदम, रोज़। यह प्रगति केवल इस यात्रा के लिए है।',lecturesDone:'व्याख्यान पूर्ण',herbsSeen:'औषधियाँ देखीं',booksOpened:'ग्रंथ खोले',quizResult:'⧉ मेरा प्रश्नोत्तरी परिणाम कॉपी करें',continueNext:'अपनी यात्रा जारी रखें'}
};
function eg(k){var u=dgUIT(EG.en[k]);if(u)return u;var d=EG[lang]||EG.en;return d[k]||EG.en[k]||k}
var favBooks=(window.__dgSavedFavs&&typeof window.__dgSavedFavs==='object')?Object.assign({},window.__dgSavedFavs):{},favHerbs={},visitHerbs={},visitBooks={};
/* Restore opened-book marks from saved reading progress. */
if(typeof bookVisitOrder!=='undefined')bookVisitOrder.forEach(function(id){visitBooks[id]=1});
function copyText(txt,btn){
 function doneCopy(){if(btn){var old=btn.textContent;btn.textContent=eg('copied');setTimeout(function(){btn.textContent=old},1800)}}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(doneCopy).catch(function(){fallbackCopy(txt);doneCopy()})}
 else{fallbackCopy(txt);doneCopy()}
}
function fallbackCopy(txt){
 var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
 document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta);
}
function copyLecture(id,btn){var l=LECTURES.filter(function(x){return x.id===id})[0];if(!l)return;
 copyText(L(l.title)+'\n'+L(l.desc)+'\n'+L(l.take).map(function(x){return '• '+x}).join('\n')+'\n— The Divine Gurukul',btn)}
function copyHerb(i,btn){var h=HERBS[i];if(!h)return;
 copyText(h.n+' · '+h.sa+' ('+h.s+')\n'+L(h.u)+'\n— The Divine Gurukul · Aushadhi Encyclopedia (educational only, not medical advice)',btn)}
function copyBook(id,btn){var b=BOOKS.filter(function(x){return x.id===id})[0];if(!b)return;
 copyText(L(b.t)+' · '+b.dev+'\n'+L(b.about)+'\n— The Divine Gurukul',btn)}
function toggleFavBook(id){favBooks[id]=!favBooks[id];if(typeof dgSaveReading==='function')dgSaveReading();renderBooks();if(curBook&&curBook.id===id)renderBookReader()}
function toggleFavHerb(i){favHerbs[i]=!favHerbs[i];renderHerbDetail()}
function relatedLecturesHTML(l){
 var rel=LECTURES.filter(function(x){return x.id!==l.id&&x.cat===l.cat}).slice(0,3);
 if(!rel.length)return '';
 return '<h4 class="serif" style="font-size:1.3rem;margin:20px 0 8px">'+esc(eg('related'))+'</h4><div class="btnRow">'
  +rel.map(function(x){return '<button type="button" class="tab" onclick="openLectureVideo('+x.id+')">▶ '+esc(L(x.title))+'</button>'}).join('')+'</div>';
}
function relatedHerbsHTML(h){
 var rel=[];HERBS.forEach(function(x,i){if(x!==h&&x.cat===h.cat&&rel.length<3)rel.push({x:x,i:i})});
 if(!rel.length)return '';
 return '<h4 class="serif" style="font-size:1.3rem;margin:20px 0 8px">'+esc(eg('related'))+'</h4><div class="btnRow">'
  +rel.map(function(r){return '<button type="button" class="tab" onclick="openHerb('+r.i+')">'+esc(r.x.n)+' · <span class="dev">'+esc(r.x.sa)+'</span></button>'}).join('')+'</div>';
}
function visitProgressHTML(){
 var doneN=Object.keys(done).filter(function(k){return done[k]}).length;
 return '<div class="wCard"><span class="tag">'+esc(eg('visit'))+'</span><p><b>'+doneN+'</b> '+esc(eg('lecturesDone'))
  +' · <b>'+Object.keys(visitHerbs).length+'</b> '+esc(eg('herbsSeen'))
  +' · <b>'+Object.keys(visitBooks).length+'</b> '+esc(eg('booksOpened'))+'</p><p>'+esc(eg('visitNote'))+'</p></div>';
}


var SITE_PHOTOS={"gita":{"src":"/assets/img/5d57de8f7bfac91c82b1.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:16th_century_Bhagavad_Gita_palm_leaf_manuscript,_Sanskrit,_Malayalam_script,_Kerala.jpg"},"rigveda":{"src":"/assets/img/7c034bbf15a12ad85191.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:1500-1200_BCE,_Devi_sukta,_Rigveda_10.125.1-2,_Sanskrit,_Devanagari,_manuscript_page_1735_CE_(1792_VS).jpg"},"yajurveda":{"src":"/assets/img/c3350931b84b40f668d4.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Yajurveda_taittir%C4%AByasa%E1%B9%83hit%C4%81._Yajurveda_taittir%C4%AByasa%E1%B9%83hit%C4%81._-_btv1b10083202t_(006_of_246).jpg"},"samaveda":{"src":"/assets/img/c2576d5f8a713d783b78.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:1672_CE_manuscript_copy,_10th_century_BCE_Samaveda_Kauthuma_Samhita_Veyagana,_Schoyen_Collection_Norway.jpg"},"upanishads":{"src":"/assets/img/f70818a446f6e9f753a2.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:1836_CE_July_purchase,_Chandogya_Upanishad_vivarana,_Whish_manuscript_collection,_Kahle-Austin_Foundation,_Sanskrit,_Grantha_script.jpg"},"ramayana":{"src":"/assets/img/a555cc95409f37322c9a.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Tamilnadu_Govt-Oriental_Manuscripts_Library_And_Research_Center-Ivory_cover-Ramayana_palm_leaf_manuscript-2025-Sep-11.jpg"},"mahabharata":{"src":"/assets/img/8783672354b77b8204cc.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Mahabharata,_Drona_Parvan,_Sanskrit,_Grantha_script,_Whish_manuscript_collection,_acquired_1836_CE.jpg"},"bhagavata":{"src":"/assets/img/8d6227d446eeffc6a5c1.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:5_Masters_of_the_Dispersed_Bhagavata_Purana._Krishna_and_Balarama_Taking_the_Cattle_to_Graze_Folio_from_a_Bhagavata_Purana_Manuscript_1520-40._Museum_Rietberg,_Zurich.jpg"},"shiva-purana":{"src":"/assets/img/966ce0038767cb396467.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Shiva%27s_Wedding_Procession,_folio_17_of_Shiva_Purana,_circa_1828_CE,_attributed_to_Vana_Akhavat,_Marwar_Kalam_of_Rajasthani_School_of_Art,_housed_in_the_CSMVS_Museum,_Mumbai.jpg"},"yoga-sutras":{"src":"/assets/img/09e20f4b699c6634b055.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Patanjali_Yoga_Sutras_manuscript.jpg"},"hatha-pradipika":{"src":"/assets/img/91ef9d035fe8cef6b7ac.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:19th_century_manuscript_copy,_15th_century_Hatha_yoga_pradipika,_Schoyen_Collection_Norway.jpg"},"charaka":{"src":"/assets/img/cc4d8dd3aa8596303248.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:A_section_of_the_Carakasamhita_-_sutrasthana_Wellcome_L0040423.jpg"},"sushruta":{"src":"/assets/img/5074532ff8e44e818e3b.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:The_Susruta-Samhita_or_Sahottara-Tantra_(A_Treatise_on_Ayurvedic_Medicine)_LACMA_M.87.271a-g_(1_of_8).jpg"},"ashtadhyayi":{"src":"/assets/img/9e09bf1b1268449a72e6.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Panini_Astadhyayi,_Sanskrit_language,_Southern_Grantha_script.jpg"},"arthashastra":{"src":"/assets/img/b87f7c9b72e5766c2d1d.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Rediscovered_circa_16th_century_Arthashastra_manuscript_in_Grantha_script_from_the_Oriental_Research_Institute_(ORI)_which_was_found_in_1905_03.jpg"},"nalanda":{"src":"/assets/img/c47e8d476803d1eb48b4.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Monastery_no_11_at_excavated_ruins_of_Nalanda_University_in_the_State_of_Bihar,_India_01.jpg"},"kurukshetra":{"src":"/assets/img/55eca2a9e9126f067f33.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Banyan_tree_at_Jyotisar.jpg"},"himalaya":{"src":"/assets/img/50cd6c8c91d52b467f23.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Himalayan_snow_peak.jpg"},"temple":{"src":"/assets/img/8f8d83e980030623ae57.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:1_Sun_Temple_Martand_Jammu_Kashmir_India_ancient_Hindu_temple_in_ruins.jpg"},"manuscript":{"src":"/assets/img/58f4f5433d1341d0253f.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:1407_CE,_Naradasmriti_Hindu_law_manuscript,_Sanskrit,_Bhujimol_script,_Malla_kingdom.jpg"},"inscription":{"src":"/assets/img/8989e2dbda4e7c264e77.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:2nd_century_BCE_Nanaghat_Sanskrit_Inscriptions_Maharashtra_India.jpg"},"herb-garden":{"src":"/assets/img/bc6cb92a054dba929d66.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Bhesaj_udyyan_~_The_lost_Ayurvedic_Garden.jpg"},"sunrise":{"src":"/assets/img/c40a04286208dc572b5b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Sunise_ganga_river_from_ghats_of_varanasi.jpg"},"lake-dawn":{"src":"/assets/img/582752138ca63492fadc.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Lake_Louise_Sunrise4.jpg"},"yoga-mat":{"src":"/assets/img/25170a91c125bb699b2e.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Gaim_Yoga_Mat_1_2019-05-15.jpg"},"diya":{"src":"/assets/img/f673b74105947a74391e.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Diya_Diwali_India.jpg"},"veena":{"src":"/assets/img/7edc12fc3c926a78cc52.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:2024-03-22_Narayan_Veena_and_Vichitra_Veena_in_Raja_Dinkar_Kelkar_Museum,_Pune.jpg"},"ghungroo":{"src":"/assets/img/be716e748e2d3b296b00.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Dancing_bells_anklet_(ghunghru),_India,_1800s,_gold_and_gilt_metal_-_Wallace_Collection_-_London,_UK_-_DSC06165.jpg"},"miniature":{"src":"/assets/img/0980edbab66973988701.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Ganesha_miniature_painting.jpg"},"rangoli":{"src":"/assets/img/7bad4547d31db27c8e27.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Rangoli_3.jpg"},"ghat":{"src":"/assets/img/9ddd49985baeb65f0b3c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Tunga_River_Steps,_Sringeri,_2019.jpg"},"garland":{"src":"/assets/img/278f73562a6b65cb105b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:DFC_1671_Colorful_floral_garlands_and_ribbons_hanging_for_sale_at_a_bustling_market_stall_ready_for_offerings_and_celebrations.jpg"},"attar":{"src":"/assets/img/05a66e7750f61a006259.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Perfume_bottles_displayed_at_a_shop_near_Charminar_in_Hyderabad,_India.jpg"},"textile":{"src":"/assets/img/7d333945a474563b15ca.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Parrot_Peacock_border_paithani_saree.jpg"},"incense":{"src":"/assets/img/ddba458a62b91e36e961.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Hanoi_Temple_of_Literature_incense.jpg"},"brass":{"src":"/assets/img/17141350597d504d2ec3.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Vessel_of_a_water_pipe_(huqqa),_Deccan,_Bidar,_17th_century,_zinc_inlaid_with_silver_and_brass_-_Ethnological_Museum,_Berlin_-_DSC01559.JPG"},"carpentry":{"src":"/assets/img/f83bcb057a58937a8c41.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Woodworking_hand_tools_on_timber_planks_01.jpg"},"pottery":{"src":"/assets/img/9eda8327793c24035e39.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Eco_friendly_%22Clay_pots%22.jpg"},"kalamkari":{"src":"/assets/img/2f0fc55257f8aaf94788.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gita-kalamkari-painting.JPG"},"chess":{"src":"/assets/img/953245f34d8fa8809cf0.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Chess_board_with_pieces.jpg"},"garden":{"src":"/assets/img/7400f0aa1ed24eb690c0.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Bed_of_flowers,_Uniworld_Gardens_2,_Gurgaon.jpg"},"elephant":{"src":"/assets/img/b82d8767384ef8b2d73b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Indian_Elephant_Egrets_Forest_Reflection_Nagarhole_Kabini_Apr22_D72_24269.jpg"},"antique-map":{"src":"/assets/img/a24662ff0ab1a76cec24.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:1780_Bonne_Map_of_Northern_India_-_Geographicus_-_IndiaNorth-bonne-1780.jpg"},"banyan":{"src":"/assets/img/670f4ee734048e50f0e8.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:2025-03-09_Banyan_tree_near_Paliem,_North_Goa,_India_3.jpg"},"forge":{"src":"/assets/img/1045c845d2baf115d8b3.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Villeneuve_d%27Ascq,_Blacksmith%27s_tools_in_Mus%C3%A9e_de_Plein_air.jpg"},"mining":{"src":"/assets/img/0a2c01d99cdd5331bf29.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Mine_tunnel_(Orphan_Girl_Mine,_Butte,_Montana,_USA)_1.jpg"},"gemstones":{"src":"/assets/img/5de0a224c12f1bed3c9d.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Geology;_various_uncut_gemstones,_and_the_substrate_in_which_Wellcome_V0025153.jpg"},"mortar":{"src":"/assets/img/5348eb8eea17ddb26d15.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Mortar-and-pestle-301801_960_720.jpg"},"armillary":{"src":"/assets/img/69a20a36f64a97cf73ba.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Full_view_of_jantar_mantar_,Jaipur.jpg"},"loom":{"src":"/assets/img/3dd3484df427e55f4d01.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Handloom_weaving_setup.jpg"},"sword":{"src":"/assets/img/0d69c05fdc6a86aa44ab.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:19th_century_Indian_tulwar_sword.JPG"},"stepwell":{"src":"/assets/img/fe0c60d165ccc6e4a775.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Hazrat_bai_Harir_Vav-_Stepwell_,Gujrat,_India.jpg"},"thali":{"src":"/assets/img/2451ea288b40abbad8e3.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Plate_of_Indian_food_(16350158419).jpg"},"pickle":{"src":"/assets/img/0b24ff208eea2255237d.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Indian-pickle.jpg"},"calligraphy":{"src":"/assets/img/53091193621b86919730.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:0112021_11th-century_Devanagari_inscription,_Hindu_temple_calligraphy,_Chanderi_Museum,_Madhya_Pradesh.jpg"},"lotus":{"src":"/assets/img/f71baec3d87825a04a72.webp","lic":"CC BY-SA 2.5","page":"https://commons.wikimedia.org/wiki/File:Lotus_Nelumbo_nucifera_Flower_Close_2048px.jpg"},"conch":{"src":"/assets/img/915e1f2f7ac40a0f06ec.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Conch_Shell_(11314).jpg"},"rudraksha":{"src":"/assets/img/c7e6b6318bb5b9e89420.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Rudraksha_mala_with_36_beads_and_108_mukhi%27s.jpg"},"peacock":{"src":"/assets/img/61a94ba3c16dcaa3dc30.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Indian_peacock_with_shredded_feathers.jpg"},"river":{"src":"/assets/img/7472e205cfdc191cc927.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:GANGA_RIVER_RISHIKESH.jpg"},"forest":{"src":"/assets/img/6e71c6ed8f0d1357ec37.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Shangarh,_India.jpg"},"mountain-peak":{"src":"/assets/img/50cd6c8c91d52b467f23.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Himalayan_snow_peak.jpg"},"cave":{"src":"/assets/img/bf128b8f8a114fcb60f3.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Ellora_Caves,_India,_Nandi_bull,_ancient_rock-cut_cave_temple.jpg"},"yajna":{"src":"/assets/img/229202e7094a042543b5.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:(A)_puja_fire,_Havanam.jpg"},"sewing":{"src":"/assets/img/4a006502667177dd02d0.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sewing_needle_eye_with_thread.jpg"},"perfume-flower":{"src":"/assets/img/5903252c1af39faa0f23.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Crape_jasmine_(Tabernaemontana_divaricata)_flowers_in_West_Bengal.jpg"}};
var LECTURE_PHOTOS={1:'kalamkari',2:'lake-dawn',3:'kurukshetra',4:'diya',5:'nalanda',6:'rigveda',7:'upanishads',8:'calligraphy',9:'herb-garden',10:'sunrise',11:'yoga-mat',12:'lotus'};

SITE_PHOTOS['up-isha']=SITE_PHOTOS['sunrise'];

SITE_PHOTOS['up-katha']=SITE_PHOTOS['cave'];
SITE_PHOTOS['up-prashna']=SITE_PHOTOS['banyan'];
SITE_PHOTOS['up-mundaka']=SITE_PHOTOS['nalanda'];
SITE_PHOTOS['up-mandukya']=SITE_PHOTOS['lake-dawn'];
SITE_PHOTOS['up-taittiriya']=SITE_PHOTOS['calligraphy'];
SITE_PHOTOS['up-aitareya']=SITE_PHOTOS['river'];
SITE_PHOTOS['up-chandogya']=SITE_PHOTOS['upanishads'];

SITE_PHOTOS['saraswati-chalisa']=SITE_PHOTOS['veena'];

SITE_PHOTOS['krishna-chalisa']=SITE_PHOTOS['lotus'];

SITE_PHOTOS['shani-chalisa']=SITE_PHOTOS['diya'];
SITE_PHOTOS['sai-chalisa']=SITE_PHOTOS['sunrise'];

SITE_PHOTOS['sundarkand']=SITE_PHOTOS['ramayana'];
function sitePhoto(key,alt,cls){
 var p=SITE_PHOTOS[key];
 if(!p)return '';
 return '<span class="sitePhoto '+(cls||'')+'"><img src="'+p.src+'" alt="'+esc(alt)+'" loading="lazy" decoding="async" width="800" height="600"></span>';
}
function sitePhotoBlock(key,alt,cls){return sitePhoto(key,alt,cls)}

var BOOK_PLATES={
 'gita':['gita','Bhagavad Gita palm-leaf manuscript','भगवद्गीता ताड़पत्र पाण्डुलिपि'],
 'rigveda':['rigveda','Rigveda manuscript — Devi Sukta','ऋग्वेद पाण्डुलिपि — देवी सूक्त'],
 'yajurveda':['yajurveda','Yajurveda manuscript','यजुर्वेद पाण्डुलिपि'],
 'samaveda':['samaveda','Samaveda manuscript','सामवेद पाण्डुलिपि'],
 'atharvaveda':['herb-garden','Ayurvedic herb garden','आयुर्वेदिक औषधि-वाटिका'],
 'up-isha':['sunrise','Sunrise over the Ganga at Varanasi','वाराणसी में गंगा पर सूर्योदय'],
 'up-katha':['cave','Rock-cut cave temple, Ellora','एलोरा का शैलकृत गुफा-मंदिर'],
 'up-prashna':['banyan','Banyan tree','वट वृक्ष'],
 'up-mundaka':['nalanda','Nalanda — ancient seat of learning','नालंदा — प्राचीन विद्यापीठ'],
 'up-mandukya':['lake-dawn','Still lake at dawn','भोर में शांत झील'],
 'up-taittiriya':['calligraphy','Ancient Devanagari inscription','प्राचीन देवनागरी अभिलेख'],
 'up-aitareya':['river','The Ganga at Rishikesh','ऋषिकेश में गंगा'],
 'up-chandogya':['upanishads','Chandogya Upanishad manuscript','छान्दोग्य उपनिषद पाण्डुलिपि'],
 'ramayana':['ramayana','Ramayana palm-leaf manuscript','रामायण ताड़पत्र पाण्डुलिपि'],
 'mahabharata':['mahabharata','Mahabharata manuscript','महाभारत पाण्डुलिपि'],
 'bhagavata':['bhagavata','Bhagavata Purana folio — Krishna and Balarama','भागवत पुराण पृष्ठ — कृष्ण और बलराम'],
 'shiva-purana':['shiva-purana','Shiva Purana folio — Shiva’s wedding procession','शिव पुराण पृष्ठ — शिव-विवाह शोभायात्रा'],
 'yoga-sutras':['yoga-sutras','Yoga Sutras manuscript','योगसूत्र पाण्डुलिपि'],
 'hatha-pradipika':['hatha-pradipika','Hatha Yoga Pradipika manuscript','हठयोगप्रदीपिका पाण्डुलिपि'],
 'charaka':['charaka','Charaka Samhita manuscript','चरक संहिता पाण्डुलिपि'],
 'sushruta':['sushruta','Sushruta Samhita manuscript','सुश्रुत संहिता पाण्डुलिपि'],
 'ashtanga-hridaya':['mortar','Mortar and pestle for preparing medicine','औषधि तैयार करने का खरल'],
 'ashtadhyayi':['ashtadhyayi','Ashtadhyayi manuscript','अष्टाध्यायी पाण्डुलिपि'],
 'arthashastra':['arthashastra','Arthashastra manuscript','अर्थशास्त्र पाण्डुलिपि'],
 'natya-shastra':['ghungroo','Ghungroo — dancer’s ankle bells','घुँघरू — नर्तक के पायल-घंटियाँ'],
 'panchatantra':['elephant','Indian elephant in the forest — the animal world of the fables','वन में भारतीय हाथी — कथाओं का पशु-जगत'],
 'hitopadesha':['peacock','Indian peacock — of the peacock kingdom in Vigraha','भारतीय मयूर — विग्रह के मयूर-राज्य से'],
 'surya-siddhanta':['armillary','Jantar Mantar, Jaipur — instruments of Indian astronomy','जन्तर मन्तर, जयपुर — भारतीय ज्योतिष के यन्त्र'],
 'ganesh-chalisa':['miniature','Ganesha miniature painting','गणेश लघुचित्र'],
 'lakshmi-chalisa':['lotus','Lotus in bloom','खिला कमल'],
 'saraswati-chalisa':['veena','Veena','वीणा'],
 'ram-chalisa':['ramayana','Ramayana palm-leaf manuscript','रामायण ताड़पत्र पाण्डुलिपि'],
 'krishna-chalisa':['bhagavata','Bhagavata Purana folio — Krishna and Balarama','भागवत पुराण पृष्ठ — कृष्ण और बलराम'],
 'aarti-sangrah':['diya','Aarti diya','आरती का दीप'],
 'aditya-hridayam':['sunrise','Sunrise over the Ganga at Varanasi','वाराणसी में गंगा पर सूर्योदय'],
 'lalita-sahasranamam':['lotus','Lotus in bloom','खिला कमल'],
 'sundarkand':['ramayana','Ramayana palm-leaf manuscript','रामायण ताड़पत्र पाण्डुलिपि']
};
function bookPlateHTML(b){
 var p=BOOK_PLATES[b.id];if(!p||!SITE_PHOTOS[p[0]])return '';
 var cap=lang==='hi'?p[2]:p[1];
 return '<figure class="bookPlate"><img src="'+SITE_PHOTOS[p[0]].src+'" alt="'+esc(cap)+'" loading="lazy" decoding="async"><figcaption>'+esc(cap)+'</figcaption></figure>';
}
function bookIsComplete(b){
 return !!(b.full||b.id==='gita'||b.id==='yoga-sutras'||b.id==='hatha-pradipika'||b.id==='brahma-sutras'||b.id==='ashtadhyayi'||UP_DATA[b.id]||(typeof LAZY_BOOK_SECTIONS!=="undefined"&&LAZY_BOOK_SECTIONS[b.id]));
}
/* Visitor region is detected from the device itself (timezone first,
   then locale region). There is deliberately no India/outside-India
   switch anywhere: each visitor simply sees their own price. */
var dgRegionCache=null;
function dgVisitorRegion(){
 if(dgRegionCache)return dgRegionCache;
 var region="out";
 try{
  var tz="";
  try{tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"")}catch(e){}
  if(tz==="Asia/Kolkata"||tz==="Asia/Calcutta")region="in";
  else if(tz&&tz!=="UTC"&&tz.indexOf("Etc/")!==0)region="out";
  else{
   var locs=[];
   try{locs=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""])}catch(e){}
   for(var i=0;i<locs.length;i++){
    var m=String(locs[i]||"").match(/[-_]([A-Za-z]{2})\b/);
    if(m){region=(m[1].toUpperCase()==="IN")?"in":"out";break}
    if(/^(hi|mr|bn|ta|te|gu|kn|ml|pa|sa)([-_]|$)/i.test(String(locs[i]||""))){region="in";break}
   }
  }
 }catch(e){}
 dgRegionCache=region;
 return region;
}
window.dgVisitorRegion=dgVisitorRegion;
function dlPackPrice(){return dgVisitorRegion()==="in"?"₹50":"$1"}
var DL_TEXT={
 freeRule:{en:"Any one download is free. For unlimited downloads, just {price}.",hi:"कोई एक डाउनलोड मुफ़्त है। असीमित डाउनलोड के लिए सिर्फ़ {price}।",sa:"एकम् अवतरणं निःशुल्कम्। असीमित-अवतरणेभ्यः केवलं {price}।",mr:"कोणताही एक डाउनलोड मोफत. अमर्याद डाउनलोडसाठी फक्त {price}.",bn:"যেকোনো একটি ডাউনলোড বিনামূল্যে। সীমাহীন ডাউনলোডের জন্য মাত্র {price}।",ta:"எந்த ஒரு பதிவிறக்கமும் இலவசம். வரம்பற்ற பதிவிறக்கங்களுக்கு வெறும் {price}.",te:"ఏదైనా ఒక డౌన్‌లోడ్ ఉచితం. అపరిమిత డౌన్‌లోడ్‌లకు కేవలం {price}.",gu:"કોઈપણ એક ડાઉનલોડ મફત. અમર્યાદિત ડાઉનલોડ માટે માત્ર {price}.",kn:"ಯಾವುದೇ ಒಂದು ಡೌನ್‌ಲೋಡ್ ಉಚಿತ. ಅಪರಿಮಿತ ಡೌನ್‌ಲೋಡ್‌ಗಳಿಗೆ ಕೇವಲ {price}.",ml:"ഏതെങ്കിലും ഒരു ഡൗൺലോഡ് സൗജന്യം. പരിധിയില്ലാത്ത ഡൗൺലോഡുകൾക്ക് വെറും {price}.",pa:"ਕੋਈ ਇੱਕ ਡਾਊਨਲੋਡ ਮੁਫ਼ਤ ਹੈ। ਅਸੀਮਤ ਡਾਊਨਲੋਡਾਂ ਲਈ ਸਿਰਫ਼ {price}।"},
 exhausted:{en:"Your free download is used. Unlimited downloads are just {price}; reading stays free.",hi:"आपका मुफ़्त डाउनलोड उपयोग हो चुका है। असीमित डाउनलोड सिर्फ़ {price} में; पढ़ना मुफ़्त है।",sa:"भवतः निःशुल्कम् अवतरणम् उपयुक्तम्। असीमितानि अवतरणानि केवलं {price}; पठनं निःशुल्कम् एव।",mr:"तुमचा मोफत डाउनलोड वापरला गेला आहे. अमर्याद डाउनलोड फक्त {price}; वाचन मोफत आहे.",bn:"আপনার বিনামূল্যের ডাউনলোড ব্যবহৃত হয়েছে। সীমাহীন ডাউনলোড মাত্র {price}; পড়া বিনামূল্যে।",ta:"உங்கள் இலவசப் பதிவிறக்கம் பயன்படுத்தப்பட்டது. வரம்பற்ற பதிவிறக்கங்கள் வெறும் {price}; வாசிப்பு இலவசம்.",te:"మీ ఉచిత డౌన్‌లోడ్ వాడబడింది. అపరిమిత డౌన్‌లోడ్‌లు కేవలం {price}; చదవడం ఉచితం.",gu:"તમારો મફત ડાઉનલોડ વપરાઈ ગયો છે. અમર્યાદિત ડાઉનલોડ માત્ર {price}; વાંચન મફત છે.",kn:"ನಿಮ್ಮ ಉಚಿತ ಡೌನ್‌ಲೋಡ್ ಬಳಸಲಾಗಿದೆ. ಅಪರಿಮಿತ ಡೌನ್‌ಲೋಡ್‌ಗಳು ಕೇವಲ {price}; ಓದು ಉಚಿತ.",ml:"നിങ്ങളുടെ സൗജന്യ ഡൗൺലോഡ് ഉപയോഗിച്ചു. പരിധിയില്ലാത്ത ഡൗൺലോഡുകൾ വെറും {price}; വായന സൗജന്യം.",pa:"ਤੁਹਾਡਾ ਮੁਫ਼ਤ ਡਾਊਨਲੋਡ ਵਰਤਿਆ ਜਾ ਚੁੱਕਾ ਹੈ। ਅਸੀਮਤ ਡਾਊਨਲੋਡ ਸਿਰਫ਼ {price}; ਪੜ੍ਹਨਾ ਮੁਫ਼ਤ ਹੈ।"},
 error:{en:"This download could not be prepared just now. Nothing was counted — check your connection and try again.",hi:"यह डाउनलोड अभी तैयार नहीं हो सका। कुछ भी गिना नहीं गया — कनेक्शन जाँचकर फिर प्रयास करें।",sa:"इदम् अवतरणम् अधुना सज्जीकर्तुं न शक्यते। किमपि न गणितम् — सम्बन्धं परीक्ष्य पुनः प्रयतध्वम्।",mr:"हा डाउनलोड आत्ता तयार करता आला नाही. काहीही मोजले गेले नाही — कनेक्शन तपासून पुन्हा प्रयत्न करा.",bn:"এই ডাউনলোডটি এখন প্রস্তুত করা যায়নি। কিছুই গণনা করা হয়নি — সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",ta:"இந்தப் பதிவிறக்கத்தை இப்போது தயாரிக்க முடியவில்லை. எதுவும் எண்ணப்படவில்லை — இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.",te:"ఈ డౌన్‌లోడ్‌ను ఇప్పుడు సిద్ధం చేయలేకపోయాము. ఏదీ లెక్కించబడలేదు — కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",gu:"આ ડાઉનલોડ અત્યારે તૈયાર કરી શકાયો નહીં. કંઈ પણ ગણવામાં આવ્યું નથી — કનેક્શન તપાસીને ફરી પ્રયાસ કરો.",kn:"ಈ ಡೌನ್‌ಲೋಡ್ ಅನ್ನು ಈಗ ಸಿದ್ಧಪಡಿಸಲಾಗಲಿಲ್ಲ. ಏನನ್ನೂ ಎಣಿಸಲಾಗಿಲ್ಲ — ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",ml:"ഈ ഡൗൺലോഡ് ഇപ്പോൾ തയ്യാറാക്കാനായില്ല. ഒന്നും കണക്കാക്കിയിട്ടില്ല — കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",pa:"ਇਹ ਡਾਊਨਲੋਡ ਹੁਣ ਤਿਆਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ। ਕੁਝ ਵੀ ਨਹੀਂ ਗਿਣਿਆ ਗਿਆ — ਕਨੈਕਸ਼ਨ ਜਾਂਚ ਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"},
 languageNote:{en:"Headings, transliteration and meanings follow your chosen language and script wherever the stored text allows, with the Sanskrit original kept alongside. Where long meanings exist only as Hindi and English summaries, they stay in Hindi and English and are labelled as summaries — not presented as a full translation.",hi:"शीर्षक, लिप्यंतरण और अर्थ जहाँ संचित पाठ अनुमति देता है वहाँ आपकी चुनी भाषा और लिपि में हैं, मूल संस्कृत साथ में है। जहाँ लंबे अर्थ केवल हिन्दी-अंग्रेज़ी सार के रूप में हैं, वे सार ही कहलाएँगे — पूर्ण अनुवाद का दावा नहीं है।",sa:"शीर्षकाणि लिप्यन्तरणम् अर्थाश्च यत्र सङ्गृहीतः पाठः अनुमन्यते तत्र भवतः भाषां लिपिं च अनुसरन्ति, मूलसंस्कृतं सह एव। यत्र दीर्घार्थाः हिन्दी-आङ्ग्लसाररूपेण एव सन्ति, ते साराः इत्येव चिह्निताः — पूर्णानुवादत्वेन न प्रस्तुताः।",mr:"शीर्षके, लिप्यंतरण आणि अर्थ जिथे साठवलेला मजकूर परवानगी देतो तिथे तुमची निवडलेली भाषा व लिपी पाळतात, मूळ संस्कृत सोबत आहे. जिथे लांब अर्थ फक्त हिंदी-इंग्रजी सारांश म्हणून आहेत, ते सारांश म्हणूनच राहतात — पूर्ण भाषांतर म्हणून दाखवले जात नाहीत.",bn:"শিরোনাম, লিপ্যন্তর ও অর্থ সংরক্ষিত পাঠ যেখানে অনুমতি দেয় সেখানে আপনার বেছে নেওয়া ভাষা ও লিপি অনুসরণ করে, মূল সংস্কৃত সঙ্গে থাকে। যেখানে দীর্ঘ অর্থ শুধু হিন্দি-ইংরেজি সারাংশ হিসেবে আছে, সেগুলি সারাংশ হিসেবেই থাকে — পূর্ণ অনুবাদ বলে দেখানো হয় না।",ta:"தலைப்புகள், எழுத்துப் பெயர்ப்பு மற்றும் பொருள்கள் சேமிக்கப்பட்ட உரை அனுமதிக்கும் இடங்களில் உங்கள் மொழியையும் எழுத்தையும் பின்பற்றுகின்றன; மூல சமஸ்கிருதம் உடன் உள்ளது. நீண்ட பொருள்கள் இந்தி-ஆங்கிலச் சுருக்கங்களாக மட்டுமே இருக்கும் இடங்களில் அவை சுருக்கங்களாகவே குறிக்கப்படுகின்றன — முழு மொழிபெயர்ப்பாகக் காட்டப்படுவதில்லை.",te:"శీర్షికలు, లిప్యంతరీకరణ మరియు అర్థాలు నిల్వ చేసిన పాఠం అనుమతించే చోట మీ భాషను, లిపిని అనుసరిస్తాయి; మూల సంస్కృతం పక్కనే ఉంటుంది. దీర్ఘ అర్థాలు హిందీ-ఇంగ్లీషు సారాంశాలుగా మాత్రమే ఉన్న చోట అవి సారాంశాలుగానే గుర్తించబడతాయి — పూర్తి అనువాదంగా చూపబడవు.",gu:"શીર્ષકો, લિપ્યંતરણ અને અર્થો સંગ્રહિત પાઠ જ્યાં પરવાનગી આપે ત્યાં તમારી ભાષા અને લિપિને અનુસરે છે; મૂળ સંસ્કૃત સાથે રહે છે. જ્યાં લાંબા અર્થો ફક્ત હિન્દી-અંગ્રેજી સારાંશ રૂપે છે, ત્યાં તે સારાંશ તરીકે જ ચિહ્નિત થાય છે — પૂર્ણ અનુવાદ તરીકે બતાવવામાં આવતા નથી.",kn:"ಶೀರ್ಷಿಕೆಗಳು, ಲಿಪ್ಯಂತರ ಮತ್ತು ಅರ್ಥಗಳು ಸಂಗ್ರಹಿಸಿದ ಪಠ್ಯ ಅನುಮತಿಸುವಲ್ಲಿ ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ಲಿಪಿಯನ್ನು ಅನುಸರಿಸುತ್ತವೆ; ಮೂಲ ಸಂಸ್ಕೃತ ಜೊತೆಯಲ್ಲಿದೆ. ದೀರ್ಘ ಅರ್ಥಗಳು ಹಿಂದಿ-ಇಂಗ್ಲಿಷ್ ಸಾರಾಂಶಗಳಾಗಿ ಮಾತ್ರ ಇರುವಲ್ಲಿ ಅವು ಸಾರಾಂಶಗಳಾಗಿಯೇ ಗುರುತಿಸಲ್ಪಡುತ್ತವೆ — ಪೂರ್ಣ ಅನುವಾದವಾಗಿ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.",ml:"ശീർഷകങ്ങൾ, ലിപ്യന്തരവും അർത്ഥങ്ങളും സംഭരിച്ച പാഠം അനുവദിക്കുന്നിടത്ത് നിങ്ങളുടെ ഭാഷയും ലിപിയും പിന്തുടരുന്നു; മൂല സംസ്കൃതം ഒപ്പമുണ്ട്. ദീർഘ അർത്ഥങ്ങൾ ഹിന്ദി-ഇംഗ്ലീഷ് സംഗ്രഹങ്ങളായി മാത്രം ഉള്ളിടത്ത് അവ സംഗ്രഹങ്ങളായി തന്നെ അടയാളപ്പെടുത്തുന്നു — പൂർണ്ണ വിവർത്തനമായി കാണിക്കുന്നില്ല.",pa:"ਸਿਰਲੇਖ, ਲਿਪੀਅੰਤਰਨ ਅਤੇ ਅਰਥ ਜਿੱਥੇ ਸੰਭਾਲਿਆ ਪਾਠ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ ਉੱਥੇ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਅਤੇ ਲਿਪੀ ਦੀ ਪਾਲਣਾ ਕਰਦੇ ਹਨ; ਮੂਲ ਸੰਸਕ੍ਰਿਤ ਨਾਲ ਹੈ। ਜਿੱਥੇ ਲੰਬੇ ਅਰਥ ਸਿਰਫ਼ ਹਿੰਦੀ-ਅੰਗਰੇਜ਼ੀ ਸਾਰ ਵਜੋਂ ਹਨ, ਉੱਥੇ ਉਹ ਸਾਰ ਵਜੋਂ ਹੀ ਅੰਕਿਤ ਹਨ — ਪੂਰੇ ਅਨੁਵਾਦ ਵਜੋਂ ਨਹੀਂ ਦਿਖਾਏ ਜਾਂਦੇ।"},
 sourceNote:{en:"Source note",hi:"स्रोत-टिप्पणी",sa:"स्रोतटिप्पणी",mr:"स्रोत टीप",bn:"উৎস-নোট",ta:"மூலக் குறிப்பு",te:"మూల గమనిక",gu:"સ્ત્રોત નોંધ",kn:"ಮೂಲ ಟಿಪ್ಪಣಿ",ml:"ഉറവിടക്കുറിപ്പ്",pa:"ਸਰੋਤ ਨੋਟ"},
 closing:{en:"Lead me from darkness to light.",hi:"मुझे अन्धकार से प्रकाश की ओर ले चलो।",sa:"मां तमसः ज्योतिः प्रति नय।",mr:"मला अंधारातून प्रकाशाकडे ने.",bn:"আমাকে অন্ধকার থেকে আলোর দিকে নিয়ে যাও।",ta:"என்னை இருளிலிருந்து ஒளியின் பக்கம் அழைத்துச் செல்.",te:"నన్ను చీకటి నుండి వెలుగు వైపు నడిపించు.",gu:"મને અંધકારમાંથી પ્રકાશ તરફ લઈ જા.",kn:"ನನ್ನನ್ನು ಕತ್ತಲೆಯಿಂದ ಬೆಳಕಿನೆಡೆಗೆ ಕರೆದೊಯ್ಯಿ.",ml:"എന്നെ ഇരുട്ടിൽ നിന്ന് വെളിച്ചത്തിലേക്ക് നയിക്കൂ.",pa:"ਮੈਨੂੰ ਹਨੇਰੇ ਤੋਂ ਰੌਸ਼ਨੀ ਵੱਲ ਲੈ ਚੱਲ।"},
 limit:{en:"Download: {left}/1 free remaining",hi:"डाउनलोड: {left}/1 मुफ़्त शेष",sa:"अवतरणम्: {left}/1 निःशुल्कं शेषम्",mr:"डाउनलोड: {left}/1 मोफत शिल्लक",bn:"ডাউনলোড: {left}/1 বিনামূল্যে বাকি",ta:"பதிவிறக்கம்: {left}/1 இலவசம் மீதம்",te:"డౌన్‌లోడ్: {left}/1 ఉచితం మిగిలింది",gu:"ડાઉનલોડ: {left}/1 મફત બાકી",kn:"ಡೌನ್‌ಲೋಡ್: {left}/1 ಉಚಿತ ಉಳಿದಿದೆ",ml:"ഡൗൺലോഡ്: {left}/1 സൗജന്യം ശേഷിക്കുന്നു",pa:"ਡਾਊਨਲੋਡ: {left}/1 ਮੁਫ਼ਤ ਬਾਕੀ"},
 chooseLang:{en:"Choose your language",hi:"अपनी भाषा चुनें",sa:"भाषां चिनुत",mr:"तुमची भाषा निवडा",bn:"আপনার ভাষা বেছে নিন",ta:"உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",te:"మీ భాషను ఎంచుకోండి",gu:"તમારી ભાષા પસંદ કરો",kn:"ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",ml:"നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",pa:"ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ"},
 chooseFormat:{en:"Choose format — tap to download",hi:"रूप चुनें — डाउनलोड हेतु दबाएँ",sa:"रूपं चिनुत — अवतरणाय स्पृशत",mr:"स्वरूप निवडा — डाउनलोडसाठी टॅप करा",bn:"ফরম্যাট বেছে নিন — ডাউনলোড করতে ট্যাপ করুন",ta:"வடிவத்தைத் தேர்ந்தெடுக்கவும் — பதிவிறக்கத் தட்டவும்",te:"ఫార్మాట్ ఎంచుకోండి — డౌన్‌లోడ్ చేయడానికి నొక్కండి",gu:"ફોર્મેટ પસંદ કરો — ડાઉનલોડ માટે ટેપ કરો",kn:"ಸ್ವರೂಪ ಆಯ್ಕೆಮಾಡಿ — ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",ml:"ഫോർമാറ്റ് തിരഞ്ഞെടുക്കുക — ഡൗൺലോഡ് ചെയ്യാൻ ടാപ്പ് ചെയ്യുക",pa:"ਫਾਰਮੈਟ ਚੁਣੋ — ਡਾਊਨਲੋਡ ਲਈ ਟੈਪ ਕਰੋ"},
 fmtPdf:{en:"Book PDF",hi:"पुस्तक PDF",sa:"पुस्तक-PDF",mr:"पुस्तक PDF",bn:"বই PDF",ta:"நூல் PDF",te:"పుస్తకం PDF",gu:"પુસ્તક PDF",kn:"ಪುಸ್ತಕ PDF",ml:"പുസ്തകം PDF",pa:"ਕਿਤਾਬ PDF"},
 fmtPdfSub:{en:"A proper book — cover, contents, chapter openings, page numbers.",hi:"एक वास्तविक पुस्तक — आवरण, विषय-सूची, अध्याय-आरंभ, पृष्ठ-संख्या।",sa:"वास्तविकं पुस्तकम् — आवरणम्, विषयसूची, अध्यायारम्भाः, पृष्ठसङ्ख्याः।",mr:"खरे पुस्तक — मुखपृष्ठ, अनुक्रमणिका, अध्याय-आरंभ, पृष्ठ क्रमांक.",bn:"একটি আসল বই — প্রচ্ছদ, সূচিপত্র, অধ্যায়ের শুরু, পৃষ্ঠা নম্বর।",ta:"ஒரு உண்மையான நூல் — அட்டை, பொருளடக்கம், அத்தியாயத் தொடக்கங்கள், பக்க எண்கள்.",te:"నిజమైన పుస్తకం — ముఖచిత్రం, విషయసూచిక, అధ్యాయ ప్రారంభాలు, పేజీ సంఖ్యలు.",gu:"એક સાચું પુસ્તક — મુખપૃષ્ઠ, વિષયસૂચિ, અધ્યાય-આરંભ, પૃષ્ઠ ક્રમાંક.",kn:"ನಿಜವಾದ ಪುಸ್ತಕ — ಮುಖಪುಟ, ಪರಿವಿಡಿ, ಅಧ್ಯಾಯ ಆರಂಭಗಳು, ಪುಟ ಸಂಖ್ಯೆಗಳು.",ml:"ഒരു യഥാർത്ഥ പുസ്തകം — പുറംചട്ട, ഉള്ളടക്കം, അധ്യായ ആരംഭങ്ങൾ, പേജ് നമ്പറുകൾ.",pa:"ਇੱਕ ਅਸਲੀ ਕਿਤਾਬ — ਮੁੱਖ ਪੰਨਾ, ਵਿਸ਼ਾ-ਸੂਚੀ, ਅਧਿਆਇ-ਆਰੰਭ, ਪੰਨਾ ਨੰਬਰ।"},
 fmtTxt:{en:"Text (.txt)",hi:"टेक्स्ट (.txt)",sa:"पाठः (.txt)",mr:"टेक्स्ट (.txt)",bn:"টেক্সট (.txt)",ta:"உரை (.txt)",te:"టెక్స్ట్ (.txt)",gu:"ટેક્સ્ટ (.txt)",kn:"ಪಠ್ಯ (.txt)",ml:"ടെക്സ്റ്റ് (.txt)",pa:"ਟੈਕਸਟ (.txt)"},
 fmtTxtSub:{en:"Plain text file — easy to copy, search and share.",hi:"सादा टेक्स्ट फ़ाइल — कॉपी, खोज और साझा करना आसान।",sa:"सरलपाठसञ्चिका — प्रतिलिपिः, अन्वेषणम्, साझाकरणं च सुलभम्।",mr:"साधी टेक्स्ट फाइल — कॉपी, शोध व शेअर करणे सोपे.",bn:"সাধারণ টেক্সট ফাইল — কপি, খোঁজ ও শেয়ার করা সহজ।",ta:"எளிய உரைக் கோப்பு — நகலெடுக்க, தேட, பகிர எளிது.",te:"సాదా టెక్స్ట్ ఫైల్ — కాపీ, శోధన, పంచుకోవడం సులభం.",gu:"સાદી ટેક્સ્ટ ફાઇલ — કૉપી, શોધ અને શેર કરવું સરળ.",kn:"ಸರಳ ಪಠ್ಯ ಕಡತ — ನಕಲು, ಹುಡುಕಾಟ, ಹಂಚಿಕೆ ಸುಲಭ.",ml:"ലളിതമായ ടെക്സ്റ്റ് ഫയൽ — പകർത്താനും തിരയാനും പങ്കിടാനും എളുപ്പം.",pa:"ਸਾਦੀ ਟੈਕਸਟ ਫਾਈਲ — ਕਾਪੀ, ਖੋਜ ਅਤੇ ਸਾਂਝਾ ਕਰਨਾ ਸੌਖਾ।"},
 pack:{en:"Get unlimited downloads · {price}",hi:"असीमित डाउनलोड लें · {price}",sa:"असीमितानि अवतरणानि गृह्णातु · {price}",mr:"अमर्याद डाउनलोड मिळवा · {price}",bn:"সীমাহীন ডাউনলোড নিন · {price}",ta:"வரம்பற்ற பதிவிறக்கங்களைப் பெறவும் · {price}",te:"అపరిమిత డౌన్‌లోడ్‌లు పొందండి · {price}",gu:"અમર્યાદિત ડાઉનલોડ મેળવો · {price}",kn:"ಅಪರಿಮಿತ ಡೌನ್‌ಲೋಡ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ · {price}",ml:"പരിധിയില്ലാത്ത ഡൗൺലോഡുകൾ നേടുക · {price}",pa:"ਅਸੀਮਤ ਡਾਊਨਲੋਡ ਲਓ · {price}"},
};
function dlT(k,code){
 code=code||lang;
 if(DL_TEXT[k])return (DL_TEXT[k][code]||DL_TEXT[k].en).replace("{price}",dlPackPrice());
 var D={
  title:{en:'Download Complete Book',hi:'पूरी पुस्तक डाउनलोड करें'},
  side:{en:'⬇ Download Complete Book',hi:'⬇ पूरी पुस्तक डाउनलोड करें'},
  completeSub:{en:'The complete text available here — every chapter, with original Sanskrit, transliteration in your script and the meaning first in your language — in one file for offline reading.',hi:'यहाँ उपलब्ध संपूर्ण पाठ — प्रत्येक अध्याय, संस्कृत, लिप्यंतरण तथा जहाँ दिया है वहाँ हिन्दी–अंग्रेज़ी अर्थ सहित — ऑफ़लाइन पढ़ने हेतु एक फ़ाइल में।'},
  guidedSub:{en:'This book is presently a guided selection here, so the download contains that selection with its complete structure — the full original text is still being added.',hi:'यह पुस्तक यहाँ अभी मार्गदर्शित चयन के रूप में है, इसलिए डाउनलोड में वही चयन उसकी संपूर्ण संरचना सहित मिलेगा — पूर्ण मूल पाठ अभी जोड़ा जा रहा है।'},
  pdf:{en:'Download PDF (book-style)',hi:'PDF डाउनलोड करें (पुस्तक-रूप)'},
  txt:{en:'Download Text (.txt)',hi:'टेक्स्ट डाउनलोड करें (.txt)'},
  pdfNote:{en:'PDF and Text only — the PDF is a proper book: cover, title page, contents, chapter openings, page numbers and a closing page, in your chosen language and script wherever the stored text allows.',hi:'केवल PDF और Text — PDF एक वास्तविक पुस्तक है: आवरण, शीर्षक-पृष्ठ, विषय-सूची, अध्याय-आरंभ, पृष्ठ-संख्या और समापन-पृष्ठ, जहाँ संचित पाठ अनुमति दे वहाँ आपकी भाषा और लिपि में।'},
  parts:{en:'Large book — part-wise download',hi:'बड़ी पुस्तक — भागों में डाउनलोड'},
  part:{en:'Part',hi:'भाग'},
  entries:{en:'entries',hi:'प्रविष्टियाँ'},
  sections:{en:'sections',hi:'खण्ड'},
  preparing:{en:'Preparing your book…',hi:'आपकी पुस्तक तैयार हो रही है…'},
  done:{en:'Download ready — check your downloads.',hi:'डाउनलोड तैयार है — अपने डाउनलोड देखें।'},
  close:{en:'Close',hi:'बंद करें'}
 };
 var map={title:'downloadBook',side:'downloadBook',close:'close',part:'part',entries:'entries',sections:'sections',preparing:'preparing',done:'downloadReady',pdf:'dlPdfBtn',txt:'dlTxt',parts:'dlParts',completeSub:'dlComplete',guidedSub:'dlGuided',pdfNote:'dlPdf'};
 if(window.dgLabel&&code!=='en'&&code!=='hi'&&map[k])return (k==='side'?'⬇ ':'')+dgLabel(map[k],code);
 var d=D[k];return d?(code==='hi'?d.hi:d.en):k;
}
/* Download language: chosen in the download sheet, defaulting to the
   current site language each time the sheet opens. The book itself —
   headings, transliteration, meanings wherever the stored text allows —
   is prepared in this language, Sanskrit original alongside. */
var DL_LANGS=[['en','English','English'],['hi','हिन्दी','Hindi'],['sa','संस्कृतम्','Sanskrit'],['mr','मराठी','Marathi'],['bn','বাংলা','Bengali'],['ta','தமிழ்','Tamil'],['te','తెలుగు','Telugu'],['gu','ગુજરાતી','Gujarati'],['kn','ಕನ್ನಡ','Kannada'],['ml','മലയാളം','Malayalam'],['pa','ਪੰਜਾਬੀ','Punjabi']];
var dlChosenLang=null;
function dlLangChooserHTML(){
 var cur=dlChosenLang||lang;
 return '<h4 class="dlStep"><b>1</b>'+esc(dlT('chooseLang'))+'</h4>'
  +'<div class="dlLangs" role="group" aria-label="'+esc(dlT('chooseLang'))+'">'
  +DL_LANGS.map(function(x){
    return '<button type="button" class="dlLang'+(x[0]===cur?' on':'')+'" data-dl-lang="'+x[0]+'" aria-pressed="'+(x[0]===cur)+'" onclick="setDlLang(\''+x[0]+'\')">'+esc(x[1])+(x[1]!==x[2]?'<small>'+esc(x[2])+'</small>':'')+'</button>';
   }).join('')
  +'</div><p class="qpNote" style="margin-top:10px">'+esc(dlT('languageNote'))+'</p>';
}
function setDlLang(code){
 dlChosenLang=code;
 var chips=document.querySelectorAll('#dlModal .dlLang');
 for(var i=0;i<chips.length;i++){
  var on=chips[i].getAttribute('data-dl-lang')===code;
  chips[i].classList.toggle('on',on);
  chips[i].setAttribute('aria-pressed',on?'true':'false');
 }
}
function dlFormatChooserHTML(){
 /* Complete book first, always (Sachait 2026-12-17): one whole-book
    PDF / Text at the top, part-wise below only for large books. */
 return '<h4 class="dlStep"><b>2</b>'+esc(dlT('title'))+'</h4>'
  +'<div class="dlFmts">'
  +'<button type="button" class="dlFmt pdf" onclick="startBookDownload(\'pdf\',-1)"><b>⬇ '+esc(dlT('title'))+' — PDF</b><span>'+esc(dlT('fmtPdfSub'))+'</span></button>'
  +'<button type="button" class="dlFmt" onclick="startBookDownload(\'txt\',-1)"><b>⬇ '+esc(dlT('title'))+' — Text</b><span>'+esc(dlT('fmtTxtSub'))+'</span></button>'
  +'</div>';
}
/* Download rule: first download free in this visit;
   after that unlimited downloads for just ₹50 in India / $1 outside
   India (coming service, seva notice, no payment taken). A part-wise large book
   counts once when all its parts are downloaded, so stopping midway
   never wastes the count. Reading always stays open. */
var dlCounts={},dlPartsDone={};
function dlUsed(id){return dlCounts[id]||0}
function dlRemaining(id){return Math.max(0,1-dlUsed(id))}
function dlPrice(){return dlPackPrice()}
function dlLimitText(b){
 return dlT('limit').replace('{left}',dlRemaining(b.id));
}
function dlUnlockBtnHTML(){
 return '<button type="button" class="cta" onclick="dgDlUnlock()">'+esc(dlT('pack'))+'</button>';
}
window.dgDlUnlock=function(){
 if(typeof dg9Unlock==='function'){dg9Unlock();return}
 if(typeof sevaNotice==='function')sevaNotice('course');
};
function dlRecordDownload(b,partIdx,format,totalParts){
 if(partIdx!=null&&partIdx>=0&&totalParts){
  var key=b.id+":"+(format||"pdf");
  dlPartsDone[key]=dlPartsDone[key]||{};
  dlPartsDone[key][partIdx]=1;
  if(Object.keys(dlPartsDone[key]).length>=totalParts){
   dlCounts[b.id]=(dlCounts[b.id]||0)+1;
   delete dlPartsDone[key];
  }
 }else{
  dlCounts[b.id]=(dlCounts[b.id]||0)+1;
 }
 var line=document.getElementById("dlLimitLine");
 if(line)line.textContent=dlLimitText(b);
 var row=document.getElementById("dlUnlockRow");
 if(row)row.hidden=dlRemaining(b.id)>0;
 var ex=document.getElementById("dlExhaustedMsg");
 if(ex){ex.hidden=dlRemaining(b.id)>0;ex.textContent=dlT("exhausted")}
}
function dlMarkParts(b,format,indices,totalParts){
 if(!indices||!indices.length||!totalParts)return;
 var key=b.id+":"+(format||"pdf");
 dlPartsDone[key]=dlPartsDone[key]||{};
 indices.forEach(function(i){dlPartsDone[key][i]=1});
 if(Object.keys(dlPartsDone[key]).length>=totalParts){
  dlCounts[b.id]=(dlCounts[b.id]||0)+1;
  delete dlPartsDone[key];
 }
 var line=document.getElementById("dlLimitLine");
 if(line)line.textContent=dlLimitText(b);
}
function downloadPanelHTML(b){
 return '<div class="dlPanel"><div class="dlPanelIn"><b>'+esc(dlT('title'))+'</b>'
  +'<p>'+esc(dlT(bookIsComplete(b)?'completeSub':'guidedSub'))+'</p>'
  +'<p><b>'+esc(dlLimitText(b))+'</b> · '+esc(dlT('freeRule'))+'</p></div>'
  +'<button type="button" class="cta dlBtn" onclick="openBookDownload(\''+b.id+'\')">⬇ '+esc(dlT('title'))+'</button></div>';
}
function downloadSideHTML(b){
 return '<button type="button" class="dlSide" onclick="openBookDownload(\''+b.id+'\')">'+esc(dlT('side'))+'</button>';
}

function bookExportData(b){
 ensureVerseBook(b.id);
 var secs=[],i,j;
 function entry(ref,dev,iast,hi,en){return{ref:ref||'',dev:dev||'',iast:iast||'',hi:hi||'',en:en||''}}
 if(b.id==='gita'){
  for(i=0;i<CHAPTERS.length;i++){var c=CHAPTERS[i];
   secs.push({en:'Chapter '+(i+1)+' · '+c[1],hi:'अध्याय '+(i+1)+' · '+c[2],dev:c[2],sumEn:GITA_SUM[i][0],sumHi:GITA_SUM[i][1],
    entries:GITA_VERSES[i].map(function(v,k){return entry((i+1)+'.'+(k+1),v[0],v[1],v[2],v[3])})});}
 }else if(b.id==='yoga-sutras'){
  for(i=0;i<YOGA_PADAS.length;i++)secs.push({en:YOGA_PADAS[i].en,hi:YOGA_PADAS[i].hi,dev:YOGA_PADAS[i].dev,sumEn:YOGA_PADAS[i].sum.en,sumHi:YOGA_PADAS[i].sum.hi,
   entries:YOGA_SUTRAS[i].map(function(v,k){return entry((i+1)+'.'+(k+1),v[0],v[1],v[2],v[3])})});
 }else if(b.id==='hatha-pradipika'){
  for(i=0;i<HATHA_UPS.length;i++)secs.push({en:HATHA_UPS[i].en,hi:HATHA_UPS[i].hi,dev:HATHA_UPS[i].dev,
   sumEn:HATHA_UPS[i].sum.en+(HATHA_UPS[i].safe?' '+HATHA_UPS[i].safe.en:''),
   sumHi:HATHA_UPS[i].sum.hi+(HATHA_UPS[i].safe?' '+HATHA_UPS[i].safe.hi:''),
   entries:HATHA_VERSES[i].map(function(v,k){return entry((i+1)+'.'+(k+1),v[0],v[1],v[2],v[3])})});
 }else if(b.id==='brahma-sutras'){
  for(i=0;i<BRAHMA_PADAS.length;i++)secs.push({en:BRAHMA_PADAS[i].en,hi:BRAHMA_PADAS[i].hi,dev:BRAHMA_PADAS[i].dev,sumEn:BRAHMA_PADAS[i].sum.en,sumHi:BRAHMA_PADAS[i].sum.hi,
   entries:BRAHMA_SUTRAS[i].map(function(v,k){return entry(brahmaRef(i,k+1),v[0],v[1],v[2],v[3])})});
 }else if(b.id==='ashtadhyayi'){
  for(i=0;i<ASHTA_PADAS.length;i++){(function(p){
   secs.push({en:ASHTA_PADAS[p].en,hi:ASHTA_PADAS[p].hi,dev:ASHTA_PADAS[p].dev,sumEn:ASHTA_PADAS[p].sum.en,sumHi:ASHTA_PADAS[p].sum.hi,
    entries:ashtaPadaData(p).map(function(v,k){return entry(ashtaRef(p,k+1),v.dev,ashtaIAST(v.dev),
     'पदच्छेद: '+v.pc+(v.sa?' · सरल संस्कृत अर्थ: '+v.sa:''),v.en)})});
  })(i);}
 }else if(UP_DATA[b.id]){
  var d=UP_DATA[b.id];
  if(d.opening)secs.push({en:'Opening Peace Invocation',hi:'शांति-पाठ (आरंभ)',dev:'शान्तिपाठः',sumEn:'',sumHi:'',
   entries:[entry('',d.opening,d.openingIast||'','','')]});
  for(i=0;i<d.sections.length;i++){var x=d.sections[i];
   secs.push({en:x.en,hi:x.hi,dev:x.dev||'',sumEn:x.sumEn||'',sumHi:x.sumHi||'',
    entries:x.mantras.map(function(m){return entry(m[0],m[1],m[2],m[3],m[4])})});}
  if(d.closing&&d.closing!==d.opening)secs.push({en:'Closing Peace Invocation',hi:'शांति-पाठ (समापन)',dev:'शान्तिपाठः',sumEn:'',sumHi:'',
   entries:[entry('',d.closing,d.closingIast||'','','')]});
 }else{
  for(i=0;i<(b.ch||[]).length;i++){var g=b.ch[i];
   secs.push({en:g[0],hi:g[1],dev:g[1],sumEn:'',sumHi:'',entries:[entry('',g[2],'',g[4],g[3])]});}
 }
 var total=0;secs.forEach(function(x){total+=x.entries.length});
 return{sections:secs,total:total,complete:bookIsComplete(b),noteEn:(UP_DATA[b.id]&&UP_DATA[b.id].noteEn)||'',noteHi:(UP_DATA[b.id]&&UP_DATA[b.id].noteHi)||''};
}
function bookParts(data){
 var total=data.total||0,sections=data.sections||[];
 if(total<=700&&sections.length<=12)return null;
 var parts=[],from=0,count=0;
 for(var i=0;i<sections.length;i++){
  count+=(sections[i].entries||[]).length;
  if(count>=600&&i<sections.length-1){
   parts.push({from:from,to:i+1,entries:count});
   from=i+1;count=0;
  }
 }
 if(from<sections.length)parts.push({from:from,to:sections.length,entries:count});
 if(parts.length>1&&parts[parts.length-1].entries<200){
  var last=parts.pop();
  parts[parts.length-1].to=last.to;
  parts[parts.length-1].entries+=last.entries;
 }
 return parts.length>1?parts:null;
}
var dlState=null;
function dlModalEl(){
 var el=document.getElementById('dlModal');
 if(!el){el=document.createElement('div');el.id='dlModal';el.className='qpOverlay';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.addEventListener('click',function(e){if(e.target===el)closeBookDownload()});
  document.body.appendChild(el);}
 return el;
}
function openBookDownload(id){
 var b=BOOKS.filter(function(x){return x.id===id})[0];if(!b)return;
 dlChosenLang=lang;
 if(typeof LAZY_BOOK_FILES!=="undefined"&&LAZY_BOOK_FILES[id]&&!UP_DATA[id]){
  ensureVerseBook(id);
  dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT('close'))+'">✕</button>'
   +'<h3 class="qpTitle">'+esc(dlT('title'))+'</h3><p class="qpBook">'+esc(L(b.t))+'</p>'
   +'<p class="qpNote" role="status">'+esc(dlT('preparing'))+'</p><div class="progress"><i style="width:35%"></i></div></div>';
  dlModalEl().classList.add('open');
  var waitDl=setInterval(function(){
   if(UP_DATA[id]){clearInterval(waitDl);if(document.getElementById('dlModal').classList.contains('open'))openBookDownload(id)}
   else if(lazyBookState[id]==='error'){clearInterval(waitDl);
    dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT('close'))+'">✕</button>'
     +'<h3 class="qpTitle">'+esc(dlT('title'))+'</h3><p class="qpNote">'+(lang==='hi'?'यह ग्रन्थ अभी लोड नहीं हो सका। अपना इंटरनेट जाँचकर पुनः प्रयास करें।':'This book could not be loaded just now. Check your connection and try again.')+'</p>'
     +'<div class="btnRow"><button type="button" class="cta" onclick="delete lazyBookState[\''+id+'\'];openBookDownload(\''+id+'\')">'+(lang==='hi'?'पुनः प्रयास करें':'Try again')+'</button></div></div>'}
  },250);
  return;
 }
 if(typeof INLINE_BOOKS!=="undefined"&&INLINE_BOOKS[id]&&!inlineBookReady(id)){
  ensureInlineBook(id);
  dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT('close'))+'">✕</button>'
   +'<h3 class="qpTitle">'+esc(dlT('title'))+'</h3><p class="qpBook">'+esc(L(b.t))+'</p>'
   +'<p class="qpNote" role="status">'+esc(dlT('preparing'))+'</p><div class="progress"><i style="width:35%"></i></div></div>';
  dlModalEl().classList.add('open');
  var waitInline=setInterval(function(){
   if(inlineBookReady(id)){clearInterval(waitInline);if(document.getElementById('dlModal').classList.contains('open'))openBookDownload(id)}
   else if(inlineBookState[id]==='error'){clearInterval(waitInline);
    dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT('close'))+'">✕</button>'
     +'<h3 class="qpTitle">'+esc(dlT('title'))+'</h3><p class="qpNote">'+(lang==='hi'?'यह ग्रन्थ अभी लोड नहीं हो सका। अपना इंटरनेट जाँचकर पुनः प्रयास करें।':'This book could not be loaded just now. Check your connection and try again.')+'</p>'
     +'<div class="btnRow"><button type="button" class="cta" onclick="delete inlineBookState[\''+id+'\'];openBookDownload(\''+id+'\')">'+(lang==='hi'?'पुनः प्रयास करें':'Try again')+'</button></div></div>'}
  },250);
  return;
 }
 var data=bookExportData(b),parts=bookParts(data);
 dlState={book:b,data:data,parts:parts,busy:false};
 var partHTML='';
 if(parts){
  partHTML='<h4 class="dlStep"><b>3</b>'+esc(dlT('parts'))+'</h4><div class="dlParts">'
   +parts.map(function(p,i){
     var n=0;for(var k=p.from;k<p.to;k++)n+=data.sections[k].entries.length;
     return '<div class="dlPart"><span><b>'+esc(dlT('part'))+' '+(i+1)+'</b> · '
      +esc(lang==='hi'?data.sections[p.from].hi:data.sections[p.from].en)+' — '
      +esc(lang==='hi'?data.sections[p.to-1].hi:data.sections[p.to-1].en)
      +' <small>('+n+' '+esc(dlT('entries'))+')</small></span>'
      +'<span class="dlPartBtns"><button type="button" class="tab" onclick="startBookDownload(\'pdf\','+i+')">PDF</button>'
      +'<button type="button" class="tab" onclick="startBookDownload(\'txt\','+i+')">Text</button></span></div>';
    }).join('')+'</div>';
 }
 dlModalEl().innerHTML='<div class="qpSheet"><button type="button" class="closeX" onclick="closeBookDownload()" aria-label="'+esc(dlT('close'))+'">✕</button>'
  +'<span class="tag" style="color:var(--saffron)">'+esc(b.cat)+'</span>'
  +'<h3 class="qpTitle">'+esc(dlT('title'))+'</h3>'
  +'<p class="qpBook">'+esc(window.dgScript&&lang!=='en'&&lang!=='hi'&&lang!=='mr'&&lang!=='sa'?dgScript(b.dev,lang):L(b.t))+' · <span class="dev">'+esc(b.dev)+'</span></p>'
  +'<p class="qpNote dgDlNoteBig" role="note" style="font-size:1.08rem;font-weight:700;border:1px solid #c5a15a88;border-radius:8px;padding:12px 16px;background:#c5a15a14">'+esc(dlT('freeRule'))+'</p>'
  +'<p class="qpNote">'+esc(dlT(data.complete?'completeSub':'guidedSub'))+'</p>'
  +'<p class="qpNote"><b id="dlLimitLine">'+esc(dlLimitText(b))+'</b></p>'
  +'<p class="qpNote" id="dlExhaustedMsg"'+(dlRemaining(b.id)>0?' hidden':'')+'>'+esc(dlT('exhausted'))+'</p>'
  +'<div class="btnRow" id="dlUnlockRow" style="justify-content:flex-start;margin-top:10px"'+(dlRemaining(b.id)>0?' hidden':'')+'>'+dlUnlockBtnHTML()+'</div>'
  +dlLangChooserHTML()
   +dlFormatChooserHTML()
  +'<div class="dlProg" id="dlProg" hidden><div class="progress"><i id="dlProgBar" style="width:0%"></i></div>'
  +'<p id="dlProgText" role="status"></p></div>'
  +partHTML+'</div>';
 dlModalEl().classList.add('open');
}
function closeBookDownload(){if(dlState)dlState.cancelled=true;if(window.dgMbDlCancel)window.dgMbDlCancel();var el=document.getElementById('dlModal');if(el)el.classList.remove('open')}
function dlSectionTXT(sec){
 var dg=sec.dgLabels||{},code=sec.dgCode||lang;
 var out='\n\n'+'='.repeat(64)+'\n'+(sec.dgTitle||sec.hi)+'\n';
 if(code!=='en'&&sec.en&&sec.en!==(sec.dgTitle||''))out+=sec.en+'\n';
 if(sec.dev)out+=sec.dev+'\n';
 out+='='.repeat(64)+'\n';
 if(sec.dgSum)out+='\n'+(dg.summary||'Summary')+': '+sec.dgSum+'\n';
 if(code!=='hi'&&sec.sumHi)out+='\nहिन्दी सार: '+sec.sumHi+'\n';
 if(code!=='en'&&sec.sumEn&&sec.sumEn!==sec.dgSum)out+='\nEnglish summary: '+sec.sumEn+'\n';
 sec.entries.forEach(function(e){
  out+='\n'+(e.ref?'['+e.ref+']\n':'');
  if(e.dev)out+=(dg.original||'Original Sanskrit')+':\n'+e.dev+'\n';
  if(e.dgTranslit)out+=(dg.transliteration||'Transliteration')+': '+e.dgTranslit+'\n';
  if(e.dgMeaning)out+=(dg.meaning||'Meaning')+': '+e.dgMeaning+'\n';
  if(code!=='hi'&&e.hi)out+='हिन्दी अर्थ: '+e.hi+'\n';
  if(code!=='en'&&e.en&&e.en!==e.dgMeaning)out+='English meaning: '+e.en+'\n';
 });
 return out;
}
var dgPdfEnginePromise=null;
function dgLoadScript(src){
 return new Promise(function(resolve,reject){
  var el=document.createElement("script");
  el.src=src;el.async=false;
  el.onload=function(){resolve()};
  el.onerror=function(){reject(new Error("Could not load "+src))};
  document.head.appendChild(el);
 });
}
function dgLoadPdfEngine(){
 if(window.dgBuildBookPdf)return Promise.resolve();
 if(dgPdfEnginePromise)return dgPdfEnginePromise;
 dgPdfEnginePromise=dgLoadScript("/assets/js/bf84cee99a1e69dcb08d.js?v=20261217z55")
  .then(function(){return dgLoadScript("/assets/js/d8df561b9fba98e24f2e.js?v=20261217z55")})
  .then(function(){return dgLoadScript("/assets/js/0f9a5cad07941f082658.js?v=20261217z55")})
  .then(function(){return dgLoadScript("/assets/js/549f92aa56aeaf788209.js?v=20261217z55")})
  .then(function(){
   if(!window.dgBuildBookPdf)throw new Error("PDF engine unavailable");
  })
  .catch(function(err){dgPdfEnginePromise=null;throw err});
 return dgPdfEnginePromise;
}
function dgTriggerDownload(blob,filename){
 var url=URL.createObjectURL(blob);
 var a=document.createElement("a");
 a.href=url;a.download=filename;
 document.body.appendChild(a);
 a.click();
 a.remove();
 setTimeout(function(){URL.revokeObjectURL(url)},4000);
}
function dgBookText(b,local,partLabel){
 var dg=local.dg||{},labels=dg.labels||{};
 var out=[];
 out.push("॥ "+(b.dev||dg.title||b.t.en)+" ॥");
 out.push(dg.title||b.t.en);
 if(b.t.en&&dg.title!==b.t.en)out.push(b.t.en);
 if(partLabel)out.push(partLabel);
 if(dg.extent)out.push(dg.extent);
 out.push("");
 if(dg.about){out.push(labels.aboutBook||"About this book");out.push(dg.about);out.push("")}
 if(dg.languageNote){out.push(dg.languageNote);out.push("")}
 if(dg.noteLarge){out.push(dg.noteLarge);out.push("")}
 if(dg.sourceNote){out.push(dlT("sourceNote",dg.code));out.push(dg.sourceNote);out.push("")}
 out.push(dg.contents||labels.contents||"Contents");
 (local.sections||[]).forEach(function(sec,i){
  out.push((i+1)+". "+(sec.dgTitle||sec.en||sec.hi||""));
 });
 out.push("");
 (local.sections||[]).forEach(function(sec){
  out.push("॥ ॥ ॥");
  out.push(sec.dgTitle||sec.en||sec.hi||"");
  if(sec.en&&sec.dgTitle!==sec.en)out.push(sec.en);
  if(sec.dev)out.push(sec.dev);
  out.push("");
  out.push(dlSectionTXT(sec));
  out.push("");
 });
 out.push("॥ इति ॥");
 out.push("तमसो मा ज्योतिर्गमय");
 out.push("tamaso mā jyotirgamaya");
 out.push(dlT("closing",dg.code));
 out.push("THE DIVINE GURUKUL");
 out.push("Ancient Wisdom. Eternal Knowledge. A Conscious Future.");
 return out.join("\n");
}
function startBookDownload(format,partIdx){
 if(!dlState||dlState.busy)return;
 if(format!=="pdf"&&format!=="txt")return;
 var state=dlState,b=state.book,data=state.data,parts=state.parts;
 if(dlRemaining(b.id)<=0){
  var ex=document.getElementById("dlExhaustedMsg");
  if(ex){ex.hidden=false;ex.textContent=dlT("exhausted")}
  var row=document.getElementById("dlUnlockRow");
  if(row)row.hidden=false;
  return;
 }
 var code=dlChosenLang||lang;
 var from=0,to=data.sections.length,partLabel="";
 if(parts&&partIdx>=0&&parts[partIdx]){
  from=parts[partIdx].from;to=parts[partIdx].to;
  partLabel=dlT("part",code)+" "+(partIdx+1)+" / "+parts.length;
 }
 state.busy=true;state.cancelled=false;
 var progress=document.getElementById("dlProg"),bar=document.getElementById("dlProgBar"),ptxt=document.getElementById("dlProgText");
 function setProgress(pct){
  if(dlState!==state||!progress)return;
  progress.hidden=false;
  if(bar)bar.style.width=Math.max(0,Math.min(100,Math.round(pct)))+"%";
  if(ptxt)ptxt.textContent=dlT("preparing")+" "+Math.max(0,Math.min(100,Math.round(pct)))+"%";
 }
 function fail(){
  state.busy=false;
  if(dlState===state&&progress){
   progress.hidden=false;
   if(ptxt)ptxt.innerHTML=esc(dlT("error"))+' <button type="button" class="tab" onclick="startBookDownload(\''+format+'\','+partIdx+')">'+esc(lang==='hi'?'पुनः प्रयास करें':'Try again')+'</button>';
  }
 }
 /* never stuck: if progress has not moved for 60s, stop honestly
    with error + retry; nothing is counted (counting is on success) */
 var lastMove=Date.now(),lastPct=-1;
 var stallTimer=setInterval(function(){
  if(dlState!==state||!state.busy){clearInterval(stallTimer);return}
  var pct=bar?parseFloat(bar.style.width)||0:0;
  if(pct!==lastPct){lastPct=pct;lastMove=Date.now();return}
  if(Date.now()-lastMove>60000){clearInterval(stallTimer);state.cancelled=true;fail()}
 },5000);
 setProgress(2);
 var prepare=(typeof window.dgPrepareDownload==="function")
  ?window.dgPrepareDownload(b,data,from,to,function(p){setProgress(2+p*0.18)},code)
  :Promise.resolve({sections:data.sections.slice(from,to),dg:{code:code,labels:{},title:code==="hi"?b.t.hi:b.t.en,about:code==="hi"?b.about.hi:b.about.en,cat:b.cat,extent:"",contents:"Contents",languageNote:dlT("languageNote",code),sourceNote:code==="hi"?(data.noteHi||""):(data.noteEn||"")}});
 prepare.then(function(local){
  if(state.cancelled||dlState!==state){state.busy=false;return null}
  local.dg=local.dg||{};
  if(!local.dg.languageNote)local.dg.languageNote=dlT("languageNote",code);
  if(!local.dg.sourceNote)local.dg.sourceNote=code==="hi"?(data.noteHi||""):(data.noteEn||"");
  (local.sections||[]).forEach(function(sec){sec.dgLabels=local.dg.labels;sec.dgCode=local.dg.code||code});
  var filename="divine-gurukul-"+b.id+"-"+code+"-"+(data.complete?"complete":"guided-selection")+(partLabel?"-part-"+(partIdx+1):"")+"."+format;
  if(format==="txt"){
   setProgress(70);
   var text=dgBookText(b,local,partLabel);
   if(state.cancelled||dlState!==state){state.busy=false;return null}
   dgTriggerDownload(new Blob([text],{type:"text/plain;charset=utf-8"}),filename);setProgress(100);
   dlRecordDownload(b,partIdx,format,parts?parts.length:0);
   state.busy=false;
   if(ptxt)ptxt.textContent=dlT("done")+(partLabel?" · "+partLabel:"")+" · "+dlLimitText(b);
   return null;
  }
  setProgress(22);
  return dgLoadPdfEngine().then(function(){
   if(state.cancelled||dlState!==state){state.busy=false;return null}
   var author=(local.dg&&local.dg.author)||((typeof BOOK_AUTHORS!=="undefined"&&BOOK_AUTHORS[b.id])?(code==="hi"?BOOK_AUTHORS[b.id].hi:BOOK_AUTHORS[b.id].en):"");
   var glyph=b.glyph||"ॐ";
   if(code!=="en"&&code!=="hi"&&code!=="mr"&&code!=="sa"&&typeof dgScript==="function"){
    try{glyph=dgScript(glyph,code)||glyph}catch(e){}
   }
   return window.dgBuildBookPdf({
    book:b,local:local,partLabel:partLabel,author:author,glyph:glyph,
    languageNote:local.dg.languageNote,sourceNote:local.dg.sourceNote,
    sourceNoteLabel:dlT("sourceNote",code),closingTranslation:dlT("closing",code),
    iti:(local.dg.labels&&local.dg.labels.iti)||"इति",
    onProgress:function(p){setProgress(22+p*0.73)},
    isCancelled:function(){return state.cancelled||dlState!==state}
   }).then(function(result){
    if(state.cancelled||dlState!==state){state.busy=false;return}
    dgTriggerDownload(result.blob,filename);setProgress(100);
    dlRecordDownload(b,partIdx,format,parts?parts.length:0);
    state.busy=false;
    if(ptxt)ptxt.textContent=dlT("done")+(partLabel?" · "+partLabel:"")+" · "+result.pageCount+" pp. · "+dlLimitText(b);
   });
  });
 }).catch(function(err){
  if(state.cancelled){state.busy=false;return}
  try{console.error("Book download failed:",err)}catch(e){}
  fail();
 });
}
function sevaNotice(kind){
 var el=document.getElementById('sevaModal');
 if(!el){el=document.createElement('div');el.id='sevaModal';el.className='qpOverlay';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.addEventListener('click',function(e){if(e.target===el)closeSevaNotice()});
  document.body.appendChild(el);}
 var store=kind==='store';
 var L=window.dgLabel?dgLabel:function(k){return k};
 el.innerHTML='<div class="qpSheet qpSheetSm" data-no-translate><button type="button" class="closeX" onclick="closeSevaNotice()" aria-label="'+esc(L('close'))+'">✕</button>'
  +'<div class="sevaMark" aria-hidden="true">॥</div>'
  +'<h3 class="qpTitle">'+esc(L('sevaTitle'))+'</h3>'
  +'<p class="qpNote" style="font-size:1.02rem">'+esc(L(store?'sevaStore':'sevaCourse'))+'</p>'
  +'<div class="btnRow" style="justify-content:center">'
  +(store?'<button type="button" class="tab" onclick="closeSevaNotice();openCart()">'+esc(L('viewCart'))+'</button>':'')
  +'<button type="button" class="cta" onclick="closeSevaNotice()">'+esc(L('ok'))+'</button></div></div>';
 el.classList.add('open');
}
function closeSevaNotice(){var el=document.getElementById('sevaModal');if(el)el.classList.remove('open')}
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){closeBookDownload();closeSevaNotice()}
});


function lecTotal(l){
 if(!lecTotals[l.id]){try{lecTotals[l.id]=lecScenes(l).total}catch(e){lecTotals[l.id]=l.mins*60}}
 return lecTotals[l.id];
}
function lecProgressPct(l){
 if(done[l.id])return 100;
 var p=lecPos[l.id];if(!p)return 0;
 return Math.min(99,Math.round(p/Math.max(1,lecTotal(l))*100));
}
function lecSearchText(l){
 return dgFold(l.title.en+' '+l.title.hi+' '+l.desc.en+' '+l.desc.hi+' '+l.cat+' '+l.glyph);
}
function lecTranscriptText(l){
 return dgFold(l.body.en+' '+l.body.hi+' '+l.take.en.join(' ')+' '+l.take.hi.join(' '));
}
function shareLecture(id){
 var l=LECTURES.filter(function(x){return x.id===id})[0];if(!l)return;
 var text=L(l.title)+'\n'+L(l.desc)+'\n'+L(l.take).map(function(x){return '• '+x}).join('\n')+'\n— The Divine Gurukul';
 if(navigator.share){navigator.share({title:L(l.title),text:text}).catch(function(){})}
 else if(typeof copyText==='function'){copyText(text)}
}
function downloadLecture(id){
 var l=LECTURES.filter(function(x){return x.id===id})[0];if(!l)return;
 var first=lang==='hi'?'hi':'en',second=first==='hi'?'en':'hi';
 function part(code){
  return l.title[code]+'\n'+l.desc[code]+'\n\n'+l.body[code]+'\n\n'+(code==='hi'?'मुख्य बिंदु':'Key takeaways')+':\n'
   +l.take[code].map(function(x){return '• '+x}).join('\n');
 }
 var text=part(first)+'\n\n— — —\n\n'+part(second)+'\n\n— The Divine Gurukul · Lecture Theatre';
 var name='divine-gurukul-lecture-'+id+'.txt';
 if(typeof downloadText==='function'){downloadText(name,text)}
 else if(typeof copyText==='function'){copyText(text)}
}
function clearLecSearch(){var i=$('#lecSearch');if(i)i.value='';catFilter='All';renderLectures()}
/* z64 thumbnail template: one strong photo, 3-5 word title,
   small Gurukul identity, green/ivory/gold (ChatGPT salah) */
var DG_THUMB={1:{en:'Action Without Attachment',hi:'आसक्ति बिना कर्म'},2:{en:'The Undying Self',hi:'अमर आत्मा'},3:{en:'Dharma in Hard Times',hi:'कठिन समय में धर्म'},4:{en:'Surrender and Strength',hi:'शरणागति और शक्ति'},5:{en:'What Is a Gurukul?',hi:'गुरुकुल क्या है?'},6:{en:'Four Vedas, Simply',hi:'चार वेद, सरल भाषा'},7:{en:'Who Am I?',hi:'मैं कौन हूँ?'},8:{en:'Architecture of Sound',hi:'ध्वनि की वास्तुकला'},9:{en:'Vata Pitta Kapha',hi:'वात पित्त कफ'},10:{en:'The Ayurvedic Day',hi:'आयुर्वेदिक दिन'},11:{en:'Eight Limbs of Yoga',hi:'योग के आठ अंग'},12:{en:'Sitting With Mind',hi:'मन के साथ बैठना'}};
function poster(l,rank,note){
 var pct=lecProgressPct(l);
 var started=lecPos[l.id]&&lecPos[l.id]>2&&!done[l.id];
 return '<button type="button" class="poster" onclick="openLectureVideo('+l.id+')" aria-label="'+esc(lv('watchVideo')+': '+L(l.title))+'">'
  +'<span class="art" style="display:block"><img loading="lazy" decoding="async" fetchpriority="low" width="436" height="256" src="'+(SITE_PHOTOS[LECTURE_PHOTOS[l.id]]?SITE_PHOTOS[LECTURE_PHOTOS[l.id]].src:IMG[l.img])+'" alt="">'
  +'<span class="lecVidBadge">▶ '+esc(lv('video'))+' · '+lecDuration(l)+'</span>'
  +(rank?'<span class="rank">'+rank+'</span>':'')
  +(myList[l.id]?'<span class="dg2ListBadge" aria-label="'+esc(t('inList'))+'">♥</span>':'')
  +'<span class="dgThumbBrand">ॐ The Divine Gurukul</span>'
  +'<span class="dgThumbTitle">'+esc((DG_THUMB[l.id]&&(lang==='hi'?DG_THUMB[l.id].hi:DG_THUMB[l.id].en))||L(l.title))+'</span></span>'
  +'<span class="meta" style="display:block"><span class="tag">'+esc(l.cat)+' · '+l.mins+' '+t('mins')+(done[l.id]?' · ✓ '+dg2('completedWord'):'')+'</span>'
  +'<h4>'+esc(L(l.title))+'</h4><p>'+esc(L(l.desc))+'</p>'
  +(note?'<p class="tag dg2Note">'+esc(note)+'</p>':'')
  +(pct?'<span class="dg2Prog" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="'+pct+'%"><i style="width:'+pct+'%"></i></span>':'')
  +'<p class="tag" style="color:var(--saffron)">'+(started?esc(dg2('resume'))+' · '+lecFmt(lecPos[l.id])+' / '+lecFmt(lecTotal(l)):esc(lv('watchVideo')))+' · '+esc(lv('read'))+'</p>'
  +'</span></button>';
}
function rail(title,list,ranked,notes){
 if(!list.length)return '';
 return '<div class="railHead"><h3>'+esc(title)+'</h3></div><div class="rail">'
  +list.map(function(l,i){return poster(l,ranked?i+1:0,notes&&notes[l.id]?notes[l.id]:'')}).join('')+'</div>';
}
function renderLectures(){
 var raw=($('#lecSearch').value||'').trim();
 var q=dgFold(raw);
 var counts={};LECTURES.forEach(function(l){counts[l.cat]=(counts[l.cat]||0)+1});
 $('#chips').innerHTML=CATS.map(function(c){
  var n=c==='All'?LECTURES.length:(counts[c]||0);
  var cname=c==='All'?t('all'):((typeof dgUIT==='function'&&dgUIT(c))||(lang==='hi'?({Gita:'गीता',Foundations:'आधार','Ayurveda & Yoga':'आयुर्वेद व योग'}[c]||c):c));
  return '<button type="button" class="chip'+(c===catFilter?' on':'')+'" aria-pressed="'+(c===catFilter)+'" onclick="setCat(\''+c+'\')">'+cname+'</button>';
 }).join(' ');
 var notes={};
 var list=LECTURES.filter(function(l){
  if(catFilter!=='All'&&l.cat!==catFilter)return false;
  if(!q)return true;
  if(lecSearchText(l).indexOf(q)>-1)return true;
  if(lecTranscriptText(l).indexOf(q)>-1){notes[l.id]=dg2('transcript');return true}
  return false;
 });
 var html='';
 if(!list.length){
  html='<p class="empty">'+esc(t('noResults'))+' <button type="button" class="dg2Clear" onclick="clearLecSearch()">'+dg2('clear')+'</button></p>';
 }else if(q||catFilter!=='All'){
  html+='<p class="dg2ResultLine" role="status">'
   +(catFilter!=='All'?esc(catFilter):'')+(q?(catFilter!=='All'?' · ':'')+'“'+esc(raw)+'”':'')
   +' <button type="button" class="dg2Clear" onclick="clearLecSearch()">'+dg2('clear')+'</button></p>';
  html+=rail(q?(lang==='hi'?'खोज परिणाम':'Search results'):catFilter,list,false,notes);
 }else{
  var cont=LECTURES.filter(function(l){return lecPos[l.id]&&lecPos[l.id]>2&&!done[l.id]});
  html+=rail(dg2('continueWatching'),cont,false);
  var mine=LECTURES.filter(function(l){return myList[l.id]});
  html+=rail(dg2('myListShelf'),mine,false);
  html+=rail(t('topPicks'),list.slice(0,6),true);
  CATS.slice(1).forEach(function(c){html+=rail(c,list.filter(function(l){return l.cat===c}),false)});
  var finished=LECTURES.filter(function(l){return done[l.id]});
  html+=rail(dg2('completedWord'),finished,false);
 }
 var _r=$('#rails');if(_r)_r.innerHTML=html;
}
function setCat(c){catFilter=c;renderLectures()}
function renderBillboard(){
 if(!$('#billboard'))return; /* z188: section park hai toh chup */
 var feats=[LECTURES[0],LECTURES[6],LECTURES[10]];var l=feats[bbIdx%feats.length];
 var pct=lecProgressPct(l);
 var started=lecPos[l.id]&&lecPos[l.id]>2&&!done[l.id];
 $('#billboard').innerHTML='<img loading="lazy" decoding="async" src="'+(SITE_PHOTOS[LECTURE_PHOTOS[l.id]]?SITE_PHOTOS[LECTURE_PHOTOS[l.id]].src:IMG[l.img])+'" alt="'+esc(L(l.title))+'">'
  +'<div class="bbIn"><span class="badge">'+t('featured')+' · '+esc(l.cat)+'</span><h3>'+esc(L(l.title))+'</h3><p>'+esc(L(l.desc))+'</p>'
  +(pct?'<div class="dg2Prog dg2BbProg" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100" aria-label="'+pct+'%"><i style="width:'+pct+'%"></i></div>':'')
  +'<div class="btnRow"><button type="button" class="cta" onclick="openLectureVideo('+l.id+')">'+(started?'▶ '+esc(dg2('resume'))+' · '+lecFmt(lecPos[l.id]):lv('watchVideo')+' · '+lecDuration(l))+'</button>'
  +'<button type="button" class="ghost" onclick="openLecture('+l.id+')">'+lv('read')+'</button>'
  +'<button type="button" class="ghost" onclick="toggleList('+l.id+')" aria-pressed="'+!!myList[l.id]+'">'+(myList[l.id]?t('inList'):t('myList'))+'</button>'
  +'<button type="button" class="ghost" onclick="shareLecture('+l.id+')" aria-label="'+esc(dg2('shareLecture'))+'">↗ '+esc(dg2('share'))+'</button></div>'
  +'<div class="dots">'+feats.map(function(_,i){return '<button type="button" aria-label="Featured '+(i+1)+'" class="'+(i===bbIdx%feats.length?'on':'')+'" onclick="bbGo('+i+')"></button>'}).join('')+'</div></div>';
}
function bbGo(i){bbIdx=i;renderBillboard();restartBB()}
function restartBB(){clearInterval(bbTimer);if(typeof reduced!=='undefined'&&reduced)return;bbTimer=setInterval(function(){if(document.hidden)return;bbIdx=(bbIdx+1)%3;renderBillboard()},6000)}
function toggleList(id){myList[id]=!myList[id];renderBillboard();renderLectures();if(curLec===id)openLecture(id,true,lecMode)}
function openLecture(id,keep,mode){
 lecVidStop(true);
 lecMode=mode||'read';
 curLec=id;var l=LECTURES.filter(function(x){return x.id===id})[0];var idx=LECTURES.indexOf(l);
 var pct=Math.round(Object.keys(done).filter(function(k){return done[k]}).length/LECTURES.length*100);
 var tabs='<div class="lecModeTabs" role="group" aria-label="'+esc(lv('video'))+' / '+esc(lv('read'))+'">'
  +'<button type="button" class="chip'+(lecMode==='video'?' on':'')+'" aria-pressed="'+(lecMode==='video')+'" onclick="setLecMode(\'video\')">'+esc(lv('watchVideo'))+' · '+lecDuration(l)+'</button>'
  +'<button type="button" class="chip'+(lecMode==='read'?' on':'')+'" aria-pressed="'+(lecMode==='read')+'" onclick="setLecMode(\'read\')">'+esc(lv('read'))+'</button></div>';
 var body=lecMode==='video'?lecVideoHTML(l,idx)
  :'<div class="narrBar"><button type="button" class="cta" id="readListenBtn" onclick="readListenToggle('+id+')">'+esc(nv('listen'))+'</button><button type="button" class="tab" onclick="readListenStop()">'+esc(nv('stopVoice'))+'</button></div>'+narrControlsHTML()+'<p>'+esc(L(l.body))+'</p><div class="take"><b>'+t('takeaways')+'</b><ul>'+L(l.take).map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
 $('#sheet').innerHTML='<button class="closeX" onclick="closeReader()" aria-label="'+t('close')+'">✕</button><span class="tag" style="color:var(--saffron)">'+esc(l.cat)+' · '+l.mins+' '+t('mins')+' · ▶ '+esc(lv('video'))+' '+lecDuration(l)+'</span><h3>'+esc(L(l.title))+'</h3><p class="dev" style="font-size:1.2rem;color:var(--saffron)">'+l.glyph+'</p>'+tabs+body+'<div class="btnRow"><button type="button" class="tab" onclick="copyLecture('+id+',this)">'+esc(eg('copy'))+'</button><button type="button" class="tab" onclick="shareLecture('+id+')">↗ '+esc(dg2('shareLecture'))+'</button><button type="button" class="tab" onclick="downloadLecture('+id+')">⬇ '+esc(dg2('downloadTranscript'))+'</button></div>'+relatedLecturesHTML(l)+'<div class="progress"><i style="width:'+pct+'%"></i></div><p style="color:var(--muted)">'+pct+'% · '+LECTURES.filter(function(x){return done[x.id]}).length+'/'+LECTURES.length+'</p><div class="btnRow"><button class="cta" onclick="markDone('+id+')">'+(done[id]?t('completed'):t('complete'))+'</button><button class="tab" onclick="toggleList('+id+')">'+(myList[id]?t('inList'):t('myList'))+'</button>'+(idx>0?'<button class="tab" onclick="openLecture('+LECTURES[idx-1].id+',false,lecMode)">'+t('prev')+'</button>':'')+(idx<LECTURES.length-1?'<button class="tab" onclick="openLecture('+LECTURES[idx+1].id+',false,lecMode)">'+t('next')+'</button>':'')+'</div>';
 $('#reader').classList.add('open');if(!keep)$('#sheet').scrollTop=0;
 if(lecMode==='video')lecVidRenderScene(true);
}
function markDone(id){done[id]=!done[id];renderLectures();openLecture(id,true,lecMode)}
function closeReader(){lecExitPseudoFs();lecVidStop(true);readSpeak.on=false;readSpeak.paused=false;$('#reader').classList.remove('open');curLec=null}
$('#reader').addEventListener('click',function(e){if(e.target===this)closeReader()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeReader();if(curBook)closeBook()}if(curBook&&curBook.id==='gita'&&curPage>=0){if(e.key==='ArrowRight')gitaStep(1);if(e.key==='ArrowLeft')gitaStep(-1)}else if(curBook&&curBook.id==='hatha-pradipika'&&curPage>=0){if(e.key==='ArrowRight')hathaStep(1);if(e.key==='ArrowLeft')hathaStep(-1)}else if(curBook&&curBook.id==='yoga-sutras'&&curPage>=0){if(e.key==='ArrowRight')yogaStep(1);if(e.key==='ArrowLeft')yogaStep(-1)}else{if(curBook&&e.key==='ArrowRight'&&curPage<bookChapters(curBook).length-1)goPage(curPage+1);if(curBook&&e.key==='ArrowLeft'&&curPage>-1)goPage(curPage-1)}});
$('#lecSearch').addEventListener('input',renderLectures);

function renderWisdom(){
 var now=new Date();var day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);var w=WISDOM[day%WISDOM.length];
 $('#wisDate').textContent=now.toLocaleDateString(lang==='hi'?'hi-IN':'en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 $('#wisdomGrid').innerHTML=
 '<div class="wCard">'+sitePhotoBlock('lotus',lang==='hi'?'आज का श्लोक':'Shloka of the day')+'<span class="tag">'+(lang==='hi'?'आज का श्लोक':'Shloka of the day')+'</span><p class="dev">'+w.shloka+'</p><p>'+esc(lang==='hi'?w.hi:w.en)+'</p><p><b>'+(lang==='hi'?'आज का अभ्यास: ':'Today’s practice: ')+'</b>'+esc(L(w.lesson))+'</p></div>'+
 '<div class="wCard"><span class="tag">Bhagavad Gita</span><p class="dev">'+w.gita+'</p><p>'+esc(lang==='hi'?w.ghi:w.gen)+'</p></div>'+
 '<div class="wCard"><span class="tag">'+(lang==='hi'?'संस्कृत शब्द':'Sanskrit word')+'</span><p class="dev">'+w.word+'</p><p>'+esc(lang==='hi'?w.whi:w.wen)+'</p></div>'+visitProgressHTML();
}
var TABS=[['vedas',{en:'Vedas',hi:'वेद'}],['gita',{en:'Bhagavad Gita · 18 Chapters',hi:'भगवद्गीता · 18 अध्याय'}],['upanishads',{en:'Upanishads',hi:'उपनिषद'}],['puranas',{en:'Puranas & Itihasa',hi:'पुराण और इतिहास'}],['sanskrit',{en:'Sanskrit',hi:'संस्कृत'}],['darshana',{en:'Six Darshanas',hi:'छह दर्शन'}]];
var curTab='vedas',curCh=2;
function renderScriptures(){
 $('#scrTabs').innerHTML=TABS.map(function(x){return '<button class="tab'+(x[0]===curTab?' on':'')+'" onclick="setTab(\''+x[0]+'\')">'+esc(L(x[1]))+'</button>'}).join('');
 $$('.panel').forEach(function(p){p.classList.toggle('on',p.getAttribute('data-panel')===curTab)});
 $('#vedaGrid').innerHTML=VEDAS.map(function(v,i){var bid=['rigveda','yajurveda','samaveda','atharvaveda'][i];return card(v.g,esc(L(v.t)),esc(L(v.d)),"openBook('"+bid+"')",null)}).join('');
 $('#upaGrid').innerHTML=UPA.map(function(u,i){var bid=['up-isha','up-kena','up-katha','up-prashna','up-mundaka','up-mandukya','up-chandogya','up-brihadaranyaka','up-taittiriya','up-aitareya'][i];return card(u[0],esc(u[1]),esc(lang==='hi'?u[3]:u[2]),"openBook('"+bid+"')",null)}).join('');
 $('#purGrid').innerHTML=PUR.map(function(u,i){var bid=['ramayana','mahabharata','bhagavata','vishnu-purana','shiva-purana','devi-bhagavata'][i];return card(u[0],esc(lang==='hi'?u[2]:u[1]),esc(lang==='hi'?u[4]:u[3]),"openBook('"+bid+"')",null)}).join('');
 var DAR_BOOKS=['nyaya-sutras','vaisheshika-sutras','samkhya-karika','yoga-sutras','mimamsa-sutras','brahma-sutras'];
 $('#darGrid').innerHTML=DAR.map(function(u,i){var bk2=BOOKS.filter(function(x){return x.id===DAR_BOOKS[i]})[0];var hint=bk2?(' · '+(lang==='hi'?'ग्रन्थ खोलें':'Open the grantha')+': '+L(bk2.t)):'';return card(u[0],esc(lang==='hi'?u[2]:u[1]),esc((lang==='hi'?u[4]:u[3])+hint),"openBook('"+DAR_BOOKS[i]+"')",null)}).join('');
 $('#chGrid').innerHTML=CHAPTERS.map(function(c){return '<button class="chBtn'+(c[0]===curCh?' on':'')+'" onclick="setCh('+c[0]+')"><b>'+c[0]+'</b><span>'+esc(lang==='hi'?c[2]:c[1])+'</span></button>'}).join('');
 var c=CHAPTERS[curCh-1];
 $('#verseBox').innerHTML='<span class="tag">'+(lang==='hi'?'अध्याय ':'Chapter ')+c[0]+' · '+esc(lang==='hi'?c[2]:c[1])+' · '+(typeof GITA_COUNTS!=='undefined'?GITA_COUNTS[c[0]-1]:'')+' '+t('versesWord')+'</span><p class="dev">'+c[3]+'</p><p>'+esc(lang==='hi'?c[5]:c[4])+'</p><p style="color:#d8c5a3">'+esc(lang==='hi'?c[4]:c[5])+'</p><div class="btnRow"><button class="cta" onclick="openBook(\'gita\','+(c[0]-1)+')">📖 '+t('readCompleteChapter')+'</button></div>';
 renderVarna();
}
function setTab(x){curTab=x;renderScriptures()}
function setCh(n){curCh=n;renderScriptures()}
var VARNA=[['अ','a','अग्नि · fire'],['आ','ā','आत्मा · Self'],['इ','i','इन्द्र · Indra'],['ई','ī','ईश · Lord'],['उ','u','उपनिषद · Upanishad'],['ऊ','ū','ऊर्जा · energy'],['ऋ','ṛ','ऋषि · sage'],['ए','e','एक · one'],['ऐ','ai','ऐश्वर्य · glory'],['ओ','o','ओम् · Om'],['औ','au','औषधि · herb'],['क','ka','कमल · lotus'],['ख','kha','खग · bird'],['ग','ga','गंगा · Ganga'],['घ','gha','घट · pot'],['ङ','ṅa','अङ्ग · limb'],['च','ca','चन्द्र · moon'],['छ','cha','छाया · shade'],['ज','ja','जल · water'],['झ','jha','झरना · waterfall'],['ट','ṭa','टङ्क · chisel'],['ठ','ṭha','ठक्कुर · deity'],['ड','ḍa','डमरु · drum'],['ढ','ḍha','ढोल · drum'],['ण','ṇa','प्रणव · Om'],['त','ta','तत्त्व · truth'],['थ','tha','थल · place'],['द','da','दान · giving'],['ध','dha','धर्म · dharma'],['न','na','नदी · river'],['प','pa','पद्म · lotus'],['फ','pha','फल · fruit'],['ब','ba','ब्रह्म · Brahman'],['भ','bha','भक्ति · devotion'],['म','ma','मन · mind'],['य','ya','योग · yoga'],['र','ra','राम · Rama'],['ल','la','लोक · world'],['व','va','वेद · Veda'],['श','śa','शान्ति · peace'],['ष','ṣa','षट् · six'],['स','sa','सत्य · truth'],['ह','ha','हरि · Hari'],['क्ष','kṣa','क्षेत्र · field'],['त्र','tra','त्रि · three'],['ज्ञ','jña','ज्ञान · knowledge']];
var curVarna=45;
function renderVarna(){
 $('#varna').innerHTML=VARNA.map(function(v,i){return '<button class="'+(i===curVarna?'on':'')+'" onclick="setVarna('+i+')" aria-label="'+v[0]+' '+v[1]+'">'+v[0]+'</button>'}).join('');
 var v=VARNA[curVarna];
 $('#varnaBox').innerHTML='<p class="dev" style="font-size:2.6rem;margin:0">'+v[0]+' <span style="font-size:1.2rem;color:#f3d58b">/ '+v[1]+' /</span></p><p>'+esc(v[2])+'</p>';
}
function setVarna(i){curVarna=i;renderVarna()}
function renderAyurveda(){
 var doshas=[['वात','Vata','Movement — breath, circulation, thought. Balance with warmth, oil, routine.','गति — श्वास, परिसंचरण, विचार। गर्माहट, स्नेह और नियमितता से संतुलन।'],['पित्त','Pitta','Transformation — digestion, heat, drive. Balance with cooling, moderation.','रूपांतरण — पाचन, ऊष्मा, उत्साह। शीतलता और संयम से संतुलन।'],['कफ','Kapha','Structure — tissue, stability, calm. Balance with movement and lightness.','संरचना — धातु, स्थिरता, शांति। गति और हल्केपन से संतुलन।']];
 $('#doshaGrid').innerHTML=doshas.map(function(d){return card(d[0],d[1],esc(lang==='hi'?d[3]:d[2]))}).join('');
 renderHerbs();
}

var herbCat='all',herbDosha='all',herbPart='all',herbLetter='all',curHerb=null,herbList=[],herbLimit=24;
var HERB_CATS={
 medhya:{en:'Mind, sleep & rasayana',hi:'मन, निद्रा और रसायन'},
 digest:{en:'Digestion & spices',hi:'पाचन और मसाले'},
 resp:{en:'Breath, throat & seasonal',hi:'श्वास, कंठ और ऋतु-परिचर्या'},
 skin:{en:'Skin, hair & cleansing',hi:'त्वचा, केश और शुद्धि'},
 urinary:{en:'Urinary & metabolic traditions',hi:'मूत्र और चयापचय परंपरा'},
 women:{en:'Nourishment & women’s traditions',hi:'पोषण और स्त्री-परंपरा'},
 vata:{en:'Strength, heart, joints & Vata',hi:'बल, हृदय, जोड़ और वात'},
 food:{en:'Fruits, foods & kitchen aushadhi',hi:'फल, आहार और रसोई औषधि'},
 aroma:{en:'Aromatic, cooling & ritual',hi:'सुगंध, शीतलता और अनुष्ठान'},
 fever:{en:'Fever & bitter traditions',hi:'ज्वर और तिक्त परंपरा'},
 toxic:{en:'Classical toxic plants — POISONOUS',hi:'शास्त्रीय विषाक्त वनस्पतियाँ — विषाक्त'}
};
var HERB_PARTS={
 leaf:{en:'Leaf',hi:'पत्ता'},root:{en:'Root',hi:'जड़'},bark:{en:'Bark',hi:'छाल'},fruit:{en:'Fruit',hi:'फल'},
 seed:{en:'Seed',hi:'बीज'},flower:{en:'Flower',hi:'फूल'},whole:{en:'Whole plant',hi:'संपूर्ण पौधा'},
 rhizome:{en:'Rhizome',hi:'प्रकंद'},stem:{en:'Stem',hi:'तना'},heartwood:{en:'Heartwood',hi:'सार-काष्ठ'},
 tuber:{en:'Tuber',hi:'कंद-मूल'},resin:{en:'Resin',hi:'राल'},gum:{en:'Gum',hi:'गोंद'},latex:{en:'Latex',hi:'दुग्ध-रस'},
 bulb:{en:'Bulb',hi:'कंद'},pod:{en:'Pod',hi:'फली'},peel:{en:'Peel',hi:'छिलका'},gall:{en:'Gall',hi:'गॉल'},stamen:{en:'Stamen',hi:'पुंकेसर'}
};
var HERB_UI={
 en:{allCat:'All categories',allDosha:'All doshas',allPart:'All parts',all:'All',showing:'Showing',of:'of',plants:'aushadhis',open:'Open full entry →',poison:'⚠ POISONOUS',part:'Part traditionally used',doshaPac:'Traditionally pacifies',sanskrit:'Sanskrit name',hindi:'Hindi name',english:'English name',botanical:'Botanical name',family:'Family',category:'Category',trad:'Traditional / historical description',evidence:'Evidence note',evidenceText:'This is a historical and traditional description from Ayurvedic literature. It is not proof of efficacy and not a treatment claim; modern scientific evidence varies by plant, preparation and condition. This entry is for education only and is not medical advice or a substitute for professional care.',props:'Classical dravyaguna properties',rasa:'Rasa (taste)',guna:'Guna (qualities)',virya:'Virya (potency)',vipaka:'Vipaka (post-digestive effect)',dosha:'Dosha effect (traditional)',refs:'Classical / reference traditions',safety:'Before you use — safety',note:'Identification note',prev:'← Previous plant',next:'Next plant →',searchPh:'Tulsi, तुलसी, holy basil, Ocimum…',alpha:'Alphabetical index',toxicWarn:'⚠ POISONOUS PLANT — historical knowledge only. Do not eat, drink, apply or prepare this plant at home. No dosage or preparation is given. Keep away from children and animals; seek emergency care after exposure.',vata:'Vata',pitta:'Pitta',kapha:'Kapha',matching:'matching',showMore:'Show more aushadhis',showAll:'Show all',photos:'Photographs',noPhoto:'Photograph not yet available',noPhotoLong:'Photograph of this species is not yet available.',morePhotos:'more photos',enlarge:'Enlarge photograph',source:'Source',video:'Video',prevPhoto:'Previous photo',nextPhoto:'Next photo'},
 hi:{allCat:'सभी श्रेणियाँ',allDosha:'सभी दोष',allPart:'सभी भाग',all:'सभी',showing:'दिख रही हैं',of:'में से',plants:'औषधियाँ',open:'पूरा विवरण खोलें →',poison:'⚠ विषाक्त',part:'पारंपरिक प्रयुक्त भाग',doshaPac:'पारंपरिक रूप से शांत करता है',sanskrit:'संस्कृत नाम',hindi:'हिन्दी नाम',english:'अंग्रेज़ी नाम',botanical:'वनस्पति नाम',family:'कुल',category:'श्रेणी',trad:'पारंपरिक / ऐतिहासिक वर्णन',evidence:'प्रमाण-टिप्पणी',evidenceText:'यह आयुर्वेदिक साहित्य का ऐतिहासिक और पारंपरिक वर्णन है। यह प्रभावशीलता का प्रमाण या उपचार का दावा नहीं है; आधुनिक वैज्ञानिक प्रमाण वनस्पति, प्रयोग और स्थिति के अनुसार बदलते हैं। यह प्रविष्टि केवल शिक्षा के लिए है और चिकित्सा सलाह या व्यावसायिक चिकित्सा का विकल्प नहीं है।',props:'शास्त्रीय द्रव्यगुण',rasa:'रस',guna:'गुण',virya:'वीर्य',vipaka:'विपाक',dosha:'दोष-प्रभाव (पारंपरिक)',refs:'शास्त्रीय / संदर्भ परंपराएँ',safety:'उपयोग से पहले — सुरक्षा',note:'पहचान-टिप्पणी',prev:'← पिछली वनस्पति',next:'अगली वनस्पति →',searchPh:'तुलसी, Tulsi, holy basil, Ocimum…',alpha:'वर्णानुक्रम सूची',toxicWarn:'⚠ विषाक्त वनस्पति — केवल ऐतिहासिक ज्ञान। इस वनस्पति को घर पर खाएँ, पिएँ, लगाएँ या तैयार न करें। कोई मात्रा या तैयारी नहीं दी गई है। बच्चों और पशुओं से दूर रखें; संपर्क के बाद आपातकालीन चिकित्सा लें।',vata:'वात',pitta:'पित्त',kapha:'कफ',matching:'मेल खाती',showMore:'और औषधियाँ दिखाएँ',showAll:'सभी दिखाएँ',photos:'तस्वीरें',noPhoto:'तस्वीर अभी उपलब्ध नहीं',noPhotoLong:'इस प्रजाति की तस्वीर अभी उपलब्ध नहीं है।',morePhotos:'और तस्वीरें',enlarge:'तस्वीर बड़ी करें',source:'स्रोत',video:'वीडियो',prevPhoto:'पिछली तस्वीर',nextPhoto:'अगली तस्वीर'}
};
function hu(k){var u=dgUIT(HERB_UI.en[k]);if(u)return u;var d=HERB_UI[lang]||HERB_UI.en;return d[k]||HERB_UI.en[k]||k}

var HERB_PHOTOS={"Tulsi":[{"src":"/assets/img/bf2977ea9840d9c25a0c.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Ocimum tenuiflorum","hi":"Ocimum tenuiflorum"}},{"src":"/assets/img/51c91b47cc986b7e7120.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Ocimum_tenuiflorum_flowers.jpg","cap":{"en":"Flower — Ocimum tenuiflorum","hi":"पुष्प — Ocimum tenuiflorum"}},{"src":"/assets/img/f8599a841ee1045b4eb5.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:(Ocimum_tenuiflorum)_Holy_Tulasi_plant_at_Madhurawada_02.JPG","cap":{"en":"Plant — Ocimum tenuiflorum","hi":"पौधा — Ocimum tenuiflorum"}}],"Neem":[{"src":"/assets/img/eb0adf3e605823ca3b39.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Neem_(Azadirachta_indica)_in_Hyderabad_W_IMG_6976.jpg","cap":{"en":"Azadirachta indica","hi":"Azadirachta indica"}}],"Ashwagandha":[{"src":"/assets/img/161fa1e29593c48d775a.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Withania_somnifera_Witania_ospa%C5%82a_2021-08-08_01.jpg","cap":{"en":"Withania somnifera","hi":"Withania somnifera"}},{"src":"/assets/img/187964aca86d363a4a9c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Withania_somnifera_Witania_ospa%C5%82a_2021-08-08_03.jpg","cap":{"en":"Withania somnifera","hi":"Withania somnifera"}},{"src":"/assets/img/a6b0ab56d52b8386060b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Withania_somnifera-2-aruna_planta_medica-yercaud-saelm-India.JPG","cap":{"en":"Plant — Withania somnifera","hi":"पौधा — Withania somnifera"}}],"Brahmi":[{"src":"/assets/img/f2fbde2e6db8bb1aad9c.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Bacopa monnieri","hi":"Bacopa monnieri"}}],"Amalaki":[{"src":"/assets/img/e936977e0afff0116b85.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Phyllanthus_emblica_451947827.jpg","cap":{"en":"Phyllanthus emblica","hi":"Phyllanthus emblica"}}],"Guduchi":[{"src":"/assets/img/20f4e3bf8f2ad922cf20.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Tinospora_cordifolia.jpg","cap":{"en":"Tinospora cordifolia","hi":"Tinospora cordifolia"}}],"Shatavari":[{"src":"/assets/img/11da1c6deaabea1aefd0.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Asparagus_racemosus.JPG","cap":{"en":"Asparagus racemosus","hi":"Asparagus racemosus"}},{"src":"/assets/img/17fead5542a0960849ca.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Asparagus_racemosus_-_Satawari_flowers_-_at_Peravoor_2018_(13).jpg","cap":{"en":"Flower — Asparagus racemosus","hi":"पुष्प — Asparagus racemosus"}}],"Haritaki":[{"src":"/assets/img/ce404a7b3fd8dedfa6e3.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_chebula_-_South_China_Botanical_Garden_2013.11.02_11-06-49.jpg","cap":{"en":"Terminalia chebula","hi":"Terminalia chebula"}},{"src":"/assets/img/6dcce441e71cce43760e.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_chebula_-_South_China_Botanical_Garden_2013.11.02_11-07-25.jpg","cap":{"en":"Terminalia chebula","hi":"Terminalia chebula"}},{"src":"/assets/img/d27652f241ff0bd003ea.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_chebula_-_flowers.JPG","cap":{"en":"Flower — Terminalia chebula","hi":"पुष्प — Terminalia chebula"}}],"Bibhitaki":[{"src":"/assets/img/0cec17590144e3860c0f.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_bellirica_05.JPG","cap":{"en":"Terminalia bellirica","hi":"Terminalia bellirica"}},{"src":"/assets/img/f2c1ec4bd2d3e3789397.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_bellirica_-_%E0%B4%A4%E0%B4%BE%E0%B4%A8%E0%B5%8D%E0%B4%A8%E0%B4%BF_01.JPG","cap":{"en":"Terminalia bellirica","hi":"Terminalia bellirica"}},{"src":"/assets/img/30399fc7a7a8d7a116d7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_bellirica_(Bastard_myrobalan)_leaves_in_RDA,_Bogra_02.jpg","cap":{"en":"Leaves — Terminalia bellirica","hi":"पत्ते — Terminalia bellirica"}}],"Haridra":[{"src":"/assets/img/82f2973a344cb41bcbbd.webp","lic":"CC BY 3.0 us","page":"","cap":{"en":"Flower — Curcuma longa","hi":"पुष्प — Curcuma longa"}},{"src":"/assets/img/fe1f29f3b3963f074cd9.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Curcuma_longa.jpg","cap":{"en":"Curcuma longa","hi":"Curcuma longa"}}],"Shunthi / Ardraka":[{"src":"/assets/img/1013945f273af3f55148.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Zingiber_officinale_230935597.jpg","cap":{"en":"Zingiber officinale","hi":"Zingiber officinale"}}],"Pippali":[{"src":"/assets/img/56fe267f44bc1dfab0a3.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Bl%C3%A4tter_und_Fr%C3%BCchte_vom_Langen_Pfeffer,_Piper_Longum.jpg","cap":{"en":"Piper longum","hi":"Piper longum"}},{"src":"/assets/img/bbba5a3d4c4acd1db53c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Bl%C3%A4tter_und_Fr%C3%BCchte_von_Piper_Longum,_Langer_Pfeffer.jpg","cap":{"en":"Piper longum","hi":"Piper longum"}}],"Maricha":[{"src":"/assets/img/2e99aa26c8d2a1e4c303.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Piper_nigrum_dsc00198.jpg","cap":{"en":"Piper nigrum","hi":"Piper nigrum"}}],"Ela":[{"src":"/assets/img/d6af0c546b39349a4645.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Elettaria_cardamomum_flower_%26_fruit_in_Goa_W_IMG_2466.jpg","cap":{"en":"Flower — Elettaria cardamomum","hi":"पुष्प — Elettaria cardamomum"}},{"src":"/assets/img/56bd5ef85389a4fd624b.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Elettaria_cardamomum_in_Goa_W_IMG_2473.jpg","cap":{"en":"Elettaria cardamomum","hi":"Elettaria cardamomum"}},{"src":"/assets/img/bb86f59ea4bf18c2e206.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Elettaria_cardamomum_(Cardamon)_tree_in_RDA,_Bogra_02.jpg","cap":{"en":"Tree — Elettaria cardamomum","hi":"वृक्ष — Elettaria cardamomum"}}],"Lavanga":[{"src":"/assets/img/cbc5bd7cadf18a08e7c9.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Syzygium_aromaticum_on_tree.jpg","cap":{"en":"Tree — Syzygium aromaticum","hi":"वृक्ष — Syzygium aromaticum"}}],"Tvak":[{"src":"/assets/img/74b1c1254a51f528d73c.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Cinnamomum_verum_(Ceylon_cinnamon),_young_tree_with_glossy_leaves_and_reddish_new_growth_(SaatPilot).jpg","cap":{"en":"Leaves — Cinnamomum verum","hi":"पत्ते — Cinnamomum verum"}}],"Yashtimadhu":[{"src":"/assets/img/78dafaa4888c875c500d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Glycyrrhiza_glabra_Y01.jpg","cap":{"en":"Glycyrrhiza glabra","hi":"Glycyrrhiza glabra"}}],"Vacha":[{"src":"/assets/img/8401e46014153124600a.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Acorus_calamus1.jpg","cap":{"en":"Acorus calamus","hi":"Acorus calamus"}}],"Jatamansi":[{"src":"/assets/img/a3def680c03869316be4.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Cultivated_spikenard_Nardostachys_jatamansi_with_a_young_flowering_stem,_grown_outdoors_in_Yaroslavl_Oblast,_Russia.jpg","cap":{"en":"Flower — Nardostachys jatamansi","hi":"पुष्प — Nardostachys jatamansi"}},{"src":"/assets/img/51799285f921ef300f47.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Nardostachys_jatamansi_cultivated_in_Yaroslavl_Oblast,_Russia,_young_inflorescence_buds.jpg","cap":{"en":"Inflorescence — Nardostachys jatamansi","hi":"पुष्पक्रम — Nardostachys jatamansi"}}],"Shankhpushpi":[{"src":"/assets/img/2672729b12e5c368e651.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Convolvulus_prostratus_kz01.jpg","cap":{"en":"Convolvulus prostratus","hi":"Convolvulus prostratus"}}],"Mandukaparni":[{"src":"/assets/img/4d8b65d62a0c01518922.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Leaves_of_Centella_Asiatica_against_the_sky.jpg","cap":{"en":"Leaves — Centella asiatica","hi":"पत्ते — Centella asiatica"}},{"src":"/assets/img/79b6802e751752dc44f5.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Centella asiatica","hi":"Centella asiatica"}}],"Bala":[{"src":"/assets/img/0f09baa2f9023d0930ed.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Flickr_-_Jo%C3%A3o_de_Deus_Medeiros_-_Sida_cordifolia.jpg","cap":{"en":"Sida cordifolia","hi":"Sida cordifolia"}},{"src":"/assets/img/7718b0e7e2350930a12a.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Sida_cordifolia_(country_mallow,_bala),_flowers_(SaatPilot).jpg","cap":{"en":"Flower — Sida cordifolia","hi":"पुष्प — Sida cordifolia"}}],"Gokshura":[{"src":"/assets/img/39da814000bbd73fc131.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Tribulus_terrestris_growing_on_a_beach_(Philippines)_1.jpg","cap":{"en":"Tribulus terrestris","hi":"Tribulus terrestris"}},{"src":"/assets/img/04050af95fd72e30d3bf.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Tribulus_terrestris_growing_on_a_beach_(Philippines)_2.jpg","cap":{"en":"Tribulus terrestris","hi":"Tribulus terrestris"}}],"Punarnava":[{"src":"/assets/img/2f37d8fffba43497b376.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Boerhavia_diffusa_2.jpg","cap":{"en":"Boerhavia diffusa","hi":"Boerhavia diffusa"}}],"Varuna":[{"src":"/assets/img/4a2d1b87ab36a96cdecf.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Crateva_religiosa_1.jpg","cap":{"en":"Crateva religiosa","hi":"Crateva religiosa"}}],"Kanchanara":[{"src":"/assets/img/ba75b769ef20da29254c.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Bauhinia_variegata_flower.jpg","cap":{"en":"Flower — Bauhinia variegata","hi":"पुष्प — Bauhinia variegata"}},{"src":"/assets/img/b98fb373b98fc9b9319d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Bauhinia_variegata,_Parque_de_la_Alegr%C3%ADa,_M%C3%A1laga_(01).jpg","cap":{"en":"Bauhinia variegata","hi":"Bauhinia variegata"}}],"Shigru":[{"src":"/assets/img/f25316d1e5759fba14d4.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Flower_of_Moringa_oleifera.jpg","cap":{"en":"Flower — Moringa oleifera","hi":"पुष्प — Moringa oleifera"}},{"src":"/assets/img/227de41bbd9b4c3d3160.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Moringa_oleifera_Bangladesh.jpg","cap":{"en":"Moringa oleifera","hi":"Moringa oleifera"}}],"Khadira":[{"src":"/assets/img/58ebb2640dde3dedb711.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Acacia_catechu_01.JPG","cap":{"en":"Senegalia catechu","hi":"Senegalia catechu"}},{"src":"/assets/img/9391464be0fd55f1a71b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Acacia_catechu_-_%E0%B4%95%E0%B4%B0%E0%B4%BF%E0%B4%99%E0%B5%8D%E0%B4%99%E0%B4%BE%E0%B4%B2%E0%B4%BF_02.JPG","cap":{"en":"Senegalia catechu","hi":"Senegalia catechu"}},{"src":"/assets/img/4276ebbad89512cf3762.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Khair_(Acacia_catechu)_flowers_at_Hyderabad,_AP_W_IMG_7261.jpg","cap":{"en":"Flower — Senegalia catechu","hi":"पुष्प — Senegalia catechu"}}],"Arjuna":[{"src":"/assets/img/3f6ab5bc5ad954b3940b.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Terminalia_arjuna_W_IMG_2893.jpg","cap":{"en":"Terminalia arjuna","hi":"Terminalia arjuna"}},{"src":"/assets/img/3a0e6c224874d841b7b4.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Bark_of_Terminalia_arjuna.jpg","cap":{"en":"Bark — Terminalia arjuna","hi":"छाल — Terminalia arjuna"}}],"Ashoka":[{"src":"/assets/img/ead89bfd818e2863fc2d.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sita-Ashok_(Saraca_asoca)_flowers_in_Kolkata_W_IMG_4146.jpg","cap":{"en":"Flower — Saraca asoca","hi":"पुष्प — Saraca asoca"}},{"src":"/assets/img/b57dd3c1f79608e75ac7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sita-Ashok_(Saraca_asoca)_leaf_in_Kolkata_W_IMG_2268.jpg","cap":{"en":"Leaf — Saraca asoca","hi":"पत्ता — Saraca asoca"}}],"Lodhra":[{"src":"/assets/img/a0b8e1bac89c9864baf6.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Symplocos_Racemosa_01.JPG","cap":{"en":"Symplocos racemosa","hi":"Symplocos racemosa"}},{"src":"/assets/img/a192fb19671e65fba517.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Symplocos_Racemosa_02.JPG","cap":{"en":"Symplocos racemosa","hi":"Symplocos racemosa"}}],"Manjishtha":[{"src":"/assets/img/30ec112d58c7ee4cb2de.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Rubia_Cordifolia_07.JPG","cap":{"en":"Rubia cordifolia","hi":"Rubia cordifolia"}},{"src":"/assets/img/3c1c900396d50729d793.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Rubia_Cordifolia_13.JPG","cap":{"en":"Rubia cordifolia","hi":"Rubia cordifolia"}},{"src":"/assets/img/b68edf2cb4c6579566e1.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Rubia_cordifolia_-_Indian_Madder_leaves_at_Periya_2018_(2).jpg","cap":{"en":"Leaves — Rubia cordifolia","hi":"पत्ते — Rubia cordifolia"}}],"Sariva":[{"src":"/assets/img/d451089954956c48dd27.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Hemidesmus_indicus_01.JPG","cap":{"en":"Hemidesmus indicus","hi":"Hemidesmus indicus"}}],"Chandana":[{"src":"/assets/img/2822218002cbd6123864.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Santalum_album_-_Indian_Botanic_Garden_-_Howrah_2013-03-31_5745.JPG","cap":{"en":"Santalum album","hi":"Santalum album"}}],"Ushira":[{"src":"/assets/img/d7c777092de30d6ddad1.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Chrysopogon_zizanioides-seeding_habit-Kokomo_Haiku.jpg","cap":{"en":"Seeds — Chrysopogon zizanioides","hi":"बीज — Chrysopogon zizanioides"}},{"src":"/assets/img/6be27336c1d2e622f16d.webp","lic":"CC BY 3.0 us","page":"","cap":{"en":"Seeds — Chrysopogon zizanioides","hi":"बीज — Chrysopogon zizanioides"}},{"src":"/assets/img/3d7d430b809d260507f0.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Vetiveria_zizanioides-BSI-yercaud-salem-India.JPG","cap":{"en":"Chrysopogon zizanioides","hi":"Chrysopogon zizanioides"}}],"Musta":[{"src":"/assets/img/ab48e4da691d4b93a1cb.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Cyperus rotundus","hi":"Cyperus rotundus"}},{"src":"/assets/img/c2999da13b1233a28e59.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Cyperus rotundus","hi":"Cyperus rotundus"}},{"src":"/assets/img/83bb29e848b7ed29b7ed.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Nutgrass_Cyperus_rotundus_flower_head.jpg","cap":{"en":"Flower — Cyperus rotundus","hi":"पुष्प — Cyperus rotundus"}}],"Kutaja":[{"src":"/assets/img/4219f363931bf9863f99.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Holarrhena_antidysenterica_leaves.jpg","cap":{"en":"Leaves — Holarrhena pubescens","hi":"पत्ते — Holarrhena pubescens"}},{"src":"/assets/img/dc37fc538ffc56a100b1.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Holarrhena_pubescens_in_Ananthagiri,_AP_W2_IMG_9244.jpg","cap":{"en":"Holarrhena pubescens","hi":"Holarrhena pubescens"}},{"src":"/assets/img/466e7ebdb1eec608ab1b.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Holarrhena_pubescens_flowers_W_IMG_0292.jpg","cap":{"en":"Flower — Holarrhena pubescens","hi":"पुष्प — Holarrhena pubescens"}}],"Bilva":[{"src":"/assets/img/9675e54f0cfb45e175bf.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Aegle_marmelos_fruit_06.JPG","cap":{"en":"Fruit — Aegle marmelos","hi":"फल — Aegle marmelos"}},{"src":"/assets/img/d2e7e13be2a81e57c2a1.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Bael_(Aegle_marmelos)_tree_at_Narendrapur_W_IMG_4115.jpg","cap":{"en":"Tree — Aegle marmelos","hi":"वृक्ष — Aegle marmelos"}},{"src":"/assets/img/25113d5fc7eed3a096e8.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Aegle_marmelos_from_Thanjavur_district_JEG9956.jpg","cap":{"en":"Aegle marmelos","hi":"Aegle marmelos"}}],"Dadima":[{"src":"/assets/img/7fd83e81fd8468141348.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Punica_granatum_004.JPG","cap":{"en":"Punica granatum","hi":"Punica granatum"}}],"Draksha":[{"src":"/assets/img/b983961cb671c57dae3c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Vitis_vinifera_-_bud0.jpg","cap":{"en":"Vitis vinifera","hi":"Vitis vinifera"}}],"Eranda":[{"src":"/assets/img/5573ab038df11a18b00c.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Ricinus communis","hi":"Ricinus communis"}},{"src":"/assets/img/f9f6d544c58f261e0085.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Ricinus_communis-1%C2%BAs_estadios.jpg","cap":{"en":"Ricinus communis","hi":"Ricinus communis"}},{"src":"/assets/img/178d6093687bfe52f280.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Ricinus_communis_(castor_oil_plant)_at_Bandlaguda_002.JPG","cap":{"en":"Plant — Ricinus communis","hi":"पौधा — Ricinus communis"}}],"Bhringaraja":[{"src":"/assets/img/c9f0c857725fdffe4678.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Eclipta prostrata","hi":"Eclipta prostrata"}},{"src":"/assets/img/4b34f003aadcf5645e10.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Eclipta_alba_(Asteraceae)_01.jpg","cap":{"en":"Eclipta prostrata","hi":"Eclipta prostrata"}}],"Kumari":[{"src":"/assets/img/4e253d6dcc90f58c9fab.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Aloe vera","hi":"Aloe vera"}},{"src":"/assets/img/2cb3292307b03936b654.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:A_potted_aloe_vera_plant.jpg","cap":{"en":"Plant — Aloe vera","hi":"पौधा — Aloe vera"}}],"Guggulu":[{"src":"/assets/img/43e8f5e769102573d258.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Commiphora_wightii.jpg","cap":{"en":"Commiphora wightii","hi":"Commiphora wightii"}}],"Katuki":[{"src":"/assets/img/2a6e4cb55d4219a6bf2d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Picrorhiza_kurroa_kz01.jpg","cap":{"en":"Picrorhiza kurroa","hi":"Picrorhiza kurroa"}}],"Kiratatikta":[{"src":"/assets/img/35a3a355254ee70cc7ba.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Swertia_chirayita_-_Chirayita.,_%E0%B4%95%E0%B4%BF%E0%B4%B0%E0%B4%BF%E0%B4%AF%E0%B4%BE%E0%B4%A4%E0%B5%8D%E0%B4%A4%E0%B5%8D,%E0%B4%A8%E0%B4%BF%E0%B4%B2%E0%B4%B5%E0%B5%87%E0%B4%AA%E0%B5%8D%E0%B4%AA%E0%B5%8D._(38946007972).jpg","cap":{"en":"Swertia chirayita","hi":"Swertia chirayita"}}],"Kalmegha":[{"src":"/assets/img/551c1a4b83a2fb7e3e66.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Andrographis_paniculata_Plant.JPG","cap":{"en":"Plant — Andrographis paniculata","hi":"पौधा — Andrographis paniculata"}},{"src":"/assets/img/49c5a8de6091521cea96.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Andrographis_paniculata_001.JPG","cap":{"en":"Andrographis paniculata","hi":"Andrographis paniculata"}}],"Vasa":[{"src":"/assets/img/8ae46e429e16d2070df6.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Justicia_adhatoda_002.JPG","cap":{"en":"Justicia adhatoda","hi":"Justicia adhatoda"}},{"src":"/assets/img/db21f0f89764a9668075.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Justicia_adhatoda_001.JPG","cap":{"en":"Justicia adhatoda","hi":"Justicia adhatoda"}}],"Kantakari":[{"src":"/assets/img/706253e00b7458e4bca0.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Solanum_virginianum_._Solanaceae.jpg","cap":{"en":"Solanum virginianum","hi":"Solanum virginianum"}},{"src":"/assets/img/d9442dc2b1ff329f0e88.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:(Solanum_surattense)_Shrub_at_Kambalakonda_01.jpg","cap":{"en":"Solanum virginianum","hi":"Solanum virginianum"}},{"src":"/assets/img/e436155629c46218b935.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:The_flower_of_Solanum_surattense_in_Yunnan,_China.jpg","cap":{"en":"Flower — Solanum virginianum","hi":"पुष्प — Solanum virginianum"}}],"Brihati":[{"src":"/assets/img/a8f863e7191e841778dc.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Solanum_indicum_flower.jpg","cap":{"en":"Flower — Solanum indicum","hi":"पुष्प — Solanum indicum"}}],"Pushkarmula":[{"src":"/assets/img/967e96be3ef8c51e3b76.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Inula_racemosa.jpg","cap":{"en":"Inula racemosa","hi":"Inula racemosa"}},{"src":"/assets/img/e9e8030c9dea9cb6eaa2.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Inula_racemosa_-_Domies_Toen.jpg","cap":{"en":"Inula racemosa","hi":"Inula racemosa"}}],"Bharangi":[{"src":"/assets/img/b764c09a977ca93b68ba.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Clerodendrum_serratum_Rotheca_serrata_AJT_Johnsingh._DSCN5658.jpg","cap":{"en":"Rotheca serrata","hi":"Rotheca serrata"}},{"src":"/assets/img/28fe2025625b31e378dd.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Rotheca_serrata-_back_of_the_fallen_flower_W_IMG_1311.jpg","cap":{"en":"Flower — Rotheca serrata","hi":"पुष्प — Rotheca serrata"}}],"Nirgundi":[{"src":"/assets/img/8adab1af71fed644f5f8.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Vitex_negundo_leaves.jpg","cap":{"en":"Leaves — Vitex negundo","hi":"पत्ते — Vitex negundo"}}],"Devadaru":[{"src":"/assets/img/5805926555b2a50da2d2.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Cedrus_deodara_Manali_2.jpg","cap":{"en":"Cedrus deodara","hi":"Cedrus deodara"}},{"src":"/assets/img/a85ea0d7f5934e3d84bc.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Cedrus_deodara_Manali_3.jpg","cap":{"en":"Cedrus deodara","hi":"Cedrus deodara"}}],"Agnimantha":[{"src":"/assets/img/c647ec17c621facaaf24.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:A_field_of_Clerodendrum_phlomidis.JPG","cap":{"en":"Clerodendrum phlomidis","hi":"Clerodendrum phlomidis"}}],"Patala":[{"src":"/assets/img/e8d1737444ee60d39e8a.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Stereospermum_suaveolens.JPG","cap":{"en":"Stereospermum suaveolens","hi":"Stereospermum suaveolens"}}],"Gambhari":[{"src":"/assets/img/23b9304eb7995c8d2ee6.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gmelina_arborea_plant1.jpg","cap":{"en":"Plant — Gmelina arborea","hi":"पौधा — Gmelina arborea"}},{"src":"/assets/img/2ef6cf1127fdbf2cc475.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gmelina_arborea_2.jpg","cap":{"en":"Gmelina arborea","hi":"Gmelina arborea"}},{"src":"/assets/img/a13d7328c7b29969cb63.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gmelina_arborea_leaves_I_IMG_3458.jpg","cap":{"en":"Leaves — Gmelina arborea","hi":"पत्ते — Gmelina arborea"}}],"Shyonaka":[{"src":"/assets/img/c3bc31890f1d0fe9ddc1.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Oroxylum_indicum_leaves.jpg","cap":{"en":"Leaves — Oroxylum indicum","hi":"पत्ते — Oroxylum indicum"}},{"src":"/assets/img/0dec41a17d07006588f9.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Oroxylum_indicum_W2_IMG_3170.jpg","cap":{"en":"Oroxylum indicum","hi":"Oroxylum indicum"}}],"Shalaparni":[{"src":"/assets/img/10f1f0d5df5be095e5ff.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Desmodium_gangeticum_W2_IMG_2776.jpg","cap":{"en":"Desmodium gangeticum","hi":"Desmodium gangeticum"}}],"Prishniparni":[{"src":"/assets/img/d11ebb5ebe8340748747.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Uraria_picta_108395543.jpg","cap":{"en":"Uraria picta","hi":"Uraria picta"}}],"Atibala":[{"src":"/assets/img/f4609301e7bc4a607d91.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:%E0%AE%A4%E0%AF%81%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AE%BF%E0%AE%95%E0%AF%8D_%E0%AE%95%E0%AF%80%E0%AE%B0%E0%AF%88_2_(Abutilon_indicum).jpg","cap":{"en":"Abutilon indicum","hi":"Abutilon indicum"}},{"src":"/assets/img/c9e2e1c9c17d78e8cdc0.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Abutilon_indicum_(DITSL).JPG","cap":{"en":"Abutilon indicum","hi":"Abutilon indicum"}}],"Vidarikanda":[{"src":"/assets/img/2bd0989816db1c8e27ea.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Pueraria_tuberosa_(Roxb._ex_Willd.)_DC._(6926236863).jpg","cap":{"en":"Pueraria tuberosa","hi":"Pueraria tuberosa"}}],"Kapikacchu":[{"src":"/assets/img/d2722c67cd5902010650.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Mucuna_pruriens_monkey_tamarind_01.jpg","cap":{"en":"Mucuna pruriens","hi":"Mucuna pruriens"}},{"src":"/assets/img/cbcfd43ce346c5db1829.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Mucuna_pruriens_monkey_tamarind_03.jpg","cap":{"en":"Mucuna pruriens","hi":"Mucuna pruriens"}},{"src":"/assets/img/38de4ae7013b96edb95d.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Mucuna_pruriens_flower.jpg","cap":{"en":"Flower — Mucuna pruriens","hi":"पुष्प — Mucuna pruriens"}}],"Ashvattha":[{"src":"/assets/img/5654448531e8c5b916f7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Ficus_religiosa,_TamilNadu407.JPG","cap":{"en":"Ficus religiosa","hi":"Ficus religiosa"}}],"Nyagrodha":[{"src":"/assets/img/c3e4a86e6be60fe229e9.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Ficus_benghalensis_373777830.jpg","cap":{"en":"Ficus benghalensis","hi":"Ficus benghalensis"}},{"src":"/assets/img/529ed9c0717a2fa1e79b.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Ficus_benghalensis_373992706.jpg","cap":{"en":"Ficus benghalensis","hi":"Ficus benghalensis"}}],"Udumbara":[{"src":"/assets/img/67474eb16e375d38a896.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Ficus_racemosa_leaves.jpg","cap":{"en":"Leaves — Ficus racemosa","hi":"पत्ते — Ficus racemosa"}},{"src":"/assets/img/549f593818a1ecfcd677.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Ficus_racemosa_fructescence.jpg","cap":{"en":"Ficus racemosa","hi":"Ficus racemosa"}},{"src":"/assets/img/e34c52da03e19553261c.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Ficus_racemosa_leaves_and_fruits.jpg","cap":{"en":"Fruit — Ficus racemosa","hi":"फल — Ficus racemosa"}}],"Jambu":[{"src":"/assets/img/26183f15c2cf2c2c338f.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Syzygium_cumini_430613603.jpg","cap":{"en":"Syzygium cumini","hi":"Syzygium cumini"}},{"src":"/assets/img/d17ad5f0d6d8badd160b.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Syzygium_cumini_plant.jpg","cap":{"en":"Plant — Syzygium cumini","hi":"पौधा — Syzygium cumini"}}],"Amra":[{"src":"/assets/img/ec80a8166f5e67c645ee.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Mangifera_indica._Tropical_Brazil.JPG","cap":{"en":"Mangifera indica","hi":"Mangifera indica"}},{"src":"/assets/img/dd937f60de5c453db3e2.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Mangifera_indica_old.JPG","cap":{"en":"Mangifera indica","hi":"Mangifera indica"}},{"src":"/assets/img/122b4a4aec3dae94994e.webp","lic":"CC BY 3.0 us","page":"","cap":{"en":"Flower — Mangifera indica","hi":"पुष्प — Mangifera indica"}}],"Kapittha":[{"src":"/assets/img/76a23418b9c7341cf38f.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Limonia_acidissima_116485905.jpg","cap":{"en":"Limonia acidissima","hi":"Limonia acidissima"}}],"Bijapura":[{"src":"/assets/img/4799b9ac465e5bd70df3.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Trauttmansdorff_gardens_-_Citrus_medica_flowers.JPG","cap":{"en":"Flower — Citrus medica","hi":"पुष्प — Citrus medica"}}],"Narikela":[{"src":"/assets/img/7f969b2ff47d0aa397f2.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Cocos_nucifera_tree.loki.jpg","cap":{"en":"Tree — Cocos nucifera","hi":"वृक्ष — Cocos nucifera"}},{"src":"/assets/img/097aec2ee857f4393193.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Cocos_nucifera_Fruits_01.jpg","cap":{"en":"Fruit — Cocos nucifera","hi":"फल — Cocos nucifera"}}],"Kharjura":[{"src":"/assets/img/475577a013163c7993d1.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Phoenix_dactylifera0.jpg","cap":{"en":"Phoenix dactylifera","hi":"Phoenix dactylifera"}},{"src":"/assets/img/ed8a29d5d3ce62e5265f.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Phoenix_dactylifera2.jpg","cap":{"en":"Phoenix dactylifera","hi":"Phoenix dactylifera"}}],"Tila":[{"src":"/assets/img/778850de367c2cf15b50.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sesamum_indicum_1.jpg","cap":{"en":"Sesamum indicum","hi":"Sesamum indicum"}}],"Atasi":[{"src":"/assets/img/3ad1de21639ea69ce319.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Linum_usitatissimum_001.JPG","cap":{"en":"Linum usitatissimum","hi":"Linum usitatissimum"}}],"Methika":[{"src":"/assets/img/e7096478a5e8e2e6b024.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Trigonella_foenum-graecum_kz01.jpg","cap":{"en":"Trigonella foenum-graecum","hi":"Trigonella foenum-graecum"}},{"src":"/assets/img/e958ad42f9966273c633.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Trigonella_foenum-graecum_(fenugreek),_close-up_of_trifoliate_leaves_and_a_small_pale_yellow_flower_(SaatPilot).jpg","cap":{"en":"Flower — Trigonella foenum-graecum","hi":"पुष्प — Trigonella foenum-graecum"}}],"Yavani":[{"src":"/assets/img/f887d6c59d519897a65a.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Ajwain_(Trachyspermum_ammi).jpg","cap":{"en":"Trachyspermum ammi","hi":"Trachyspermum ammi"}}],"Jiraka":[{"src":"/assets/img/55f357b3562bcaae4909.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Cuminum_cyminum_(cumin),_close-up_of_small_white_flower_umbels_(SaatPilot).jpg","cap":{"en":"Flower — Cuminum cyminum","hi":"पुष्प — Cuminum cyminum"}},{"src":"/assets/img/7fcbbb72dce6ac4d438b.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Cuminum_cyminum_(cumin),_cumin_plants_with_finely_divided_leaves_and_small_white_umbels_(SaatPilot).jpg","cap":{"en":"Leaves — Cuminum cyminum","hi":"पत्ते — Cuminum cyminum"}}],"Dhanyaka":[{"src":"/assets/img/436395d801ec117c4e0d.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Coriandrum_sativum_003.JPG","cap":{"en":"Coriandrum sativum","hi":"Coriandrum sativum"}}],"Shatapushpa":[{"src":"/assets/img/e530143772c6183ee2a6.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Anethum graveolens","hi":"Anethum graveolens"}},{"src":"/assets/img/65282b5360f13135d236.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Anethum_graveolens_Ven.JPG","cap":{"en":"Anethum graveolens","hi":"Anethum graveolens"}}],"Mishreya":[{"src":"/assets/img/c99e720ea60510e08794.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Foeniculum_vulgare_FlowersCloseup_15July2009_ParqueNaturalLagunasdelaMata.jpg","cap":{"en":"Flower — Foeniculum vulgare","hi":"पुष्प — Foeniculum vulgare"}},{"src":"/assets/img/acc3240986c700a0da06.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Foeniculum_vulgare03.jpg","cap":{"en":"Foeniculum vulgare","hi":"Foeniculum vulgare"}}],"Hingu":[{"src":"/assets/img/31eec4097f40570a7f6a.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Ferula_assa-foetida_Zapaliczka_cuchn%C4%85ca_2020-07-31_01.jpg","cap":{"en":"Ferula assa-foetida","hi":"Ferula assa-foetida"}}],"Rasona":[{"src":"/assets/img/25a91df82b15f9b0a15c.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Allium_sativum_002.JPG","cap":{"en":"Allium sativum","hi":"Allium sativum"}}],"Palandu":[{"src":"/assets/img/0017553a97247ff84a75.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Allium_cepa,_Amol.jpg","cap":{"en":"Allium cepa","hi":"Allium cepa"}}],"Chavya":[{"src":"/assets/img/615a1def97b6d437fd29.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Piper_retrofractum.jpg","cap":{"en":"Piper retrofractum","hi":"Piper retrofractum"}},{"src":"/assets/img/44184e4b5f98e7862829.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Piper_retrofractum2.jpg","cap":{"en":"Piper retrofractum","hi":"Piper retrofractum"}}],"Kankola":[{"src":"/assets/img/c734223d772f76cf0014.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Piper_cubeba_muda.jpg","cap":{"en":"Piper cubeba","hi":"Piper cubeba"}},{"src":"/assets/img/6c0f15b0ad6151d7dbe2.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Piper_cubeba_003.jpg","cap":{"en":"Piper cubeba","hi":"Piper cubeba"}}],"Jatiphala":[{"src":"/assets/img/8098c1eefdd0c746be24.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Myristica_fragrans_at_Elmina_West_in_Seksyen_U15,_Shah_Alam_20231126_100924.jpg","cap":{"en":"Myristica fragrans","hi":"Myristica fragrans"}}],"Nagakeshara":[{"src":"/assets/img/6c1361b32d310161f4c5.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Mesua_ferrea_flower.jpg","cap":{"en":"Flower — Mesua ferrea","hi":"पुष्प — Mesua ferrea"}},{"src":"/assets/img/978d2468118f6ddc4bcf.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Mesua_ferrea_L._Karimun_Jawa_2.JPG","cap":{"en":"Mesua ferrea","hi":"Mesua ferrea"}},{"src":"/assets/img/807bee470ef393118c8c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Mesua_ferrea_fruit_Agumbe.jpg","cap":{"en":"Fruit — Mesua ferrea","hi":"फल — Mesua ferrea"}}],"Keshara":[{"src":"/assets/img/47375ca37ea7269680ed.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Crocus_sativus1.jpg","cap":{"en":"Crocus sativus","hi":"Crocus sativus"}}],"Agaru":[{"src":"/assets/img/689eb660ad6d81f54c0f.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Aquilaria_malaccensis-1-kerala-India.jpg","cap":{"en":"Aquilaria malaccensis","hi":"Aquilaria malaccensis"}}],"Durva":[{"src":"/assets/img/195cd501e325c4c13b70.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Cynodon dactylon","hi":"Cynodon dactylon"}}],"Kamala":[{"src":"/assets/img/bbfdd2c4443756bf4081.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera_RB2.JPG","cap":{"en":"Nelumbo nucifera","hi":"Nelumbo nucifera"}},{"src":"/assets/img/64df6acb33b6b1a89be7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Sacred_lotus_Nelumbo_nucifera.jpg","cap":{"en":"Nelumbo nucifera","hi":"Nelumbo nucifera"}},{"src":"/assets/img/2350563dfb245bc39ec0.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Libellulidae_Brachythemis_contaminata_on_Nelumbo_nucifera_leaf_with_water_drops,_in_a_pond.jpg","cap":{"en":"Leaf — Nelumbo nucifera","hi":"पत्ता — Nelumbo nucifera"}}],"Japa":[{"src":"/assets/img/45900ca6e9e26298b5b7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Cayena_(Hibiscus_rosa-sinensis),_Icod_de_los_Vinos,_Tenerife,_Espa%C3%B1a,_2012-12-13,_DD_01.jpg","cap":{"en":"Hibiscus rosa-sinensis","hi":"Hibiscus rosa-sinensis"}},{"src":"/assets/img/ed7016317e6c51d24f7b.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Hibiscus_rosa-sinensis_22.jpg","cap":{"en":"Hibiscus rosa-sinensis","hi":"Hibiscus rosa-sinensis"}},{"src":"/assets/img/31ba6f373f1445fc8930.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Hibiscus_rosa-sinensis_plant_1.jpg","cap":{"en":"Plant — Hibiscus rosa-sinensis","hi":"पौधा — Hibiscus rosa-sinensis"}}],"Shatapatrika":[{"src":"/assets/img/de44d5321f27d281fa2d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Rosa_%C3%97_centifolia_Ro%C5%BCa_stulistna_2019-05-29_01.jpg","cap":{"en":"Rosa × centifolia","hi":"Rosa × centifolia"}}],"Parijata":[{"src":"/assets/img/af3bf9a8f07165d2056c.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Nyctanthes_arbor-tristis_flower_bud,_Burdwan,_West_Bengal,_India_22_09_2012.jpg","cap":{"en":"Flower — Nyctanthes arbor-tristis","hi":"पुष्प — Nyctanthes arbor-tristis"}},{"src":"/assets/img/653bfc8a6ae7ed9b369e.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Nyctanthes_arbor-tristis_(Night_jasmine)_tree_in_RDA,_Bogra_02.jpg","cap":{"en":"Tree — Nyctanthes arbor-tristis","hi":"वृक्ष — Nyctanthes arbor-tristis"}}],"Madayantika":[{"src":"/assets/img/82dac5397e59d4f6a0e7.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Lawsonia_inermis_henna_Egyptian_privet_Vijayanrajapuram_02.jpg","cap":{"en":"Lawsonia inermis","hi":"Lawsonia inermis"}}],"Bakuchi":[{"src":"/assets/img/a5cecd0f8f55b759eabc.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Psoralea_corylifolia_-_Agri-Horticultural_Society_of_India_-_Alipore_-_Kolkata_2013-01-05_2280.JPG","cap":{"en":"Cullen corylifolium","hi":"Cullen corylifolium"}}],"Aragvadha":[{"src":"/assets/img/0ef28656632ebbca46ee.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:(Cassia_fistula)_flowers_at_IG_Zoo_park_03.jpg","cap":{"en":"Flower — Cassia fistula","hi":"पुष्प — Cassia fistula"}},{"src":"/assets/img/6862f54e54bbde00851a.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Cassia_fistula.jpg","cap":{"en":"Cassia fistula","hi":"Cassia fistula"}}],"Daruharidra":[{"src":"/assets/img/92792b063baf9c1ac430.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Berberis_aristata_fruit.jpg","cap":{"en":"Fruit — Berberis aristata","hi":"फल — Berberis aristata"}},{"src":"/assets/img/7ca5761b9f3329b77d70.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Berberis_aristata_(2558092247).jpg","cap":{"en":"Berberis aristata","hi":"Berberis aristata"}}],"Shirisha":[{"src":"/assets/img/db6c0e4cd20bf2597802.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Albizia lebbeck","hi":"Albizia lebbeck"}},{"src":"/assets/img/2727f3f330092bf8b637.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Albizia lebbeck","hi":"Albizia lebbeck"}},{"src":"/assets/img/3dab84837ed22ab9b9a7.webp","lic":"CC BY 3.0 us","page":"","cap":{"en":"Fruit — Albizia lebbeck","hi":"फल — Albizia lebbeck"}}],"Karanja":[{"src":"/assets/img/c1da8123e8cf943c4570.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Pongamia_Pinnata_01.jpg","cap":{"en":"Millettia pinnata","hi":"Millettia pinnata"}},{"src":"/assets/img/e37d7b3a3bbcf859b249.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Pongamia_Pinnata_02.jpg","cap":{"en":"Millettia pinnata","hi":"Millettia pinnata"}}],"Saptaparni":[{"src":"/assets/img/1082028f7663a4e5704b.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Alstonia_scholaris_-_bark_03.JPG","cap":{"en":"Bark — Alstonia scholaris","hi":"छाल — Alstonia scholaris"}},{"src":"/assets/img/082380c0cdb9beb674a3.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Alstonia_scholaris_03.JPG","cap":{"en":"Alstonia scholaris","hi":"Alstonia scholaris"}},{"src":"/assets/img/cccf5f0757631582e0f2.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Alstonia_scholaris_-_tree04.JPG","cap":{"en":"Tree — Alstonia scholaris","hi":"वृक्ष — Alstonia scholaris"}}],"Patha":[{"src":"/assets/img/de5964917735a01e47b6.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Cissampelos_pareira_fruits.JPG","cap":{"en":"Fruit — Cissampelos pareira","hi":"फल — Cissampelos pareira"}}],"Karavellaka":[{"src":"/assets/img/c37205e3f86fae619848.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Momordica charantia","hi":"Momordica charantia"}},{"src":"/assets/img/81bbf9d82ee5921d470c.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Momordica_charantia_(Bitter_melon)_seedlings.jpg","cap":{"en":"Seeds — Momordica charantia","hi":"बीज — Momordica charantia"}},{"src":"/assets/img/507b81aa3f5f10f007a9.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Momordica_charantia_(flower).jpg","cap":{"en":"Flower — Momordica charantia","hi":"पुष्प — Momordica charantia"}}],"Meshashringi":[{"src":"/assets/img/b889ac2e3e994717b1c7.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gymnema_sylvestre_beans.jpg","cap":{"en":"Gymnema sylvestre","hi":"Gymnema sylvestre"}},{"src":"/assets/img/1c1f052c792db7b91748.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gymnema_sylvestre_medicinal_herb_at_Kambalakonda_Visakhapatnam.JPG","cap":{"en":"Gymnema sylvestre","hi":"Gymnema sylvestre"}},{"src":"/assets/img/4b62ae80f49a518f7c58.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Gymnema_sylvestre_leaves_and_flowers.jpg","cap":{"en":"Flower — Gymnema sylvestre","hi":"पुष्प — Gymnema sylvestre"}}],"Asana / Vijayasara":[{"src":"/assets/img/ab57f3c1c2e6808cc3dd.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Malabar_kino_(Pterocarpus_marsupium).jpg","cap":{"en":"Pterocarpus marsupium","hi":"Pterocarpus marsupium"}}],"Babbul":[{"src":"/assets/img/bfbf93171d6746011903.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Babool_(Acacia_nilotica)_flowers_at_Hodal_W_IMG_1163.jpg","cap":{"en":"Flower — Vachellia nilotica","hi":"पुष्प — Vachellia nilotica"}},{"src":"/assets/img/1f1b3c0e3aa19f3b18a6.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Babool_(Acacia_nilotica)_flowers_at_Hodal_W_IMG_1248.jpg","cap":{"en":"Flower — Vachellia nilotica","hi":"पुष्प — Vachellia nilotica"}},{"src":"/assets/img/c98aa555474bc0cc81d7.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Vachellia_nilotica_or_Babul_Tree_Larval_Host_Plant_of_Azanus_ubaldus_%E2%80%93_Bright_Babul_Blue_,_Azanus_uranus_%E2%80%93_Dull_Babul_Blue_WLB_DSC_7118.jpg","cap":{"en":"Tree — Vachellia nilotica","hi":"वृक्ष — Vachellia nilotica"}}],"Shalmali":[{"src":"/assets/img/345eca8b4023654aff63.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Bombax_ceiba_356973928.jpg","cap":{"en":"Bombax ceiba","hi":"Bombax ceiba"}},{"src":"/assets/img/4234e526969152c8c934.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Bombax_ceiba_354528589.jpg","cap":{"en":"Bombax ceiba","hi":"Bombax ceiba"}}],"Palasha":[{"src":"/assets/img/7cb82b908c6e0ff13bdd.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Butea_monosperma_leaf.jpg","cap":{"en":"Leaf — Butea monosperma","hi":"पत्ता — Butea monosperma"}},{"src":"/assets/img/0134d901a334e852e3b8.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Butea_monosperma_plant._Yavatmal,_Maharashtra..JPG","cap":{"en":"Plant — Butea monosperma","hi":"पौधा — Butea monosperma"}},{"src":"/assets/img/3b13b112ded53459078a.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Butea_monosperma_flowers_DSC_3230.jpg","cap":{"en":"Flower — Butea monosperma","hi":"पुष्प — Butea monosperma"}}],"Dhataki":[{"src":"/assets/img/d1fee8d99c5c9ff4150f.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Woodfordia_fruticosa_flowers.jpg","cap":{"en":"Flower — Woodfordia fruticosa","hi":"पुष्प — Woodfordia fruticosa"}},{"src":"/assets/img/17f97cd9550d5c96c2b7.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Woodfordia_fruticosa1.jpg","cap":{"en":"Woodfordia fruticosa","hi":"Woodfordia fruticosa"}}],"Madhuka":[{"src":"/assets/img/0079edfce53c709c9a3e.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Leaves_of_Madhuca_longifolia,_Umaria_district,_MP,_India.jpg","cap":{"en":"Leaves — Madhuca longifolia","hi":"पत्ते — Madhuca longifolia"}},{"src":"/assets/img/7e6a80782e08f5c61ef6.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Bark_of_Madhuca_longifolia.jpg","cap":{"en":"Bark — Madhuca longifolia","hi":"छाल — Madhuca longifolia"}},{"src":"/assets/img/18cd0f9f5c57735a5230.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Madhuca_longifolia_var_latifolia_(Mahua)_W_IMG_0242.jpg","cap":{"en":"Madhuca longifolia","hi":"Madhuca longifolia"}}],"Talisha":[{"src":"/assets/img/191fa73757e30f3cadde.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Abies_spectabilis_Namche_Bazaar.jpg","cap":{"en":"Abies spectabilis","hi":"Abies spectabilis"}}],"Shati":[{"src":"/assets/img/2f4a1677a280614a10af.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Hedychium_spicatum_Ciaojiang_(15132392575).jpg","cap":{"en":"Hedychium spicatum","hi":"Hedychium spicatum"}}],"Kushtha":[{"src":"/assets/img/177ac85baf5a891cd2a5.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Saussurea_costus_(7838346788).jpg","cap":{"en":"Saussurea costus","hi":"Saussurea costus"}},{"src":"/assets/img/558c5ccaf267de5a7045.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Saussurea_costus_(7838353692).jpg","cap":{"en":"Saussurea costus","hi":"Saussurea costus"}}],"Tagara":[{"src":"/assets/img/0adef2b7764b0086dba0.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Valeriana_jatamansi_-_Chelsea_Physic_Garden_-_DSC02853.jpg","cap":{"en":"Valeriana jatamansi","hi":"Valeriana jatamansi"}}],"Jyotishmati":[{"src":"/assets/img/74f0b1a969f45d05f084.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Celastrus_paniculatus_06.JPG","cap":{"en":"Celastrus paniculatus","hi":"Celastrus paniculatus"}},{"src":"/assets/img/f2441e84c50fd5354e40.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Celastrus_paniculatus_22.JPG","cap":{"en":"Celastrus paniculatus","hi":"Celastrus paniculatus"}},{"src":"/assets/img/ff752559f3f3b38414e3.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Celastrus_paniculatus_leaves.jpg","cap":{"en":"Leaves — Celastrus paniculatus","hi":"पत्ते — Celastrus paniculatus"}}],"Sarpagandha":[{"src":"/assets/img/8cfef72a0183ef8eb5be.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Rauvolfia_serpentina_11.JPG","cap":{"en":"Rauvolfia serpentina","hi":"Rauvolfia serpentina"}},{"src":"/assets/img/8da5372bf2f27c6c69f2.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Rauvolfia_serpentina_04.jpg","cap":{"en":"Rauvolfia serpentina","hi":"Rauvolfia serpentina"}},{"src":"/assets/img/f64da591c9e3452b035c.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Rauvolfia_serpentina_(Indian_snakeroot),_close-up_of_small_white_flowers_with_red_stalks_and_a_black_berry_(SaatPilot).jpg","cap":{"en":"Flower — Rauvolfia serpentina","hi":"पुष्प — Rauvolfia serpentina"}}],"Aparajita":[{"src":"/assets/img/e62c05a69dd2f2bd857a.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Clitoria_ternatea.jpg","cap":{"en":"Clitoria ternatea","hi":"Clitoria ternatea"}},{"src":"/assets/img/f594eaa1de8bee5bf990.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Clitoria ternatea","hi":"Clitoria ternatea"}},{"src":"/assets/img/765e64bd54e65b4c11e3.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Clitoria_ternatea_flower_by_Dr._Raju_Kasambe_DSCN1517_(8).jpg","cap":{"en":"Flower — Clitoria ternatea","hi":"पुष्प — Clitoria ternatea"}}],"Kushmanda":[{"src":"/assets/img/e24bf875b655cd9df7f1.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Benincasa_hispida_kz01.jpg","cap":{"en":"Benincasa hispida","hi":"Benincasa hispida"}}],"Trivrit":[{"src":"/assets/img/35d9fed3f6fe1434fb34.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Operculina_turpethum_(Nisottar)_in_Kawal,_AP_W_IMG_2211.jpg","cap":{"en":"Operculina turpethum","hi":"Operculina turpethum"}}],"Apamarga":[{"src":"/assets/img/c3172377716d6d2418bf.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Achyranthes_aspera_at_Kadavoor.jpg","cap":{"en":"Achyranthes aspera","hi":"Achyranthes aspera"}},{"src":"/assets/img/0f2f6a7a7d3f054d9b65.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Achyranthes_aspera_kz1.jpg","cap":{"en":"Achyranthes aspera","hi":"Achyranthes aspera"}}],"Asthishrinkhala":[{"src":"/assets/img/125a763522fafd1b2ea7.webp","lic":"CC BY-SA 2.5","page":"https://commons.wikimedia.org/wiki/File:Cissus_quadrangularis_MS0938.jpg","cap":{"en":"Cissus quadrangularis","hi":"Cissus quadrangularis"}},{"src":"/assets/img/7bbc3b43c789d7275663.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Cissus_quadrangularis_at_GHS_Thachangad_01.jpg","cap":{"en":"Cissus quadrangularis","hi":"Cissus quadrangularis"}}],"Sahachara":[{"src":"/assets/img/6077e9b59719f40e5d53.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Barleria_prionitis_01.jpg","cap":{"en":"Barleria prionitis","hi":"Barleria prionitis"}},{"src":"/assets/img/4376849c06f536a9e588.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Barleria_prionitis_kz04.jpg","cap":{"en":"Barleria prionitis","hi":"Barleria prionitis"}},{"src":"/assets/img/819d301e8e487e189754.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Barleria_prionitis_(Porcupine_flower)_in_Hyderabad,_AP_W_IMG_9993.jpg","cap":{"en":"Flower — Barleria prionitis","hi":"पुष्प — Barleria prionitis"}}],"Pashanabheda":[{"src":"/assets/img/d2909b69d06832bfe3e5.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Bergenia_ciliata.JPG","cap":{"en":"Bergenia ciliata","hi":"Bergenia ciliata"}},{"src":"/assets/img/0bbc6e21a7de97d5758f.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Bergenia_ciliata_(Haw.)_Sternb._f._ligulata_(Yeo)_(Saxifragaceae)_plant.jpg","cap":{"en":"Plant — Bergenia ciliata","hi":"पौधा — Bergenia ciliata"}}],"Kulattha":[{"src":"/assets/img/28f1e670cfcecdef99c2.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:%E0%AE%95%E0%AF%8A%E0%AE%B3%E0%AF%8D%E0%AE%B3%E0%AF%81_1_(_Macrotyloma_uniflorum_).jpg","cap":{"en":"Macrotyloma uniflorum","hi":"Macrotyloma uniflorum"}},{"src":"/assets/img/8f193cbf9d9659f05ce1.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Macrotyloma_Uniflorum_young_plant_01.jpg","cap":{"en":"Plant — Macrotyloma uniflorum","hi":"पौधा — Macrotyloma uniflorum"}},{"src":"/assets/img/06eb0c444a22d6b198b4.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Macrotyloma_Uniflorum_fruit_01.jpg","cap":{"en":"Fruit — Macrotyloma uniflorum","hi":"फल — Macrotyloma uniflorum"}}],"Yava":[{"src":"/assets/img/ea2785f1f09cab65c98e.webp","lic":"Public domain","page":"https://commons.wikimedia.org/wiki/File:Escourgeon-Hordeum_vulgare_subsp._vulgare.jpg","cap":{"en":"Hordeum vulgare","hi":"Hordeum vulgare"}},{"src":"/assets/img/f3ef3726d1df8eb72fd6.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Barley_(Hordeum_vulgare)_-_United_States_National_Arboretum_-_24_May_2009.jpg","cap":{"en":"Hordeum vulgare","hi":"Hordeum vulgare"}}],"Ikshu":[{"src":"/assets/img/4daa5b8aa33b5b4519f7.webp","lic":"CC BY 3.0 us","page":"","cap":{"en":"Habit — Saccharum officinarum","hi":"स्वरूप — Saccharum officinarum"}}],"Shali":[{"src":"/assets/img/a67d2ded84227813fcbc.webp","lic":"CC BY 4.0","page":"https://commons.wikimedia.org/wiki/File:Kanchanaburi,_Thailand,_Asian_rice_(Oryza_sativa)_grass.jpg","cap":{"en":"Oryza sativa","hi":"Oryza sativa"}},{"src":"/assets/img/7321571ee2af426c4043.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Oryza_sativa_L.jpg","cap":{"en":"Oryza sativa","hi":"Oryza sativa"}},{"src":"/assets/img/ab9632a35d9270e0e197.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Oryza_sativa_(Asian_rice)-_Root.jpg","cap":{"en":"Root — Oryza sativa","hi":"जड़ — Oryza sativa"}}],"Mudga":[{"src":"/assets/img/b16a4b2f2db12818fa8d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Vigna_radiata_256733476.jpg","cap":{"en":"Vigna radiata","hi":"Vigna radiata"}}],"Masha":[{"src":"/assets/img/cc3febeac79b8f526cd8.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Vigna_mungo_var._mungo_(4663940080).jpg","cap":{"en":"Vigna mungo","hi":"Vigna mungo"}},{"src":"/assets/img/7a177f57ba7e6b543c5f.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Vigna_mungo.jpg","cap":{"en":"Vigna mungo","hi":"Vigna mungo"}}],"Vatsanabha":[{"src":"/assets/img/12521ccf28b3c46bdfc3.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Aconitum_ferox_in_Jardin_botanique_de_la_Charme.jpg","cap":{"en":"Aconitum ferox","hi":"Aconitum ferox"}}],"Bhallataka":[{"src":"/assets/img/ec9deab12ac8b6f8afca.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Semecarpus_anacardium_3.jpg","cap":{"en":"Semecarpus anacardium","hi":"Semecarpus anacardium"}}],"Dhatura":[{"src":"/assets/img/4601a71b54ea55ad1d31.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Datura_metel_(11984121745).jpg","cap":{"en":"Datura metel","hi":"Datura metel"}}],"Karavira":[{"src":"/assets/img/eefd93f8e69461f20c1d.webp","lic":"CC BY 2.5","page":"https://commons.wikimedia.org/wiki/File:Nerium_oleander_flowers_leaves.jpg","cap":{"en":"Flower — Nerium oleander","hi":"पुष्प — Nerium oleander"}},{"src":"/assets/img/32563af95cca71ad0885.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Nerium_oleander_pink.jpg","cap":{"en":"Nerium oleander","hi":"Nerium oleander"}}],"Gunja":[{"src":"/assets/img/f2ca6f44c450c8e84a3f.webp","lic":"CC BY 3.0","page":"","cap":{"en":"Abrus precatorius","hi":"Abrus precatorius"}},{"src":"/assets/img/25f8fd793b0c65ea3f60.webp","lic":"CC BY-SA 2.0","page":"https://commons.wikimedia.org/wiki/File:Mopane_(Colophospermum_mopane)_with_young_leaves_and_Lucky_Bean_Creeper_(Abrus_precatorius)_(11587248693).jpg","cap":{"en":"Leaves — Abrus precatorius","hi":"पत्ते — Abrus precatorius"}}],"Kupilu / Vishamushti":[{"src":"/assets/img/e7363dfdb9bd35be8d6d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Strychnos_nux-vomica_in_Kinnarsani_WS,_AP_W2_IMG_6021.jpg","cap":{"en":"Strychnos nux-vomica","hi":"Strychnos nux-vomica"}}],"Langali":[{"src":"/assets/img/c0dc74906f2492b4d81c.webp","lic":"CC BY 2.0","page":"https://commons.wikimedia.org/wiki/File:Gloriosa_superba_1.jpg","cap":{"en":"Gloriosa superba","hi":"Gloriosa superba"}},{"src":"/assets/img/d978644afd3dbff8b7d1.webp","lic":"CC BY 3.0","page":"https://commons.wikimedia.org/wiki/File:Gloriosa_superba_8962.jpg","cap":{"en":"Gloriosa superba","hi":"Gloriosa superba"}}],"Arka":[{"src":"/assets/img/937c899e4c938c25917d.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Fruit_vert_du_calotropis_procera_au_B%C3%A9nin2.jpg","cap":{"en":"Fruit — Calotropis procera","hi":"फल — Calotropis procera"}},{"src":"/assets/img/d67925f028becae2dd7a.webp","lic":"CC0","page":"https://commons.wikimedia.org/wiki/File:Algodon_de_seda_(Calotropis_procera).jpg","cap":{"en":"Calotropis procera","hi":"Calotropis procera"}}],"Jayapala":[{"src":"/assets/img/8ffd945b6e729843de3c.webp","lic":"CC BY-SA 4.0","page":"https://commons.wikimedia.org/wiki/File:Croton_tiglium_(99982).jpg","cap":{"en":"Croton tiglium","hi":"Croton tiglium"}}],"Snuhi":[{"src":"/assets/img/1a038fcdbdda96ce6927.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Euphorbia_neriifolia.jpg","cap":{"en":"Euphorbia neriifolia","hi":"Euphorbia neriifolia"}},{"src":"/assets/img/812fdf9c2ac53de28456.webp","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Euphorbia_neriifolia_Hong_Kong.jpg","cap":{"en":"Euphorbia neriifolia","hi":"Euphorbia neriifolia"}}]};
var HERB_VIDEOS={"Neem":{"title":"Azadirachta indica — neem tree (Kerala)","src":"https://upload.wikimedia.org/wikipedia/commons/transcoded/1/17/Azadirachta_indica.ogv/Azadirachta_indica.ogv.480p.vp9.webm","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Azadirachta_indica.ogv"},"Kumari":{"title":"Aloe Vera (Sabila)","src":"https://upload.wikimedia.org/wikipedia/commons/transcoded/3/30/Aloe_Vera_%28Sabila%29.webm/Aloe_Vera_%28Sabila%29.webm.480p.vp9.webm","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Aloe_Vera_(Sabila).webm"},"Mudga":{"title":"Mung bean germination — time-lapse over ~10 days","src":"https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Mung_bean_germination.ogv/Mung_bean_germination.ogv.480p.vp9.webm","lic":"CC BY-SA 3.0","page":"https://commons.wikimedia.org/wiki/File:Mung_bean_germination.ogv"}};
function herbPhotos(h){return HERB_PHOTOS[h.n]||[]}
function herbPhotoAlt(h){return h.n+' · '+h.sa+' — '+h.s}
function herbCardPhoto(h){
 var ps=herbPhotos(h);
 if(!ps.length)return '<span class="herbPhoto herbPlaceholder" role="img" aria-label="'+esc(herbPhotoAlt(h)+' — '+hu('noPhoto'))+'"><span class="dev" aria-hidden="true">'+esc(h.sa.charAt(0))+'</span><small>'+esc(hu('noPhoto'))+'</small></span>';
 var p=ps[0];
 return '<span class="herbPhoto"><img loading="lazy" decoding="async" src="'+p.src+'" alt="'+esc(herbPhotoAlt(h))+'" loading="lazy" decoding="async" width="640" height="480"></span>'
  +(ps.length>1?'<span class="herbCredit">+'+(ps.length-1)+' '+esc(hu('morePhotos'))+'</span>':'');
}
function herbGalleryHTML(h){
 var ps=herbPhotos(h),vid=HERB_VIDEOS[h.n];
 var html='<h4 class="serif" style="font-size:1.45rem;margin:20px 0 8px">'+esc(hu('photos'))+'</h4>';
 if(!ps.length){
  html+='<div class="herbPhoto herbPlaceholder herbPlaceholderBig" role="img" aria-label="'+esc(herbPhotoAlt(h)+' — '+hu('noPhoto'))+'"><span class="dev" aria-hidden="true">'+esc(h.sa.charAt(0))+'</span><small>'+esc(hu('noPhotoLong'))+'</small></div>';
 }else{
  html+='<div class="herbGallery">'+ps.map(function(p,i){
   return '<figure><button type="button" class="herbGalBtn" onclick="openHerbLightbox('+curHerb+','+i+')" aria-label="'+esc(hu('enlarge')+': '+herbPhotoAlt(h))+'"><img loading="lazy" decoding="async" src="'+p.src+'" alt="'+esc(herbPhotoAlt(h))+'" loading="lazy" decoding="async"></button>'
    +'<figcaption>'+esc(p.cap?L(p.cap):herbPhotoAlt(h))+'</figcaption></figure>';
  }).join('')+'</div>';
 }
 if(vid){
  html+='<div class="herbVideo"><p><b>▶ '+esc(hu('video'))+':</b> '+esc(vid.title)+'</p>'
   +'<video controls preload="none" playsinline src="'+vid.src+'" aria-label="'+esc(hu('video')+': '+herbPhotoAlt(h))+'"></video>'
   +'</div>';
 }
 return html;
}
var herbLbHerb=null,herbLbIdx=0;
function openHerbLightbox(hi,idx){
 herbLbHerb=hi;herbLbIdx=idx;renderHerbLightbox();
 $('#herbLightbox').classList.add('open');
 var x=$('#herbLightbox .closeX');if(x)x.focus();
}
function renderHerbLightbox(){
 var h=HERBS[herbLbHerb];if(!h)return;var ps=herbPhotos(h);if(!ps.length)return;
 if(herbLbIdx<0)herbLbIdx=ps.length-1;if(herbLbIdx>=ps.length)herbLbIdx=0;
 var p=ps[herbLbIdx];
 $('#herbLbIn').innerHTML='<button class="closeX" onclick="closeHerbLightbox()" aria-label="'+esc(t('close'))+'">✕</button>'
  +'<figure><img loading="lazy" decoding="async" src="'+p.src+'" alt="'+esc(herbPhotoAlt(h))+'">'
  +'<figcaption><b>'+esc(herbPhotoAlt(h))+'</b>'+(p.cap?'<br>'+esc(L(p.cap)):'')
  +'<br><span class="herbCredit">'+(herbLbIdx+1)+' / '+ps.length+'</span></figcaption></figure>'
  +(ps.length>1?'<div class="btnRow" style="justify-content:center"><button type="button" class="tab" onclick="herbLbStep(-1)">← '+esc(hu('prevPhoto'))+'</button><button type="button" class="tab" onclick="herbLbStep(1)">'+esc(hu('nextPhoto'))+' →</button></div>':'');
}
function herbLbStep(d){herbLbIdx+=d;renderHerbLightbox()}
function closeHerbLightbox(){$('#herbLightbox').classList.remove('open')}

function herbCatLabel(c){var d=HERB_CATS[c];return d?(lang==='hi'?d.hi:(dgUIT(d.en)||d.en)):c}
function herbPartLabel(p){var d=HERB_PARTS[p];return d?(lang==='hi'?d.hi:(dgUIT(d.en)||d.en)):p}
function herbPartsText(h){return h.parts.map(herbPartLabel).join(', ')}
function herbDoshaText(h){
 var names={V:hu('vata'),P:hu('pitta'),K:hu('kapha')};
 return h.dosha.split('').map(function(c){return names[c]||c}).join(' · ');
}
function herbHay(h){
 return (h.n+' '+h.sa+' '+h.hi+' '+h.en+' '+h.s+' '+h.fam+' '+herbCatLabel(h.cat)+' '+(HERB_CATS[h.cat]?HERB_CATS[h.cat].en+' '+HERB_CATS[h.cat].hi:'')+' '+h.parts.join(' ')+' '+h.parts.map(function(p){return HERB_PARTS[p]?HERB_PARTS[p].en+' '+HERB_PARTS[p].hi:''}).join(' ')+' '+h.rasa+' '+h.guna+' '+h.virya+' '+h.vipaka+' ayurveda herb aushadhi औषधि').toLowerCase();
}
function herbSorted(){return HERBS.map(function(h,i){return {h:h,i:i}}).sort(function(a,b){return a.h.n.localeCompare(b.h.n)})}
function renderHerbControls(){
 var catSel=$('#herbCat'),dosSel=$('#herbDosha'),partSel=$('#herbPart');
 if(!catSel)return;
 var cats=Object.keys(HERB_CATS).filter(function(c){return HERBS.some(function(h){return h.cat===c})});
 catSel.innerHTML='<option value="all">'+esc(hu('allCat'))+' ('+HERBS.length+')</option>'+cats.map(function(c){
  var n=HERBS.filter(function(h){return h.cat===c}).length;
  return '<option value="'+c+'">'+esc(herbCatLabel(c))+' ('+n+')</option>'}).join('');
 catSel.value=herbCat;
 dosSel.innerHTML='<option value="all">'+esc(hu('allDosha'))+'</option>'+[['V',hu('vata')],['P',hu('pitta')],['K',hu('kapha')]].map(function(d){
  var n=HERBS.filter(function(h){return h.dosha.indexOf(d[0])>-1}).length;
  return '<option value="'+d[0]+'">'+esc(d[1])+' ('+n+')</option>'}).join('');
 dosSel.value=herbDosha;
 var parts=Object.keys(HERB_PARTS).filter(function(p){return HERBS.some(function(h){return h.parts.indexOf(p)>-1})});
 partSel.innerHTML='<option value="all">'+esc(hu('allPart'))+'</option>'+parts.map(function(p){
  var n=HERBS.filter(function(h){return h.parts.indexOf(p)>-1}).length;
  return '<option value="'+p+'">'+esc(herbPartLabel(p))+' ('+n+')</option>'}).join('');
 partSel.value=herbPart;
 var letters={};HERBS.forEach(function(h){letters[h.n.charAt(0).toUpperCase()]=1});
 var alpha=$('#herbAlpha');alpha.setAttribute('aria-label',hu('alpha'));
 alpha.innerHTML='<button type="button" class="'+(herbLetter==='all'?'on':'')+'" aria-pressed="'+(herbLetter==='all')+'" onclick="setHerbLetter(\'all\')">'+esc(hu('all'))+'</button>'+
  Object.keys(letters).sort().map(function(l){return '<button type="button" class="'+(herbLetter===l?'on':'')+'" aria-pressed="'+(herbLetter===l)+'" onclick="setHerbLetter(\''+l+'\')">'+l+'</button>'}).join('');
 $('#herbSearch').placeholder=hu('searchPh');
}
function setHerbLetter(l){herbLetter=l;herbLimit=24;renderHerbs()}
function clearHerbFilters(){herbCat='all';herbDosha='all';herbPart='all';herbLetter='all';herbLimit=24;$('#herbSearch').value='';renderHerbs()}
function renderHerbs(){
 renderHerbControls();
 var q=($('#herbSearch').value||'').trim().toLowerCase();
 herbList=herbSorted().filter(function(x){
  var h=x.h;
  if(herbCat!=='all'&&h.cat!==herbCat)return false;
  if(herbDosha!=='all'&&h.dosha.indexOf(herbDosha)<0)return false;
  if(herbPart!=='all'&&h.parts.indexOf(herbPart)<0)return false;
  if(herbLetter!=='all'&&h.n.charAt(0).toUpperCase()!==herbLetter)return false;
  if(q&&herbHay(h).indexOf(q)<0)return false;
  return true;
 });
 var shown=Math.min(herbLimit,herbList.length);
 $('#herbCount').textContent='';
 var moreBtn=$('#herbMore');
 moreBtn.style.display=herbList.length>shown?'':'none';
 moreBtn.textContent=hu('showMore')+' ('+(herbList.length-shown)+' '+hu('plants')+')';
 $('#herbGrid').innerHTML=herbList.length?herbList.slice(0,shown).map(function(x){
  var h=x.h;
  return '<button type="button" class="card herbCard" onclick="openHerb('+x.i+')" aria-label="'+esc(h.n+' — '+hu('open'))+'">'
   +'<span class="herbTop"><span class="herbMono dev" aria-hidden="true">'+esc(h.sa.charAt(0))+'</span>'
   +(h.toxic?'<span class="herbBadge toxic">'+esc(hu('poison'))+'</span>':'<span class="herbBadge">'+esc(herbCatLabel(h.cat))+'</span>')+'</span>'
   +herbCardPhoto(h)
   +'<h3>'+esc(h.n)+' · <span class="dev">'+esc(h.sa)+'</span></h3>'
   +'<p class="bot">'+esc(h.s)+'</p>'
   +'<p class="herbMeta"><b>'+esc(h.hi)+'</b> · '+esc(h.en)+' · '+esc(h.fam)+'</p>'
   +'<p>'+esc(L(h.u))+'</p>'
   +'<p class="herbMeta"><b>'+esc(hu('part'))+':</b> '+esc(herbPartsText(h))+'<br><b>'+esc(hu('doshaPac'))+':</b> '+esc(herbDoshaText(h))+'</p>'
   +'<span class="herbOpen">'+esc(hu('open'))+'</span></button>';
 }).join(''):'<p>'+t('noResults')+'</p>';
 if(curHerb!==null)renderHerbDetail();
}
function renderHerbDetail(){
 var h=HERBS[curHerb];if(!h)return;
 var pos=-1;herbList.forEach(function(x,j){if(x.i===curHerb)pos=j});
 var list=pos>-1?herbList:herbSorted();
 if(pos<0)list.forEach(function(x,j){if(x.i===curHerb)pos=j});
 var prev=pos>0?list[pos-1].i:null,next=pos<list.length-1?list[pos+1].i:null;
 function cell(label,val){return '<div><small>'+esc(label)+'</small><b>'+esc(val)+'</b></div>'}
 $('#herbSheet').innerHTML='<button class="closeX" onclick="closeHerb()" aria-label="'+esc(t('close'))+'">✕</button>'
  +'<span class="tag" style="color:var(--saffron)">'+esc(herbCatLabel(h.cat))+' · '+(pos+1)+' / '+list.length+'</span>'
  +'<div class="herbDetailHead" style="margin-top:14px"><span class="herbMono dev" aria-hidden="true">'+esc(h.sa.charAt(0))+'</span><div>'
  +'<h3 style="margin:0">'+esc(h.n)+' · <span class="dev">'+esc(h.sa)+'</span></h3>'
  +'<p style="margin:6px 0 0"><i>'+esc(h.s)+'</i> · '+esc(h.fam)+'</p></div></div>'
  +(h.toxic?'<div class="herbWarnBox" role="alert">'+esc(hu('toxicWarn'))+'</div>':'')
  +herbGalleryHTML(h)
  +'<div class="herbNames">'
  +cell(hu('sanskrit'),h.n+' · '+h.sa)+cell(hu('hindi'),h.hi)+cell(hu('english'),h.en)
  +cell(hu('botanical'),h.s)+cell(hu('family'),h.fam)+cell(hu('category'),herbCatLabel(h.cat))
  +cell(hu('part'),herbPartsText(h))+cell(hu('dosha'),herbDoshaText(h))
  +'</div>'
  +'<h4 class="serif" style="font-size:1.45rem;margin:18px 0 6px">'+esc(hu('trad'))+'</h4><p>'+esc(L(h.u))+'</p>'
  +'<div class="herbEvidence"><b>'+esc(hu('evidence'))+':</b> '+esc(hu('evidenceText'))+'</div>'
  +'<h4 class="serif" style="font-size:1.45rem;margin:22px 0 6px">'+esc(hu('safety'))+'</h4>'
  +(h.toxic?'<div class="herbWarnBox" role="alert">'+esc(L(h.safe))+'</div>':'<div class="herbSafetyBox" role="note">'+esc(L(h.safe))+'</div>')
  +'<h4 class="serif" style="font-size:1.45rem;margin:22px 0 6px">'+esc(hu('props'))+'</h4>'
  +'<div class="propGrid">'+cell(hu('rasa'),h.rasa)+cell(hu('guna'),h.guna)+cell(hu('virya'),h.virya)+cell(hu('vipaka'),h.vipaka)+cell(hu('dosha'),herbDoshaText(h))+'</div>'
  +'<h4 class="serif" style="font-size:1.45rem;margin:18px 0 6px">'+esc(hu('refs'))+'</h4><p class="herbRefs">'+esc(h.refs.join(' · '))+'</p>'
  +(L(h.note)?'<h4 class="serif" style="font-size:1.45rem;margin:18px 0 6px">'+esc(hu('note'))+'</h4><p>'+esc(L(h.note))+'</p>':'')
  +'<div class="btnRow" style="margin-top:18px"><button type="button" class="tab" aria-pressed="'+!!favHerbs[curHerb]+'" onclick="toggleFavHerb('+curHerb+')">'+esc(favHerbs[curHerb]?eg('faved'):eg('fav'))+'</button><button type="button" class="tab" onclick="copyHerb('+curHerb+',this)">'+esc(eg('copy'))+'</button></div>'
  +relatedHerbsHTML(h)
  +'<div class="btnRow" style="margin-top:22px">'
  +(prev!==null?'<button type="button" class="tab" onclick="openHerb('+prev+')">'+esc(hu('prev'))+'</button>':'')
  +(next!==null?'<button type="button" class="tab" onclick="openHerb('+next+')">'+esc(hu('next'))+'</button>':'')
  +'</div>';
 $('#herbSheet').scrollTop=0;
}
function openHerb(i){
 if(!HERBS[i])return;
 visitHerbs[i]=1;curHerb=i;renderHerbDetail();
 $('#herbReader').classList.add('open');document.body.style.overflow='hidden';
 var x=$('#herbSheet .closeX');if(x)x.focus();
}
function closeHerb(){$('#herbReader').classList.remove('open');document.body.style.overflow='';curHerb=null}
$('#herbSearch').addEventListener('input',function(){herbLimit=24;renderHerbs()});
$('#herbCat').addEventListener('change',function(){herbCat=this.value;herbLimit=24;renderHerbs()});
$('#herbDosha').addEventListener('change',function(){herbDosha=this.value;herbLimit=24;renderHerbs()});
$('#herbPart').addEventListener('change',function(){herbPart=this.value;herbLimit=24;renderHerbs()});
$('#herbClear').addEventListener('click',clearHerbFilters);
$('#herbMore').addEventListener('click',function(){herbLimit+=48;renderHerbs()});
$('#herbReader').addEventListener('click',function(e){if(e.target===this)closeHerb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if($('#herbLightbox').classList.contains('open'))closeHerbLightbox();else if(curHerb!==null)closeHerb()}else if($('#herbLightbox').classList.contains('open')){if(e.key==='ArrowRight')herbLbStep(1);if(e.key==='ArrowLeft')herbLbStep(-1)}});
$('#herbLightbox').addEventListener('click',function(e){if(e.target===this)closeHerbLightbox()});
function renderRest(){
 $('#limbGrid').innerHTML=LIMBS.map(function(l,i){return card(l[0],esc(l[1]),esc(lang==='hi'?l[3]:l[2]),null,null)}).join('');
 var KALA_PHOTOS=["none","veena","ghungroo","miniature","none","rangoli","garden","none","none","none","none","garland","attar","textile","none","perfume-flower","temple","brass","carpentry","pottery","kalamkari","none","none","none","none","none","none","none","none","none","none","none","chess","none","none","garden","herb-garden","elephant","antique-map","none","garden","banyan","forge","mining","gemstones","none","calligraphy","none","none","manuscript","mortar","armillary","none","thali","pickle","loom","sewing","none","sword","none","stepwell","none","none","none"];
 $('#kalaGrid').innerHTML=KALAS.map(function(k,i){var ph=sitePhotoBlock(KALA_PHOTOS[i],k,'small');return '<div class="kala">'+(ph||'<span class="kalaTile" aria-hidden="true">'+(i+1)+'</span>')+'<b>'+(i+1)+'</b>'+esc(k)+'</div>'}).join('');
 $('#timeline').innerHTML=TIMELINE.map(function(x,i){return '<div>'+sitePhotoBlock(['sunrise','yoga-mat','rigveda','nalanda','garden','kalamkari','banyan','diya'][i],lang==='hi'?x[2]:x[1])+'<b>'+x[0]+'</b><h3>'+esc(lang==='hi'?x[2]:x[1])+'</h3><p>'+esc(lang==='hi'?x[4]:x[3])+'</p></div>'}).join('');
 renderLibrary();
 $('#pathGrid').innerHTML=PATHS.map(function(p){return '<div class="card"><h3>'+esc(L(p.t))+'</h3><p>'+esc(L(p.d))+'</p><ul>'+L(p.steps).map(function(s){return '<li style="margin:6px 0;line-height:1.55">'+esc(s)+'</li>'}).join('')+'</ul><a class="cta" href="#lectures">'+t('watch')+'</a></div>'}).join('');
 renderQuiz();
}
function renderLibrary(){
 var q=($('#libSearch').value||'').toLowerCase();
 var list=LIBRARY.filter(function(b){return !q||(b.t.en+' '+b.t.hi+' '+b.c+' '+b.d.en).toLowerCase().indexOf(q)>-1});
 var bids=['gita','rigveda','up-isha','charaka','sushruta','yoga-sutras','hatha-pradipika','ashtadhyayi','mahabharata','ramayana','arthashastra','natya-shastra','subhashita'];
 $('#libGrid').innerHTML=list.length?list.map(function(b){var bid=bids[LIBRARY.indexOf(b)];var bk2=BOOKS.filter(function(x){return x.id===bid})[0]||{glyph:'ॐ',color:'#173D2C',dev:''};return '<button class="card" style="text-align:left;color:var(--ink);width:100%" onclick="openBook(\''+bid+'\')"><span class="libCover" style="display:flex;background:linear-gradient(160deg,'+bk2.color+','+bk2.color+'cc 55%,#0d281c)"><span class="g">'+bk2.glyph+'</span><span><span class="t" style="display:block">'+esc(L(b.t))+'</span><span class="d">'+esc(bk2.dev)+'</span></span></span><span class="tag" style="color:var(--saffron)">'+esc(b.c)+'</span><p>'+esc(L(b.d))+'</p><p style="color:var(--saffron);font-weight:700">'+t('openBook')+' →</p></button>'}).join(''):'<p>'+t('noResults')+'</p>';
}
$('#libSearch').addEventListener('input',renderLibrary);
$('#bookSearch').addEventListener('input',renderBooks);
var quizAns={};
function renderQuiz(){
 $('#quiz').innerHTML=QUIZ.map(function(q,qi){return '<div style="margin:18px 0"><b>'+(qi+1)+'. '+esc(L(q.q))+'</b>'+q.o.map(function(o,oi){var cls='quizOpt';if(quizAns[qi]!==undefined){if(oi===q.a)cls+=' right';else if(oi===quizAns[qi])cls+=' wrong'}return '<button class="'+cls+'" onclick="answerQuiz('+qi+','+oi+')">'+esc(L(o))+'</button>'}).join('')+'</div>'}).join('');
 var answered=Object.keys(quizAns).length;
 if(answered){var score=QUIZ.filter(function(q,i){return quizAns[i]===q.a}).length;$('#quizScore').innerHTML=esc((lang==='hi'?'अंक: ':'Score: ')+score+' / '+QUIZ.length+(answered<QUIZ.length?'':' ✓'))+(answered>=QUIZ.length?' <button type="button" class="tab" onclick="copyText(\'The Divine Gurukul quiz: '+score+'/'+QUIZ.length+'\',this)">'+esc(eg('quizResult'))+'</button>':'')}else $('#quizScore').textContent='';
}
function answerQuiz(qi,oi){quizAns[qi]=oi;renderQuiz()}

var timerSec=300,timerInt=null;
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
$$('[data-min]').forEach(function(b){b.addEventListener('click',function(){clearInterval(timerInt);timerInt=null;timerSec=+b.getAttribute('data-min')*60;$('#timerTime').textContent=fmt(timerSec);$('#timerBtn').textContent='▶ '+(lang==='hi'?'शुरू करें':'Start')})});
$('#timerBtn').addEventListener('click',function(){
 if(timerInt){clearInterval(timerInt);timerInt=null;this.textContent='▶ '+(lang==='hi'?'जारी रखें':'Resume');return}
 this.textContent='⏸ '+(lang==='hi'?'रोकें':'Pause');
 var btn=this;timerInt=setInterval(function(){timerSec--;if(timerSec<=0){timerSec=0;clearInterval(timerInt);timerInt=null;btn.textContent='✓ '+(lang==='hi'?'पूर्ण':'Complete')} $('#timerTime').textContent=fmt(timerSec)},1000);
});
var breathInt=null,breathStep=0;
$('#breathBtn').addEventListener('click',function(){
 if(breathInt){clearInterval(breathInt);breathInt=null;$('#breath').textContent=lang==='hi'?'तैयार':'Ready';$('#breath').style.transform='scale(1)';this.textContent='▶ '+(lang==='hi'?'श्वास शुरू करें':'Begin breathing');return}
 this.textContent='⏸ '+(lang==='hi'?'रोकें':'Stop');
 var phases=lang==='hi'?['श्वास लें','रोकें','छोड़ें','रोकें']:['Inhale','Hold','Exhale','Hold'];
 var run=function(){var p=breathStep%4;$('#breath').textContent=phases[p];$('#breath').style.transform=(p===0||p===1)?'scale(1.35)':'scale(1)';breathStep++};
 run();breathInt=setInterval(run,4000);
});

var LANGS=[['en','English'],['hi','हिन्दी'],['sa','संस्कृतम्'],['mr','मराठी'],['bn','বাংলা'],['ta','தமிழ்'],['te','తెలుగు'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['pa','ਪੰਜਾਬੀ']];
function applyLang(code){
 lang=code;document.documentElement.lang=code;$('#langSel').value=code;
 $$('[data-i18n]').forEach(function(el){el.textContent=t(el.getAttribute('data-i18n'))});
 $('#lecSearch').placeholder=t('searchLec');
 $('#langGrid').innerHTML=LANGS.map(function(l){return '<button class="'+(l[0]===lang?'on':'')+'" onclick="applyLang(\''+l[0]+'\')">'+l[1]+'</button>'}).join('')+'<p style="color:#d8c5a3;font-size:.82rem;line-height:1.55;margin:10px 2px 0">'+t('langNote')+'</p>';
 renderBillboard();renderLectures();renderBooks();renderWisdom();renderScriptures();renderAyurveda();renderRest();if(typeof renderStore==='function'){renderStore();renderLearnAll()}
 if(curLec)openLecture(curLec,true);if(curBook)renderBookReader();$('#bookSearch').placeholder=t('searchBooks');
}
$('#langSel').addEventListener('change',function(){applyLang(this.value)});
$('#burger').addEventListener('click',function(){$('#mobileMenu').classList.toggle('open')});
$$('#mobileMenu a').forEach(function(a){a.addEventListener('click',function(){$('#mobileMenu').classList.remove('open')})});

(function(){var d=$('#dust'),html='';for(var i=0;i<36;i++){html+='<i style="left:'+(Math.random()*100)+'%;top:'+(35+Math.random()*60)+'%;animation-delay:'+(Math.random()*9)+'s;animation-duration:'+(7+Math.random()*7)+'s"></i>'}d.innerHTML=html})();
applyLang('en');restartBB();
