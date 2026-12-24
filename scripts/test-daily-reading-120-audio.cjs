const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('path').join(__dirname,'../daily-reading-120.js'),'utf8');
const helper=fs.readFileSync(require('path').join(__dirname,'../reading-background-audio.js'),'utf8');
const flush=()=>new Promise(r=>setImmediate(r));
async function until(fn){for(let i=0;i<80;i++){if(fn())return;await flush();}throw Error('timeout');}
function setup(){
 const calls=[],downloads=[],blobs=[],revoked=[],players=[],made=[],pending=new Map();
 const data={topics:Array.from({length:120},(_,i)=>({en:'Day '+(i+1),vi:'Ngày '+(i+1)})),lessons:[{day:1,pairs:[['First sentence.','A'],['Second sentence.','B'],['Third sentence.','C']],chunks:[],focus:[],questions:[],challenge:''}]};
 const button={},status={},stop={},root={listeners:{},innerHTML:"",classList:{add(){},remove(){}},querySelector(q){if(q===".dr120-scroll")return {scrollTop:0};if(q===".dr120-status")return status;if(q==="[data-dr=play]")return button;if(q==="[data-dr=stop]")return stop;if(q.includes("data-dr=close"))return {focus(){}};return null},querySelectorAll(){return []},contains(){return true},addEventListener(n,f){this.listeners[n]=f},setAttribute(){},showModal(){},close(){}};
 const doc={readyState:"loading",querySelector(){return null},getElementById(){return null},documentElement:{classList:{add(){},remove(){}}},body:{appendChild(){}},createElement(){return root},addEventListener(n,f){if(n==="DOMContentLoaded")this.init=f}};
 const win={DAILY_READING_120:data,addEventListener(){},AITTS:{stop(){},prepareAudioUrl:async t=>{calls.push(t);if(pending.has(t))await pending.get(t);return 'https://audio.example/'+encodeURIComponent(t)+'.mp3';},staticAudioUrl(){throw Error('unexpected static hash');}},OfflineAudioContext:class{async decodeAudioData(){return {length:4,sampleRate:24000,numberOfChannels:1,getChannelData(){return new Float32Array([0,.2,-.2,0]);}}}},ReadingBackgroundAudio:{create(c){const p={config:c,stopped:false,play(){c.onState('playing')},pause(){c.onState('paused')},resume(){c.onState('playing')},stop(){p.stopped=true},setLoop(v){p.loop=v},setRate(v){p.rate=v}};players.push(p);return p;}}};
 const url={createObjectURL(b){blobs.push(b);return 'blob:local/'+blobs.length},revokeObjectURL(u){revoked.push(u)}};
 const ctx={window:win,document:doc,location:{hash:''},localStorage:{getItem(){return null},setItem(){},removeItem(){}},console,crypto:require('crypto'),setTimeout(){},clearTimeout(){},setInterval(){},URL:url,Blob,AbortController,fetch:async u=>{downloads.push(u);return {ok:true,arrayBuffer:async()=>new ArrayBuffer(8)}}};
 vm.runInNewContext(src,ctx);doc.init();win.DailyReading120.open();
 return {calls,downloads,players,button,status,stop,blobs,pending,click(a){root.listeners.click({target:{closest:()=>({dataset:{dr:a}})}})}};
}
(async()=>{
 const t=setup();
 t.click('line:0');await until(()=>t.players.length===1);
 assert(t.status.textContent.includes('câu 1'));assert(t.button.innerHTML.includes('Nghe cả bài'));
 t.click('play');await until(()=>t.players.length===2);
 assert.equal(t.players[0].stopped,true);
 assert.deepEqual(t.calls,['First sentence.','Second sentence.','Third sentence.']);
 assert.equal(t.downloads.length,3);assert.equal(t.blobs.length,1);
 assert.equal(t.players[1].config.audioUrl,'blob:local/1');assert(t.status.textContent.includes('cả bài'));
 const wav=new DataView(await t.blobs[0].arrayBuffer());assert.equal(wav.getUint32(24,true),24000);assert.equal(wav.getUint32(40,true),(12+2*5280)*2);
 t.click('play');assert(t.button.innerHTML.includes('Tiếp tục cả bài'));t.click('play');assert(t.button.innerHTML.includes('Tạm dừng'));
 t.click('stop');assert.equal(t.status.textContent,'Đã dừng phát.');assert.equal(t.stop.disabled,true);
 t.click('play');await until(()=>t.players.length===3);assert.equal(t.calls.length,3);assert.equal(t.downloads.length,3);assert.equal(t.blobs.length,1);
 t.players[2].config.onEnded();assert(t.status.textContent.includes('Đã nghe hết bài'));
 t.click('play');await until(()=>t.players.length===4);assert.equal(t.blobs.length,1);
 const c=setup();let release;c.pending.set('First sentence.',new Promise(r=>release=r));c.click('play');await until(()=>c.calls.length===1);c.click('stop');release();await flush();await flush();assert.equal(c.players.length,0);assert.equal(c.calls.length,1);
 let actual;class A{constructor(){actual=this} addEventListener(){} pause(){} removeAttribute(){} load(){} play(){return Promise.resolve()}}
 const win={AITTS:{staticAudioUrl(){throw Error('passage hash must not be evaluated')}}};vm.runInNewContext(helper,{window:win,Audio:A,navigator:{},console});const session=win.ReadingBackgroundAudio.create({text:'First sentence. Second sentence.',audioUrl:'blob:local/test'});assert(session);assert.equal(actual.src,'blob:local/test');
 console.log('PASS: exact sentence reuse, single-to-whole, local cached WAV, pause/resume, stop, replay, cancellation, prepared blob media source');
})().catch(e=>{console.error(e);process.exit(1)});
