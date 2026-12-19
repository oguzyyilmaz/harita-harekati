/* v3 savaş motoru: 4 ya da 8 kol, takımlar, süren savaşa katılma. gerçek arazi üstünde yakın ölçek. Sabit adımlı (20 Hz), tohumlu. Kurucu yürütür, diğerleri komut kaydıyla izler.
   Noktalar: S şehir, H hava üssü, F sanayi, T tepe, K kasaba */
const THEATRES=[
{id:'trakya',tr:'Trakya ve Boğazlar',en:'Thrace and the Straits',b:[25.9,39.9,29.7,42.1],c:[['Edirne',26.56,41.68,'S'],['İstanbul',28.9,41.07,'S'],['Çanakkale',26.43,40.13,'S'],['Bursa',29.06,40.19,'S'],['Kırklareli',27.22,41.73,'T'],['Lüleburgaz',27.36,41.4,'F'],['Çorlu',27.8,41.16,'H'],['Tekirdağ',27.5,40.99,'K'],['Keşan',26.63,40.86,'K'],['Gelibolu',26.66,40.42,'T'],['Biga',27.24,40.23,'K'],['Bandırma',27.97,40.33,'H'],['Saray',27.92,41.44,'K'],['Uzunköprü',26.69,41.27,'F'],['Şarköy',27.1,40.63,'K'],['Silivri',28.25,41.09,'K'],['Yalova',29.27,40.64,'K']]},
{id:'kapadokya',tr:'Kapadokya',en:'Cappadocia',b:[33.3,37.3,36.8,39.6],c:[['Kayseri',35.49,38.73,'S'],['Kırşehir',34.16,39.15,'S'],['Aksaray',34.03,38.37,'S'],['Niğde',34.68,37.97,'S'],['Nevşehir',34.71,38.62,'K'],['Develi',35.49,38.39,'K'],['Hasandağı',34.2,38.1,'T'],['Pınarbaşı',36.39,38.72,'F'],['Bünyan',35.86,38.85,'K'],['Kaman',33.72,39.36,'F'],['Boğazlıyan',35.25,39.19,'H'],['Ortaköy',34.04,38.74,'K'],['Yahyalı',35.36,38.1,'T'],['Ulukışla',34.48,37.55,'K'],['Ş.koçhisar',33.54,38.94,'K'],['Derinkuyu',34.73,38.33,'H']]},
{id:'ege',tr:'Ege',en:'Aegean',b:[26.2,36.8,29.8,39.9],c:[['İzmir',27.14,38.4,'S'],['Denizli',29.09,37.77,'S'],['Balıkesir',27.89,39.65,'S'],['Muğla',28.36,37.22,'S'],['Manisa',27.43,38.63,'F'],['Aydın',27.84,37.85,'K'],['Uşak',29.41,38.68,'F'],['Akhisar',27.84,38.92,'H'],['Ayvalık',26.72,39.31,'K'],['Bergama',27.18,39.12,'T'],['Salihli',28.14,38.48,'K'],['Kuşadası',27.28,37.86,'K'],['Bodrum',27.45,37.05,'H'],['Simav',28.98,39.09,'T'],['Nazilli',28.32,37.91,'K'],['Çeşme',26.33,38.31,'K']]},
{id:'normandiya',tr:'Normandiya',en:'Normandy',b:[-2.1,48.45,1.5,49.85],c:[['Cherbourg',-1.62,49.62,'S'],['Caen',-.37,49.18,'S'],['Rouen',1.1,49.44,'S'],['Avranches',-1.35,48.69,'S'],['Le Havre',.14,49.51,'F'],['Bayeux',-.7,49.27,'K'],['Saint-Lô',-1.09,49.12,'F'],['Carentan',-1.24,49.3,'K'],['Vire',-.89,48.84,'T'],['Falaise',-.2,48.9,'K'],['Argentan',-.02,48.74,'H'],['Lisieux',.23,49.15,'K'],['Évreux',1.15,49.02,'H'],["L'Aigle",.63,48.76,'T'],['Bernay',.6,49.09,'K'],['Coutances',-1.44,49.05,'K']]},
{id:'almanya',tr:'Orta Almanya',en:'Central Germany',b:[8.3,49.6,11.6,51.7],c:[['Frankfurt',8.68,50.11,'S'],['Kassel',9.49,51.31,'S'],['Erfurt',11.03,50.98,'S'],['Würzburg',9.93,49.79,'S'],['Fulda',9.68,50.55,'T'],['Gießen',8.67,50.58,'F'],['Marburg',8.77,50.81,'K'],['Bad Hersfeld',9.71,50.87,'K'],['Eisenach',10.32,50.98,'F'],['Meiningen',10.41,50.57,'T'],['Bad Kissingen',10.08,50.2,'K'],['Coburg',10.96,50.26,'H'],['Göttingen',9.93,51.54,'K'],['Mühlhausen',10.45,51.21,'H'],['Bamberg',10.89,49.89,'K'],['Aschaffenburg',9.15,49.98,'K']]},
{id:'po',tr:'Kuzey İtalya',en:'Northern Italy',b:[7,43.9,11.8,46.3],c:[['Torino',7.69,45.07,'S'],['Milano',9.19,45.46,'S'],['Bologna',11.34,44.49,'S'],['Verona',10.99,45.44,'S'],['Genova',8.95,44.43,'S'],['Brescia',10.22,45.54,'F'],['Piacenza',9.69,45.05,'H'],['Parma',10.33,44.8,'F'],['Alessandria',8.61,44.91,'K'],['Novara',8.62,45.45,'H'],['Cuneo',7.55,44.39,'K'],['La Spezia',9.83,44.13,'K'],['Bergamo',9.67,45.7,'K'],['Mantova',10.79,45.16,'K'],['Aosta',7.32,45.74,'T'],['Cisa',9.93,44.47,'T']]},
{id:'kolorado',tr:'Kolorado',en:'Colorado',b:[-107.4,37.9,-103.3,40.9],c:[['Denver',-104.99,39.74,'S'],['Gunnison',-106.93,38.54,'S'],['Aspen',-106.82,39.19,'S'],['Fort Collins',-105.08,40.59,'S'],['Pueblo',-104.61,38.25,'S'],['Colo. Springs',-104.82,38.83,'F'],['Vail',-106.37,39.64,'T'],['Leadville',-106.29,39.25,'T'],['Boulder',-105.27,40.01,'K'],['Greeley',-104.71,40.42,'H'],['Buena Vista',-106.13,38.84,'K'],['Cañon City',-105.24,38.44,'K'],['Limon',-103.69,39.26,'H'],['Kremmling',-106.39,40.06,'K'],['Fairplay',-105.95,39.22,'K']]},
{id:'batianadolu',big:1,z:7,tr:'Batı Anadolu',en:'Western Anatolia',b:[25.9,36.3,31.4,42.1],c:[['İstanbul',28.9,41.07,'S'],['Edirne',26.56,41.68,'S'],['Çanakkale',26.43,40.13,'S'],['Bursa',29.06,40.19,'S'],['İzmir',27.14,38.4,'S'],['Denizli',29.09,37.77,'S'],['Eskişehir',30.52,39.77,'S'],['Antalya',30.7,36.92,'S'],['Balıkesir',27.89,39.65,'F'],['Muğla',28.36,37.22,'K'],['Kütahya',29.98,39.42,'T'],['Afyon',30.54,38.76,'F'],['Uşak',29.41,38.68,'K'],['Manisa',27.45,38.68,'F'],['Aydın',27.84,37.85,'H'],['Isparta',30.55,37.76,'K'],['Sakarya',30.4,40.78,'F'],['Kırklareli',27.22,41.73,'T'],['Çorlu',27.8,41.16,'H'],['Bandırma',27.97,40.33,'H'],['Keşan',26.63,40.86,'K'],['Edremit',27.02,39.59,'K'],['Akhisar',27.95,38.95,'K'],['Simav',28.98,39.09,'T'],['Bilecik',29.98,40.14,'K'],['Fethiye',29.15,36.66,'K'],['Elmalı',29.92,36.74,'T'],['Dinar',30.17,38.07,'K'],['Nazilli',28.4,37.9,'K'],['Şarköy',27.1,40.63,'K'],['Bodrum',27.45,37.07,'H']]},
{id:'ortaavrupa',big:1,z:6,tr:'Orta Avrupa',en:'Central Europe',b:[5.8,44.8,17.4,52.9],c:[['Berlin',13.4,52.52,'S'],['Frankfurt',8.68,50.11,'S'],['Münih',11.58,48.14,'S'],['Viyana',16.37,48.21,'S'],['Prag',14.43,50.08,'S'],['Zürih',8.54,47.37,'S'],['Milano',9.19,45.46,'S'],['Köln',6.96,50.94,'S'],['Wrocław',17.03,51.1,'S'],['Ljubljana',14.51,46.05,'S'],['Hannover',9.73,52.37,'F'],['Leipzig',12.37,51.34,'F'],['Nürnberg',11.08,49.45,'K'],['Stuttgart',9.18,48.78,'F'],['Strazburg',7.75,48.58,'K'],['Salzburg',13.05,47.8,'T'],['Innsbruck',11.4,47.27,'T'],['Graz',15.44,47.07,'K'],['Linz',14.29,48.3,'K'],['Brno',16.61,49.2,'F'],['Plzeň',13.38,49.74,'K'],['Dresden',13.74,51.05,'H'],['Kassel',9.49,51.31,'K'],['Erfurt',11.03,50.98,'K'],['Bern',7.45,46.95,'H'],['Torino',7.69,45.07,'F'],['Verona',10.99,45.44,'H'],['Venedik',12.33,45.44,'K'],['Bolzano',11.35,46.5,'T'],['Zagreb',15.98,45.81,'K'],['Regensburg',12.1,49.02,'H'],['Lüksemburg',6.13,49.61,'K'],['Magdeburg',11.63,52.13,'K']]},
{id:'anadolu',big:1,z:6,tr:'Anadolu',en:'Anatolia',b:[25.8,35.8,45,42.3],c:[['İstanbul',28.97,41.05,'S'],['Ankara',32.85,39.93,'S'],['İzmir',27.14,38.4,'S'],['Antalya',30.7,36.95,'S'],['Adana',35.32,37,'S'],['Erzurum',41.27,39.9,'S'],['Diyarbakır',40.22,37.91,'S'],['Trabzon',39.72,40.97,'S'],['Van',43.35,38.5,'S'],['Samsun',36.33,41.26,'S'],['Konya',32.48,37.87,'H'],['Kayseri',35.49,38.73,'F'],['Sivas',37.02,39.75,'T'],['Eskişehir',30.52,39.77,'H'],['Bursa',29.06,40.19,'F'],['Edirne',26.56,41.68,'K'],['Çanakkale',26.43,40.13,'K'],['Denizli',29.09,37.77,'K'],['Kastamonu',33.78,41.38,'T'],['Malatya',38.32,38.35,'H'],['Gaziantep',37.38,37.07,'F'],['Şanlıurfa',38.79,37.16,'K'],['Silifke',33.93,36.4,'K'],['Kars',43.1,40.6,'T'],['Hakkâri',43.74,37.57,'T'],['Erzincan',39.49,39.75,'K'],['Ordu',37.88,40.96,'K'],['Çorum',34.95,40.55,'K'],['Aksaray',34.03,38.37,'K'],['Afyon',30.54,38.76,'K'],['Zonguldak',31.8,41.43,'F'],['Muğla',28.36,37.22,'K']]}];
const merc=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI;
function frame(T){const[x0,a,x1,b]=T.b,y0=merc(a),y1=merc(b),w=x1-x0,h=y1-y0,k=Math.min(100/w,74/h),cx=(x0+x1)/2,cy=(y0+y1)/2;return{k,w:w*k,h:h*k,X:l=>(l-cx)*k,Z:l=>-(merc(l)-cy)*k,lon:x=>x/k+cx,my:z=>cy-z/k}}
function rng(s){s=s>>>0||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* 0 tank, 1 topçu, 2 helikopter, 3 hava savunma */
const UNIT=[{v:2.1,r:3.2,make:.9},{v:1.7,r:13,make:.85},{v:3.9,r:4.2,make:.62},{v:2.2,r:8,make:.9}];
const HIT=[[1,1.7,.08,1.4],[.8,1,0,1],[2.1,1.7,.45,.35],[.3,.45,3,.35]]; // satır vurur, sütun yer
const KIND={S:{cap:64,rate:1.25,cov:.62},H:{cap:46,rate:.85,cov:.8},F:{cap:46,rate:.85,cov:.75},T:{cap:40,rate:.6,cov:.5},K:{cap:40,rate:.75,cov:.7}};
const LEVELS=[{think:4,prod:.7,smart:.15,mul:1},{think:2.8,prod:.86,smart:.5,mul:1.5},{think:1.8,prod:1,smart:.85,mul:2.2},{think:1.2,prod:1.15,smart:1,mul:3}];
const LIMIT=300,DT=.05,DPS=.062,CD=[0,36,42],dist=(a,b)=>Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.z-b.z)*(a.z-b.z)),tot=g=>g[0]+g[1]+g[2]+g[3];
/* Arazi: hAt(x,z) metre. Hücre maliyeti eğimden gelir, deniz çıkarma hızıyla geçilir, yollar hız kazandırır. */
class Ground{
 constructor(T,hAt){this.F=frame(T);const F=this.F,n=this.n=Math.round(F.w*1.04),m=this.m=Math.round(F.h*1.04),N=n*m;this.h=hAt;this.c0=new Float64Array(N);this.sea=new Uint8Array(N);this.road=new Uint8Array(N);this.rough=new Uint8Array(N);const q0=Math.sqrt(Math.max(1,111*Math.cos((T.b[1]+T.b[3])*Math.PI/360)/F.k/2.7)),e2=330*q0,e1=150*q0;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const[x,z]=this.at(i,j);let lo=9e9,hi=-9e9,wet=0;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){const h=hAt(x+a*.3,z+b*.3);if(h<=0)wet++;lo=Math.min(lo,Math.max(h,0));hi=Math.max(hi,h)}const d=hi-lo,q=j*n+i;this.sea[q]=wet>14?1:0;this.rough[q]=d>e2?2:d>e1?1:0;this.c0[q]=this.sea[q]?3:d>e2?2.5:d>e1?1.55:1}
  this.cost=this.c0.slice();this.P=T.c.map(c=>({x:F.X(c[1]),z:F.Z(c[2])}));for(const p of this.P)this.sea[this.ix(p.x,p.z)]=0,this.cost[this.ix(p.x,p.z)]=1;this.fl=[];this.roads=[];const done=new Set();
  this.P.forEach((p,i)=>{const o=this.P.map((q,j)=>[dist(p,q),j]).filter(q=>q[1]!==i).sort((a,b)=>a[0]-b[0]).slice(0,3);for(const[,j]of o){const k=Math.min(i,j)*99+Math.max(i,j);if(done.has(k))continue;done.add(k);this.roads.push(this.path(p.x,p.z,j))}});
  for(const r of this.roads)for(let i=1;i<r.length;i++){const[a,b]=r[i-1],[c,d]=r[i],L=Math.sqrt((c-a)*(c-a)+(d-b)*(d-b)),k=Math.ceil(L*2);for(let s=0;s<=k;s++){const q=this.ix(a+(c-a)*s/k,b+(d-b)*s/k);if(!this.sea[q]&&!this.road[q]){this.road[q]=1;this.cost[q]=Math.max(.62,this.c0[q]*.62)}}}this.fl=[]}
 at(i,j){return[i+.5-this.n/2,j+.5-this.m/2]}
 ix(x,z){const i=Math.max(0,Math.min(this.n-1,Math.floor(x+this.n/2))),j=Math.max(0,Math.min(this.m-1,Math.floor(z+this.m/2)));return j*this.n+i}
 flow(t){if(this.fl[t])return this.fl[t];const{n,m,cost}=this,N=n*m,D=new Float64Array(N).fill(1e9),nx=new Int32Array(N).fill(-1),s=this.ix(this.P[t].x,this.P[t].z),H=[[0,s]];D[s]=0;
  const push=e=>{let i=H.push(e)-1;while(i){const p=i-1>>1;if(H[p][0]<=e[0])break;H[i]=H[p];i=p}H[i]=e},pop=()=>{const r=H[0],e=H.pop();if(H.length){let i=0;for(;;){let c=i*2+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=e[0])break;H[i]=H[c];i=c}H[i]=e}return r};
  while(H.length){const[d,q]=pop();if(d>D[q])continue;const i=q%n,j=(q-i)/n;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const u=i+a,v=j+b;if(u<0||v<0||u>=n||v>=m)continue;const w=v*n+u,e=d+(a&&b?1.41421356:1)*(cost[q]+cost[w])*.5;if(e<D[w]){D[w]=e;nx[w]=q;push([e,w])}}}
  return this.fl[t]={D,nx}}
 line(a,b){const L=dist({x:a[0],z:a[1]},{x:b[0],z:b[1]}),k=Math.max(1,Math.ceil(L*2));let s=0;for(let i=0;i<k;i++){const f=(i+.5)/k;s+=this.cost[this.ix(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f)]}return s/k*L}
 path(x,z,t){const{nx}=this.flow(t),n=this.n,p=[[x,z]];let q=this.ix(x,z),k=0;while(nx[q]>=0&&k++<500){q=nx[q];p.push(this.at(q%n,(q-q%n)/n))}p[p.length>1?p.length-1:1]=[this.P[t].x,this.P[t].z];
  const o=[p[0]],c=[0];for(let i=1;i<p.length;i++)c.push(c[i-1]+this.line(p[i-1],p[i]));let i=0;while(i<p.length-1){let j=Math.min(p.length-1,i+9);while(j>i+1&&this.line(p[i],p[j])>(c[j]-c[i])*1.03)j--;o.push(p[j]);i=j}return o}
 eta(x,z,t){return this.flow(t).D[this.ix(x,z)]}
}
class War{
 constructor(T,seed,lvl,demo,gr,mode='ffa'){
  this.T=T;this.G=gr;this.F=gr.F;this.lvl=lvl;this.L=LEVELS[lvl];this.demo=demo;this.r=rng(seed);this.t=0;this.k=0;this.ev=[];this.conv=[];this.id=1;this.over=null;
  const NP=this.np=T.big?8:4,Z=v=>Array(NP+1).fill(v);this.mode=mode;this.own=Z(0).map((_,o)=>o);this.tm=this.own.map(o=>!o?0:mode==='team'?(o-1)%2+1:mode==='coop'?(o<=NP/2?1:2):o);this.kill=Z(0);this.took=Z(0);this.CD=this.own.map(()=>[0,20,26]);this.cd=this.CD[1];this.hum=Z(0);this.hum[1]=demo?0:1;this.next=Z(0);this.alive=Z(1);this.alive[0]=0;this.outT=Z(0);this.later=[];this.slave=false;this.log=null;this.history=[];
  const r=this.r;this.c=T.c.map((c,i)=>{const n=(c[3]==='S'?13:c[3]==='T'?8:6)+Math.floor(r()*6),g=[n,0,0,0];if(c[3]==='H'){g[0]=n-4;g[3]=4}if(c[3]==='T'){g[0]=n-3;g[1]=3}return{i,name:c[0],kind:c[3],x:gr.P[i].x,z:gr.P[i].z,big:c[3]==='S',o:0,g,type:c[3]==='H'?2:0,from:0,ct:-9,hold:0,hitAt:0,hitBy:0,dropAt:0}});
  const B=this.c.filter(c=>c.big),best=[B[Math.floor(r()*B.length)]];while(best.length<NP){let m=null,d=-1;for(const c of B.length>best.length&&B.some(b=>!best.includes(b))?B:this.c){if(best.includes(c))continue;const q=Math.min(...best.map(b=>dist(b,c)));if(q>d){d=q;m=c}}best.push(m)}
  const mix=(a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};mix(best);if(mode!=='ffa'){const wide=this.F.w>this.F.h,k=c=>wide?c.x:c.z,s=best.slice().sort((a,b)=>k(a)-k(b)||a.i-b.i),h=[mix(s.slice(0,NP/2)),mix(s.slice(NP/2))];if(r()<.5)h.reverse();for(let o=1;o<=NP;o++)best[o-1]=h[this.tm[o]-1].pop()}
  best.forEach((c,i)=>{c.o=i+1;c.g=[16,4,3,5];c.type=0;c.base=1});for(const c of best){c.kind=c.kind==='K'?'S':c.kind}for(let o=1;o<=NP;o++)this.next[o]=2+r()*2.5;
 }
 foe(a,b){return a!==b&&this.tm[a]!==this.tm[b]}
 cap(c){return KIND[c.kind].cap}
 n(c){return tot(c.g)}
 make(c,t){return UNIT[t].make*(c.kind==='H'&&t===2?1.9:c.kind==='F'&&t===0?1.6:c.kind==='F'&&t===1?1.4:1)}
 rate(c){return KIND[c.kind].rate*this.make(c,c.type)*(this.hum[c.o]?1:this.L.prod)}
 range(u,c){return UNIT[u].r+(c&&c.kind==='T'&&u===1?6:0)}
 // ---- emirler
 send(c,to,pct,mask=15){if(c===to||!c.o||this.over)return 0;const a=c.g.map((v,t)=>mask>>t&1?Math.floor(v*pct+.001):0);if(tot(a)<1)return 0;this.launch(c,to,a,c.o,this.id);return tot(a)}
 launch(c,to,a,o,id){if(this.log)this.log.push(['s',this.k,c.i,to.i,a,o,id]);a.forEach((n,t)=>{if(n<1)return;c.g[t]=Math.max(0,c.g[t]-n);this.conv.push(this.grp(id++,o,t,n,c.x,c.z,to))});this.id=Math.max(this.id,id);this.ev.push({k:'go',o,x:c.x,z:c.z})}
 grp(id,o,t,n,x,z,b){const u={id,o,t,n,x,z,x0:x,z0:z,b,i:1,dx:1,dz:0,st:0,w:0,hit:-9,cd:0};u.p=t===2?[[x,z],[b.x,b.z]]:this.G.path(x,z,b.i);return u}
 move(u,to){if(this.log)this.log.push(['m',this.k,u.id,to.i]);u.x0=u.x;u.z0=u.z;u.b=to;u.i=1;u.w=0;u.p=u.t===2?[[u.x,u.z],[to.x,to.z]]:this.G.path(u.x,u.z,to.i)}
 setType(c,k){if(c.type!==k){c.type=k;c.hold=this.t+2;if(this.log)this.log.push(['t',this.k,c.i,k])}}
 strike(c,o){if(this.hum[o]&&!this.slave&&this.CD[o][1]>0)return false;this.CD[o][1]=CD[1];if(this.log)this.log.push(['j',this.k,c.i,o]);c.hitAt=this.t+1.5;c.hitBy=o;this.ev.push({k:'jet',x:c.x,z:c.z,o});return true}
 drop(c,o){if(this.hum[o]&&!this.slave&&this.CD[o][2]>0)return false;this.CD[o][2]=CD[2];if(this.log)this.log.push(['d',this.k,c.i,o]);c.dropAt=this.t+1.8;this.ev.push({k:'drop',x:c.x,z:c.z,o});return true}
 // ---- adım
 step(){
  if(this.over)return;this.k++;this.t+=DT;const t=this.t;for(const q of this.CD)for(const i of[1,2])q[i]=Math.max(0,q[i]-DT);
  for(const c of this.c){if(c.o){const n=tot(c.g),m=this.cap(c);if(n<m&&!(c.hold>t))c.g[c.type]+=this.rate(c)*DT}
   if(c.hitAt&&t>=c.hitAt){c.hitAt=0;if(this.foe(c.o,c.hitBy)){const f=c.g[3]>=8?.12:.42;let l=0;c.g=c.g.map(v=>{l+=v*f;return v*(1-f)});this.kill[c.hitBy]+=l;this.ev.push({k:'bomb',x:c.x,z:c.z,aa:f<.2})}}
   if(c.dropAt&&t>=c.dropAt){c.dropAt=0;c.g[c.type]+=c.type===2?8:12;this.ev.push({k:'land',x:c.x,z:c.z,o:c.o,n:c.type===2?8:12})}}
  if(this.k%5===0)this.fight(.25);
  for(const u of this.conv)if(u.n>0)this.go(u);
  if(this.conv.some(u=>u.n<=0))this.conv=this.conv.filter(u=>u.n>0);
  if(!this.slave&&this.later.length)this.later=this.later.filter(q=>{if(q[0]>t)return true;if(q[1].o===q[3]&&!this.hum[q[3]])this.send(q[1],q[2],.9,4);return false});
  if(!this.slave)for(let o=1;o<=this.np;o++)if(!this.hum[o]&&this.alive[o]&&t>=this.next[o]){this.next[o]=t+this.L.think*(.7+this.r()*.6);this.think(o)}
  if(this.k%20===0){const s=this.standing();for(const q of s)if(this.alive[q.o]&&!q.cities&&!this.conv.some(u=>u.o===q.o&&(u.t===0||u.t===3))){this.alive[q.o]=0;this.outT[q.o]=t;for(const u of this.conv)if(u.o===q.o)u.n=0;this.ev.push({k:'out',o:q.o})}
   this.history.push(this.c.filter(c=>c.o===1).length/this.c.length);const live=new Set(s.filter(q=>this.alive[q.o]).map(q=>this.tm[q.o]));
   if(!this.slave&&(t>=LIMIT||live.size<2||(!this.demo&&!this.hum.some((h,o)=>h&&this.alive[o])))){if(this.log)this.log.push(['e',this.k]);this.finish()}}
 }
 go(u){const c=u.b,own=c.o&&!this.foe(c.o,u.o),d=dist(u,c),full=tot(c.g)>=.6;u.mv=false;
  if(own){if(d<.5){c.g[u.t]+=u.n;u.n=0;return}}
  else if(u.t===1){if(d<=this.range(1)-1){u.w=0;return}}
  else if(u.t===2){if(d<=2.6){if(full)u.w=0;else{u.w+=DT;if(u.w>7){const h=this.c.filter(q=>q.o===u.o).sort((p,q)=>dist(p,u)-dist(q,u))[0];if(h&&!this.slave)this.move(u,h);else if(!h)u.w=0}}return}}
  else if(d<=1.5){if(!full){this.take(c,u)}return}
  if(u.st>this.t)return; // temas: kara birliği durup çarpışır
  u.mv=true;let s=UNIT[u.t].v*DT;if(u.t!==2)s/=this.G.cost[this.G.ix(u.x,u.z)];
  while(s>0&&u.i<u.p.length){const[px,pz]=u.p[u.i],a=px-u.x,b=pz-u.z,l=Math.sqrt(a*a+b*b);if(l<1e-6){u.i++;continue}u.dx=a/l;u.dz=b/l;if(l<=s){u.x=px;u.z=pz;s-=l;u.i++}else{u.x+=u.dx*s;u.z+=u.dz*s;s=0}}}
 take(c,u){c.from=c.o;c.o=u.o;c.g=[0,0,0,0];c.g[u.t]=u.n;u.n=0;c.ct=this.t;c.type=c.kind==='H'&&!this.hum[u.o]?2:u.t===3?0:u.t;c.hold=this.t+3;this.took[u.o]++;this.ev.push({k:'take',c,o:u.o,from:c.from,x:c.x,z:c.z})}
 fight(dt){const A=this.conv,C=this.c,dm=[];
  // her atıcı, menzilindeki en uygun hedefe ateş eder
  const shoot=(x,z,o,t,n,r,self,dest)=>{let b=null,bs=0;for(const u of A){if(u.n<=0||!this.foe(u.o,o)||!HIT[t][u.t])continue;const d=Math.sqrt((u.x-x)*(u.x-x)+(u.z-z)*(u.z-z));if(d>(t===3&&u.t!==2?2.6:r))continue;const s=HIT[t][u.t]*(t===1&&u.mv?.5:1)*(1.2-d/r*.4);if(s>bs){bs=s;b=u}}
   for(const c of C){if(!this.foe(c.o,o)||!c.o&&c!==dest)continue;const N=tot(c.g);if(N<.05)continue;const d=Math.sqrt((c.x-x)*(c.x-x)+(c.z-z)*(c.z-z));if(d>(t===3?2.6:r))continue;let q=0;for(let i=0;i<4;i++)q+=HIT[t][i]*c.g[i];q/=N;if(t===3&&c.g[2]>1&&d<r)q=Math.max(q,1);const s=q*(c===dest?1.5:.8);if(s>bs){bs=s;b=c}}
   if(!b)return;const p=n*DPS*dt*(t===1?1.35:1);if(b.g){const N=tot(b.g),cov=t===1?1:KIND[b.kind].cov;for(let i=0;i<4;i++)if(b.g[i]>0)dm.push([b,i,p*HIT[t][i]*cov*b.g[i]/N,o])}else dm.push([b,-1,p*HIT[t][b.t]*(t===1&&b.mv?.5:1),o]);
   if(self&&(t===0||t===3)&&!b.g&&b.t!==2&&Math.sqrt((b.x-x)*(b.x-x)+(b.z-z)*(b.z-z))<3)self.st=this.t+.5;
   if((this.k/5+(self?self.id:x*7|0)*3)%(t===1?7:t===3?2:4)<1)this.ev.push({k:'fire',t,x,z,a:self?self.t===2:t===2,X:b.x,Z:b.z,A:b.t===2,o,n})};
  for(const u of A)if(u.n>0)shoot(u.x,u.z,u.o,u.t,u.n,this.range(u.t),u,u.b);
  for(const c of C)for(let t=0;t<4;t++)if(c.g[t]>=.5)shoot(c.x,c.z,c.o,t,c.g[t],this.range(t,c),null,null);
  for(const[b,i,v,o]of dm){if(b.g){const l=Math.min(b.g[i],v);b.g[i]-=l;b.hit=this.t;if(b.o)this.kill[o]+=l;else this.kill[o]+=l*.3}else{const l=Math.min(b.n,v);b.n-=l;b.hit=this.t;this.kill[o]+=l;if(b.n<.5)b.n=0}}}
 standing(){const a=this.own.slice(1).map(o=>{const c=this.c.filter(c=>c.o===o);return{o,cities:c.length,n:c.reduce((s,c)=>s+tot(c.g),0)+this.conv.reduce((s,u)=>s+(u.o===o?u.n:0),0)}});a.sort((p,q)=>q.cities-p.cities||q.n-p.n||this.outT[q.o]-this.outT[p.o]);if(this.mode==='ffa')return a;const C={};for(const q of a){const t=C[this.tm[q.o]]=C[this.tm[q.o]]||[0,0];t[0]+=q.cities;t[1]+=q.n}return a.sort((p,q)=>{const x=C[this.tm[p.o]],y=C[this.tm[q.o]];return x===y?0:y[0]-x[0]||y[1]-x[1]})}
 place(o){const t=[...new Set(this.standing().map(q=>this.tm[q.o]))];return t.indexOf(this.tm[o])+1}
 score(end,o=1){const c=this.c.filter(c=>c.o===o).length,win=end&&this.place(o)===1,all=win&&this.own.every(q=>!q||this.tm[q]===this.tm[o]||!this.alive[q]);return Math.round((c*180+this.kill[o]*3+this.took[o]*40+(win?1500:0)+(all?(LIMIT-this.t)*10+1000:0))*this.L.mul)}
 finish(){const r=this.place(1);this.over={rank:r,score:this.score(true),total:r===1&&this.own.every(q=>!q||this.tm[q]===this.tm[1]||!this.alive[q])}}
 // ---- çevrimiçi eşitleme
 snap(){const f=v=>Math.round(v*100)/100;return{k:this.k,t:this.t,id:this.id,kill:this.kill.map(f),took:this.took,alive:this.alive,out:this.outT,hum:this.hum,cd:this.CD.map(a=>a.map(f)),c:this.c.map(c=>[c.o,c.g.map(f),c.type,f(c.hold),c.hitAt,c.hitBy,c.dropAt]),u:this.conv.map(u=>[u.id,u.o,u.t,f(u.n),u.b.i,f(u.x0),f(u.z0),u.i,f(u.x),f(u.z),f(u.w),f(Math.max(0,u.st-this.t))])}}
 load(s,P){const q=a=>{const r=a.slice();a.forEach((v,o)=>r[P(o)]=v);return r};this.k=s.k;this.t=s.t;this.id=s.id;this.kill=q(s.kill);this.took=q(s.took);this.alive=q(s.alive);this.outT=q(s.out);this.hum=q(s.hum);this.CD=q(s.cd);this.cd=this.CD[1];
  s.c.forEach((v,i)=>{const c=this.c[i],o=P(v[0]);if(!c)return;if(c.o!==o){c.from=c.o;c.o=o;if(s.k)c.ct=s.t}c.g=v[1].slice();c.type=v[2];c.hold=v[3];c.hitAt=v[4];c.hitBy=P(v[5]);c.dropAt=v[6]});
  const M=new Map(this.conv.map(u=>[u.id,u]));this.conv=s.u.map(([id,o,t,n,b,x0,z0,i,x,z,w,st])=>{const B=this.c[b];let u=M.get(id);if(!u||u.b!==B||Math.abs(u.x0-x0)+Math.abs(u.z0-z0)>.05)u=Object.assign(this.grp(id,P(o),t,n,x0,z0,B),u?{y:u.y,vt:u.vt}:{});return Object.assign(u,{o:P(o),n,i,x,z,w,st:st?s.t+st:0})})}
 apply(e,P){const c=this.c[e[0]==='q'?e[4]:e[2]];if(e[0]==='s')this.launch(c,this.c[e[3]],e[4],P(e[5]),e[6]);else if(e[0]==='m'){const u=this.conv.find(u=>u.id===e[2]);if(u)this.move(u,this.c[e[3]])}else if(e[0]==='t')this.setType(c,e[3]);else if(e[0]==='j')this.strike(c,P(e[3]));else if(e[0]==='d')this.drop(c,P(e[3]));else if(e[0]==='h')this.hum[P(e[2])]=0;else if(e[0]==='p')this.hum[P(e[2])]=1;else if(e[0]==='q')this.ev.push({k:'q',o:P(e[2]),i:e[3],c});else if(e[0]==='e')this.finish()}
 bot(o){this.hum[o]=0;this.next[o]=this.t+1;if(this.log)this.log.push(['h',this.k,o])}
 human(o){this.hum[o]=1;if(this.log)this.log.push(['p',this.k,o])}
 word(o,i,ci){if(this.log)this.log.push(['q',this.k,o,i,ci]);this.ev.push({k:'q',o,i,c:this.c[ci]})}
 // ---- bilgisayar komutan. mix: [tank,topçu,heli,hs] isteği (denge testinde sabitlenebilir)
 power(a,b,cov){let p=0,q=0;const A=tot(a)||1e-6,B=tot(b)||1e-6;for(let i=0;i<4;i++)for(let j=0;j<4;j++){p+=a[i]*HIT[i][j]*b[j]/B*(i===1?1.25:cov);q+=b[i]*HIT[i][j]*a[j]/A}return Math.sqrt(p*A)/(Math.sqrt(q*B)||1e-6)}
 think(o){const r=this.r,S=this.L.smart,own=this.c.filter(c=>c.o===o),C=this.c,G=this.G;if(!own.length)return;const sum=(c,f)=>{const g=[0,0,0,0];for(const u of this.conv)if(u.b===c&&f(u))g[u.t]+=u.n;return g};
  // üretim: rakip kuvvete göre karışım
  const foe=[2,0,0,0];for(const c of C)if(c.o&&this.foe(c.o,o))c.g.forEach((v,i)=>foe[i]+=v);for(const u of this.conv)if(this.foe(u.o,o))foe[u.t]+=u.n;const F=tot(foe),w=this.mix&&this.mix[o]||[.42,.16,.08+.4*Math.min(1,(foe[0]+foe[1])/F)*S,.04+.8*foe[2]/F*S],W=tot(w),have=[0,0,0,0];for(const c of own)c.g.forEach((v,i)=>have[i]+=v);for(const u of this.conv)if(u.o===o)have[u.t]+=u.n;const H=tot(have)+1;
  if(r()<.35+S*.6){const c=own[Math.floor(r()*own.length)];let b=0,bs=-9;for(let i=0;i<4;i++){if(!w[i])continue;const s=w[i]/W-have[i]/H+(this.make(c,i)/UNIT[i].make-1)*.15;if(s>bs){bs=s;b=i}}this.setType(c,b)}
  for(const c of own){const e=sum(c,u=>this.foe(u.o,o)&&dist(u,c)<22);if(tot(e)<2)continue;const m=sum(c,u=>!this.foe(u.o,o)),d=c.g.map((v,i)=>v+m[i]);if(this.power(e,d,KIND[c.kind].cov)>.95&&r()<S){const h=own.filter(q=>q!==c&&tot(q.g)>8).sort((p,q)=>G.eta(p.x,p.z,c.i)-G.eta(q.x,q.z,c.i))[0];if(h&&G.eta(h.x,h.z,c.i)<30){this.send(h,c,.6);return}}}
  let best=null,bs=0;for(const t of C){if(!this.foe(t.o,o))continue;const mine=sum(t,u=>!this.foe(u.o,o)),src=own.filter(q=>tot(q.g)>6).sort((p,q)=>G.eta(p.x,p.z,t.i)-G.eta(q.x,q.z,t.i)).slice(0,S>.4?3:1);if(!src.length)continue;const d=G.eta(src[0].x,src[0].z,t.i),def=t.g.slice();if(t.o)def[t.type]+=this.rate(t)*d/2.4;if(this.power(mine,def,KIND[t.kind].cov)>1.3&&mine[0]+mine[3]>2)continue;
   const a=mine.slice(),use=[];let ok=false;for(const q of src){use.push(q);q.g.forEach((v,i)=>a[i]+=v*.85);if(a[0]+a[3]>2&&this.power(a,def,KIND[t.kind].cov)>(S>.4?1.22:1.02)){ok=true;break}}if(!ok)continue;const s=({S:1.7,H:1.25,F:1.25,T:1,K:1}[t.kind]+(t.o?.3:0))/(tot(def)+d*.5+5)*(1+r()*(1.3-S));if(s>bs){bs=s;best={t,use}}}
  if(best)for(const q of best.use){this.send(q,best.t,.85,S>.4?11:15);if(S>.4&&q.g[2]>=2)this.later.push([this.t+Math.max(0,G.eta(q.x,q.z,best.t.i)/UNIT[0].v-dist(q,best.t)/UNIT[2].v),q,best.t,o])}
  else{const full=own.filter(c=>tot(c.g)>this.cap(c)*.8);if(full.length&&own.length>1){const f=full[0],e=C.filter(c=>this.foe(c.o,o)),D=p=>Math.min(...e.map(x=>dist(p,x))),q=own.filter(q=>q!==f).sort((p,q)=>D(p)-D(q))[0];if(q&&tot(q.g)<this.cap(q)*.7)this.send(f,q,.6)}}
  if(this.lvl>1&&this.t>40&&r()<.03*S){const e=C.filter(c=>c.o&&this.foe(c.o,o)&&tot(c.g)>20&&c.g[3]<8).sort((a,b)=>tot(b.g)-tot(a.g))[0];if(e)this.strike(e,o)}}
}
if(typeof module!=='undefined')module.exports={War,Ground,THEATRES,LEVELS,HIT,UNIT,frame,tot};
