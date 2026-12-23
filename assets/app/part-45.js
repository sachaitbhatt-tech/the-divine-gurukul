/* z185 Voice: course lecture narration speed (Slow / Normal / Fast),
   remembered on this device. Course narration (part-40) spoke at one
   fixed pace; lecture players students know (YouTube, PW) let the
   listener choose the pace. Applies only to course-* narration ids;
   reader voice, Daily Wisdom and every other spoken item untouched.
   Women's voice default and pitch are unchanged — only the rate.
   z241: quiet "Volume" (Full / Gentle / Soft) beside Speed —
   podcast players (Pocket Casts Playback Effects) keep speed
   and volume together in the player. The choice already existed
   (z127) but its only control sat in the removed Lectures
   section, so course listeners could not reach it; this reuses
   the same saved preference (dgSetVoiceVol), honestly capped
   at the phone's own volume, never above it.
   z244: quiet "Voice" (Women's / Men's) in the same bar —
   read-aloud players (Google Play Books) keep voice choice
   beside speed where listening happens. The choice already
   existed (Settings / removed Lectures controls) but course
   listeners had to leave the lesson to reach it; this reuses
   the same saved preference (dgSetVoiceGender). Women's
   voice stays the default, men's is optional, pitch is
   never shifted to fake either. */
