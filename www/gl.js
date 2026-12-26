/* Wild MC Store - kucuk WebGL Minecraft model goruntuleyici (ek kutuphane yok). */
(function(){
const imgCache=new Map();
function loadImg(url){
  if(!imgCache.has(url))imgCache.set(url,new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>{imgCache.delete(url);rej(new Error('img'))};i.src=url}));
  return imgCache.get(url);
}
const solidCache={};
function solid(hex){if(!solidCache[hex]){const c=document.createElement('canvas');c.width=c.height=2;const x=c.getContext('2d');x.fillStyle=hex;x.fillRect(0,0,2,2);solidCache[hex]=c}return solidCache[hex]}

/* ---- matris / vektor ---- */
const rad=d=>d*Math.PI/180;
function rot(p,axis,a,o){
  const c=Math.cos(a),s=Math.sin(a);let x=p[0]-o[0],y=p[1]-o[1],z=p[2]-o[2],t;
  if(axis==='x'){t=y*c-z*s;z=y*s+z*c;y=t}else if(axis==='y'){t=x*c+z*s;z=-x*s+z*c;x=t}else{t=x*c-y*s;y=x*s+y*c;x=t}
  return [x+o[0],y+o[1],z+o[2]];
}
const euler=(p,r,o)=>rot(rot(rot(p,'z',rad(r[2]||0),o),'y',rad(r[1]||0),o),'x',rad(r[0]||0),o);

const CORN={north:(a,b)=>[[b[0],b[1],a[2]],[b[0],a[1],a[2]],[a[0],a[1],a[2]],[a[0],b[1],a[2]]],
 south:(a,b)=>[[a[0],b[1],b[2]],[a[0],a[1],b[2]],[b[0],a[1],b[2]],[b[0],b[1],b[2]]],
 west:(a,b)=>[[a[0],b[1],a[2]],[a[0],a[1],a[2]],[a[0],a[1],b[2]],[a[0],b[1],b[2]]],
 east:(a,b)=>[[b[0],b[1],b[2]],[b[0],a[1],b[2]],[b[0],a[1],a[2]],[b[0],b[1],a[2]]],
 up:(a,b)=>[[a[0],b[1],a[2]],[a[0],b[1],b[2]],[b[0],b[1],b[2]],[b[0],b[1],a[2]]],
 down:(a,b)=>[[a[0],a[1],b[2]],[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],a[1],b[2]]]};
function defUv(f,a,b){
  if(f==='up'||f==='down')return [a[0],a[2],b[0],b[2]];
  if(f==='north'||f==='south')return [a[0],16-b[1],b[0],16-a[1]];
  return [a[2],16-b[1],b[2],16-a[1]];
}

/* ---- Blockbench / Minecraft JSON modeli -> quad listesi ---- */
function modelQuads(bundle,imgs){
  const q=[];
  for(const el of bundle.elements){
    const a=el.from,b=el.to,r=el.rotation;
    for(const [name,face] of Object.entries(el.faces||{})){
      if(!CORN[name])continue;
      const key=String(face.texture||'').replace('#','');const img=imgs[key];if(!img)continue;
      let pts=CORN[name](a,b);
      if(r){const o=r.origin||[8,8,8];pts=pts.map(p=>{
        if(r.axis){let v=rot(p,r.axis,rad(r.angle||0),o);if(r.rescale&&r.angle){const k=1/Math.cos(rad(r.angle));v=v.map((c,i)=>'xyz'[i]===r.axis?c:o[i]+(c-o[i])*k)}return v}
        return euler(p,[r.x||0,r.y||0,r.z||0],o)})}
      const uv=face.uv||defUv(name,a,b);
      const fh=img.height>img.width&&img.height%img.width===0?img.width/img.height:1; // animasyonlu doku: ilk kare
      let uvs=[[uv[0],uv[1]],[uv[0],uv[3]],[uv[2],uv[3]],[uv[2],uv[1]]].map(t=>[t[0]/16,t[1]/16*fh]);
      const s=((face.rotation||0)/90)%4;if(s)uvs=uvs.map((_,i)=>uvs[(i+s)%4]);
      q.push({p:pts,t:uvs,img});
    }
  }
  return q;
}

