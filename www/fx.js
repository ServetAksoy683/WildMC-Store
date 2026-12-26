/* Tema efektleri: kar (yuzeylerin ustunde kalir, kaydirinca onlarla birlikte gider, yana suruklenince supurulur), yarasalar. */
const FX=(()=>{
let cv,cx,mode='',flakes=[],spray=[],raf=0,ledges=[],lastScan=0,W=0,H=0,last=0,ptr=null,mo=null;
const piles=new Map(),STEP=4,OUT=5,TOP=26,DROP=30,MAX=14;
const SEL='.tile,.pc,.bn,.balcard,.eptop,.set,.day,.stick .search,#app>nav';
const snowy=()=>mode==='newyear'||mode==='winter';
function size(){W=innerWidth;H=innerHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
function makePile(w,rad){
  const n=Math.ceil((w+OUT*2)/STEP)+1,h=new Float32Array(n),cap=new Float32Array(n),base=new Float32Array(n),R=Math.max(3,Math.min(rad,w/2));
  const seed=Math.random()*9;
  for(let i=0;i<n;i++){
    const x=i*STEP-OUT,cl=Math.max(0,Math.min(w,x)),d=Math.min(cl,w-cl);
    base[i]=d<R?R-Math.sqrt(Math.max(0,R*R-(R-d)*(R-d))):0;          /* kosenin yuvarlakligini takip et */
    const edge=Math.min(x+OUT,w+OUT-x);                              /* uclara dogru yuvarlanan yigin */
    const round=Math.sqrt(Math.max(0,Math.min(1,edge/18)));
    cap[i]=MAX*round*(.72+.18*Math.sin(i*.55+seed)+.10*Math.sin(i*1.7+seed*2));
    h[i]=cap[i]*.12;
  }
  return {w,n,h,cap,base,dirty:true};
}
function drop(L){if(L.c){L.c.remove();L.c=null}}
function keyOf(el,i){return (el.className||el.tagName).toString().split(' ')[0]+'|'+(el.textContent||'').trim().slice(0,24)+'|'+Math.round(el.offsetWidth)+'|'+i}
function scan(){
  if(!snowy())return;
  const blocked=document.querySelector('.ov,.ai,.payv'),main=document.getElementById('main');
  const found=new Map(),count={};
  if(!blocked)document.querySelectorAll(SEL).forEach(el=>{
    const w=el.offsetWidth;if(w<40||!el.offsetHeight)return;
    if(el.id===''&&el.tagName==='NAV'&&el.offsetWidth<el.offsetHeight)return;
    const k0=keyOf(el,0);count[k0]=(count[k0]||0)+1;const key=keyOf(el,count[k0]);
    const host=main&&main.contains(el)&&!el.closest('.stick')?main:document.body;
    found.set(el,{key,host,w,rad:parseFloat(getComputedStyle(el).borderTopLeftRadius)||0});
  });
  ledges.forEach(L=>{const f=found.get(L.el);if(!f||f.key!==L.key||!L.c||!L.c.isConnected)drop(L)});
  ledges=ledges.filter(L=>L.c);
  const have=new Set(ledges.map(L=>L.el));
  found.forEach((f,el)=>{
    if(have.has(el))return;
    let p=piles.get(f.key);if(!p||p.w!==f.w){p=makePile(f.w,f.rad);piles.set(f.key,p);if(piles.size>200)piles.delete(piles.keys().next().value)}
    const c=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1),cw=f.w+OUT*2+STEP*2,ch=TOP+DROP;
    c.className='snowcap';c.width=cw*d;c.height=ch*d;c.style.cssText=`width:${cw}px;height:${ch}px;position:${f.host===document.body?'fixed':'absolute'}`;
    f.host.appendChild(c);const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);
    p.dirty=true;ledges.push({el,key:f.key,host:f.host,c,g,p,cw,ch});
  });
  place();
}
/* Konum yalnizca yerlesim degisince guncellenir; kaydirmada tarayici kari icerikle birlikte tasir */
function place(){
  for(const L of ledges){
    const r=L.el.getBoundingClientRect();let x=r.left,y=r.top;
    if(L.host!==document.body){const m=L.host.getBoundingClientRect();x=r.left-m.left+L.host.scrollLeft;y=r.top-m.top+L.host.scrollTop}
    x=Math.round(x-OUT-STEP);y=Math.round(y-TOP);
    if(x!==L.x||y!==L.y){L.x=x;L.y=y;L.c.style.left=x+'px';L.c.style.top=y+'px'}
  }
}
/* Fazla egimli kar komsuya akar, kenardakiler dokulur */
function settle(L,r){
  const p=L.p,h=p.h;
  for(let i=0;i<p.n-1;i++){
    const d=(h[i]-p.base[i])-(h[i+1]-p.base[i+1]);
    if(Math.abs(d)>3.2){const m=(Math.abs(d)-3.2)*.22;if(d>0&&h[i]>m){h[i]-=m;h[i+1]+=m;p.dirty=true}else if(d<0&&h[i+1]>m){h[i+1]-=m;h[i]+=m;p.dirty=true}}
  }
  for(const i of [0,1,p.n-3,p.n-2]){if(i>=0&&h[i]>p.cap[i]+.6){h[i]-=1.2;p.dirty=true;if(r&&spray.length<160)spray.push({x:r.left-OUT+i*STEP,y:r.top+p.base[i],vx:(i<2?-1:1)*(8+Math.random()*14),vy:0,r:1+Math.random()*1.6,life:1})}}
}
function paint(L){
  const p=L.p,g=L.g;p.dirty=false;g.clearRect(0,0,L.cw,L.ch);
  const X=i=>STEP+i*STEP,top=i=>TOP+p.base[i]-p.h[i],bot=i=>TOP+p.base[i]+Math.min(2.5,p.h[i]*.5);
  let i=0;
  while(i<p.n){
    if(p.h[i]<.6){i++;continue}
    let j=i;while(j+1<p.n&&p.h[j+1]>=.6)j++;
    g.beginPath();g.moveTo(X(i)-3,bot(i));
    g.quadraticCurveTo(X(i)-3,top(i),X(i),top(i));
    for(let k=i;k<j;k++)g.quadraticCurveTo(X(k),top(k),(X(k)+X(k+1))/2,(top(k)+top(k+1))/2);
    g.lineTo(X(j),top(j));g.quadraticCurveTo(X(j)+3,top(j),X(j)+3,bot(j));
    for(let k=j;k>=i;k--)g.quadraticCurveTo(X(k)+2,bot(k)+1.6*Math.abs(Math.sin(k*1.3)),X(k),bot(k));
    g.closePath();
    const gr=g.createLinearGradient(0,TOP-MAX,0,TOP+8);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#cfe3f7');
    g.fillStyle=gr;g.shadowColor='#0005';g.shadowBlur=3;g.shadowOffsetY=1.5;g.fill();g.shadowColor='transparent';
    i=j+1;
  }
}
function land(L,r,f){
  const p=L.p,i=Math.round((f.x-r.left+OUT)/STEP);if(i<0||i>=p.n)return false;
  const y=r.top+p.base[i]-p.h[i];if(f.py>y||f.y<y)return false;
  let hit=false;
  for(let k=-2;k<=2;k++){const j=i+k;if(j<0||j>=p.n||p.h[j]>=p.cap[j])continue;p.h[j]=Math.min(p.cap[j],p.h[j]+f.r*(1-Math.abs(k)*.3)*.75);hit=true}
  if(hit)p.dirty=true;else if(Math.random()<.5)return false;
  return true;
}
function mk(y){return {x:Math.random()*W,y:y==null?-8:y,py:-8,r:1+Math.random()*2.4,v:26+Math.random()*44,p:Math.random()*6}}
function sweep(x,y,dx){
  for(const L of ledges){
    const r=L.el.getBoundingClientRect();if(y<r.top-40||y>r.top+24||x<r.left-30||x>r.right+30)continue;
    const p=L.p;
    for(let i=0;i<p.n;i++){const bx=r.left-OUT+i*STEP;if(Math.abs(bx-x)<22&&p.h[i]>.6){
      if(spray.length<220&&i%2===0)spray.push({x:bx,y:r.top+p.base[i]-p.h[i],vx:dx*5+(Math.random()-.5)*70,vy:-30-Math.random()*70,r:1.4+Math.random()*2.2,life:1});
      const to=i+(dx>0?6:-6);if(to>=0&&to<p.n)p.h[to]=Math.min(p.cap[to]*1.25,p.h[to]+p.h[i]*.3);
      p.h[i]=0;p.dirty=true}}
  }
  for(const f of flakes){const ddx=f.x-x,ddy=f.y-y,d=Math.hypot(ddx,ddy);if(d<55&&d>0){f.x+=ddx/d*14;f.y+=ddy/d*14}}
}
/* Parmakla dikey kaydirma kari supurmez; sadece yana dogru surukleme (ya da fare) supurur */
function move(e){
  if(!snowy())return;
  const t=e.touches?e.touches[0]:e;if(!t||(e.type==='pointermove'&&e.pointerType==='touch'))return;
  const mouse=!e.touches,x=t.clientX,y=t.clientY;
  if(ptr){const dx=x-ptr[0],dy=y-ptr[1];if(mouse||Math.abs(dx)>Math.abs(dy)*1.3)sweep(x,y,Math.max(-12,Math.min(12,dx)))}
  ptr=[x,y];
}
function bat(x,y,s,w){cx.save();cx.translate(x,y);cx.scale(s,s);cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(-8,-9*w,-18,-4*w);cx.quadraticCurveTo(-13,0,-12,4);cx.quadraticCurveTo(-7,-1,-3,4);cx.lineTo(0,2);cx.lineTo(3,4);cx.quadraticCurveTo(7,-1,12,4);cx.quadraticCurveTo(13,0,18,-4*w);cx.quadraticCurveTo(8,-9*w,0,0);cx.fill();cx.restore()}
function frame(t){
  raf=requestAnimationFrame(frame);if(document.hidden){last=0;return}
  const dt=Math.min(.05,last?(t-last)/1000:.016);last=t;
  if(t-lastScan>250){lastScan=t;scan()}
  cx.clearRect(0,0,W,H);
  if(mode==='halloween'){
    cx.fillStyle='#8a4fd0';cx.globalAlpha=.55;
    flakes.forEach(f=>{f.x+=f.v*dt*1.4;f.p+=dt*9;if(f.x>W+30){f.x=-30;f.y=Math.random()*H*.6}bat(f.x,f.y+Math.sin(f.p/4)*14,f.r*.3,Math.sin(f.p))});cx.globalAlpha=1;return;
  }
  const hd=document.querySelector('#app>header'),minY=hd?hd.getBoundingClientRect().bottom:0;
  const rects=ledges.map(L=>L.el.getBoundingClientRect());
  cx.fillStyle='#fff';
  for(const f of flakes){
    f.py=f.y;f.y+=f.v*dt;f.p+=dt;f.x+=Math.sin(f.p)*12*dt;
    for(let k=0;k<ledges.length;k++){const r=rects[k];if(r.top<minY+6||r.top>H)continue;if(land(ledges[k],r,f)){Object.assign(f,mk());break}}
    if(f.y>H+6)Object.assign(f,mk());
    cx.globalAlpha=.75;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.3);cx.fill();
  }
  ledges.forEach((L,k)=>{const r=rects[k];if(r.bottom<0||r.top>H)return;settle(L,r);if(L.p.dirty)paint(L)});
  spray=spray.filter(s=>{s.vy+=260*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt*1.1;if(s.life<=0)return false;cx.globalAlpha=s.life;cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.3);cx.fill();return true});
  cx.globalAlpha=1;
}
function clear(){ledges.forEach(drop);ledges=[];piles.clear();spray=[]}
function set(m){
  if(m===mode)return;mode=m;clear();
  if(!cv){cv=document.createElement('canvas');cv.id='fx';document.body.appendChild(cv);cx=cv.getContext('2d');size();addEventListener('resize',()=>{size();scan()});
    ['touchmove','pointermove'].forEach(ev=>document.addEventListener(ev,move,{passive:true,capture:true}));
    ['touchstart','pointerdown','touchend','touchcancel','pointerup'].forEach(ev=>document.addEventListener(ev,()=>{ptr=null},{passive:true,capture:true}));
    /* sayfa yeniden cizilince kar ayni karede geri gelsin */
    let q=false;mo=new MutationObserver(list=>{if(q||list.every(x=>[...x.addedNodes,...x.removedNodes].every(n=>n.className==='snowcap')))return;q=true;queueMicrotask(()=>{q=false;scan()})});
    mo.observe(document.getElementById('app'),{childList:true,subtree:true});}
  cancelAnimationFrame(raf);raf=0;cx.clearRect(0,0,W,H);
  if(!m)return;
  const n=m==='halloween'?6:Math.min(120,Math.round(innerWidth*innerHeight/6500));
  flakes=Array.from({length:n},()=>mk(Math.random()*(m==='halloween'?innerHeight*.6:innerHeight)));last=0;raf=requestAnimationFrame(frame);
}
return {set,piles:()=>ledges};
})();
