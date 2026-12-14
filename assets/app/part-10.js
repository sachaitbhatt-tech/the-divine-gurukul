
/* Flipkart-sourced option in the Store — made unmissable: a banner at
   the top of the Store, a dedicated "Available on Flipkart" section
   with those products first, a large blue badge and both rates in
   large clear type on every such product. Rates are honest samples
   (Flipkart sample rate beside the slightly higher Gurukul rate with
   seva charge included); Add to Cart works here and Buy shows the
   seva notice — no live order or delivery is claimed yet. */
(function(){
 if(typeof PRODUCTS==="undefined"||typeof productCard!=="function")return;
 var FK_CATS={books:1,yoga:1,puja:1};
 function fkEligible(p){return !!(p&&FK_CATS[p.cat])}
 function fkRate(p){return Math.max(10,Math.round(p.price*0.92))}
 function fkList(){return PRODUCTS.filter(fkEligible).slice().sort(function(a,b){return b.rc-a.rc})}
 function fkBadge(){return '<span class="dg45Badge" style="background:#2874f0;color:#fff;border-color:#2874f0;font-size:.84rem;font-weight:800;padding:5px 11px;letter-spacing:.02em">'+T("Available on Flipkart","फ्लिपकार्ट पर उपलब्ध")+'</span>'}
 function fkPrices(p){
  return '<span class="dgFkPrices">'
   +'<span class="dgFkRow"><span class="dgFkLbl">'+T("Flipkart rate (sample / indicative)","फ्लिपकार्ट दर (नमूना / सांकेतिक)")+'</span><span class="dgFkAmt">'+fmtRs(fkRate(p))+'</span></span>'
   +'<span class="dgFkRow dgFkGurukul"><span class="dgFkLbl">'+T("Gurukul rate (incl. service charge)","गुरुकुल दर (सेवा शुल्क सहित)")+'</span><span class="dgFkAmt">'+fmtRs(p.price)+'</span></span>'
   +'</span>';
 }
 var _card=productCard;
 window.productCard=function(p){
  var html=_card(p);
  if(!fkEligible(p))return html;
  html=html.replace('<span class="dg45Badges">','<span class="dg45Badges">'+fkBadge());
  html=html.replace(/<span class="st-priceRow">[\s\S]*?<\/span><\/span>/,
    '<span class="st-priceRow"><span class="st-price">'+fmtRs(p.price)+'</span><span class="st-del">'+T("Gurukul rate · sample","Gurukul rate · sample")+'</span></span>'+fkPrices(p));
  return html;
 };
 /* Flipkart products first in the main grid (default popularity sort) */
 if(typeof filteredProducts==="function"){
  var _fp=filteredProducts;
  window.filteredProducts=function(){
   var list=_fp();
   if(typeof ST!=="undefined"&&ST.sort==="pop"){
    list=list.slice().sort(function(a,b){
     var ea=fkEligible(a)?0:1,eb=fkEligible(b)?0:1;
     return ea-eb||b.rc-a.rc;
    });
   }
   return list;
  };
 }
 function mountFk(){
  var store=document.getElementById('store');
  if(!store)return;
  var n=fkList().length;
  var banner=document.getElementById('dgFkBanner');
  if(!banner){
   banner=document.createElement('div');
   banner.id='dgFkBanner';banner.className='dgFkBanner';
   banner.setAttribute('role','region');
   banner.setAttribute('aria-label','Available on Flipkart');
   var note=document.getElementById('storeNote');
   if(note&&note.parentNode)note.parentNode.insertBefore(banner,note);
   else store.insertBefore(banner,store.firstChild);
  }
  banner.innerHTML='<h3>'+T('Available on Flipkart','फ्लिपकार्ट पर उपलब्ध')+'</h3>'
   +'<p>'+T(n+" products in this Store are generally available on Flipkart — books, yoga essentials and puja items. Every such product carries a blue “Available on Flipkart” badge with two clear rates: the Flipkart sample rate and the slightly higher Gurukul rate (service charge included). Add to Cart works here; ordering and delivery through Flipkart will begin when the service opens, so Buy shows the service notice and no order is placed yet.",
             "इस स्टोर के "+n+" उत्पाद आमतौर पर फ्लिपकार्ट पर मिलते हैं — पुस्तकें, योग की आवश्यक वस्तुएँ और पूजा की वस्तुएँ। ऐसे प्रत्येक उत्पाद पर नीला “फ्लिपकार्ट पर उपलब्ध” बैज है और दो स्पष्ट दरें हैं: फ्लिपकार्ट नमूना दर और उससे थोड़ी अधिक गुरुकुल दर (सेवा शुल्क सहित)। यहाँ कार्ट में जोड़ना काम करता है; फ्लिपकार्ट से ऑर्डर और डिलीवरी सेवा शुरू होने पर होगी, इसलिए Buy दबाने पर सेवा-सन्देश आता है और अभी कोई ऑर्डर नहीं लगता।")+'</p>'
   +'<button type="button" class="dgFkBtn" onclick="document.getElementById(\'dgFkSection\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">'
   +T("See Flipkart products ↓","फ्लिपकार्ट उत्पाद देखें ↓")+'</button>';
  var section=document.getElementById('dgFkSection');
  if(!section){
   section=document.createElement('div');
   section.id='dgFkSection';section.className='dgFkSection';
   if(banner&&banner.parentNode)banner.parentNode.insertBefore(section,banner.nextSibling);
   else store.appendChild(section);
  }
  section.innerHTML='<h3>'+T('Available on Flipkart','फ्लिपकार्ट पर उपलब्ध उत्पाद')+'</h3>'
   +'<p class="dgFkSub">'+T("These come first. The blue badge and both rates — Flipkart sample rate and Gurukul rate with service charge — are on every card. The full list below also shows Flipkart products first.",
                              "ये सबसे पहले हैं। प्रत्येक कार्ड पर नीला बैज और दोनों दरें — फ्लिपकार्ट नमूना दर और सेवा शुल्क सहित गुरुकुल दर — स्पष्ट दिखती हैं। नीचे की पूरी सूची में भी फ्लिपकार्ट उत्पाद पहले आते हैं।")+'</p>'
   +'<div class="st-grid">'+fkList().slice(0,8).map(function(p){return window.productCard(p)}).join('')+'</div>';
 }
 if(typeof openProduct==="function"){
  var _open=openProduct;
  window.openProduct=function(id,keep){
   _open(id,keep);
   try{
    var p=(typeof prodById==="function")?prodById(id):null;
    var sheet=document.getElementById('stDetailSheet');
    if(!p||!sheet||!fkEligible(p)||sheet.querySelector('.dgFkBox'))return;
    var box=document.createElement('div');
    box.className='dgFkBox';
    box.setAttribute('style','border:2px solid #2874f0;border-radius:14px;padding:14px 16px;margin:14px 0;line-height:1.6');
    box.innerHTML=fkBadge()
     +'<p style="margin:8px 0 4px">'+fkPrices(p)+'</p>'
     +'<p class="st-hi" style="margin:4px 0">'+T("This item is generally available on Flipkart. The Flipkart rate shown is a sample / indicative rate, not a live price. The Gurukul rate is a little higher and includes the service charge. Add to Cart works here; ordering and delivery through Flipkart will begin when the service opens — tapping Buy shows the service notice, and no order is placed yet.","यह वस्तु आमतौर पर फ्लिपकार्ट पर मिलती है। दिखाई गई फ्लिपकार्ट दर नमूना / सांकेतिक है, वास्तविक मूल्य नहीं। गुरुकुल दर थोड़ी अधिक है और उसमें सेवा शुल्क शामिल है। यहाँ कार्ट में जोड़ना काम करता है; फ्लिपकार्ट से ऑर्डर और डिलीवरी सेवा शुरू होने पर होगी — Buy दबाने पर सेवा-सन्देश आएगा, अभी कोई ऑर्डर नहीं लगता।")+'</p>';
    var bar=sheet.querySelector('.st-stickyBar');
    if(bar&&bar.parentNode)bar.parentNode.insertBefore(box,bar);else sheet.appendChild(box);
   }catch(e){}
  };
 }
 if(typeof renderStore==="function"){
  var _rs=renderStore;
  window.renderStore=function(){
   _rs();
   try{mountFk()}catch(e){}
   try{
    var note=document.getElementById('storeNote');
    if(note&&note.textContent.indexOf('Flipkart')<0){
     note.textContent=note.textContent+' '+T("Items marked “Available on Flipkart” show a sample Flipkart rate beside the Gurukul rate (service charge included).","“फ्लिपकार्ट पर उपलब्ध” चिह्नित वस्तुओं पर नमूना फ्लिपकार्ट दर के साथ गुरुकुल दर (सेवा शुल्क सहित) दिखाई गई है।");
    }
   }catch(e){}
  };
  try{renderStore()}catch(e){}
 }else{
  try{mountFk()}catch(e){}
 }
})();
