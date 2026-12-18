/* Veri + savaş motoru. Sabit adımlı (20 Hz) ve tohumlu: aynı tohum herkese aynı harekâtı verir. */
const THEATRES=[
{id:'anadolu',tr:'Anadolu',en:'Anatolia',b:[25.4,35.6,45.2,42.5],c:[['İstanbul',28.98,41.01,1],['İzmir',27.14,38.42,1],['Ankara',32.86,39.93,1],['Antalya',30.71,36.89],['Adana',35.33,37,1],['Trabzon',39.72,41],['Erzurum',41.27,39.9,1],['Diyarbakır',40.23,37.91],['Van',43.38,38.5],['Samsun',36.33,41.29],['Kayseri',35.49,38.73],['Konya',32.49,37.87],['Gaziantep',37.38,37.06],['Eskişehir',30.52,39.78],['Bursa',29.06,40.0],['Sivas',37.02,39.75],['Edirne',26.56,41.68],['Muğla',28.36,37.22],['Kastamonu',33.78,41.38]]},
{id:'avrupa',tr:'Batı Avrupa',en:'Western Europe',b:[-10.8,36,23,60.6],c:[['London',-.13,51.5,1],['Paris',2.35,48.86,1],['Madrid',-3.7,40.4,1],['Lisboa',-9.14,38.72],['Barcelona',2.17,41.39],['Roma',12.5,41.9,1],['Milano',9.19,45.46],['Berlin',13.4,52.52,1],['Amsterdam',4.9,52.37],['München',11.58,48.14],['Wien',16.37,48.21],['København',12.57,55.68],['Dublin',-6.26,53.35],['Edinburgh',-3.19,55.95],['Oslo',10.75,59.9],['Stockholm',18.07,59.33],['Warszawa',21.01,52.23],['Bordeaux',-.58,44.84],['Sevilla',-5.98,37.39]]},
{id:'akdeniz',tr:'Akdeniz',en:'Mediterranean',b:[-7,29,37.5,46.5],c:[['Atina',23.73,37.98,1],['Roma',12.5,41.9,1],['Tunus',10.18,36.8],['Cezayir',3.06,36.75,1],['İskenderiye',29.92,31.2],['Kahire',31.24,29.6,1],['İstanbul',28.98,41.01,1],['Barselona',2.17,41.39],['Marsilya',5.37,43.3],['Palermo',13.36,38.12],['Trablus',13.19,32.89],['Bingazi',20.07,32.12],['Antalya',30.71,36.89],['İzmir',27.14,38.42],['Heraklion',25.13,35.34],['Dubrovnik',18.09,42.65],['Selanik',22.94,40.64],['Cagliari',9.12,39.22],['Oran',-.64,35.7],['Valencia',-.38,39.47]]},
{id:'kamerika',tr:'Kuzey Amerika',en:'North America',b:[-126,15,-66,53],c:[['New York',-74,40.71,1],['Los Angeles',-118.24,34.05,1],['Chicago',-87.63,41.88,1],['Houston',-95.37,29.76],['Miami',-80.19,25.76],['México',-99.13,19.43,1],['Monterrey',-100.32,25.69],['Denver',-104.99,39.74],['Seattle',-122.33,47.61],['Toronto',-79.38,43.65],['Montréal',-73.57,45.5],['Winnipeg',-97.14,49.9],['Calgary',-114.07,51.05],['Atlanta',-84.39,33.75],['Phoenix',-112.07,33.45],['La Habana',-82.37,23.11],['San Francisco',-122.42,37.77],['Kansas City',-94.58,39.1],['Mérida',-89.6,20.97]]},
{id:'gamerika',tr:'Güney Amerika',en:'South America',b:[-83,-55,-33,13],c:[['Bogotá',-74.07,4.71,1],['Caracas',-66.9,10.48],['Quito',-78.47,-.18],['Lima',-77.04,-12.05,1],['La Paz',-68.15,-16.5],['Santiago',-70.67,-33.45],['Buenos Aires',-58.38,-34.6,1],['Asunción',-57.58,-25.26],['São Paulo',-46.63,-23.55,1],['Brasília',-47.88,-15.79],['Salvador',-38.5,-12.97],['Recife',-34.88,-8.05],['Manaus',-60.02,-3.12],['Belém',-48.5,-1.46],['Cuiabá',-56.1,-15.6],['Porto Alegre',-51.23,-30.03],['Punta Arenas',-70.91,-53.16],['Cayenne',-52.33,4.92],['Bariloche',-71.31,-41.13]]},
{id:'gdasya',tr:'Güneydoğu Asya',en:'Southeast Asia',b:[92,-11,128,24.5],c:[['Bangkok',100.5,13.75,1],['Hanoi',105.85,21.03],['Ho Chi Minh',106.63,10.82],['Singapore',103.82,1.35,1],['Jakarta',106.85,-6.2,1],['Manila',120.98,14.6,1],['Yangon',96.16,16.87],['Medan',98.67,3.59],['Surabaya',112.75,-7.26],['Pontianak',109.33,-.03],['Balikpapan',116.83,-1.27],['Kota Kinabalu',116.07,5.98],['Davao',125.61,7.07],['Makassar',119.43,-5.15],['Da Nang',108.2,16.05],['Palembang',104.76,-2.99],['Cebu',123.9,10.32],['Vientiane',102.6,17.97]]},
{id:'afrika',tr:'Afrika',en:'Africa',b:[-19,-36,52,38],c:[['Cairo',31.24,30.04,1],['Lagos',3.38,6.52,1],['Nairobi',36.82,-1.29,1],['Johannesburg',28.05,-26.2,1],['Cape Town',18.42,-33.92],['Casablanca',-7.59,33.57],['Dakar',-17.47,14.69],['Algiers',3.06,36.75],['Abidjan',-4.01,5.36],['Kinshasa',15.27,-4.44],['Luanda',13.23,-9.6],['Addis Ababa',38.75,9.02],['Dar es Salaam',39.28,-6.79],['Antananarivo',47.51,-18.88],['Harare',31.05,-17.83],["N'Djamena",15.04,12.13],['Bamako',-8,12.65],['Windhoek',17.08,-22.56],['Tripoli',13.19,32.89],['Tamanrasset',5.52,22.79]]},
{id:'dunya',tr:'Dünya',en:'The World',b:[-165,-52,178,70],c:[['New York',-74,40.71,1],['Los Angeles',-118.24,34.05],['México',-99.13,19.43],['Bogotá',-74.07,4.71],['São Paulo',-46.63,-23.55,1],['Buenos Aires',-58.38,-34.6],['London',-.13,51.5,1],['İstanbul',28.98,41.01,1],['Moscow',37.62,55.76],['Cairo',31.24,29],['Lagos',3.38,6.52],['Johannesburg',28.05,-26.2,1],['Nairobi',36.82,-1.29],['Dubai',55.27,25.2],['Mumbai',72.88,19.08],['Beijing',116.4,39.9,1],['Tokyo',139.69,35.68],['Singapore',103.82,1.35],['Sydney',151.21,-33.87,1],['Anchorage',-149.9,61.2],['Novosibirsk',82.93,55.03],['Dakar',-17.47,14.69]]}];
const merc=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360))*180/Math.PI;
function frame(T){const[x0,a,x1,b]=T.b,y0=merc(a),y1=merc(b),w=x1-x0,h=y1-y0,k=Math.min(100/w,74/h),cx=(x0+x1)/2,cy=(y0+y1)/2;return{k,w:w*k,h:h*k,X:l=>(l-cx)*k,Z:l=>-(merc(Math.max(-84,Math.min(84,l)))-cy)*k}}
function rng(s){s=s>>>0||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* 0 tank, 1 ZMA, 2 helikopter — tank > ZMA > helikopter > tank */
const UNIT=[{v:1.9,sea:.62,city:1.2},{v:2.6,sea:.7,city:1},{v:3.5,sea:1,city:.85}],BEATS=[1,2,0],COUNTER=[2,0,1];
const edge=(a,b)=>BEATS[a]===b?1.5:1;
const LEVELS=[{think:3.6,prod:.72,smart:.15,mul:1},{think:2.4,prod:.88,smart:.5,mul:1.5},{think:1.6,prod:1,smart:.85,mul:2.2},{think:1.05,prod:1.14,smart:1,mul:3}];
const LIMIT=240,DT=.05;
class War{
 constructor(T,seed,lvl,demo){
  this.T=T;this.F=frame(T);this.lvl=lvl;this.L=LEVELS[lvl];this.demo=demo;this.r=rng(seed);this.t=0;this.ev=[];this.conv=[];this.id=1;this.over=null;this.mask=null;
  this.kill=[0,0,0,0,0];this.took=[0,0,0,0,0];this.CD=[0,1,2,3,4].map(()=>[0,18,24]);this.cd=this.CD[1];this.hum=[0,demo?0:1,0,0,0];this.slave=false;this.log=null;this.k=0;this.outT=[0,0,0,0,0];this.next=[0,0,0,0,0];this.alive=[0,1,1,1,1];this.history=[];
  const r=this.r;this.c=T.c.map((c,i)=>({i,name:c[0],x:this.F.X(c[1]),z:this.F.Z(c[2]),big:!!c[3],o:0,n:(c[3]?14:6)+Math.floor(r()*9),type:Math.floor(r()*3),from:0,ct:-9,hit:-9}));
  // üsler: birbirine en uzak dört büyük şehir; yer dağıtımı tohumdan
  const B=this.c.filter(c=>c.big),best=[B[Math.floor(r()*B.length)]];while(best.length<4){let m=null,d=-1;for(const c of B.length>3?B:this.c){if(best.includes(c))continue;const q=Math.min(...best.map(b=>Math.hypot(b.x-c.x,b.z-c.z)));if(q>d){d=q;m=c}}best.push(m)}
  for(let i=3;i>0;i--){const j=Math.floor(r()*(i+1));[best[i],best[j]]=[best[j],best[i]]}
  best.forEach((c,i)=>{c.o=i+1;c.n=26;c.type=i%3;c.base=1});this.c[best[0].i].type=0;
  for(let o=1;o<5;o++)this.next[o]=2+r()*2.5;
 }
 cap(c){return c.big?70:45}
 rate(c){return(c.big?1.35:.8)*(this.hum[c.o]?1:this.L.prod)}
 sea(x,z){const m=this.mask;if(!m)return false;const i=Math.floor((x/m.w+.5)*m.n),j=Math.floor((z/m.h+.5)*m.m);return i>=0&&j>=0&&i<m.n&&j<m.m?!m.d[j*m.n+i]:true}
 send(c,to,pct){if(c===to||!c.o)return 0;const n=Math.floor(c.n*pct);if(n<2)return 0;this.launch(c,to,n,c.o,c.type,this.id);return n}
 launch(c,to,n,o,type,id){this.id=Math.max(this.id,id+1);c.n-=n;if(this.log)this.log.push(['s',this.k,c.i,to.i,n,o,type,id]);const d=Math.hypot(to.x-c.x,to.z-c.z);this.conv.push({id,o,type,n,n0:n,a:c,b:to,x:c.x,z:c.z,dx:(to.x-c.x)/d,dz:(to.z-c.z)/d,d,s:0,sea:false,born:this.t});this.ev.push({k:'go',o,x:c.x,z:c.z,type})}
 setType(c,k){if(c.type!==k){c.type=k;c.hold=this.t+2.5;if(this.log)this.log.push(['t',this.k,c.i,k])}}
 strike(c,o){if(this.hum[o]&&!this.slave){if(this.CD[o][1]>0)return false}this.CD[o][1]=32;if(this.log)this.log.push(['j',this.k,c.i,o]);c.hitAt=this.t+1.5;c.hitBy=o;this.ev.push({k:'jet',x:c.x,z:c.z,o});return true}
 drop(c,o){if(this.hum[o]&&!this.slave){if(this.CD[o][2]>0)return false}this.CD[o][2]=38;if(this.log)this.log.push(['d',this.k,c.i,o]);c.dropAt=this.t+1.8;this.ev.push({k:'drop',x:c.x,z:c.z,o});return true}
 step(){
  if(this.over)return;this.k++;this.t+=DT;const t=this.t;for(const q of this.CD)for(const i of[1,2])q[i]=Math.max(0,q[i]-DT);
  for(const c of this.c){if(c.o&&!(c.hold>t)){const m=this.cap(c);if(c.n<m)c.n=Math.min(m,c.n+this.rate(c)*DT);else c.n=Math.max(m,c.n-1.5*DT)}
   if(c.hitAt&&t>=c.hitAt){c.hitAt=0;if(c.o!==c.hitBy){const l=Math.max(Math.min(c.n,6),c.n*.45);c.n-=l;this.kill[c.hitBy]+=l;this.ev.push({k:'bomb',x:c.x,z:c.z})}}
   if(c.dropAt&&t>=c.dropAt){c.dropAt=0;c.n+=14;this.ev.push({k:'land',x:c.x,z:c.z,o:c.o})}}
  for(const u of this.conv){const U=UNIT[u.type];u.sea=u.type<2&&this.sea(u.x,u.z);u.s+=U.v*(u.sea?U.sea:1)*DT;u.x=u.a.x+u.dx*u.s;u.z=u.a.z+u.dz*u.s}
  const L=this.conv;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.o===b.o||a.n<=0||b.n<=0||Math.abs(a.x-b.x)+Math.abs(a.z-b.z)>1.9)continue;
   const p=a.n*edge(a.type,b.type),q=b.n*edge(b.type,a.type),x=(a.x+b.x)/2,z=(a.z+b.z)/2;this.ev.push({k:'clash',x,z});
   if(p>=q){const left=(p-q)/edge(a.type,b.type);this.kill[a.o]+=b.n;this.kill[b.o]+=a.n-left;a.n=left;b.n=0}else{const left=(q-p)/edge(b.type,a.type);this.kill[b.o]+=a.n;this.kill[a.o]+=b.n-left;b.n=left;a.n=0}if(a.n<1)a.n=0;if(b.n<1)b.n=0}
  for(const u of L)if(u.n>0&&u.s>=u.d){const c=u.b;if(c.o===u.o){c.n+=u.n;u.n=0;continue}
   const m=UNIT[u.type].city*edge(u.type,c.type)/edge(c.type,u.type),p=u.n*m,d=c.n;
   if(p>d){const left=Math.max(1,(p-d)/m);if(c.o)this.kill[u.o]+=d;this.kill[c.o]+=u.n-left;c.from=c.o;c.o=u.o;c.n=left;c.type=u.type;c.ct=t;this.took[u.o]++;this.ev.push({k:'take',c,o:u.o,from:c.from,x:c.x,z:c.z})}
   else{c.n-=p;c.hit=t;if(c.o)this.kill[u.o]+=p;this.kill[c.o]+=u.n;this.ev.push({k:'boom',x:c.x,z:c.z})}u.n=0}
  if(L.some(u=>u.n<=0))this.conv=L.filter(u=>u.n>0);
  if(!this.slave)for(let o=1;o<5;o++)if(!this.hum[o]&&this.alive[o]&&t>=this.next[o]){this.next[o]=t+this.L.think*(.7+this.r()*.6);this.think(o)}
  if(Math.round(t/DT)%20===0){const s=this.standing();for(const q of s)if(this.alive[q.o]&&!q.cities&&!this.conv.some(u=>u.o===q.o)){this.alive[q.o]=0;this.outT[q.o]=t;this.ev.push({k:'out',o:q.o})}
   this.history.push(this.share(1));const live=s.filter(q=>this.alive[q.o]);
   if(!this.slave&&(t>=LIMIT||live.length<2||(!this.demo&&!this.hum.some((h,o)=>h&&this.alive[o])))){if(this.log)this.log.push(['e',this.k]);this.finish()}}
 }
 share(o){return this.c.filter(c=>c.o===o).length/this.c.length}
 standing(){const a=[1,2,3,4].map(o=>{const c=this.c.filter(c=>c.o===o);return{o,cities:c.length,n:c.reduce((s,c)=>s+c.n,0)+this.conv.reduce((s,u)=>s+(u.o===o?u.n:0),0)}});return a.sort((p,q)=>q.cities-p.cities||q.n-p.n||this.outT[q.o]-this.outT[p.o])}
 score(end,o=1){const c=this.c.filter(c=>c.o===o).length,win=end&&this.standing()[0].o===o,all=win&&this.standing().slice(1).every(q=>!this.alive[q.o]);return Math.round((c*150+this.kill[o]*2+this.took[o]*25+(win?1500:0)+(all?(LIMIT-this.t)*12+1000:0))*this.L.mul)}
 finish(){const s=this.standing();this.over={rank:s.findIndex(q=>q.o===1)+1,score:this.score(true),total:s.slice(1).every(q=>!this.alive[q.o])&&s[0].o===1}}
 // ---- çevrimiçi: kurucu tam durumu ve komut kaydını yollar, diğerleri aynı motoru bu kayıtla yürütür
 snap(){const f=v=>Math.round(v*100)/100;return{k:this.k,t:this.t,id:this.id,kill:this.kill.map(f),took:this.took,alive:this.alive,out:this.outT,hum:this.hum,cd:this.CD.map(a=>a.map(f)),c:this.c.map(c=>[c.o,f(c.n),c.type,f(c.hold||0),c.hitAt||0,c.hitBy||0,c.dropAt||0]),u:this.conv.map(u=>[u.id,u.o,u.type,f(u.n),u.a.i,u.b.i,f(u.s)])}}
 load(s,P){const q=a=>{const r=a.slice();a.forEach((v,o)=>r[P(o)]=v);return r};this.k=s.k;this.t=s.t;this.id=s.id;this.kill=q(s.kill);this.took=q(s.took);this.alive=q(s.alive);this.outT=q(s.out);this.hum=q(s.hum);this.CD=q(s.cd);this.cd=this.CD[1];
  s.c.forEach((v,i)=>{const c=this.c[i],o=P(v[0]);if(!c)return;if(c.o!==o){c.from=c.o;c.o=o;if(s.k)c.ct=s.t}[,c.n,c.type,c.hold,c.hitAt,c.hitBy,c.dropAt]=v;c.hitBy=P(c.hitBy)});
  const M=new Map(this.conv.map(u=>[u.id,u]));this.conv=s.u.map(([id,o,type,n,a,b,S])=>{const A=this.c[a],B=this.c[b],d=Math.hypot(B.x-A.x,B.z-A.z),u=M.get(id)||{id,n0:n,born:s.t,sea:false};return Object.assign(u,{o:P(o),type,n,a:A,b:B,d,dx:(B.x-A.x)/d,dz:(B.z-A.z)/d,s:S,x:A.x+(B.x-A.x)/d*S,z:A.z+(B.z-A.z)/d*S})})}
 apply(e,P){const c=this.c[e[2]];if(e[0]==='s')this.launch(c,this.c[e[3]],e[4],P(e[5]),e[6],e[7]);else if(e[0]==='t')this.setType(c,e[3]);else if(e[0]==='j')this.strike(c,P(e[3]));else if(e[0]==='d')this.drop(c,P(e[3]));else if(e[0]==='h')this.hum[P(e[2])]=0;else if(e[0]==='e')this.finish()}
 bot(o){this.hum[o]=0;this.next[o]=this.t+1;if(this.log)this.log.push(['h',this.k,o])}
 think(o){
  const r=this.r,S=this.L.smart,own=this.c.filter(c=>c.o===o);if(!own.length)return;const D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),inc=(c,f)=>this.conv.reduce((s,u)=>s+(u.b===c&&f(u)?u.n:0),0);
  for(const c of own){const e=inc(c,u=>u.o!==o),m=inc(c,u=>u.o===o);if(e>c.n+m&&r()<S){const h=own.filter(q=>q!==c&&q.n>8).sort((p,q)=>D(p,c)-D(q,c))[0];if(h&&D(h,c)<26){this.send(h,c,.6);return}}}
  let best=null,bs=0;for(const t of this.c){if(t.o===o)continue;const mine=inc(t,u=>u.o===o);const src=own.filter(q=>q.n>5).sort((p,q)=>D(p,t)-D(q,t)).slice(0,S>.4?3:1);if(!src.length)continue;const d=D(src[0],t),need=(t.n+(t.o?this.rate(t)*d/2.4:0))*1.12+2-mine;if(need<=0)continue;let have=0,use=[];for(const q of src){use.push(q);have+=q.n*.85;if(have>need)break}if(have<need*(S>.4?1:.8))continue;const s=((t.big?1.7:1)+(t.o?.35:0))/(need+d*.45+5)*(1+r()*(1.3-S));if(s>bs){bs=s;best={t,use}}}
  if(best){const k=COUNTER[best.t.type];for(const q of best.use){if(r()<S*.7&&q.type!==k)this.setType(q,k);this.send(q,best.t,.85)}}
  else{const full=own.filter(c=>c.n>this.cap(c)*.8);if(full.length&&own.length>1){const f=full[0],e=this.c.filter(c=>c.o!==o),fr=own.filter(q=>q!==f).sort((p,q)=>Math.min(...e.map(x=>D(p,x)))-Math.min(...e.map(x=>D(q,x))))[0];if(fr&&fr.n<this.cap(fr)*.7)this.send(f,fr,.6)}}
  if(this.lvl>1&&this.t>30&&r()<.035*this.L.smart){const e=this.c.filter(c=>c.o&&c.o!==o&&c.n>22).sort((a,b)=>b.n-a.n)[0];if(e)this.strike(e,o)}
 }
}
if(typeof module!=='undefined')module.exports={War,THEATRES,LEVELS};
