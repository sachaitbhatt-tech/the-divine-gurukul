/* z179 Course lecture: Start Lecture opens lesson + narration */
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
+'#courses .tag,#courses .chip,#pathshala .courseCard .tag,#stDetailSheet .tag{display:none!important}'
+'#stDetailSheet .st-actions{display:none!important}'
+'#stDetailSheet .st-priceRow{display:none!important}'
+'.cr-lesson .freeBadge,.cr-lesson [class*=free]{display:none!important}';
document.head.appendChild(style);
var playingId=null;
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
function speakLesson(c,f,btn){
 var id='course-'+c.id+'-'+f.mi+'-'+f.li;
 if(typeof dgSpeakText!=='function')return;
 var started=dgSpeakText(lessonText(c,f),hi()?'hi':'en',{id:id,onState:function(st){
  if(btn)btn.textContent=st==='playing'?T('Pause Lecture','व्याख्यान रोकें'):T('Start Lecture','व्याख्यान शुरू करें');
  if(st!=='playing')playingId=null;
 }});
 playingId=started?id:null;
 if(btn)btn.textContent=started?T('Pause Lecture','व्याख्यान रोकें'):T('Start Lecture','व्याख्यान शुरू करें');
}
function openLessonAt(c,idx,autoplay){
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
  play.textContent=T('Start Lecture','व्याख्यान शुरू करें');
  play.addEventListener('click',function(){speakLesson(c,f,play)});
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
  bar.appendChild(play);bar.appendChild(guru);
  if(idx<flat.length-1){
   var next=document.createElement('button');next.type='button';next.className='alt';
   next.textContent=T('Next Lesson','अगला पाठ')+' →';
   next.addEventListener('click',function(){openLessonAt(c,idx+1,true)});
   bar.appendChild(next);
  }
  var note=document.createElement('p');note.className='dgLecNote';
  note.textContent=T('Narration in a clear women\u2019s voice. Tap again to pause.','स्पष्ट महिला स्वर में व्याख्यान। रोकने के लिए पुनः दबाएँ।');
  el.appendChild(bar);el.appendChild(note);
 }
 if(autoplay){var pb=bar.querySelector('.dgLecPlay');if(pb)speakLesson(c,f,pb)}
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
})();
