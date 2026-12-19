/* Çevrimiçi katman. Sunucu yok: oyuncular herkese açık Nostr röleleri üzerinden birbirini bulur,
   maç verisi tarayıcıdan tarayıcıya (WebRTC) gider; doğrudan bağlantı kurulamazsa röleler taşır. */
const Net=(()=>{
const RELAYS=window.__ROLELER||['wss://nos.lol','wss://relay.primal.net','wss://nostr.mom','wss://offchain.pub','wss://relay.snort.social'];
const APP=window.__UYG||'harita-harekati-7',LIVE=25078,SCORE=30078,enc=new TextEncoder,now=()=>Date.now();
let S=null,sk,pk='',ready=false,subs={},sid=0;const socks=[],seen=new Set(),N={pk:'',rows:new Map(),online:new Map(),rooms:new Map(),quickTo:0,on(){},open:()=>socks.filter(s=>s.up).length};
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
const BAD=/(amk|amina|amcik|orospu|orspu|sik(er|ey|im|is|tir)|yarra|pezeven|ibne|gavat|kahpe|fuck|shit|bitch|cunt|nigg|fagg|whore|hitler)/,safe=s=>BAD.test(s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/[^a-z]/g,''))?'Komutan':s,name=v=>safe(txt(v,14));N.safe=safe;
const txt=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g,'').trim().slice(0,n),num=(v,M=1e7)=>Number.isFinite(+v)?Math.max(0,Math.min(M,Math.round(+v))):0;
N.txt=txt;N.num=num;const front=f=>Array.isArray(f)&&Array.isArray(f[2])?[num(f[0],1e5),num(f[1],3),f[2].slice(0,12).map(v=>num(v,4200))]:0;let me=()=>({});
N.start=async(store,who)=>{me=who;S=await import('../secp256k1.js');let k=store.get();if(!/^[0-9a-f]{64}$/.test(k||'')){k=hex(S.utils.randomPrivateKey());store.set(k)}sk=un(k);pk=N.pk=hex(S.getPublicKey(sk,true)).slice(2);ready=true;
 const id='sk';subs[id]={f:{kinds:[SCORE],'#t':[APP],limit:500},fn:(d,p,e)=>{const o=N.rows.get(p);if(o&&o.c>=e.created_at)return;N.rows.set(p,{id:p,c:e.created_at,n:name(d.n),x:num(d.x),b:num(d.b,2e5),d:txt(d.d,8),s:num(d.s,2e5),e:num(d.e,4000),w:num(d.w,1e6),m:num(d.m,1e6),f:front(d.f),g:front(d.g),l:Array.isArray(d.l)?d.l.slice(0,10).map(v=>txt(v,28)):[]});if(p===pk)lastC=Math.max(lastC,e.created_at);N.on('rows')},eose:()=>{N.loaded=1;N.on('rows');if(!N.deep&&N.rows.size>=450){N.deep=1;let k=0;const more=()=>{const c=Math.min(...[...N.rows.values()].map(r=>r.c)),n=N.rows.size,i='m'+ ++k;subs[i]={f:{kinds:[SCORE],'#t':[APP],limit:500,until:c},fn:subs[id].fn};for(const s of socks)if(s.up)s.w.send(JSON.stringify(['REQ',i,subs[i].f]));setTimeout(()=>{delete subs[i];for(const s of socks)if(s.up)s.w.send(JSON.stringify(['CLOSE',i]));if(N.rows.size>n+50&&k<8)more()},4000)};more()}}};
 sub('-lobi',lobby);sub('-u-'+pk,direct);for(const u of RELAYS){const s={u};socks.push(s);dial(s)}
 const pulse=()=>{const s=N.every();setTimeout(()=>{if(!document.hidden)beat();pulse()},s*1000*(.85+Math.random()*.3))};pulse();setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)beat()})};
