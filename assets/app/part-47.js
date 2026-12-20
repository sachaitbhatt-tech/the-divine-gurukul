/* z187 Course price (Sachait approved 2026-12-20): ₹199 per course,
   all courses ₹499. Payment gateway not live yet — honest notice. */
(function(){
"use strict";
function hi(){try{return typeof lang!=='undefined'&&lang==='hi'}catch(e){return false}}
function T(en,hn){return hi()?hn:en}
var st=document.createElement('style');
st.textContent='.dgCrPrice{margin:8px 0 0;font-weight:800;font-size:1.05rem}'
+'.dgCrPrice small{font-weight:600;opacity:.75;font-size:.85rem}'
+'.dgAllCourses{margin:14px auto;max-width:720px;text-align:center;padding:14px 18px;'
+'border:1.5px solid #C5A15A;border-radius:16px;background:rgba(197,161,90,.12);font-weight:700}';
document.head.appendChild(st);
function priceLine(){
 return '₹199 <small>'+T('per course','प्रति कोर्स')+' · '
  +T('All courses','सभी कोर्स')+' ₹499</small>';
}
function decorate(){
 document.querySelectorAll('.dgCrBody').forEach(function(b){
  if(b.querySelector('.dgCrPrice'))return;
  var p=document.createElement('p');p.className='dgCrPrice';p.innerHTML=priceLine();
  var btns=b.querySelector('.dgCrBtns');
  if(btns)b.insertBefore(p,btns);else b.appendChild(p);
 });
 /* all-courses line once, above first card's grid */
 var first=document.querySelector('.dgCrCard');
 if(first&&!document.querySelector('.dgAllCourses')){
  var grid=first.parentElement;
  if(grid&&grid.parentElement){
   var d=document.createElement('div');d.className='dgAllCourses';
   d.innerHTML=T('One course ₹199 · <b>All courses together ₹499</b>',
                 'एक कोर्स ₹199 · <b>सभी कोर्स एक साथ ₹499</b>');
   grid.parentElement.insertBefore(d,grid);
  }
 }
}
/* Buy notice with real price, honest payment-coming-soon */
window.dgCourseBuy=function(id){
 var m=document.createElement('div');m.className='dgBuyModal';
 m.innerHTML='<div class="dgBuyBox" role="dialog" aria-modal="true"><h3>'
  +T('Buy this course','कोर्स खरीदें')+'</h3>'
  +'<p style="font-size:1.35rem;font-weight:800;margin-bottom:6px">₹199</p>'
  +'<p>'+T('or all courses together for ₹499.','या सभी कोर्स एक साथ ₹499 में।')+'</p>'
  +'<p>'+T('Online payment is coming very soon. Until then, you can enroll and begin studying here.',
           'ऑनलाइन भुगतान बहुत जल्द आ रहा है। तब तक आप यहाँ नामांकन करके पढ़ना शुरू कर सकते हैं।')
  +'</p><button type="button">'+T('Enroll and start','नामांकन करके शुरू करें')+'</button></div>';
 document.body.appendChild(m);
 m.addEventListener('click',function(e){if(e.target===m)m.remove()});
 m.querySelector('button').addEventListener('click',function(){
  m.remove();if(window.dgCourseEnroll)window.dgCourseEnroll(id);
 });
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate);
else decorate();
setTimeout(decorate,800);setTimeout(decorate,2000);
new MutationObserver(function(){clearTimeout(window.__dgPriceT);
 window.__dgPriceT=setTimeout(decorate,300);})
 .observe(document.documentElement,{childList:true,subtree:true});
})();
