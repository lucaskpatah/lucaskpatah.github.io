function start(){
const R=new T.WebGLRenderer({canvas:$('#w'),antialias:true,alpha:true,powerPreference:'high-performance'}),scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,60);cam.position.z=10;R.setClearColor(0,0);
/* ---- growing a brain: rounded folds are |noise|, so the grooves wander like real ones ---- */
const fold=(x,y,z)=>{const w=.5,a=x+w*n3(x*1.5+9,y*1.5,z*1.5),b=y+w*n3(x*1.5,y*1.5+17,z*1.5),c=z+w*n3(x*1.5,y*1.5,z*1.5+31),v=(n3(a*5.2,b*5.2,c*5.2)+.22*n3(a*11,b*11,c*11))**2;return v/(v+.016)};
const pos=[],shd=[],idx=[],bas=[],off=[];
function lump(U,V,fn,flip){const o=pos.length/3;for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){const a=i/U*TAU,b=j/V*Math.PI,d=[Math.sin(b)*Math.cos(a),Math.sin(b)*Math.sin(a),Math.cos(b)],r=fn(d);pos.push(r[0],r[1],r[2]);shd.push(r[3]);bas.push(...(r[4]||r.slice(0,3)));off.push(r[4]?r[5]:-99)}for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=o+j*(U+1)+i,b=a+U+1;flip?idx.push(a,a+1,b,b,a+1,b+1):idx.push(a,b,a+1,b,b+1,a+1)}}
const q=small()?.95:1,s1=Math.round(270*q),s2=Math.round(180*q);
for(const s of[1,-1]){
 lump(s1,s2,([x,y,z])=>{let X=x*1.4,Y=y*(y<0?.62:.98)+.18,Z=z*.6+.5;Y-=.16*Math.max(0,x)**2*ss(0,.7,y)+.12*Math.max(0,-x)**2;if(Z<.05)Z=.05+(Z-.05)*.06;const f=fold(X+s*4,Y,Z*s),k=.885+.115*f;return[X*k,(Y-.1)*k+.1,s*(.05+(Z-.05)*(Z>.06?k:1)),f,[X,Y,s*Z],s*4]},s<0);
 lump(Math.round(180*q),Math.round(120*q),([x,y,z])=>{let X=x*.88+.12,Y=y*.36-.44+.08*x,Z=z*.36+.56;const f=fold(X+s*7,Y,Z*s),k=.9+.1*f;return[.12+(X-.12)*k,-.44+(Y+.44)*k,s*(.56+(Z-.56)*k),f,[X,Y,s*Z],s*7]},s<0)}