N.score=o=>{N.rows.set(pk,{...o,id:pk,c:now()/1000|0});return pub(SCORE,[['d',APP],['t',APP]],o)};
// çevrimiçi sayısı arttıkça herkes daha seyrek seslenir: rölelere ve telefonlara binen yük kabaca sabit kalır
N.every=()=>Math.round(Math.min(240,25*(1+N.online.size/50)));
let bT=0,bW=0;function beat(){if(!ready)return;clearTimeout(bW);if(now()-bT<800){bW=setTimeout(beat,900);return}bT=now();const m=me();say('-lobi',{k:'hi',n:m.n,e:m.e,st:m.st,i:N.every()})}N.beat=()=>{bT=0;beat()};
function lobby(d,p){if(p===pk||N.blocked(p))return;if(d.k==='hi'||d.k==='room'){const fresh=!N.online.has(p);N.online.delete(p);N.online.set(p,{id:p,n:name(d.n)||'?',e:num(d.e,4000),st:txt(d.st,1),at:now(),i:Math.min(300,num(d.i)||25)});if(N.online.size>600)N.online.delete(N.online.keys().next().value);if(fresh&&d.k==='hi'&&!d.w&&Math.random()<25/Math.max(25,N.online.size))setTimeout(()=>{const m=me();say('-u-'+p,{k:'hi',n:m.n,e:m.e,st:m.st,i:N.every()})},300+Math.random()*3500);N.on('lobby')}
 if(d.k==='bye'){N.online.delete(p);N.on('lobby')}
 if(d.k==='room'&&ok(d.id,p)){const r={id:d.id,h:name(d.n)||'?',T:txt(d.T,12),m:MODES.includes(d.m)?d.m:'ffa',np:num(d.np,8)||4,c:num(d.c,8),f:num(d.f,8),ph:d.ph?1:0,tl:num(d.tl,1000),lm:lim(d.lm),v:num(d.v,9),at:now(),i:Math.min(60,num(d.i)||6)};N.rooms.set(d.id,r);if(N.rooms.size>200)N.rooms.delete(N.rooms.keys().next().value);
  if(R&&R.host&&R.vis==='pub'&&R.phase==='wait'&&!R.hold&&R.ro.length===1&&r.f>0&&r.m===R.mode&&(r.ph||r.id<R.id)){closeRoom();join(d.id,1)}N.on('lobby')}
 if(d.k==='gone'&&ok(d.id,p)){N.rooms.delete(d.id);N.on('lobby')}
 if(d.k==='who'&&R&&R.host&&R.vis==='pub'&&now()-R.an>700)announce()}
function direct(d,p){if(N.blocked(p))return;if(d.k==='hi')return lobby({...d,w:1},p);const n=name(d.n)||'?';if(d.k==='inv'&&ok(d.id,p)){if(R||me().st!=='m')return say('-u-'+p,{k:'no',n:me().n,id:d.id,r:'busy'});N.on('invite',{id:d.id,n,T:txt(d.T,12),m:MODES.includes(d.m)?d.m:'ffa'})}if(d.k==='fr')N.on('friend',{id:p,n});if(d.k==='no'&&R&&R.id===d.id&&R.host&&R.phase==='wait')N.on('declined',{n,busy:d.r==='busy'})}
addEventListener('pagehide',()=>{if(ready){say('-lobi',{k:'bye'});if(R)N.leave()}});
// ---- odalar. Oda kimliği kurucunun anahtarıyla başlar; başkası o odanın kurucusu gibi davranamaz.
// vis: pub herkese açık, priv bağlantıyla, inv davetle. mode: ffa, team, coop. Kol (o) sayısı haritadan gelir.
const MODES=['ffa','team','coop'],lim=v=>[300,600,900].includes(+v)?+v:600,ok=(id,p)=>/^[0-9a-f]{16}$/.test(id||'')&&p.startsWith(id.slice(0,10));let R=null;N.room=()=>R;N.slot=()=>0;N.blocked=()=>false;N.info=()=>({});N.live=()=>true;
const announce=()=>{const m=me(),x=R.phase==='play'?N.info():{f:seats()-R.ro.length,tl:0};R.an=now();return say('-lobi',{k:'room',id:R.id,T:R.T,m:R.mode,np:R.np,lm:R.lim,c:R.ro.length,f:Math.max(0,x.f),tl:x.tl,ph:R.phase==='play'?1:0,v:Object.values(R.peer).filter(q=>q.v).length,n:m.n,e:m.e,st:'p',i:gap()})},gap=()=>Math.round((R&&R.phase==='play'?8:4)*(1+Math.min(6,N.rooms.size/25))),
 seats=()=>R.mode==='coop'?R.np/2:R.np,self=()=>{const m=me();return{p:pk,n:m.n,e:m.e,k:m.k,s:m.s}},team=()=>{const c=[0,0,0];for(const r of R.ro)c[r.t]++;return c[1]<=c[2]?1:2};
