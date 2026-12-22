(function(){
"use strict";
const D=window.DAILY_READING_120;
if(!D||window.DailyReading120)return;
const KEY="languageStudio:dailyReading120:v1";
const lessons=new Map(D.lessons.map(l=>[l.day,l]));
const checks=["Đọc hiểu toàn bài","Nghe và đọc theo","Tự nói lại không nhìn"];
const esc=x=>String(x??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(_){}
let day=Number.isInteger(saved.day)&&saved.day>=1&&saved.day<=D.topics.length?saved.day:1, mode=["both","en","vi"].includes(saved.mode)?saved.mode:"both", speed=[.6,.7,.8,.9,1].includes(saved.speed)?saved.speed:.8, loop=saved.loop!==false, records=saved.records&&typeof saved.records==="object"?saved.records:{};
let root, trigger, opened=false, tab="read", listing=false, week=1, active=-1, epoch=0, session=null, audioKind="", audioState="", message="", observer;
const urls=new Map();
const done=n=>checks.every((_,i)=>records[n]?.[i]===true);
const totalDone=()=>D.lessons.filter(l=>done(l.day)).length;
function save(){try{localStorage.setItem(KEY,JSON.stringify({day,mode,speed,loop,records}));}catch(_){message="Không lưu được tiến độ trên thiết bị này.";}}
const svg=(name)=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({play:'<path d="m8 5 13 7-13 7z"/>',pause:'<path d="M9 5v14M15 5v14"/>',volume:'<path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6M19 5a9 9 0 0 1 0 14"/>',repeat:'<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4M21 13v3a2 2 0 0 1-2 2H3"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',next:'<path d="m9 18 6-6-6-6"/>',prev:'<path d="m15 18-6-6 6-6"/>',book:'<path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2v15"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'}[name]||"")+'</svg>';
const btn=(a,content,cls="",attrs="")=>'<button type="button" class="'+cls+'" data-dr="'+a+'" '+attrs+'>'+content+'</button>';
const speakBtn=(a,label)=>btn(a,svg("volume"),"dr120-icon",'aria-label="'+esc(label)+'" title="'+esc(label)+'"');
const bilingual=(p)=> (mode!=="vi"?'<div class="dr120-en" lang="en">'+esc(p[0])+'</div>':"")+(mode!=="en"?'<div class="dr120-vi">'+esc(p[1])+'</div>':"");
function updateAudio(){
 if(!root||!opened)return;
 const b=root.querySelector("[data-dr=play]"), status=root.querySelector(".dr120-status");
 if(b){b.innerHTML=svg(audioState==="playing"?"pause":"play")+ (audioState==="playing"?"Tạm dừng":audioState==="loading"?"Đang tải…":audioState==="paused"?"Tiếp tục":"Nghe cả bài");b.disabled=audioState==="loading";}
 if(status)status.textContent=message || (audioState==="playing"?"Đang phát":audioState==="paused"?"Đã tạm dừng":"");
 root.querySelectorAll("[data-line]").forEach(el=>el.classList.toggle("dr120-speaking",Number(el.dataset.line)===active&&!!audioState));
}
function stop(clear=true){
 epoch++;if(session){session.stop();session=null;}
 if(audioKind==="ai")window.AITTS?.stop?.();
 if(audioKind==="browser")window.speechSynthesis?.cancel?.();
 audioKind="";audioState="";active=-1;if(clear)message="";updateAudio();
}
function browserSpeak(text,id,repeat,token){
 if(token!==epoch||!opened)return;
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){audioState="";active=-1;message="Không phát được âm thanh trên thiết bị này.";updateAudio();return;}
 audioKind="browser";audioState="playing";active=id;message="Giọng đọc thiết bị · chỉ bảo đảm khi mở màn hình.";updateAudio();
 const utter=new SpeechSynthesisUtterance(text);utter.lang="en-US";utter.rate=speed;
 utter.onend=()=>{if(token!==epoch)return;if(repeat&&loop){browserSpeak(text,id,repeat,token);}else{audioState="";active=-1;audioKind="";updateAudio();}};
 utter.onerror=()=>{if(token!==epoch)return;audioState="";active=-1;message="Không phát được. Hãy bấm nghe lại.";updateAudio();};
 window.speechSynthesis.speak(utter);
}
async function playText(text,id=-1,whole=false){
 stop();const token=epoch;active=id;audioState="loading";message="Đang chuẩn bị âm thanh…";updateAudio();
 if((whole||id>=0)&&window.ReadingBackgroundAudio?.create&&window.AITTS?.prepareAudioUrl){
  try{
   let url=urls.get(text);
   if(!url){url=await window.AITTS.prepareAudioUrl(text,{language:"en-US",voice:"marin"});urls.set(text,url);}
   if(token!==epoch||!opened)return;
   session=window.ReadingBackgroundAudio.create({text,title:"Day "+day+" · "+D.topics[day-1].en,artist:"Language Studio · 120 Days of English",rate:speed,loop:loop&&(whole||id>=0),audioUrl:url,
     onState:s=>{if(token!==epoch)return;audioState=s;message="";updateAudio();},
     onEnded:()=>{if(token!==epoch)return;audioState="";active=-1;message="Đã nghe hết bài.";updateAudio();},
     onError:e=>{if(token!==epoch)return;if(e?.name==="NotAllowedError"){audioState="paused";message="Bản đọc đã sẵn sàng. Bấm nghe lại.";updateAudio();return;}if(session){session.stop();session=null;}urls.delete(text);browserSpeak(text,id,true,token);}
   });
   if(session){audioKind="media";session.play();return;}
  }catch(e){if(token!==epoch)return;}
 }else if(!whole&&window.AITTS?.speak){
  try{audioKind="ai";audioState="playing";message="";updateAudio();await window.AITTS.speak(text,{language:"en-US",rate:speed});if(token!==epoch)return;audioKind="";audioState="";active=-1;updateAudio();return;}catch(e){if(token!==epoch)return;}
 }
 browserSpeak(text,id,whole||id>=0,token);
}
function wholePlay(){
 const l=lessons.get(day);if(!l)return;
 if(audioState==="playing"){if(session){session.pause();return;}stop();return;}
 if(session&&audioState!=="loading"){session.resume();return;}
 void playText(l.pairs.map(p=>p[0]).join(" "),-1,true);
}
function render(keep=false){
 if(!opened)return;
 const y=keep?root.querySelector(".dr120-scroll")?.scrollTop||0:0;
 let body, footer="";
 if(listing){
  const start=(week-1)*7+1,end=Math.min(start+6,D.topics.length);
  body='<div class="dr120-overview"><h2>Lộ trình của bạn</h2><p>'+totalDone()+' / 120 ngày đã hoàn thành · '+lessons.size+' bài đã sẵn sàng</p><progress value="'+totalDone()+'" max="120"></progress></div><div class="dr120-week">'+btn("prevweek",svg("prev"),"dr120-icon",week===1?'disabled aria-label="Tuần trước"':'aria-label="Tuần trước"')+'<label>Tuần <select data-week aria-label="Chọn tuần">'+Array.from({length:Math.ceil(D.topics.length/7)},(_,i)=>'<option value="'+(i+1)+'" '+(week===i+1?"selected":"")+'> '+(i+1)+'</option>').join("")+'</select></label>'+btn("nextweek",svg("next"),"dr120-icon",end===D.topics.length?'disabled aria-label="Tuần tiếp"':'aria-label="Tuần tiếp"')+'</div><div class="dr120-days">'+D.topics.slice(start-1,end).map(t=>btn("day:"+t.day,'<span class="dr120-daynum">'+String(t.day).padStart(2,"0")+'</span><span class="dr120-daytext"><strong>'+esc(t.en)+'</strong><small>'+esc(t.vi)+'</small></span><span class="dr120-daystatus">'+(done(t.day)?svg("check"):lessons.has(t.day)?svg("next"):"Dự kiến")+'</span>',"dr120-day"+(t.day===day?" current":""))).join("")+'</div>';
  footer=btn("back","Tiếp tục ngày "+day,"dr120-primary");
 }else{
  const l=lessons.get(day), t=D.topics[day-1];
  const days=Array.from({length:Math.min(7,121-(Math.floor((day-1)/7)*7+1))},(_,i)=>Math.floor((day-1)/7)*7+1+i);
  body='<div class="dr120-days-strip">'+days.map(n=>btn("day:"+n,(done(n)?svg("check"):"")+n,"dr120-daychip"+(n===day?" selected":""),'aria-label="Ngày '+n+'" aria-pressed="'+(n===day)+'"')).join("")+'</div><div class="dr120-heading"><div class="dr120-kicker">NGÀY '+String(day).padStart(2,"0")+' / 120</div><h1>'+esc(t.en)+'</h1><p>'+esc(t.vi)+'</p></div>';
  if(!l){body+='<div class="dr120-panel"><h2>Bài đọc chưa được biên soạn</h2><p>Nội dung dự kiến: '+esc(t.goal)+'</p><p>Mẫu câu ôn lại: '+esc(t.reviewPatterns||"—")+'</p><p>Từ khóa ôn tập: '+esc(t.reviewWords||"—")+'</p></div>';footer=btn("list","Xem lộ trình","dr120-primary");}
  else{
   body+='<div class="dr120-tabs" role="group" aria-label="Nội dung">'+[["read","Bài đọc"],["chunks","Cụm từ"],["patterns","Mẫu câu"],["practice","Tự nói"]].map(([v,s])=>btn("tab:"+v,s,tab===v?"selected":"",'aria-pressed="'+(tab===v)+'"')).join("")+'</div>';
   if(tab==="read"||tab==="chunks")body+='<div class="dr120-mode"><div>'+[["both","Song ngữ"],["en","EN"],["vi","VI"]].map(([v,s])=>btn("mode:"+v,s,mode===v?"selected":"",'aria-pressed="'+(mode===v)+'"')).join("")+'</div><span>'+(tab==="read"?l.pairs.length+" câu":l.chunks.length+" cụm")+'</span></div>';
   if(tab==="read")body+='<div class="dr120-panel dr120-sentences">'+l.pairs.map((p,i)=>'<div class="dr120-line" data-line="'+i+'"><div class="dr120-line-text">'+bilingual(p)+'</div>'+speakBtn("line:"+i,"Nghe câu "+(i+1))+'</div>').join("")+'</div>';
   if(tab==="chunks")body+='<div class="dr120-panel dr120-sentences">'+l.chunks.map((p,i)=>'<div class="dr120-line"><div class="dr120-line-text">'+bilingual(p)+'</div>'+speakBtn("chunk:"+i,"Nghe cụm từ "+(i+1))+'</div>').join("")+'</div>';
   if(tab==="patterns")body+='<div class="dr120-patterns">'+l.focus.map((p,i)=>'<article class="dr120-panel"><span class="dr120-kicker">Mẫu '+String(p[0]).padStart(2,"0")+' / 80</span><h2>'+esc(p[1])+'</h2><p>'+esc(p[2])+'</p><div class="dr120-example"><div lang="en">'+esc(p[3])+'</div>'+speakBtn("example:"+i,"Nghe ví dụ")+'</div><div class="dr120-example"><div lang="en">'+esc(p[4])+'</div>'+speakBtn("variation:"+i,"Nghe câu biến đổi")+'</div></article>').join("")+'</div>';
   if(tab==="practice")body+='<div class="dr120-panel"><h2>Tự trả lời thành tiếng</h2>'+l.questions.map((q,i)=>'<details><summary lang="en">'+esc(q[0])+'</summary><div class="dr120-example"><div lang="en">'+esc(q[1])+'</div>'+speakBtn("answer:"+i,"Nghe câu trả lời")+'</div></details>').join("")+'<h2>Thử thách 30 giây</h2><p>'+esc(l.challenge)+'</p></div>';
   body+='<div class="dr120-panel dr120-checks"><h2>Mục tiêu hôm nay <small>'+checks.filter((_,i)=>records[day]?.[i]).length+'/3</small></h2>'+checks.map((s,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(records[day]?.[i]?"checked":"")+'> '+s+'</label>').join("")+'</div>';
   footer='<div class="dr120-player">'+btn("play",svg("play")+"Nghe cả bài","dr120-primary")+btn("stop",svg("stop"),"dr120-icon",'aria-label="Dừng phát" title="Dừng phát"')+btn("loop",svg("repeat"),"dr120-icon"+(loop?" selected":""),'aria-pressed="'+loop+'" aria-label="Lặp câu hoặc cả bài đang nghe" title="Lặp câu hoặc cả bài đang nghe"')+'<select data-speed aria-label="Tốc độ đọc">'+[.6,.7,.8,.9,1].map(n=>'<option value="'+n+'" '+(speed===n?"selected":"")+'>'+n.toFixed(1)+'×</option>').join("")+'</select></div><div class="dr120-status" role="status"></div><div class="dr120-bottom">'+btn("prev",svg("prev"),"dr120-icon",day===1?'disabled aria-label="Ngày trước"':'aria-label="Ngày trước"')+btn("complete",done(day)?svg("check")+"Đã hoàn thành":"Hoàn thành ngày "+day,"dr120-complete"+(done(day)?" finished":""),'aria-pressed="'+done(day)+'"')+btn("next",svg("next"),"dr120-icon",'aria-label="Ngày tiếp"')+'</div>';
  }
 }
 root.innerHTML='<header class="dr120-top">'+btn("close",svg("close"),"dr120-icon",'aria-label="Đóng"')+'<div><strong>120 Days of English</strong><small>'+totalDone()+' / 120 ngày hoàn thành</small></div>'+btn("list",svg("list"),"dr120-icon",'aria-label="Danh sách ngày"')+'</header><div class="dr120-scroll"><main class="dr120-content">'+body+'</main></div><footer class="dr120-footer">'+footer+'</footer>';
 root.querySelector(".dr120-scroll").scrollTop=y;updateAudio();
}
function navigate(n){if(n<1||n>D.topics.length)return;stop();day=n;week=Math.ceil(day/7);tab="read";listing=false;save();render();}
function onClick(e){
 const b=e.target.closest("[data-dr]");if(!b||!root.contains(b))return;
 const [a,v]=b.dataset.dr.split(":"),l=lessons.get(day),i=Number(v);
 if(a==="close")return close();
 if(a==="list"){stop();listing=true;week=Math.ceil(day/7);return render();}
 if(a==="back"){listing=false;return render();}
 if(a==="prevweek"||a==="nextweek"){week=Math.max(1,Math.min(Math.ceil(D.topics.length/7),week+(a==="nextweek"?1:-1)));return render();}
 if(a==="day")return navigate(i);
 if(a==="prev"||a==="next")return navigate(day+(a==="next"?1:-1));
 if(a==="tab"){tab=v;return render();}
 if(a==="mode"){mode=v;save();return render(true);}
 if(a==="play")return wholePlay();
 if(a==="stop")return stop();
 if(a==="loop"){loop=!loop;session?.setLoop(loop);save();return render(true);}
 if(a==="complete"&&l){records[day]=done(day)?[false,false,false]:[true,true,true];save();return render(true);}
 if(!l)return;
 const pair={line:l.pairs,chunk:l.chunks,example:l.focus,variation:l.focus,answer:l.questions}[a]?.[i];
 if(pair){const txt=a==="example"?pair[3]:a==="variation"?pair[4]:a==="answer"?pair[1]:pair[0];void playText(txt,a==="line"?i:-1);}
}
function onChange(e){
 if(e.target.matches("[data-week]")){week=Number(e.target.value);render();}
 if(e.target.matches("[data-speed]")){speed=Number(e.target.value);session?.setRate(speed);save();}
 if(e.target.matches("[data-check]")){const r=records[day]||[false,false,false];r[Number(e.target.dataset.check)]=e.target.checked;records[day]=r;save();render(true);}
}
function open(source){
 if(opened)return;trigger=source||document.activeElement;window.AITTS?.stop?.();window.speechSynthesis?.cancel?.();
 if(!root){root=document.createElement("dialog");root.id="dailyReading120Root";root.className="dr120";root.setAttribute("aria-label","120 Days of English");root.addEventListener("click",onClick);root.addEventListener("change",onChange);root.addEventListener("cancel",e=>{e.preventDefault();close();});document.body.appendChild(root);}
 opened=true;listing=false;tab="read";document.documentElement.classList.add("dr120-open");root.showModal();render();root.querySelector("[data-dr=close]")?.focus({preventScroll:true});
}
function close(){if(!opened)return;stop();opened=false;root.close();document.documentElement.classList.remove("dr120-open");if(trigger?.isConnected)trigger.focus({preventScroll:true});inject();}
function launch(parent,id,nav=false){
 if(!parent||parent.querySelector("#"+id))return;
 const b=document.createElement("button");b.type="button";b.id=id;b.className=nav?"nav-item":"easy-play-activity dr120-launch";
 b.innerHTML=nav?'<span>'+svg("book")+'</span><b>120 Days of English</b>':'<span class="easy-play-activity-icon dr120-launch-icon">'+svg("book")+'</span><span class="easy-play-arrow" aria-hidden="true">↗</span><strong>120 Days of English</strong><small>120 ngày · '+lessons.size+' bài đọc song ngữ đã sẵn sàng</small>';
 b.addEventListener("click",()=>open(b));parent.appendChild(b);
}
function inject(){
 const main=document.getElementById("mainView");
 launch(document.querySelector(".nav-list"),"dailyReading120Nav",true);
 const cards=main?.querySelector(".easy-play-activities");
 if(cards)launch(cards,"dailyReading120Library");
 else if(main&&/^#reading(?:$|[/?])/.test(location.hash))launch(main,"dailyReading120Reading");
}
function init(){inject();const main=document.getElementById("mainView");if(main){observer=new MutationObserver(inject);observer.observe(main,{childList:true});}}
 window.addEventListener("hashchange",()=>{if(opened)close();setTimeout(inject,0);});
 window.DailyReading120={open,close,getProgress:()=>({completed:totalDone(),available:lessons.size,total:D.topics.length})};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