/* ---- duz (2D) esya -> kalinlik verilmis pikseller ---- */
function spriteQuads(img){
  const w=img.width,h=Math.min(img.height,img.width); const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');x.drawImage(img,0,0);const d=x.getImageData(0,0,w,h).data;
  const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&d[(j*w+i)*4+3]>40;
  const q=[],s=16/w,z1=7.5,z2=8.5,H=img.height;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    if(!on(i,j))continue;
    const a=[i*s,16-(j+1)*s,z1],b=[(i+1)*s,16-j*s,z2],u=(i+.5)/w,v=(j+.5)/H,t=[[u,v],[u,v],[u,v],[u,v]];
    q.push({p:CORN.south(a,b),t,img},{p:CORN.north(a,b),t,img});
    if(!on(i-1,j))q.push({p:CORN.west(a,b),t,img,k:.7});
    if(!on(i+1,j))q.push({p:CORN.east(a,b),t,img,k:.7});
    if(!on(i,j-1))q.push({p:CORN.up(a,b),t,img,k:.9});
    if(!on(i,j+1))q.push({p:CORN.down(a,b),t,img,k:.55});
  }
  return q;
}

/* ---- oyuncu mankeni + zirh ---- */
function boxQuads(img,from,size,infl,uvo,dim,mirror,texW,texH){
  const a=from.map(v=>v-infl),b=from.map((v,i)=>v+size[i]+infl);const [u,v]=uvo,[w,h,d]=dim;
  const reg={up:[u+d,v,w,d],down:[u+d+w,v,w,d],west:[u,v+d,d,h],south:[u+d,v+d,w,h],east:[u+d+w,v+d,d,h],north:[u+2*d+w,v+d,w,h]};
  const q=[];
  for(const f of Object.keys(reg)){
    let [x,y,rw,rh]=reg[mirror&&(f==='east'||f==='west')?(f==='east'?'west':'east'):f];
    let u1=x/texW,u2=(x+rw)/texW;if(mirror)[u1,u2]=[u2,u1];
    q.push({p:CORN[f](a,b),t:[[u1,y/texH],[u1,(y+rh)/texH],[u2,(y+rh)/texH],[u2,y/texH]],img});
  }
  return q;
}
const PARTS={head:[[-4,24,-4],[8,8,8],[0,0]],body:[[-4,12,-2],[8,12,4],[16,16]],armR:[[-8,12,-2],[4,12,4],[40,16]],armL:[[4,12,-2],[4,12,4],[40,16]],legR:[[-4,0,-2],[4,12,4],[0,16]],legL:[[0,0,-2],[4,12,4],[0,16]]};
const USE={head:['head'],chest:['body','armR','armL'],legs:['body','legR','legL'],feet:['legR','legL']};
const INFL={head:1,chest:1.01,legs:.5,feet:1.02};
/** pieces: [{slot,bundle,imgs}] */
function playerQuads(pieces){
  const skin=solid('#8d8a86'),dark=solid('#6f6c69');let q=[];
  for(const [n,p] of Object.entries(PARTS))q=q.concat(boxQuads(n==='head'||n.startsWith('arm')?skin:dark,p[0],p[1],0,[0,0],[p[1][0],p[1][1],p[1][2]],false,64,32));
  for(const pc of pieces){
    const b=pc.bundle;
    if(pc.slot==='head'&&b.elements&&!pc.imgs.armor){ // 3D kask modeli
      const d=(b.display&&b.display.head)||{},r=d.rotation||[0,0,0],s=d.scale||[1,1,1],t=d.translation||[0,0,0];
      for(const f of modelQuads(b,pc.imgs.model))q.push({img:f.img,t:f.t,p:f.p.map(v=>{let p=[(v[0]-8)*s[0],(v[1]-8)*s[1],(v[2]-8)*s[2]];p=euler(p,r,[0,0,0]);p=[p[0]+t[0],p[1]+t[1],p[2]+t[2]];return [-p[0]*.625,28+p[1]*.625,-p[2]*.625]})});
      continue;
    }
    const img=pc.imgs.armor;if(!img)continue;
    const th=img.height>img.width/2*1.4?img.height/(img.width/2)*32:32; // animasyonlu katman
    for(const n of USE[pc.slot]||[]){const p=PARTS[n];q=q.concat(boxQuads(img,p[0],p[1],INFL[pc.slot],p[2],p[1],n==='armL'||n==='legL',64,th))}
  }
  return q;
}

