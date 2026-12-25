(()=>{const {G,C,GC,CT,CL,WD,CB}=MD,P={},S={},cols=['wht','yel','red','grn','sky','org'];
for(const k in G){P[k]=new Path2D(G[k][0]);S[k]=new Path2D(G[k][1])}
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,mod=(a,b)=>((a%b)+b)%b;
const eo=t=>1-Math.pow(1-cl(t),4),back=t=>{t=cl(t);const s=1.5;return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)},io=t=>{t=cl(t);return t<.5?8*t**4:1-Math.pow(-2*t+2,4)/2};
const col=c=>C[c]||c;
/* one glyph in a cell. sx, sy and r animate it about its middle */
function gl(x,k,c,X,Y,s,o={}){x.save();x.translate(X+s/2,Y+s/2);o.r&&x.rotate(o.r);x.scale((o.sx??1)*s/1000,(o.sy??1)*s/1000);x.translate(-500,-500);x.fillStyle=col(c);x.fill(P[k],'evenodd');x.restore()}
function tile(x,k,b,f,X,Y,s,o={}){if(b){x.fillStyle=col(b);x.fillRect(X,Y,s+.6,s+.6)}x.save();x.beginPath();x.rect(X,Y,s+.6,s+.6);x.clip();gl(x,k,f,X+(o.dx||0),Y+(o.dy||0),s,o);x.restore()}
/* rings are the silhouette stroked wider and wider */
function rings(x,k,a,b,cx,cy,s,ph,step=62,wob=0,R=1500){x.save();x.translate(cx,cy);x.scale(s,s);x.translate(-500,-500);x.lineJoin='round';const n=Math.ceil(R/s/step)+1;
 for(let i=n;i>=0;i--){const d=(i+mod(ph,2)-1)*step+(wob?Math.sin(i*.55-ph*3.1)*wob:0);if(d<=0)continue;const c=col(i%2?a:b);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=d*2;x.stroke(S[k]);x.fill(S[k])}x.restore()}
const FU='900 px Unbounded';function T(x,t,X,Y,s,c,al='left',f='900 $px Unbounded'){x.font=f.replace('$',s);x.fillStyle=col(c);x.textAlign=al;x.fillText(t,X,Y)}
const WP={};for(const k in WD)WP[k]=new Path2D(WD[k][0]);
/* background type: runs edge to edge, one clean outline per word, no crossing strokes. rows = the words that repeat */
function ghost(x,W,H,c,s,off=0,lw,rows=['MAKE','MUSIC','LAGOS']){x.save();x.strokeStyle=c;x.lineJoin='round';const n=rows.length,g=s*.93;let y=-s*.4-mod(off,g*n),i=0;while(y<H+s){x.save();x.translate(s*.15,y);x.scale(s/1000,s/1000);x.lineWidth=(lw||s*.009)*1000/s;for(let k=i,X=0;X*s/1000<W;k++){const w=rows[k%n];x.stroke(WP[w]);X+=WD[w][1]+300;x.translate(WD[w][1]+300,0)}x.restore();y+=g;i++}x.restore()}
function lock(x,city,X,Y,s,fn){for(const [i,[k,cx,cy,b,f]] of CT[city].entries()){const o=fn?fn(i,cx,cy):{};if(o===null)continue;tile(x,k,b,f,X+cx*s,Y+cy*s+(o.ty||0),s,o)}}
const bump=(t,at,d=.42)=>{const u=(t-at)/d;return u<0||u>1?0:Math.sin(u*Math.PI)*(1-u*.35)};
const morph={};function pts(k){if(morph[k])return morph[k];const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d','M'+G[k][0].split('M')[1]);const L=e.getTotalLength(),a=[];for(let i=0;i<1400;i++){const p=e.getPointAtLength(L*i/1400);a.push([p.x,p.y])}
 let ar=0;a.forEach((p,i)=>{const q=a[(i+1)%1400];ar+=p[0]*q[1]-q[0]*p[1]});if(ar<0)a.reverse();return morph[k]=a}
const al={};function align(a,b){const key=a+b;if(al[key])return al[key];const A=pts(a),B=pts(b);let best=1e18,o=0;for(let s=0;s<1400;s+=3){let d=0;for(let i=0;i<1400;i+=6){const q=B[(i+s)%1400];d+=(A[i][0]-q[0])**2+(A[i][1]-q[1])**2}if(d<best){best=d;o=s}}return al[key]=o}
function mo(x,a,b,u,c,X,Y,s){const A=pts(a),B=pts(b),o=align(a,b);x.save();x.translate(X,Y);x.scale(s/1000,s/1000);x.fillStyle=col(c);x.beginPath();for(let i=0;i<1400;i++){const q=B[(i+o)%1400],px=lerp(A[i][0],q[0],u),py=lerp(A[i][1],q[1],u);i?x.lineTo(px,py):x.moveTo(px,py)}x.fill();x.restore()}
const SC={
 /* tile lockup builds on the beat, then the letters bounce in time */
 lockup:{d:16,f(x,t,W,H,o={}){const bg='#009DEA';x.fillStyle=bg;x.fillRect(0,0,W,H);ghost(x,W,H,'#018BD2',Math.max(W,H)*.17,t*(o.free?18:Math.max(W,H)*.17*.93*3/8));
  const s=o.s||Math.min(W*.82/5,H*(o.hh||.62)/3),X=o.x??(W-5*s)/2,Y=o.y??(H-3*s)/2,T0=t;
  lock(x,'LAGOS',X,Y,s,(i,cx,cy)=>{const a=.15+i*.09,u=back((T0-a)/.55);if(T0<a)return null;const b=T0>3?bump(mod(T0-3,4),(cx+cy*.7)*.16):0;return{sy:(1+b*.12)*u,sx:(1-b*.08)*(.6+.4*u),dy:-b*s*.03}})}},
 /* one bean becomes every letter */
 seed:{d:10,f(x,t,W,H){const q=['O','A','C','U','K','E','M','S','L','G'],g=['blu','red','yel','grn','sky','blu','red','yel','grn','sky'],f=['wht','yel','blu','wht','wht','yel','wht','blu','blu','wht'];
  const T0=mod(t,10),i=Math.floor(T0),u=io((T0-i-.42)/.5),j=(i+1)%10,s=Math.min(W,H)*.86;x.fillStyle=col(g[i]);x.fillRect(0,0,W,H);
  if(u>0){x.fillStyle=col(g[j]);x.beginPath();x.arc(W/2,H/2,u*Math.hypot(W,H)*.52,0,7);x.fill()}
  mo(x,q[i],q[j],u,u<.5?f[i]:f[j],(W-s)/2,(H-s)/2,s)}},
 /* rings leave the shape. o.b is the beat, 0 when there is no music. A new instrument opens from the middle */
 sound:{d:16,f(x,t,W,H,o={}){const Q=[['drum','blu','sky','wht'],['shekere','yel','org','blu'],['trumpet','sky','#0092D6','wht'],['guitar','red','#DE4455','yel'],['agogo','grn','#6CC44C','blu'],['keys','blu','#3547C4','yel'],['mic','org','yel','wht'],['tambourine','red','#DE4455','wht']],T=o.T||2,n=Math.floor(t/T),u=t/T-n,b=o.b||0,s=Math.min(W*1.25,H)*(o.z||.5)/1000,R=Math.hypot(W,H)*.62,D=q=>{rings(x,q[0],q[1],q[2],W/2,H/2,s,o.ph??t*1.4,60,b*34,R);gl(x,q[0],q[3],W/2-500*s,H/2-500*s,1000*s,{sx:1+b*.05,sy:1+b*.05})},a=Q[mod(n-1,8)],c=Q[mod(n,8)],w=io(u/.3);if(w<1){D(a);x.save();x.beginPath();x.arc(W/2,H/2,Math.max(.1,w*Math.hypot(W,H)*.52),0,7);x.clip();D(c);x.restore()}else D(c)}},
 /* only the last line moves. Three backgrounds take turns */
 /* cities: the first two lines hold. In the last line each letter rolls up inside its own tile, left to right, like a bus destination board.
    Spare tiles slide open or shut, and the whole logo stays centred */
 cities:{d:15,f(x,t,W,H){const n=['LAGOS','IBADAN','ABUJA','UYO','OWERRI'],bg=['#009DEA','org','grn','#009DEA','org'],P=3,T0=mod(t,15),i=Math.floor(T0/P),v=T0-i*P,j=(i+1)%5,q=v-1.95,w=io(q/.95);
  x.fillStyle=col(bg[i]);x.fillRect(0,0,W,H);if(w>0){x.fillStyle=col(bg[j]);x.fillRect(0,H*(1-w),W,H*w+1)}
  const s=Math.min(W*.84/6,H*.72/3),row=c=>CT[c].filter(r=>r[2]==2),A=row(n[i]),B=row(n[j]),wd=r=>Math.max(5,r.length),X=(W-lerp(wd(A),wd(B),io((q-.1)/.85))*s)/2,Y=(H-3*s)/2,hop=(cx,cy)=>{const b=bump(v-.75,(cx+cy*.7)*.07);return{sy:1+b*.12,sx:1-b*.08,dy:-b*s*.03}};
  for(const [k,cx,cy,b,f] of CT[n[i]])if(cy<2)tile(x,k,b,f,X+cx*s,Y+cy*s,s,hop(cx,cy));
  let px=X;for(let c=0;c<Math.max(A.length,B.length);c++){const a=A[c],b=B[c],u=io((q-c*.07)/.6),o=a||b,cw=a&&b?s:a?s*(1-u):s*u;if(cw<.5)continue;const cxp=px,cyp=Y+2*s;px+=cw;x.save();x.beginPath();x.rect(cxp,cyp,cw+.6,s+.6);x.clip();x.fillStyle=col(o[3]);x.fillRect(cxp,cyp,cw+.6,s+.6);const h=hop(c,2);
   if(a&&(u<1||!b))gl(x,a[0],a[4],cxp,cyp-(b?u*s:0)+h.dy,s,h);if(b&&(u>0||!a))gl(x,b[0],b[4],cxp,cyp+(a?(1-u)*s:0),s);x.restore()}}},
 /* the board: the city in boxes, one line of type that never changes */
 board:{d:6,f(x,t,W,H){const T0=mod(t,6),i=Math.floor(T0/2),v=(T0/2-i)*2,[c,bg,fg,P]=CB[i],pr=CB[(i+2)%3],k=c.replace(' ',''),n=k.length,s=W/n,h=Math.min(H*.54,W*.225),pn=pr[0].replace(' ',''),w=io(v/.42);
  x.fillStyle=col(pr[1]);x.fillRect(0,0,W,H);x.save();x.beginPath();x.rect(0,h+(H-h)*(1-w),W,H);x.clip();x.fillStyle=col(bg);x.fillRect(0,0,W,H);x.restore();
  const row=(kk,PP,q)=>{const m=kk.length,z=W/m;[...kk].forEach((ch,a)=>{const e=q(a/m);if(e<=0)return;const [b1,f1]=PP[a%PP.length],g=Math.min(z,h)*.94;x.save();x.beginPath();x.rect(a*z,h*(1-e),z+.7,h*e);x.clip();x.fillStyle=col(b1);x.fillRect(a*z,0,z+.7,h);gl(x,ch,f1,a*z+(z-g)/2,(h-g)/2+h*(1-e)*.6,g);x.restore()})};
  if(v<.75)row(pn,pr[3],()=>1);row(k,P,a=>io((v-a*.25)/.45));
  const f=Math.min(W*.0625,(H-h)*.3);T(x,'is making music.',W*.027,h+(H-h)*.6,f,w>.5?fg:pr[2])}},
 /* the countdown exactly as it is in Figma */
 count:{d:7,f(x,t,W,H){const V=[['7','org','wht'],['6','sky','wht'],['5','grn','blu'],['4','red','wht'],['3','wht','blu'],['2','yel','blu'],['1','blu','wht']],i=Math.floor(mod(t,7)),u=mod(t,1),[k,b,f]=V[i],p=V[(i+6)%7],S0=Math.min(W,H),X0=(W-S0)/2,Y0=(H-S0)/2,B=q=>{x.fillStyle=col(q);x.fillRect(0,0,W,H);ghost(x,W,H,GC[q],W*.2,0)};B(p[1]);const w=io(u/.3);x.save();x.beginPath();x.rect(0,H*(1-w),W,H);x.clip();B(b);x.restore();const s=S0*.685,z=back((u-.08)/.42);if(z>0)gl(x,k,f,X0+(S0-s)/2,Y0+S0*.1,s,{sx:.75+.25*z,sy:Math.max(0,z)});
  T(x,k=='1'?'day to go':'days to go',W/2,Y0+S0*.853,S0*.05,f,'center');const ft=H*.063,st=H*.06;x.save();x.beginPath();x.rect(0,H-ft-st*.5,W,st*.5);x.clip();const Q=[['M','red','wht'],['A','yel','blu'],['K','wht','grn'],['M','red','wht'],['U','grn','blu'],['A','yel','blu'],['K','wht','grn']];for(let a=0;a*st<W;a++)tile(x,Q[a%7][0],Q[a%7][1],Q[a%7][2],a*st,H-ft-st*.5,st);x.restore();x.fillStyle=col('ink');x.fillRect(0,H-ft,W,ft);x.fillStyle='#fff';x.font=`500 ${ft*.4}px Outfit`;x.textAlign='left';x.fillText('#makemusiclagos',W*.037,H-ft*.36);x.textAlign='right';x.fillText('June 21',W*.963,H-ft*.36)}},
 inst:{d:4,f(x,t,W,H,o={}){const k=['drum','shekere','trumpet','guitar','keys','mic','agogo','speaker','tambourine'],p=[['yel','blu'],['blu','wht'],['sky','wht'],['red','yel'],['wht','blu'],['grn','blu'],['blu','yel'],['wht','red'],['org','wht']],n=o.n||(W>H*1.5?6:3),s=W/n,h=H/3;
  for(let i=0;i<n*3;i++){const q=k[i%9],X=(i%n)*s,Y=Math.floor(i/n)*h,b=mod(t*2,1),e=Math.exp(-b*5),on=Math.floor(t*2),c=p[(i+(i>8?4:0)+Math.floor(on/2))%9];let g={};
   if(q=='drum')g={sx:1+e*.1,sy:1-e*.12};if(q=='shekere')g={r:Math.sin(t*Math.PI*4)*.16};if(q=='trumpet')g={dx:-e*s*.05,sx:1+e*.07};if(q=='guitar')g={r:Math.sin(t*Math.PI*2)*.1};if(q=='keys')g={dy:(on%2?e:0)*s*.05};if(q=='mic')g={r:Math.sin(t*Math.PI)*.14,sy:1+e*.05};if(q=='agogo')g={r:Math.sin(t*Math.PI*4)*.12*e+.05};if(q=='speaker')g={sx:1+e*.07,sy:1+e*.07};if(q=='tambourine')g={r:t*Math.PI*.5};
   x.fillStyle=col(c[0]);x.fillRect(X,Y,s+1,h+1);x.save();x.beginPath();x.rect(X,Y,s+1,h+1);x.clip();gl(x,q,c[1],X+(g.dx||0)+s*.07,Y+(h-s)/2+(g.dy||0)+s*.07,s*.86,g);x.restore()}}},
 cloth:{d:8,f(x,t,W,H){x.fillStyle=col('blu');x.fillRect(0,0,W,H);const k=Math.max(W/1920,H/1080),last=[];x.save();x.scale(k,k);const w=t*Math.PI*2/8;CL.forEach(([X,Y,s,r,c])=>{for(const dx of[-1920,0,1920])for(const dy of[-1080,0,1080]){const a=X+dx,b=Y+dy;if(a<-250||a>2170||b<-250||b>1330)continue;const g=1000*s,e=Math.sin(w-(X+Y)*Math.PI*2/1500);gl(x,'bean',c,a-g/2,b-g/2,g,{r:r*Math.PI/180+e*.13,sx:.97-.03*e,sy:.97-.03*e})}});x.restore()}}
};
window.SC=SC;window.MK={gl,tile,rings,T,lock,ghost,mo,C,P,S};
})();
