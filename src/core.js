/* shared: small maths, the point swarm, and the shapes it can become */
const T=window.THREE,$=s=>document.querySelector(s),TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},gau=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(TAU*rnd());
const fr1=v=>v-Math.floor(v),h3=(x,y,z)=>{x=fr1(x*.1031);y=fr1(y*.1031);z=fr1(z*.1031);const d=x*(z+31.32)+y*(y+31.32)+z*(x+31.32);return fr1((x+d+y+d)*(z+d))*2-1};
function n3(x,y,z){const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);x-=a;y-=b;z-=c;const u=x*x*(3-2*x),v=y*y*(3-2*y),w=z*z*(3-2*z),L=(i,j)=>mix(h3(a,b+i,c+j),h3(a+1,b+i,c+j),u);return mix(mix(L(0,0),L(1,0),v),mix(L(0,1),L(1,1),v),w)}
const small=()=>innerWidth<=760,N=innerWidth<=760?15000:26000;
const spec=t=>[.55+.45*Math.cos(TAU*(t+.02)),.5+.42*Math.cos(TAU*(t+.36)),.62+.38*Math.cos(TAU*(t+.68))];
const lossF=(x,y)=>.055*(x*x+y*y)-1.15*Math.exp(-((x-1.25)**2+(y+.85)**2)/.75)-.75*Math.exp(-((x+1.35)**2+(y-.75)**2)/.6)+.75*Math.exp(-((x+.2)**2+(y+.1)**2)/.5)+.09*Math.sin(x*2.3)*Math.cos(y*2.1);
const heat=v=>{v=clamp(v);const s=[[.16,.25,1],[.1,.75,.95],[.35,.95,.5],[1,.85,.2],[1,.28,.2]],k=Math.min(3,Math.floor(v*4)),f=v*4-k;return s[k].map((c,i)=>mix(c,s[k+1][i],f))};
/* every shape returns N points and N colours (4th value marks a movable half) */
const shape=fn=>{const p=new Float32Array(N*3),c=new Float32Array(N*4);for(let i=0;i<N;i++){const r=fn(i,i/N);p.set(r[0],i*3);c.set(r[1],i*4);c[i*4+3]=r[2]||0}return{p,c}};
const ball3=r=>{const u=rnd()*2-1,a=rnd()*TAU,s=Math.sqrt(1-u*u);return[s*Math.cos(a)*r,u*r,s*Math.sin(a)*r]};
const S={
 surface(){const g=Math.floor(Math.sqrt(N));return shape(i=>{const a=i%g,b=Math.floor(i/g)%g;let x=a/(g-1)*5.6-2.8,y=b/(g-1)*5.6-2.8;const h=lossF(x,y);return[[x,h*1.35,y],heat((h+1)/1.75)]})},
 text(lines,hot){const c=document.createElement('canvas');c.width=1000;c.height=lines.length*150;const g=c.getContext('2d'),pts=[];g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';lines.forEach((l,i)=>{let s=i==hot?128:84;g.font=`700 ${s}px "Schibsted Grotesk","Hanken Grotesk",Arial,sans-serif`;while(g.measureText(l).width>980)g.font=`700 ${--s}px "Schibsted Grotesk","Hanken Grotesk",Arial,sans-serif`;g.fillText(l,500,75+i*150)});
  const d=g.getImageData(0,0,c.width,c.height).data;for(let y=0;y<c.height;y+=2)for(let x=0;x<1000;x+=2)if(d[(y*1000+x)*4+3]>120)pts.push([x,y]);
  return shape(()=>{const [x,y]=pts[Math.floor(rnd()*pts.length)],k=Math.floor(y/150)==hot;return[[(x-500)/170+rnd()*.012,(c.height/2-y)/170+rnd()*.012,(rnd()-.5)*(k?.16:.05)],k?[1,.24,.2]:[.62,.62,.66]]})},
 cells(){const C=[[0,0,0,1.25,1],[-2.1,.9,-.5,.85],[1.95,1.15,-.3,.9],[-1.6,-1.35,.2,.8],[1.75,-1.25,.3,.85],[.1,2.1,-.8,.7],[-.1,-2.2,-.6,.7],[3,-.1,-1,.65],[-3,-.4,-1,.65]];
  return shape(i=>{const q=C[i%4==0?0:i%C.length],n=rnd()<(q[4]?.62:.42);let d=ball3(1);const w=1+.13*n3(d[0]*2+q[0],d[1]*2+q[1],d[2]*2),r=n?q[3]*(q[4]?.8:.5)*w*Math.cbrt(rnd()*.5+.5):q[3]*w;const v=d.map((k,j)=>k*r+q[j]);const l=.55+.45*(d[1]*.6+d[2]*.4+.3);return[v,n?(q[4]?[1*l,.16*l,.32*l]:[.45*l,.3*l,1*l]):(q[4]?[1,.55,.62]:[.55,.55,.85])]})},
 clouds(){const P=[];for(let i=0;i<9;i++)P.push([Math.cos(i*2.4)*(.5+i*.24),Math.sin(i*2.4)*(.4+i*.2),gau()*.5]);S.words=P;return shape(i=>{const q=P[i%9],e=i&1,s=.16+.03*(i%9);return[[q[0]+gau()*s,q[1]+gau()*s,q[2]+gau()*s],e?[1,.55,.12]:[.25,.65,1],e]})},
 net(){const L=[5,8,8,5,2],pos=L.map((n,l)=>Array.from({length:n},(_,i)=>[(l-2)*1.45,(i-(n-1)/2)*(l==4?1.1:.62),Math.sin(i*1.7+l)*.35]));const E=[];for(let l=0;l<4;l++)for(const a of pos[l])for(const b of pos[l+1])E.push([a,b]);S.edges=E;const all=pos.flat();
  return shape((i,u)=>{if(u<.42){const q=all[i%all.length],d=ball3(.17);return[d.map((k,j)=>k+q[j]),spec(.55+q[0]*.09)]}const [a,b]=E[i%E.length],t=rnd();return[[0,1,2].map(j=>mix(a[j],b[j],t)),[.32,.34,.46]]})},
 galaxy(arms,wind,c1,c2){return shape((i,u)=>{if(u<.16){const d=ball3(Math.pow(rnd(),1.8)*.75);return[[d[0],d[1]*.6,d[2]],[1,.9,.75]]}const r=.35+Math.pow(rnd(),.75)*2.9,a=(i%arms)/arms*TAU+r*wind+gau()*.2/(.4+r*.35),t=r/3.3,k=.6+rnd()*.6;return[[Math.cos(a)*r+gau()*.05,gau()*.07*(1.4-t),Math.sin(a)*r+gau()*.05],c1.map((c,j)=>mix(c,c2[j],t)*k)]})}
};
function makeSwarm(scene){
 const g=new T.BufferGeometry(),A=(n,s)=>{const a=new T.BufferAttribute(new Float32Array(N*s),s);a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a);return a};
 const a=A('position',3),b=A('b',3),ca=A('ca',4),cb=A('cb',4),r=A('r',3);for(let i=0;i<N*3;i++)r.array[i]=rnd();
 const U={t:{value:0},time:{value:0},mA:{value:new T.Matrix4()},mB:{value:new T.Matrix4()},px:{value:1},al:{value:1},turn:{value:0},wild:{value:1}};
 const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
 vertexShader:`attribute vec3 b,r;attribute vec4 ca,cb;uniform mat4 mA,mB;uniform float t,time,px,turn,wild;varying vec3 c;varying float f;
 void main(){float k=smoothstep(0.,1.,clamp(t*1.7-r.x*.7,0.,1.));vec3 q=b;if(cb.w>.5){float s=sin(turn),o=cos(turn);q=vec3(o*b.x-s*b.y+turn*1.1,s*b.x+o*b.y+turn*.5,b.z);}
 vec3 p=mix((mA*vec4(position,1.)).xyz,(mB*vec4(q,1.)).xyz,k);float e=k*(1.-k)*4.;vec3 w=vec3(sin(r.y*40.+time*.6+p.y*1.3),cos(r.z*40.+time*.5+p.x*1.2),sin(r.x*40.+time*.4));p+=w*e*(.35+r.z*1.1)*wild;p+=w*.012;
 c=mix(ca.rgb,cb.rgb,k);c=mix(c,vec3(.9)+.4*w,e*.35);vec4 v=viewMatrix*vec4(p,1.);f=smoothstep(.6,2.2,-v.z);gl_Position=projectionMatrix*v;gl_PointSize=px*(1.+r.y*1.1)*(1.+e*.5)/max(-v.z,.5);}`,
 fragmentShader:`uniform float al;varying vec3 c;varying float f;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(c*smoothstep(.5,.1,d)*al*f,smoothstep(.5,.1,d)*al*f);}`});
 const P=new T.Points(g,m);P.frustumCulled=false;P.renderOrder=3;scene.add(P);let la,lb;
 return{P,U,set(x,y){if(x!==la){a.array.set(x.p);ca.array.set(x.c);a.needsUpdate=ca.needsUpdate=true;la=x}if(y!==lb){b.array.set(y.p);cb.array.set(y.c);b.needsUpdate=cb.needsUpdate=true;lb=y}}}}