async function loadBundle(api,b){
  const url=p=>api+'/api/oraxen/tex?p='+encodeURIComponent(p);
  const imgs={model:{},sprite:null,armor:null};const jobs=[];
  if(b.textures)for(const [k,p] of Object.entries(b.textures))jobs.push(loadImg(url(p)).then(i=>imgs.model[k]=i).catch(()=>{}));
  if(b.sprite)jobs.push(loadImg(url(b.sprite)).then(i=>imgs.sprite=i).catch(()=>{}));
  if(b.armor)jobs.push(loadImg(url(b.armor)).then(i=>imgs.armor=i).catch(()=>{}));
  await Promise.all(jobs);return imgs;
}
function itemQuads(b,imgs){return b.elements?modelQuads(b,imgs.model):imgs.sprite?spriteQuads(imgs.sprite):[]}

/* ---- cizici ---- */
function renderer(canvas){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)return null;
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s};
  const pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec2 t;attribute float k;uniform float yaw,pitch,dist,asp,roll;varying vec2 vt;varying float vk;void main(){float c=cos(yaw),s=sin(yaw);vec3 v=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);c=cos(pitch);s=sin(pitch);v=vec3(v.x,v.y*c-v.z*s,v.y*s+v.z*c);c=cos(roll);s=sin(roll);v=vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);float w=dist-v.z;gl_Position=vec4(v.x*3.2/asp,v.y*3.2,(-v.z)*w*.2,w);vt=t;vk=k;}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 vt;varying float vk;uniform sampler2D s;void main(){vec4 c=texture2D(s,vt);if(c.a<.1)discard;gl_FragColor=vec4(c.rgb*vk,c.a);}'));
  gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
  const loc=n=>gl.getAttribLocation(pr,n),uni=n=>gl.getUniformLocation(pr,n);
  const A={p:loc('p'),t:loc('t'),k:loc('k')},U={yaw:uni('yaw'),pitch:uni('pitch'),dist:uni('dist'),asp:uni('asp'),roll:uni('roll')};
  let groups=[];const texs=new Map();
  function tex(img){
    if(texs.has(img))return texs.get(img);
    let src=img;const pot=n=>(n&(n-1))===0;
    if(!pot(img.width)||!pot(img.height)){const c=document.createElement('canvas');const up=n=>Math.pow(2,Math.ceil(Math.log2(n)));c.width=up(img.width);c.height=up(img.height);const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(img,0,0,c.width,c.height);src=c}
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    texs.set(img,t);return t;
  }
  function set(quads){
    groups.forEach(g=>gl.deleteBuffer(g.b));groups=[];if(!quads.length)return;
    const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
    quads.forEach(q=>q.p.forEach(p=>p.forEach((v,i)=>{lo[i]=Math.min(lo[i],v);hi[i]=Math.max(hi[i],v)})));
    const cen=lo.map((v,i)=>(v+hi[i])/2),R=Math.max(1e-3,Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2);
    const by=new Map();
    for(const q of quads){
      const [a,b,c]=q.p,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
      const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;
      const k=q.k||(.55+.2*Math.abs(n[2]/l)+.45*Math.max(0,n[1]/l)+.1*Math.abs(n[0]/l));
      if(!by.has(q.img))by.set(q.img,[]);const arr=by.get(q.img);
      for(const i of [0,1,2,0,2,3]){const p=q.p[i];arr.push((p[0]-cen[0])/R,(p[1]-cen[1])/R,(p[2]-cen[2])/R,q.t[i][0],q.t[i][1],Math.min(1.1,k))}
    }
    for(const [img,arr] of by){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);groups.push({b,n:arr.length/6,t:tex(img)})}
  }
  function draw(yaw,pitch,zoom,roll){
    gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const asp=canvas.width/canvas.height;
    gl.uniform1f(U.yaw,yaw);gl.uniform1f(U.pitch,pitch);gl.uniform1f(U.roll,roll||0);gl.uniform1f(U.asp,Math.max(asp,.001)>1?asp:1);gl.uniform1f(U.dist,4.4/(zoom||1)*(asp<1?1/asp:1));
    for(const g of groups){gl.bindBuffer(gl.ARRAY_BUFFER,g.b);gl.bindTexture(gl.TEXTURE_2D,g.t);
      [[A.p,3,0],[A.t,2,12],[A.k,1,20]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,24,o)});gl.drawArrays(gl.TRIANGLES,0,g.n)}
  }
  return {set,draw};
}

