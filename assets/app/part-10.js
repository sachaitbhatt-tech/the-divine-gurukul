/* The Divine Gurukul — app code part 25 of 78 (original order).
   Split out of index.html so the shell/splash paint first; loaded with defer.
   One file per original script on purpose: merging them changes function
   hoisting and breaks boot. Keep order; bump ?v= in index.html + sw.js together. */

/* Flipkart affiliate option in the Store (EarnKaro profit link, generated
   in Sachait's account 2026-12-15): a banner at the top of the Store, a
   dedicated "Available on Flipkart" section with those products first, a
   large blue badge and indicative rates on every such product, and a real
   "Buy on Flipkart" affiliate button on eligible cards and in the product
   detail (opens Flipkart in a new tab, rel="sponsored noopener"). Prices
   shown here stay indicative only — the live price is on Flipkart, the
   buyer pays the same price, and the Gurukul may earn a commission
   (disclosed beside every Flipkart button). No order is placed on this
   website; ordering, payment and delivery happen on Flipkart. */
(function(){
 if(typeof PRODUCTS==="undefined"||typeof productCard!=="function")return;
 var FK_URL="https://fktr.in/lme5xcx";
 var FK_CATS={books:1,yoga:1,puja:1};
 function fkEligible(p){return !!(p&&FK_CATS[p.cat])}
 function fkRate(p){return Math.max(10,Math.round(p.price*0.92))}
 function fkList(){return PRODUCTS.filter(fkEligible).slice().sort(function(a,b){return b.rc-a.rc})}
 function fkDisclosure(){
  return T("Affiliate disclosure: Flipkart links here are affiliate links — if you buy through them, The Divine Gurukul may earn a small commission at no extra cost to you. The price you pay on Flipkart stays the same.",
           "एफिलिएट घोषणा: यहाँ के फ्लिपकार्ट लिंक एफिलिएट लिंक हैं — इनसे खरीदने पर द डिवाइन गुरुकुल को छोटा कमीशन मिल सकता है, आपको कोई अतिरिक्त मूल्य नहीं देना पड़ता। फ्लिपकार्ट पर आपका मूल्य वही रहता है।");
 }
 function fkBtn(cls,label){
  return '<a class="'+cls+'" href="'+FK_URL+'" target="_blank" rel="sponsored noopener">'
   +(label||T("Buy on Flipkart ↗","फ्लिपकार्ट पर खरीदें ↗"))+'</a>';
 }
 function fkBadge(){return '<span class="dg45Badge" style="background:#2874f0;color:#fff;border-color:#2874f0;font-size:.84rem;font-weight:800;padding:5px 11px;letter-spacing:.02em">'+T("Available on Flipkart","फ्लिपकार्ट पर उपलब्ध")+'</span>'}
 function fkPrices(p){
  return '<span class="dgFkPrices">'
   +'<span class="dgFkRow"><span class="dgFkLbl">'+T("Flipkart price (indicative)","फ्लिपकार्ट मूल्य (सांकेतिक)")+'</span><span class="dgFkAmt">'+fmtRs(fkRate(p))+'</span></span>'
   +'<span class="dgFkRow dgFkGurukul"><span class="dgFkLbl">'+T("Catalogue price (indicative)","सूची मूल्य (सांकेतिक)")+'</span><span class="dgFkAmt">'+fmtRs(p.price)+'</span></span>'
   +'</span>';
 }
 var _card=productCard;
 window.productCard=function(p){
  var html=_card(p);
  if(!fkEligible(p))return html;
  html=html.replace('<span class="dg45Badges">','<span class="dg45Badges">'+fkBadge());
  html=html.replace(/<span class="st-priceRow">[\s\S]*?<\/span><\/span>/,
    '<span class="st-priceRow"><span class="st-price">'+fmtRs(p.price)+'</span><span class="st-del">'+T("Indicative price","सांकेतिक मूल्य")+'</span></span>'+fkPrices(p));
  /* Real affiliate link instead of the service notice on Flipkart items */
  html=html.replace(/<button type="button" class="st-buy" onclick="sevaNotice\('store'\)">[\s\S]*?<\/button>/,
    fkBtn("st-buy dgFkBuy"));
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
   +'<p>'+T("Books, yoga essentials and puja items from this Store are available on Flipkart. Items with the blue “Available on Flipkart” badge carry a “Buy on Flipkart” button that opens Flipkart in a new tab, where ordering, payment and delivery happen. Prices shown here are indicative only — please check the live price on Flipkart.",
             "इस स्टोर की पुस्तकें, योग की आवश्यक वस्तुएँ और पूजा की वस्तुएँ फ्लिपकार्ट पर उपलब्ध हैं। नीले “फ्लिपकार्ट पर उपलब्ध” बैज वाली वस्तुओं पर “फ्लिपकार्ट पर खरीदें” बटन है, जो फ्लिपकार्ट को नए टैब में खोलता है — ऑर्डर, भुगतान और डिलीवरी वहीं होती है। यहाँ दिखाए मूल्य केवल सांकेतिक हैं — वास्तविक मूल्य फ्लिपकार्ट पर देखें।")+'</p>'
   +fkBtn("dgFkBtn",T("Shop on Flipkart ↗","फ्लिपकार्ट पर खरीदारी करें ↗"))
   +'<button type="button" class="dgFkBtn dgFkBtnGhost" onclick="document.getElementById(\'dgFkSection\').scrollIntoView({behavior:\'smooth\',block:\'start\'})">'
   +T("See Flipkart products ↓","फ्लिपकार्ट उत्पाद देखें ↓")+'</button>'
   +'<p class="dgFkDisc">'+fkDisclosure()+'</p>';
  var section=document.getElementById('dgFkSection');
  if(!section){
   section=document.createElement('div');
   section.id='dgFkSection';section.className='dgFkSection';
   if(banner&&banner.parentNode)banner.parentNode.insertBefore(section,banner.nextSibling);
   else store.appendChild(section);
  }
  section.innerHTML='<h3>'+T('Available on Flipkart','फ्लिपकार्ट पर उपलब्ध उत्पाद')+'</h3>'
   +'<p class="dgFkSub">'+T("These come first. The blue badge, indicative rates and a “Buy on Flipkart” button are on every card; the full list below also shows Flipkart products first.",
                              "ये सबसे पहले हैं। प्रत्येक कार्ड पर नीला बैज, सांकेतिक मूल्य और “फ्लिपकार्ट पर खरीदें” बटन है; नीचे की पूरी सूची में भी फ्लिपकार्ट उत्पाद पहले आते हैं।")+'</p>'
   +'<div class="st-grid">'+fkList().slice(0,8).map(function(p){return window.productCard(p)}).join('')+'</div>'
   +'<p class="dgFkDisc">'+fkDisclosure()+'</p>';
 }
 if(typeof openProduct==="function"){
  var _open=openProduct;
  window.openProduct=function(id,keep){
   _open(id,keep);
   try{
    var p=(typeof prodById==="function")?prodById(id):null;
    var sheet=document.getElementById('stDetailSheet');
    if(!p||!sheet||!fkEligible(p)||sheet.querySelector('.dgFkBox'))return;
    /* Swap the detail's own Buy buttons (not related cards) for the real link */
    var buys=sheet.querySelectorAll('button.st-buy');
    for(var i=0;i<buys.length;i++){
     var b=buys[i];
     if((b.getAttribute('onclick')||'').indexOf("sevaNotice('store')")<0)continue;
     if(b.closest&&b.closest('.st-related'))continue;
     var a=document.createElement('a');
     a.className='st-buy dgFkBuy';a.href=FK_URL;a.target='_blank';a.rel='sponsored noopener';
     a.textContent=T("Buy on Flipkart ↗","फ्लिपकार्ट पर खरीदें ↗");
     b.parentNode.replaceChild(a,b);
    }
    var box=document.createElement('div');
    box.className='dgFkBox';
    box.setAttribute('style','border:2px solid #2874f0;border-radius:14px;padding:14px 16px;margin:14px 0;line-height:1.6');
    box.innerHTML=fkBadge()
     +'<p style="margin:8px 0 4px">'+fkPrices(p)+'</p>'
     +'<p class="st-hi" style="margin:4px 0">'+T("This item is available on Flipkart. Prices shown here are indicative only — the live price, ordering, payment and delivery are on Flipkart.","यह वस्तु फ्लिपकार्ट पर उपलब्ध है। यहाँ दिखाए मूल्य केवल सांकेतिक हैं — वास्तविक मूल्य, ऑर्डर, भुगतान और डिलीवरी फ्लिपकार्ट पर होती है।")+'</p>'
     +'<p style="margin:10px 0 4px">'+fkBtn("dgFkBtn dgFkBtnBlue")+'</p>'
     +'<p class="dgFkDisc">'+fkDisclosure()+'</p>';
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
     note.textContent=note.textContent+' '+T("Items marked “Available on Flipkart” open on Flipkart through our affiliate link — ordering and payment happen there, prices here are indicative, and we may earn a commission at no extra cost to you.","“फ्लिपकार्ट पर उपलब्ध” चिह्नित वस्तुएँ हमारे एफिलिएट लिंक से फ्लिपकार्ट पर खुलती हैं — ऑर्डर और भुगतान वहीं होता है, यहाँ के मूल्य सांकेतिक हैं, और आपको बिना किसी अतिरिक्त मूल्य के हमें कमीशन मिल सकता है।");
    }
   }catch(e){}
  };
  try{renderStore()}catch(e){}
 }else{
  try{mountFk()}catch(e){}
 }
})();