N.host=(vis,o)=>{N.leave();const id=pk.slice(0,10)+hex(crypto.getRandomValues(new Uint8Array(3)));R={id,host:true,hp:pk,vis,mode:o.mode,T:o.T,np:o.np,lim:lim(o.lim),seed:o.seed,hold:vis!=='pub'||o.hold,ro:[{...self(),t:1}],phase:'wait',peer:{},at:now(),an:0,n:0,go:vis==='pub'&&!o.hold?now()+16000:0};R.off=sub('-r-'+id,(d,p)=>got(d,p));if(vis==='pub')announce();N.on('room');return id};
const roster=()=>say('-r-'+R.id,{k:'ro',ro:R.ro,T:R.T,mode:R.mode,np:R.np,lm:R.lim,vis:R.vis,go:R.go?Math.max(0,R.go-now()):-1,ph:R.phase});
const got=(d,p)=>R&&(R.host?hostGot(d,p):guestGot(d,p));
function hostGot(d,p){if(p===pk)return;let q=R.peer[p];
 if(d.k==='mig'&&R.phase==='play'&&R.ro.some(r=>r.p===p)){const r=R;R.host=false;closeRoom(1);N.on('kicked',r);return}
 if(d.k==='join'){let r=R.ro.find(r=>r.p===p);if(R.phase==='play')return late(d,p,q,r);
  if(!q){if(!r){if(R.ro.length>=seats())return say('-r-'+R.id,{k:'full',p});r={p,n:name(d.n)||'?',e:num(d.e,4000)||1000,k:txt(d.t,8),s:num(d.s,4),t:R.mode==='team'?team():1};R.ro.push(r);if(R.vis==='pub'&&!R.hold)R.go=R.ro.length>=seats()?now()+3500:Math.max(now()+6000,R.go);if(R.vis==='inv')R.go=now()+4500;announceSoon();N.on('joined',r)}q=R.peer[p]={at:now()};offer(p);N.on('room')}
  q.at=now();if(d.r&&r&&!r.r){r.r=1;N.on('room')}roster();return}
 if(!q){if(R.phase==='play'&&d.k!=='leave')say('-r-'+R.id,{k:'rej',p});return}q.at=now();if(d.k==='leave')return drop(p);if(d.k==='sig')unseal(p,d.x).then(s=>q.pc&&q.pc.setRemoteDescription(s)).catch(()=>{});
 if(d.k==='side'&&R.phase==='wait')side(p);if(d.k==='c'||d.k==='re')N.on('cmd',{p,d,v:q.v})}
const announceSoon=()=>{if(R.vis==='pub'&&now()-R.an>1500)announce()};
function side(p){const r=R.ro.find(r=>r.p===p),t=3-r.t;if(R.mode!=='team'||R.ro.filter(x=>x.t===t).length>=R.np/2)return;r.t=t;roster();N.on('room')}N.side=()=>R&&(R.host?side(pk):say('-r-'+R.id,{k:'side'}));
N.set=o=>{if(!R||!R.host||R.phase!=='wait')return;Object.assign(R,o);if(R.mode==='team')R.ro.forEach((r,i)=>r.t=i%2+1);roster();announceSoon();N.on('room')};
// süren savaşa katılma: bir bilgisayar kolunun başına geç, kol yoksa izle; bağlantısı kopan kendi koluna döner
function late(d,p,q,r){let o0=0;if(q){q.at=now();if(!d.x||now()-(q.x||0)<4000)return;try{q.pc&&q.pc.close()}catch(e){}if(r)o0=r.o}let o=0,v=d.v?1:0;if(!v){if(r&&(o0||N.slot(r.o)))o=r.o;else if(!r){o=N.slot(0,p);if(!o)v=1}else v=1}
 if(v&&Object.values(R.peer).filter(x=>x.v).length>=6)return say('-r-'+R.id,{k:'full',p});q=R.peer[p]={at:now(),v,x:now()};if(!v){if(!r){R.ro=R.ro.filter(x=>x.o!==o);r={p,n:name(d.n)||'?',e:num(d.e,4000)||1000,k:txt(d.t,8),s:num(d.s,4),t:1,o,late:1};R.ro.push(r)}}
 const m={k:'start',p,T:R.T,mode:R.mode,np:R.np,lm:R.lim,seed:R.seed,ro:R.ro,mid:1,v};say('-r-'+R.id,m);setTimeout(()=>R&&R.peer[p]===q&&say('-r-'+R.id,m),1200);offer(p);if(!v){N.on('took',r);roster()}else N.on('viewer',p)}