(function(){
"use strict";
function hi(){try{return typeof lang!=='undefined'&&lang==='hi'}catch(e){return false}}
function T(en,hn){return hi()?hn:en}
var SPEEDS=[0.85,1,1.15,1.25];
var speed=1;
try{
 var saved=parseFloat(localStorage.getItem('dgCourseSpeedV1'));
 if(SPEEDS.indexOf(saved)>-1)speed=saved;
}catch(e){}
function save(){try{localStorage.setItem('dgCourseSpeedV1',String(speed))}catch(e){}}
/* wrap dgSpeakText once it exists (part-23 loads earlier, defer order) */
function wrap(){
 if(typeof window.dgSpeakText!=='function'||window.dgSpeakText.__dgCourseSpeed)return false;
 var orig=window.dgSpeakText;
 var wrapped=function(text,code,opts){
  opts=opts||{};
  if(opts.id&&String(opts.id).indexOf('course-')===0&&!opts.rate&&speed!==1){
   var base=(typeof dgSpeechRate==='function')?dgSpeechRate(false):0.92;
   opts=Object.assign({},opts,{rate:Math.min(1.8,Math.max(0.5,base*speed))});
  }
  return orig(text,code,opts);
 };
 wrapped.__dgCourseSpeed=true;
 window.dgSpeakText=wrapped;
 return true;
}
if(!wrap()){var tries=0;var iv=setInterval(function(){if(wrap()||++tries>40)clearInterval(iv)},250)}
var style=document.createElement('style');
style.textContent='.dgLecSpeed,.dgLecVol,.dgLecVoice{display:flex;align-items:center;gap:8px;flex:1;min-width:150px;min-height:50px;border-radius:999px;border:1px solid #C5A15A;background:#fffaf0;color:#173D2C;font-weight:700;padding:6px 14px;cursor:pointer}'
+'.dgLecSpeed select,.dgLecVol select,.dgLecVoice select{flex:1;min-height:36px;border:0;background:transparent;color:#173D2C;font:inherit;font-weight:700;cursor:pointer}';
document.head.appendChild(style);
function labelFor(v){
 if(v===0.85)return T('Slow','धीमी')+' · 0.85×';
 if(v===1)return T('Normal','सामान्य')+' · 1×';
 if(v===1.15)return T('Fast','तेज़')+' · 1.15×';
 return T('Faster','और तेज़')+' · 1.25×';
}
function syncAll(){
 document.querySelectorAll('.dgLecSpeed select').forEach(function(s){s.value=String(speed)});
}
/* z241: narration volume, same saved preference as z127 */
var VOLS=['full','gentle','soft'];
var vol='full';
try{
 var savedPrefs=JSON.parse(localStorage.getItem('dgVoicePrefsV1')||'null');
 if(savedPrefs&&VOLS.indexOf(savedPrefs.voiceVol)>-1)vol=savedPrefs.voiceVol;
}catch(e){}
function volLabel(v){
 if(v==='gentle')return T('Gentle','हल्का');
 if(v==='soft')return T('Soft','धीमा');
 return T('Full','पूरा');
}
function syncVol(){
 document.querySelectorAll('.dgLecVol select').forEach(function(s){s.value=vol});
}
function injectVol(bar){
 if(!bar||bar.querySelector('.dgLecVol'))return;
 var lab=document.createElement('label');
 lab.className='dgLecVol';
 lab.title=T('Narration volume — Gentle and Soft speak more quietly without changing your phone\u2019s volume, for night or shared-room listening. Full is the normal level; no setting can make it louder than your phone volume. Some device voices ignore volume. Remembered on this device.',
             'व्याख्यान वॉल्यूम — हल्का और धीमा फोन का वॉल्यूम बदले बिना आवाज़ धीमी करते हैं, रात या साझा कमरे में सुनने के लिए। पूरा सामान्य स्तर है; कोई सेटिंग फोन वॉल्यूम से तेज़ नहीं कर सकती। कुछ डिवाइस आवाज़ें वॉल्यूम नहीं मानतीं। इस डिवाइस पर सहेजा रहता है।');
 var span=document.createElement('span');
 span.textContent=T('Volume','वॉल्यूम');
 var sel=document.createElement('select');
 sel.setAttribute('aria-label',T('Narration volume','व्याख्यान वॉल्यूम'));
 VOLS.forEach(function(v){
  var o=document.createElement('option');
  o.value=v;o.textContent=volLabel(v);
  if(v===vol)o.selected=true;
  sel.appendChild(o);
 });
 sel.addEventListener('change',function(){
  if(VOLS.indexOf(sel.value)<0)return;
  vol=sel.value;
  if(typeof window.dgSetVoiceVol==='function')window.dgSetVoiceVol(vol);
  syncVol();
  /* if this lesson is speaking now, continue it at the new level:
     same-id tap stops and saves the sentence (z204), next tap resumes */
  var play=bar.querySelector('.dgLecPlay');
  if(play&&/Pause|Stop|रोकें|बंद करें/.test(play.textContent)){
   play.click();
   setTimeout(function(){play.click()},400);
  }
 });
 lab.appendChild(span);lab.appendChild(sel);
 bar.appendChild(lab);
}
/* z244: women's/men's voice, same saved preference as Settings */
var GENDERS=['female','male'];
var gender='female';
try{
 var vp=JSON.parse(localStorage.getItem('dgVoicePrefsV1')||'null');
 var narrCode=(vp&&vp.narrLang)||(hi()?'hi':'en');
 if(vp&&vp.prefs&&vp.prefs[narrCode]&&GENDERS.indexOf(vp.prefs[narrCode].gender)>-1)gender=vp.prefs[narrCode].gender;
}catch(e){}
function genderLabel(v){
 if(v==='male')return T("Men's",'पुरुष');
 return T("Women's",'महिला');
}
function syncVoice(){
 document.querySelectorAll('.dgLecVoice select').forEach(function(s){s.value=gender});
}
function injectVoice(bar){
 if(!bar||bar.querySelector('.dgLecVoice'))return;
 var lab=document.createElement('label');
 lab.className='dgLecVoice';
 lab.title=T('Narration voice — women\u2019s voice is the default, men\u2019s is optional. Gurukul picks the clearest matching voice on this device and never pitch-shifts a voice to fake one; if the device has no matching voice, the closest clear voice speaks. Remembered on this device.',
             'व्याख्यान आवाज़ — महिला स्वर डिफ़ॉल्ट है, पुरुष स्वर वैकल्पिक है। गुरुकुल इस डिवाइस की सबसे स्पष्ट मिलती आवाज़ चुनता है और किसी आवाज़ की पिच बदलकर नकली आवाज़ नहीं बनाता; मिलती आवाज़ न हो तो सबसे निकट स्पष्ट आवाज़ बोलेगी। इस डिवाइस पर सहेजा रहता है।');
 var span=document.createElement('span');
 span.textContent=T('Voice','आवाज़');
 var sel=document.createElement('select');
 sel.setAttribute('aria-label',T('Narration voice','व्याख्यान आवाज़'));
 GENDERS.forEach(function(v){
  var o=document.createElement('option');
  o.value=v;o.textContent=genderLabel(v);
  if(v===gender)o.selected=true;
  sel.appendChild(o);
 });
 sel.addEventListener('change',function(){
  if(GENDERS.indexOf(sel.value)<0)return;
  gender=sel.value;
  var play=bar.querySelector('.dgLecPlay');
  var wasPlaying=!!(play&&/Pause|Stop|रोकें|बंद करें/.test(play.textContent));
  if(typeof window.dgSetVoiceGender==='function')window.dgSetVoiceGender(gender);
  syncVoice();
  /* if this lesson was speaking, continue it in the new voice from
     the same sentence. dgSetVoiceGender invalidates the paused
     queue, which flips the button to Resume — one tap resumes.
     If it is somehow still playing, same-id tap stops and saves
     the sentence (z204), next tap resumes. */
  if(wasPlaying&&play){
   if(/Pause|Stop|रोकें|बंद करें/.test(play.textContent)){
    play.click();
    setTimeout(function(){play.click()},400);
   }else{
    setTimeout(function(){play.click()},400);
   }
  }
 });
 lab.appendChild(span);lab.appendChild(sel);
 bar.appendChild(lab);
}
function inject(bar){
 injectVoice(bar);
 injectVol(bar);
 if(!bar||bar.querySelector('.dgLecSpeed'))return;
 var lab=document.createElement('label');
 lab.className='dgLecSpeed';
 lab.title=T('Narration speed — remembered on this device. Changing it while listening continues from the same sentence at the new pace.',
             'व्याख्यान गति — इस डिवाइस पर सहेजी रहती है। सुनते समय बदलने पर यही वाक्य नई गति से जारी रहेगा।');
 var span=document.createElement('span');
 span.textContent=T('Speed','गति');
 var sel=document.createElement('select');
 sel.setAttribute('aria-label',T('Narration speed','व्याख्यान गति'));
 SPEEDS.forEach(function(v){
  var o=document.createElement('option');
  o.value=String(v);o.textContent=labelFor(v);
  if(v===speed)o.selected=true;
  sel.appendChild(o);
 });
 sel.addEventListener('change',function(){
  var v=parseFloat(sel.value);
  if(SPEEDS.indexOf(v)<0)return;
  speed=v;save();syncAll();
  /* if this lesson is speaking now, continue it at the new pace:
     same-id tap stops and saves the sentence (z204), next tap resumes */
  var play=bar.querySelector('.dgLecPlay');
  if(play&&/Pause|Stop|रोकें|बंद करें/.test(play.textContent)){
   play.click();
   setTimeout(function(){play.click()},400);
  }
 });
 lab.appendChild(span);lab.appendChild(sel);
 bar.appendChild(lab);
}
function scan(){document.querySelectorAll('.dgLecBar').forEach(inject)}
scan();
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
window.__dgCourseSpeed={get:function(){return speed},speeds:SPEEDS.slice(),wrapped:function(){return !!(window.dgSpeakText&&window.dgSpeakText.__dgCourseSpeed)}};
window.__dgCourseVol={get:function(){return vol},vols:VOLS.slice()};
window.__dgCourseVoice={get:function(){return gender},genders:GENDERS.slice()};
})();
