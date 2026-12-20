/* z186 CEO audit fixes */
(function(){
"use strict";
var p=location.pathname.replace(/\/+$/,"")||"/";
if(p==="/darshana"){location.replace("/books");return;}
function fix(){
  document.querySelectorAll("body *").forEach(function(el){
    if(el.children.length===0&&el.textContent){
      var t=el.textContent;
      if(/free to read|sample course|free preview|no payment is taken/i.test(t)){
        el.textContent=t.replace(/Every course here is free to read[^.]*\.[^.]*/i,"Courses are taught by the subject guru, lesson by lesson.")
          .replace(/Every course is free to read here, lesson by lesson\.?/i,"Learn with the subject guru, lesson by lesson.")
          .replace(/sample courses?[^.]*\.?/gi,"").replace(/free preview/gi,"Start Lecture")
          .replace(/Free to read here[^<]*/gi,"").replace(/No payment is taken\.?/gi,"");
      }
      if(/Aaj Ka Shlok/i.test(t))el.textContent=t.replace(/Aaj Ka Shlok/gi,"Daily Wisdom");
    }
  });
  if(/Aaj Ka Shlok/i.test(document.title))document.title=document.title.replace(/Aaj Ka Shlok/gi,"Daily Wisdom");
  document.querySelectorAll("img").forEach(function(i){if(!i.loading)i.loading="lazy";i.decoding="async";});
  if(p==="/login"){
    var b=[...document.querySelectorAll("button,a")].find(function(e){return /^\s*Login/i.test(e.textContent||"")&&e.offsetParent;});
    if(b&&!window.__dgLoginOpened){window.__dgLoginOpened=1;setTimeout(function(){b.click();},600);}
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
setTimeout(fix,1200);setTimeout(fix,3000);
new MutationObserver(function(){clearTimeout(window.__dgCeoT);window.__dgCeoT=setTimeout(fix,400);})
  .observe(document.documentElement,{childList:true,subtree:true});
})();
