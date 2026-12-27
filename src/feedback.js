// Feedback box. KEY is a Web3Forms access key: it is meant to be public and can only send mail to its owner.
const FKEY='9942171d-68b2-4683-a875-50a60776b44a';
{const F=$('#fb'),P=$('#fbp'),B=$('#fbb'),M=$('#fbm'),S=$('#fbs'),T0=$('#fbt'),pup=$('#fb .pup');let busy=0,lastS=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
const look=(x,y)=>{const r=B.getBoundingClientRect(),a=x-r.x-r.width/2,b=y-r.y-r.height*.37,d=Math.hypot(a,b)||1,k=Math.min(6,d/12);pup.style.transform=`translate(${a/d*k}px,${b/d*k}px)`};
const place=()=>{const c=$('#contact'),q=(scrollY-c.offsetTop)/c.offsetHeight;F.classList.toggle('up',scrollY>innerHeight*.35||F.classList.contains('on'));F.classList.toggle('gone',!calm.matches&&!F.classList.contains('on')&&q>.56)};
const reset=()=>{P.classList.remove('done');$('#fbq').hidden=false;T0.textContent=''};
const open=v=>{if(v&&P.classList.contains('done'))reset();P.hidden=!v;F.classList.toggle('on',v);F.classList.remove('hint');B.setAttribute('aria-expanded',v);place();if(v)M.focus({preventScroll:true});else{delete F.dataset.m;for(const r of P.querySelectorAll('[name=mood]'))r.checked=false;if(P.contains(document.activeElement)||document.activeElement==document.body)B.focus({preventScroll:true})}};
B.onclick=()=>busy||open(P.hidden);$('#fbx').onclick=()=>open(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&!P.hidden&&!busy)open(false)});
addEventListener('pointermove',e=>look(e.clientX,e.clientY),{passive:true});addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
M.oninput=()=>{const r=M.getBoundingClientRect(),n=M.value.length;look(r.x+(n*8)%r.width,r.y+20+Math.min(3,n*8/r.width|0)*22)};
for(const r of P.querySelectorAll('[name=mood]'))r.onchange=()=>F.dataset.m=r.value;
/* say hello once, after the opening screen so it never covers the words there */
const hello=()=>{if(scrollY<innerHeight*1.2)return;removeEventListener('scroll',hello);setTimeout(()=>{if(P.hidden){F.classList.add('hint');setTimeout(()=>F.classList.remove('hint'),5000)}},900)};addEventListener('scroll',hello,{passive:true});
const eat=async text=>{if(calm.matches)return;const a=M.getBoundingClientRect(),b=B.getBoundingClientRect(),n=document.createElement('p');n.className='fly';n.textContent=text;n.style.cssText=`left:${a.x}px;top:${a.y}px;width:${a.width}px;height:${a.height}px`;document.body.append(n);$('#fbq').hidden=true;P.style.visibility='hidden';F.classList.add('wide');
const x=b.x+b.width/2-a.x-a.width/2,y=b.y+b.height*.66-a.y-a.height/2;look(a.x+a.width/2,a.y);
await n.animate([{transform:'none',borderRadius:'12px'},{transform:`translate(${x*.25}px,${y*.25-46}px) rotate(-9deg) scale(.7)`,borderRadius:'30%',offset:.45},{transform:`translate(${x}px,${y}px) rotate(200deg) scale(.03)`,borderRadius:'50%'}],{duration:850,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'}).finished;n.remove();F.classList.remove('wide');F.classList.add('chew');await wait(1400);F.classList.remove('chew')};
P.onsubmit=async e=>{e.preventDefault();const text=M.value.trim();if(busy)return;if(!text){M.value='';M.reportValidity();return}busy=1;S.disabled=true;S.textContent='Sending';T0.textContent='';
const d=new FormData(P),who=(d.get('who')||'').trim(),mail=/^\S+@\S+\.\S+$/.test(who),ac=new AbortController,tm=setTimeout(()=>ac.abort(),15000);let ok=false;
try{if(!FKEY)throw 0;const r=await fetch('https://api.web3forms.com/submit',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:FKEY,subject:'Portfolio feedback'+(d.get('mood')?': '+d.get('mood'):''),from_name:'Your portfolio',name:who||'Anonymous',...(mail?{email:who}:{}),mood:d.get('mood')||'Not given',message:text,botcheck:!!d.get('botcheck')})});ok=r.ok&&(await r.json()).success===true}catch{}
clearTimeout(tm);S.disabled=false;S.textContent='Feed it';
if(ok){await eat(text);P.reset();F.dataset.m='Love it';P.style.visibility='';$('#fbq').hidden=true;P.classList.add('done');T0.textContent=who?'Delicious. Lucas has your message.':'Delicious. Lucas will read it.';await wait(3500);busy=0;if(P.classList.contains('done')&&!P.hidden)open(false)}
else{busy=0;T0.innerHTML='That didn\'t send, and your message is still here. Try again, or <a href="mailto:lucaskpatah8@gmail.com">email Lucas</a>.'}};
place()}
