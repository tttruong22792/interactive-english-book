const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),crypto=require('crypto');
const base=fs.existsSync(path.join(__dirname,'daily-reading-120-data.js'))?__dirname:path.join(__dirname,'..');
const read=n=>fs.readFileSync(path.join(base,n),'utf8');
let root,store={};
function elt(){return {listeners:{},classList:{add(){},remove(){},toggle(){}},innerHTML:"",scrollTop:0,children:[],querySelector(q){return q===".dr120-scroll"?this.scroll||(this.scroll={scrollTop:0}):q.includes("data-dr=close")?{focus(){}}:null},querySelectorAll(){return []},appendChild(x){this.children.push(x)},addEventListener(n,fn){this.listeners[n]=fn},setAttribute(){},showModal(){this.open=true},close(){this.open=false},contains(){return true}}}
const doc={readyState:"loading",addEventListener(n,f){if(n==="DOMContentLoaded")this.init=f},documentElement:elt(),body:{appendChild(x){root=x}},activeElement:null,createElement(){return elt()},querySelector(){return null},getElementById(){return null}};
const win={addEventListener(){}};
const ctx={window:win,document:doc,location:{hash:''},crypto,localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},setTimeout:()=>0,clearTimeout(){},setInterval(){},console};
vm.createContext(ctx);vm.runInContext(read('daily-reading-120-data.js'),ctx);
const d=win.DAILY_READING_120;
assert.equal(d.lessons.length,120);
assert.deepEqual(Array.from(d.lessons,l=>l.day),Array.from({length:120},(_,i)=>i+1));
assert.equal(new Set(d.words.map(w=>w.id)).size,2100);
assert(d.words.every(w=>w.id>=1&&w.id<=2100&&w.en&&w.vi&&w.example&&w.day>=1&&w.day<=120&&w.review.length===4));
assert(d.lessons.every(l=>l.pairs.length>=5&&l.pairs.every(p=>p[0]&&p[1])&&l.chunks.length>=3&&l.questions.length>=2&&l.focus.length>0));
assert.equal(new Set(d.lessons.flatMap(l=>l.focus.map(p=>p[0]))).size,80);
for(const l of d.lessons){
 const expected=(d.topics[l.day-1].patterns.match(/#\d+/g)||[]).map(s=>Number(s.slice(1)));
 assert(expected.every(id=>l.focus.some(p=>p[0]===id)),'missing scheduled pattern day '+l.day);
}
vm.runInContext(read('daily-reading-120.js'),ctx);doc.init();win.DailyReading120.open();
const click=a=>root.listeners.click({target:{closest:()=>({dataset:{dr:a}})}});
click('day:8');assert(root.innerHTML.includes('At breakfast'));
click('tab:vocab');assert(root.innerHTML.includes('Từ mới hôm nay'));assert(root.innerHTML.includes('Ôn theo lịch'));assert(root.innerHTML.includes('Ví dụ trong tài liệu gốc'));
click('day:53');click('tab:patterns');assert(root.innerHTML.includes('Can I'));
click('day:120');assert(root.innerHTML.includes('My next conversation'));assert(!root.innerHTML.includes('Bài đọc chưa được biên soạn'));
click('tab:patterns');assert(root.innerHTML.includes('In my opinion'));
click('tab:read');click('complete');assert.equal(win.DailyReading120.getProgress().completed,1);
assert.equal(win.DailyReading120.getProgress().available,120);
console.log('PASS: all 120 lessons, exact 80 scheduled pattern IDs, 2100 source vocabulary/meaning/examples with review, day 8/53/120 navigation and completion');
