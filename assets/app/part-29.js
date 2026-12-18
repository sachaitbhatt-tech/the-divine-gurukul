/* z110 Lectures pure & clear: Continue lecture strip + clean player state */
(function(){
  "use strict";
  function hindi(){return (document.documentElement.lang||"").indexOf("hi")===0||localStorage.getItem("dgLang")==="hi";}
  function addContinue(){
    var stream=document.querySelector("section.stream");
    if(!stream||stream.querySelector(".dgLecContinue"))return;
    var pos=null;
    try{pos=JSON.parse(localStorage.getItem("dgLecPosV1")||"null");}catch(e){}
    if(!pos)return;
    var id=pos.id||pos.lectureId||pos.key||Object.keys(pos)[0];
    if(!id)return;
    var card=stream.querySelector('.poster[data-id="'+id+'"]')||[...stream.querySelectorAll(".poster")].find(function(p){return (p.textContent||"").indexOf(pos.title||"\0")>-1;});
    var title=pos.title||(card&&card.querySelector("h4")?card.querySelector("h4").textContent.trim():"");
    if(!title)return;
    var hi=hindi();
    var box=document.createElement("div");box.className="dgLecContinue";
    box.innerHTML="<div><b>"+(hi?"प्रवचन जारी रखें":"Continue lecture")+"</b><small></small></div><button type=\"button\">▶ "+(hi?"जारी रखें":"Resume")+"</button>";
    box.querySelector("small").textContent=title;
    box.querySelector("button").addEventListener("click",function(){if(card)card.click();});
    var tools=stream.querySelector(".tools");
    if(tools)tools.parentNode.insertBefore(box,tools);else stream.appendChild(box);
  }
  function watchPlayer(){
    var open=!!document.getElementById("lecVidPlayer");
    document.body.classList.toggle("dgLecOpen",open);
  }
  var mo=new MutationObserver(function(){addContinue();watchPlayer();});
  mo.observe(document.body,{childList:true,subtree:true});
  addContinue();watchPlayer();
})();
/* z110 real-human voice preference: boost natural human voices, sink robotic */
(function(){
  if(typeof window.dgVoiceScore!=="function"||window.__dgHumanVoice)return;
  window.__dgHumanVoice=true;
  var orig=window.dgVoiceScore;
  window.dgVoiceScore=function(v,code){
    var s=orig(v,code),n=String((v&&v.name)||"").toLowerCase();
    if(/natural|neural|wavenet|journey|studio/.test(n))s+=30;
    if(/neerja|swara|kalpana|lekha|veena|pallavi|shruti|aarohi|dhwani|aria|jenny|sonia|zira|heera|priya|ananya|kavya|isha/.test(n))s+=22;
    if(/google.*(hindi|india|female)|hindi.*female/.test(n))s+=20;
    if(/espeak|flite|festival|robot|eloquence|compact|synthetic|pico|marytts/.test(n))s-=70;
    return s;
  };
})();