lump(Math.round(200*q),Math.round(200*q),([x,y,z])=>{const f=Math.pow(Math.abs(Math.sin(y*17+n3(x*2,y*2,z*2)*2.2)),.6),k=.92+.08*f,c=1-.16*Math.exp(-z*z*40);return[-.93+x*.5*k*c,-.68+y*.35*k*c,z*.74*k,f*.8+.1]});
lump(50,60,([x,y,z])=>[-.34+y*.2+x*.19*(1+y*.25),-.95+y*.62,z*.2*(1+y*.25),.75]);
const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setAttribute('s',new T.Float32BufferAttribute(shd,1));bg.setIndex(idx);bg.computeVertexNormals();
/* folds are shaded per pixel, on top of the smooth shape underneath */
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bas,3));g.setIndex(idx);g.computeVertexNormals();const a=g.attributes.normal.array,n=bg.attributes.normal.array;for(let i=0;i<off.length;i++)if(off[i]>-90)for(let j=0;j<3;j++)n[i*3+j]=a[i*3+j];bg.setAttribute('q',new T.Float32BufferAttribute(bas,3));bg.setAttribute('o',new T.Float32BufferAttribute(off,1))}
const BU={C:{value:new T.Vector3()},on:{value:0},cut:{value:0},time:{value:0},dark:{value:0},pink:{value:0}};
const bm=new T.ShaderMaterial({uniforms:BU,side:T.FrontSide,vertexShader:'attribute float s,o;attribute vec3 q;varying vec3 n,p,e,b;varying float f,w;void main(){p=position;f=s;b=q;w=o;n=normal;vec4 v=modelViewMatrix*vec4(position,1.);e=-v.xyz;gl_Position=projectionMatrix*v;}',
fragmentShader:`precision highp float;uniform highp mat3 normalMatrix;uniform vec3 C;uniform float on,cut,time,dark,pink;varying vec3 n,p,e,b;varying float f,w;
float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z)*2.-1.;}
float n3(vec3 p){vec3 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),t.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),t.x),t.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),t.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),t.x),t.y),t.z);}
float cv(float v){v*=v;return v/(v+.016);}
float h(vec3 q){return fract(sin(dot(q,vec3(12.98,78.23,37.71)))*43758.5);}
void main(){float r=distance(p,C)+.1*sin(p.x*9.+time)*sin(p.y*8.)+.05*sin(p.z*17.);float g=h(floor(p*70.));if(cut>0.&&g<cut*1.25-(r*.18))discard;
vec3 M=normalize(n);float ff=f;if(w>-90.){vec3 q=b+vec3(w,0.,0.),j=q*1.5;q+=.5*vec3(n3(j+vec3(9,0,0)),n3(j+vec3(0,17,0)),n3(j+vec3(0,0,31)));float hi=.22*n3(q*11.),n0=n3(q*5.2);ff=cv(n0+hi);vec3 gr=(vec3(cv(n3((q+vec3(.01,0,0))*5.2)+hi),cv(n3((q+vec3(0,.01,0))*5.2)+hi),cv(n3((q+vec3(0,0,.01))*5.2)+hi))-ff)/.01;gr-=M*dot(gr,M);M=normalize(M-.075*gr);}
vec3 N=normalize(normalMatrix*M),E=normalize(e);float a=smoothstep(.0,.8,ff);float k=max(dot(N,normalize(vec3(-.45,.9,.55))),0.),bl=max(dot(N,normalize(vec3(.9,-.1,.35))),0.),sp=pow(max(dot(N,normalize(normalize(vec3(-.4,.8,.7))+E)),0.),16.);
float rim=pow(1.-max(dot(N,E),0.),3.);vec3 c=vec3(.1+.72*k+.16*bl)*(.1+.9*a)+sp*.11*a+rim*.16*(1.+dark);
c*=mix(vec3(1.),vec3(1.22,.68,.6),pink);float W=on*(1.-smoothstep(.52,.72,r));vec3 z=.55+.45*cos(6.283*(vec3(.0,.33,.62)+p.x*.55+p.y*.8+ff*.35-time*.12));c=mix(c,z*(.25+1.05*(k+bl*.5)+.3)*(.35+.75*a)+sp*.15,W);c+=W*pow(1.-a,3.)*z*.8;gl_FragColor=vec4(c,1.);}`});
const brain=new T.Mesh(bg,bm);scene.add(brain);

/* ---- regions: centre, and the turn that shows it (front of the brain is +x) ---- */
const REG=[[[-.45,.95,.45],-.15,.62],[[-.3,-.42,.78],.22,-.1],[[1.02,.32,.42],-.85,.12],[[-1.2,.15,.42],.95,.05],[[.45,-.4,.78],-.2,-.05]];
const pick=(I,m)=>shape(()=>{const i=I?I[Math.floor(rnd()*I.length)]:Math.floor(rnd()*pos.length/3),p=pos.slice(i*3,i*3+3);return[p.map(v=>v*(m||1)),spec(p[0]*.55+p[1]*.8+shd[i]*.35).map(v=>v*(m?.25+.75*(1-shd[i]):.8))]});
const near=REG.map(([c])=>{const I=[];for(let i=0;i<pos.length/3;i++)if(Math.hypot(pos[i*3]-c[0],pos[i*3+1]-c[1],pos[i*3+2]-c[2])<.66)I.push(i);return pick(I)});
const all=pick(),giant=pick(null,2.05),whirl=S.galaxy(3,2.6,[1,1,1],[.45,.45,.5]);
const LAW=['shall be brought before a court','within forty-eight hours','after the arrest, restriction','or detention'],VERSE=w=>['For God so loved the',w,'that he gave his','only begotten Son'];
let forms;const write=()=>{forms=[S.surface(),S.text(VERSE('[MASK]'),1),S.text(LAW,1),S.cells(),S.clouds(),S.net()];forms.full=S.text(VERSE('world'),1)};write();
document.fonts&&document.fonts.load('700 80px "Schibsted Grotesk"').then(()=>{forms[1]=S.text(VERSE('[MASK]'),1);forms.full=S.text(VERSE('world'),1);forms[2]=S.text(LAW,1)},()=>{});
const sw=makeSwarm(scene),hold=new T.Group();scene.add(hold);const race=makeRace(hold),pulse=makePulses(hold),pairs=makeWords(hold);
$('#drop').onclick=()=>race.drop(Math.random()*5-2.5,Math.random()*5-2.5);