/* ---- etkilesimli goruntuleyici: surukle = dondur, iki parmak / tekerlek = yakinlastir ---- */
function viewer(box){
  const cv=document.createElement('canvas');cv.className='glv';box.innerHTML='';box.appendChild(cv);
  const r=renderer(cv);
  if(!r){box.innerHTML='<div class="empty">Bu cihaz 3D desteklemiyor.</div>';return {set(){}}}
  let yaw=.5,pitch=.18,zoom=1,auto=true,dirty=true,has=false;const pts=new Map();let pinch=0;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);auto=false});
  cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===1){yaw+=(e.clientX-o[0])*.012;pitch=Math.max(-1.3,Math.min(1.3,pitch+(e.clientY-o[1])*.01))}
    else{const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(.5,Math.min(2.6,zoom*d/pinch));pinch=d}dirty=true});
  const up=e=>{pts.delete(e.pointerId);pinch=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.5,Math.min(2.6,zoom*(e.deltaY<0?1.1:.9)));dirty=true},{passive:false});
  let last=0;
  (function loop(t){
    if(!cv.isConnected){requestAnimationFrame(loop);return}
    const w=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)),h=Math.round(cv.clientHeight*Math.min(2,devicePixelRatio||1));
    if(w&&h&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;dirty=true}
    if(auto&&has){yaw+=Math.min(50,t-last||16)*.0007;dirty=true}last=t;
    if(dirty&&has){r.draw(yaw,pitch,zoom);dirty=false}
    requestAnimationFrame(loop);
  })(0);
  return {set(quads,opt){r.set(quads);has=quads.length>0;yaw=opt&&opt.yaw!=null?opt.yaw:.5;pitch=opt&&opt.pitch!=null?opt.pitch:.18;zoom=opt&&opt.zoom||1;auto=true;dirty=true}};
}

/* ---- kucuk resim (tek paylasilan baglam) ---- */
let tr=null,tc=null,chain=Promise.resolve();
const thumbs=new Map();
function thumb(api,bundle){
  const key=bundle.id+'|'+(bundle.sprite||'')+'|'+(bundle.elements?bundle.elements.length:0);
  if(!thumbs.has(key))thumbs.set(key,(async()=>{
    const imgs=await loadBundle(api,bundle);
    if(!bundle.elements){const i=imgs.sprite;if(!i)return '';const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(i,0,0,i.width,Math.min(i.width,i.height),8,8,112,112);return c.toDataURL()}
    if(!tr){tc=document.createElement('canvas');tc.width=tc.height=160;tr=renderer(tc)}
    if(!tr)return '';
    const g=(bundle.display&&bundle.display.gui&&bundle.display.gui.rotation)||[30,225,0];
    const o=[8,8,8];tr.set(itemQuads(bundle,imgs).map(q=>({img:q.img,t:q.t,p:q.p.map(p=>euler(p,g,o))})));
    tr.draw(0,0,1.25);return tc.toDataURL();
  })().catch(()=>''));
  return thumbs.get(key);
}
window.GL3={viewer,thumb,loadBundle,itemQuads,playerQuads};
})();
