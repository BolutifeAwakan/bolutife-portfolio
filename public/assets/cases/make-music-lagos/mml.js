/* Make Music Lagos: runs the canvases, the bean steps, the grain slider and the sound section.
   Needs data.js (letters, colours) and motion.js (scenes) first. No libraries. */
(()=>{const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,R=document.querySelector('.mml'),$=s=>R.querySelector(s),{G}=MD,{gl,C}=MK;
const base=(document.currentScript.dataset.base||'');
const sv=(k,c)=>`<svg viewBox="0 0 1000 1000" aria-hidden="true"><path fill="${C[c]}" fill-rule="evenodd" d="${G[k][0]}"/></svg>`;
$('.beans .bn').innerHTML=[['bean','wht','The bean'],['A','yel','Split'],['C','grn','Turn'],['K','sky','Fan']].map(([k,c,l])=>`<div>${sv(k,c)}<p>${l}</p></div>`).join('');
SC.G={d:1,f(x,t,W,H){x.fillStyle=C.blu;x.fillRect(0,0,W,H);const s=Math.min(W,H)*.84;gl(x,'G','sky',(W-s)/2,(H-s)/2,s)}};
/* every canvas with data-s plays that scene while it is on screen */
const L=[],io=new IntersectionObserver(e=>e.forEach(i=>i.target._v=i.isIntersecting),{rootMargin:'80px'});
const size=c=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(w&&h&&(c.width!=w||c.height!=h)){c.width=w;c.height=h;return 1}};
R.querySelectorAll('canvas[data-s]').forEach(c=>{io.observe(c);L.push({c,x:c.getContext('2d'),s:SC[c.dataset.s],k:c.dataset.s,o:'free'in c.dataset?{free:1}:{},t:0})});
/* grain: the letter stays still and the line sweeps back and forth over it. Dragging takes over, then it carries on from there */
const TX=$('.tex'),TI=$('.tex input');let gp=0,gx=50,hold=0,grab=0;const setx=v=>{gx=v;TX.style.setProperty('--x',v.toFixed(2)+'%')};
TI.oninput=e=>{setx(+e.target.value);hold=2.5};TI.onpointerdown=()=>grab=1;['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>grab=0));
function sweep(d){if(grab||(hold-=d)>0){gp=Math.asin(Math.max(-1,Math.min(1,(gx-50)/27)));return}gp+=d*.75;const v=50+27*Math.sin(gp);setx(gx+(v-gx)*Math.min(1,d*6));TI.value=gx}
/* sound: instruments change every two seconds in silence. With the music on they change every four beats and pulse with it */
const BT=window.MMLBEAT,sc=$('.snd canvas'),sx=sc.getContext('2d'),btn=$('.play');io.observe(sc);let ac,buf,src,an,t0=0,on=false,u=.35,ph=0,b=0,au;
const lab=()=>btn.textContent=on?'Click to stop':'Click to play';
let go=0;async function play(){const me=++go;on=true;lab();try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();if(!buf){btn.textContent='Loading';buf=await ac.decodeAudioData(await(await fetch(base+BT.src)).arrayBuffer())}if(!on||me!=go)return;src=ac.createBufferSource();src.buffer=buf;src.loop=true;src.loopStart=BT.lead;src.loopEnd=BT.lead+BT.len;src.connect(ac.destination);t0=ac.currentTime+.03;src.start(t0,BT.lead)}catch(e){src=null;au=au||new Audio(base+BT.src);au.loop=true;au.currentTime=BT.lead;await au.play().catch(()=>{on=false})}u=Math.floor(u)+1;lab()}
function stop(){on=false;if(src){try{src.stop()}catch(e){}src=null}au&&au.pause();lab()}
/* a click anywhere in the section, the button included, plays or stops */
$('.snd').onclick=()=>on?stop():play();
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&on)stop()}).observe($('.snd'));document.addEventListener('visibilitychange',()=>document.hidden&&on&&stop());
const pos=()=>src?Math.max(0,ac.currentTime-t0)%BT.len:au&&!au.paused?Math.max(0,au.currentTime-BT.lead)%BT.len:-1;let lb=-1;
let pv=0,ft=1;function fr(n){const d=Math.min(.05,(n-pv)/1000);pv=n;if(!RM&&L.some(l=>l.k=='G'&&l.c._v))sweep(d);for(const l of L){if(!l.c._v)continue;const rs=size(l.c);if(l.k=='G'){if(rs||ft||!l.done){l.s.f(l.x,0,l.c.width,l.c.height);l.done=1}continue}if(RM){if(rs||!l.done){l.s.f(l.x,l.k=='lockup'?5:l.s.d*.3,l.c.width,l.c.height,l.o);l.done=1}continue}l.t+=d;l.s.f(l.x,l.t,l.c.width,l.c.height,l.o)}
if(sc._v){size(sc);const p=on?pos():-1;let tg=0;if(p>=0){tg=+BT.e[Math.min(BT.e.length-1,Math.floor(p*30))]/9;const k=Math.floor(p/BT.p/4);if(k!=lb){if(lb>=0)u=Math.floor(u)+1;lb=k}else u=Math.min(Math.floor(u)+.99,u+d/2)}else{lb=-1;if(!RM)u+=d/2}b=tg>b?tg:b*Math.exp(-d*9);if(RM)b=0;ph+=RM?0:d*(1.2+b*5);SC.sound.f(sx,u,sc.width,sc.height,{T:1,b,ph,z:innerWidth<801?.6:.5})}ft=0;requestAnimationFrame(fr)}
Promise.all([document.fonts.load('900 40px Unbounded'),document.fonts.load('600 40px Outfit'),document.fonts.load('500 40px Outfit')]).finally(()=>{ft=1;requestAnimationFrame(fr)})})();
