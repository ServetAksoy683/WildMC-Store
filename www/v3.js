/* Wild MC Store V3.0 ekranlari */
Object.assign(P,{
 gift:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-5-7-4-5-1M12 9c2-5 7-4 5-1"/>',
 star:'<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>',
 grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',send:'<path d="M4 12l16-8-6 16-3-7z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'});

const V3=(()=>{
const me=()=>'wmc_'+(S.user||'').toLowerCase()+'_';
const F={popups:[],stories:[]};
let daily=null,bp=null,col=null,tfa=null,adminFeed=null,players=null,queue=[],shownAlways=new Set(),gated=false;
const bundles={};
const bundle=id=>bundles[id]||(bundles[id]=api('/api/oraxen/item/'+encodeURIComponent(id),{auth:false}).catch(e=>{delete bundles[id];return null}));
const mediaUrl=m=>S.api+'/media/'+encodeURIComponent(m);
const isVideo=m=>/\.(mp4|webm)$/.test(m);
const vt=()=>S.view&&S.view.type;
const open=(type,extra)=>{closeAll();if(vt()!==type){pushNav()}S.view=Object.assign({type},extra);render()};
const head=(t,sub,right='')=>`<div class="back" onclick="back()">${ic('back',18)} Geri</div><div class="row" style="align-items:flex-start"><div><h2>${t}</h2><div class="sub">${sub}</div></div>${right}</div>`;
const spinner='<div class="empty"><div class="spin"></div>Yükleniyor…</div>';
const fail=m=>`<div class="empty"><div class="ci">${ic('bell',30)}</div>${esc(m)}</div>`;

/* ---------- ses ---------- */
let actx=null;
function sound(kind){
  if(LS.get('wmc_sound','on')!=='on')return;
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume();
    const seq={pop:[[520,0,.06]],tick:[[900,0,.03]],claim:[[523,0,.12],[659,.08,.12],[784,.16,.12],[1047,.24,.35],[1319,.34,.4]],level:[[392,0,.15],[523,.12,.15],[659,.24,.15],[784,.36,.5]]}[kind]||[];
    for(const [f,t,d] of seq){const o=actx.createOscillator(),g=actx.createGain(),s=actx.currentTime+t;o.type=kind==='pop'?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.18,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(actx.destination);o.start(s);o.stop(s+d+.02)}
  }catch(e){}
}
function confetti(){
  const box=document.createElement('div');box.className='confetti';const col=['#f5b21b','#e5594b','#4fc16a','#4aa8ff','#c86bff','#fff'];
  for(let i=0;i<80;i++){const p=document.createElement('i');const a=Math.random()*6.283,r=80+Math.random()*260;p.style.cssText=`background:${col[i%col.length]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r-80}px;--r:${Math.random()*900}deg;animation-delay:${Math.random()*.12}s`;box.appendChild(p)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),2000);
}
function rewardBurst(title,sub,iconHtml){
  sound('claim');confetti();
  overlay('burst',`<div class="burst"><div class="rays"></div><div class="bicon">${iconHtml}</div><h2>${esc(title)}</h2><p>${esc(sub)}</p><button class="btn" onclick="V3.close('burst')">Harika!</button></div>`);
}

/* ---------- katmanlar ---------- */
function overlay(id,html){close(id);const d=document.createElement('div');d.id='ov-'+id;d.className='ov';d.innerHTML=html;document.body.appendChild(d);return d}
function close(id){const d=$('ov-'+id);if(d)d.remove()}
function closeAll(){['sheet','popup','burst','story'].forEach(x=>x==='story'?storyClose():close(x))}
function back_(){
  if(gated)return true;
  if($('ov-story')){storyClose();return true}
  if($('ov-burst')){close('burst');return true}
  if($('ov-popup')){nextPopup();return true}
  if($('ov-sheet')){close('sheet');return true}
  if(vt()==='twofaLogin'){S.view=null;render();return true}
  return false;
}
function sheet(title,body){overlay('sheet',`<div class="dim" onclick="V3.close('sheet')"></div><div class="sheet"><div class="grab"></div><div class="row"><b style="font-size:17px">${title}</b><button class="ib" onclick="V3.close('sheet')">${ic('x',18)}</button></div>${body}</div>`)}
let curCb=null;
function pickCur(p,cb){curCb=cb;sheet('Ne ile ödemek istersin?',`<p class="sub">${esc(p.name)}</p>${curs(p).map(c=>`<button class="opt" onclick="V3.picked('${c}')"><span class="ci">${ic(c==='coin'?'pal':'lock',22)}</span><span><b>${pr(priceFor(p,c),c)}</b><small>${c==='coin'?coinName()+' · oyun içi bakiye':'TL · kart / elden'}</small></span></button>`).join('')}`)}
function picked(c){close('sheet');if(curCb)curCb(c)}

/* ---------- hediye ---------- */
let giftPid='';
async function gift(pid){
  giftPid=pid;sheet(PX.icon('gift',null,22)+' Kime hediye edeceksin?',`<div class="search" style="margin:12px 0">${ic('search',18)}<input id="gq" placeholder="Oyuncu adı ara" oninput="V3.findPlayer(this.value)"></div><div id="glist" class="plist">${spinner}</div>`);findPlayer('');
}
let findT=null;
function findPlayer(q){clearTimeout(findT);findT=setTimeout(async()=>{try{const r=await api('/api/players?q='+encodeURIComponent(q));players=r.players||[];const b=$('glist');if(!b)return;
  b.innerHTML=players.length?players.map((n,i)=>`<button class="li" onclick="V3.giftTo(${i})"><img class="head" src="${avUrls(n)[0]}" alt="" onerror="this.style.visibility='hidden'"><div class="t">${esc(n)}</div>${ic('chev',18)}</button>`).join(''):'<div class="empty">Kayıtlı oyuncu bulunamadı.</div>'}catch(e){const b=$('glist');if(b)b.innerHTML=fail(e.message)}},q?250:0)}
function giftTo(i){const to=players[i],p=prod(giftPid);if(!to||!p)return;close('sheet');const qty=S.view&&S.view.qty||1,cur=S.view&&S.view.cur||curs(p)[0];toCheckout(cur,{to,id:p.id,qty})}

/* ---------- ana sayfa / menuler ---------- */
function tiles(){
  const t=[];
  if(S.info.battlepass)t.push(['bp','star','Battlepass','Görevler ve ödüller','#7a4dff']);
  if(S.info.collection)t.push(['col','grid','Koleksiyon','Setlerin 3D','#1f9d78']);
  if(S.info.daily&&daily&&daily.open)t.push(['daily','cal',daily.title||'Günlük Giriş',daily.canClaim?'Ödülün hazır!':daily.count+'/7 alındı','#d1453b',daily.canClaim]);
  t.push(['ai','spark','Wild Asistan','Her şeyi sor','#2876d6']);
  t.push(['chat','send','Sohbet',SOC.unread()?SOC.unread()+' yeni mesaj':'Arkadaşlarınla konuş','#c2417a',SOC.unread()>0]);
  return `<div class="tiles">${t.map(([k,i,n,d,c,dot])=>`<button class="tile" style="--c:${c}" onclick="V3.go('${k}')">${dot?'<em></em>':''}<span>${ic(i,24)}</span><b>${esc(n)}</b><small>${esc(d)}</small></button>`).join('')}</div>`;
}
function storyRow(){
  const l=F.stories;if(!l.length)return '';
  const seen=jparse(LS.get(me()+'stories','[]'),[]);
  return `<div class="stories circles">${l.map((s,i)=>`<button class="circ story ${seen.includes(s.id)?'seen':''}" onclick="V3.story(${i})"><span class="cc">${isVideo(s.media)?`<video src="${mediaUrl(s.media)}#t=0.1" muted preload="metadata" playsinline></video>`:`<img src="${mediaUrl(s.media)}" alt="">`}</span><span>${esc(s.title||'Yeni')}</span></button>`).join('')}</div>`;
}
const homeTop=()=>storyRow()+tiles();
const profileTiles=()=>tiles();
function go_(k){
  if(k==='chat'){SOC.chats();return}if(k==='looks'){SOC.looks();return}if(k==='more'){return}
  if(k==='bp')open('bp');else if(k==='col')open('col');else if(k==='daily')open('daily');else if(k==='ai')open('ai');else if(k==='home'){closeAll();go('home')}else go(k);
  if(k==='bp')loadBp();if(k==='col')loadCol();if(k==='daily')loadDaily(true);
}
const navExtra=()=>[['bp','star','Battlepass'],['col','grid','Koleksiyon'],['ai','spark','Asistan']].map(([k,i,l])=>`<button class="dk ${vt()===k?'on':''}" onclick="V3.go('${k}')">${ic(i,22)}${l}</button>`).join('');
const li=(t,d,fn,right)=>`<div class="li" onclick="${fn}" style="cursor:pointer"><div class="t">${t}<small>${d}</small></div>${right||ic('chev',18)}</div>`;
const swRow=(t,d,on,fn)=>li(t,d,fn,`<span class="sw ${on?'on':''}"></span>`);
function settingRows(){
  return li('İki aşamalı doğrulama','Şifreden sonra güvenlik sorusu (isteğe bağlı)',"V3.open2fa()")
   +swRow('Tema efektleri','Kar, süslemeler ve animasyonlar',fxOn(),"V3.toggle('wmc_fx')")
   +swRow('Sesler','Ödül toplama ve tıklama sesleri',LS.get('wmc_sound','on')==='on',"V3.toggle('wmc_sound')")
   +li('Uygulama sürümü','V'+APP_VERSION,'V3.checkUpdate(true)','<span class="tag">Kontrol et</span>');
}
function toggle(k){LS.set(k,LS.get(k,'on')==='on'?'off':'on');render();effects()}
const adminRows=()=>li('Avatar ve çerçeveler','GIF yükle, fiyat belirle, kaldır',"SOC.admOpen()")+li('Uygulama teması','Yılbaşı, kış, Cadılar Bayramı',"V3.admTheme()")+li('Haberler, etkinlikler, hikayeler','Açılış pencereleri ve story paylaş',"V3.admFeed()")+li('Sipariş temizliği ve birleştirme','Onaylanan / reddedilenleri sil',"V3.admTools()");

/* ---------- akis: duyuru pencereleri + hikayeler ---------- */
async function loadFeed(popup){
  try{const r=await api('/api/feed');F.popups=r.popups||[];F.stories=r.stories||[];
    if(popup){const seen=jparse(LS.get(me()+'popups','[]'),[]);queue=F.popups.filter(p=>p.popup&&(p.always?!shownAlways.has(p.id):!seen.includes(p.id))).reverse();showPopup()}
    if(S.tab==='home'&&!S.view||S.tab==='news')render();
  }catch(e){}
}
const TL={news:'Haber',event:'Etkinlik',update:'Güncelleme'};
const TG={home:'Mağazaya git',battlepass:"Battlepass'e git",daily:'Ödülümü al',collection:'Koleksiyona git',assistant:'Asistana sor'};
function showPopup(){
  close('popup');const p=queue[0];if(!p||gated||!S.token)return;
  overlay('popup',`<div class="dim"></div><div class="pop"><button class="popx" aria-label="Kapat" onclick="V3.next()">${ic('x',20)}</button>${p.image?`<img src="${mediaUrl(p.image)}" alt="">`:`<div class="pophead ${p.type}">${ic(p.type==='event'?'cal':p.type==='update'?'spark':'news',54)}</div>`}<div class="popb"><span class="tag">${TL[p.type]||'Duyuru'}</span><h2>${esc(p.title)}</h2><p>${esc(p.text)}</p>${p.target?`<button class="btn full" onclick="V3.popGo('${p.target}')">${esc(p.button||TG[p.target])}</button>`:''}</div>${queue.length>1?`<small class="popn">${queue.length-1} duyuru daha</small>`:''}</div>`);
}
function nextPopup(){
  const p=queue.shift();if(p){const s=jparse(LS.get(me()+'popups','[]'),[]);s.push(p.id);LS.set(me()+'popups',JSON.stringify(s.slice(-200)));shownAlways.add(p.id)}
  showPopup();
}
function popGo(t){nextPopup();queue=[];close('popup');go_({battlepass:'bp',daily:'daily',collection:'col',assistant:'ai',home:'home'}[t])}
const newsCard=p=>`<div class="news">${p.image?`<img class="preview" src="${mediaUrl(p.image)}" alt="">`:''}<div class="d"><span class="tag">${TL[p.type]||'Duyuru'}</span><span>${fdate(p.created)}</span></div><b>${esc(p.title)}</b><p>${esc(p.text)}</p></div>`;

/* ---------- hikaye goruntuleyici ---------- */
let st=null;
function story(i){
  st={i,p:0,last:0,hold:false,muted:false};
  const d=overlay('story',`<div class="stbg"></div><div class="stv"><div class="stbars"></div><div class="sttop"><img src="${LOGO}" alt=""><b></b><button class="stm"></button><button class="stx">${ic('x',22)}</button></div><div class="stm-box"></div><div class="stcap"></div></div>`);
  d.querySelector('.stx').onclick=storyClose;
  d.querySelector('.stm').onclick=()=>{st.muted=!st.muted;const v=d.querySelector('video');if(v)v.muted=st.muted;stMute()};
  const box=d.querySelector('.stv');let x0=0,y0=0,t0=0;
  box.onpointerdown=e=>{if(e.target.closest('button'))return;x0=e.clientX;y0=e.clientY;t0=Date.now();st.hold=true;const v=d.querySelector('video');if(v)v.pause()};
  box.onpointerup=box.onpointercancel=e=>{if(!st||!t0)return;st.hold=false;const v=d.querySelector('video');if(v)v.play().catch(()=>{});
    const dx=e.clientX-x0,dy=e.clientY-y0,dt=Date.now()-t0;t0=0;
    if(dy>90&&Math.abs(dy)>Math.abs(dx))storyClose();else if(Math.abs(dx)>50)stGo(dx<0?1:-1);else if(dt<300){const r=box.getBoundingClientRect();stGo(e.clientX-r.left<r.width*.33?-1:1)}};
  stShow();requestAnimationFrame(stTick);
}
function stMute(){const b=document.querySelector('#ov-story .stm');if(b){b.innerHTML=PX.icon(st.muted?'mute':'sound','white',24);b.style.display=isVideo(F.stories[st.i].media)?'':'none'}}
function stShow(){
  const d=$('ov-story');if(!d)return;const s=F.stories[st.i];st.p=0;st.last=0;
  d.querySelector('.stbars').innerHTML=F.stories.map((_,j)=>`<i><s style="width:${j<st.i?100:0}%"></s></i>`).join('');
  d.querySelector('.sttop b').textContent=s.title||'Wild MC Store';d.querySelector('.stcap').textContent=s.caption||'';
  const box=d.querySelector('.stm-box');box.innerHTML=isVideo(s.media)?`<video src="${mediaUrl(s.media)}" autoplay playsinline></video>`:`<img src="${mediaUrl(s.media)}" alt="">`;
  const v=box.querySelector('video');if(v){v.muted=st.muted;v.play().catch(()=>{st.muted=true;v.muted=true;stMute();v.play().catch(()=>{})});v.onended=()=>stGo(1);v.onerror=()=>stGo(1)}
  stMute();
  const seen=jparse(LS.get(me()+'stories','[]'),[]);if(!seen.includes(s.id)){seen.push(s.id);LS.set(me()+'stories',JSON.stringify(seen.slice(-200)))}
}
function stTick(t){
  const d=$('ov-story');if(!d||!st)return;
  const dt=st.last?Math.min(100,t-st.last):0;st.last=t;const v=d.querySelector('video');
  if(!st.hold){if(v)st.p=v.duration?v.currentTime/v.duration:0;else st.p+=dt/6000}
  const bar=d.querySelectorAll('.stbars s')[st.i];if(bar)bar.style.width=Math.min(100,st.p*100)+'%';
  if(!v&&st.p>=1)stGo(1);
  requestAnimationFrame(stTick);
}
function stGo(n){if(!st)return;const i=st.i+n;if(i<0){st.i=0;stShow()}else if(i>=F.stories.length)storyClose();else{st.i=i;stShow()}}
function storyClose(){if(!$('ov-story'))return;close('story');st=null;if(!S.view)render()}

/* ---------- iki asamali dogrulama ---------- */
function twofaLoginPage(){
  return `<div class="login"><div class="shield">${PX.icon('lock',null,72)}</div><h1>İki aşamalı doğrulama</h1><p class="sub">${esc(S.view.question)}</p><div class="field"><input class="inp" id="ta" placeholder="Cevabın" autocomplete="off" onkeydown="if(event.key==='Enter')V3.answer()"></div><div class="err" id="te"></div><button class="btn full" onclick="V3.answer()">Doğrula</button><button class="btn ghost full" style="margin-top:10px" onclick="S.view=null;render()">Vazgeç</button></div>`;
}
async function answer(){
  const a=$('ta').value.trim();if(!a)return;
  try{const r=await api('/api/login/2fa',{method:'POST',auth:false,body:{ticket:S.view.ticket,answer:a}});toast('Doğrulandı');sound('claim');await loggedIn(r)}
  catch(e){if(e.code==='TICKET_EXPIRED'){S.view=null;render();toast(e.message)}else{const t=$('te');if(t)t.textContent=e.message}}
}
async function open2fa(){tfa=null;open('twofa');try{tfa=await api('/api/2fa')}catch(e){tfa={err:e.message}}render()}
function twofaPage(){
  if(!tfa)return spinner;if(tfa.err)return fail(tfa.err);
  return head('İki aşamalı doğrulama','İsteğe bağlı · en fazla 1 soru')+`<div class="list"><div class="li"><div class="t">Durum<small>${tfa.enabled?esc(tfa.question):'Kapalı'}</small></div><span class="chip ${tfa.enabled?'g':''}">${tfa.enabled?'Açık':'Kapalı'}</span></div></div>
  <div class="field"><label>${tfa.enabled?'Soruyu değiştir':'Bir soru seç'}</label><select class="inp" id="tq" onchange="document.getElementById('tcw').style.display=this.value==='_'?'':'none'">${tfa.questions.map(q=>`<option>${esc(q)}</option>`).join('')}<option value="_">Kendi sorumu yazacağım</option></select></div>
  <div class="field" id="tcw" style="display:none"><label>Sorun</label><input class="inp" id="tc" maxlength="100"></div>
  <div class="field"><label>Cevabın (örnek: Dream)</label><input class="inp" id="tans" maxlength="60" autocomplete="off"></div>
  <div class="field"><label>Onay için sunucu şifren</label><input class="inp" id="tpw" type="password"></div>
  <button class="btn full" onclick="V3.save2fa(false)">${tfa.enabled?'Güncelle':'Doğrulamayı aç'}</button>${tfa.enabled?'<button class="btn red full" style="margin-top:10px" onclick="V3.save2fa(true)">Doğrulamayı kapat</button>':''}
  <div class="hint" style="margin-top:14px">${ic('lock',20)}<span>Büyük/küçük harf önemli değil. Cevabın sunucuda şifreli saklanır. Bu doğrulama uygulama girişi içindir.</span></div>`;
}
async function save2fa(disable){
  const q=$('tq').value==='_'?$('tc').value.trim():$('tq').value;
  try{await api('/api/2fa',{method:'POST',body:{disable,question:q,answer:$('tans').value,password:$('tpw').value}});toast(disable?'Doğrulama kapatıldı.':'Doğrulama açıldı.');tfa=await api('/api/2fa');render()}catch(e){toast(e.message)}
}

/* ---------- gunluk giris ---------- */
async function loadDaily(r){try{daily=await api('/api/daily')}catch(e){daily={err:e.message,rewards:[]}}if(r||(!S.view&&S.tab==='home'))render()}
const DI={coin:['coin','gold'],apple:['apple','gold'],key:['key','gold'],hat:['helmet','red'],totem:['totem','gold'],ingot:['ingot','netherite'],frost:['snow','white'],gift:['gift','red']};
const dIcon=(r,s)=>{const x=DI[r.icon]||DI.gift;return PX.icon(x[0],x[1],s)};
function dailyPage(){
  if(!daily)return spinner;if(daily.err)return fail(daily.err);
  const next=daily.count+1;
  return head(esc(daily.title),(daily.open?'Her gün bir ödül · 7. günde büyük sürpriz':'Etkinlik şu an kapalı')+(daily.end?' · Son gün: '+new Date(daily.end+'T12:00:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'}):''))+`<div class="days">${daily.rewards.map((r,i)=>{const d=i+1,got=d<=daily.count,now=d===next&&daily.canClaim;return `<div class="day ${got?'got':''} ${now?'now':''} ${d===7?'big':''}" ${now?'onclick="V3.claimDaily()"':''}><small>${d}. GÜN</small><span class="dg" ${r.oraxen&&d!==7?`data-ox="${esc(r.oraxen)}"`:''}>${dIcon(r,44)}</span>${d===7?'<div id="v3d" class="v3d" data-show="frost"></div>':''}<b>${esc(r.name)}</b>${got?`<i>${PX.icon('check',null,18)}</i>`:''}</div>`}).join('')}</div>
  <button class="btn full" style="margin-top:14px" ${daily.canClaim?'':'disabled'} onclick="V3.claimDaily()">${daily.canClaim?next+'. gün ödülünü al':daily.claimedToday?'Yarın yine gel':daily.count>=7?'Tüm ödülleri aldın':'Kapalı'}</button>
  <div class="hint" style="margin-top:12px">${ic('box',20)}<span>Ödüller oyundaysan hemen, değilsen girişinde envanterine eklenir.</span></div>`;
}
let claiming=false;
async function claimDaily(){
  if(claiming||!daily||!daily.canClaim)return;claiming=true;
  try{const r=daily.rewards[daily.count];daily=await api('/api/daily/claim',{method:'POST',body:{}});render();rewardBurst('Ödülün alındı!',r.name,`<span class="dg">${dIcon(r,110)}</span>`)}catch(e){toast(e.message);loadDaily(true)}
  claiming=false;
}

/* ---------- 3D alan (tek kalici goruntuleyici) ---------- */
const holder=document.createElement('div');holder.className='glh';let viewer=null,shown='';
async function showModel(key,ids,opt){
  const slot=$('v3d');if(!slot)return;
  if(!viewer)viewer=GL3.viewer(holder);
  if(holder.parentNode!==slot)slot.appendChild(holder);
  if(shown===key)return;shown=key;viewer.set([]);
  const bs=(await Promise.all(ids.map(bundle))).filter(Boolean);if(shown!==key)return;
  const imgs=await Promise.all(bs.map(b=>GL3.loadBundle(S.api,b)));if(shown!==key)return;
  if(opt&&opt.player){const pieces=[];bs.forEach((b,i)=>{if(b.slot&&!pieces.some(p=>p.slot===b.slot))pieces.push({slot:b.slot,bundle:b,imgs:imgs[i]})});viewer.set(GL3.playerQuads(pieces),{yaw:.45,pitch:.12,zoom:1.05})}
  else if(bs[0]){const g=bs[0].display&&bs[0].display.gui;const flat=!bs[0].elements;const q=GL3.itemQuads(bs[0],imgs[0]);
    viewer.set(q,{yaw:flat?.35:g?((g.rotation||[0,0,0])[1])*Math.PI/180:.7,pitch:flat?.1:.3,zoom:1.15})}
  if(!bs.length)shown='';
}
function hydrate(){
  document.querySelectorAll('[data-ox]:not([data-done])').forEach(async el=>{el.dataset.done=1;const b=await bundle(el.dataset.ox);if(!b)return;const u=await GL3.thumb(S.api,b);if(u&&el.isConnected)el.innerHTML=`<img class="ox" src="${u}" alt="">`});
}

/* ---------- battlepass ---------- */
async function loadBp(quiet){
  try{const r=await api('/api/battlepass');const changed=JSON.stringify(r)!==JSON.stringify(bp);if(bp&&!bp.err&&r.level>bp.level){sound('level');confetti();toast('Seviye atladın: '+r.level)}bp=r;if(vt()==='bp'&&(changed||!quiet))render()}
  catch(e){if(!quiet){bp={err:e.message};if(vt()==='bp')render()}}
}
const rw=(r,s)=>MC.icon(r,s);
/* Oraxen odulu 3D kucuk resimle, digerleri Minecraft esya gorseliyle */
const rThumb=(r,s)=>r.oraxen?`<span class="ric" style="--s:${s}px" data-ox="${esc(r.oraxen)}">${rw(r,s)}</span>`:`<span class="ric" style="--s:${s}px">${rw(r,s)}</span>`;
const cnt=r=>r.amount>1?`<u>x${r.amount}</u>`:'';
const tierKey=p=>p?'premium':'free';
const SLOTS=['head','chest','legs','feet'];
function state(l,prem){const c=l[tierKey(prem)+'Claimed'];if(c)return 'claimed';if(l.level>bp.level||(prem&&!bp.premium))return 'locked';return 'ready'}
/* odul bir zirh setinin parcasiysa setin tum zirh parcalari */
function setOf(id){
  if(!col||col.err||!id)return null;
  const s=allSets().find(x=>x.items.some(i=>i.id===id));if(!s)return null;
  const armor=s.items.filter(i=>SLOTS.includes(i.slot));return armor.length>1?{name:s.name,ids:armor.map(i=>i.id)}:null;
}
const oxIndex=list=>Math.max(0,list.findIndex(r=>r.oraxen));
function bpPage(){
  if(!bp)return spinner;if(bp.err)return fail(bp.err);
  const ls=bp.levels.filter(l=>l.free.length||l.premium.length);if(!ls.length)return fail('Ödül tanımlanmamış.');
  let sel=S.view.sel;
  if(!sel){const can=(l,p)=>l[tierKey(p)].length&&state(l,p)==='ready';const t=ls.find(l=>can(l,true)||can(l,false))||ls.find(l=>l.level>=bp.level)||ls[0];
    const p=can(t,true)?true:can(t,false)?false:!!t.premium.length;sel=S.view.sel={lv:t.level,p,i:oxIndex(t[tierKey(p)])}}
  const l=ls.find(x=>x.level===sel.lv)||ls[0],prem=l[tierKey(sel.p)].length?sel.p:!sel.p,list=l[tierKey(prem)],s=state(l,prem);
  const idx=Math.min(sel.i||0,list.length-1),r=list[idx],set=setOf(r.oraxen),full=set&&sel.full;
  const days=bp.seasonEnd?Math.max(0,Math.ceil((new Date(bp.seasonEnd.slice(0,19))-Date.now())/864e5)):null;
  const claimable=[];ls.forEach(x=>[true,false].forEach(p=>{if(x[tierKey(p)].length&&state(x,p)==='ready')claimable.push([x.level,p])}));
  const tab=S.view.tab||'rw';
  const name=String(bp.seasonName||'Noel Sezonu').split(' '),first=name.shift();
  const banner=`<div class="bpban"><button class="bpback" onclick="back()" aria-label="Geri">${ic('back',18)}</button>
    <div class="bpt"><span class="sezon">${esc(bp.season||'Sezon 3')}</span><h2>${esc(first)} <b>${esc(name.join(' '))}</b></h2>${days!=null?`<small>${ic('clock',15)} ${days} gün kaldı</small>`:''}</div>
    <div class="bpbadge"><img src="art-logo.webp" alt=""><b>Battlepass</b></div></div>`;
  const tabs=`<div class="bptabs"><button class="${tab==='rw'?'on':''}" onclick="V3.bpTab('rw')">${ic('gift',18)} Ödüller${claimable.length?`<em>${claimable.length}</em>`:''}</button><button class="${tab==='ms'?'on':''}" onclick="V3.bpTab('ms')">${ic('flag',18)} Görevler</button></div>`;
  const pct=Math.max(0,Math.min(100,100*bp.xp/(bp.xpPerLevel||1)));
  const bottom=`<div class="bpxp"><div class="hex lv"><b>${bp.level}</b></div><small class="lvt">Seviye</small><div class="xpbar"><i style="width:${pct}%"></i><span><b>${bp.xp}</b> / ${bp.xpPerLevel} XP</span></div>
    ${claimable.length&&bp.claimMode==='offline'?`<button class="btn" onclick="V3.claimBp(${claimable[0][0]},${claimable[0][1]})">${PX.icon('chestbox',null,18)} Ödülü Al (${claimable.length})</button>`:`<button class="btn" onclick="V3.bpTab('${tab==='ms'?'rw':'ms'}')">${PX.icon('crown',null,18)} ${tab==='ms'?'Ödüller':'XP Kazan'}</button>`}</div>`;
  if(tab==='ms')return `<div class="bp33">${banner}<div class="bpgrid ms">${tabs}<div class="epms" id="eplist"><div class="shd"><span>Günlük görevler</span><button onclick="V3.reloadBp()">Yenile</button></div><div class="list">${(bp.missions||[]).length?bp.missions.map(m=>`<div class="li"><div class="t">${esc(PX.strip(m.name))}<div class="xp sm"><i style="width:${Math.min(100,100*m.progress/(m.required||1))}%"></i></div><small>${Math.min(m.progress,m.required)} / ${m.required}</small></div><span class="chip ${m.progress>=m.required?'g':'y'}">${m.progress>=m.required?'Tamam':'+'+m.xp+' XP'}</span></div>`).join(''):'<div class="empty">Bugün için görev yok.</div>'}</div>
    ${bp.online===false?'<div class="hint">'+ic('bell',20)+'<span>Görev ilerlemesi oyundayken işlenir.</span></div>':''}</div>${bottom}</div></div>`;
  const cell=(x,p)=>{const items=x[tierKey(p)];if(!items.length)return '<div class="bc none"></div>';const z=state(x,p),on=x.level===l.level&&prem===p;
    return `<button class="bc ${p?'prem':''} ${z} ${on?'sel':''}" onclick="V3.pickBp(${x.level},${p})"><i>${z==='claimed'?PX.icon('check','green',18):z==='locked'?PX.icon('lock',null,16):''}</i><span class="icons n${Math.min(items.length,2)}">${items.slice(0,2).map(it=>`<span>${rThumb(it,items.length>1?30:50)}${cnt(it)}</span>`).join('')}</span>${items.length>2?`<small>+${items.length-2}</small>`:''}</button>`};
  const rar=!prem?['Ücretsiz','free']:(r.oraxen||l.level%5===0)?['Efsanevi','leg']:['Premium','epic'];
  const btn=s==='claimed'?`<button class="btn full" disabled>${PX.icon('check',null,16)} Alındı</button>`:s==='locked'?`<button class="btn full" disabled>${PX.icon('lock',null,16)} ${prem&&!bp.premium&&l.level<=bp.level?'Premium gerekli':l.level+'. seviyede açılır'}</button>`:bp.claimMode!=='offline'?'<button class="btn full" disabled>Oyundan al: /bp</button>':`<button class="btn full glow" onclick="V3.claimBp(${l.level},${prem})">Ödülü al</button>`;
  const prev=`<aside class="bpprev ${rar[1]}"><h3>Seviye ${l.level} Ödülü</h3><div class="bpstage">${r.oraxen?`<div id="v3d" class="v3d" data-show="${full?'player':'one'}" data-id="${esc(full?set.ids.join(','):r.oraxen)}"></div>`:`<div class="bigico">${rw(r,128)}</div>`}</div>
    <b class="pname">${esc(full?set.name+' seti':r.name)}${r.amount>1?' x'+r.amount:''}</b><span class="rchip">${PX.icon('star',null,13)} ${rar[0]}</span><small>${prem?'Sunucuda tarzını konuştur!':'Herkese açık ödül'}</small>
    ${set?`<button class="btn ghost sm" onclick="V3.bpFull()">${full?'Sadece bu parça':'Setin tamamını gör'}</button>`:''}
    ${list.length>1?`<div class="rlist">${list.map((it,i)=>`<button class="${i===idx&&!full?'on':''}" onclick="V3.bpItem(${i})">${rThumb(it,26)}<span>${esc(it.name)}</span></button>`).join('')}</div>`:''}
    ${btn}</aside>`;
  return `<div class="bp33">${banner}<div class="bpgrid">${tabs}<div class="bptrack">
    <div class="blab"><div class="pl ${bp.premium?'on':''}">${PX.icon('crown',null,34)}<b>PREMIUM</b><span>${bp.premium?'Aktif '+ic('check',13):'Kapalı'}</span></div><div class="fl">${PX.icon('star','gray',30)}<b>Ücretsiz</b></div></div>
    <div class="bcols" id="eplist">${ls.map(x=>`<div class="bcol ${x.level<=bp.level?'done':''} ${x.level===l.level?'sel':''}"><div class="hex"><b>${x.level}</b></div>${cell(x,true)}${cell(x,false)}</div>`).join('')}</div></div>${prev}${bottom}</div></div>`;
}
const reBp=()=>{sound('tick');render()};
function pickBp(lv,p){const l=bp.levels.find(x=>x.level===lv);S.view.sel={lv,p,i:oxIndex(l[tierKey(p)])};reBp()}
async function claimBp(level,premium){
  if(claiming)return;claiming=true;
  try{const l=bp.levels.find(x=>x.level===level),list=l[tierKey(premium)];
    bp=await api('/api/battlepass/claim',{method:'POST',body:{level,premium}});render();
    rewardBurst('Ödül toplandı!',list.map(r=>r.name).join(' + '),`<span class="burstrow">${list.map(r=>rThumb(r,list.length>1?72:130)).join('')}</span>`);hydrate();
  }catch(e){toast(e.message);loadBp()}
  claiming=false;
}
setInterval(()=>{if(vt()==='bp'&&!document.hidden&&S.token&&!claiming)loadBp(true)},10000);

/* ---------- koleksiyon ---------- */
async function loadCol(){try{col=await api('/api/collection')}catch(e){col={err:e.message}}if(vt()==='col'||vt()==='colSet'||vt()==='bp'&&col&&!col.err)render()}
const ownedN=s=>s.items.filter(i=>i.owned).length;
const cover=s=>(s.items.find(i=>i.slot==='head')||s.items.find(i=>/sword/.test(i.id))||s.items[0]||{}).id;
const allSets=()=>col.categories.flatMap(c=>c.sets.map(x=>Object.assign({cat:c.key},x)));
function colPage(){
  if(!col)return spinner;if(col.err)return fail(col.err);
  const all=allSets(),cat=S.view.cat||'all',tot=all.reduce((a,s)=>a+s.items.length,0),own=all.reduce((a,s)=>a+ownedN(s),0);
  return head('Koleksiyon',`${own} / ${tot} eşyaya sahipsin`)+`<div class="chips">${[{key:'all',name:'Tümü'},{key:'mine',name:'Sahip olduklarım'},...col.categories].map(c=>`<button class="${cat===c.key?'on':''}" onclick="S.view.cat='${esc(c.key)}';render()">${esc(c.name)}</button>`).join('')}</div>`+
  col.categories.filter(c=>cat==='all'||cat==='mine'||cat===c.key).map(c=>{const sets=c.sets.filter(s=>cat!=='mine'||ownedN(s));if(!sets.length)return cat===c.key?fail('Bu kategoride set yok.'):'';
    return `<div class="shd"><span>${esc(c.name)}</span></div><div class="sets">${sets.map(s=>`<button class="set ${ownedN(s)?'have':''} ${s.hidden?'off':''}" onclick="V3.openSet('${esc(s.key)}')"><span class="sth" data-ox="${esc(cover(s)||'')}">${ic('grid',34)}</span><b>${esc(s.name)}</b><div class="xp sm"><i style="width:${s.items.length?100*ownedN(s)/s.items.length:0}%"></i></div><small>${ownedN(s)} / ${s.items.length}${s.hidden?' · gizli':''}</small>${s.link.length?`<small class="lk">${PX.icon('link',null,14)} ${s.link.map(k=>esc((all.find(x=>x.key===k)||{}).name||'')).filter(Boolean).join(', ')}</small>`:''}</button>`).join('')}</div>`}).join('');
}
function openSet(key){open('colSet',{key,item:''})}
function setPage(){
  if(!col||col.err)return spinner;const all=allSets(),s=all.find(x=>x.key===S.view.key);if(!s)return fail('Set bulunamadı.');
  const armor=s.items.filter(i=>i.slot),sel=S.view.item||(armor.length?'':(s.items[0]||{}).id),it=s.items.find(i=>i.id===sel);
  const ids=it?[it.id]:armor.map(i=>i.id);
  const ring=(armor.length?['']:[]).concat(s.items.map(i=>i.id)),at=Math.max(0,ring.indexOf(it?it.id:''));
  return head(esc(s.name),`${ownedN(s)} / ${s.items.length} eşya sende`,S.admin?`<button class="btn ghost sm" onclick="V3.hide('set:${esc(s.key)}',${!s.hidden})">${s.hidden?'Seti göster':'Seti gizle'}</button>`:'')+
  `<div class="inspect"><div class="stage ${ownedN(s)===s.items.length&&s.items.length?'gold':'purple'}"><span class="rar">${it?(it.owned?'ENVANTERDE':'KİLİTLİ'):'TAM GÖRÜNÜM'}</span><span class="num">${at+1} / ${ring.length}</span>
    <div id="v3d" class="v3d tall" data-show="${it?'one':'player'}" data-id="${esc(ids.join(','))}"></div><div class="ped"></div>
    <button class="arr l" aria-label="Önceki" onclick="V3.step(-1)">${ic('back',20)}</button><button class="arr r" aria-label="Sonraki" onclick="V3.step(1)">${ic('chev',20)}</button></div>
    <b class="pname">${esc(it?it.name:s.name+' tam zırh')}</b><small class="sub">${it?(it.owned?PX.icon('check',null,16)+' Envanterinde var':'Sende yok'):'Sürükle: çevir · iki parmak: yakınlaştır'}</small>
    ${it&&S.admin?`<button class="btn ghost sm" onclick="V3.hide('item:${esc(it.id)}',${!it.hidden})">${it.hidden?'Eşyayı göster':'Eşyayı gizle'}</button>`:''}</div>
  ${s.link.length?`<div class="chips">${s.link.map(k=>{const x=all.find(z=>z.key===k);return x?`<button onclick="V3.openSet('${esc(k)}')">${PX.icon('link',null,14)} Bağlı: ${esc(x.name)}</button>`:''}).join('')}</div>`:''}
  <div class="items">${armor.length?`<button class="itm ${it?'':'sel'}" onclick="V3.pickItem('')"><span class="sth">${PX.icon('steve',null,44)}</span><small>Tam zırh</small></button>`:''}${s.items.map(i=>`<button class="itm ${i.owned?'have':''} ${sel===i.id?'sel':''} ${i.hidden?'off':''}" onclick="V3.pickItem('${esc(i.id)}')"><span class="sth" data-ox="${esc(i.id)}">${PX.icon('chestbox','wood',36)}</span><small>${esc(i.name)}</small>${i.owned?`<i>${PX.icon('check',null,16)}</i>`:''}</button>`).join('')}</div>`;
}
function step(d){const s=allSets().find(x=>x.key===S.view.key);const ring=(s.items.some(i=>i.slot)?['']:[]).concat(s.items.map(i=>i.id));const it=S.view.item||(s.items.some(i=>i.slot)?'':ring[0]);S.view.item=ring[(ring.indexOf(it)+d+ring.length)%ring.length];sound('tick');render()}
function pickItem(id){S.view.item=id;sound('tick');render();const m=$('main');if(m)m.scrollTo({top:0,behavior:'smooth'})}
async function hide(key,h){try{await api('/api/admin/collection',{method:'POST',body:{key,hidden:h}});toast(h?'Gizlendi':'Gösteriliyor');loadCol()}catch(e){toast(e.message)}}

/* ---------- yapay zeka ---------- */
let ai={list:null,cur:null,busy:false,draft:'',hist:false,user:''};
function chats(){if(ai.user!==S.user){ai={list:jparse(LS.get(me()+'chats','[]'),[]),cur:null,busy:false,draft:'',hist:false,user:S.user}}return ai.list}
const saveChats=()=>LS.set(me()+'chats',JSON.stringify(ai.list.slice(0,30).map(c=>Object.assign({},c,{msgs:c.msgs.slice(-60)}))));
const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^\s*[*-] (.*)$/gm,'• $1').replace(/^#{1,4} (.*)$/gm,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
function aiPage(){
  chats();const c=ai.list.find(x=>x.id===ai.cur);
  const sugg=['En uygun paket hangisi?','Battlepass ne veriyor?','Siparişim nerede?','İki ürünü karşılaştır'];
  return `<div class="ai ${ai.hist?'hist':''}"><aside><button class="btn full" onclick="V3.newChat()">${ic('plus',16)} Yeni sohbet</button><div class="hl">${ai.list.map(x=>`<div class="h ${x.id===ai.cur?'on':''}" onclick="V3.openChat('${x.id}')"><span>${esc(x.title)}</span><button onclick="event.stopPropagation();V3.delChat('${x.id}')">${ic('trash',15)}</button></div>`).join('')||'<p class="sub" style="text-align:center">Henüz sohbet yok</p>'}</div></aside>
  <section><header><button class="ib" onclick="back()">${ic('back',18)}</button><div class="orb"></div><h1>Wild Asistan<small>${S.info.ai?'Gemini destekli':'Henüz ayarlanmadı'}</small></h1><button class="ib mob" onclick="V3.toggleHist()">${ic('menu',18)}</button><button class="ib" onclick="V3.newChat()">${ic('plus',18)}</button></header>
  <div class="msgs" id="msgs">${c&&c.msgs.length?c.msgs.map((m,i)=>`<div class="msg ${m.role}">${m.role==='model'?'<div class="orb sm"></div>':''}<div>${md(m.role==='model'?PX.strip(m.text):m.text)}</div></div>${SOC.cartCard(m,i)}`).join(''):`<div class="aihello"><div class="orb big"></div><h2>Merhaba ${esc(S.user)}!</h2><p>Mağaza, ürünler, fiyatlar ya da WildMC hakkında sor.</p>${sugg.map((s,i)=>`<button onclick="V3.ask(${i})">${s}</button>`).join('')}</div>`}${ai.busy?'<div class="msg model"><div class="orb sm"></div><div class="typing"><i></i><i></i><i></i></div></div>':''}</div>
  <div class="composer"><textarea id="ain" rows="1" placeholder="Bir şey sor…" oninput="V3.draft(this)" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();V3.send()}">${esc(ai.draft)}</textarea><button class="send" onclick="V3.send()" ${ai.busy?'disabled':''}>${ic('send',20)}</button></div></section><div class="scrim" onclick="V3.toggleHist()"></div></div>`;
}
const SUGG=['En uygun paket hangisi?','Battlepass ne veriyor?','Siparişim nerede?','İki ürünü karşılaştır'];
function draft(el){ai.draft=el.value;el.style.height='auto';el.style.height=Math.min(120,el.scrollHeight)+'px'}
async function send(text){
  const t=(text||ai.draft).trim();if(!t||ai.busy)return;
  let c=ai.list.find(x=>x.id===ai.cur);
  if(!c){c={id:'c'+Date.now(),title:t.slice(0,40),msgs:[]};ai.list.unshift(c);ai.cur=c.id}
  c.msgs.push({role:'user',text:t});ai.draft='';ai.busy=true;saveChats();render();
  const mine=ai;
  try{const r=await api('/api/chat',{method:'POST',body:{messages:c.msgs.slice(-16).map(m=>({role:m.role,text:m.text}))}});c.msgs.push({role:'model',text:r.reply,cart:(r.cart||[]).length?r.cart:undefined});sound('tick')}
  catch(e){c.msgs.push({role:'model',text:'Hata: '+e.message})}
  mine.busy=false;if(mine===ai){saveChats();if(vt()==='ai')render()}
}

const aiMsg=i=>{const c=ai.list&&ai.list.find(x=>x.id===ai.cur);return c&&c.msgs[i]};

/* ---------- yonetici ---------- */
let adm={tab:'popups',theme:'',fx:true};
const THEMES=[['newyear','tree','Yılbaşı','Kar, ışık zinciri, kırmızı-altın'],['winter','snow','Kış','Buz mavisi ve kar'],['halloween','pumpkin','Cadılar Bayramı','Turuncu-mor, yarasalar'],['normal','gem','Klasik','Efektsiz Wild MC teması']];
function admTheme(){adm.theme=S.info.theme||'newyear';adm.fx=S.info.effects!==false;open('admTheme')}
function themePage(){
  return head('Uygulama teması','Seçtiğin tema herkeste görünür')+`<div class="themes">${THEMES.map(([k,e,n,d])=>`<button class="opt ${adm.theme===k?'on':''}" onclick="V3.pickTheme('${k}')"><span class="ci sw-${k}">${PX.icon(e,k==='winter'?'white':'gold',32)}</span><span><b>${n}</b><small>${d}</small></span></button>`).join('')}</div><div class="list">${swRow('Efektler (kar, yarasa…)','Kapatırsan hiç kimsede görünmez',adm.fx,"V3.fxAll()")}</div><button class="btn full" onclick="V3.saveTheme()">Herkese uygula</button>`;
}
async function saveTheme(){try{await api('/api/admin/theme',{method:'POST',body:{theme:adm.theme,effects:adm.fx}});S.info.theme=adm.theme;S.info.effects=adm.fx;toast('Tema herkese uygulandı');render()}catch(e){toast(e.message)}}
async function loadAdmFeed(){try{adminFeed=await api('/api/admin/feed')}catch(e){adminFeed={err:e.message}}if(vt()==='admFeed')render()}
function admFeed(){adminFeed=null;open('admFeed');loadAdmFeed()}
function feedPage(){
  if(!adminFeed)return spinner;if(adminFeed.err)return fail(adminFeed.err);
  const t=adm.tab,l=adminFeed[t].slice().reverse();
  return head('Haberler ve hikayeler','Düzenlemek için dokun')+`<div class="seg" style="margin-bottom:12px">${[['popups','Duyurular'],['stories','Hikayeler']].map(([k,n])=>`<button class="${t===k?'on':''}" onclick="V3.feedTab('${k}')">${n}</button>`).join('')}</div><button class="btn full" style="margin-bottom:12px" onclick="V3.edit('')">${ic('plus',16)} ${t==='popups'?'Yeni duyuru':'Yeni hikaye'}</button>`+
  (l.map(x=>{const m=x.media||x.image;return `<div class="card" onclick="V3.edit('${x.id}')">${m?(isVideo(m)?`<video class="thumb" src="${mediaUrl(m)}#t=0.1" muted preload="metadata"></video>`:`<div class="thumb img" style="background-image:url('${mediaUrl(m)}')"></div>`):`<div class="thumb" style="--c:#b5642a">${ic('news',28)}</div>`}<div class="info"><b>${esc(x.title||'(başlıksız)')}</b><p>${esc(x.text||x.caption||'')}</p><div class="row"><small>${t==='popups'?TL[x.type]:(x.hours?x.hours+' saat':'Süresiz')}</small>${x.active&&(!x.until||x.until>Date.now())?'<span class="chip g">Yayında</span>':'<span class="chip">Kapalı</span>'}</div></div></div>`}).join('')||fail('Henüz kayıt yok.'));
}
function edit(id){
  const t=adm.tab,x=adminFeed[t].find(a=>a.id===id);
  const d=t==='popups'?Object.assign({type:'news',title:'',text:'',image:'',button:'',target:'',popup:true,always:false,active:true},x):Object.assign({media:'',title:'',caption:'',hours:24,active:true},x);
  open('admEdit',{kind:t,draft:d});
}
function syncEdit(){const d=S.view.draft;if(!$('et'))return;d.title=$('et').value;d.active=$('ea').checked;
  if(S.view.kind==='popups'){d.type=$('ety').value;d.text=$('ex').value;d.button=$('eb').value;d.target=$('etg').value;d.popup=$('ep').checked;d.always=$('eal').checked}else{d.caption=$('ex').value;d.hours=+$('eh').value}}
const chk=(id,on,t,d)=>`<label class="opt" style="margin-bottom:8px"><input type="checkbox" id="${id}" ${on?'checked':''}><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span></label>`;
const optl=(list,v)=>list.map(([k,l])=>`<option value="${k}" ${String(v)===String(k)?'selected':''}>${l}</option>`).join('');
function editPage(){
  const d=S.view.draft,pop=S.view.kind==='popups',m=pop?d.image:d.media;
  return head(d.id?'Düzenle':pop?'Yeni duyuru':'Yeni hikaye','Kaydedince herkese görünür')+
  `<div class="field"><label>${pop?'Görsel (isteğe bağlı)':'Video ya da görsel'}</label>${m?(isVideo(m)?`<video class="preview" src="${mediaUrl(m)}" controls playsinline></video>`:`<img class="preview" src="${mediaUrl(m)}" alt="">`):''}<div class="bar"><label class="btn ghost sm" style="cursor:pointer">${m?'Değiştir':'Dosya seç'}<input type="file" hidden accept="${pop?'image/*':'image/*,video/mp4,video/webm'}" onchange="V3.upload(this)"></label>${m&&pop?'<button class="btn ghost sm" onclick="V3.clearMedia()">Kaldır</button>':''}</div></div>
  ${pop?`<div class="field"><label>Tür</label><select class="inp" id="ety">${optl(Object.entries(TL),d.type)}</select></div>`:''}
  <div class="field"><label>Başlık</label><input class="inp" id="et" maxlength="${pop?80:30}" value="${esc(d.title)}"></div>
  <div class="field"><label>${pop?'Metin':'Açıklama'}</label><textarea class="inp" id="ex">${esc(pop?d.text:d.caption)}</textarea></div>
  ${pop?`<div class="field"><label>Butona basınca</label><select class="inp" id="etg">${optl([['','Buton yok'],['home','Mağaza'],['battlepass','Battlepass'],['daily','Günlük giriş'],['collection','Koleksiyon'],['assistant','Asistan']],d.target)}</select></div><div class="field"><label>Buton yazısı (isteğe bağlı)</label><input class="inp" id="eb" maxlength="30" value="${esc(d.button)}"></div>${chk('ep',d.popup,'Uygulama açılışında pencere olarak göster')}${chk('eal',d.always,'Her açılışta tekrar göster','Kapalıysa her cihazda bir kez')}`:`<div class="field"><label>Yayında kalma süresi</label><select class="inp" id="eh">${optl([[24,'24 saat'],[72,'3 gün'],[168,'7 gün'],[0,'Süresiz']],d.hours)}</select></div>`}
  ${chk('ea',d.active,'Yayında')}
  <div class="bar"><button class="btn" onclick="V3.saveEdit()">Kaydet</button>${d.id?'<button class="btn ghost red" onclick="V3.delEdit()">Sil</button>':''}</div>`;
}
function shrink(f){return new Promise((res)=>{if(!/^image\//.test(f.type))return res(f);const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>res(b||f),'image/jpeg',.88)};im.onerror=()=>res(f);im.src=u})}
async function upload(inp){
  const f=inp.files&&inp.files[0];if(!f)return;syncEdit();toast('Yükleniyor… bekle');
  try{const body=await shrink(f);const r=await fetch(S.api+'/api/admin/media',{method:'POST',headers:{Authorization:'Bearer '+S.token},body});const j=await r.json();if(!r.ok)throw new Error(j.message);
    S.view.draft[S.view.kind==='popups'?'image':'media']=j.media;render();toast('Yüklendi')}catch(e){toast(e.message||'Yüklenemedi (dosya çok büyük olabilir).')}
}
async function saveEdit(){syncEdit();const k=S.view.kind;try{await api('/api/admin/'+k,{method:'POST',body:S.view.draft});toast('Kaydedildi');back();loadAdmFeed();loadFeed()}catch(e){toast(e.message)}}
async function delEdit(){if(!confirm('Silinsin mi?'))return;try{await api('/api/admin/'+S.view.kind+'/'+S.view.draft.id+'/delete',{method:'POST',body:{}});back();loadAdmFeed();loadFeed()}catch(e){toast(e.message)}}
function toolsPage(){
  return head('Temizlik ve birleştirme','Bekleyen ve teslim edilmemiş siparişlere dokunulmaz')+`<div class="list">${li('Teslim edilen (onaylanan) siparişleri sil','Listeden kalıcı olarak kaldırılır',"V3.purge('approved')",ic('trash',18))}${li('Reddedilen / başarısız siparişleri sil','Listeden kalıcı olarak kaldırılır',"V3.purge('rejected')",ic('trash',18))}${li('İkisini birden temizle','Tüm sonuçlanmış siparişler',"V3.purge('all')",ic('trash',18))}</div>
  <div class="list">${li('TL ve '+coinName()+' ilanlarını birleştir','Aynı kategori + aynı isimli iki ilan tek ilan olur. '+coinName()+' olanı pasife alınır, teslimat TL ilanınınkidir.',"V3.merge()")}</div>`;
}
async function purge(what){if(!confirm('Seçilen siparişler kalıcı olarak silinsin mi?'))return;try{const r=await api('/api/admin/orders-clear',{method:'POST',body:{what}});toast(r.removed+' sipariş silindi.');loadOrders()}catch(e){toast(e.message)}}
async function merge(){if(!confirm('Aynı isimli ilanlar birleştirilsin mi?'))return;try{const r=await api('/api/admin/merge-products',{method:'POST',body:{}});toast(r.merged+' ilan birleştirildi.');loadAll()}catch(e){toast(e.message)}}

/* ---------- zorunlu guncelleme ---------- */
const newer=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0)}return false};
const native=()=>window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform();
let gateUrl='';
function checkUpdate(manual){
  const a=S.info.app;
  if(!a||!newer(a.version,APP_VERSION)){if(manual)toast('Uygulaman güncel (V'+APP_VERSION+')');return}
  const url=window.wmcDesktop?a.windows:native()?a.android:'';
  if(!url||(!a.force&&!manual&&gated))return;
  if(!a.force&&!manual&&LS.get('wmc_skip','')===a.version)return;
  gateUrl=url;gated=!!a.force;queue=[];close('popup');storyClose();
  if($('ov-update'))return;
  overlay('update',`<div class="upd"><div class="uorb"><img src="${LOGO}" alt=""></div><h2>Yeni sürüm hazır!</h2><span class="tag">V${esc(APP_VERSION)} → V${esc(a.version)}</span><p>${esc(a.notes||'')}</p><div class="ubar" id="ubar" style="display:none"><i></i></div><small id="utxt"></small><button class="btn full" id="ubtn" onclick="V3.doUpdate()">İndir ve güncelle</button>${a.force?'':`<button class="btn ghost full" onclick="LS.set('wmc_skip','${esc(a.version)}');V3.close('update')">Sonra</button>`}</div>`);
}
function progress(p){const b=$('ubar');if(!b)return;b.style.display='';b.firstChild.style.width=p+'%';$('utxt').textContent=p>=100?'İndirildi, kurulum açılıyor…':'İndiriliyor… %'+Math.floor(p)}
let updating=false;
async function doUpdate(){
  if(updating)return;updating=true;const btn=$('ubtn');btn.disabled=true;progress(0);
  try{
    if(window.wmcDesktop){await window.wmcDesktop.update(gateUrl,progress)}
    else{const U=window.Capacitor.Plugins.Updater;if(!U)throw new Error('Bu sürüm kendini güncelleyemiyor.');
      const h=await U.addListener('progress',e=>progress(e.percent));try{const r=await U.download({url:gateUrl});if(r&&r.needPermission){$('utxt').textContent='"Bu kaynaktan yüklemeye izin ver" seçeneğini aç, sonra geri dönüp butona tekrar bas.'}else progress(100)}finally{h.remove&&h.remove()}}
    btn.textContent='Kurulumu tekrar aç';
  }catch(e){$('utxt').textContent='İndirilemedi: '+(e.message||e);btn.textContent='Tekrar dene'}
  btn.disabled=false;updating=false;
}

/* ---------- tema ---------- */
const fxOn=()=>LS.get('wmc_fx','on')==='on';
function season(){return S.info.theme||LS.get('wmc_season','newyear')}
function effects(){
  const t=season();document.documentElement.dataset.season=t;LS.set('wmc_season',t);
  const on=fxOn()&&S.info.effects!==false&&t!=='normal'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  FX.set(on?t:'');
}

/* ---------- yatay ekran (Battle Pass) ---------- */
let landscape=false;
function orient(on){
  if(on===landscape||window.wmcDesktop)return;landscape=on;
  try{
    if(native()){const U=window.Capacitor.Plugins.Updater;if(U&&U.orientation)U.orientation({landscape:on}).catch(()=>{})}
    else if(screen.orientation&&screen.orientation.lock){if(on)screen.orientation.lock('landscape').catch(()=>{});else screen.orientation.unlock()}
  }catch(e){}
}

/* ---------- kancalar ---------- */
const P_={twofaLogin:{raw:1,html:twofaLoginPage},twofa:{title:'Güvenlik',html:twofaPage},daily:{title:'Günlük Giriş',html:dailyPage},bp:{title:'Battle Pass',html:bpPage},col:{title:'Koleksiyon',html:colPage},colSet:{title:'Koleksiyon',html:setPage},ai:{raw:1,html:aiPage},admTheme:{title:'Tema',html:themePage},admFeed:{title:'Yayınlar',html:feedPage},admEdit:{title:'Düzenle',html:editPage},admTools:{title:'Temizlik',html:toolsPage}};
function after(key,changed){
  effects();hydrate();
  const app=$('app');app.classList.toggle('wide',['bp','col','colSet'].includes(vt()));
  if(app.querySelector('.pg')&&['bp','col','colSet'].includes(vt()))app.querySelector('.pg').classList.add('w');
  const slot=$('v3d');
  if(slot){if(slot.dataset.show==='frost')showModel('frost',['frost_helmet','frost_chestplate','frost_leggings','frost_boots'],{player:true});else showModel(slot.dataset.show+slot.dataset.id,(slot.dataset.id||'').split(','),{player:slot.dataset.show==='player'})}
  if(vt()==='bp'&&!col)loadCol();
  document.body.classList.toggle('bpmode',vt()==='bp');orient(vt()==='bp');
  const ep=$('eplist');if(ep){const tab=S.view.tab||'rw',k='sc_'+tab,ax=tab==='rw'?'scrollLeft':'scrollTop';
    if(S.view[k]!=null)ep[ax]=S.view[k];else if(tab==='rw'){const c=ep.querySelector('.bcol.sel');if(c)ep.scrollLeft=c.offsetLeft-(ep.clientWidth-c.offsetWidth)/2}
    S.view[k]=ep[ax];const v=S.view;ep.onscroll=()=>{v[k]=ep[ax]}}
  const ms=$('msgs');if(ms)ms.scrollTop=ms.scrollHeight;
}
async function onLogin(){SOC.refresh();await loadFeed(true);loadDaily().then(()=>{if(daily&&daily.canClaim&&daily.open){queue.push({id:'daily-'+new Date().toDateString(),type:'event',title:daily.title,text:(daily.count+1)+'. gün ödülün seni bekliyor: '+daily.rewards[daily.count].name,target:'daily'});if(!$('ov-popup'))showPopup()}})}
function onLogout(){SOC.reset();closeAll();F.popups=[];F.stories=[];queue=[];daily=bp=col=null;ai.user=''}
async function boot(){
  effects();
  if(S.token){render();await loadAll();if(S.token)onLogin()}else render();
  try{const i=await api('/api/info',{auth:false});S.info=Object.assign(S.info,i);effects();checkUpdate()}catch(e){}
  setInterval(async()=>{if(document.hidden)return;try{const i=await api('/api/info',{auth:false});const th=S.info.theme;S.info=Object.assign(S.info,i);if(th!==i.theme)effects();checkUpdate()}catch(e){}},60000);
}

return {daily:()=>daily,aiMsg,aiSave:saveChats,shrink,step,bpTab:t=>{S.view.tab=t;reBp()},bpItem:i=>{S.view.sel.i=i;S.view.sel.full=false;reBp()},bpFull:()=>{S.view.sel.full=!S.view.sel.full;reBp()},pages:P_,feed:F,boot,after,back:back_,sound,close,open,go:go_,pickCur,picked,gift,findPlayer,giftTo,homeTop,profileTiles,navExtra,settingRows,adminRows,toggle,newsCard,onLogin,onLogout,
 next:nextPopup,popGo,story,answer,open2fa,save2fa,claimDaily,pickBp,claimBp,reloadBp:()=>loadBp(),openSet,pickItem,hide,draft,send,ask:i=>send(SUGG[i]),
 newChat:()=>{ai.cur=null;ai.hist=false;render()},openChat:id=>{ai.cur=id;ai.hist=false;render()},toggleHist:()=>{ai.hist=!ai.hist;const a=document.querySelector('.ai');if(a)a.classList.toggle('hist',ai.hist)},
 delChat:id=>{ai.list=ai.list.filter(x=>x.id!==id);if(ai.cur===id)ai.cur=null;saveChats();render()},
 admTheme,pickTheme:k=>{adm.theme=k;render()},fxAll:()=>{adm.fx=!adm.fx;render()},saveTheme,admFeed,feedTab:k=>{adm.tab=k;render()},edit,upload,clearMedia:()=>{syncEdit();S.view.draft.image='';render()},saveEdit,delEdit,
 admTools:()=>open('admTools'),purge,merge,checkUpdate,doUpdate};
})();
