/* The Work Summit case study, version three. Vanilla JS, no dependencies. Needs words.js and tension.js first.
   One rule behind all of it: work holds still, everything else moves. Every module plays by itself while it is on screen. */
(()=>{
const {C,ORDER,WAVE,wave}=Tension,W=window.TWS_WORDS,html=document.documentElement;
const A='/assets/case/the-work-summit/assets/';const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),out=t=>1-Math.pow(1-t,3),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,half=v=>Math.round(v*2)/2,mod=(a,n)=>((a%n)+n)%n;
const word=t=>{const [w,h,d]=W[t];return `<svg class="w" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}"><path d="${d}"/></svg>`};
const dark=new Set(['Ink','Plum','Blue','Red','Violet']);const on=k=>dark.has(k)?C.Cream:C.Plum;
html.classList.add('tws-js');$$('b[data-w]').forEach(b=>b.innerHTML=word(b.dataset.w));
const paused=()=>html.classList.contains('tws-paused');
const hold=$('.hold');hold.onclick=()=>{const p=html.classList.toggle('tws-paused');hold.textContent=p?'Play motion':'Pause motion';hold.setAttribute('aria-pressed',p)};addEventListener('scroll',()=>hold.classList.toggle('v',scrollY>innerHeight*.7),{passive:true});

/* clock: fn(ms since first seen), only while visible and not paused */
function play(el,fn){let on=false,last=0,e=0;const f=t=>{if(!on)return;const d=Math.min(50,t-last);last=t;if(!paused()){e+=d;fn(e,d)}requestAnimationFrame(f)};new IntersectionObserver(q=>{const v=q[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(f)}else if(!v)on=false},{threshold:.01}).observe(el)}
/* beat: fn(i) every ms while at least a third is on screen */
function beat(el,ms,fn,th=.3){let i=0,acc=ms,on=false,last=0;const f=t=>{if(!on)return;const d=Math.min(80,t-last);last=t;if(!paused()&&!el.matches('.hover')){acc+=d;if(acc>=ms){acc=0;fn(i++)}}requestAnimationFrame(f)};new IntersectionObserver(q=>{const v=q[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(f)}else if(!v)on=false},{threshold:th}).observe(el);return {set(n){i=n;acc=0}}}
function once(el,fn,m='0px 0px -12% 0px'){new IntersectionObserver((e,o)=>{if(e.some(q=>q.isIntersecting)){o.disconnect();fn()}},{rootMargin:m}).observe(el)}
function fit(cv,cb){const go=()=>{const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();if(!r.width)return;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cb(cv.width,cv.height,r.width)};go();new ResizeObserver(go).observe(cv)}
function grid(cv,cells){const x=cv.getContext('2d');const g={W:0,H:0,cw:1,ch:1};fit(cv,(w,h,css)=>{g.W=w;g.H=h;g.cw=w/cells(css);g.ch=g.cw/2;g.last&&g.draw(g.last)});
  g.draw=s=>{g.last=s;const n=Math.ceil(g.H/g.ch);for(let r=0;r<n;r++){const o=s(r,n)*g.cw,y=Math.round(r*g.ch),h=Math.round((r+1)*g.ch)-y;for(let i=Math.floor(-o/g.cw)-1;i*g.cw+o<g.W;i++){x.fillStyle=ORDER[mod(i,16)];const a=Math.round(i*g.cw+o);x.fillRect(a,y,Math.round((i+1)*g.cw+o)-a,h)}}};return g}
const wipeIn=(el,ms=460,delay=0)=>el.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],{duration:ms,delay,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
const wipeOut=(el,ms=240,delay=0)=>el.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],{duration:ms,delay,easing:'cubic-bezier(.6,0,.8,.3)',fill:'both'});
/* stair wipe: three steps from the right edge */
const stair=(im,ms=620,lag=110,done)=>{const t0=performance.now();const f=t=>{const p=[0,1,2].map(k=>100-out(clamp((t-t0-(2-k)*lag)/ms))*100);im.style.clipPath=`polygon(${p[0]}% 0,100% 0,100% 100%,${p[2]}% 100%,${p[2]}% 66.7%,${p[1]}% 66.7%,${p[1]}% 33.4%,${p[0]}% 33.4%)`;t-t0<ms+lag*2?requestAnimationFrame(f):(im.style.clipPath='none',done&&done())};f(t0)};