function drop(p){const q=R.peer[p];if(!q)return;try{q.pc&&q.pc.close()}catch(e){}delete R.peer[p];if(R.phase==='wait'){R.ro=R.ro.filter(r=>r.p!==p);if(R.ro.length<2&&R.vis!=='pub')R.go=0;roster();N.on('room')}else if(!q.v)N.on('left',p)}
N.go=()=>{if(R&&R.host&&R.phase==='wait')R.go=now()};
function begin(){if(R.after)R.ro=R.ro.filter(r=>r.r||r.p===pk);const c={1:0,2:0};R.ro.forEach((r,i)=>{delete r.late;delete r.r;r.o=R.mode==='team'?r.t+2*c[r.t]++:i+1});R.after=0;R.phase='play';R.n=0;R.go=0;const m={k:'start',T:R.T,mode:R.mode,np:R.np,lm:R.lim,seed:R.seed,ro:R.ro};say('-r-'+R.id,m);for(const q of Object.values(R.peer))if(open(q))q.dc.send(JSON.stringify(m));setTimeout(()=>R&&R.phase==='play'&&say('-r-'+R.id,m),900);N.on('start',{...m,p:pk});if(R.vis==='pub')setTimeout(()=>R&&R.host&&announce(),4000)}
function closeRoom(quiet){if(!R)return;if(!quiet)say('-r-'+R.id,{k:R.host?'close':'leave'});if(R.host&&R.vis==='pub')say('-lobi',{k:'gone',id:R.id});R.off();const q=R;R=null;setTimeout(()=>{for(const p of Object.values(q.peer))try{p.pc&&p.pc.close()}catch(e){}},300)}
N.leave=()=>closeRoom();
// maç bitti: oda rövanş için açık kalır
N.ended=()=>{if(!R)return;R.phase=R.host?'wait':'after';R.after=1;R.hold=1;R.go=0;R.seed=1+(Math.random()*2e9|0);if(R.host){for(const p in R.peer)if(R.peer[p].v)delete R.peer[p];R.ro=R.ro.filter(r=>r.p===pk||R.peer[r.p]);R.ro.forEach(r=>{r.r=0;if(!r.t)r.t=1});if(R.vis==='pub')say('-lobi',{k:'gone',id:R.id})}};
N.again=()=>{if(!R)return;R.me=1;if(R.host){const r=R.ro.find(r=>r.p===pk);r.r=1;roster()}else ask();N.on('room')};
function join(id,auto,v){if(R)closeRoom();R={id,n:0,host:false,hp:'',ro:[],phase:'join',peer:{},auto,v,at:now(),T:''};R.off=sub('-r-'+id,got);ask();N.on('room')}N.join=join;
const ask=()=>{const s=self();say('-r-'+R.id,{k:'join',n:s.n,e:s.e,t:s.k,s:s.s,v:R.v?1:0,r:R.me?1:0,x:R.phase==='join'?1:0})};
function guestGot(d,p){if(!(R.hp?p===R.hp:ok(R.id,p))){if(d.k==='mig'&&R.phase==='play'&&now()-R.at>3500&&R.ro.some(r=>r.p===p)&&p===heir())follow(p);return}if(!R.hp)R.hp=p;R.at=now();
 if(d.k==='ro'&&Array.isArray(d.ro)){const ro=clean(d.ro);if(R.phase==='play'){if(d.ph==='play'){R.ro=ro;N.on('roster',ro)}return}if(d.ph==='play'&&R.phase==='after')return;R.ro=ro;R.T=txt(d.T,12);R.mode=MODES.includes(d.mode)?d.mode:'ffa';R.np=num(d.np,8)||4;R.lim=lim(d.lm);R.vis=d.vis;R.go=d.go>=0?now()+d.go:0;if(R.phase==='join'&&R.ro.some(r=>r.p===pk))R.phase='wait';N.on('room')}
 if(d.k==='full'&&d.p===pk)lost('full');else if(d.k==='close')lost('close');else if(d.k==='rej'&&d.p===pk)ask();else if(d.k==='sig'&&d.p===pk)unseal(p,d.x).then(answer).catch(()=>{});
 else if(d.k==='start'&&(R.phase!=='play'||d.mid&&d.p===pk&&now()-(R.st||0)>5000)){if(d.p&&d.p!==pk)return;const ro=clean(d.ro),i=ro.find(r=>r.p===pk);if(!i&&!d.v){if(R.after)closeRoom(1),N.on('room');return}R.phase='play';R.after=0;R.me=0;R.st=now();R.ro=ro;R.T=txt(d.T,12);R.mode=MODES.includes(d.mode)?d.mode:'ffa';R.lim=lim(d.lm);N.on('start',{T:R.T,mode:R.mode,np:num(d.np,8),lm:R.lim,seed:d.seed>>>0,ro,p:pk,v:d.v?1:0,mid:d.mid?1:0})}
 else if(d.k==='f')N.on('frame',d)}
