/* z215 pathshala copyfix (z194 scrub kept): paid-course copy consistency; broken lecture-series players hidden; guided path entry */
(function(){if(window.__dg50)return;window.__dg50=1;
function hi(){try{return (document.documentElement.lang||'').indexOf('hi')===0||localStorage.getItem('dgLang')==='hi'}catch(e){return false}}
function fixText(n){var t=n.nodeValue;if(!t)return;var o=t;
 t=t.replace(/Every course is free to read here, lesson by lesson\.?/i,'Courses are taught by the subject guru, lesson by lesson — ₹199 per course, all courses ₹499.')
 .replace(/Every course here is free to read[^.]*\.[^.]*No payment is taken\.?/i,'Courses are taught by the subject guru, lesson by lesson — ₹199 per course, all courses ₹499. Online payment is coming very soon.')
 .replace(/Free to read here\s*·\s*sample course, no payment/gi,'₹199 per course · All courses ₹499')
 .replace(/Free to read here\s*·\s*sample syllabus, no payment/gi,'Guided syllabus · ₹199 per course')
 .replace(/13 courses\s*·\s*first lesson free/gi,'Courses · ₹199 each · All ₹499')
 .replace(/first lesson free/gi,'₹199 per course')
 .replace(/sample courses?/gi,'guided courses').replace(/free preview/gi,'Start Lecture')
 .replace(/Open for study\s*·\s*No payment required/gi,'₹199 per course · All courses ₹499')
 .replace(/no payment is needed to begin/gi,'payment opens very soon')
 .replace(/Guided paths — free, date by date/gi,'Guided paths, date by date')
 .replace(/निर्देशित मार्ग — निःशुल्क, तिथि सहित/g,'निर्देशित मार्ग, तिथि सहित')
 .replace(/यहाँ निःशुल्क पढ़ें\s*·\s*नमूना कोर्स, कोई भुगतान नहीं/g,'प्रति कोर्स ₹199 · सभी कोर्स ₹499')
 .replace(/यहाँ निःशुल्क पढ़ें\s*·\s*नमूना पाठ्यक्रम, कोई भुगतान नहीं/g,'मार्गदर्शित पाठ्यक्रम · प्रति कोर्स ₹199')
 .replace(/Gyaan for every home — open to read for everyone\. Sample fees[^.]*\./gi,'Gyaan for every home. Courses are ₹199 each, all courses ₹499 together; online payment is coming very soon.')
 .replace(/हर घर हेतु ज्ञान — सबके लिए पढ़ने को खुला। नमूना शुल्क[^।]*।/g,'हर घर हेतु ज्ञान। प्रति कोर्स ₹199, सभी कोर्स एक साथ ₹499; ऑनलाइन भुगतान बहुत जल्द आ रहा है।')
 .replace(/All lessons and the syllabus are open to read here[^.]*\./gi,'₹199 per course · All courses ₹499. Online payment is coming very soon.')
 .replace(/सभी पाठ व पाठ-क्रम यहाँ खुले हैं[^।]*।/g,'प्रति कोर्स ₹199 · सभी कोर्स ₹499। ऑनलाइन भुगतान बहुत जल्द आ रहा है।')
 .replace(/enjoy the free lessons, books and lectures/gi,'enjoy the books and Daily Wisdom')
 .replace(/मुफ़्त पाठ, ग्रंथ और व्याख्यान पढ़ें/g,'ग्रंथ और दैनिक ज्ञान पढ़ें')
 .replace(/13 कोर्स · पहला पाठ मुफ़्त/g,'कोर्स · प्रति कोर्स ₹199 · सभी ₹499')
 .replace(/पहला पाठ मुफ़्त/g,'प्रति कोर्स ₹199')
 .replace(/मुफ़्त झलक/g,'व्याख्यान शुरू करें');
 if(t!==o)n.nodeValue=t}
function scrub(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);var a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(fixText)}
function hideBroken(){document.querySelectorAll('button,a').forEach(function(el){var t=(el.textContent||'').trim();if(/Watch the linked lecture|Lecture Series|व्याख्यान श्रृंखला/i.test(t))el.style.display='none'});
 document.querySelectorAll('.lecVidPlayer,#lecVidPlayer').forEach(function(el){if(!el.closest('[data-course],.courseDetail,.dgCourse'))el.style.display='none'})}
function guidedBtn(){if(document.getElementById('dg50Guided'))return;if(!/pathshala|paths|courses/.test(location.pathname+location.hash))return;var host=document.querySelector('#pathshalaLayer,main');if(!host)return;
 var b=document.createElement('button');b.id='dg50Guided';b.type='button';b.textContent=hi()?'निर्देशित मार्ग शुरू करें →':'Start a Guided Path →';
 b.style.cssText='display:block;margin:14px auto;padding:12px 22px;border-radius:999px;border:1px solid #C5A15A;background:#173D2C;color:#fff;font-weight:700;cursor:pointer';
 b.onclick=function(){location.hash='#paths';setTimeout(function(){var p=document.querySelector('#paths,.dg9PathGrid');if(p)p.scrollIntoView({behavior:'smooth',block:'start'})},350)};
 var anchor=document.querySelector('.dg9Hint,#courses');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(b,anchor);else host.prepend(b)}
function run(){scrub(document.body);hideBroken();guidedBtn()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(function(){clearTimeout(window.__dg50t);window.__dg50t=setTimeout(run,250)}).observe(document.documentElement,{childList:true,subtree:true});
})();
