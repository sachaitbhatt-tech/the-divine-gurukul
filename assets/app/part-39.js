/* z177 Courses fix: real start, lesson reader, saved progress */
(function(){
"use strict";
function hi(){try{return (typeof lang!=='undefined'&&lang==='hi')}catch(e){return false}}
function T(en,hn){return hi()?hn:en}
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* persist progress + quiz */
try{
 var saved=JSON.parse(localStorage.getItem('dgCourseV1')||'{}');
 if(typeof CR!=='undefined'){CR.done=saved.done||{};CR.quizAns=saved.quizAns||{}}
}catch(e){}
function save(){try{localStorage.setItem('dgCourseV1',JSON.stringify({done:CR.done,quizAns:CR.quizAns}))}catch(e){}}
var style=document.createElement('style');
style.textContent='.dgCourseStart{display:block;width:100%;margin:14px 0 6px;padding:15px;border:0;border-radius:999px;background:#173D2C;color:#fff;font-weight:700;font-size:1.05rem;cursor:pointer;min-height:52px}'
+'.dgLessonRead{display:none;margin:10px 0 4px;padding:14px;background:#fffaf0;border:1px solid #e3d3ae;border-radius:14px;line-height:1.65}'
+'.dgLessonRead.open{display:block}.dgLessonRead h5{margin:0 0 6px;font-size:1.05rem;color:#173D2C}'
+'.cr-lesson.dgNext{outline:2px solid #C5A15A;border-radius:12px}';
document.head.appendChild(style);
/* rename Free preview -> Start course everywhere */
function rename(root){
 (root||document).querySelectorAll('button').forEach(function(b){
  var t=(b.textContent||'').trim();
  if(/^Free preview/.test(t))b.textContent=T('Start course','कोर्स शुरू करें')+' →';
  if(/^(फ़्री झलक|मुफ़्त झलक)/.test(t))b.textContent='कोर्स शुरू करें →';
 });
}
new MutationObserver(function(){rename(document)}).observe(document.documentElement,{childList:true,subtree:true});
rename(document);
/* wrap toggleLessonDone: save + keep scroll position */
if(typeof toggleLessonDone==='function'){
 var _toggle=toggleLessonDone;
 toggleLessonDone=function(key,cid){
  var sheet=document.getElementById('stDetail'),y=sheet?sheet.scrollTop:0,wy=window.scrollY;
  _toggle(key,cid);save();
  requestAnimationFrame(function(){if(sheet)sheet.scrollTop=y;window.scrollTo(0,wy);enhance(cid)});
 };
}
if(typeof answerQuiz==='function'){
 var _aq=answerQuiz;answerQuiz=function(a,b,c){_aq(a,b,c);save()};
}
function firstIncomplete(c){
 for(var mi=0;mi<c.modules.length;mi++)for(var li=0;li<c.modules[mi].lessons.length;li++)
  if(!CR.done[c.id+':'+mi+':'+li])return{mi:mi,li:li};
 return{mi:0,li:0};
}
function enhance(id){
 var c=(typeof courseById==='function')?courseById(id):null;
 var sheet=document.getElementById('stDetailSheet');if(!c||!sheet)return;
 rename(sheet);
 var lessons=sheet.querySelectorAll('.cr-lesson');
 var flat=[];c.modules.forEach(function(m,mi){m.lessons.forEach(function(l,li){flat.push({m:m,l:l,mi:mi,li:li})})});
 lessons.forEach(function(el,i){
  var f=flat[i];if(!f||el.querySelector('.dgReadBtn'))return;
  var btn=document.createElement('button');btn.type='button';btn.className='tab dgReadBtn';
  btn.textContent=T('Read lesson','पाठ पढ़ें');
  var box=document.createElement('div');box.className='dgLessonRead';
  var learn=(c.learn||[]).map(function(x){return '<li>'+esc2(hi()?x[1]:x[0])+'</li>'}).join('');
  box.innerHTML='<h5>'+esc2(typeof su==='function'?su(f.l.t):f.l.t)+'</h5>'
   +'<p><b>'+esc2(typeof su==='function'?su(f.m.t):f.m.t)+'</b> · '+f.l.mins+' '+T('minutes','मिनट')+'</p>'
   +'<p>'+esc2(typeof su==='function'?su(c.desc):c.desc)+'</p>'
   +(learn?'<p><b>'+T('In this course you will learn','इस कोर्स में आप सीखेंगे')+':</b></p><ul>'+learn+'</ul>':'')
   +'<p><b>'+T('Practice','अभ्यास')+':</b> '+T('Write the key points in your diary and apply one point in today\u2019s life.','मुख्य बिंदु अपनी डायरी में लिखें और एक बिंदु आज के जीवन में प्रयोग करें।')+'</p>'
   +(f.l.kind?'<p>'+T('Use “Open linked lesson” above for the linked grantha/lecture.','जुड़ा ग्रन्थ/प्रवचन खोलने के लिए ऊपर का बटन दबाएँ।')+'</p>':'');
  btn.addEventListener('click',function(){box.classList.toggle('open');
   btn.textContent=box.classList.contains('open')?T('Close lesson','पाठ बंद करें'):T('Read lesson','पाठ पढ़ें')});
  el.appendChild(btn);el.appendChild(box);
 });
 /* prominent start/continue at top of detail */
 if(!sheet.querySelector('.dgCourseStart')){
  var nxt=firstIncomplete(c);
  var doneCount=Object.keys(CR.done).filter(function(k){return k.indexOf(c.id+':')===0}).length;
  var start=document.createElement('button');start.type='button';start.className='dgCourseStart';
  start.textContent=(doneCount?T('Continue — Lesson ','जारी रखें — पाठ '):T('Start — Lesson ','शुरू करें — पाठ '))
   +(nxt.mi+1)+'.'+(nxt.li+1)+' →';
  start.addEventListener('click',function(){
   var idx=flat.findIndex(function(f){return f.mi===nxt.mi&&f.li===nxt.li});
   var el=lessons[idx];if(!el)return;
   lessons.forEach(function(x){x.classList.remove('dgNext')});el.classList.add('dgNext');
   el.scrollIntoView({behavior:'smooth',block:'center'});
   var rb=el.querySelector('.dgReadBtn');if(rb&&!el.querySelector('.dgLessonRead.open'))rb.click();
  });
  var grid=sheet.querySelector('.st-detailGrid');
  if(grid)grid.insertAdjacentElement('beforebegin',start);else sheet.prepend(start);
 }
}
if(typeof openCourse==='function'){
 var _open=openCourse;
 openCourse=function(id){_open(id);requestAnimationFrame(function(){enhance(id)})};
}
if(typeof renderCourses==='function')renderCourses();
})();