/* ---- the black hole: light bent ray by ray, with real equations written on the floor of space ---- */
const eq=document.createElement('canvas');eq.width=eq.height=1024;const et=new T.CanvasTexture(eq);et.wrapS=et.wrapT=T.RepeatWrapping;et.generateMipmaps=false;et.minFilter=T.LinearFilter;
const chalk=()=>{const g=eq.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,1024,1024);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=3;g.strokeRect(0,0,1024,1024);g.beginPath();g.moveTo(560,0);g.lineTo(560,520);g.moveTo(0,520);g.lineTo(1024,520);g.stroke();g.fillStyle='#fff';g.font='500 62px Caveat,cursive';
 [['softmax(QKᵀ / √d) V',36,90],['θ ← θ − η ∇L(θ)',36,190],['W = W₀ + B A',36,290],['L = −Σ log p(wᵢ | w₋ᵢ)',36,390],['∂L/∂w = δ · x',36,480],['H(p,q) = −Σ p log q',596,90],['z = g·x + (1−g)·m',596,190],['PPL = e^H',596,290],['rₛ = 2GM / c²',596,390],['f(x) = max(0, x)',596,480],['ds² = −(1 − rₛ/r) c² dt² + dr² / (1 − rₛ/r) + r² dΩ²',36,620],['V(s) = maxₐ [ r + γ Σ P(s′|s,a) V(s′) ]',36,730],['p(θ|D) ∝ p(D|θ) p(θ)',36,840],['m ← β₁m + (1−β₁)g',560,840],['KL(p‖q) = Σ p log(p/q)',36,950],['v ← β₂v + (1−β₂)g²',560,950]].forEach(([s,x,y])=>g.fillText(s,x,y,x>500?410:950));et.needsUpdate=true};chalk();document.fonts&&document.fonts.load('500 62px Caveat').then(chalk,()=>{});
