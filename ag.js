/* Çevrimiçi katman. Sunucu yok: oyuncular herkese açık Nostr röleleri üzerinden birbirini bulur,
   maç verisi tarayıcıdan tarayıcıya (WebRTC) gider; doğrudan bağlantı kurulamazsa röleler taşır. */
const Net=(()=>{
const RELAYS=window.__ROLELER||['wss://nos.lol','wss://relay.primal.net','wss://nostr.mom','wss://offchain.pub','wss://relay.snort.social'];
const APP=window.__UYG||'harita-harekati-1',LIVE=25078,SCORE=30078,enc=new TextEncoder,now=()=>Date.now();
let S=null,sk,pk='',ready=false,subs={},sid=0;const socks=[],seen=new Set(),N={pk:'',rows:new Map(),online:new Map(),rooms:new Map(),on(){},open:()=>socks.filter(s=>s.up).length};
const hex=b=>S.etc.bytesToHex(b),un=h=>S.etc.hexToBytes(h),sha=async b=>new Uint8Array(await crypto.subtle.digest('SHA-256',b)),cat=(...a)=>S.etc.concatBytes(...a),big=b=>BigInt('0x'+hex(b)),b32=n=>un(n.toString(16).padStart(64,'0'));
// ---- BIP-340 imza
const tagH=async(t,...m)=>{const h=await sha(enc.encode(t));return sha(cat(h,h,...m))};
async function sign(msg,key=sk,aux=crypto.getRandomValues(new Uint8Array(32))){const n=S.CURVE.n,G=S.Point.BASE||new S.Point(S.CURVE.Gx,S.CURVE.Gy,1n),even=d=>{const p=G.multiply(d).toAffine();return[p.y&1n?n-d:d,b32(p.x)]};const[d,px]=even(big(key)),a=await tagH('BIP0340/aux',aux),t=b32(d).map((v,i)=>v^a[i]),[k,rx]=even(big(await tagH('BIP0340/nonce',t,px,msg))%n),e=big(await tagH('BIP0340/challenge',rx,px,msg))%n;return hex(cat(rx,b32((k+e*d)%n)))}
N._sign=sign;
let lastC=0;
async function pub(kind,tags,obj){if(!ready)return;const c=kind===SCORE?(lastC=Math.max(lastC+1,now()/1000|0)):now()/1000|0,content=JSON.stringify(obj),id=await sha(enc.encode(JSON.stringify([0,pk,c,kind,tags,content]))),e={id:hex(id),pubkey:pk,created_at:c,kind,tags,content,sig:await sign(id)};seen.add(e.id);const m=JSON.stringify(['EVENT',e]);for(const s of socks)if(s.up)s.w.send(m)}
const say=(topic,obj)=>pub(LIVE,[['t',APP+topic]],obj);
function sub(topic,fn){const id='s'+ ++sid;subs[id]={f:{kinds:[LIVE],'#t':[APP+topic]},fn};for(const s of socks)if(s.up)s.w.send(JSON.stringify(['REQ',id,subs[id].f]));return()=>{delete subs[id];for(const s of socks)if(s.up)s.w.send(JSON.stringify(['CLOSE',id]))}}
function dial(s){let w;try{w=s.w=new WebSocket(s.u)}catch(e){return}w.onopen=()=>{s.up=true;s.try=0;for(const i in subs)w.send(JSON.stringify(['REQ',i,subs[i].f]));if(!N.hello)N.hello=1,setTimeout(()=>{beat();N.on('up')},300)};
 w.onmessage=m=>{let a;try{a=JSON.parse(m.data)}catch(e){return}if(a[0]==='EOSE'&&subs[a[1]]&&subs[a[1]].eose)subs[a[1]].eose();if(a[0]!=='EVENT'||!subs[a[1]])return;const e=a[2];if(!e||seen.has(e.id)||String(e.content).length>60000)return;seen.add(e.id);if(seen.size>6000){const i=seen.values();for(let k=0;k<3000;k++)seen.delete(i.next().value)}let d;try{d=JSON.parse(e.content)}catch(_){return}if(d&&typeof d==='object'&&/^[0-9a-f]{64}$/.test(e.pubkey))try{subs[a[1]].fn(d,e.pubkey,e)}catch(x){console.warn(x)}};
 w.onclose=()=>{s.up=false;s.try=(s.try||0)+1;setTimeout(()=>dial(s),Math.min(60000,1500*2**s.try))};w.onerror=()=>{}}
// ---- gizli sinyal (bağlantı adresleri rölelerde açık görünmez)
const keys={};async function aes(p){return keys[p]=keys[p]||await crypto.subtle.importKey('raw',await sha(S.getSharedSecret(sk,un('02'+p)).slice(1,33)),'AES-GCM',false,['encrypt','decrypt'])}
async function seal(p,o){const iv=crypto.getRandomValues(new Uint8Array(12));return hex(iv)+hex(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(p),enc.encode(JSON.stringify(o)))))}
async function unseal(p,h){const b=un(h);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},await aes(p),b.slice(12))))}
// ---- kimlik, puan tablosu, kim çevrimiçi
const txt=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g,'').trim().slice(0,n),num=(v,M=1e7)=>Number.isFinite(+v)?Math.max(0,Math.min(M,Math.round(+v))):0;
N.txt=txt;N.num=num;let me=()=>({});
N.start=async(store,who)=>{me=who;S=await import('./secp256k1.js');let k=store.get();if(!/^[0-9a-f]{64}$/.test(k||'')){k=hex(S.utils.randomPrivateKey());store.set(k)}sk=un(k);pk=N.pk=hex(S.getPublicKey(sk,true)).slice(2);ready=true;
 const id='sk';subs[id]={f:{kinds:[SCORE],'#t':[APP],limit:500},fn:(d,p,e)=>{const o=N.rows.get(p);if(o&&o.c>=e.created_at)return;N.rows.set(p,{id:p,c:e.created_at,n:txt(d.n,14),x:num(d.x),b:num(d.b,2e5),d:txt(d.d,8),s:num(d.s,2e5),e:num(d.e,4000),w:num(d.w,1e6),m:num(d.m,1e6)});if(p===pk)lastC=Math.max(lastC,e.created_at);N.on('rows')},eose:()=>{N.loaded=1;N.on('rows')}};
 sub('-lobi',lobby);sub('-u-'+pk,direct);for(const u of RELAYS){const s={u};socks.push(s);dial(s)}
 setInterval(()=>{if(!document.hidden)beat()},25000);setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)beat()})};
