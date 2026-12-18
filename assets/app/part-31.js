/* z112: homepage entirely in Lovable layout/order, own implementation. */
(function(){"use strict";
function langHi(){return typeof lang!=="undefined"&&lang==="hi"}
function head(cls,k,en,hi){var d=document.createElement("div");d.className=cls;d.innerHTML='<div class="k">'+k+'</div><h2>'+(langHi()?hi:en)+'</h2>';return d}
var imgs={
 "/books":["assets/granthagar-800.webp","Wooden granthagar library with bound granths and brass lamp"],
 "/lectures":["assets/explore-lectures-640.webp","Guru teaching students under a banyan tree"],
 "/ayurveda":["assets/explore-ayurveda-640.webp","Tulsi, turmeric and giloy beside a stone mortar"],
 "/daily-wisdom":["assets/explore-yoga-640.webp","Surya Namaskar on a river ghat at sunrise"],
 "/pathshala":["assets/explore-pathshala-640.webp","Children with wooden slates in a pathshala veranda"],
 "/store":["assets/media-007-768.webp","Printed granths beside a lit diya"]};
var titles={"/books":"Books ग्रंथ","/lectures":"Lectures प्रवचन","/ayurveda":"Ayurveda आयुर्वेद","/daily-wisdom":"Yoga योग","/pathshala":"Pathshala पाठशाला","/store":"Store भण्डार"};
function mount(){
 var layer=document.getElementById("homeLayer");if(!layer)return;
 var search=layer.querySelector("#homeSearchBtn"),chips=layer.querySelector("#dgTryRow"),
 quick=layer.querySelector(".heroQuick"),grid=layer.querySelector(".catGrid"),
 today=layer.querySelector(".todayStrip"),mostHead=layer.querySelector(".dgMostHead"),
 most=layer.querySelector("nav.dgMostRead"),invite=layer.querySelector("#dgInvite");
 if(!search||!grid||layer.dataset.dgLovable)return;
 /* Begin here quick paths like Lovable, real routes */
 if(quick&&!quick.dataset.dgPaths){quick.dataset.dgPaths="1";
  var install=quick.querySelector(".dgInstallHome");
  quick.innerHTML="";
  [["/books/gita","Start with the Gita","गीता से शुरू करें"],["/scriptures","Sanskrit basics","संस्कृत की शुरुआत"],["/ayurveda","Herbs at home","घर की औषधि"],["/yoga","Morning yoga","प्रातः योग"],["/pathshala","For children","बच्चों के लिए"],["/lectures","Pravachan","प्रवचन"]].forEach(function(p){
   var a=document.createElement("a");a.href=p[0];a.textContent=langHi()?p[2]:p[1];quick.appendChild(a);});
  if(install)quick.appendChild(install);
 }
 /* Explore exactly six image cards */
 grid.querySelectorAll(".catCard").forEach(function(card){
  var href=card.getAttribute("href");
  if(href==="/about"){card.remove();return}
  var im=card.querySelector("img"),h=card.querySelector("h3");
  if(im&&imgs[href]){im.src=imgs[href][0]+"?v=20261218z112";im.removeAttribute("srcset");im.alt=imgs[href][1];im.loading="lazy"}
  if(h&&titles[href])h.textContent=titles[href];
 });
 var slot=layer.querySelector("#homeQuickSlot");if(!layer.querySelector(".dgBeginHead"))layer.insertBefore(head("dgBeginHead","यहाँ से शुरू करें","Begin here","यहाँ से शुरू करें"),slot||grid);
 if(!layer.querySelector(".dgExploreHead"))layer.insertBefore(head("dgExploreHead","ज्ञान के द्वार","Explore Knowledge","ज्ञान की खोज"),grid);
 /* Lovable order: search/chips, Begin, Explore, Today, Most read, invite */
 [search,chips,layer.querySelector(".dgBeginHead"),layer.querySelector("#homeQuickSlot"),layer.querySelector(".dgExploreHead"),grid,today,mostHead,most,invite].forEach(function(n){if(n)layer.appendChild(n)});
 layer.dataset.dgLovable="1";
}
function mountApp(){var inner=document.querySelector("#dgAppHome .dgAppHomeIn");if(!inner||inner.querySelector(".dgAppHero"))return;var d=document.createElement("section");d.className="dgAppHero";d.innerHTML='<img src="assets/hero-sunrise-800.webp?v=20261218z112" alt="Ancient gurukul beside a calm river at sunrise"><div class="dgAppHeroIn"><div class="k">॥ तमसो मा ज्योतिर्गमय ॥</div><h1>ज्ञानं परमं बलम्</h1><p>भारत का अपना ज्ञान का गुरुकुल</p></div>';inner.insertBefore(d,inner.firstChild)}
mount();mountApp();
if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){mount();mountApp()},200)}).observe(document.body,{childList:true,subtree:true})}
})();