const HU={res:{value:new T.Vector2(1,1)},time:{value:0},eye:{value:new T.Vector3(0,3,16)},roll:{value:0},off:{value:new T.Vector2()},eq:{value:et},gain:{value:1},warm:{value:0}},VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const hm=new T.ShaderMaterial({uniforms:HU,depthTest:false,depthWrite:false,vertexShader:VS,fragmentShader:`precision highp float;varying vec2 u;uniform vec2 res,off;uniform float time,roll,gain,warm;uniform vec3 eye;uniform sampler2D eq;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float star(vec3 d){vec2 g=vec2(atan(d.x,-d.z)*40.,asin(clamp(d.y,-1.,1.))*40.),q=floor(g);return step(.94,h(q))*smoothstep(.14,.0,length(fract(g)-.5-(vec2(h(q+3.),h(q+7.))-.5)*.6))*.5;}
vec4 floor_(vec3 p,vec3 v){float r=length(p.xz);if(r<2.5)return vec4(0.);float a=atan(p.z,p.x),w=time*2.6/pow(r,1.5)*2.;vec3 c=vec3(0.);float al=0.;
if(r<13.){float sp=a*2.+log(r)*5.;float s=n(vec2(r*4.5,3.+sin(a+w)*2.2))*.5+n(vec2(r*13.,9.+cos(a+w)*3.))*.4;s*=.55+.6*n(vec2(sin(sp+w)*2.+4.,r*.9));float b=smoothstep(2.5,3.1,r)*pow(1.-smoothstep(3.,13.,r),1.8);vec3 t=normalize(vec3(-p.z,0.,p.x));float dp=1.+.5*dot(t,-normalize(v));float k=b*(.2+2.1*s*s)*dp*dp*dp;c=mix(vec3(1.),mix(vec3(1.,.95,.85),vec3(1.,.4,.12),smoothstep(2.8,7.,r)),warm)*k*2.4;al=clamp(k*1.2,0.,.96);}
if(r>5.5){float tw=1.6/r;vec2 q=mat2(cos(tw),sin(tw),-sin(tw),cos(tw))*p.xz;float e=texture2D(eq,vec2(q.x,-q.y)/15.+vec2(0.,time*.012)).r*smoothstep(5.5,9.,r)*(1.-smoothstep(16.,44.,r));c+=e*.75;al=max(al,e*.8);}return vec4(c,al);}
void main(){vec2 s=(u-.5)*vec2(res.x/res.y,1.)*2.-off;vec3 F=normalize(-eye),X=normalize(cross(F,vec3(0,1,0))),Y=cross(X,F);float cr=cos(roll),sr=sin(roll);vec3 X2=X*cr+Y*sr,Y2=Y*cr-X*sr;vec3 p=eye,v=normalize(F*2.6+X2*s.x+Y2*s.y);vec3 hh=cross(p,v);float h2=dot(hh,hh);vec3 col=vec3(0.);float tr=1.,glow=0.;bool in_=false;
for(int i=0;i<64;i++){float r2=dot(p,p),r=sqrt(r2);if(r<1.02){in_=true;break;}if(r>48.&&dot(p,v)>0.)break;float d=clamp(r*.145,.05,4.);v+=-1.5*h2*p/(r2*r2*r)*d;vec3 q=p+v*d;if(q.y*p.y<0.){float k=p.y/(p.y-q.y);vec4 c=floor_(mix(p,q,k),v);col+=tr*c.rgb;tr*=1.-c.a;}glow+=.0035*d/(1.+pow(abs(r-1.55)*3.2,2.));p=q;}
if(!in_)col+=tr*star(normalize(v));col+=glow*mix(vec3(.8),vec3(1.,.62,.3),warm)*tr;col=1.-exp(-col*1.25*gain);gl_FragColor=vec4(col,1.);}`});
const quad=new T.PlaneGeometry(2,2),ocam=new T.OrthographicCamera(-1,1,1,-1,0,1),s1h=new T.Scene(),s2h=new T.Scene(),rt=new T.WebGLRenderTarget(8,8,{depthBuffer:false});
const CU={im:{value:rt.texture},op:{value:0},fall:{value:0},asp:{value:1},c:{value:new T.Vector2()},time:HU.time,shade:{value:1}};
/* the collapse: everything twists and shrinks into one point */
const cm=new T.ShaderMaterial({uniforms:CU,transparent:true,depthTest:false,depthWrite:false,vertexShader:VS,fragmentShader:`precision highp float;varying vec2 u;uniform sampler2D im;uniform float op,fall,asp,time,shade;uniform vec2 c;void main(){vec2 p=(u-.5)*vec2(asp,1.)*2.-c;float r=length(p),f=fall*fall;float z=1./max(1.-f,.004);float a=f*7./(r+.35);p=mat2(cos(a),-sin(a),sin(a),cos(a))*p*z*(1.+f*2.*r);vec2 q=(p+c)/vec2(asp,1.)*.5+.5;float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);float e=smoothstep(0.,.08,q.x)*smoothstep(1.,.92,q.x)*smoothstep(0.,.08,q.y)*smoothstep(1.,.92,q.y);vec3 k=vec3(texture2D(im,q+f*.02*p).r,texture2D(im,q).g,texture2D(im,q-f*.02*p).b)*in_*mix(1.,e,min(1.,f*6.));k+=smoothstep(.75,1.,fall)*vec3(1.)*exp(-r*r*mix(90.,900.,fall))*3.;k*=mix(1.,asp>.7?.06+.94*smoothstep(.43,.6,u.x):.05+.95*smoothstep(.44,.62,u.y),shade);gl_FragColor=vec4(k*op,op);}`});cm.premultipliedAlpha=true;cm.blending=T.CustomBlending;cm.blendSrc=T.OneFactor;cm.blendDst=T.OneMinusSrcAlphaFactor;cm.blendSrcAlpha=T.OneFactor;cm.blendDstAlpha=T.OneMinusSrcAlphaFactor;
for(const [sc,m] of[[s1h,hm],[s2h,cm]]){const o=new T.Mesh(quad,m);o.frustumCulled=false;sc.add(o)}