/* the race from Noesis: three optimisers on one surface */
function makeRace(parent){const K=[['#ffffff',(s,g)=>g.map(v=>-v*.05)],['#ff4a3d',(s,g)=>{s.v=s.v.map((v,i)=>v*.9-g[i]*.022);return s.v}],['#ffd23f',(s,g)=>{s.n++;s.m=s.m.map((v,i)=>.9*v+.1*g[i]);s.q=s.q.map((v,i)=>.99*v+.01*g[i]*g[i]);return s.m.map((v,i)=>-.05*(v/(1-.9**s.n))/(Math.sqrt(s.q[i]/(1-.99**s.n))+1e-6))}]],G=new T.Group();parent.add(G);const TR=150;
 const R=K.map(([c,f])=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(TR*3),3));const l=new T.Points(g,new T.PointsMaterial({color:c,size:.055,transparent:true,depthTest:false}));l.frustumCulled=false;l.renderOrder=5;const b=new T.Mesh(new T.SphereGeometry(.105,18,12),new T.MeshBasicMaterial({color:c,transparent:true,depthTest:false}));b.renderOrder=6;G.add(l,b);return{f,l,b}});let age=0;
 const go=(x,y)=>{age=0;for(const r of R)Object.assign(r,{x:clamp(x,-2.6,2.6),y:clamp(y,-2.6,2.6),k:0,s:{v:[0,0],m:[0,0],q:[0,0],n:0}})},starts=[[-.35,-.5],[-2.4,2.3],[.4,.7],[2.3,2.2],[-2.2,-1.9]];let si=0;go(...starts[0]);
 return{G,drop:go,step(op){G.visible=op>.02;if(!G.visible)return;if(++age>420)go(...starts[++si%5]);for(const r of R){if(age%2==0&&r.k<TR){const e=.01,g=[(lossF(r.x+e,r.y)-lossF(r.x-e,r.y))/(2*e),(lossF(r.x,r.y+e)-lossF(r.x,r.y-e))/(2*e)],d=r.f(r.s,g);r.x=clamp(r.x+d[0],-2.8,2.8);r.y=clamp(r.y+d[1],-2.8,2.8);const p=r.l.geometry.attributes.position;p.setXYZ(r.k++,r.x,lossF(r.x,r.y)*1.35+.05,r.y);p.needsUpdate=true;r.l.geometry.setDrawRange(0,r.k)}r.b.position.set(r.x,lossF(r.x,r.y)*1.35+.1,r.y);r.b.material.opacity=op;r.l.material.opacity=op*.9}}}}
