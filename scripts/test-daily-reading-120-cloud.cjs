const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const code=fs.readFileSync(require('path').join(__dirname,'../daily-reading-120.js'),'utf8');
function setup(initial={},remote={}){
 let local={...initial},root,authcb,uid='A',fail=false;
 const data={topics:Array.from({length:120},(_,i)=>({en:'Day '+(i+1),vi:'Ngày '+(i+1)})),lessons:[{day:1,pairs:[['Hello','Chào']],chunks:[],focus:[],questions:[],challenge:''}]};
 function elt(){return {listeners:{},classList:{add(){},remove(){},toggle(){}},innerHTML:"",scrollTop:0,children:[],querySelector(q){return q===".dr120-scroll"?this.scroll||(this.scroll={scrollTop:0}):q.includes("data-dr=close")?{focus(){}}:null},querySelectorAll(){return []},appendChild(x){this.children.push(x)},addEventListener(n,fn){this.listeners[n]=fn},setAttribute(){},showModal(){this.open=true},close(){this.open=false},contains(){return true}}}
 let doc={readyState:"loading",addEventListener(n,f){if(n==="DOMContentLoaded")this.init=f},documentElement:elt(),body:{appendChild(x){root=x}},activeElement:null,createElement(){return elt()},querySelector(){return null},getElementById(){return null}};
 const api={from(){return {select(){return {eq:async(_,u)=>fail?{error:Error('offline')}:{data:Object.values(remote[u]||{})}}},upsert(rows){return{select:async()=>{if(fail)return {error:Error('offline')};const out=[];for(const r of rows){let t=remote[r.user_id]||(remote[r.user_id]={}),old=t[r.field];if(!old||r.changed_at>old.changed_at||(r.changed_at===old.changed_at&&r.event_id>old.event_id))t[r.field]={field:r.field,value:r.value,changed_at:r.changed_at,event_id:r.event_id};out.push(t[r.field]);}return {data:out};}}}}}};
 const status=()=>({signedIn:!!uid,userId:uid});const auth={init:async()=>status(),status,getClient:async()=>api,onChange(f){authcb=f}};
 let win={DAILY_READING_120:data,VocabCloudSync:auth,addEventListener(){}};
 const ctx={window:win,document:doc,location:{hash:''},crypto,localStorage:{getItem:k=>local[k]??null,setItem:(k,v)=>local[k]=v,removeItem:k=>delete local[k]},setTimeout:()=>0,clearTimeout(){},setInterval(){},console};
 vm.createContext(ctx);vm.runInContext(code,ctx);doc.init();
 return {app:win.DailyReading120,local,remote,click:a=>root.listeners.click({target:{closest:()=>({dataset:{dr:a}})}}),auth:u=>{uid=u;authcb({type:'auth',status:status()})},offline:f=>fail=f};
}
(async()=>{
 const initial={'languageStudio:dailyReading120:v1':JSON.stringify({day:1,records:{1:[true,true,false]}})};
 const A=setup(initial);await Promise.resolve();await A.app.syncNow();
 assert.equal(A.remote.A['check:1:0'].value,true);assert.equal(A.remote.A['check:1:1'].value,true);
 A.app.open();A.click('complete');await A.app.syncNow();assert.equal(A.app.getProgress().completed,1);
 const B=setup({},A.remote);await Promise.resolve();await B.app.syncNow();assert.equal(B.app.getProgress().completed,1);
 B.app.open();B.offline(true);B.click('complete');await B.app.syncNow();assert.equal(B.app.getProgress().completed,0);assert(B.app.getSyncStatus().pending>0);
 B.offline(false);await B.app.syncNow();await A.app.syncNow();assert.equal(A.app.getProgress().completed,0);
 A.auth('B');await A.app.syncNow();assert.equal(A.app.getProgress().completed,0);assert(!A.remote.B);
 A.auth('A');await A.app.syncNow();assert.equal(A.app.getProgress().completed,0);
 console.log('PASS: legacy import, two devices, completion/uncompletion, offline queue/retry, account isolation');
})().catch(e=>{console.error(e);process.exit(1)});