const clean=a=>a.slice(0,8).map(r=>({p:txt(r.p,64),n:name(r.n)||'?',e:num(r.e,4000)||1000,k:txt(r.k,8),s:num(r.s,4),t:r.t===2?2:1,o:num(r.o,8),late:r.late?1:0,r:r.r?1:0}));
// ---- kurucu devri: kurucu giderse listedeki ilk oyuncu savaşı kaldığı tikten sürdürür
const heir=()=>{const a=R.ro.filter(r=>r.p!==R.hp&&!(R.dead||[]).includes(r.p)&&(r.p===pk?!R.v:N.live(r.o))).sort((a,b)=>a.o-b.o);return a[0]&&a[0].p};
function follow(p){R.dead=[...(R.dead||[]),R.hp];const q=R.peer[R.hp];try{q&&q.pc&&q.pc.close()}catch(e){}R.hp=p;R.peer={};R.at=now();N.on('newhost',p);ask()}
function migrate(){const h=heir();if(!h)return false;if(h!==pk){follow(h);return true}R.dead=[...(R.dead||[]),R.hp];const old=R.peer[R.hp];try{old&&old.pc&&old.pc.close()}catch(e){}R.host=true;R.hp=pk;R.peer={};R.mig=1;R.vis='priv';R.hold=1;R.an=0;N.on('promote');say('-r-'+R.id,{k:'mig'});setTimeout(()=>R&&R.host&&say('-r-'+R.id,{k:'mig'}),1500);
 // geri kalanlar yeniden bağlanana kadar yerleri korunur
 for(const r of R.ro)if(r.p!==pk&&N.live(r.o)&&!R.dead.includes(r.p)){R.peer[r.p]={at:now()+4000};setTimeout(()=>R&&R.host&&R.peer[r.p]&&offer(r.p),700)}return true}
function lost(why){const q=R;if(q.phase==='play'){if(why!=='full'&&migrate())return;closeRoom();N.on('hostleft')}else{closeRoom();if(q.auto&&q.phase==='join'&&why!=='x'){N.rooms.delete(q.id);N.quick(N.qm)}else N.on('closed',why)}}
let pickT=()=>({T:'ege',np:4,seed:1,mode:'ffa'});N.pick=f=>pickT=f;
// hızlı eşleşme: önce bekleyen en dolu oda, sonra boş kolu olan süren savaş, yoksa yeni oda
N.quick=(m='any')=>{closeRoom();N.seek=1;N.qm=m;N.on('room');say('-lobi',{k:'who'});setTimeout(()=>{if(!N.seek)return;N.seek=0;const a=[...N.rooms.values()].filter(r=>r.f>0&&(m==='any'||r.m===m)&&now()-r.at<r.i*2500+3000&&(!r.ph||r.tl>90)).sort((x,y)=>x.ph-y.ph||y.c-x.c||(x.id<y.id?-1:1));
 // aynı anda arayan çoksa hepsi tek odaya yığılmasın
 const top=a.filter(r=>r.ph===a[0].ph&&r.c===a[0].c);a.length?join((top.length>3?top[Math.random()*top.length|0]:a[0]).id,1):N.host('pub',pickT(m))},1500)};