/* signals running through the net */
function makePulses(parent){const M=90,g=new T.BufferGeometry(),a=new T.BufferAttribute(new Float32Array(M*3),3);g.setAttribute('position',a);const m=new T.PointsMaterial({color:'#fff',size:.09,transparent:true,depthTest:false,blending:T.AdditiveBlending}),P=new T.Points(g,m);P.frustumCulled=false;P.renderOrder=5;parent.add(P);const by=[0,1,2,3].map(l=>S.edges.filter(e=>Math.abs(e[0][0]-(l-2)*1.45)<.01)),pick=Array.from({length:M},()=>by.map(e=>e[Math.floor(rnd()*e.length)]));
 return(op,t)=>{P.visible=op>.02;if(!P.visible)return;m.opacity=op;for(let i=0;i<M;i++){const w=(t*.55+(i%3)/3+(i%30)*.002)%1*4,l=Math.min(3,Math.floor(w)),[A,B]=pick[i][l],f=ss(0,1,w-l);a.setXYZ(i,mix(A[0],B[0],f),mix(A[1],B[1],f),mix(A[2],B[2],f))}a.needsUpdate=true}}
/* word pairs that slide together */
function makeWords(parent){const W=[['water','tsi'],['house','aƒe'],['child','ɖevi'],['book','agbalẽ']],G=new T.Group();parent.add(G);const sp=(s,c)=>{const v=document.createElement('canvas');v.width=320;v.height=90;const x=new T.CanvasTexture(v),d=()=>{const g=v.getContext('2d');g.clearRect(0,0,320,90);g.font='700 56px "Noto Sans",Arial,sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(s,160,62);x.needsUpdate=true};d();document.fonts&&document.fonts.load('700 56px "Noto Sans"','ƒɖẽ').then(d,()=>{});const m=new T.Sprite(new T.SpriteMaterial({map:x,transparent:true,depthTest:false}));m.scale.set(small()?2.5:1.35,small()?.7:.38,1);m.renderOrder=7;G.add(m);return m};
 const L=W.map((w,i)=>[S.words[[8,7,6,5][i]],sp(w[0],'#8cc8ff'),sp(w[1],'#ffb15c')]);
 return(op,turn)=>{G.visible=op>.02;const s=Math.sin(turn),o=Math.cos(turn);for(const [q,a,b] of L){a.material.opacity=b.material.opacity=op;a.position.set(q[0],q[1]+.42,q[2]);b.position.set(o*q[0]-s*q[1]+turn*1.1,s*q[0]+o*q[1]+turn*.5-.42,q[2])}}}
/* scrolling: which section, and how far through it */
const secs=[...document.querySelectorAll('main section')];let tops=[],hs=[];
const measure=()=>{tops=secs.map(e=>e.offsetTop);hs=secs.map(e=>e.offsetHeight)};
let sy=scrollY;const spot=y=>{let k=0;const L=secs.length-1;while(k<L&&y>=tops[k+1])k++;return[k,clamp((y-tops[k])/(k==L?hs[k]-innerHeight:hs[k]))]};
const mouse={x:0,y:0,sx:0,sy:0};addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1},{passive:true});
const words=secs.map(s=>s.querySelector('.say'));
function showWords(k,q){words.forEach((w,i)=>{let o=0;if(i==k)o=i==0?1-ss(.22,.42,q):i==secs.length-1?ss(.03,.14,q)*(1-ss(.5,.58,q)):ss(.16,.3,q)*(1-ss(.78,.9,q));w.style.opacity=o;w.style.visibility=o<.01?'hidden':'visible';w.style.transform=calm.matches?'':`translateY(${(1-o)*(q<.5?28:-28)}px)`})}
const jump=i=>i?tops[i]+hs[i]*(i==secs.length-1?.26:.6):0;
/* keyboard users: bring a focused link's section into view */
document.addEventListener('focusin',e=>{if(document.body.classList.contains('plain'))return;const i=secs.findIndex(s=>s.contains(e.target));if(i>0&&e.target.matches(':focus-visible')){const q=(scrollY-tops[i])/hs[i];if(q<.3||q>.8)scrollTo(0,jump(i))}});
document.querySelectorAll('nav a,.me,#again a').forEach(a=>a.addEventListener('click',e=>{const i=secs.findIndex(s=>'#'+s.id==a.getAttribute('href'));if(i<0||document.body.classList.contains('plain'))return;e.preventDefault();history.replaceState(null,'',i?'#'+secs[i].id:location.pathname+location.search);scrollTo({top:jump(i),behavior:calm.matches||Math.abs(jump(i)-scrollY)>innerHeight*9?'auto':'smooth'})}));
/* a link such as /#about should land where the words are, not on the empty lead-in */
const land=()=>{if(document.body.classList.contains('plain'))return;const i=secs.findIndex(s=>'#'+s.id==location.hash);if(i>0){measure();scrollTo(0,jump(i));sy=scrollY}};
/* try early, then again as fonts and images settle, but never once the visitor has started scrolling */
let moved=false;for(const e of['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>moved=true,{passive:true,once:true});
const settle=()=>{if(!moved)land()};requestAnimationFrame(settle);document.fonts&&document.fonts.ready.then(settle);addEventListener('load',()=>{settle();setTimeout(settle,150)});addEventListener('hashchange',land);
/* no 3D, no problem: show a plain page that still reads well */
const flat=()=>{document.body.classList.add('plain');document.body.classList.remove('in');for(const w of words)w.removeAttribute('style')};
