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
   auto-next handover. */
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
   n.nodeValue=n.nodeValue.replace(/Free to read here\s*·\s*sample course, no payment/i,T('Open for study · No payment required','अध्ययन हेतु उपलब्ध · कोई शुल्क नहीं'));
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
 cancelAuto();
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
   if(btn&&btn.parentNode){syncBack(btn.parentNode,c,f);syncNext(btn.parentNode,c,f)}
  },
  onDone:function(){clearPlace(id);delete currentChunk[id];delete currentTotal[id]},
  onState:function(st){
  if(btn)btn.textContent=st==='playing'?T('Stop Lecture','व्याख्यान बंद करें'):playLabel(id,text,code);
  if(btn&&btn.parentNode){syncRestart(btn.parentNode,c,f);syncBack(btn.parentNode,c,f);syncNext(btn.parentNode,c,f)}
  if(st!=='playing'){
   if(playingId===id)playingId=null;
   if(st==='stopped'&&suppressAutoId===id){suppressAutoId=null;return}
   if(st==='stopped'&&autoNext&&typeof idx==='number'&&typeof total==='number'&&idx<total-1){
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
 if(started)currentChunk[id]=startAt;
 if(btn)btn.textContent=started?T('Stop Lecture','व्याख्यान बंद करें'):playLabel(id,text,code);
 if(btn&&btn.parentNode){syncRestart(btn.parentNode,c,f);syncBack(btn.parentNode,c,f);syncNext(btn.parentNode,c,f)}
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
  var back=document.createElement('button');back.type='button';back.className='alt dgLecBack';
  back.style.display='none';
  back.addEventListener('click',function(){backSentence(c,f,play,idx,flat.length)});
  var fwd=document.createElement('button');fwd.type='button';fwd.className='alt dgLecFwd';
  fwd.style.display='none';
  fwd.addEventListener('click',function(){nextSentence(c,f,play,idx,flat.length)});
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
  bar.appendChild(play);bar.appendChild(back);bar.appendChild(fwd);bar.appendChild(restart);bar.appendChild(guru);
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
  var note=document.createElement('p');note.className='dgLecNote';
  note.textContent=T('Narration in a clear women\u2019s voice. Stop remembers your place on this device; Resume continues from that sentence, Previous sentence repeats the line before it, and Next sentence moves one line ahead.','स्पष्ट महिला स्वर में व्याख्यान। बंद करने पर आपका स्थान इस डिवाइस पर सहेजा रहेगा; जारी रखें उसी वाक्य से आगे बढ़ाएगा, पिछला वाक्य उससे पहले की पंक्ति दोहराएगा, और अगला वाक्य एक पंक्ति आगे बढ़ाएगा।');
  el.appendChild(bar);el.appendChild(note);
 }
 var lessonId='course-'+c.id+'-'+f.mi+'-'+f.li;
 syncRestart(bar,c,f);syncBack(bar,c,f);syncNext(bar,c,f);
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
})();