N.score=o=>{N.rows.set(pk,{...o,id:pk,c:now()/1000|0});return pub(SCORE,[['d',APP],['t',APP]],o)};
let bT=0,bW=0;function beat(){if(!ready)return;clearTimeout(bW);if(now()-bT<800){bW=setTimeout(beat,900);return}bT=now();const m=me();say('-lobi',{k:'hi',n:m.n,e:m.e,st:m.st})}N.beat=()=>{bT=0;beat()};
function lobby(d,p){if(p===pk)return;if(d.k==='hi'||d.k==='room'){const fresh=!N.online.has(p);N.online.set(p,{id:p,n:txt(d.n,14)||'?',e:num(d.e,4000),st:txt(d.st,1),at:now()});if(fresh&&d.k==='hi')setTimeout(beat,300+Math.random()*2500);N.on('lobby')}
 if(d.k==='bye'){N.online.delete(p);N.on('lobby')}
 if(d.k==='room'&&ok(d.id,p)){N.rooms.set(d.id,{id:d.id,T:txt(d.T,12),c:num(d.c,4),at:now()});if(R&&R.host&&R.mode==='pub'&&R.phase==='wait'&&R.ro.length===1&&d.c<4&&d.id<R.id){closeRoom();join(d.id,1)}N.on('lobby')}
 if(d.k==='gone'&&ok(d.id,p)){N.rooms.delete(d.id);N.on('lobby')}
 if(d.k==='who'&&R&&R.host&&R.mode==='pub'&&R.phase==='wait')announce()}
