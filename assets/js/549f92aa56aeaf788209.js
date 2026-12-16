/* The Divine Gurukul — book-style PDF engine.
   Classic script, loaded lazily only when a reader chooses PDF.
   Uses pdf-lib + @pdf-lib/fontkit with subset Noto Serif fonts so the
   Sanskrit, transliteration and chosen-language text remain real,
   selectable text with correct Indic shaping. */
(function(){
"use strict";
var PAGE_W=595.28,PAGE_H=841.89,MARGIN=64,CONTENT_W=PAGE_W-MARGIN*2;
var TOP_Y=756,BOTTOM_Y=74;
var FOREST=null,GOLD=null,SAFFRON=null,IVORY=null,INK=null,MUTED=null,PALE=null,WHITE=null;
var FONT_FILES={
 latin:{regular:"/assets/fonts/noto-serif-regular.ttf",bold:"/assets/fonts/noto-serif-bold.ttf",italic:"/assets/fonts/noto-serif-italic.ttf"},
 dev:{regular:"/assets/fonts/noto-serif-devanagari-regular.ttf",bold:"/assets/fonts/noto-serif-devanagari-bold.ttf"},
 bn:{regular:"/assets/fonts/noto-serif-bengali-regular.ttf",bold:"/assets/fonts/noto-serif-bengali-bold.ttf"},
 ta:{regular:"/assets/fonts/noto-serif-tamil-regular.ttf",bold:"/assets/fonts/noto-serif-tamil-bold.ttf"},
 te:{regular:"/assets/fonts/noto-serif-telugu-regular.ttf",bold:"/assets/fonts/noto-serif-telugu-bold.ttf"},
 gu:{regular:"/assets/fonts/noto-serif-gujarati-regular.ttf",bold:"/assets/fonts/noto-serif-gujarati-bold.ttf"},
 kn:{regular:"/assets/fonts/noto-serif-kannada-regular.ttf",bold:"/assets/fonts/noto-serif-kannada-bold.ttf"},
 ml:{regular:"/assets/fonts/noto-serif-malayalam-regular.ttf",bold:"/assets/fonts/noto-serif-malayalam-bold.ttf"},
 pa:{regular:"/assets/fonts/noto-serif-gurmukhi-regular.ttf",bold:"/assets/fonts/noto-serif-gurmukhi-bold.ttf"}
};
var CODE_SCRIPT={en:"latin",hi:"dev",sa:"dev",mr:"dev",bn:"bn",ta:"ta",te:"te",gu:"gu",kn:"kn",ml:"ml",pa:"pa"};
var fontBytesCache={};
function sleep(ms){return new Promise(function(resolve){setTimeout(resolve,ms||0)})}
function cleanText(s){
 return String(s==null?"":s).replace(/\r\n?/g,"\n").replace(/\u0000/g,"")
  /* Noto Serif Tamil/Gurmukhi lack the dependent vocalic-r sign;
     write it phonetically with pulli/virama + ra + u instead of a box. */
  .replace(/\u0bc3/g,"\u0bcd\u0bb0\u0bc1")
  .replace(/\u0a43/g,"\u0a4d\u0a30\u0a41")
  .trim();
}
function scriptOfChar(ch){
 var cp=ch.codePointAt(0);
 if(cp>=0x0900&&cp<=0x097f)return "dev";
 if(cp>=0x0980&&cp<=0x09ff)return "bn";
 if(cp>=0x0a00&&cp<=0x0a7f)return "pa";
 if(cp>=0x0a80&&cp<=0x0aff)return "gu";
 if(cp>=0x0b80&&cp<=0x0bff)return "ta";
 if(cp>=0x0c00&&cp<=0x0c7f)return "te";
 if(cp>=0x0c80&&cp<=0x0cff)return "kn";
 if(cp>=0x0d00&&cp<=0x0d7f)return "ml";
 if((cp>=0x0041&&cp<=0x024f)||(cp>=0x1e00&&cp<=0x1eff))return "latin";
 if(cp===0x0950||cp===0x0964||cp===0x0965)return "dev";
 if(cp>=0x2000&&cp<=0x206f)return "latin"; /* dashes/quotes: latin font always has them */
 if(cp===0x20b9)return "latin";
 if(cp===0x00b7||cp===0x2022)return "latin";
 return "common";
}
function fetchFont(path){
 if(!fontBytesCache[path]){
  fontBytesCache[path]=fetch(path).then(function(r){
   if(!r.ok)throw new Error("Font could not be loaded: "+path);
   return r.arrayBuffer();
  }).catch(function(e){delete fontBytesCache[path];throw e});
 }
 return fontBytesCache[path];
}

window.dgBuildBookPdf=async function(opts){
 if(!window.PDFLib||!window.fontkit)throw new Error("PDF engine is not loaded");
 var PDFDocument=window.PDFLib.PDFDocument;
 var rgb=window.PDFLib.rgb;
 FOREST=rgb(0x17/255,0x3d/255,0x2c/255);
 GOLD=rgb(0xc5/255,0xa1/255,0x5a/255);
 SAFFRON=rgb(0xb9/255,0x6a/255,0x1e/255);
 IVORY=rgb(0xf7/255,0xf1/255,0xdf/255);
 INK=rgb(0x21/255,0x36/255,0x2b/255);
 MUTED=rgb(0x5f/255,0x6d/255,0x62/255);
 PALE=rgb(0xe9/255,0xde/255,0xc4/255);
 WHITE=rgb(1,1,1);

 var book=opts.book||{};
 var local=opts.local||{};
 var dg=local.dg||{};
 var code=dg.code||opts.lang||"en";
 var labels=dg.labels||{};
 var sections=local.sections||[];
 var partLabel=cleanText(opts.partLabel||"");
 var onProgress=typeof opts.onProgress==="function"?opts.onProgress:function(){};
 var isCancelled=typeof opts.isCancelled==="function"?opts.isCancelled:function(){return false};
 function checkCancelled(){if(isCancelled())throw new Error("cancelled")}

 var doc=await PDFDocument.create();
 doc.registerFontkit(window.fontkit);
 doc.setTitle((dg.title||book.t&&book.t.en||"Grantha")+" — The Divine Gurukul");
 doc.setAuthor("The Divine Gurukul");
 doc.setSubject(cleanText(dg.extent||"Complete-book download"));
 doc.setKeywords(["The Divine Gurukul",book.id||"",book.t&&book.t.en||"",code]);
 doc.setCreator("The Divine Gurukul book PDF");
 doc.setProducer("The Divine Gurukul");

 var needed={latin:1,dev:1};
 needed[CODE_SCRIPT[code]||"latin"]=1;
 var fonts={};
 var scripts=Object.keys(needed);
 for(var si=0;si<scripts.length;si++){
  checkCancelled();
  var script=scripts[si],files=FONT_FILES[script];
  fonts[script]={};
  var styles=Object.keys(files);
  for(var fi=0;fi<styles.length;fi++){
   var style=styles[fi];
   var bytes=await fetchFont(files[style]);
   fonts[script][style]=await doc.embedFont(bytes,{subset:true});
  }
  onProgress(3+Math.round((si+1)/scripts.length*7));
 }
 function fontFor(script,style){
  var set=fonts[script]||fonts.latin;
  return set[style]||set.regular||fonts.latin.regular;
 }
 function runsFor(text,style,baseScript){
  text=String(text==null?"":text);
  var runs=[],curScript=baseScript||CODE_SCRIPT[code]||"latin",cur="";
  function push(){
   if(cur)runs.push({text:cur,script:curScript,font:fontFor(curScript,style)});
   cur="";
  }
  for(var i=0;i<text.length;){
   var cp=text.codePointAt(i),ch=String.fromCodePoint(cp);
   i+=ch.length;
   var sc=scriptOfChar(ch);
   if(sc==="common")sc=curScript;
   if(!fonts[sc])sc=(sc==="latin"?"latin":"dev");
   if(sc!==curScript){push();curScript=sc}
   cur+=ch;
  }
  push();
  return runs;
 }
 var widthCache={};
 function textWidth(text,size,style,baseScript){
  style=style||"regular";
  var key=style+"|"+size+"|"+(baseScript||"")+"|"+text;
  if(widthCache[key]!=null)return widthCache[key];
  var runs=runsFor(text,style,baseScript),w=0;
  for(var i=0;i<runs.length;i++){
   try{w+=runs[i].font.widthOfTextAtSize(runs[i].text,size)}
   catch(e){w+=estimateWidth(runs[i].text,size,style,runs[i].script)}
  }
  if(Object.keys(widthCache).length>12000)widthCache={};
  widthCache[key]=w;
  return w;
 }
 function estimateWidth(text,size,style,baseScript){
  var script=baseScript||CODE_SCRIPT[code]||"latin";
  if(/[\u0900-\u097f]/.test(text))script="dev";
  else if(/[\u0b80-\u0bff]/.test(text))script="ta";
  else if(/[\u0980-\u09ff]/.test(text))script="bn";
  else if(/[\u0a00-\u0a7f]/.test(text))script="pa";
  else if(/[\u0a80-\u0aff]/.test(text))script="gu";
  else if(/[\u0c00-\u0c7f]/.test(text))script="te";
  else if(/[\u0c80-\u0cff]/.test(text))script="kn";
  else if(/[\u0d00-\u0d7f]/.test(text))script="ml";
  /* Calibrated against the embedded Noto Serif fonts (measured mean
     advance per counted character, plus a small safety margin) so body
     text fills the page column like a printed book instead of wrapping
     into a narrow ragged strip. */
  var factors={dev:0.52,ta:1.1,bn:0.57,pa:0.58,gu:0.56,te:0.67,kn:0.66,ml:0.92,latin:style==="italic"?0.53:0.5};
  var count=0;
  for(var i=0;i<text.length;){
   var cp=text.codePointAt(i),ch=String.fromCodePoint(cp);i+=ch.length;
   if(!/[\u0300-\u036f\u0900-\u0902\u093a\u093c\u093e-\u094f\u0951-\u0957\u0962\u0963\u0981-\u0983\u09bc\u09be-\u09c4\u09c7\u09c8\u09cb-\u09cd\u09d7\u09e2\u09e3\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47\u0a48\u0a4b-\u0a4d\u0a51\u0a70\u0a71\u0a75\u0a81-\u0a83\u0abc\u0abe-\u0ac5\u0ac7-\u0ac9\u0acb-\u0acd\u0ae2\u0ae3\u0b82\u0bbe-\u0bc2\u0bc6-\u0bc8\u0bca-\u0bcd\u0bd7\u0c00-\u0c04\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c55\u0c56\u0c81-\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0cd5\u0cd6\u0d00-\u0d03\u0d3b\u0d3c\u0d3e-\u0d44\u0d46-\u0d48\u0d4a-\u0d4d\u0d57\u0d62\u0d63]/.test(ch))count++;
  }
  return count*size*(factors[script]||0.62);
 }
 function drawRuns(page,text,x,y,size,style,color,baseScript){
  var runs=runsFor(text,style||"regular",baseScript),cx=x;
  for(var i=0;i<runs.length;i++){
   if(runs[i].text){
    try{
     page.drawText(runs[i].text,{x:cx,y:y,size:size,font:runs[i].font,color:color||INK});
    }catch(e){
     /* glyph missing in this script font: retry without it, never crash the book */
     var safe=runs[i].text.replace(/[^\u0020-\u007e\u0900-\u097f\u0980-\u09ff\u0a00-\u0a7f\u0a80-\u0aff\u0b80-\u0bff\u0c00-\u0c7f\u0c80-\u0cff\u0d00-\u0d7f\u00a0-\u024f\u1e00-\u1eff]/g," ");
     try{page.drawText(safe,{x:cx,y:y,size:size,font:runs[i].font,color:color||INK})}catch(e2){}
    }
    if(i<runs.length-1){
     try{cx+=runs[i].font.widthOfTextAtSize(runs[i].text,size)}
     catch(e){cx+=estimateWidth(runs[i].text,size,style,runs[i].script)}
    }
   }
  }
  return cx;
 }
 function splitLongWord(word,maxWidth,size,style,baseScript){
  var parts=[],cur="";
  var clusters;
  if(window.Intl&&Intl.Segmenter){
   clusters=Array.from(new Intl.Segmenter(code,{granularity:"grapheme"}).segment(word),function(x){return x.segment});
  }else{
   clusters=Array.from(word);
  }
  for(var i=0;i<clusters.length;i++){
   var next=cur+clusters[i];
   if(cur&&textWidth(next,size,style,baseScript)>maxWidth){parts.push(cur);cur=clusters[i]}
   else cur=next;
  }
  if(cur)parts.push(cur);
  return parts;
 }
 function wrapText(text,maxWidth,size,style,baseScript,approx){
  text=cleanText(text);
  if(!text)return [];
  var lines=[];
  var paras=text.split(/\n+/);
  for(var p=0;p<paras.length;p++){
   var words=paras[p].replace(/[ \t]+/g," ").trim().split(" ").filter(Boolean);
   if(!words.length){lines.push("");continue}
   var line="",lineWidth=0,spaceWidth=approx?size*0.28:textWidth(" ",size,style,baseScript);
   for(var wi=0;wi<words.length;wi++){
    var word=words[wi],wordWidth=approx?estimateWidth(word,size,style,baseScript):textWidth(word,size,style,baseScript);
    if(wordWidth>maxWidth){
     if(line){lines.push(line);line="";lineWidth=0}
     var pieces=splitLongWord(word,maxWidth,size,style,baseScript);
     for(var pi=0;pi<pieces.length-1;pi++)lines.push(pieces[pi]);
     line=pieces[pieces.length-1]||"";
     lineWidth=line?(approx?estimateWidth(line,size,style,baseScript):textWidth(line,size,style,baseScript)):0;
     continue;
    }
    if(line&&lineWidth+spaceWidth+wordWidth>maxWidth){
     lines.push(line);line=word;lineWidth=wordWidth;
    }else{
     line=line?line+" "+word:word;
     lineWidth=lineWidth?lineWidth+spaceWidth+wordWidth:wordWidth;
    }
   }
   if(line)lines.push(line);
  }
  return lines;
 }

 var bodyPageNo=0;
 var headerTitle=cleanText(dg.title||book.t&&book.t.en||"");
 function decorateBodyPage(page){
  page.drawRectangle({x:0,y:0,width:PAGE_W,height:PAGE_H,color:IVORY});
  drawRuns(page,headerTitle,MARGIN,PAGE_H-48,8.5,"bold",MUTED);
  if(partLabel){
   var w=textWidth(partLabel,8.5,"regular");
   drawRuns(page,partLabel,PAGE_W-MARGIN-w,PAGE_H-48,8.5,"regular",MUTED);
  }
  page.drawLine({start:{x:MARGIN,y:PAGE_H-58},end:{x:PAGE_W-MARGIN,y:PAGE_H-58},thickness:0.7,color:GOLD});
  var num=String(bodyPageNo);
  var nw=textWidth(num,9.5,"regular","latin");
  drawRuns(page,num,(PAGE_W-nw)/2,42,9.5,"regular",MUTED,"latin");
  var foot="The Divine Gurukul";
  var fw=textWidth(foot,7.5,"regular","latin");
  drawRuns(page,foot,PAGE_W-MARGIN-fw,42,7.5,"regular",MUTED,"latin");
 }
 function decorateFrontPage(page){
  page.drawRectangle({x:0,y:0,width:PAGE_W,height:PAGE_H,color:IVORY});
  var foot="The Divine Gurukul";
  var fw=textWidth(foot,7.5,"regular","latin");
  drawRuns(page,foot,(PAGE_W-fw)/2,42,7.5,"regular",MUTED,"latin");
 }
 function makePaginator(kind){
  var page=doc.addPage([PAGE_W,PAGE_H]);
  if(kind==="body"){bodyPageNo++;decorateBodyPage(page)}
  else decorateFrontPage(page);
  return {page:page,y:TOP_Y,kind:kind};
 }
 function newPage(pag){
  pag.page=doc.addPage([PAGE_W,PAGE_H]);
  if(pag.kind==="body"){bodyPageNo++;decorateBodyPage(pag.page)}
  else decorateFrontPage(pag.page);
  pag.y=TOP_Y;
 }
 function ensure(pag,height){
  if(pag.y-height<BOTTOM_Y)newPage(pag);
 }
 function drawBlock(pag,text,options){
  options=options||{};
  var size=options.size||11,leading=options.leading||size*1.55;
  var x=MARGIN+(options.indent||0);
  var maxWidth=CONTENT_W-(options.indent||0)-(options.rightIndent||0);
  var lines=wrapText(text,maxWidth*(options.align?1:0.97),size,options.style,options.baseScript,!options.align);
  for(var i=0;i<lines.length;i++){
   ensure(pag,leading);
   pag.y-=leading;
   var lx=x;
   if(options.align==="center")lx=(PAGE_W-textWidth(lines[i],size,options.style,options.baseScript))/2;
   else if(options.align==="right")lx=PAGE_W-MARGIN-textWidth(lines[i],size,options.style,options.baseScript);
   drawRuns(pag.page,lines[i],lx,pag.y,size,options.style,options.color||INK,options.baseScript);
  }
  pag.y-=(options.after||0);
  return lines.length;
 }
 function drawCentered(page,text,y,size,style,color,baseScript,maxWidth){
  var lines=wrapText(text,maxWidth||CONTENT_W,size,style,baseScript);
  for(var i=0;i<lines.length;i++){
   var w=textWidth(lines[i],size,style,baseScript);
   drawRuns(page,lines[i],(PAGE_W-w)/2,y,size,style,color,baseScript);
   y-=size*1.45;
  }
  return y;
 }
 function ornament(pag,y){
  var text="॥  ❦  ॥";
  /* The fleuron may not exist in every font; use dandas only. */
  text="॥ ॥ ॥";
  var w=textWidth(text,13,"regular","dev");
  drawRuns(pag.page,text,(PAGE_W-w)/2,y,13,"regular",GOLD,"dev");
 }

 /* ---------- Cover ---------- */
 checkCancelled();
 var cover=doc.addPage([PAGE_W,PAGE_H]);
 cover.drawRectangle({x:0,y:0,width:PAGE_W,height:PAGE_H,color:FOREST});
 cover.drawRectangle({x:28,y:28,width:PAGE_W-56,height:PAGE_H-56,borderColor:GOLD,borderWidth:1.4});
 cover.drawRectangle({x:38,y:38,width:PAGE_W-76,height:PAGE_H-76,borderColor:GOLD,borderWidth:0.55});
 var cy=PAGE_H-112;
 cy=drawCentered(cover,cleanText(dg.cat||book.cat||"").toUpperCase(),cy,10,"bold",GOLD,"latin",CONTENT_W-40)-18;
 var glyph=cleanText(opts.glyph||book.glyph||"॥");
 cover.drawCircle({x:PAGE_W/2,y:cy-34,size:42,borderColor:GOLD,borderWidth:1.1});
 var glyphSize=glyph.length>4?19:27;
 var gw=textWidth(glyph,glyphSize,"bold");
 drawRuns(cover,glyph,(PAGE_W-gw)/2,cy-34-glyphSize*0.36,glyphSize,"bold",GOLD);
 cy-=112;
 cy=drawCentered(cover,cleanText(book.dev||""),cy,34,"bold",WHITE,"dev",CONTENT_W-30)-12;
 if(dg.title&&dg.title!==book.dev)cy=drawCentered(cover,cleanText(dg.title),cy,25,"bold",PALE,null,CONTENT_W-30)-8;
 if(book.t&&book.t.en&&book.t.en!==dg.title)cy=drawCentered(cover,cleanText(book.t.en),cy,17,"regular",PALE,"latin",CONTENT_W-30)-10;
 cover.drawLine({start:{x:PAGE_W/2-72,y:cy+8},end:{x:PAGE_W/2+72,y:cy+8},thickness:1,color:GOLD});
 cy-=24;
 if(partLabel)cy=drawCentered(cover,partLabel,cy,13,"bold",GOLD,null,CONTENT_W-40)-8;
 if(dg.extent)cy=drawCentered(cover,cleanText(dg.extent),cy,11.5,"regular",PALE,null,CONTENT_W-40)-8;
 drawCentered(cover,"THE DIVINE GURUKUL",112,12,"bold",GOLD,"latin",CONTENT_W-40);
 drawCentered(cover,"Ancient Wisdom. Eternal Knowledge. A Conscious Future.",88,9.5,"italic",PALE,"latin",CONTENT_W-40);

 /* ---------- Title page and front matter ---------- */
 var front=makePaginator("front");
 front.y=PAGE_H-150;
 drawBlock(front,cleanText(book.dev||""),{size:30,leading:42,style:"bold",align:"center",baseScript:"dev",after:8});
 if(dg.title&&dg.title!==book.dev)drawBlock(front,cleanText(dg.title),{size:22,leading:31,style:"bold",align:"center",after:6});
 if(book.t&&book.t.en&&book.t.en!==dg.title)drawBlock(front,cleanText(book.t.en),{size:15,leading:22,align:"center",color:MUTED,baseScript:"latin",after:12});
 ornament(front,front.y-4);front.y-=34;
 if(opts.author)drawBlock(front,cleanText(opts.author),{size:11.5,leading:18,align:"center",color:MUTED,after:10});
 if(partLabel)drawBlock(front,partLabel,{size:12,leading:18,style:"bold",align:"center",color:SAFFRON,after:6});
 if(dg.extent)drawBlock(front,cleanText(dg.extent),{size:11.5,leading:18,align:"center",color:MUTED,after:22});
 if(dg.about){
  drawBlock(front,labels.aboutBook||"About this book",{size:10,leading:15,style:"bold",color:SAFFRON,after:5});
  drawBlock(front,cleanText(dg.about),{size:11.5,leading:19,after:16});
 }
 if(opts.languageNote){
  drawBlock(front,cleanText(opts.languageNote),{size:10.5,leading:17,color:MUTED,indent:14,after:12});
 }
 if(dg.noteLarge){
  drawBlock(front,cleanText(dg.noteLarge),{size:10.5,leading:17,color:MUTED,indent:14,after:12});
 }
 if(dg.structLine||(dg.structItems&&dg.structItems.length)){
  drawBlock(front,dg.structTitle||labels.structure||"Structure of the Book",{size:10,leading:15,style:"bold",color:SAFFRON,after:5});
  if(dg.structLine)drawBlock(front,cleanText(dg.structLine),{size:11,leading:18,after:6});
  var items=dg.structItems||[];
  for(var ii=0;ii<items.length;ii++)drawBlock(front,"•  "+cleanText(items[ii]),{size:10.5,leading:17,indent:12,after:2});
  front.y-=10;
 }
 if(opts.sourceNote){
  drawBlock(front,opts.sourceNoteLabel||"Source note",{size:10,leading:15,style:"bold",color:SAFFRON,after:5});
  drawBlock(front,cleanText(opts.sourceNote),{size:10,leading:16.5,color:MUTED,after:10});
 }

 /* ---------- Contents placeholders ---------- */
 var contentsTitle=dg.contents||labels.contents||"Contents";
 var contentsEntries=sections.map(function(sec){
  var title=cleanText(sec.dgTitle||sec.en||sec.hi||"");
  var lines=wrapText(title,CONTENT_W-52,10.5,"regular");
  return {title:title,lines:lines.length?lines:[""],page:0};
 });
 function contentsPageCount(){
  var pages=1,y=TOP_Y-54;
  for(var i=0;i<contentsEntries.length;i++){
   var h=Math.max(17,contentsEntries[i].lines.length*15+4);
   if(y-h<BOTTOM_Y){pages++;y=TOP_Y}
   y-=h;
  }
  return pages;
 }
 var contentsPages=[];
 var cpCount=contentsPageCount();
 for(var cpi=0;cpi<cpCount;cpi++){
  var cp=doc.addPage([PAGE_W,PAGE_H]);
  decorateFrontPage(cp);
  contentsPages.push(cp);
 }
 function drawContents(){
  var pageIndex=0,page=contentsPages[0],y=TOP_Y;
  drawRuns(page,contentsTitle,MARGIN,y,24,"bold",FOREST);
  y-=34;
  page.drawLine({start:{x:MARGIN,y:y+10},end:{x:PAGE_W-MARGIN,y:y+10},thickness:0.8,color:GOLD});
  y-=8;
  for(var i=0;i<contentsEntries.length;i++){
   var entry=contentsEntries[i];
   var h=Math.max(17,entry.lines.length*15+4);
   if(y-h<BOTTOM_Y){
    pageIndex++;page=contentsPages[pageIndex];y=TOP_Y;
   }
   for(var li=0;li<entry.lines.length;li++){
    y-=15;
    drawRuns(page,entry.lines[li],MARGIN,y,10.5,"regular",INK);
    if(li===0){
     var pageText=String(entry.page||"");
     var pw=textWidth(pageText,10.5,"regular","latin");
     var titleW=textWidth(entry.lines[li],10.5,"regular");
     var dotStart=MARGIN+titleW+8,dotEnd=PAGE_W-MARGIN-pw-8;
     if(dotEnd>dotStart+12){
      var dotW=textWidth(".",10.5,"regular","latin");
      var dots=".".repeat(Math.max(0,Math.floor((dotEnd-dotStart)/dotW)));
      drawRuns(page,dots,dotStart,y,10.5,"regular",MUTED,"latin");
     }
     drawRuns(page,pageText,PAGE_W-MARGIN-pw,y,10.5,"regular",INK,"latin");
    }
   }
   y-=4;
  }
 }

 /* ---------- Body ---------- */
 function labelBlock(pag,label,text,options){
  if(!cleanText(text))return;
  options=options||{};
  ensure(pag,42);
  drawBlock(pag,label,{size:8,leading:12,style:"bold",color:SAFFRON,indent:options.indent||0,after:2});
  drawBlock(pag,text,{size:options.size||11,leading:options.leading||18,style:options.style,indent:options.indent||0,baseScript:options.baseScript,after:options.after==null?9:options.after});
 }
 function summaryBlocks(pag,sec){
  var shown={};
  function one(label,text){
   text=cleanText(text);
   if(!text||shown[text])return;
   shown[text]=1;
   labelBlock(pag,label,text,{size:11,leading:18,indent:14,after:10});
  }
  one(labels.summary||"Summary",sec.dgSum);
  if(code!=="hi")one("हिन्दी सार",sec.sumHi);
  if(code!=="en")one("English summary",sec.sumEn);
 }
 function entryBlocks(pag,e){
  ensure(pag,64);
  if(e.ref){
   var refLabel=(labels.verse||"Verse")+" "+e.ref;
   drawBlock(pag,refLabel,{size:9,leading:14,style:"bold",color:SAFFRON,after:3});
  }
  if(cleanText(e.dev))drawBlock(pag,e.dev,{size:13.5,leading:21,baseScript:"dev",after:5});
  var translit=cleanText(e.dgTranslit||"");
  if(!translit&&e.iast)translit=cleanText(e.iast);
  if(translit&&translit!==cleanText(e.dev)){
   drawBlock(pag,translit,{size:10.5,leading:16.5,style:"italic",after:7});
  }
  var shown={};
  function meaning(label,text){
   text=cleanText(text);
   if(!text||shown[text])return;
   shown[text]=1;
   labelBlock(pag,label,text,{size:11,leading:18,after:8});
  }
  meaning(labels.meaning||"Meaning",e.dgMeaning);
  if(code!=="hi")meaning("हिन्दी अर्थ",e.hi);
  if(code!=="en")meaning("English meaning",e.en);
  pag.y-=8;
  if(pag.y>BOTTOM_Y+18){
   pag.page.drawLine({start:{x:MARGIN,y:pag.y+4},end:{x:MARGIN+54,y:pag.y+4},thickness:0.55,color:GOLD});
   pag.y-=6;
  }
 }

 for(var sidx=0;sidx<sections.length;sidx++){
  checkCancelled();
  var sec=sections[sidx];
  var pag=makePaginator("body");
  contentsEntries[sidx].page=bodyPageNo;
  pag.y=TOP_Y-28;
  ornament(pag,pag.y+18);
  drawBlock(pag,cleanText(sec.dgTitle||sec.en||sec.hi||""),{size:23,leading:32,style:"bold",color:FOREST,align:"center",after:6});
  if(code!=="en"&&sec.en&&cleanText(sec.en)!==cleanText(sec.dgTitle||"")){
   drawBlock(pag,cleanText(sec.en),{size:12.5,leading:18,align:"center",color:MUTED,baseScript:"latin",after:4});
  }
  if(sec.dev&&cleanText(sec.dev)!==cleanText(sec.dgTitle||"")){
   drawBlock(pag,cleanText(sec.dev),{size:13,leading:20,align:"center",color:SAFFRON,baseScript:"dev",after:10});
  }
  pag.page.drawLine({start:{x:PAGE_W/2-58,y:pag.y+4},end:{x:PAGE_W/2+58,y:pag.y+4},thickness:0.9,color:GOLD});
  pag.y-=18;
  summaryBlocks(pag,sec);
  var entries=sec.entries||[];
  for(var ei=0;ei<entries.length;ei++){
   if(ei%24===0){checkCancelled();await sleep(0)}
   entryBlocks(pag,entries[ei]);
  }
  onProgress(12+Math.round((sidx+1)/Math.max(1,sections.length)*82));
  await sleep(0);
 }

 /* ---------- Closing page ---------- */
 checkCancelled();
 var closing=makePaginator("body");
 closing.page.drawRectangle({x:52,y:64,width:PAGE_W-104,height:PAGE_H-138,borderColor:GOLD,borderWidth:0.8});
 var iti=cleanText(opts.iti||"इति");
 var yy=PAGE_H-250;
 yy=drawCentered(closing.page,"॥ "+iti+" ॥",yy,15,"bold",SAFFRON)-54;
 yy=drawCentered(closing.page,"तमसो मा ज्योतिर्गमय",yy,30,"bold",FOREST,"dev",CONTENT_W-40)-18;
 yy=drawCentered(closing.page,"tamaso mā jyotirgamaya",yy,13,"italic",MUTED,"latin",CONTENT_W-40)-12;
 if(opts.closingTranslation)yy=drawCentered(closing.page,cleanText(opts.closingTranslation),yy,12,"regular",INK,null,CONTENT_W-40)-42;
 else yy-=42;
 yy=drawCentered(closing.page,"THE DIVINE GURUKUL",yy,13,"bold",GOLD,"latin",CONTENT_W-40)-10;
 drawCentered(closing.page,"Ancient Wisdom. Eternal Knowledge. A Conscious Future.",yy,10,"italic",MUTED,"latin",CONTENT_W-40);

 drawContents();
 onProgress(97);
 checkCancelled();
 var bytes=await doc.save({useObjectStreams:true});
 onProgress(100);
 return {
  blob:new Blob([bytes],{type:"application/pdf"}),
  bytes:bytes.length,
  pageCount:doc.getPageCount()
 };
};
})();