/* cover: the approved logo film, drawn live. Do not change the numbers.
   The grid is measured from the logo, so every edge of the three blocks falls on a row or a column:
   two rows for THE, two for WORK, three for SUMMIT; two columns per step, four across the shared width.
   Units are the logo's own: 822.46 wide, 364.86 high. */
{const el=$('[data-m=film]'),cv=$('canvas',el),lk=$('.lock',el),x=cv.getContext('2d');
 const SEQ=['Blush','Cream','Lilac','Sun','Red','Orange','Blue','Violet','Pink','Cream','Green','Sun','Red','Lilac','Blue','Orange'].map(k=>C[k]);
 const HF=[0,.5,1,1.5,2,2,1.5,1,.5,0,-.5,-1,-1.5,-2,-2,-1.5,-1,-.5]; /* half a square per row */
 const RH=107.667/2,LH=364.86,LW=822.46,AH=11*RH+LH,AW=AH*1.5,SC=(AW-LW)/6,ty=5*RH;
 const XS=[0,1,2].map(i=>i*SC).concat([0,1,2,3].map(i=>3*SC+i*199.15/2),[0,1,2,3,4].map(i=>3*SC+398.29+i*(LW-398.29)/4));
 const X=u=>{if(u<=0)return u*SC;if(u>=11)return XS[11]+(u-11)*SC;const i=Math.floor(u);return XS[i]+(XS[i+1]-XS[i])*(u-i)};
 const Y=r=>r<=9?r*RH:r<=12?ty+215.333+(r-9)*(LH-215.333)/3:ty+LH+(r-12)*RH;
 const hf=v=>{const f=Math.floor(v),u=v-f,a=HF[mod(f,18)];return a+(HF[mod(f+1,18)]-a)*u};
 /* motion: bars, then the rows settle from the ground up, then the wave climbs one row at a time. The logo never moves. ms */
 const T0=900,ROW=420,LAG=70,REST=1500,STEP=1100,E0=T0+17*LAG+ROW+REST;
 const off=(r,t)=>{const q=17-clamp(r,0,17),a=out(clamp((t-T0-q*LAG)/ROW));let p=0;if(t>E0){const c=(t-E0)/STEP;p=Math.floor(c)+io(clamp((c%1)*2.4-clamp(r,0,17)*.03))}return -1+hf(r+p)*a};
 let CW,CH,k,gx,gy,last=still?E0:0;
 const at=t=>{last=t;const r0=Math.floor(-gy/k/RH)-1;for(let r=Math.min(0,r0);;r++){const y=Math.round(gy+Y(r)*k),y2=Math.round(gy+Y(r+1)*k);if(y>=CH)break;if(y2<=0)continue;const o=off(r,t);
  let i=Math.floor(-gx/k/SC-o)-1;for(;;i++){const p=Math.round(gx+X(i+o)*k),q=Math.round(gx+X(i+1+o)*k);if(p>=CW)break;if(q<=0)continue;x.fillStyle=SEQ[mod(i,16)];x.fillRect(p,y,q-p,y2-y)}}};
 fit(cv,(w,h,css)=>{CW=w;CH=h;k=w/h>1.3?h/AH:Math.min(h/AH,w/(LW/.84));gx=(w-AW*k)/2;gy=(h-AH*k)/2;const d=css/w;lk.style.cssText=`left:${(gx+3*SC*k)*d}px;top:${(gy+ty*k)*d}px;width:${LW*k*d}px;height:${LH*k*d}px;transform:none`;at(last)});
 if(!still)play(el,at);
 const v=$('video',el),b=$('button',el),done=()=>{el.classList.remove('on');v.hidden=true;b.textContent='Play with sound'};b.onclick=()=>{if(el.classList.contains('on')){v.pause();done()}else{el.classList.add('on');v.hidden=false;v.currentTime=0;v.play();b.textContent='Close'}};v.onended=done}