function direct(d,p){const n=txt(d.n,14)||'?';if(d.k==='inv'&&ok(d.id,p)){if(R||me().st!=='m')return say('-u-'+p,{k:'no',n:me().n,id:d.id,r:'busy'});N.on('invite',{id:d.id,n,T:txt(d.T,12)})}if(d.k==='no'&&R&&R.id===d.id&&R.host&&R.phase==='wait')N.on('declined',{n,busy:d.r==='busy'})}
addEventListener('pagehide',()=>{if(ready){say('-lobi',{k:'bye'});if(R)N.leave()}});
// ---- odalar. Oda kimliği kurucunun anahtarıyla başlar; başkası o odanın kurucusu gibi davranamaz.
const ok=(id,p)=>/^[0-9a-f]{16}$/.test(id||'')&&p.startsWith(id.slice(0,10));let R=null;N.room=()=>R;
const announce=()=>{const m=me();return say('-lobi',{k:'room',id:R.id,T:R.T,c:R.ro.length,n:m.n,e:m.e,st:'w'})},self=()=>{const m=me();return{p:pk,n:m.n,e:m.e,k:m.k}};
N.host=(mode,T,seed)=>{N.leave();const id=pk.slice(0,10)+hex(crypto.getRandomValues(new Uint8Array(3)));R={id,host:true,hp:pk,mode,T,seed,ro:[self()],phase:'wait',peer:{},at:now(),n:0};R.off=sub('-r-'+id,(d,p)=>hostGot(d,p));if(mode==='pub')announce();N.on('room');return id};
const roster=()=>say('-r-'+R.id,{k:'ro',ro:R.ro,T:R.T,go:R.go?Math.max(0,R.go-now()):-1,mode:R.mode});
function hostGot(d,p){if(!R||!R.host||p===pk)return;let q=R.peer[p];
 if(d.k==='join'&&R.phase==='wait'){if(!q){if(R.ro.length>3)return say('-r-'+R.id,{k:'full',p});q=R.peer[p]={at:now(),up:0,seq:0};R.ro.push({p,n:txt(d.n,14)||'?',e:num(d.e,4000)||1000,k:txt(d.t,8)});if(R.mode==='pub')R.go=now()+(R.ro.length>3?3500:R.go?Math.max(5000,R.go-now()):12000);if(R.mode==='inv')R.go=now()+4500;offer(p);N.on('room');N.on('joined')}q.at=now();roster();return}
 if(!q)return;q.at=now();if(d.k==='leave')return drop(p);if(d.k==='sig')unseal(p,d.x).then(s=>q.pc&&q.pc.setRemoteDescription(s)).catch(()=>{});if(d.k==='c'||d.k==='re'||d.k==='rdy')N.on('cmd',{p,d})}
function drop(p){const q=R.peer[p];if(!q)return;try{q.pc&&q.pc.close()}catch(e){}delete R.peer[p];if(R.phase==='wait'){R.ro=R.ro.filter(r=>r.p!==p);if(R.ro.length<2)R.go=0;roster();N.on('room')}else N.on('left',p)}
N.go=()=>{if(R&&R.host&&R.phase==='wait'&&R.ro.length>1)R.go=now()};
function begin(){R.phase='play';R.n=0;const m={k:'start',T:R.T,seed:R.seed,ro:R.ro};say('-r-'+R.id,m);for(const q of Object.values(R.peer))if(open(q))q.dc.send(JSON.stringify(m));setTimeout(()=>R&&R.phase==='play'&&say('-r-'+R.id,m),900);if(R.mode==='pub')say('-lobi',{k:'gone',id:R.id});N.on('start',{...m,me:0})}
function closeRoom(){if(!R)return;say('-r-'+R.id,{k:R.host?'close':'leave'});if(R.host&&R.mode==='pub')say('-lobi',{k:'gone',id:R.id});R.off();const q=R;R=null;setTimeout(()=>{for(const p of Object.values(q.peer))try{p.pc&&p.pc.close()}catch(e){}},300)}
N.leave=closeRoom;
function join(id,auto){if(R)closeRoom();R={id,n:0,host:false,hp:'',ro:[],phase:'join',peer:{},auto,at:now(),T:''};R.off=sub('-r-'+id,guestGot);ask();N.on('room')}N.join=join;
const ask=()=>{const s=self();say('-r-'+R.id,{k:'join',n:s.n,e:s.e,t:s.k})};
function guestGot(d,p){if(!R||R.host||!ok(R.id,p))return;R.hp=p;R.at=now();
 if(d.k==='ro'&&Array.isArray(d.ro)&&R.phase!=='play'){R.ro=clean(d.ro);R.T=txt(d.T,12);R.mode=d.mode;R.go=d.go>=0?now()+d.go:0;if(R.ro.some(r=>r.p===pk))R.phase='wait';N.on('room')}
 if(d.k==='full'&&d.p===pk)lost('full');if(d.k==='close')lost('close');if(d.k==='sig'&&d.p===pk)unseal(p,d.x).then(answer).catch(()=>{});
 if(d.k==='start'&&R.phase!=='play'){const ro=clean(d.ro),i=ro.findIndex(r=>r.p===pk);if(i<1)return;R.phase='play';R.ro=ro;N.on('start',{T:txt(d.T,12),seed:d.seed>>>0,ro,me:i});N.up({k:'rdy'})}
 if(d.k==='f')N.on('frame',d)}