N.cancel=()=>{N.seek=0;closeRoom();N.on('room')};
N.invite=(p,o)=>{N.host('inv',o);R.to=p;say('-u-'+p,{k:'inv',id:R.id,T:o.T,m:o.mode,n:me().n})};N.refuse=id=>{for(const p of N.online.keys())if(ok(id,p))say('-u-'+p,{k:'no',id,n:me().n})};
N.befriend=p=>say('-u-'+p,{k:'fr',n:me().n});N.call=p=>R&&say('-u-'+p,{k:'inv',id:R.id,T:R.T,m:R.mode,n:me().n});
let tL=0;function tick(){const t=now();if(t-tL>2600&&R){R.at=t;for(const p in R.peer)R.peer[p].at=t} /* sayfa takıldıysa karşı tarafı suçlama */tL=t;for(const[k,v]of N.online)if(t-v.at>v.i*2500+8000){N.online.delete(k);N.on('lobby')}for(const[k,v]of N.rooms)if(t-v.at>v.i*2500+3000){N.rooms.delete(k);N.on('lobby')}if(!R)return;R.n++;
 if(R.host){for(const p in R.peer)if(t-R.peer[p].at>(R.phase==='play'?11000:12000))drop(p);if(!R)return;if(R.vis==='pub'&&!R.after&&t-R.an>gap()*1000&&(R.phase==='wait'||N.info().tl>40))announce();
  if(R.phase==='wait'){if(R.after&&!R.go&&R.ro.filter(r=>r.r).length>1&&R.ro.find(r=>r.p===pk).r){R.go=R.ro.every(r=>r.r)?t+2500:t+9000;roster()}if(R.after&&R.go&&R.ro.every(r=>r.r)&&R.go>t+2500)R.go=t+2500;if(R.go&&t>=R.go)begin();else if(R.ro.length>1&&R.n%2===0)roster()}}
 else if(R.phase==='play'){if(t-R.at>9000)lost('gone');else if(R.n%(direct0()?1:3)===0)N.up({k:'p'})}
 else{if(t-R.at>(R.phase==='join'?7000:13000))return lost('gone');if(R.phase==='join'?R.n%2===0:R.n%3===0)ask()}
 if(R&&R.phase!=='play')N.on('room')}
// ---- WebRTC: yıldız düzeni, kurucu ortada
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]};
const gathered=pc=>new Promise(r=>{const t=setTimeout(r,1800);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}}});
async function offer(p){try{const q=R.peer[p],pc=q.pc=new RTCPeerConnection(ICE),id=R.id,dc=pc.createDataChannel('h');dc.onopen=()=>{q.dc=dc;q.up=1};dc.onclose=()=>{q.dc=null;q.up=0};dc.onmessage=m=>{try{R&&R.host&&hostGot(JSON.parse(m.data),p)}catch(e){}};const g=gathered(pc);await pc.setLocalDescription(await pc.createOffer());await g;say('-r-'+id,{k:'sig',p,x:await seal(p,pc.localDescription)})}catch(e){console.warn('rtc',e)}}
async function answer(s){try{const q=R.peer[R.hp]={},hp=R.hp,id=R.id,pc=q.pc=new RTCPeerConnection(ICE);pc.ondatachannel=e=>{const dc=e.channel;dc.onopen=()=>q.dc=dc;if(dc.readyState==='open')q.dc=dc;dc.onclose=()=>q.dc=null;dc.onmessage=m=>{try{R&&!R.host&&guestGot(JSON.parse(m.data),hp)}catch(e){}}};await pc.setRemoteDescription(s);const g=gathered(pc);await pc.setLocalDescription(await pc.createAnswer());await g;say('-r-'+id,{k:'sig',x:await seal(hp,pc.localDescription)})}catch(e){console.warn('rtc',e)}}
const open=q=>q&&q.dc&&q.dc.readyState==='open',direct0=()=>R&&!R.host&&open(R.peer[R.hp]);N.direct=direct0;
N.up=o=>{if(!R||R.host)return;const q=R.peer[R.hp];open(q)?q.dc.send(JSON.stringify(o)):say('-r-'+R.id,o)};
// kurucu: doğrudan bağlı olanlara p ile tek tek, kalanlara röle üzerinden tek yayın
N.peers=()=>Object.entries(R?R.peer:{}).map(([p,q])=>({p,q,dc:!!open(q)}));N.to=(q,o)=>q.dc.send(JSON.stringify(o));N.all=o=>say('-r-'+R.id,o);
return N})();