/* the brand before: one frame that keeps turning */
{const el=$('[data-m=old]');const D=[['was-1','HR Crunch 2.0 flyer, March 2025'],['was-2','The first Africa Workforce Summit flyer, June 2025'],['old-logo','The African Workforce Summit logo','lg'],['was-3','The Fuse speaker line-up, 2025'],['was-4','Community partner post, 2025']];
 el.innerHTML=D.map(([n,a,k],i)=>`<div class="${k||''}" style="--c:#ece4d8;z-index:${i?0:1}"><img src="${A}${n}.webp" alt="${a}"></div>`).join('');const d=$$('div',el);let z=2;if(!still)beat(el,2200,i=>{if(!i)return;const q=d[i%d.length];q.style.zIndex=++z;stair(q,560,90)})}

/* 1 questions */
{const Q=[['Sun',['How do I get in?','Am I being paid what I’m worth?'],38],['Lilac',['Will AI change what I do?','How do I get better at this?'],44],['Blush',['Should I leave the country?','Who is hiring?'],36],['Orange',['How do I build something that makes jobs?','Where do I start?'],50],['Green',['What lets good work happen?','Is work working?'],40]];
 $('[data-m=ask]').innerHTML=Q.map(([c,q,d])=>{const s=q.concat(q).map(t=>`<span>${t}</span>`).join('');return `<div style="background:${C[c]};--d:${d}s"><p>${s}<span aria-hidden="true" style="display:contents">${s}</span></p></div>`}).join('')}

