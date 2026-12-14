
/* Whole-site improvements, one section at a time:
   Home/Granthagar counts and intro are live (Varaha included);
   Lectures reflow on phones; Pathshala and Daily Wisdom gain a
   calendar reminder download; Store prices follow the detected
   visitor currency; Search shows results before filters and offers
   Varaha verse-jump in popular searches; Photo Credits rebuilds
   after every book patch so newer plates are credited. */
(function(){
 function hi(){return typeof lang!=="undefined"&&lang==="hi"}
 function T(en,hiText){
  if(hi())return hiText;
  return (typeof dgUIT==="function"&&dgUIT(en))||en;
 }
 /* Photo credits: rebuild now that every SITE_PHOTOS patch has run,
    and rebuild again each time the credits are opened. */
 try{if(typeof buildCredits==="function")buildCredits()}catch(e){}
 if(typeof toggleCredits==="function"){
  var _toggleCredits=toggleCredits;
  toggleCredits=function(){
   try{if(typeof buildCredits==="function")buildCredits()}catch(e){}
   return _toggleCredits();
  };
 }
 function pad(n){return (n<10?"0":"")+n}
 function icsDate(d){
  return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"T"+pad(d.getHours())+pad(d.getMinutes())+"00";
 }
 function downloadIcs(filename,summary,description,hour,minute,rrule){
  var start=new Date();
  start.setDate(start.getDate()+1);
  start.setHours(hour,minute,0,0);
  var end=new Date(start.getTime()+30*60000);
  var stamp=new Date();
  var lines=[
   "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//The Divine Gurukul//Reminder//EN",
   "BEGIN:VEVENT",
   "UID:"+filename.replace(/[^a-z0-9]+/gi,"-")+"-"+stamp.getTime()+"@thedivinegurukul.in",
   "DTSTAMP:"+icsDate(stamp),
   "DTSTART:"+icsDate(start),
   "DTEND:"+icsDate(end),
   "SUMMARY:"+summary,
   "DESCRIPTION:"+description
  ];
  if(rrule)lines.push("RRULE:"+rrule);
  lines.push("END:VEVENT","END:VCALENDAR");
  var blob=new Blob([lines.join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");
  a.href=url;a.download=filename;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},4000);
 }
 function addReminder(sectionId,btnId,labelEn,labelHi,filename,summary,description,hour,minute,rrule){
  var sec=document.getElementById(sectionId);
  if(!sec||document.getElementById(btnId))return;
  var row=document.createElement("div");
  row.className="dgRemindRow";
  var btn=document.createElement("button");
  btn.type="button";btn.id=btnId;btn.className="dgRemindBtn";
  btn.textContent=T(labelEn,labelHi);
  btn.addEventListener("click",function(){
   downloadIcs(filename,summary,description,hour,minute,rrule);
  });
  row.appendChild(btn);
  var head=sec.querySelector(".secHead");
  if(head&&head.parentNode)head.parentNode.insertBefore(row,head.nextSibling);
  else sec.appendChild(row);
 }
 addReminder("wisdom","dgWisdomReminder",
  "Add a daily 6 am wisdom reminder (.ics)","रोज़ सुबह 6 बजे ज्ञान-स्मरण जोड़ें (.ics)",
  "divine-gurukul-daily-wisdom.ics",
  "Daily Wisdom — The Divine Gurukul",
  "Open Daily Wisdom at thedivinegurukul.in — shloka of the day, tithi and today's practice.",
  6,0,"FREQ=DAILY");
 addReminder("adhyayan","dgStudyReminder",
  "Add a Mon–Sat 6 am study reminder (.ics)","सोम–शनि सुबह 6 बजे अध्ययन-स्मरण जोड़ें (.ics)",
  "divine-gurukul-study.ics",
  "Pathshala study — The Divine Gurukul",
  "Open the Pathshala at thedivinegurukul.in — batches, courses, live classes and daily practice.",
  6,0,"FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA");
 /* Keep reminder labels in step with the language switcher. */
 if(typeof window.applyLang==="function"){
  var _applyLangImprove=window.applyLang;
  window.applyLang=function(code){
   var out=_applyLangImprove(code);
   var w=document.getElementById("dgWisdomReminder");
   if(w)w.textContent=T("Add a daily 6 am wisdom reminder (.ics)","रोज़ सुबह 6 बजे ज्ञान-स्मरण जोड़ें (.ics)");
   var st=document.getElementById("dgStudyReminder");
   if(st)st.textContent=T("Add a Mon–Sat 6 am study reminder (.ics)","सोम–शनि सुबह 6 बजे अध्ययन-स्मरण जोड़ें (.ics)");
   return out;
  };
 }
})();
