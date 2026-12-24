(function(){
"use strict";
const D=window.DAILY_READING_120;
if(!D||window.DailyReading120)return;
const KEY="languageStudio:dailyReading120:v1";
const lessons=new Map(D.lessons.map(l=>[l.day,l]));
const vocabById=new Map((D.words||[]).map(w=>[w.id,w]));
const dailyWords=n=>(D.words||[]).filter(w=>w.day===n);
const reviewWords=n=>(D.words||[]).filter(w=>w.review.includes(n));
function vocabCard(w){
 const ex=typeof w.example==="string"?w.example:"";
 return '<article class="dr120-vocab-card"><div class="dr120-vocab-main"><div class="dr120-line-text"><span class="dr120-kicker">#'+String(w.id).padStart(4,"0")+'</span>'+bilingual([w.en,w.vi])+'</div>'+speakBtn("word:"+w.id,"Nghe từ "+w.id)+'</div>'+(mode!=="vi"&&ex?'<details><summary>Ví dụ trong tài liệu gốc</summary><div class="dr120-example"><div lang="en">'+esc(ex)+'</div>'+speakBtn("wordexample:"+w.id,"Nghe ví dụ của từ")+'</div></details>':"")+'</article>';
}
function vocabularyPanel(n){
 const fresh=dailyWords(n),review=reviewWords(n);
 return '<div class="dr120-panel"><h2>Từ mới hôm nay · '+fresh.length+'</h2><p>Từ nguồn 2.100 ID, theo đúng lịch phân bổ. Học thêm ngoài đoạn văn để không phải nhồi từ vào bài nói.</p>'+fresh.map(vocabCard).join("")+'</div><details class="dr120-panel dr120-review"><summary>Ôn theo lịch · '+review.length+' từ</summary><p>Ôn nhận biết các từ đến hạn; chọn từ khó để đặt câu.</p>'+review.map(vocabCard).join("")+'</details>';
}
function reviewPatternPanel(l){
 const rev=l.reviewFocus||[];
 if(!rev.length)return "";
 return '<details class="dr120-panel dr120-review"><summary>Mẫu câu ôn theo lịch · '+rev.length+'</summary>'+rev.map((p,i)=>'<article class="dr120-vocab-card"><span class="dr120-kicker">Mẫu '+String(p[0]).padStart(2,"0")+' · Bài '+p[4]+'</span><h2>'+esc(p[1])+'</h2><p>'+esc(p[2])+'</p><div class="dr120-example"><div lang="en">'+esc(p[3])+'</div>'+speakBtn("reviewexample:"+i,"Nghe câu ôn")+'</div></article>').join("")+'</details>';
}
const checks=["Đọc hiểu toàn bài","Nghe và đọc theo","Tự nói lại không nhìn"];
const esc=x=>String(x??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(_){}
let day=Number.isInteger(saved.day)&&saved.day>=1&&saved.day<=D.topics.length?saved.day:1, mode=["both","en","vi"].includes(saved.mode)?saved.mode:"both", speed=[.6,.7,.8,.9,1].includes(saved.speed)?saved.speed:.8, loop=saved.loop!==false, records=saved.records&&typeof saved.records==="object"?saved.records:{};
let root, trigger, opened=false, tab="read", listing=false, week=1, active=-1, epoch=0, session=null, audioKind="", audioState="", audioScope="", message="", observer, wholeCache=null, wholeAbort=null;
const urls=new Map();
const done=n=>checks.every((_,i)=>records[n]?.[i]===true);
const totalDone=()=>D.lessons.filter(l=>done(l.day)).length;
// Account-isolated per-field snapshots. A stale device cannot overwrite a
// newer change to the same field, and unrelated checkboxes merge independently.
const CLOUD_TABLE="language_studio_daily120_state", CLOUD_KEY=KEY+":cloud:", CLAIM=KEY+":claimed";
let owner="guest", fields={}, pending={}, cloudReady=false, busy=false, cloudError="", cloudAt=0, timer, authGeneration=0;
function readLocal(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(_){return null;}}
function writeLocal(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(_){cloudError="Không lưu được trên thiết bị";return false;}}
function loadOwner(id){const x=readLocal(CLOUD_KEY+id)||{};return {fields:x.fields||{},pending:x.pending||{}};}
function persistCloud(){writeLocal(CLOUD_KEY+owner,{fields,pending});}
function validField(k,v){
 if(k==="day")return Number.isInteger(v)&&v>=1&&v<=120;
 if(k==="mode")return ["both","en","vi"].includes(v);
 if(k==="speed")return [.6,.7,.8,.9,1].includes(v);
 if(k==="loop")return typeof v==="boolean";
 return /^check:([1-9]|[1-9][0-9]|1[01][0-9]|120):[0-2]$/.test(k)&&typeof v==="boolean";
}
function newer(a,b){return !b||a.changed_at>b.changed_at||(a.changed_at===b.changed_at&&a.event_id>b.event_id);}
function row(k,v,baseline=false){
 return {field:k,value:v,changed_at:baseline?0:Math.max(Date.now(),(fields[k]?.changed_at||0)+1),event_id:crypto.randomUUID()};
}
function put(k,v,baseline=false){
 if(!validField(k,v)||fields[k]?.value===v)return;
 const r=row(k,v,baseline);fields[k]=r;pending[k]=r;
}
function applyFields(resetDay=false){
 const before=JSON.stringify({day,mode,speed,loop,records});
 if(resetDay||!opened)day=fields.day?.value||1;
 mode=fields.mode?.value||"both";speed=fields.speed?.value||.8;loop=fields.loop?.value!==false;
 const next={};for(const [k,r] of Object.entries(fields)){
  if(!k.startsWith("check:")||!validField(k,r.value))continue;
  const [,n,i]=k.split(":");(next[n]||(next[n]=[false,false,false]))[Number(i)]=r.value;
 }
 records=next;
 if(resetDay){stop();week=Math.ceil(day/7);tab="read";listing=false;}
 else if(session){session.setLoop(loop);session.setRate(speed);}
 if(opened&&(before!==JSON.stringify({day,mode,speed,loop,records})||resetDay))render(true);
 updateCloudLabel();
}
function updateCloudLabel(){
 const el=root?.querySelector(".dr120-cloud");
 if(el)el.textContent=!cloudReady?"Đang kiểm tra tài khoản…":owner==="guest"?"Lưu trên thiết bị · Đăng nhập để đồng bộ":cloudError?"Chưa đồng bộ · "+cloudError:busy?"Đang đồng bộ…":Object.keys(pending).length?"Chờ đồng bộ":cloudAt?"Đã đồng bộ Supabase":"Đang kết nối Supabase";
}
function save(...keys){
 for(const k of keys){
  if(k==="checks"){for(let i=0;i<3;i++)put("check:"+day+":"+i,records[day]?.[i]===true);}
  else if(k.startsWith("check:")){const [,n,i]=k.split(":");put(k,records[n]?.[Number(i)]===true);}
  else put(k,{day,mode,speed,loop}[k]);
 }
 persistCloud();updateCloudLabel();queueCloud();
}
function mergeRemote(rows){
 for(const r of rows||[]){
  if(!validField(r.field,r.value)||!Number.isSafeInteger(r.changed_at)||typeof r.event_id!=="string")continue;
  if(newer(r,fields[r.field]))fields[r.field]=r;
  if(pending[r.field]&&!newer(pending[r.field],r))delete pending[r.field];
 }
 persistCloud();applyFields();
}
async function syncCloud(){
 if(owner==="guest"||busy)return;
 const id=owner,gen=authGeneration;
 const current=()=>owner===id&&authGeneration===gen&&window.VocabCloudSync?.status()?.userId===id;
 if(!current())return;
 busy=true;cloudError="";updateCloudLabel();
 try{
  const client=await window.VocabCloudSync.getClient();if(!current())return;
  const cols="field,value,changed_at,event_id";
  const res=await client.from(CLOUD_TABLE).select(cols).eq("user_id",id);
  if(!current())return;if(res.error)throw res.error;mergeRemote(res.data);
  const batch=Object.values(pending).map(r=>({...r,user_id:id}));
  if(batch.length){
   const result=await client.from(CLOUD_TABLE).upsert(batch,{onConflict:"user_id,field"}).select(cols);
   if(!current())return;if(result.error)throw result.error;mergeRemote(result.data);
  }
  cloudAt=Date.now();
 }catch(e){if(current())cloudError="Sẽ thử lại khi có mạng";}
 finally{busy=false;updateCloudLabel();if(owner!=="guest"&&(!cloudError&&Object.keys(pending).length||gen!==authGeneration))queueCloud();}
}
function queueCloud(){clearTimeout(timer);if(owner!=="guest")timer=setTimeout(syncCloud,350);}
function switchCloud(info){
 const id=info?.signedIn&&info.userId?String(info.userId):"guest";
 cloudReady=true;
 if(owner!==id){
  const prev=owner,oldFields=fields;persistCloud();authGeneration++;owner=id;
  ({fields,pending}=loadOwner(id));
  if(prev==="guest"&&id!=="guest"&&!readLocal(CLAIM)){
   // Legacy/local progress imports once; baseline values yield to remote changes.
   for(const [k,r] of Object.entries(oldFields))if(newer(r,fields[k])){fields[k]=r;pending[k]=r;}
   persistCloud();writeLocal(CLAIM,id);writeLocal(CLOUD_KEY+"guest",{fields:{},pending:{}});
   try{localStorage.removeItem(KEY);}catch(_){}
  }
  cloudAt=0;cloudError="";applyFields(true);
 }
 updateCloudLabel();queueCloud();
}
function startCloud(){
 ({fields,pending}=loadOwner("guest"));
 // Restore previous standalone progress without inventing completed checks.
 if(!Object.keys(fields).length&&!readLocal(CLAIM)){
  for(const k of ["day","mode","speed","loop"])if(validField(k,saved[k]))put(k,saved[k],true);
  for(const [n,a] of Object.entries(saved.records||{}))for(let i=0;i<3;i++)if(a?.[i]===true)put("check:"+n+":"+i,true,true);
  persistCloud();
 }
 applyFields(true);
 const boot=()=>{
  const auth=window.VocabCloudSync;
  if(!auth?.init){setTimeout(boot,500);return;}
  auth.onChange(e=>{if(["ready","auth","password-recovery"].includes(e.type))switchCloud(e.status);});
  auth.init().then(()=>switchCloud(auth.status())).catch(()=>{cloudReady=true;updateCloudLabel();});
 };
 boot();
 window.addEventListener("online",queueCloud);window.addEventListener("focus",queueCloud);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)queueCloud();});
 setInterval(()=>{if(!document.hidden)queueCloud();},15000);
}