const clean=a=>a.slice(0,4).map(r=>({p:txt(r.p,64),n:txt(r.n,14)||'?',e:num(r.e,4000)||1000,k:txt(r.k,8)}));
function lost(why){const q=R;closeRoom();if(q.phase==='play')N.on('hostleft');else if(q.auto&&why!=='x'){N.rooms.delete(q.id);N.quick()}else N.on('closed',why)}
let pickT=()=>['anadolu',1];N.pick=f=>pickT=f;
N.quick=()=>{closeRoom();N.seek=1;N.on('room');say('-lobi',{k:'who'});setTimeout(()=>{if(!N.seek)return;N.seek=0;const a=[...N.rooms.values()].filter(r=>r.c<4&&now()-r.at<13000).sort((x,y)=>x.id<y.id?-1:1);a.length?join(a[0].id,1):N.host('pub',...pickT())},1500)};
N.cancel=()=>{N.seek=0;closeRoom();N.on('room')};
N.invite=(p,T,seed)=>{N.host('inv',T,seed);R.to=p;say('-u-'+p,{k:'inv',id:R.id,T,n:me().n})};N.refuse=id=>{for(const p of N.online.keys())if(ok(id,p))say('-u-'+p,{k:'no',id,n:me().n})};
let tL=0;function tick(){const t=now();if(t-tL>2600&&R){R.at=t;for(const p in R.peer)R.peer[p].at=t} /* sayfa takıldıysa karşı tarafı suçlama */tL=t;for(const[k,v]of N.online)if(t-v.at>70000){N.online.delete(k);N.on('lobby')}for(const[k,v]of N.rooms)if(t-v.at>13000)N.rooms.delete(k);if(!R)return;R.n++;
 if(R.host){for(const p in R.peer)if(t-R.peer[p].at>(R.phase==='play'?11000:12000))drop(p);if(R&&R.phase==='wait'){if(R.go&&t>=R.go&&R.ro.length>1)begin();else{if(R.mode==='pub'&&R.n%4===0)announce();if(R.ro.length>1&&R.n%2===0)roster()}}}
 else if(R.phase==='play'){if(t-R.at>9000)lost('gone');else if(R.n%(direct0()?1:3)===0)N.up({k:'p'})}
 else{if(t-R.at>(R.phase==='join'?7000:12000))return lost('gone');if(R.phase==='join'?R.n%2===0:R.n%3===0)ask()}
 if(R&&R.phase!=='play')N.on('room')}
// ---- WebRTC: yıldız düzeni, kurucu ortada
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
const gathered=pc=>new Promise(r=>{const t=setTimeout(r,1800);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}}});
async function offer(p){try{const q=R.peer[p],pc=q.pc=new RTCPeerConnection(ICE),id=R.id,dc=pc.createDataChannel('h');dc.onopen=()=>{q.dc=dc;q.up=1};dc.onclose=()=>{q.dc=null;q.up=0};dc.onmessage=m=>{try{hostGot(JSON.parse(m.data),p)}catch(e){}};const g=gathered(pc);await pc.setLocalDescription(await pc.createOffer());await g;say('-r-'+id,{k:'sig',p,x:await seal(p,pc.localDescription)})}catch(e){console.warn('rtc',e)}}
async function answer(s){try{const q=R.peer[R.hp]={},hp=R.hp,id=R.id,pc=q.pc=new RTCPeerConnection(ICE);pc.ondatachannel=e=>{const dc=e.channel;dc.onopen=()=>q.dc=dc;if(dc.readyState==='open')q.dc=dc;dc.onclose=()=>q.dc=null;dc.onmessage=m=>{try{guestGot(JSON.parse(m.data),hp)}catch(e){}}};await pc.setRemoteDescription(s);const g=gathered(pc);await pc.setLocalDescription(await pc.createAnswer());await g;say('-r-'+id,{k:'sig',x:await seal(hp,pc.localDescription)})}catch(e){console.warn('rtc',e)}}
const open=q=>q&&q.dc&&q.dc.readyState==='open',direct0=()=>R&&!R.host&&open(R.peer[R.hp]);N.direct=direct0;
N.up=o=>{if(!R||R.host)return;const q=R.peer[R.hp];open(q)?q.dc.send(JSON.stringify(o)):say('-r-'+R.id,o)};
// kurucu: doğrudan bağlı olanlara p ile tek tek, kalanlara röle üzerinden tek yayın
N.peers=()=>Object.entries(R?R.peer:{}).map(([p,q])=>({p,q,dc:!!open(q)}));N.to=(q,o)=>q.dc.send(JSON.stringify(o));N.all=o=>say('-r-'+R.id,o);
return N})();