/* ---- the professor ---- */
const prof=$('#prof'),prof2=$('#prof2'),lidg=$('#lidg'),eyes=$('#eyes'),man=$('#man'),bang=$('#bang'),nameEl=$('#name');let shut=false,lid=-64,lidV=0;
$('#lid').onclick=e=>{shut=!shut;e.target.textContent=shut?'Open his head':'Close his head';e.target.setAttribute('aria-pressed',shut)};
if(calm.matches){$('#again').hidden=false;$('#risk').hidden=true}

let W,H,Q=1,HQ=.62,fr=0,ft=0,last=0,G1;const size=()=>{W=innerWidth;H=$('#w').clientHeight||innerHeight;const d=Math.min(devicePixelRatio||1,1.5);R.setPixelRatio(d*Q);R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();rt.setSize(Math.round(W*HQ*Math.min(d,1.3)),Math.round(H*HQ*Math.min(d,1.3)));HU.res.value.set(W,H);CU.asp.value=W/H;
 const sm=W<=760,u=H/6.886,g=(sm?clamp((H-20-$('#about .say').offsetHeight-H*.045)*1.3,H*.33,H*.425):Math.min(H*.86,W*.62))/560,x=sm?W/2:W*.71,top=sm?H*.045:H*.12;G1={g,x:x-200*g,y:top,bs:172*g/(2.8*u),bx:(x-W/2)/u,by:(H/2-(top+148*g))/u};for(const e of[prof,prof2]){e.style.width=400*g+'px';e.style.height=560*g+'px'}man.style.width=(sm?15:26)+'px';measure()};size();addEventListener('resize',()=>{if(innerWidth!=W||$('#w').clientHeight!=H)size()});document.fonts&&document.fonts.ready.then(measure);
