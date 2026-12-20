/* z188: poster/src data- mein, screen ke paas aane par part-42 load karega */
/* z180 Course card: guru video, Hindi name, lessons line, Enroll + Buy.
   Sachait design: photo ki jagah guru padhate hue video, niche sirf
   Hindi naam + "N lessons · Guidance: recorded Gurukul lessons",
   fir Enroll aur Buy. No chips, no mess. */
(function(){
"use strict";
function hi(){try{return typeof lang!=='undefined'&&lang==='hi'}catch(e){return false}}
function T(en,hn){return hi()?hn:en}
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* subject guru per course (9 fixed guru characters, never reused wrongly) */
var GURU={
 'sanskrit-prarambh':'sanskrit','gita-adhyayan':'gita','yoga-sadhana':'yoga',
 'ayurveda-parichay':'ayurveda','aushadhi-pehchan':'ayurveda',
 'upanishad-chintan':'upanishads','vedic-chanting':'vedas',
 'chalisa-aarti-path':'puranas','jyotish-parichay':'vedas',
 'ekagrata-focus':'yoga','nirnay-shakti':'gita','shastra-anuvaad':'sanskrit',
 'sanatan-jeevan':'pathshala'};
function guruFor(c){
 if(GURU[c.id])return GURU[c.id];
 var s=((c.id||'')+' '+(c.cat||'')+' '+(c.en||'')).toLowerCase();
 var map={sanskrit:'sanskrit',gita:'gita',veda:'vedas',upanishad:'upanishads',
  ayurveda:'ayurveda',aushadhi:'ayurveda',yoga:'yoga',purana:'puranas',
  bhakti:'puranas',kala:'kalas',jyotish:'vedas'};
 for(var k in map)if(s.indexOf(k)>-1)return map[k];
 return 'pathshala';
}
/* enrollment, saved on device */
function enrollments(){
 try{return JSON.parse(localStorage.getItem('dgEnrollV1')||'{}')}catch(e){return{}}
}
function isEnrolled(id){return !!enrollments()[id]}
function enroll(id){
 var all=enrollments();all[id]=Date.now();
 try{localStorage.setItem('dgEnrollV1',JSON.stringify(all))}catch(e){}
}
var style=document.createElement('style');
style.textContent=
 '.dgCrCard{overflow:hidden}'
+'.dgCrVid{position:relative;background:#0e2a1e}'
+'.dgCrVid video{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#0e2a1e}'
+'.dgCrVid .dgVidWrap{width:100%}'
+'.dgCrBody{padding:14px 16px 16px}'
+'.dgCrName{display:block;width:100%;text-align:left;background:none;border:0;padding:0;cursor:pointer;'
+'font-family:"Cormorant Garamond",serif;font-size:1.28rem;font-weight:700;line-height:1.3;color:inherit}'
+'.dgCrLine{margin:6px 0 0;font-size:.92rem;color:#9A7B34}'
+'.dgCrProg{height:5px;border-radius:99px;background:rgba(197,161,90,.25);margin:10px 0 0;overflow:hidden}'
+'.dgCrProg i{display:block;height:100%;background:#C5A15A;border-radius:99px}'
+'.dgCrBtns{display:flex;gap:10px;margin-top:14px}'
+'.dgCrBtns button{flex:1;min-height:50px;border-radius:999px;font-weight:700;font-size:1rem;cursor:pointer;padding:10px 12px}'
+'.dgCrEnroll{border:0;background:#C5A15A;color:#173D2C}'
+'.dgCrBuy{border:1.5px solid #C5A15A;background:transparent;color:inherit}'
+'.dgCrStart{border:0;background:#C5A15A;color:#173D2C}'
+'.dgBuyModal{position:fixed;inset:0;z-index:9999;background:rgba(8,24,16,.72);display:flex;align-items:center;justify-content:center;padding:20px}'
+'.dgBuyBox{max-width:420px;width:100%;background:#173D2C;color:#F3E9D2;border:1px solid #C5A15A;border-radius:18px;padding:26px 24px;text-align:center}'
+'.dgBuyBox h3{margin:0 0 10px;font-family:"Cormorant Garamond",serif;font-size:1.5rem}'
+'.dgBuyBox p{margin:0 0 18px;line-height:1.6}'
+'.dgBuyBox button{min-height:50px;width:100%;border:0;border-radius:999px;background:#C5A15A;color:#173D2C;font-weight:700;font-size:1rem;cursor:pointer}'
+'body.notHome .crumbBar{padding-top:94px!important}'
+'@media(max-width:640px){body.notHome .crumbBar{padding-top:82px!important}}'
+'html.appMode body.notHome .crumbBar{padding-top:calc(96px + env(safe-area-inset-top,0px))!important}'
+'.dgCrToast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:9999;background:#173D2C;color:#F3E9D2;'
+'border:1px solid #C5A15A;border-radius:999px;padding:12px 20px;font-weight:600;box-shadow:0 8px 28px rgba(0,0,0,.35)}';
document.head.appendChild(style);
function toast(msg){
 var t=document.createElement('div');t.className='dgCrToast';t.textContent=msg;
 document.body.appendChild(t);setTimeout(function(){t.remove()},3200);
}
/* Buy: payment gateway is not live yet — honest notice, no fake form/price */
window.dgCourseBuy=function(id){
 var c=(typeof courseById==='function')?courseById(id):null;
 var m=document.createElement('div');m.className='dgBuyModal';
 m.innerHTML='<div class="dgBuyBox" role="dialog" aria-modal="true"><h3>'
  +T('Buy this course','कोर्स खरीदें')+'</h3><p>'
  +T('Online payment is coming very soon. Until then, you can enroll and study this course here — no payment is needed to begin.',
     'ऑनलाइन भुगतान बहुत जल्द आ रहा है। तब तक आप यहाँ नामांकन करके यह कोर्स पढ़ सकते हैं — शुरू करने के लिए कोई भुगतान आवश्यक नहीं है।')
  +'</p><button type="button">'+T('Enroll and start','नामांकन करके शुरू करें')+'</button></div>';
 document.body.appendChild(m);
 m.addEventListener('click',function(e){if(e.target===m)m.remove()});
 m.querySelector('button').addEventListener('click',function(){
  m.remove();window.dgCourseEnroll(id);
 });
};
window.dgCourseEnroll=function(id){
 enroll(id);
 toast(T('Enrolled ✓ Tap Start Lecture to begin.','नामांकन हो गया ✓ व्याख्यान शुरू करने के लिए दबाएँ।'));
 if(typeof renderCourses==='function')renderCourses();
};
/* one guru video at a time */
document.addEventListener('play',function(e){
 if(e.target&&e.target.tagName==='VIDEO'){
  document.querySelectorAll('video').forEach(function(v){if(v!==e.target&&!v.paused)v.pause()});
 }
},true);
/* the clean card */
function cardHTML(c){
 var pr=(typeof courseProgress==='function')?courseProgress(c):{done:0,total:0,pct:0};
 var gid=guruFor(c),enrolled=isEnrolled(c.id);
 var lessons=(typeof courseLessons==='function')?courseLessons(c):0;
 var btns=enrolled
  ?'<button type="button" class="dgCrStart" onclick="openCourse(\''+c.id+'\')">'
    +(pr.done?T('Continue Lecture','व्याख्यान जारी रखें'):T('Start Lecture','व्याख्यान शुरू करें'))+' →</button>'
    +'<button type="button" class="dgCrBuy" onclick="dgCourseBuy(\''+c.id+'\')">'+T('Buy','खरीदें')+'</button>'
  :'<button type="button" class="dgCrEnroll" onclick="dgCourseEnroll(\''+c.id+'\')">'+T('Enroll','नामांकन करें')+'</button>'
    +'<button type="button" class="dgCrBuy" onclick="dgCourseBuy(\''+c.id+'\')">'+T('Buy','खरीदें')+'</button>';
 return '<article class="cr-card dgCrCard">'
  +'<div class="dgCrVid"><video playsinline muted loop data-dg-no-controls preload="none"'
  +' data-dg-poster="/assets/videos/guru-'+gid+'.jpg" data-dg-src="/assets/videos/guru-'+gid+'.mp4"'
  +' aria-label="'+esc2(T('Guru teaching — ','गुरु पढ़ा रहे हैं — ')+c.en)+'"></video></div>'
  +'<div class="dgCrBody">'
  +'<button type="button" class="dgCrName" onclick="openCourse(\''+c.id+'\')" title="'+esc2(c.en)+'">'+esc2(c.hi)+'</button>'
  +'<p class="dgCrLine">'+lessons+' '+T('lessons · Guidance: recorded Gurukul lessons','पाठ · मार्गदर्शन: रिकॉर्डेड गुरुकुल पाठ')+'</p>'
  +(pr.done?'<div class="dgCrProg"><i style="width:'+pr.pct+'%"></i></div>':'')
  +'<div class="dgCrBtns">'+btns+'</div>'
  +'</div></article>';
}
if(typeof courseCard==='function'){
 courseCard=cardHTML;
 if(typeof renderCourses==='function')renderCourses();
}else{
 /* chunk may load later: keep checking briefly */
 var tries=0,iv=setInterval(function(){
  tries++;
  if(typeof courseCard==='function'){
   courseCard=cardHTML;clearInterval(iv);
   if(typeof renderCourses==='function')renderCourses();
  }else if(tries>40)clearInterval(iv);
 },250);
}
})();
