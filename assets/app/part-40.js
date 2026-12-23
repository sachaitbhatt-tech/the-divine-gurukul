/* z179 Course lecture: Start Lecture opens lesson + narration.
   z198: Previous Lesson beside Next (playlist prev/next, YouTube-style);
   honest Stop label — tapping again stops narration, it does not pause
   mid-sentence, so the button and note now say so plainly.
   z201: optional "Next lesson automatically" (YouTube-style autoplay
   toggle, off by default, remembered on this device). A manual Stop
   never advances; only a lesson that finishes by itself hands over.
   z204: Stop remembers the sentence on this device and Resume picks
   up there (audiobook-style place memory). A lesson that finishes by
   itself clears its place; Previous/Next deliberately start afresh.
   z207: when a saved place exists, a quiet "Start from beginning"
   sits beside Resume (audiobook chapter-restart pattern), so a
   lesson can be heard again from its first sentence without first
   finishing it. It clears the saved place and starts afresh; it
   never appears when there is nothing to restart from.
   z210: quiet "Previous sentence" (podcast skip-back pattern) —
   while listening, or beside Resume when a place is saved, it
   repeats the sentence before the current one, so a half-heard
   line is one tap away instead of a full restart. It never
   appears at the first sentence, and a manual jump never
   triggers the auto-next handover.
   z213: quiet "Next sentence" beside it (skip-forward pair, as in
   audiobook players) — while listening, or beside Resume when a
   place is saved, it moves one sentence ahead, so a known line
   can be passed without stopping the lesson. It never appears
   at the last sentence, and a manual jump never triggers the
   auto-next handover.
   z217: quiet "Repeat this sentence" between Previous and Next,
   shown only while listening (beside Resume it would only repeat
   Resume itself) — language players let a learner hear the current
   line again in full; a manual repeat never triggers auto-next.
   z220: quiet "Last sentence" after Next sentence — readers and
   audiobook players offer an End jump beside small sentence steps,
   so the closing line of a lesson is one tap away instead of many
   Next taps. Hidden when Next sentence already lands on the last
   line, and a manual jump never triggers the auto-next handover.
   z223: quiet "First sentence" before Previous sentence, shown
   only while listening (beside Resume, Start from beginning
   already does this) and only when Previous would not already
   land on the opening line — readers pair a Home jump with the
   End jump, so a lesson's opening line is one tap away mid-listen
   without stopping first. A manual jump never triggers auto-next.
   z226: quiet "Sleep timer" (audiobook pattern, Audible / Play
   Books) — Off, 5, 10, 15, 30, 45 or 60 minutes, one stretch at
   a time. When the chosen time ends, narration stops like a
   manual Stop: the sentence place stays saved for Resume and the
   auto-next handover never fires. The deadline survives sentence
   jumps and an auto-next lesson, so the chosen listening time is
   honoured as one stretch; setting Off cancels it at once, and
   after it ends the timer returns to Off, so Resume never starts
   a fresh countdown the listener did not ask for.
   z229: quiet "Repeat this lesson" toggle (language-player
   repeat-one pattern) — off by default, remembered on this
   device. Only a lesson that finishes by itself starts again
   from its first sentence; a manual Stop and a sleep-timer
   stop never repeat it. When both this and "Next lesson
   automatically" are on, repeating this lesson comes first,
   so a lesson being practised is never left behind.
   z232: Sleep timer gains "End of lesson" (Audible / Play Books
   "End of chapter" pattern) beside the fixed minutes — the
   lesson finishes in full, then narration stops: Repeat this
   lesson and Next lesson automatically both stay quiet that
   once, and the timer returns to Off. A manual Stop keeps it
   armed for Resume, so the same lesson still ends the stretch.
   z235: a fixed-minute sleep timer now quietly shows the time
   left beside the select (audiobook countdown pattern) — the
   chosen minutes alone never said how much of the stretch
   remained. It counts the same wall-clock deadline the timer
   already honours, disappears for Off and End of lesson, and
   adds no new control.
   z238: a quiet "+5 min" beside the time left (Audible extend
   pattern) — shown only while a fixed-minute timer is counting,
   it adds five minutes to the same deadline, so a listener who
   is still awake need not reset the whole timer and lose the
   stretch already heard. Off and End of lesson never show it.
   z247: quiet "Sentence X of Y" position in the lesson bar
   (Audible chapter-progress pattern) — while listening, or
   beside Resume when a place is saved, it says where in the
   lesson the voice is, so the remaining stretch is never a
   guess. It is position only, never a score or statistic,
   and it stays hidden before the first sentence.
   z250: the same pill quietly adds "about … left" (audiobook
   time-left pattern, Audible / Libby) — estimated from the
   lesson text still to be spoken at the chosen speed, so a
   listener can tell whether this lesson fits the time they
   have. It always says "about": device voices differ, so it
   is an honest estimate, never a promise, and it adds no
   new control.
   z253: quiet read-along caption under the lesson bar
   (Kindle/Audible immersion-reading pattern) — while
   listening, the sentence being spoken is shown in full,
   so eyes can follow the voice and a half-heard line is
   never lost. It shows only when the lesson text splits
   into exactly the sentences the voice is speaking, so
   the caption can never claim a line the voice is not on;
   it adds no control and touches no saved data.
   z256: quiet "Save this sentence" while listening (Audible
   clip/bookmark pattern) — one saved sentence per lesson on
   this device, so a line worth revisiting is not lost when
   narration moves on. Beside Resume it becomes "Hear saved
   sentence" and starts narration from that sentence; saving
   again replaces it. It never interrupts the voice. */