const tilt=[[.42,.5],[0,-.1],[0,-.12],[.1,.2],[0,.1],[0,-.25]],SC=[[.73,.86,.88,.74,.9,.8],[.42,.5,.5,.42,.44,.47]];let dark=-1,born=-9,held=0;
addEventListener('wheel',e=>{if(performance.now()<held)e.preventDefault()},{passive:false});addEventListener('touchmove',e=>{if(performance.now()<held&&e.cancelable)e.preventDefault()},{passive:false});
let lost=false;$('#w').addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});$('#w').addEventListener('webglcontextrestored',()=>{lost=false;size()});
function tick(ms){requestAnimationFrame(tick);if(document.hidden||lost)return;const dt=Math.min(.05,(ms-last)/1000||.016),still=calm.matches,t=still?1.5:ms/1000;last=ms;if(born<0)born=t;fr++;ft+=dt;
 sy=still||Math.abs(scrollY-sy)>H*4?scrollY:mix(sy,scrollY,1-Math.exp(-dt*7));mouse.sx=mix(mouse.sx,still?0:mouse.x,.06);mouse.sy=mix(mouse.sy,still?0:mouse.y,.06);
 let [k,q]=spot(sy);if(still&&k==9)q=Math.min(q,.3);if(fr==50){@@LOG@@if(ft/50>.026){if(k>=8&&HQ>.3){HQ*=.84;size()}else if(k<8&&Q>.5){Q*=.8;size()}}fr=0;ft=0}
 /* through the bottom, out of the top */
 if(!still&&k==9&&q>.985&&scrollY>=tops[9]+(hs[9]-H)*.985){held=performance.now()+1100;scrollTo(0,0);sy=0;k=0;q=0;born=t}
 const sm=W<=760,r=clamp(k-1,0,5),swim=still?0:Math.sin(t*.25)*.12;showWords(k,q);
 const inside=k==0?ss(.35,.7,q):1;$('#bg').style.opacity=inside;const d=inside>.5;if(d!==dark){dark=d;document.body.classList.toggle('in',d)}
 const age=still?9:t-born,pop=age>1.6?1:1-Math.pow(2,-8*age/1.6)*Math.cos(age*7);
 nameEl.style.opacity=k==0?1-ss(.3,.55,q):0;nameEl.style.visibility=k==0&&q<.56?'visible':'hidden';nameEl.style.transform=age<1.4?`scale(${mix(.2,1,1-Math.pow(1-clamp(age/1.1),4))})`:'';
 /* ---- where the brain is in each section: x, y, size, turn, tip ---- */
 const side=sm?0:Math.min(2.35,cam.aspect*1.42),hy=sm?1.55:0,hold_y=sm?1.62:0;
 const P=[[0,sm?-.62:-.72,sm?1.02:1.72*Math.min(1,cam.aspect/1.3),-.42+swim,.16],...REG.map(g=>[side,hy,sm?1.02:1.7,g[1],g[2]]),[G1.bx,G1.by,G1.bs*1.04,-.3+swim*.6,.12],[side*.94,sm?.36:-1.75,sm?.26:.36,-.42+swim,.16],[side*.9,.4,.001,2.5,0],[side,0,.001,2.5,0]];
 let v;if(k==0)v=P[0].map((a,i)=>mix(a,P[1][i],ss(.3,1,q)));else if(q<.12&&k>1)v=P[k].map((a,i)=>mix(P[k-1][i],a,.5+.5*ss(0,.12,q)));else if(q>.88&&k<9)v=P[k].map((a,i)=>mix(a,P[k+1][i],.5*ss(.88,1,q)));else v=P[k];
 const work=k>=1&&k<=5,m=work?ss(.14,.36,q)*(1-ss(.86,.99,q)):k==7?ss(.1,.26,q):0;
 brain.position.set(v[0],v[1],0);brain.scale.setScalar(Math.max(.001,(k==7?1-ss(.76,.9,q):1)*v[2]*(work?1+m*.5:1)*(k==0?pop:1)));brain.rotation.set(v[4]+mouse.sy*.12,v[3]+mouse.sx*.22,0);brain.updateMatrixWorld();
 BU.time.value=t;BU.dark.value=inside;BU.cut.value=work?ss(.05,.75,m):0;brain.visible=k<8&&!(work&&m>=.76)&&!(k==7&&q>.97);BU.pink.value=k==6?ss(0,.12,q)*(1-ss(.86,1,q)):0;
 BU.on.value=k==0?ss(.6,.95,q):work?(q<.12?ss(0,.1,q):q>.9?1-ss(.93,1,q):1):0;const c=REG[Math.min(r,4)][0];BU.C.value.set(c[0],c[1],c[2]);
 /* ---- the swarm ---- */
 sw.P.visible=m>.001;let turn=0;if(sw.P.visible){const f=k==7?5:r;let A=near[f]||all,B=forms[f],tt=m,mA=brain.matrixWorld,mid=false;
  hold.position.set(side*(sm?0:.98),hold_y+(f==0&&!sm?-.1:0),0);let sc=SC[sm?1:0][f]*(sm?1:Math.min(1,cam.aspect/1.5));hold.rotation.set(tilt[f][0]+mouse.sy*.18,tilt[f][1]+mouse.sx*.35+(f==0?t*.09:Math.sin(t*.3)*.14),0);
  if(k==2&&q>.46){if(q<.8){A=forms[1];B=forms.full;tt=ss(.46,.6,q);mid=true}else B=forms.full}
  if(k==7&&q>.4){mid=true;if(q<.78){A=forms[5];B=giant;tt=ss(.4,.58,q)}else{A=giant;B=whirl;tt=ss(.78,.96,q);hold.rotation.x+=.35*tt;hold.rotation.y+=tt*5;sc*=1-.55*tt}const e=ss(.42,.6,q);hold.rotation.y+=e*(-.2+swim);sc=mix(sc,(sm?.44:.86)*(q<.78?1:1-.55*tt),e);hold.position.y+=e*(sm?.1:.3);hold.position.x+=e*(sm?0:.12)}
  hold.scale.setScalar(sc);hold.updateMatrixWorld();if(mid)mA=hold.matrixWorld;sw.set(A,B);sw.U.mA.value.copy(mA);sw.U.mB.value.copy(hold.matrixWorld);sw.U.t.value=tt;sw.U.time.value=t;sw.U.wild.value=mid?.35:1;sw.U.px.value=H*Math.min(R.getPixelRatio(),2)*(sm?(f==1||f==2?.022:.028):.035);sw.U.al.value=ss(0,.12,m)*(k==7?mix(.75,sm?1.1:2.1,ss(.42,.6,q)*(1-ss(.78,.9,q))):f==0?.85:.75);if(k==7)sw.U.px.value*=1+.35*ss(.42,.6,q);turn=mix(1.15,0,ss(.36,.66,q));sw.U.turn.value=f==4?turn:0}
 const op=ss(.82,1,m);race.step(k==1?op:0);pulse(k==7?op*(1-ss(.36,.44,q)):0,t);pairs(k==5?op:0,turn);
 /* ---- the professor pops up under the brain ---- */
 const pr=k==6?ss(.02,.16,q)*(1-ss(.86,.97,q)):0,vis=pr>.001?'visible':'hidden';prof.style.visibility=prof2.style.visibility=vis;if(pr>.001){const y=G1.y+(1-pr)*H*1.05,tr=`translate(${G1.x}px,${y}px)`;prof.style.transform=prof2.style.transform=tr;const goal=shut&&q>.16&&q<.85?0:mix(-8,-64,pr);if(still)lid=goal;else{lidV+=(goal-lid)*dt*90-lidV*dt*9;lid+=lidV*dt}lidg.style.transform=`rotate(${Math.min(lid,1.5)}deg)`;if(shut&&lid>-14)brain.visible=false;eyes.style.transform=`translate(${mouse.sx*6+(sm?0:-3)}px,${mouse.sy*4}px)`;prof.style.zIndex=shut&&lid>-30?3:0;$('#rim').style.opacity=lid>-20?0:1;$('#lidg ellipse').style.opacity=lid>-10?0:1}
 /* ---- render ---- */
 R.autoClear=false;R.clear();R.render(scene,cam);
 const hop=k==7?ss(.88,1,q):k>=8?1:0;man.style.visibility=hop>.02?'visible':'hidden';let burst=0;
 if(hop>.001){const con=k==9,go=con?ss(.6,.84,q):0,br=still?0:Math.sin(t*1.1)*.5+Math.sin(t*2.3)*.22,dive=k==7?0:k==8?ss(0,1,q)*.45:mix(.45,1,ss(0,.55,q));
  const dist=mix(sm?33:25,sm?22:14.5,dive)*(1+.045*br)*(1-.35*go),th=mix(.36,.27,dive)+mouse.sy*.03,ph=mix(-.3,.5,dive)+mouse.sx*.07;HU.time.value=t*(1+go*.0)+go*go*14;HU.eye.value.set(Math.sin(ph)*Math.cos(th)*dist,Math.sin(th)*dist,Math.cos(ph)*Math.cos(th)*dist);HU.roll.value=-.24+.03*br;HU.gain.value=1+.22*br+go*.8;HU.warm.value=con?ss(.2,.7,q)*.85:0;
  const ox=mix(sm?0:W/H*.45,0,go),oy=mix(sm?.5:.04,0,go);HU.off.value.set(ox,oy);CU.c.value.set(ox,oy);CU.op.value=hop;CU.fall.value=go;CU.shade.value=con?1-ss(.5,.62,q):1;R.setRenderTarget(rt);R.render(s1h,ocam);R.setRenderTarget(null);R.render(s2h,ocam);burst=con?ss(.86,.985,q):0;
  /* someone brave, and what gravity does to them */
  const u=H/2,mh=(sm?15:26)*2.4,cx=W/2+ox*u,cy=H/2-oy*u,gx=cx-(sm?.16:.2)*u,gy=cy+(sm?.3:.42)*u,p=ss(0,.7,go);man.style.opacity=hop*(1-ss(.75,1,go));man.style.transform=`translate(${mix(gx,cx,p*p)}px,${mix(gy,cy,p*p)-mh}px) rotate(${p*160}deg) scale(${1-.75*p},${1+Math.sin(p*3.14)*2.4-.6*p})`}
 bang.style.clipPath=`circle(${burst*burst*76}% at 50% 50%)`;
}
requestAnimationFrame(tick)}
