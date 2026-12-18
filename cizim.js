/* WebGL2 çizimi: gerçek harita düzlemi + GLB modelleri + gölgeler */
const ATLAS='https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json/+esm';
let WORLD=null;
async function loadWorld(){const m=await import(ATLAS),t=m.default&&m.default.arcs?m.default:m,{scale:s,translate:o}=t.transform;
 const arcs=t.arcs.map(a=>{let x=0,y=0;const f=new Float32Array(a.length*2);a.forEach((p,i)=>{x+=p[0];y+=p[1];f[i*2]=x*s[0]+o[0];f[i*2+1]=y*s[1]+o[1]});return f});
 WORLD={arcs,polys:t.objects.countries.geometries.flatMap(g=>g.type==='Polygon'?[g.arcs]:g.type==='MultiPolygon'?g.arcs:[])}}
function tracePolys(ctx,X,Y){ctx.beginPath();for(const poly of WORLD.polys)for(const ring of poly){const p=[];let off=0,px=null,cross=0,lo=9e9,hi=-9e9;
 for(const k of ring){const a=WORLD.arcs[k<0?~k:k],n=a.length/2;for(let i=p.length?1:0;i<n;i++){const j=k<0?n-1-i:i;let x=a[j*2];if(px!==null&&Math.abs(x-px)>180){off+=x<px?360:-360;cross=1}px=x;x+=off;p.push(x,a[j*2+1]);if(x<lo)lo=x;if(x>hi)hi=x}}
 if(p[1]<-60&&hi-lo>300)continue; // Antarktika
 for(const s of cross?[0,lo<-180?360:-360]:[0]){for(let i=0;i<p.length;i+=2)i?ctx.lineTo(X(p[i]+s),Y(p[i+1])):ctx.moveTo(X(p[0]+s),Y(p[1]));ctx.closePath()}}}
