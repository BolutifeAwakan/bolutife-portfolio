/* Tension: the pattern engine and the small maker built on it. No dependencies.
   Fixed: cells are twice as wide as tall, rows only move sideways in half-cell steps, the colour order never changes. */
window.Tension=(()=>{
const C={Ink:'#1C1A18',Plum:'#170A1F',Cream:'#F6F1EA',Blue:'#2741B5',Sun:'#F7C93B',Lilac:'#C9B8FF',Blush:'#F49AC1',Orange:'#F2994A',Red:'#E3262C',Green:'#2E9E6B',Violet:'#6A3BF2',Pink:'#FF5FA2'};
const ORDER=['Sun','Red','Lilac','Blue','Orange','Blush','Cream','Lilac','Sun','Red','Orange','Blue','Violet','Pink','Cream','Green'].map(k=>C[k]);
const WAVE=[0,1.15,1.96,2.19,1.78,.84,-.35,-1.44,-2.09,-2.14,-1.55,-.51];
const mod=(a,n)=>((a%n)+n)%n,half=v=>Math.round(v*2)/2,wave=p=>{const f=Math.floor(p),u=p-f,a=WAVE[mod(f,12)];return a+(WAVE[mod(f+1,12)]-a)*u};
const SHAPES={wave:'Wave',pull:'Pull',zigzag:'Zigzag',stripes:'Stripes',climb:'Climb',open:'Open',hill:'Hill',bird:'Fold'};
const FORMATS={'Post 4:5':[1080,1350],'Square 1:1':[1080,1080],'Story 9:16':[1080,1920],'Screen 16:9':[1920,1080],'Banner 3:1':[2400,800]};
const FILLS=new Set(['wave','pull','zigzag','stripes']);

/* rows(p) returns rectangles in pixels: [x,y,w,h,colour]. p.t moves the pattern, in rows. */
function rects(p,W,H){
  const cw=W/p.cells,ch=cw/2,n=Math.ceil(H/ch-1e-6),out=[],O=FILLS.has(p.shape)?ORDER:ORDER.filter(c=>c!=C[p.bg]),col=i=>O[mod(i+p.start,O.length)],k=p.amount,t=p.t||0;
  const put=(a,b,y,i)=>{a=Math.max(0,a);b=Math.min(W,b);if(b-a>.01)out.push([a,y,b-a,ch,col(i)])};
  for(let r=0;r<n;r++){const y=r*ch,up=n-1-r;
    if(FILLS.has(p.shape)){let s=0;const u=r-t;
      if(p.shape=='wave')s=wave(u)*k/3;else if(p.shape=='zigzag')s=(Math.abs(mod(u,12)-6)-3)*k/3.2;
      else if(p.shape=='pull'){const d=(r-(n-1)/2)/Math.max(3,n*.17);s=-k*1.5*Math.exp(-d*d)*(.5+.5*Math.cos(t*.52))}
      s=half(s)*cw;for(let i=Math.floor(-s/cw)-1;i*cw+s<W;i++)put(i*cw+s,(i+1)*cw+s,y,i);continue}
    /* corner shapes: the edge steps, and the colours follow the edge */
    const h=Math.max(3,n*(.2+k*.11)),v=up/h;if(v>1&&(p.shape=='climb'||p.shape=='hill'))continue;const c2=p.cells;let e,flow=Math.floor(t);
    if(p.shape=='climb'){e=half(c2*(.22+.8*Math.pow(v,1.25))+wave(up)*.45);for(let j=0;e+j<c2+1;j++)put((e+j)*cw,(e+j+1)*cw,y,j-flow)}
    else if(p.shape=='open'){const q=Math.abs(up/n-.2)/(.16+k*.11);if(q>=1)continue;e=half(c2/2*(1-q)*(.5+k*.09));if(up<1)e=c2/2;for(let j=0;j<=e+1;j++){const a=(e-j)*cw;put(Math.max(0,a-cw),a,y,j-flow);put(W-a,W-Math.max(0,a-cw),y,j-flow)}}
    else if(p.shape=='hill'){e=half(c2/2*Math.sqrt(1-v*v)*.98);for(let j=0;j<Math.ceil(e);j++){const L=c2/2-e+j,b=Math.min(L+1,c2/2);put(L*cw,b*cw,y,j-flow);put(W-b*cw,W-L*cw,y,j-flow)}}
    else{const m=mod(up-t,10),z=m<5?m:10-m;e=half(c2*(.86-k*.07)-(z-2.5)*.9);for(let j=0;e+j<c2+1;j++)put((e+j)*cw,(e+j+1)*cw,y,j-flow)}
  }return out}
function paint(x,p,W,H){x.fillStyle=C[p.bg]||p.bg;x.fillRect(0,0,W,H);for(const [a,y,w,h,c] of rects(p,W,H)){const X=Math.round(a),Y=Math.round(y);x.fillStyle=c;x.fillRect(X,Y,Math.round(a+w)-X,Math.round(y+h)-Y)}}
function svg(p,W,H){const by={};for(const [a,y,w,h,c] of rects(p,W,H)){const f=v=>+v.toFixed(2);(by[c]??=[]).push(`M${f(a)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`)}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges"><rect width="${W}" height="${H}" fill="${C[p.bg]}"/>${Object.entries(by).map(([c,d])=>`<path fill="${c}" d="${d.join('')}"/>`).join('')}</svg>`}

function mount(root,opt={}){
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const p={shape:'wave',amount:3,cells:12,start:0,bg:'Blue',t:0},s={fmt:'Post 4:5',play:!still};
  root.classList.add('tm');
  root.innerHTML=`<div class="tm-stage"><canvas role="img" aria-label="Your pattern"></canvas></div>
  <form class="tm-ui" onsubmit="return false">
   <fieldset class="tm-shapes"><legend>Shape</legend><div>${Object.entries(SHAPES).map(([k,n])=>`<label><input type="radio" name="tmshape" value="${k}"${k==p.shape?' checked':''}><canvas width="96" height="72" data-k="${k}"></canvas><span>${n}</span></label>`).join('')}</div></fieldset>
   <label class="tm-r"><span>Tension</span><input type="range" name="amount" min="0" max="6" step=".5" value="${p.amount}"></label>
   <label class="tm-r"><span>Square size</span><input type="range" name="size" min="0" max="10" step="1" value="6"></label>
   <label class="tm-r"><span>First colour</span><input type="range" name="start" min="0" max="15" step="1" value="0"></label>
   <fieldset class="tm-bg"><legend>Background</legend><div>${['Blue','Plum','Ink','Cream','Sun','Red','Lilac','Blush','Green'].map(b=>`<label title="${b}"><input type="radio" name="tmbg" value="${b}" aria-label="${b}"${b==p.bg?' checked':''}><i style="background:${C[b]}"></i></label>`).join('')}</div></fieldset>
   <label class="tm-f"><span>Format</span><select name="fmt">${Object.keys(FORMATS).map(f=>`<option>${f}</option>`).join('')}</select></label>
   <div class="tm-b"><button type="button" data-a="mix">Surprise me</button><button type="button" data-a="play"></button></div>
   <div class="tm-b tm-s"><button type="button" data-a="png">Save PNG</button><button type="button" data-a="svg">Save SVG</button><button type="button" data-a="copy">Copy SVG</button></div>
   <p class="tm-m" role="status"></p>
  </form>`;
  const $=q=>root.querySelector(q),cv=$('.tm-stage canvas'),x=cv.getContext('2d'),msg=$('.tm-m'),say=t=>{msg.textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>msg.textContent='',4000)};
  const SZ=[28,24,22,20,18,16,14,12,10,8,6];
  const draw=()=>{const [W,H]=FORMATS[s.fmt],k=1080/Math.max(W,H);const w=Math.round(W*k),h=Math.round(H*k);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
    const v=+$('[name=size]').value,wide=W/H;p.cells=Math.max(4,Math.round(SZ[v]*(wide>1?Math.min(wide,2.2):1)));paint(x,p,w,h)};
  const thumbs=()=>root.querySelectorAll('.tm-shapes canvas').forEach(c=>paint(c.getContext('2d'),{...p,shape:c.dataset.k,cells:8,amount:3.5,t:0},96,72));
  const lab=()=>{$('[data-a=play]').textContent=s.play?'Pause':'Move';root.classList.toggle('fills',FILLS.has(p.shape))};
  root.addEventListener('input',e=>{const n=e.target.name,v=e.target.value;if(n=='tmshape')p.shape=v;if(n=='amount')p.amount=+v;if(n=='start')p.start=+v;if(n=='tmbg')p.bg=v;if(n=='fmt')s.fmt=v;if(n=='start'||n=='tmbg')thumbs();lab();draw()});
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const save=async(kind)=>{const [W,H]=FORMATS[s.fmt];const name=`tension-${p.shape}-${W}x${H}.${kind}`;let data;
    if(kind=='svg')data=new Blob([svg(p,W,H)],{type:'image/svg+xml'});else{const c=document.createElement('canvas');c.width=W*2;c.height=H*2;paint(c.getContext('2d'),p,W*2,H*2);data=await new Promise(r=>c.toBlob(r,'image/png'))}
    if(window.claude&&claude.use){const d=await claude.use('downloads');if(!d){say('Saving isn’t available in this view. Copy SVG works everywhere.');return}try{await d.save({filename:name,data});say('Saved.')}catch(e){say('Not saved.')}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);say('Saved.')}};
  root.addEventListener('click',async e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
    if(a=='play'){s.play=!s.play;lab()}
    if(a=='mix'){p.shape=pick(Object.keys(SHAPES).filter(k=>k!='stripes'&&k!=p.shape));p.amount=pick([1.5,2,2.5,3,3.5,4,5]);p.start=Math.floor(Math.random()*16);p.bg=pick(['Blue','Plum','Cream','Sun','Red','Lilac','Blush','Green'].filter(b=>b!=p.bg));p.t=Math.floor(Math.random()*12);
      root.querySelector(`[value=${p.shape}]`).checked=true;root.querySelector(`[name=tmbg][value=${p.bg}]`).checked=true;$('[name=amount]').value=p.amount;$('[name=start]').value=p.start;$('[name=size]').value=pick([4,5,6,7,8]);thumbs();lab();draw()}
    if(a=='png'||a=='svg')save(a);
    if(a=='copy'){const [W,H]=FORMATS[s.fmt];try{await navigator.clipboard.writeText(svg(p,W,H));say('Copied. Paste it into Figma.')}catch(_){say('Your browser blocked copying.')}}});
  thumbs();lab();draw();
  /* moves one row at a time, then rests: the same rhythm as the logo film */
  let last=0,acc=0,on=false;const loop=t=>{if(!on)return;const dt=Math.min(60,t-last);last=t;if(s.play&&!document.documentElement.classList.contains('paused')){acc+=dt;const c=acc/(FILLS.has(p.shape)?520:420),f=Math.floor(c),u=Math.min(1,(c-f)*1.9);p.t=f+(1-Math.pow(1-u,3));draw()}requestAnimationFrame(loop)};
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false}).observe(root);
}
return {C,ORDER,WAVE,wave,rects,paint,svg,mount,SHAPES}})();
