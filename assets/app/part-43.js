/* z182 QA fix: card Start Lecture = one tap, lecture actually starts */
(function(){
"use strict";
function hi(){try{return typeof lang!=='undefined'&&lang==='hi'}catch(e){return false}}
window.dgCourseStartNow=function(id){
 if(typeof openCourse!=='function')return;
 openCourse(id);
 var tries=0;
 var iv=setInterval(function(){
  tries++;
  var sheet=document.getElementById('stDetailSheet');
  var start=sheet&&sheet.querySelector('.dgCourseStart');
  if(start&&start.dataset.dgLec){clearInterval(iv);start.click();
   setTimeout(function(){
    var voices=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
    var bar=sheet.querySelector('.dgLecBar');
    if(!voices.length&&bar&&!bar.parentNode.querySelector('.dgNoVoiceNote')){
     var n=document.createElement('p');n.className='dgLecNote dgNoVoiceNote';
     n.textContent=hi()?'इस डिवाइस पर आवाज़ उपलब्ध नहीं है — पाठ नीचे पढ़ सकते हैं।':'Voice is not available on this device — you can read the lesson below.';
     bar.after(n);
    }
   },900);
  }
  else if(tries>40)clearInterval(iv);
 },120);
};
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.dgCrStart');
 if(b){
  var m=/openCourse\('([^']+)'\)/.exec(b.getAttribute('onclick')||'');
  if(m){e.preventDefault();e.stopPropagation();window.dgCourseStartNow(m[1]);return}
 }
 var play=e.target.closest&&e.target.closest('.dgLecPlay');
 if(play){
  setTimeout(function(){
   var voices=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
   if(!voices.length&&!/Pause|रोकें/.test(play.textContent)){
    var bar=play.closest('.dgLecBar');
    if(bar&&!bar.parentNode.querySelector('.dgNoVoiceNote')){
     var n=document.createElement('p');n.className='dgLecNote dgNoVoiceNote';
     n.textContent=hi()?'इस डिवाइस पर आवाज़ उपलब्ध नहीं है — पाठ नीचे पढ़ सकते हैं।':'Voice is not available on this device — you can read the lesson below.';
     bar.after(n);
    }
   }
  },700);
 }
},true);
})();