const svg=(name)=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({play:'<path d="m8 5 13 7-13 7z"/>',pause:'<path d="M9 5v14M15 5v14"/>',volume:'<path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6M19 5a9 9 0 0 1 0 14"/>',repeat:'<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4M21 13v3a2 2 0 0 1-2 2H3"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',next:'<path d="m9 18 6-6-6-6"/>',prev:'<path d="m15 18-6-6 6-6"/>',book:'<path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2v15"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'}[name]||"")+'</svg>';
const btn=(a,content,cls="",attrs="")=>'<button type="button" class="'+cls+'" data-dr="'+a+'" '+attrs+'>'+content+'</button>';
const speakBtn=(a,label)=>btn(a,svg("volume"),"dr120-icon",'aria-label="'+esc(label)+'" title="'+esc(label)+'"');
const bilingual=(p)=> (mode!=="vi"?'<div class="dr120-en" lang="en">'+esc(p[0])+'</div>':"")+(mode!=="en"?'<div class="dr120-vi">'+esc(p[1])+'</div>':"");
function updateAudio(){
 if(!root||!opened)return;
 const b=root.querySelector("[data-dr=play]"), status=root.querySelector(".dr120-status");
 const whole=audioScope==="whole", stopButton=root.querySelector("[data-dr=stop]");
 if(b){b.innerHTML=svg(whole&&audioState==="playing"?"pause":"play")+(whole&&audioState==="playing"?"Tạm dừng":whole&&audioState==="loading"?"Đang chuẩn bị…":whole&&audioState==="paused"?"Tiếp tục cả bài":"Nghe cả bài");b.disabled=whole&&audioState==="loading";}
 if(stopButton){stopButton.disabled=!audioState;stopButton.title=audioState?"Dừng phát":"Chưa có âm thanh đang phát";}
 if(status)status.textContent=message || (audioState==="playing"?(whole?"Đang nghe cả bài":active>=0?"Đang nghe câu "+(active+1):"Đang nghe"):audioState==="paused"?(whole?"Đã tạm dừng cả bài":"Đã tạm dừng"):"");
 root.querySelectorAll("[data-line]").forEach(el=>el.classList.toggle("dr120-speaking",Number(el.dataset.line)===active&&!!audioState));
}
function stop(clear=true){
 epoch++;if(wholeAbort){wholeAbort.abort();wholeAbort=null;}if(session){session.stop();session=null;}
 if(audioKind==="ai")window.AITTS?.stop?.();
 if(audioKind==="browser")window.speechSynthesis?.cancel?.();
 audioKind="";audioState="";audioScope="";active=-1;if(clear)message="";updateAudio();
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
async function playText(text,id=-1){
 stop();const token=epoch;audioScope="single";active=id;audioState="loading";message="Đang chuẩn bị âm thanh…";updateAudio();
 if(id>=0&&window.ReadingBackgroundAudio?.create&&window.AITTS?.prepareAudioUrl){
  try{
   let url=urls.get(text);
   if(!url){url=await window.AITTS.prepareAudioUrl(text,{language:"en-US",voice:"marin"});urls.set(text,url);}
   if(token!==epoch||!opened)return;
   session=window.ReadingBackgroundAudio.create({text,title:"Day "+day+" · "+D.topics[day-1].en,artist:"Language Studio · 120 Days of English",rate:speed,loop:loop&&id>=0,audioUrl:url,
     onState:s=>{if(token!==epoch)return;audioState=s;message="";updateAudio();},
     onEnded:()=>{if(token!==epoch)return;stop(false);message=id>=0?"Đã nghe hết câu "+(id+1)+".":"Đã nghe xong.";updateAudio();},
     onError:e=>{if(token!==epoch)return;if(e?.name==="NotAllowedError"){audioState="paused";message="Bản đọc đã sẵn sàng. Bấm nghe lại.";updateAudio();return;}if(session){session.stop();session=null;}urls.delete(text);browserSpeak(text,id,true,token);}
   });
   if(session){audioKind="media";session.play();return;}
  }catch(e){if(token!==epoch)return;}
 }else if(window.AITTS?.speak){
  try{audioKind="ai";audioState="playing";message="";updateAudio();await window.AITTS.speak(text,{language:"en-US",rate:speed});if(token!==epoch)return;audioKind="";audioState="";active=-1;updateAudio();return;}catch(e){if(token!==epoch)return;}
 }
 browserSpeak(text,id,id>=0,token);
}
// Join existing sentence recordings locally, not via a novel passage TTS hash.
// OfflineAudioContext decodes/resamples MP3 to PCM; one WAV media source keeps
// continuous playback independent of JavaScript timers while the screen locks.
function waveFromSentences(buffers,rate){
 const gap=Math.round(rate*.22), count=buffers.reduce((n,b)=>n+b.length,0)+gap*Math.max(0,buffers.length-1);
 const bytes=new ArrayBuffer(44+count*2), view=new DataView(bytes);
 const tag=(offset,v)=>{for(let i=0;i<v.length;i++)view.setUint8(offset+i,v.charCodeAt(i));};
 tag(0,"RIFF");view.setUint32(4,bytes.byteLength-8,true);tag(8,"WAVE");tag(12,"fmt ");
 view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
 view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
 tag(36,"data");view.setUint32(40,count*2,true);
 let at=44;
 for(const b of buffers){
  const channels=Array.from({length:b.numberOfChannels},(_,i)=>b.getChannelData(i));
  for(let i=0;i<b.length;i++){let x=0;for(const c of channels)x+=c[i];x=Math.max(-1,Math.min(1,x/channels.length));view.setInt16(at,x<0?x*32768:x*32767,true);at+=2;}
  at+=gap*2;
 }
 return new Blob([bytes],{type:"audio/wav"});
}
async function prepareWhole(l,token,signal){
 const texts=l.pairs.map(p=>p[0]),key=JSON.stringify(texts);
 if(wholeCache?.key===key)return wholeCache.url;
 const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 if(!Offline||!window.AITTS?.prepareAudioUrl)throw Error("Không thể ghép bản đọc trên trình duyệt này.");
 const ctx=new Offline(1,1,24000),buffers=[];
 for(let i=0;i<texts.length;i++){
  if(token!==epoch||signal.aborted)throw Error("Stopped");
  message="Đang chuẩn bị câu "+(i+1)+"/"+texts.length+"…";updateAudio();
  const text=texts[i];
  // Same hash, voice and language as the individual sentence buttons.
  let url=urls.get(text)||await window.AITTS.prepareAudioUrl(text,{language:"en-US",voice:"marin"});
  if(token!==epoch||signal.aborted)throw Error("Stopped");
  let res=await fetch(url,{cache:"force-cache",signal});
  if(!res.ok&&urls.has(text)){
   urls.delete(text);url=await window.AITTS.prepareAudioUrl(text,{language:"en-US",voice:"marin"});
   if(token!==epoch||signal.aborted)throw Error("Stopped");
   res=await fetch(url,{cache:"force-cache",signal});
  }
  if(!res.ok)throw Error("Câu "+(i+1)+" chưa tải được.");
  const raw=await res.arrayBuffer();
  const decoded=await ctx.decodeAudioData(raw);
  if(!decoded.length||decoded.sampleRate!==24000)throw Error("Định dạng âm thanh không tương thích.");
  if(token!==epoch||signal.aborted)throw Error("Stopped");
  urls.set(text,url);buffers.push(decoded);
 }
 const joined=waveFromSentences(buffers,24000);
 if(token!==epoch||signal.aborted)throw Error("Stopped");
 if(wholeCache)URL.revokeObjectURL(wholeCache.url);
 const url=URL.createObjectURL(joined);wholeCache={key,url};return url;
}
async function playWhole(l){
 stop();const token=epoch, controller=new AbortController();wholeAbort=controller;
 audioScope="whole";audioState="loading";message="Đang chuẩn bị các câu đã lưu…";updateAudio();
 try{
  const url=await prepareWhole(l,token,controller.signal);
  if(token!==epoch||!opened)return;
  session=window.ReadingBackgroundAudio?.create({
   text:l.pairs.map(p=>p[0]).join(" "),title:"Day "+day+" · "+D.topics[day-1].en,
   artist:"Language Studio · 120 Days of English",rate:speed,loop,audioUrl:url,
   onState:s=>{if(token!==epoch)return;audioState=s;message="";updateAudio();},
   onEnded:()=>{if(token!==epoch)return;stop(false);message="Đã nghe hết bài.";updateAudio();},
   onError:e=>{if(token!==epoch)return;if(e?.name==="NotAllowedError"){audioState="paused";message="Bản đọc đã sẵn sàng. Bấm Tiếp tục cả bài.";updateAudio();return;}stop(false);message="Không phát được cả bài. Hãy thử lại.";updateAudio();}
  });
  if(!session)throw Error("Không có trình phát âm thanh.");
  audioKind="media";session.play();
 }catch(e){
  if(token!==epoch)return;
  stop(false);message="Chưa chuẩn bị xong cả bài. "+(e?.message||"Hãy thử lại.")+" Bấm Nghe cả bài để thử lại.";updateAudio();
 }finally{if(wholeAbort===controller)wholeAbort=null;}
}
function wholePlay(){
 const l=lessons.get(day);if(!l)return;
 // The footer always controls the whole lesson, not an active single sentence.
 if(audioScope==="whole"){
  if(audioState==="loading")return;
  if(audioState==="playing"&&session){session.pause();return;}
  if(audioState==="paused"&&session){session.resume();return;}
 }
 void playWhole(l);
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
   body+='<div class="dr120-tabs" role="group" aria-label="Nội dung">'+[["read","Bài đọc"],["chunks","Cụm từ"],["vocab","Từ vựng"],["patterns","Mẫu câu"],["practice","Tự nói"]].map(([v,s])=>btn("tab:"+v,s,tab===v?"selected":"",'aria-pressed="'+(tab===v)+'"')).join("")+'</div>';
   if(tab==="read"||tab==="chunks"||tab==="vocab")body+='<div class="dr120-mode"><div>'+[["both","Song ngữ"],["en","EN"],["vi","VI"]].map(([v,s])=>btn("mode:"+v,s,mode===v?"selected":"",'aria-pressed="'+(mode===v)+'"')).join("")+'</div><span>'+(tab==="read"?l.pairs.length+" câu":tab==="vocab"?dailyWords(day).length+" từ":l.chunks.length+" cụm")+'</span></div>';
   if(tab==="read")body+='<div class="dr120-panel dr120-sentences">'+l.pairs.map((p,i)=>'<div class="dr120-line" data-line="'+i+'"><div class="dr120-line-text">'+bilingual(p)+'</div>'+speakBtn("line:"+i,"Nghe câu "+(i+1))+'</div>').join("")+'</div>';
   if(tab==="chunks")body+='<div class="dr120-panel dr120-sentences">'+l.chunks.map((p,i)=>'<div class="dr120-line"><div class="dr120-line-text">'+bilingual(p)+'</div>'+speakBtn("chunk:"+i,"Nghe cụm từ "+(i+1))+'</div>').join("")+'</div>';
   if(tab==="vocab")body+=vocabularyPanel(day);
   if(tab==="patterns")body+='<div class="dr120-patterns">'+l.focus.map((p,i)=>'<article class="dr120-panel"><span class="dr120-kicker">Mẫu '+String(p[0]).padStart(2,"0")+' / 80</span><h2>'+esc(p[1])+'</h2><p>'+esc(p[2])+'</p><div class="dr120-example"><div lang="en">'+esc(p[3])+'</div>'+speakBtn("example:"+i,"Nghe ví dụ")+'</div>'+(p[4]?'<div class="dr120-example"><div lang="en">'+esc(p[4])+'</div>'+speakBtn("variation:"+i,"Nghe câu biến đổi")+'</div>':"")+'</article>').join("")+'</div>'+reviewPatternPanel(l);
   if(tab==="practice")body+='<div class="dr120-panel"><h2>Tự trả lời thành tiếng</h2>'+l.questions.map((q,i)=>'<details><summary lang="en">'+esc(q[0])+'</summary><div class="dr120-example"><div lang="en">'+esc(q[1])+'</div>'+speakBtn("answer:"+i,"Nghe câu trả lời")+'</div></details>').join("")+'<h2>Thử thách 30 giây</h2><p>'+esc(l.challenge)+'</p></div>';
   body+='<div class="dr120-panel dr120-checks"><h2>Mục tiêu hôm nay <small>'+checks.filter((_,i)=>records[day]?.[i]).length+'/3</small></h2>'+checks.map((s,i)=>'<label><input type="checkbox" data-check="'+i+'" '+(records[day]?.[i]?"checked":"")+'> '+s+'</label>').join("")+'</div>';
   footer='<div class="dr120-player">'+btn("play",svg("play")+"Nghe cả bài","dr120-primary")+btn("stop",svg("stop"),"dr120-icon",'aria-label="Dừng phát" title="Dừng phát"')+btn("loop",svg("repeat"),"dr120-icon"+(loop?" selected":""),'aria-pressed="'+loop+'" aria-label="Lặp câu hoặc cả bài đang nghe" title="Lặp câu hoặc cả bài đang nghe"')+'<select data-speed aria-label="Tốc độ đọc">'+[.6,.7,.8,.9,1].map(n=>'<option value="'+n+'" '+(speed===n?"selected":"")+'>'+n.toFixed(1)+'×</option>').join("")+'</select></div><div class="dr120-status" role="status"></div><div class="dr120-bottom">'+btn("prev",svg("prev"),"dr120-icon",day===1?'disabled aria-label="Ngày trước"':'aria-label="Ngày trước"')+btn("complete",done(day)?svg("check")+"Đã hoàn thành":"Hoàn thành ngày "+day,"dr120-complete"+(done(day)?" finished":""),'aria-pressed="'+done(day)+'"')+btn("next",svg("next"),"dr120-icon",'aria-label="Ngày tiếp"')+'</div>';
  }
 }
 root.innerHTML='<header class="dr120-top">'+btn("close",svg("close"),"dr120-icon",'aria-label="Đóng"')+'<div><strong>120 Days of English</strong><small>'+totalDone()+' / 120 ngày hoàn thành</small><small class="dr120-cloud" role="status"></small></div>'+btn("list",svg("list"),"dr120-icon",'aria-label="Danh sách ngày"')+'</header><div class="dr120-scroll"><main class="dr120-content">'+body+'</main></div><footer class="dr120-footer">'+footer+'</footer>';
 root.querySelector(".dr120-scroll").scrollTop=y;updateAudio();updateCloudLabel();
}
function navigate(n){if(n<1||n>D.topics.length)return;stop();day=n;week=Math.ceil(day/7);tab="read";listing=false;save("day");render();}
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
 if(a==="mode"){mode=v;save("mode");return render(true);}
 if(a==="play")return wholePlay();
 if(a==="stop"){stop(false);message="Đã dừng phát.";return updateAudio();}
 if(a==="loop"){loop=!loop;session?.setLoop(loop);save("loop");return render(true);}
 if(a==="complete"&&l){records[day]=done(day)?[false,false,false]:[true,true,true];save("checks");return render(true);}
 if(!l)return;
 if(a==="word"||a==="wordexample"){const w=vocabById.get(i);if(w){const text=a==="word"?w.en:w.example;if(typeof text==="string"&&text.trim())void playText(text);}return;}
 if(a==="reviewexample"){const p=l.reviewFocus?.[i];if(p?.[3])void playText(p[3]);return;}
 const pair={line:l.pairs,chunk:l.chunks,example:l.focus,variation:l.focus,answer:l.questions}[a]?.[i];
 if(pair){const txt=a==="example"?pair[3]:a==="variation"?pair[4]:a==="answer"?pair[1]:pair[0];void playText(txt,a==="line"?i:-1);}
}
function onChange(e){
 if(e.target.matches("[data-week]")){week=Number(e.target.value);render();}
 if(e.target.matches("[data-speed]")){speed=Number(e.target.value);session?.setRate(speed);save("speed");}
 if(e.target.matches("[data-check]")){const r=records[day]||[false,false,false];r[Number(e.target.dataset.check)]=e.target.checked;records[day]=r;save("check:"+day+":"+Number(e.target.dataset.check));render(true);}
}
function open(source){
 if(opened)return;applyFields();queueCloud();trigger=source||document.activeElement;window.AITTS?.stop?.();window.speechSynthesis?.cancel?.();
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
function init(){startCloud();inject();const main=document.getElementById("mainView");if(main){observer=new MutationObserver(inject);observer.observe(main,{childList:true});}}
 window.addEventListener("hashchange",()=>{if(opened)close();setTimeout(inject,0);});
 window.DailyReading120={open,close,getProgress:()=>({completed:totalDone(),available:lessons.size,total:D.topics.length}),getSyncStatus:()=>({signedIn:owner!=="guest",pending:Object.keys(pending).length,lastSyncAt:cloudAt,error:cloudError}),syncNow:syncCloud};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