(function(){
"use strict";
function hi(){try{return typeof lang!=='undefined'&&lang==='hi'}catch(e){return false}}
function T(en,hn){return hi()?hn:en}
var GURU={sanskrit:'sanskrit',gita:'gita',veda:'vedas',upanishad:'upanishads',darshana:'upanishads',ayurveda:'ayurveda',aushadhi:'ayurveda',yoga:'yoga',purana:'puranas',katha:'puranas',kala:'kalas',pathshala:'pathshala',children:'pathshala'};
function guruFor(c){var s=((c.id||'')+' '+(c.cat||'')+' '+JSON.stringify(c.title||'')).toLowerCase();
 for(var k in GURU)if(s.indexOf(k)>-1)return GURU[k];return 'pathshala'}
/* professional wording: no Free preview / sample course */
function cleanWording(root){
 (root||document).querySelectorAll('span,b,em').forEach(function(el){
  if((el.textContent||'').trim()==='FREE')el.style.display='none';
 });
 var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT);
 var n;while(n=w.nextNode()){
  if(/Free to read here\s*·\s*sample course, no payment/i.test(n.nodeValue))
   n.nodeValue=n.nodeValue.replace(/Free to read here\s*·\s*sample course, no payment/i,T('₹199 per course · All courses ₹499','प्रति कोर्स ₹199 · सभी कोर्स ₹499'));
  else if(/sample course/i.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/sample course/ig,T('guided course','मार्गदर्शित कोर्स'));
 }
 (root||document).querySelectorAll('button').forEach(function(b){
  var t=(b.textContent||'').trim();
  if(/^Free preview/.test(t)||/^Start course/.test(t))b.textContent=T('Start Lecture','व्याख्यान शुरू करें')+' →';
 });
}
var style=document.createElement('style');
style.textContent='.dgLecBar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}'
+'.dgLecBar button{flex:1;min-width:130px;min-height:50px;border-radius:999px;border:1px solid #C5A15A;background:#173D2C;color:#fff;font-weight:700;cursor:pointer;padding:10px 14px}'
+'.dgLecBar button.alt{background:#fffaf0;color:#173D2C}'
+'.dgLecNote{font-size:.9rem;opacity:.85;margin:4px 0}'
+/* clean course cards/detail: photo, name, one line, Start Lecture */
+'.dgLecAuto{display:flex;align-items:center;gap:8px;flex:1;min-width:170px;min-height:50px;border-radius:999px;border:1px solid #C5A15A;background:#fffaf0;color:#173D2C;font-weight:700;padding:6px 14px;cursor:pointer}'
+'.dgLecAuto input{width:20px;height:20px;accent-color:#173D2C;cursor:pointer}'
+'.dgLecSleep select{font:inherit;font-weight:700;color:#173D2C;background:#fff;border:1px solid #C5A15A;border-radius:999px;padding:6px 10px;cursor:pointer}'
+'.dgLecSleep{flex-wrap:wrap}'
+'.dgLecSleepLeft{white-space:nowrap}'
+'.dgLecSleepExtend{font:inherit;font-weight:700;color:#173D2C;background:#fff;border:1px solid #C5A15A;border-radius:999px;padding:4px 10px;cursor:pointer;white-space:nowrap}'
+'.dgLecCaption{flex:1 1 100%;border-radius:16px;border:1px solid #C5A15A;background:#173D2C;color:#fffaf0;padding:10px 14px;line-height:1.55}'
+'.dgLecProgress{display:flex;align-items:center;min-height:50px;border-radius:999px;border:1px solid #C5A15A;background:#fffaf0;color:#173D2C;font-weight:700;padding:6px 14px;white-space:nowrap}'
+'#courses .tag,#courses .chip,#pathshala .courseCard .tag,#stDetailSheet .tag{display:none!important}'
+'#stDetailSheet .st-actions{display:none!important}'
+'#stDetailSheet .st-priceRow{display:none!important}'
+'.cr-lesson .freeBadge,.cr-lesson [class*=free]{display:none!important}';
document.head.appendChild(style);
var playingId=null;
var autoNext=false;
try{autoNext=localStorage.getItem('dgCourseAutoNextV1')==='1'}catch(e){}
var suppressAutoId=null,autoTimer=null;
function saveAuto(){try{localStorage.setItem('dgCourseAutoNextV1',autoNext?'1':'0')}catch(e){}}
function syncAuto(){document.querySelectorAll('.dgLecAuto input').forEach(function(x){x.checked=autoNext})}
/* z229: repeat-this-lesson state */
var repeatLesson=false;
try{repeatLesson=localStorage.getItem('dgCourseRepeatLessonV1')==='1'}catch(e){}
var repeatTimer=null;
function saveRepeatLesson(){try{localStorage.setItem('dgCourseRepeatLessonV1',repeatLesson?'1':'0')}catch(e){}}
function syncRepeatLesson(){document.querySelectorAll('.dgLecRepeatLesson input').forEach(function(x){x.checked=repeatLesson})}
function cancelRepeat(){if(repeatTimer){clearTimeout(repeatTimer);repeatTimer=null}}
var listenPlaces={};
try{
 var savedPlaces=JSON.parse(localStorage.getItem('dgCourseListenPlaceV1')||'{}');
 if(savedPlaces&&typeof savedPlaces==='object'&&!Array.isArray(savedPlaces))listenPlaces=savedPlaces;
}catch(e){}
function savePlaces(){
 try{
  var ids=Object.keys(listenPlaces).sort(function(a,b){return (listenPlaces[b].at||0)-(listenPlaces[a].at||0)});
  ids.slice(80).forEach(function(id){delete listenPlaces[id]});
  localStorage.setItem('dgCourseListenPlaceV1',JSON.stringify(listenPlaces));
 }catch(e){}
}
function textKey(text,code){
 var h=2166136261,s=code+'\n'+text;
 for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
 return (h>>>0).toString(36)+':'+s.length;
}
function placeFor(id,text,code){
 var p=listenPlaces[id];
 if(!p||p.key!==textKey(text,code)||!(p.chunk>0))return null;
 return p;
}
function rememberPlace(id,text,code,chunk,total){
 if(!(chunk>0)||!(total>0)||chunk>=total)return;
 listenPlaces[id]={chunk:chunk,total:total,key:textKey(text,code),at:Date.now()};
 savePlaces();
}
function clearPlace(id){
 if(listenPlaces[id]){delete listenPlaces[id];savePlaces()}
}
function playLabel(id,text,code){
 return placeFor(id,text,code)?T('Resume Lecture','व्याख्यान जारी रखें'):T('Start Lecture','व्याख्यान शुरू करें');
}
/* z207: Restart is offered only while a saved place exists and the
   lesson is not playing; syncRestart keeps that honest after Stop,
   after a natural finish (place cleared) and on reopening. */
/* z210: sentence now being heard, per lesson, for skip-back */
var currentChunk={};
var currentTotal={};
function syncBack(bar,c,f){
 if(!bar)return;
 var bb=bar.querySelector('.dgLecBack');if(!bb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var cur=(playingId===id)?currentChunk[id]
  :(placeFor(id,lessonText(c,f),hi()?'hi':'en')||{}).chunk;
 var show=(typeof cur==='number'&&cur>0);
 bb.style.display=show?'':'none';
 bb.textContent='\u21ba '+T('Previous sentence','पिछला वाक्य');
 bb.setAttribute('aria-label',T('Hear the previous sentence again','पिछला वाक्य फिर सुनें'));
 bb.title=T('Repeat the sentence before this one.','इससे पिछला वाक्य फिर सुनें।');
}
function syncFirst(bar,c,f){
 if(!bar)return;
 var fb=bar.querySelector('.dgLecFirst');if(!fb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var show=(playingId===id&&typeof currentChunk[id]==='number'&&currentChunk[id]>1);
 fb.style.display=show?'':'none';
 fb.textContent='\u21e4 '+T('First sentence','प्रथम वाक्य');
 fb.setAttribute('aria-label',T('Hear the first sentence of this lesson','इस पाठ का प्रथम वाक्य सुनें'));
 fb.title=T('Move straight to the opening sentence of this lesson.','सीधे इस पाठ के प्रथम वाक्य पर जाएँ।');
}
function syncNext(bar,c,f){
 if(!bar)return;
 var nb=bar.querySelector('.dgLecFwd');if(!nb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var place=placeFor(id,lessonText(c,f),hi()?'hi':'en');
 var cur=(playingId===id)?currentChunk[id]:(place||{}).chunk;
 var tot=(playingId===id)?currentTotal[id]:(place||{}).total;
 var show=(typeof cur==='number'&&typeof tot==='number'&&cur<tot-1);
 nb.style.display=show?'':'none';
 nb.textContent=T('Next sentence','अगला वाक्य')+' \u21bb';
 nb.setAttribute('aria-label',T('Hear the next sentence','अगला वाक्य सुनें'));
 nb.title=T('Move one sentence ahead.','एक वाक्य आगे बढ़ें।');
}
function syncLast(bar,c,f){
 if(!bar)return;
 var lb=bar.querySelector('.dgLecLast');if(!lb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var place=placeFor(id,lessonText(c,f),hi()?'hi':'en');
 var cur=(playingId===id)?currentChunk[id]:(place||{}).chunk;
 var tot=(playingId===id)?currentTotal[id]:(place||{}).total;
 var show=(typeof cur==='number'&&typeof tot==='number'&&cur<tot-2);
 lb.style.display=show?'':'none';
 lb.textContent=T('Last sentence','अन्तिम वाक्य')+' \u21e5';
 lb.setAttribute('aria-label',T('Hear the last sentence of this lesson','इस पाठ का अन्तिम वाक्य सुनें'));
 lb.title=T('Move straight to the closing sentence of this lesson.','सीधे इस पाठ के अन्तिम वाक्य पर जाएँ।');
}
function syncRepeat(bar,c,f){
 if(!bar)return;
 var rb=bar.querySelector('.dgLecRepeat');if(!rb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var show=(playingId===id&&typeof currentChunk[id]==='number');
 rb.style.display=show?'':'none';
 rb.textContent='\u21bb '+T('Repeat this sentence','यही वाक्य फिर सुनें');
 rb.setAttribute('aria-label',T('Hear this sentence again from its start','यही वाक्य आरम्भ से फिर सुनें'));
 rb.title=T('Hear the sentence being spoken again from its start.','बोला जा रहा वाक्य आरम्भ से फिर सुनें।');
}
/* z250: honest time-left estimate. Remaining spoken characters
   at a typical device-voice pace for the language, divided by
   the effective rate (voice quality pace × chosen course
   speed). Returns null when the chunking cannot be matched to
   the position, so the pill then shows position only. */
function leftSeconds(chars,code,rate){
 if(!(chars>0)||!(rate>0))return null;
 var cps=(code==='hi'?12.5:14.5)*rate;
 return chars/cps;
}
function leftLabel(sec){
 if(typeof sec!=='number'||!(sec>0))return '';
 if(sec<90){
  var s=Math.max(5,Math.round(sec/5)*5);
  return T('about ','लगभग ')+s+T(' sec left',' सेकंड शेष');
 }
 return T('about ','लगभग ')+Math.round(sec/60)+T(' min left',' मिनट शेष');
}
function sentencesOf(text){
 return (text.match(/[^.!?\u0964]+[.!?\u0964]+|[^.!?\u0964]+$/g)||[])
  .map(function(x){return x.trim()})
  .filter(function(x){return x&&!/^[.!?\u0964,\s]+$/.test(x)});
}
/* z253: the sentence being spoken, only when the split matches
   the voice's own sentence count exactly */
function captionText(c,f,cur,tot){
 try{
  if(!(tot>1)||cur<0||cur>=tot)return '';
  var sentences=sentencesOf(lessonText(c,f));
  if(sentences.length!==tot)return '';
  return sentences[cur]||'';
 }catch(e){return ''}
}
function syncCaption(bar,c,f){
 if(!bar)return;
 var el=bar.querySelector('.dgLecCaption');if(!el)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var txt=(playingId===id&&typeof currentChunk[id]==='number')
  ?captionText(c,f,currentChunk[id],currentTotal[id]):'';
 el.style.display=txt?'':'none';
 if(txt){
  if(el.textContent!==txt)el.textContent=txt;
  el.setAttribute('aria-label',T('Now speaking: ','अभी बोला जा रहा है: ')+txt);
  el.title=T('The sentence being spoken. Read along with the voice.','बोला जा रहा वाक्य। आवाज़ के साथ-साथ पढ़ें।');
 }
}
/* z256: one saved sentence per lesson, on this device only */
var savedSentences={};
try{
 var savedMarks=JSON.parse(localStorage.getItem('dgCourseSavedSentenceV1')||'{}');
 if(savedMarks&&typeof savedMarks==='object'&&!Array.isArray(savedMarks))savedSentences=savedMarks;
}catch(e){}
function saveMarks(){
 try{
  var ids=Object.keys(savedSentences).sort(function(a,b){return (savedSentences[b].at||0)-(savedSentences[a].at||0)});
  ids.slice(80).forEach(function(id){delete savedSentences[id]});
  localStorage.setItem('dgCourseSavedSentenceV1',JSON.stringify(savedSentences));
 }catch(e){}
}
function markFor(id,text,code){
 var m=savedSentences[id];
 if(!m||m.key!==textKey(text,code)||!(m.chunk>=0))return null;
 return m;
}
function syncSaved(bar,c,f){
 if(!bar)return;
 var sb=bar.querySelector('.dgLecSaved');if(!sb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var mark=markFor(id,lessonText(c,f),hi()?'hi':'en');
 if(playingId===id&&typeof currentChunk[id]==='number'){
  sb.style.display='';
  var here=!!(mark&&mark.chunk===currentChunk[id]);
  sb.textContent=here?T('Sentence saved','वाक्य सहेजा गया'):T('Save this sentence','यह वाक्य सहेजें');
  sb.setAttribute('aria-pressed',here?'true':'false');
  sb.setAttribute('aria-label',here
   ?T('This sentence is saved on this device','यह वाक्य इस डिवाइस पर सहेजा है')
   :T('Save the sentence being spoken, to hear it again later','बोला जा रहा वाक्य सहेजें, ताकि बाद में फिर सुन सकें'));
  sb.title=T('Save this sentence on this device. One saved sentence per lesson; saving again replaces it. The voice keeps speaking.',
             'यह वाक्य इस डिवाइस पर सहेजें। प्रति पाठ एक सहेजा वाक्य; फिर सहेजने पर वह बदल जाएगा। आवाज़ चलती रहेगी।');
 }else if(mark){
  sb.style.display='';
  sb.textContent=T('Hear saved sentence','सहेजा वाक्य सुनें');
  sb.setAttribute('aria-pressed','false');
  sb.setAttribute('aria-label',T('Hear the saved sentence of this lesson','इस पाठ का सहेजा वाक्य सुनें'));
  sb.title=T('Start narration from the sentence you saved in this lesson.',
             'इस पाठ में सहेजे गए वाक्य से व्याख्यान शुरू करें।');
 }else{
  sb.style.display='none';
 }
}
function estimateLeft(c,f,cur,tot){
 try{
  if(!(tot>1)||cur<0||cur>=tot)return '';
  var code=hi()?'hi':'en';
  var text=lessonText(c,f);
  /* the speech engine's chunker is private to its module, so
     split the same lesson text into sentences here; when the
     counts match, remaining characters are exact, and when a
     long sentence was split further, fall back to the share
     of sentences still to come */
  var sentences=sentencesOf(text);
  var chars=0,i;
  if(sentences.length===tot){
   for(i=cur;i<sentences.length;i++)chars+=sentences[i].length+1;
  }else{
   chars=text.length*(tot-cur)/tot;
  }
  var rate=0.92; /* Clear voice-quality pace, the default */
  try{
   var prefs=JSON.parse(localStorage.getItem('dgVoicePrefsV1')||'null');
   if(prefs&&prefs.quality==='normal')rate=1;
  }catch(e){}
  var sp=1;
  try{
   var saved=parseFloat(localStorage.getItem('dgCourseSpeedV1'));
   if([0.85,1,1.15,1.25].indexOf(saved)>-1)sp=saved;
  }catch(e){}
  return leftLabel(leftSeconds(chars,code,rate*sp));
 }catch(e){return ''}
}
/* z247: sentence position, shown only while listening or beside
   Resume; position only, read from the same chunk state the
   sentence jumps already use. */
function syncProgress(bar,c,f){
 if(!bar)return;
 var el=bar.querySelector('.dgLecProgress');if(!el)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var place=placeFor(id,lessonText(c,f),hi()?'hi':'en');
 var cur=(playingId===id)?currentChunk[id]:(place||{}).chunk;
 var tot=(playingId===id)?currentTotal[id]:(place||{}).total;
 var show=(typeof cur==='number'&&typeof tot==='number'&&tot>1&&cur>=0&&cur<tot);
 el.style.display=show?'':'none';
 if(show){
  var left=estimateLeft(c,f,cur,tot);
  var txt=T('Sentence ','वाक्य ')+(cur+1)+T(' of ',' / ')+tot+(left?' \u00b7 '+left:'');
  if(el.textContent!==txt)el.textContent=txt;
  el.setAttribute('aria-label',T('Narration position: sentence ','व्याख्यान स्थान: वाक्य ')+(cur+1)+T(' of ',' / ')+tot+(left?', '+left:''));
  el.title=T('Where the narration is in this lesson, and about how long the rest takes at your chosen speed. Device voices differ, so the time is an estimate.','इस पाठ में व्याख्यान कहाँ है, और आपकी चुनी गति पर शेष भाग में लगभग कितना समय लगेगा। डिवाइस की आवाज़ें अलग होती हैं, इसलिए समय अनुमान है।');
 }
}
function syncRestart(bar,c,f){
 if(!bar)return;
 var rb=bar.querySelector('.dgLecRestart');if(!rb)return;
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var show=playingId!==id&&!!placeFor(id,lessonText(c,f),hi()?'hi':'en');
 rb.style.display=show?'':'none';
 rb.textContent=T('Start from beginning','आरम्भ से सुनें');
 rb.setAttribute('aria-label',T('Start this lesson from the beginning','यह पाठ आरम्भ से सुनें'));
 rb.title=T('Hear this lesson again from its first sentence. The saved place is cleared.','यह पाठ पहले वाक्य से फिर सुनें। सहेजा स्थान हट जाएगा।');
}
function cancelAuto(){if(autoTimer){clearTimeout(autoTimer);autoTimer=null}}
/* z226: sleep timer state */
var SLEEP_CHOICES=[0,-1,5,10,15,30,45,60]; /* -1 = end of lesson (z232) */
var sleepMinutes=0; /* one-shot: never restored armed on a new visit */
var sleepDeadline=0,sleepTimer=null,currentCtx=null;
function syncSleep(){document.querySelectorAll('.dgLecSleep select').forEach(function(x){x.value=String(sleepMinutes)});syncSleepLeft()}
/* z235: quiet time-left beside the sleep select */
function sleepLeftMs(){
 if(!(sleepMinutes>0)||!sleepDeadline)return null;
 return Math.max(0,sleepDeadline-Date.now());
}
function syncSleepLeft(){
 var left=sleepLeftMs(),txt='';
 if(left!==null){
  var sec=Math.ceil(left/1000);
  txt='\u00b7 '+(sec>=60?Math.ceil(sec/60)+' '+T('min left','मिनट शेष'):sec+' '+T('sec left','सेकंड शेष'));
 }
 document.querySelectorAll('.dgLecSleepLeft').forEach(function(x){
  if(x.textContent!==txt)x.textContent=txt;
  x.style.display=txt?'':'none';
 });
 document.querySelectorAll('.dgLecSleepExtend').forEach(function(x){
  x.style.display=txt?'':'none';
 });
}
/* z238: extend a counting fixed-minute timer by five minutes */
function extendSleep(){
 if(sleepLeftMs()===null)return false;
 sleepDeadline=Math.max(Date.now(),sleepDeadline)+5*60000;
 clearSleepTimer();
 sleepTimer=setTimeout(expireSleep,Math.max(0,sleepDeadline-Date.now()));
 syncSleepLeft();
 return true;
}
setInterval(syncSleepLeft,5000);
function clearSleepTimer(){if(sleepTimer){clearTimeout(sleepTimer);sleepTimer=null}}
function expireSleep(){
 sleepTimer=null;sleepDeadline=0;sleepMinutes=0;syncSleep();
 /* stop like a manual Stop: place saved, auto-next suppressed */
 if(playingId&&currentCtx&&currentCtx.id===playingId)
  speakLesson(currentCtx.c,currentCtx.f,currentCtx.btn,currentCtx.idx,currentCtx.total);
}
function armSleep(){
 clearSleepTimer();
 if(!(sleepMinutes>0)||!playingId)return;
 var now=Date.now();
 if(!sleepDeadline||sleepDeadline<=now)sleepDeadline=now+sleepMinutes*60000;
 sleepTimer=setTimeout(expireSleep,Math.max(0,sleepDeadline-now));
 syncSleepLeft();
}
function setSleep(min){
 sleepMinutes=(min===-1||(typeof min==='number'&&min>0))?min:0;
 sleepDeadline=0;clearSleepTimer();armSleep();syncSleep();
}
function flatOf(c){var f=[];c.modules.forEach(function(m,mi){m.lessons.forEach(function(l,li){f.push({m:m,l:l,mi:mi,li:li})})});return f}
function lessonText(c,f){
 var title=typeof su==='function'?su(f.l.t):f.l.t;
 var mod=typeof su==='function'?su(f.m.t):f.m.t;
 var desc=typeof su==='function'?su(c.desc):c.desc;
 var learn=(c.learn||[]).map(function(x){return hi()?x[1]:x[0]}).join('. ');
 return (hi()?'नमस्कार। आज का पाठ है: ':'Namaskar. Today\u2019s lesson is: ')+title+'. '
  +(hi()?'यह ':'This is part of ')+mod+(hi()?' का भाग है। ':'')+'. '+desc+' '+learn+'. '
  +T('Write the key points in your diary and apply one point in today\u2019s life.','मुख्य बिंदु अपनी डायरी में लिखें और एक बिंदु आज के जीवन में प्रयोग करें।');
}
function speakLesson(c,f,btn,idx,total,forceStart,startOverride){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 if(typeof dgSpeakText!=='function')return;
 cancelAuto();cancelRepeat();
 var text=lessonText(c,f),code=hi()?'hi':'en';
 if(forceStart)clearPlace(id);
 var place=placeFor(id,text,code);
 var startAt=(typeof startOverride==='number'&&startOverride>=0)
  ?startOverride:(place?place.chunk:0);
 /* tapping the playing lesson is a manual Stop (incl. the speed
    restart in part-45): it must never trigger the auto handover,
    and its sentence place stays saved for Resume */
 if(playingId===id)suppressAutoId=id;
 var started=dgSpeakText(text,code,{id:id,startChunk:startAt,
  onChunk:function(chunk,chunkTotal){
   currentChunk[id]=chunk;currentTotal[id]=chunkTotal;rememberPlace(id,text,code,chunk,chunkTotal);
   if(btn&&btn.parentNode){syncFirst(btn.parentNode,c,f);syncBack(btn.parentNode,c,f);syncRepeat(btn.parentNode,c,f);syncNext(btn.parentNode,c,f);syncLast(btn.parentNode,c,f);syncProgress(btn.parentNode,c,f);syncCaption(btn.parentNode,c,f);syncSaved(btn.parentNode,c,f)}
  },
  onDone:function(){clearPlace(id);delete currentChunk[id];delete currentTotal[id]},
  onState:function(st){
  if(btn)btn.textContent=st==='playing'?T('Stop Lecture','व्याख्यान बंद करें'):playLabel(id,text,code);
  if(btn&&btn.parentNode){syncRestart(btn.parentNode,c,f);syncFirst(btn.parentNode,c,f);syncBack(btn.parentNode,c,f);syncRepeat(btn.parentNode,c,f);syncNext(btn.parentNode,c,f);syncLast(btn.parentNode,c,f);syncProgress(btn.parentNode,c,f);syncCaption(btn.parentNode,c,f);syncSaved(btn.parentNode,c,f)}
  if(st!=='playing'){
   if(playingId===id)playingId=null;
   if(st==='stopped'&&suppressAutoId===id){suppressAutoId=null;return}
   /* z232: end-of-lesson sleep — this natural finish is the stop:
      neither Repeat nor auto-next fires, timer returns to Off */
   if(st==='stopped'&&sleepMinutes===-1){sleepMinutes=0;sleepDeadline=0;syncSleep();return}
   if(st==='stopped'&&repeatLesson&&typeof idx==='number'){
    cancelRepeat();
    repeatTimer=setTimeout(function(){
     repeatTimer=null;
     if(!repeatLesson||playingId)return;
     if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))return;
     if(!document.getElementById('stDetailSheet'))return;
     openLessonAt(c,idx,true,true);
    },900);
   }
   else if(st==='stopped'&&autoNext&&typeof idx==='number'&&typeof total==='number'&&idx<total-1){
    cancelAuto();
    autoTimer=setTimeout(function(){
     autoTimer=null;
     /* someone else is speaking now, or the course was closed:
        stay quiet instead of talking over them */
     if(!autoNext||playingId)return;
     if(window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending))return;
     if(!document.getElementById('stDetailSheet'))return;
     openLessonAt(c,idx+1,true,true);
    },900);
   }
  }
 }});
 playingId=started?id:null;
 if(started){currentChunk[id]=startAt;currentCtx={c:c,f:f,btn:btn,idx:idx,total:total,id:id};armSleep()}
 if(btn)btn.textContent=started?T('Stop Lecture','व्याख्यान बंद करें'):playLabel(id,text,code);
 if(btn&&btn.parentNode){syncRestart(btn.parentNode,c,f);syncFirst(btn.parentNode,c,f);syncBack(btn.parentNode,c,f);syncRepeat(btn.parentNode,c,f);syncNext(btn.parentNode,c,f);syncLast(btn.parentNode,c,f);syncProgress(btn.parentNode,c,f);syncCaption(btn.parentNode,c,f);syncSaved(btn.parentNode,c,f)}
}
/* z210: skip back one sentence. While playing, the same-id tap is
   a manual Stop (place saved, auto-next suppressed), then speech
   restarts one sentence earlier; beside Resume it simply starts
   one sentence before the saved place. */
function backSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var text=lessonText(c,f),code=hi()?'hi':'en';
 var wasPlaying=(playingId===id);
 var cur=wasPlaying?currentChunk[id]:(placeFor(id,text,code)||{}).chunk;
 if(typeof cur!=='number'||cur<=0)return;
 var target=cur-1;
 if(wasPlaying){
  speakLesson(c,f,btn,idx,total);
  setTimeout(function(){
   if(playingId)return;
   if(!document.getElementById('stDetailSheet'))return;
   speakLesson(c,f,btn,idx,total,false,target);
  },450);
 }else{
  speakLesson(c,f,btn,idx,total,false,target);
 }
}
/* z213: skip forward one sentence, mirroring backSentence. While
   playing, the same-id tap is a manual Stop (place saved, auto-next
   suppressed), then speech restarts one sentence later; beside
   Resume it simply starts one sentence after the saved place. */
function nextSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var text=lessonText(c,f),code=hi()?'hi':'en';
 var wasPlaying=(playingId===id);
 var place=placeFor(id,text,code);
 var cur=wasPlaying?currentChunk[id]:(place||{}).chunk;
 var tot=wasPlaying?currentTotal[id]:(place||{}).total;
 if(typeof cur!=='number'||typeof tot!=='number'||cur>=tot-1)return;
 var target=cur+1;
 if(wasPlaying){
  speakLesson(c,f,btn,idx,total);
  setTimeout(function(){
   if(playingId)return;
   if(!document.getElementById('stDetailSheet'))return;
   speakLesson(c,f,btn,idx,total,false,target);
  },450);
 }else{
  speakLesson(c,f,btn,idx,total,false,target);
 }
}
/* z220: jump straight to the closing sentence, mirroring
   nextSentence. While playing, the same-id tap is a manual Stop
   (place saved, auto-next suppressed), then speech restarts at
   the last sentence; beside Resume it simply starts there. */
function lastSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var text=lessonText(c,f),code=hi()?'hi':'en';
 var wasPlaying=(playingId===id);
 var place=placeFor(id,text,code);
 var cur=wasPlaying?currentChunk[id]:(place||{}).chunk;
 var tot=wasPlaying?currentTotal[id]:(place||{}).total;
 if(typeof cur!=='number'||typeof tot!=='number'||cur>=tot-2)return;
 var target=tot-1;
 if(wasPlaying){
  speakLesson(c,f,btn,idx,total);
  setTimeout(function(){
   if(playingId)return;
   if(!document.getElementById('stDetailSheet'))return;
   speakLesson(c,f,btn,idx,total,false,target);
  },450);
 }else{
  speakLesson(c,f,btn,idx,total,false,target);
 }
}
/* z223: jump straight to the opening sentence while listening.
   The same-id tap is a manual Stop (place saved, auto-next
   suppressed), then speech restarts at the first sentence. */
function firstSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 if(playingId!==id||typeof currentChunk[id]!=='number'||currentChunk[id]<=1)return;
 speakLesson(c,f,btn,idx,total);
 setTimeout(function(){
  if(playingId)return;
  if(!document.getElementById('stDetailSheet'))return;
  speakLesson(c,f,btn,idx,total,false,0);
 },450);
}
/* z217: repeat the sentence being heard, from its start. The
   same-id tap is a manual Stop (place saved, auto-next suppressed),
   then speech restarts at that same sentence. */
function repeatSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 if(playingId!==id||typeof currentChunk[id]!=='number')return;
 var target=currentChunk[id];
 speakLesson(c,f,btn,idx,total);
 setTimeout(function(){
  if(playingId)return;
  if(!document.getElementById('stDetailSheet'))return;
  speakLesson(c,f,btn,idx,total,false,target);
 },450);
}
/* z256: while listening, save the present sentence without
   interrupting the voice; beside Resume, hear the saved one. */
function savedSentence(c,f,btn,idx,total){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 var text=lessonText(c,f),code=hi()?'hi':'en';
 if(playingId===id&&typeof currentChunk[id]==='number'){
  savedSentences[id]={chunk:currentChunk[id],total:currentTotal[id]||0,key:textKey(text,code),at:Date.now()};
  saveMarks();
  if(btn&&btn.parentNode)syncSaved(btn.parentNode,c,f);
  return;
 }
 var mark=markFor(id,text,code);
 if(!mark)return;
 speakLesson(c,f,btn,idx,total,false,mark.chunk);
}
function openLessonAt(c,idx,autoplay,forceStart){
 var sheet=document.getElementById('stDetailSheet');if(!sheet)return;
 var flat=flatOf(c),f=flat[idx];if(!f)return;
 var lessons=sheet.querySelectorAll('.cr-lesson'),el=lessons[idx];if(!el)return;
 lessons.forEach(function(x){x.classList.remove('dgNext')});el.classList.add('dgNext');
 el.scrollIntoView({behavior:'smooth',block:'center'});
 var rb=el.querySelector('.dgReadBtn');
 if(rb&&!el.querySelector('.dgLessonRead.open'))rb.click();
 var bar=el.querySelector('.dgLecBar');
 if(!bar){
  bar=document.createElement('div');bar.className='dgLecBar';
  var play=document.createElement('button');play.type='button';play.className='dgLecPlay';
  play.textContent=playLabel('course-'+c.id+'-'+f.mi+'-'+f.li,lessonText(c,f),hi()?'hi':'en');
  play.addEventListener('click',function(){speakLesson(c,f,play,idx,flat.length)});
  var restart=document.createElement('button');restart.type='button';restart.className='alt dgLecRestart';
  restart.style.display='none';
  restart.addEventListener('click',function(){speakLesson(c,f,play,idx,flat.length,true)});
  var first=document.createElement('button');first.type='button';first.className='alt dgLecFirst';
  first.style.display='none';
  first.addEventListener('click',function(){firstSentence(c,f,play,idx,flat.length)});
  var back=document.createElement('button');back.type='button';back.className='alt dgLecBack';
  back.style.display='none';
  back.addEventListener('click',function(){backSentence(c,f,play,idx,flat.length)});
  var rep2=document.createElement('button');rep2.type='button';rep2.className='alt dgLecRepeat';
  rep2.style.display='none';
  rep2.addEventListener('click',function(){repeatSentence(c,f,play,idx,flat.length)});
  var fwd=document.createElement('button');fwd.type='button';fwd.className='alt dgLecFwd';
  fwd.style.display='none';
  fwd.addEventListener('click',function(){nextSentence(c,f,play,idx,flat.length)});
  var last=document.createElement('button');last.type='button';last.className='alt dgLecLast';
  last.style.display='none';
  last.addEventListener('click',function(){lastSentence(c,f,play,idx,flat.length)});
  var saved=document.createElement('button');saved.type='button';saved.className='alt dgLecSaved';
  saved.style.display='none';
  saved.addEventListener('click',function(){savedSentence(c,f,play,idx,flat.length)});
  var guru=document.createElement('button');guru.type='button';guru.className='alt';
  guru.textContent=T('Guru Introduction','गुरु परिचय');
  guru.addEventListener('click',function(){
   var gid=guruFor(c);
   var card=document.querySelector('[data-guru="'+gid+'"]');
   if(card){card.click()}else{
    var m=document.createElement('div');m.className='guruModal';m.id='guruModal';
    m.innerHTML='<div class="guruBox"><div class="guruBoxHead"><h3>'+T('Guru Introduction','गुरु परिचय')+'</h3>'
     +'<button type="button" class="guruClose" aria-label="Close">✕</button></div>'
     +'<video controls playsinline preload="none" poster="/assets/videos/guru-'+gid+'.jpg" src="/assets/videos/guru-'+gid+'.mp4"></video></div>';
    document.body.appendChild(m);
    m.querySelector('.guruClose').addEventListener('click',function(){var v=m.querySelector('video');if(v)v.pause();m.remove()});
    m.addEventListener('click',function(e){if(e.target===m){var v=m.querySelector('video');if(v)v.pause();m.remove()}});
    var v=m.querySelector('video');if(v)v.play().catch(function(){});
   }
  });
  bar.appendChild(play);bar.appendChild(first);bar.appendChild(back);bar.appendChild(rep2);bar.appendChild(fwd);bar.appendChild(last);bar.appendChild(saved);bar.appendChild(restart);bar.appendChild(guru);
  if(idx>0){
   var prev=document.createElement('button');prev.type='button';prev.className='alt dgLecPrev';
   prev.textContent='\u2190 '+T('Previous Lesson','पिछला पाठ');
   prev.setAttribute('aria-label',T('Previous lesson','पिछला पाठ'));
   prev.addEventListener('click',function(){openLessonAt(c,idx-1,true,true)});
   bar.appendChild(prev);
  }
  if(idx<flat.length-1){
   var next=document.createElement('button');next.type='button';next.className='alt dgLecNext';
   next.textContent=T('Next Lesson','अगला पाठ')+' →';
   next.addEventListener('click',function(){openLessonAt(c,idx+1,true,true)});
   bar.appendChild(next);
  }
  if(idx<flat.length-1){
   var autoLab=document.createElement('label');autoLab.className='dgLecAuto';
   autoLab.title=T('When this lesson finishes by itself, the next lesson starts on its own. Remembered on this device. Tapping Stop never moves to the next lesson.',
                   'यह पाठ स्वयं समाप्त होने पर अगला पाठ अपने आप शुरू होगा। इस डिवाइस पर सहेजा रहता है। बंद करने पर अगला पाठ कभी नहीं चलेगा।');
   var autoBox=document.createElement('input');autoBox.type='checkbox';autoBox.checked=autoNext;
   autoBox.setAttribute('aria-label',T('Play next lesson automatically','अगला पाठ स्वतः चलाएँ'));
   autoBox.addEventListener('change',function(){autoNext=autoBox.checked;saveAuto();syncAuto();if(!autoNext)cancelAuto()});
   var autoSpan=document.createElement('span');
   autoSpan.textContent=T('Next lesson automatically','अगला पाठ स्वतः चलाएँ');
   autoLab.appendChild(autoBox);autoLab.appendChild(autoSpan);
   bar.appendChild(autoLab);
  }
  var repLab=document.createElement('label');repLab.className='dgLecAuto dgLecRepeatLesson';
  repLab.title=T('When this lesson finishes by itself, it starts again from the beginning. Remembered on this device. Tapping Stop, or a sleep-timer stop, never repeats it. If Next lesson automatically is also on, repeating this lesson comes first.',
                 'यह पाठ स्वयं समाप्त होने पर आरम्भ से फिर शुरू होगा। इस डिवाइस पर सहेजा रहता है। बंद करने पर, या नींद टाइमर से बंद होने पर, यह कभी नहीं दोहराया जाएगा। यदि अगला पाठ स्वतः चलाएँ भी चालू है, तो यह पाठ दोहराना पहले आएगा।');
  var repBox=document.createElement('input');repBox.type='checkbox';repBox.checked=repeatLesson;
  repBox.setAttribute('aria-label',T('Repeat this lesson when it finishes','यह पाठ समाप्त होने पर दोहराएँ'));
  repBox.addEventListener('change',function(){repeatLesson=repBox.checked;saveRepeatLesson();syncRepeatLesson();if(!repeatLesson)cancelRepeat()});
  var repSpan=document.createElement('span');
  repSpan.textContent=T('Repeat this lesson','यह पाठ दोहराएँ');
  repLab.appendChild(repBox);repLab.appendChild(repSpan);
  bar.appendChild(repLab);
  var sleepLab=document.createElement('label');sleepLab.className='dgLecAuto dgLecSleep';
  sleepLab.title=T('Stop narration after the chosen time, or at the end of this lesson. The time left is shown beside the timer, and +5 min adds five minutes while it counts. Your place stays saved for Resume, and after a sleep-timer stop neither this lesson repeats nor the next lesson starts by itself.',
                   'चुने समय के बाद, या इस पाठ के अंत पर, व्याख्यान बंद हो जाएगा। शेष समय टाइमर के पास दिखेगा, और +5 मिनट चल रहे टाइमर में पाँच मिनट जोड़ देगा। आपका स्थान जारी रखने के लिए सहेजा रहेगा, और नींद टाइमर से बंद होने पर न यह पाठ दोहराया जाएगा, न अगला पाठ अपने आप चलेगा।');
  var sleepSpan=document.createElement('span');
  sleepSpan.textContent=T('Sleep timer','नींद टाइमर');
  var sleepSel=document.createElement('select');
  sleepSel.setAttribute('aria-label',T('Sleep timer: stop narration after the chosen time','नींद टाइमर: चुने समय के बाद व्याख्यान बंद करें'));
  SLEEP_CHOICES.forEach(function(m){
   var o=document.createElement('option');o.value=String(m);
   o.textContent=m===0?T('Off','बंद'):m===-1?T('End of lesson','पाठ के अंत तक'):(m+' '+T('min','मिनट'));
   sleepSel.appendChild(o);
  });
  sleepSel.value=String(sleepMinutes);
  sleepSel.addEventListener('change',function(){setSleep(parseInt(sleepSel.value,10)||0)});
  var sleepLeft=document.createElement('span');sleepLeft.className='dgLecSleepLeft';
  sleepLeft.style.display='none';sleepLeft.setAttribute('aria-live','off');
  sleepLab.appendChild(sleepSpan);sleepLab.appendChild(sleepSel);sleepLab.appendChild(sleepLeft);
  var sleepExtend=document.createElement('button');sleepExtend.type='button';sleepExtend.className='dgLecSleepExtend';
  sleepExtend.textContent='+5 '+T('min','मिनट');
  sleepExtend.style.display='none';
  sleepExtend.setAttribute('aria-label',T('Add five minutes to the sleep timer','नींद टाइमर में पाँच मिनट जोड़ें'));
  sleepExtend.title=T('Add five minutes to the running sleep timer.','चल रहे नींद टाइमर में पाँच मिनट जोड़ें।');
  sleepExtend.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();extendSleep()});
  sleepLab.appendChild(sleepExtend);
  bar.appendChild(sleepLab);syncSleepLeft();
  var progress=document.createElement('span');progress.className='dgLecProgress';
  progress.style.display='none';progress.setAttribute('aria-live','off');
  bar.appendChild(progress);
  var caption=document.createElement('div');caption.className='dgLecCaption';
  caption.style.display='none';caption.setAttribute('aria-live','off');
  bar.appendChild(caption);
  var note=document.createElement('p');note.className='dgLecNote';
  note.textContent=T('Narration in a clear women\u2019s voice. Stop remembers your place on this device; Resume continues from that sentence, First sentence returns to the opening line, Previous sentence repeats the line before it, Repeat this sentence hears the present line again, Next sentence moves one line ahead, Last sentence goes straight to the closing line, the Sleep timer stops narration after the chosen time (with the time left shown beside it, and +5 min to add five minutes while it counts) or at the end of this lesson while keeping your place, Repeat this lesson hears a finished lesson again from the beginning until you switch it off, and the sentence position shows where the voice is in the lesson, with about how long the rest takes at your chosen speed, the sentence being spoken is shown under the controls so you can read along with the voice, and Save this sentence keeps one line of this lesson on this device to hear again later.','स्पष्ट महिला स्वर में व्याख्यान। बंद करने पर आपका स्थान इस डिवाइस पर सहेजा रहेगा; जारी रखें उसी वाक्य से आगे बढ़ाएगा, प्रथम वाक्य आरम्भिक पंक्ति पर ले जाएगा, पिछला वाक्य उससे पहले की पंक्ति दोहराएगा, यही वाक्य फिर सुनें वर्तमान पंक्ति फिर सुनाएगा, अगला वाक्य एक पंक्ति आगे बढ़ाएगा, अन्तिम वाक्य सीधे अन्तिम पंक्ति पर ले जाएगा, नींद टाइमर चुने समय के बाद (शेष समय उसके पास दिखेगा, और चल रहे टाइमर में +5 मिनट जोड़ने का विकल्प रहेगा) या इस पाठ के अंत पर आपका स्थान सहेजकर व्याख्यान बंद कर देगा, यह पाठ दोहराएँ समाप्त पाठ को आरम्भ से फिर सुनाएगा जब तक आप इसे बंद न करें, और वाक्य-स्थान बताएगा कि आवाज़ पाठ में कहाँ है, साथ में आपकी चुनी गति पर शेष भाग में लगभग कितना समय लगेगा, बोला जा रहा वाक्य नियंत्रणों के नीचे दिखेगा ताकि आप आवाज़ के साथ-साथ पढ़ सकें, और यह वाक्य सहेजें इस पाठ की एक पंक्ति इस डिवाइस पर बाद में फिर सुनने के लिए रखेगा।');
  el.appendChild(bar);el.appendChild(note);
 }
 var lessonId='course-'+c.id+'-'+f.mi+'-'+f.li;
 syncRestart(bar,c,f);syncFirst(bar,c,f);syncBack(bar,c,f);syncRepeat(bar,c,f);syncNext(bar,c,f);syncLast(bar,c,f);syncProgress(bar,c,f);syncCaption(bar,c,f);syncSaved(bar,c,f);
 if(!autoplay&&playingId!==lessonId){
  var existingPlay=bar.querySelector('.dgLecPlay');
  if(existingPlay)existingPlay.textContent=playLabel(lessonId,lessonText(c,f),hi()?'hi':'en');
 }
 if(autoplay){var pb=bar.querySelector('.dgLecPlay');if(pb)speakLesson(c,f,pb,idx,flat.length,forceStart)}
}
function enhance(id){
 var c=(typeof courseById==='function')?courseById(id):null;
 var sheet=document.getElementById('stDetailSheet');if(!c||!sheet)return;
 cleanWording(sheet);
 var start=sheet.querySelector('.dgCourseStart');
 if(start&&!start.dataset.dgLec){
  start.dataset.dgLec='1';
  var flat=flatOf(c);
  var idx=0;
  for(var i=0;i<flat.length;i++){if(!(typeof CR!=='undefined'&&CR.done[c.id+':'+flat[i].mi+':'+flat[i].li])){idx=i;break}}
  var f=flat[idx];
  start.textContent=(idx?T('Continue Lecture — Lesson ','व्याख्यान जारी रखें — पाठ '):T('Start Lecture — Lesson ','व्याख्यान शुरू करें — पाठ '))+(f.mi+1)+'.'+(f.li+1)+' →';
  /* replace part-39 click (scroll only) with lecture start */
  var clone=start.cloneNode(true);start.parentNode.replaceChild(clone,start);
  clone.addEventListener('click',function(){openLessonAt(c,idx,true)});
 }
}
if(typeof openCourse==='function'){
 var _open=openCourse;
 openCourse=function(id){_open(id);requestAnimationFrame(function(){setTimeout(function(){enhance(id)},60)})};
}
new MutationObserver(function(){cleanWording(document.body)}).observe(document.documentElement,{childList:true,subtree:true});
cleanWording(document.body);
window.__dgCourseAutoNext={get:function(){return autoNext},playing:function(){return playingId}};
window.__dgCourseListenPlace={get:function(id){return listenPlaces[id]||null},all:function(){return Object.assign({},listenPlaces)}};
window.__dgCourseRestart={sync:syncRestart};
window.__dgCourseBack={sync:syncBack,current:function(id){return (id in currentChunk)?currentChunk[id]:null}};
window.__dgCourseFwd={sync:syncNext,total:function(id){return (id in currentTotal)?currentTotal[id]:null}};
window.__dgCourseRepeat={sync:syncRepeat};
window.__dgCourseLast={sync:syncLast};
window.__dgCourseFirst={sync:syncFirst};
window.__dgCourseSleep={get:function(){return sleepMinutes},deadline:function(){return sleepDeadline},set:setSleep,expire:expireSleep,left:sleepLeftMs,refreshLeft:syncSleepLeft,extend:extendSleep};
window.__dgCourseProgress={sync:syncProgress};
window.__dgCourseCaption={sync:syncCaption,text:captionText};
window.__dgCourseTimeLeft={seconds:leftSeconds,label:leftLabel,estimate:estimateLeft};
window.__dgCourseRepeatLesson={get:function(){return repeatLesson},pending:function(){return !!repeatTimer}};
window.__dgCourseSavedSentence={get:function(id){return savedSentences[id]||null},all:function(){return Object.assign({},savedSentences)},sync:syncSaved};
})();