const VS=`#version 300 es
precision highp float;layout(location=0)in vec4 p;layout(location=1)in vec3 n;layout(location=2)in vec4 c;layout(location=3)in vec4 i0;layout(location=4)in vec3 i1;layout(location=5)in vec4 i2;
uniform mat4 VP;uniform float S,T,shadow;uniform vec3 piv;out vec3 N,C;out float F;
void main(){vec3 q=p.xyz/32767.*S,m=n;if(p.w>.5){float a=T*22.;mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a));q.xz=r*(q.xz-piv.xz)+piv.xz;}
float b=i1.z;mat2 B=mat2(cos(b),sin(b),-sin(b),cos(b));q.yz=B*q.yz;m.yz=B*m.yz;
mat2 R=mat2(i1.x,i1.y,-i1.y,i1.x);q.xz=R*q.xz;m.xz=R*m.xz;q=q*i0.w+i0.xyz;
if(shadow>.5){q=vec3(q.x+q.y*.45,.03,q.z+q.y*.28);}
N=m;C=mix(c.rgb,i2.rgb*(.46+.40*c.a)+.03,step(.1,c.a)*i2.a*.88);F=0.;gl_Position=VP*vec4(q,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 N,C;uniform float shadow;out vec4 o;void main(){if(shadow>.5){o=vec4(.02,.10,.12,.34);return;}vec3 n=normalize(N);float d=max(dot(n,normalize(vec3(-.45,.8,.45))),0.),h=.5+.5*n.y;o=vec4(C*(.42+.30*h+.62*d)+pow(d,14.)*.10,1.);}`;
const MV=`#version 300 es
precision highp float;layout(location=0)in vec2 p;uniform mat4 VP;uniform vec2 E;out vec2 w;void main(){w=p*E;gl_Position=VP*vec4(w.x,0.,w.y,1.);}`;
const MF=`#version 300 es
precision highp float;in vec2 w;uniform sampler2D M;uniform vec2 Z,D;uniform float T,px;uniform int nc;uniform vec4 C[24];uniform vec4 Q[24];uniform vec3 P[5];out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.27+ns(p*4.3+3.)*.15+ns(p*8.7)*.08;}
void main(){vec2 uv=w/Z+.5;vec4 m=texture(M,uv);float L=smoothstep(.35,.65,m.r);
float e=.9;float bx=texture(M,uv+vec2(e,0.)/Z).b-texture(M,uv-vec2(e,0.)/Z).b,by=texture(M,uv+vec2(0.,e)/Z).b-texture(M,uv-vec2(0.,e)/Z).b;
float sh=m.b;vec3 sea=mix(vec3(.055,.335,.40),vec3(.22,.60,.62),smoothstep(.0,.55,sh));
float wv=sin(sh*46.-T*.7)*.5+.5;sea+=.05*smoothstep(.82,1.,wv)*smoothstep(.02,.2,sh);sea+=.03*(ns(w*1.4+T*.12)-.5);
float d0=1e9,d1=1e9;int a=0,b=0;for(int i=0;i<nc;i++){float d=distance(w,C[i].xy)+.5*(ns(w*.9+float(i))-.5);if(d<d0){d1=d0;b=a;d0=d;a=i;}else if(d<d1){d1=d;b=i;}}
int ow=int(C[a].z),pr=int(Q[a].x);float rr=Q[a].y;if(rr<40.&&d0>rr)ow=pr;int ob=int(C[b].z);
float f=fb(w*.42),f2=fb(w*.42+vec2(.12,-.10));vec3 land=mix(vec3(.80,.74,.55),vec3(.62,.64,.42),smoothstep(.35,.7,f));land*=1.+(f-f2)*2.6;land+=(h2(floor(w*9.))-.5)*.012;
if(ow>0){vec3 t=P[ow];land=mix(land,t*(.80+.55*(f-f2)*2.+.12*f),.60);}
float ring=1.-smoothstep(0.,.55,abs(d0-rr));if(rr<40.)land+=ring*.35;
if(ow!=ob){float q=1.-smoothstep(.10,.10+px*1.6,(d1-d0)*.5);land=mix(land,vec3(.98,.97,.90),q*.75);}
land=mix(land,land*.62,m.g*.55);land*=1.+(-bx*.9+by*.9)*.55;
vec3 c=mix(sea,land,L);float cst=smoothstep(.15,.5,m.r)*(1.-smoothstep(.5,.85,m.r));c=mix(c,vec3(.96,.94,.82),cst*.75);
float dr=texture(M,uv+vec2(.28,-.28)/Z).r;c=mix(c,c*.62,(1.-L)*smoothstep(.4,.7,dr));
vec2 k=abs(w)/D;float v=smoothstep(.96,1.5,max(k.x,k.y));c=mix(c,vec3(.045,.27,.33),v*(.6+.4*(1.-L)));o=vec4(c,1.);}`;
class View{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)throw new Error('webgl2');
  this.cam={x:0,z:0,d:110,p:.92};this.goal={x:0,z:0,d:110,p:.92};this.phone=Math.min(innerWidth,innerHeight)<560;this.simple=this.phone;this.VP=new Float32Array(16);this.build()}
 prog(v,f){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())throw new Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name.replace('[0]','');u[n]=g.getUniformLocation(p,n)}return{p,u}}
 build(){const g=this.g;this.P=this.prog(VS,FS);this.M=this.prog(MV,MF);const raw=Uint8Array.from(atob(MODEL_DATA),c=>c.charCodeAt(0));this.mod={};this.ib=g.createBuffer();
  for(const[k,m]of Object.entries(MODEL_META)){const a=g.createVertexArray();g.bindVertexArray(a);const v=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,v);g.bufferData(g.ARRAY_BUFFER,raw.subarray(m.v,m.v+m.nv*16),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.SHORT,false,16,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.BYTE,true,16,8);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,4,g.UNSIGNED_BYTE,true,16,12);
   const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,raw.subarray(m.i,m.i+m.ni*2),g.STATIC_DRAW);g.bindBuffer(g.ARRAY_BUFFER,this.ib);for(const[l,n,o]of[[3,4,0],[4,3,16],[5,4,28]]){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,44,o);g.vertexAttribDivisor(l,1)}this.mod[k]={a,...m,list:[]}}
  g.bindVertexArray(null);this.qa=g.createVertexArray();g.bindVertexArray(this.qa);const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,-1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindVertexArray(null);this.tex=g.createTexture();g.enable(g.DEPTH_TEST);g.clearColor(.045,.27,.33,1)}
 map(F){ // harita dokusu + deniz/kara maskesi
  const g=this.g,w=F.w*1.5,h=F.h*1.5,W=this.phone?2048:3072,H=Math.min(g.getParameter(g.MAX_TEXTURE_SIZE),Math.round(W*h/w)),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');const X=l=>(F.X(l)/w+.5)*W,Y=l=>(F.Z(l)/h+.5)*H;c.fillStyle='#000';c.fillRect(0,0,W,H);
  tracePolys(c,X,Y);const path=f=>{c.fillStyle=f;c.fill('evenodd')};path('#f00');c.globalCompositeOperation='lighter';c.lineWidth=1;c.strokeStyle='#f00';c.stroke();c.strokeStyle='#0f0';c.lineWidth=W/1500;c.stroke();
  const s=document.createElement('canvas');s.width=150;s.height=Math.round(150*h/w);const k=s.getContext('2d');k.fillStyle='#000';k.fillRect(0,0,s.width,s.height);tracePolys(k,l=>(F.X(l)/w+.5)*s.width,l=>(F.Z(l)/h+.5)*s.height);k.fillStyle='#00f';k.fill('evenodd');const t=document.createElement('canvas');t.width=s.width;t.height=s.height;const q=t.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,t.width,t.height);q.globalCompositeOperation='lighter';q.globalAlpha=1/25;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)q.drawImage(s,i,j);
  c.imageSmoothingQuality='high';c.drawImage(t,0,0,W,H);
  g.bindTexture(g.TEXTURE_2D,this.tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cv);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  const n=320,m=Math.round(n*h/w),z=document.createElement('canvas');z.width=n;z.height=m;const y=z.getContext('2d',{willReadFrequently:true});tracePolys(y,l=>(F.X(l)/w+.5)*n,l=>(F.Z(l)/h+.5)*m);y.fillStyle='#fff';y.fill('evenodd');const D=y.getImageData(0,0,n,m).data,d=new Uint8Array(n*m);for(let i=0;i<d.length;i++)d[i]=D[i*4+3]>110?1:0;this.Z=[w,h];this.F=F;return{n,m,w,h,d}}
 fit(x,z,k=1){const a=this.cv.width/this.cv.height,t=Math.tan(.3),F=this.F,dw=F.w*.5/(t*a),dh=F.h*.5/t*.92;let d=Math.max(dw,dh)*1.10;if(a<.8)d=Math.min(d,dh*1.75);this.dmax=Math.max(dw,dh)*1.3;Object.assign(this.goal,{x:x||0,z:z||0,d:d*k})}
 clampCam(){const G=this.goal,F=this.F;if(!F)return;G.d=Math.max(22,Math.min(this.dmax||160,G.d));G.x=Math.max(-F.w/2,Math.min(F.w/2,G.x));G.z=Math.max(-F.h/2,Math.min(F.h/2,G.z))}
 camera(dt){this.clampCam();const C=this.cam,G=this.goal,k=1-Math.exp(-dt*8);for(const q in C)C[q]+=(G[q]-C[q])*k;const a=this.cv.width/this.cv.height,t=Math.tan(.3),n=1,f=600,s=Math.sin(C.p),c=Math.cos(C.p),ex=C.x,ey=s*C.d,ez=C.z+c*C.d;this.eye=[ex,ey,ez];
  // ileri=(0,-s,-c) sağ=(1,0,0) yukarı=(0,c,-s)
  const A=1/(t*a),B=1/t,zz=-(f+n)/(f-n),zw=-2*f*n/(f-n),tx=-ex,ty=-(c*ey-s*ez),tz=-(s*ey+c*ez);const V=this.VP;V.set([A,0,0,0, 0,B*c,zz*s,-s, 0,-B*s,zz*c,-c, A*tx,B*ty,zz*tz+zw,-tz])}
 project(x,y,z){const V=this.VP,w=V[3]*x+V[7]*y+V[11]*z+V[15];return[(.5+.5*(V[0]*x+V[4]*y+V[8]*z+V[12])/w)*this.cw,(.5-.5*(V[1]*x+V[5]*y+V[9]*z+V[13])/w)*this.ch]}
 ground(px,py){const a=this.cw/this.ch,t=Math.tan(.3),u=(px/this.cw*2-1)*t*a,v=(1-py/this.ch*2)*t,s=Math.sin(this.cam.p),c=Math.cos(this.cam.p),dy=-s+v*c,dz=-c-v*s,k=-this.eye[1]/Math.min(dy,-.02);return[this.eye[0]+u*k,this.eye[2]+dz*k]}
 put(m,x,y,z,s,cx,cz,bank,t,amt=1){this.mod[m].list.push(x,y,z,s,cx,cz,bank,t[0],t[1],t[2],amt)}
 draw(cities,pal,T){const g=this.g;g.viewport(0,0,this.cv.width,this.cv.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);const M=this.M;g.useProgram(M.p);g.uniformMatrix4fv(M.u.VP,false,this.VP);g.uniform2f(M.u.E,400,400);g.uniform2f(M.u.Z,...this.Z);g.uniform2f(M.u.D,this.Z[0]/3,this.Z[1]/3);g.uniform1f(M.u.T,T);g.uniform1f(M.u.px,this.cam.d*.62/this.ch);g.uniform1i(M.u.nc,cities.length);const a=new Float32Array(96),b=new Float32Array(96);cities.forEach((c,i)=>{a.set([c.x,c.z,c.o,0],i*4);b.set([c.from,c.rr,0,0],i*4)});g.uniform4fv(M.u.C,a);g.uniform4fv(M.u.Q,b);g.uniform3fv(M.u.P,pal.flat());g.bindTexture(g.TEXTURE_2D,this.tex);g.depthMask(false);g.bindVertexArray(this.qa);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.depthMask(true);
  const P=this.P;g.useProgram(P.p);g.uniformMatrix4fv(P.u.VP,false,this.VP);g.uniform1f(P.u.T,T);for(const sh of[1,0]){g.uniform1f(P.u.shadow,sh);if(sh){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.depthFunc(g.LESS)}else{g.disable(g.BLEND);g.depthFunc(g.LEQUAL)}
   for(const k in this.mod){const m=this.mod[k];if(!m.list.length)continue;g.bindVertexArray(m.a);g.bindBuffer(g.ARRAY_BUFFER,this.ib);g.bufferData(g.ARRAY_BUFFER,new Float32Array(m.list),g.DYNAMIC_DRAW);g.uniform1f(P.u.S,m.scale);g.uniform3fv(P.u.piv,m.pivot);g.drawElementsInstanced(g.TRIANGLES,m.ni,g.UNSIGNED_SHORT,0,m.list.length/11);if(!sh)m.list.length=0}}
  g.bindVertexArray(null)}
}