/* 2 potential, work, outcome */
{const el=$('[data-m=mid]'),b=$$('b',el);const L=i=>[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}];const go=()=>b.forEach((x,i)=>x.animate(L(),{duration:560,delay:[0,900,1900][i],easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'}));if(!still)beat(el,6400,go)}

/* 3 five ways */
{const el=$('[data-m=five]');const D=[['enter','Sun','ENTER','ENTREE','How do I get in?','Students, graduates, anyone looking for the first way in'],['grow','Green','GROW','GROWER','How do I get better, move up and earn more?','People with a job who want the next one to be better'],['create','Red','CREATE','CREATOR','How do I build something that makes jobs?','Founders, business owners, independents'],['lead','Blue','LEAD','LEADER','How do I build a team that does good work?','Managers, executives, employers'],['shape','Lilac','SHAPE','SHAPER','What would make work better for everyone?','Policymakers, researchers, educators']];
 el.innerHTML=D.map(([k,c,v,n,q,p],i)=>`<button type="button" aria-expanded="${!i}" style="--c:${C[c]};--t:${c=='Red'||c=='Blue'?C.Cream:C.Plum}"><span class="v">${word(v)}</span><span class="in">${word(n)}<span class="q">${q}</span><span class="p">${p}</span></span><canvas class="gr" data-c="${c}" data-s0="${i*3}"></canvas></button>`).join('');
 $$('.gr',el).forEach(c=>{const x=c.getContext('2d');let W,H;const d=t=>W&&Tension.paint(x,{shape:'climb',amount:6,cells:innerWidth<=760?9:11,start:+c.dataset.s0,bg:c.dataset.c,t},W,H);fit(c,(w,h)=>{W=w;H=h;d(0)});if(!still)play(c,e=>{if(c.closest('button').getAttribute('aria-expanded')=='true'){const q=e/1300,f=Math.floor(q);d(f)}})});
 const b=$$('button',el),show=i=>b.forEach((x,j)=>x.setAttribute('aria-expanded',j==i));const t=still?0:beat(el,3000,i=>show(i%5));b.forEach((x,i)=>x.onclick=()=>{show(i);t&&t.set(i+1);el.classList.add('hover')});el.onpointerleave=()=>el.classList.remove('hover');
 /* rotated labels need swapped sizes */
 $$('.v',el).forEach(v=>{const g=$('svg',v),[,,vw,vh]=g.getAttribute('viewBox').split(' ').map(Number);const f=()=>{const m=innerWidth<=760,h=m?18:clamp(innerWidth*.02,20,34),w=h*vw/vh;g.style.cssText=`width:${w}px;height:${h}px;`+(m?'':`transform-origin:0 0;transform:translateX(${h}px) rotate(90deg)`);v.style.width=(m?w:h)+'px';v.style.height=(m?h:w)+'px'};f();addEventListener('resize',f)})}

/* 4 engine: WORK never moves */
{const el=$('[data-m=eng]'),t=$('.t b',el),u=$('.u b',el);const S=[['MY','IDENTITY','Blue','Sun','Blush'],['GOOD','QUALITY','Sun','Red','Blue'],['MAKE IT','AGENCY','Lilac','Orange','Violet'],['DO THE','EFFORT','Red','Cream','Sun'],['WORLD OF','SYSTEM','Green','Lilac','Cream'],['THE','SUMMIT','Cream','Blue','Red']];
 const set=([a,b,g,x,y])=>{t.innerHTML=word(a);u.innerHTML=word(b);el.style.backgroundColor=C[g];[[t,x],[u,y]].forEach(([n,k])=>{n.style.setProperty('--b',C[k]);n.style.setProperty('--f',on(k))})};set(S[5]);
 if(!still)beat(el,2300,i=>{wipeOut(t);wipeOut(u,240,70).onfinish=()=>{set(S[i%6]);wipeIn(t);wipeIn(u,460,110)}})}

/* directions: photography, type and colour from each one, cut like a contact strip */
$$('[data-m=tri] .flip').forEach((d,k)=>{const im=$$('img',d);im[0].classList.add('v');/* the poster holds for two beats, then the direction runs */const n=im.length+1;if(!still)setTimeout(()=>beat(d,850,i=>{const q=Math.max(0,i%n-1);im.forEach((m,j)=>m.classList.toggle('v',j==q))},.1),k*280)});

/* rails: always drifting, neighbours in opposite directions, scroll adds a push */
{const R=[[['people-farmer','people-trader','people-rider','people-engineer','people-chef','people-musician','people-danfo','people-welder','people-photographer','people-developer']],[['post-kv','post-joel','post-bird','post-chidinma','post-03','post-kingsley','post-rwanda','post-jay'],['post-semilore','post-programme','post-mercy','post-thanks','post-temitope','post-06','post-chude','post-tomorrow']]];
 $$('[data-m=rails]').forEach((w,k)=>{const ds=R[k].map((l,j)=>{const d=document.createElement('div');d.innerHTML=l.concat(l).map((n,i)=>`<img src="${A}${n}.webp" alt="${i<l.length?n.startsWith('post')?'Slingshot post':'Illustration: '+n.slice(7):''}"${i<l.length?'':' aria-hidden="true"'}>`).join('');w.append(d);return {d,x:0,k:j%2?1:-1}});
  const sp=w.matches('.small')?26:34;let ly=scrollY;play(w,(e,dt)=>{if(still)return;const push=Math.min(60,Math.abs(scrollY-ly))*.25;ly=scrollY;ds.forEach(o=>{const L=o.d.scrollWidth/2;o.x=mod(o.x+(sp*dt/1000+push)*-o.k*-1*(o.k<0?1:1),L);o.d.style.transform=`translate3d(${o.k<0?-o.x:o.x-L}px,0,0)`})})})}

/* logo: 3, 4, 6 become The, Work, Summit once. Then the last word changes: yellow runs along the steps from the shared right edge, and back */
{const el=$('[data-m=steps]');el.style.backgroundColor=C.Blush;fetch(A+'logo.svg').then(r=>r.text()).then(s=>{const doc=new DOMParser().parseFromString(s,'image/svg+xml'),rc=[...doc.querySelectorAll('rect')].map(r=>[+(r.getAttribute('x')||0),+(r.getAttribute('y')||0),+r.getAttribute('width'),+r.getAttribute('height')]),pt=[...doc.querySelectorAll('path')].map(p=>p.getAttribute('d'));
  const K=1.2027,X=x=>1100.7-(960-x)*K,px=[488.12,244.06,0].map(X),Y=[0,144.07,288.14,489],COL=['Lilac','Red','Blue'];
  const n=['3','4','6'].map((k,i)=>{const [,h,d]=W[k],[x,y]=rc[i];return `<path class="n" d="${d}" transform="translate(${x+42} ${y+36}) scale(${74/h})"/>`});
  el.innerHTML=`<svg viewBox="-54 0 1155 489" role="img" aria-label="The Work Summit, then The Work Podcast"><defs><clipPath id="pdc">${[0,1,2].map(i=>`<rect class="cp" y="${Y[i]}" height="${Y[i+1]-Y[i]}"/>`).join('')}</clipPath></defs>${rc.map(([x,y,w,h])=>`<rect class="bk" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}${n.join('')}<g class="ws">${pt.map(d=>`<path d="${d}" fill="#fff"/>`).join('')}</g><g clip-path="url(#pdc)">${px.map((x,i)=>`<rect x="${x}" y="${Y[i]}" width="${1101-x}" height="${Y[i+1]-Y[i]+(i<2?1:0)}" fill="${C.Sun}"/>`).join('')}<g transform="translate(${X(0)} 0) scale(${K})">${TWS_PODCAST.map(d=>`<path d="${d}"/>`).join('')}</g></g></svg>`;
  const R=$$('.bk',el),N=$$('.n',el),P=$$('.ws path',el),V=$$('.cp',el);[...R,...P].forEach(q=>q.style.transformBox='fill-box');
  /* shapes, count 3 4 6, The Work Summit, The Work Podcast, clear, again */
  const at=e=>{const c=e%11600;R.forEach((q,i)=>{q.style.clipPath=`inset(0 0 0 ${100-out(clamp((c-250-i*420)/460))*100}%)`;q.setAttribute('fill',c>2900+i*150?'#000':C[COL[i]]);q.style.visibility=c>8000?'hidden':''});
   N.forEach((q,i)=>{q.setAttribute('fill',on(COL[i]));q.style.opacity=c>620+i*420&&c<2900+i*150?1:0});P.forEach((q,i)=>{q.style.clipPath=`inset(0 ${100-io(clamp((c-3250-i*85)/300))*100}% 0 0)`;q.style.visibility=c>8000?'hidden':''});
   V.forEach((q,i)=>{const L=1101-px[2],a=io(clamp((c-6300-i*130)/950)),b=io(clamp((c-10250-(2-i)*130)/950));/* in from the shared right edge, out to the left */q.setAttribute('x',1101-L*a);q.setAttribute('width',Math.max(0,L*(a-b)))})};
  still?at(5000):play(el,at)})}

/* tension grid: plays by itself from the centre row, hands over the moment you touch it */
{const el=$('[data-m=pull]'),g=grid($('canvas',el),w=>w<700?10:20),h=$('.stone',el);
 const pts=[];for(let r=0;r<16;r++){const w=Math.sqrt(Math.max(0,1-Math.pow((r+.5-8)/8,2))),x=Math.round(50*(1-w)*100)/100;pts.push([x,r*6.25],[x,(r+1)*6.25])}h.style.clipPath='polygon('+pts.map(p=>p.map(v=>v+'%').join(' ')).concat(pts.slice().reverse().map(p=>(100-p[0])+'% '+p[1]+'%')).join(',')+')';
 let lab='';const label=t=>{if(t!=lab){lab=t;h.innerHTML=word(t)}};
 let amp=0,row=6,down=false,sx=0,rel=-1e9,relA=0,now=0,demo=-1;const S=5.2,rows=()=>g.H/g.ch,bump=x=>Math.exp(-(x/S)*(x/S));
 const set=e=>{const b=el.getBoundingClientRect();row=clamp((e.clientY-b.top)/b.height,.12,.88)*rows()},letgo=()=>{relA=amp;rel=now;amp=0;down=false;demo=-1};
 el.addEventListener('pointerdown',e=>{down=true;demo=-1;sx=e.clientX;amp=0;rel=-1e9;set(e);el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!down)return;amp=clamp((e.clientX-sx)/el.clientWidth*(g.W/g.cw),-9,9);set(e)});['pointerup','pointercancel'].forEach(t=>el.addEventListener(t,()=>down&&letgo()));
 el.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();down=true;amp=clamp(amp+d*1.5,-9,9)}});el.addEventListener('keyup',e=>{if(/Arrow(Left|Right)/.test(e.key)&&down)letgo()});
 const f=(e,d)=>{now+=d;if(demo>=0){demo+=d;if(demo<900){row=rows()/2;amp=0}else if(demo<2650)amp=-7.5*io(clamp((demo-900)/1300));else letgo()}
  const s=now-rel;g.draw(r=>{const x=r-row;let v=amp*bump(x);if(s<1500){const w=Math.exp(-Math.pow((Math.abs(x)-s/42)/2.6,2));v+=relA*bump(x)*(1-out(clamp(s/170)))-relA*.34*w*(1-clamp(s/1300))}return half(v)});
  label(s<1500&&!down?'LET GO':'PULL');const cell=el.clientWidth/(g.W/g.cw),q=h.offsetWidth/2,x=el.clientWidth*.5+(amp+(s<170?relA*(1-out(s/170)):0))*cell,y=row/rows()*el.clientHeight;h.style.transform=`translate(${clamp(x,q,el.clientWidth-q)-q}px,${y-q}px)`};
 if(still){label('PULL');amp=-7.5;row=rows()/2;f(0,0)}else{play(el,f);new IntersectionObserver(q=>{if(q[0].isIntersecting&&!down)demo=0},{threshold:.45}).observe(el)}}
Tension.mount($('#maker'));

/* 8 colour takes turns */
{const el=$('[data-m=pal]');const D=[['Sun','TAXI'],['Red','BRAKE LIGHT'],['Lilac','JACARANDA'],['Blue','INDIGO'],['Orange','PAWPAW'],['Blush','HIBISCUS'],['Cream','DUST'],['Violet','NEON'],['Pink','LIPSTICK'],['Green','PALM'],['Plum','PLUM']];el.innerHTML=D.map(([k,n],i)=>`<div class="${i?'':'a'}" style="--c:${C[k]};--t:${on(k)};--r:${W[n][0]/W[n][1]}">${word(n)}<span>${C[k]}</span></div>`).join('');const r=$$('div',el),sh=i=>r.forEach((x,j)=>x.classList.toggle('a',j==i));let t;if(!still)t=beat(el,1900,i=>sh(i%11));r.forEach((x,i)=>{x.onpointerenter=()=>{el.classList.add('hover');sh(i);t&&t.set(i+1)}});el.onpointerleave=()=>el.classList.remove('hover')}

/* headline type: eight rows, leaning by 12, 24 or 36% of the letter height. The box beside it shows real captures of the Figma component in the same state */
{const el=$('[data-m=type]'),cv=$('canvas',el),x=cv.getContext('2d'),F=$$('.fg img',el);let CW,CH,D,last,fi=-1;
 const J=[['PULL',1],['LET GO',-1]],T=[900,1900,2900],L=6000;
 const at=e=>{last=e;const j=Math.floor(e/L)%2,[t,sg]=J[j],c=e%L,[w,h,d]=W[t],sm=CW/D<760,sc=Math.min(CW*(sm?.74:.43)/w,CH*.34/h),ww=w*sc,hh=h*sc,x0=sm?(CW-ww)/2-(sg>0?hh*.12:0):CW*.055,y0=sm?CH*.2:(CH-hh)/2;
  const row=r=>T.reduce((s,a)=>s+io(clamp((c-a-r*30)/340))*.12,0)*(1-io(clamp((c-L+500)/380)));
  x.fillStyle='#ece9e1';x.fillRect(0,0,CW,CH);const P=new Path2D(d);x.fillStyle=C.Plum;
  for(let r=0;r<8;r++){const y=Math.round(y0+r*hh/8),y2=Math.round(y0+(r+1)*hh/8),o=row(r)*hh*(sg>0?1-r/7:r/7);x.save();x.beginPath();x.rect(0,y,CW,y2-y);x.clip();x.translate(x0+o,y0);x.scale(sc,sc);x.fill(P);x.restore()}
  const q=j*4+(c>L-300?0:T.filter(a=>c>a+120).length);if(q!=fi){fi=q;F.forEach((m,i)=>m.classList.toggle('v',i==q))}};
 fit(cv,(w,h)=>{CW=w;CH=h;D=w/cv.clientWidth;at(last??(still?4200:0))});if(!still)play(el,at)}

/* access badges: solid cards with square corners, turning on their lanyards */
{const el=$('[data-m=lany]');const card=(k,c,a)=>`<div class="bd3" style="--c:${c}"><div class="sh"></div><div class="cd"><img src="${A}bf-${k}.webp" alt="${a} access badge"><div class="bk"><img src="${A}logo.svg" alt=""></div><i class="e l"></i><i class="e r"></i><i class="e b"></i><i class="slot"></i></div><img class="st" src="${A}strap.webp" alt=""></div>`;
 el.innerHTML=`<div style="background:${C.Lilac}">${card('speaker','#F5B800','Speaker')}${card('access','#D7322A','All access')}</div><div style="background:${C.Orange}">${card('crew','#ECE3D4','Crew')}${card('host','#2742B0','Host')}</div>`;
 const b=$$('.bd3',el);const at=e=>b.forEach((m,k)=>{const t=e/1000+k*1.9;m.style.transform=`rotate(${Math.sin(t*1.1)*2.6}deg)`;$('.cd',m).style.transform=`rotateX(${Math.sin(t*.9+1)*5}deg) rotateY(${Math.sin(t*.8)*38}deg)`;$('.sh',m).style.transform=`translate(${14-Math.sin(t*.8)*16}px,20px) scaleX(${.72+.28*Math.cos(Math.sin(t*.8)*.66)})`});still?at(300):play(el,at)}

/* stickers float around, bump into each other and turn. Pick one up and throw it */
{const el=$('[data-m=stick]');let z=1;const N=['gist','softlife','email','coffee','clocked','makeit','nice','working','lagos','jollof','sorted','nepa'];
 const P=N.map((n,k)=>{const i=new Image();i.src=`${A}sticker-${n}.webp`;i.alt='';i.draggable=false;el.append(i);const a=k*2.4,o={i,k,x:(k%4+.5)/4,y:(Math.floor(k/4)+.5)/3,vx:Math.cos(a)*46,vy:Math.sin(a)*40,r:(k%2?1:-1)*(6+k),w:(k%2?1:-1)*(7+k%5),d:false};let lx,ly,lt;
  i.onpointerdown=e=>{o.d=true;lx=e.clientX;ly=e.clientY;lt=e.timeStamp;i.style.zIndex=++z;i.setPointerCapture(e.pointerId)};
  i.onpointermove=e=>{if(!o.d)return;const dt=Math.max(8,e.timeStamp-lt)/1000,dx=e.clientX-lx,dy=e.clientY-ly;o.x+=dx;o.y+=dy;o.vx=clamp(dx/dt,-700,700);o.vy=clamp(dy/dt,-700,700);lx=e.clientX;ly=e.clientY;lt=e.timeStamp;put(o)};i.onpointerup=i.onpointercancel=()=>o.d=false;return o});
 let BW=0,BH=0,sz=100;const put=o=>o.i.style.transform=`translate(${o.x-sz/2}px,${o.y-sz/2}px) rotate(${o.r}deg)`;
 /* Each sticker collides with its real outline: the convex hull of its opaque pixels, turned with the sticker.
    Rounded squares meet corner to corner and circles meet at their rims, and every sticker stops exactly at the edges. */
 const box=[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45]];P.forEach(o=>o.h=box);
 const shape=o=>{const n=88,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(o.i,0,0,n,n);let d;try{d=x.getImageData(0,0,n,n).data}catch(e){return}
  const pts=[];for(let y=0;y<n;y++){let l=-1,r=-1;for(let q=0;q<n;q++)if(d[(y*n+q)*4+3]>110){if(l<0)l=q;r=q}if(l>=0){pts.push([l,y],[r+1,y],[l,y+1],[r+1,y+1])}}if(pts.length<3)return;
  pts.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],hi=[];for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(hi.length>1&&cr(hi[hi.length-2],hi[hi.length-1],p)<=0)hi.pop();hi.push(p)}
  let h=lo.slice(0,-1).concat(hi.slice(0,-1));if(h.length>32){const k=h.length/32;h=Array.from({length:32},(_,i)=>h[Math.round(i*k)%h.length])}o.h=h.map(([u,v])=>[u/n-.5,v/n-.5])};
 P.forEach(o=>o.i.complete&&o.i.naturalWidth?shape(o):o.i.addEventListener('load',()=>shape(o),{once:true}));
 const poly=o=>{const a=o.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return o.h.map(([u,v])=>[o.x+(u*c-v*s)*sz,o.y+(u*s+v*c)*sz])};
 const proj=(q,ax,ay)=>{let mn=1e9,mx=-1e9;for(const p of q){const t=p[0]*ax+p[1]*ay;if(t<mn)mn=t;if(t>mx)mx=t}return [mn,mx]};
 const sat=(a,b)=>{let best=1e9,nx=0,ny=0;for(const q of [a,b])for(let i=0;i<q.length;i++){const p=q[i],r=q[(i+1)%q.length];let ax=p[1]-r[1],ay=r[0]-p[0];const l=Math.hypot(ax,ay);if(!l)continue;ax/=l;ay/=l;const [a0,a1]=proj(a,ax,ay),[b0,b1]=proj(b,ax,ay),ov=Math.min(a1,b1)-Math.max(a0,b0);if(ov<=0)return null;if(ov<best){best=ov;nx=ax;ny=ay}}return [nx,ny,best]};
 const lay=()=>{const w=el.clientWidth,h=el.clientHeight;P.forEach(o=>{o.x=BW?o.x/BW*w:o.x*w;o.y=BH?o.y/BH*h:o.y*h});BW=w;BH=h;sz=P[0].i.offsetWidth||100;P.forEach(put)};lay();new ResizeObserver(lay).observe(el);
 const walls=o=>{const q=poly(o);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const p of q){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
  if(x0<0){o.x-=x0;if(o.vx<0){o.vx*=-1;o.w*=-1}}else if(x1>BW){o.x-=x1-BW;if(o.vx>0){o.vx*=-1;o.w*=-1}}if(y0<0){o.y-=y0;if(o.vy<0){o.vy*=-1;o.w*=-1}}else if(y1>BH){o.y-=y1-BH;if(o.vy>0){o.vy*=-1;o.w*=-1}}};
 const step=(e,ms)=>{const t=ms/1000;P.forEach(o=>{if(o.d)return;const sp=Math.hypot(o.vx,o.vy)||1;const aim=52,f=1+(aim/sp-1)*Math.min(1,t*.9);o.vx*=f;o.vy*=f;o.x+=o.vx*t;o.y+=o.vy*t;o.r+=o.w*t});
  for(let it=0;it<3;it++){const Q=P.map(poly);for(let a=0;a<P.length;a++)for(let b=a+1;b<P.length;b++){const A=P[a],B=P[b];if(Math.hypot(B.x-A.x,B.y-A.y)>sz*1.42)continue;const hit=sat(Q[a],Q[b]);if(!hit)continue;let [nx,ny,ov]=hit;if((B.x-A.x)*nx+(B.y-A.y)*ny<0){nx=-nx;ny=-ny}
   const ka=A.d?0:B.d?1:.5,kb=B.d?0:A.d?1:.5;A.x-=nx*ov*ka;A.y-=ny*ov*ka;B.x+=nx*ov*kb;B.y+=ny*ov*kb;Q[a]=poly(A);Q[b]=poly(B);
   const v=(A.vx-B.vx)*nx+(A.vy-B.vy)*ny;if(v>0){A.vx-=v*nx;A.vy-=v*ny;B.vx+=v*nx;B.vy+=v*ny;A.w*=-1;B.w*=-1}}}
  P.forEach(o=>{if(!o.d)walls(o)});P.forEach(put)};
 if(!still)play(el,step)}

/* guide collage */
{const el=$('[data-m=guide]');['03','06','15','16','12','23','25','28','26','30','33','31','39','40','43','47','49','51','52','56','59','57','66','64'].forEach((n,i)=>{const m=new Image();m.src=`${A}gp-${n}.webp`;m.width=900;m.height=506;m.alt=`Brand guide page ${+n}`;m.style.setProperty('--i',i);el.append(m)});once(el,()=>el.classList.add('in'))}

if(!still)$$('[data-s]').forEach(f=>once(f,()=>stair($('img',f))));else $$('[data-s] img').forEach(i=>i.style.clipPath='none');
$$('[data-r]').forEach(e=>once(e,()=>e.classList.add('in')));
})();
