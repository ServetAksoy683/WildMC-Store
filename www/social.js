/* Wild MC Store 3.3: profil, avatar ve cerceveler, takip, sohbet, yorumlar, asistan sepeti */
const SOC=(()=>{
/* ---------- magaza avatarlari: 12x12 piksel ---------- */
const C={k:'#17131a',w:'#ffffff',s:'#e8b48a',S:'#c98d63',h:'#5b3a1e',H:'#8a5a2b',y:'#f5c02c',Y:'#b0760d',r:'#e0352b',R:'#8f1414',g:'#4ea63a',G:'#2c6b1f',b:'#3d7bea',B:'#17418f',c:'#35d6d2',p:'#9b4dff',P:'#4b1d7a',o:'#f07c14',O:'#a84d06',a:'#b9c0cb',A:'#6d737f',n:'#ff9ec4',m:'#8a6231'};
const AV={
v_gezgin:['#3b7d5a','............|...hhhhhh...|..hhhhhhhh..|..hsssssshh.|..ssssssssh.|..swkssswks.|..ssssSSsss.|..sssSSSSss.|..ssskkksss.|...ssssss...|..gggggggg..|.gggggggggg.'],
v_madenci:['#4a4f5c','............|...yyyyyy...|..yyywwyyy..|.yyyywwyyyy.|.YYYYYYYYYY.|..swkssswk..|..ssssSSss..|..shhhhhhs..|..hhkkkkhh..|...hhhhhh...|..bbbbbbbb..|.bbbbbbbbbb.'],
v_okcu:['#8a6231','....GGGG....|...GGGGGG...|..GGggggGG..|..GgssssgG..|..GsssssssG.|..GwkssswkG.|..GsssSSssG.|..GssskkssG.|...GssssG...|..GGggggGG..|.mmGGGGGGmm.|.mmmGGGGmmm.'],
v_ciftci:['#5b9bd5','....yyyy....|...yyyyyy...|...rrrrrr...|.yyyyyyyyyy.|..sssssssss.|..swkssswks.|..sssssssss.|..snsSSsns..|..ssskkkss..|...ssssss...|..rrbrrbrr..|.rrrbbbbrrr.'],
v_kurbaga:['#2b5f8f','............|..ggg..ggg..|.gwwwggwwwg.|.gwkwggwkwg.|.gggggggggg.|gggggggggggg|gggGggggGggg|gngggggggngg|gkkkkkkkkkkg|.gggggggggg.|..yyyyyyyy..|..yyyyyyyy..'],
v_kedi:['#7a4dff','.o........o.|.oo......oo.|.ono....ono.|.oooooooooo.|.oOooooooOo.|.ogkooookgo.|.oooooooooo.|wwoowwwwooww|.oowwnnwwoo.|wwowkwwkwoww|...wwkkww...|....wwww....'],
v_tilki:['#1f7a6d','.o........o.|.oo......oo.|.oko....oko.|.oooooooooo.|.oooooooooo.|.oykooookyo.|.oooooooooo.|.wwooooooww.|.wwwwoowwww.|..wwwkkwww..|...wwwwww...|....wwww....'],
v_sovalye:['#8f1414','.....rr.....|....rrrr....|...aaaaaa...|..awaaaaaa..|..awaaaaaaA.|..AAAAAAAAA.|..kkkkAkkkk.|..aaaaAaaaa.|..akaaAaaka.|..aaaaAaaaa.|..AyyyyyyA..|.AAayyyyaAA.'],
v_korsan:['#2b6f9e','............|...kkkkkk...|..kkkwwkkk..|.kkkkwwkkkk.|..rrrrrrrr..|..swkskkkk..|..sssskkks..|..sssSSsss..|..hhkkkkhh..|..hhhhhhhh..|...hhhhhh...|..rwrwrwrw..'],
v_panda:['#4ea63a','............|.kk......kk.|.kkwwwwwwkk.|..wwwwwwww..|.wwwwwwwwww.|.wkkwwwwkkw.|.wkwkwwkwkw.|.wkkwwwwkkw.|.wwwwkkwwww.|.wwwkwwkwww.|..wwwwwwww..|...kkkkkk...'],
v_elf:['#8f1414','......y.....|.....gg.....|....gggg....|...gggggg...|..rrrrrrrr..|s.swkssswk.s|ssssssSSssss|..snsssssn..|..ssrrrrss..|...ssssss...|..grgrgrgr..|.gggyggyggg.'],
v_kardan:['#1d3f66','....kkkk....|....kkkk....|....rrrr....|..kkkkkkkk..|..wwwwwwww..|.wwkwwwwkww.|.wwwwooowww.|.wwwwwooooo.|.wwkwwwwkww.|..wwkkkkww..|..rrrrrrrr..|.wwwwwrrwww.'],
v_buyucu:['#2a1a4a','......p.....|.....pp.....|....ppyp....|...pppppp...|.PPPPPPPPPP.|..swkssswk..|..ssssSSss..|..wwwwwwww..|..wwwkkwww..|...wwwwww...|..ppwwwwpp..|.pppywwyppp.'],
v_ninja:['#b0760d','............|...kkkkkk...|..kkkkkkkk..|..rrrrrrrr..|..rrrrrrrrr.|..sssssssskr|..swkssswsk.|..sssssssk..|..kkkkkkkk..|..kkkkkkkk..|...kkkkkk...|..kkrrrrkk..'],
v_robot:['#35505e','.....rr.....|.....AA.....|..aaaaaaaa..|..awaaaaaa..|.AakkkkkkaA.|.AakcckcckA.|.AakkkkkkaA.|..aaaaaaaa..|..akakakaa..|..aaaaaaaa..|....AAAA....|..AAyAAcAA..'],
v_astronot:['#111533','...w....w...|...aaaaaa...|..awwwwwwa..|.awbbbbbbwa.|.abbwwbbbba.|.abwbbbbbba.|.abbbbbbbba.|.awbbbbbbwa.|..awwwwwwa..|...aaaaaa...|..wwrrbbww..|.wwwwwwwwww.'],
v_ejder:['#5a1010','.y........y.|.yY......Yy.|..pPppppPp..|.pppppppppp.|.pyypppppyy.|.pkyppppyk..|.pppppppppp.|PPpppppppPP.|..pkppppkp..|..pwkwwkwp..|...pppppp...|..PPyyyyPP..'],
v_kral:['#4b1d7a','.y..y..y..y.|.yy.yyyy.yy.|.yyyyyyyyyy.|.yryycyyryy.|..swkssswk..|..ssssSSss..|..hhsssshh..|..hhhkkhhh..|...hhhhhh...|..rrhhhhrr..|.wkwrrrrwkw.|.rrrryyrrrr.']};
const cache={};
function pix(id){
  if(cache[id])return cache[id];const a=AV[id]||AV.v_gezgin,cv=document.createElement('canvas');cv.width=cv.height=12;const x=cv.getContext('2d');
  x.fillStyle=a[0];x.fillRect(0,0,12,12);a[1].split('|').forEach((row,j)=>{for(let i=0;i<12;i++){const col=C[row[i]];if(col){x.fillStyle=col;x.fillRect(i,j,1,1)}}});
  return cache[id]=cv.toDataURL();
}
/* u = {name,avatar,frame,img} */
function av(u,size=48){
  u=u||{};const id=String(u.avatar||'skin'),frame=/^[a-z_]+$/.test(u.frame||'')?u.frame:'none';let inner;
  if(id==='skin'){const n=u.name||'';inner=`<b>${esc((n[0]||'?').toUpperCase())}</b>${mcOk(n)?`<img src="${avUrls(n)[0]}" data-n="0" data-u="${esc(n)}" alt="" onerror="SOC.skinFail(this)">`:''}`}
  else if(u.img)inner=`<img class="soft" src="${esc(S.api+'/media/'+encodeURIComponent(u.img))}" alt="">`;
  else inner=`<img src="${pix(id)}" alt="">`;
  if(u.fimg){const f=`<img class="fimg" src="${esc(S.api+'/media/'+encodeURIComponent(u.fimg))}" alt="">`,back=u.fmode==='back';
    return `<span class="frm fcus ${back?'fback':'fover'}" style="--s:${size}px">${back?f:''}<span class="avi">${inner}</span>${back?'':f}</span>`}
  return `<span class="frm fr-${frame}" style="--s:${size}px"><span class="avi">${inner}</span></span>`;
}
function skinFail(im){const n=+im.dataset.n+1,u=avUrls(im.dataset.u);if(n<u.length){im.dataset.n=n;im.src=u[n]}else im.remove()}

/* ---------- ortak ---------- */
let me=null,info={followers:0,following:0,unread:0,bio:''},cos=null,inbox=null,revs={},draft={},pickT=null;
const vt=()=>S.view&&S.view.type;
function nav(type,extra){V3.close('sheet');pushNav();S.view=Object.assign({type},extra);render()}
const head=(t,sub)=>`<div class="back" onclick="back()">${ic('back',18)} Geri</div><h2>${t}</h2><div class="sub">${sub}</div>`;
const spin='<div class="empty"><div class="spin"></div>Yükleniyor…</div>';
const fail=m=>`<div class="empty"><div class="ci">${ic('bell',30)}</div>${esc(m)}</div>`;
const myself=()=>me||{name:S.user,avatar:'skin',frame:'none'};
const unread=()=>info.unread||0;
async function refresh(){
  if(!S.token)return;
  try{const r=await api('/api/social');const old=JSON.stringify([me,info]);me=r.me;info=r;
    if(old!==JSON.stringify([me,info])&&!S.view&&(S.tab==='user'||S.tab==='home'))render()}catch(e){}
}
function reset(){me=null;cos=inbox=null;revs={};draft={};info={followers:0,following:0,unread:0,bio:''}}

/* ---------- profil ---------- */
function meCard(){
  return `<div class="pcardx" onclick="SOC.user()">${av(myself(),72)}<div class="t"><h2>${esc(S.user)}</h2><div class="pill"><span class="dot" style="${S.online?'':'background:var(--mu)'}"></span>${S.online?'Oyunda çevrimiçi':'Oyunda değil'}</div><small>${info.followers} takipçi · ${info.following} takip</small></div>${ic('chev',20)}</div>`;
}
function user(name){nav('uprof',{name:name||S.user,d:null});loadUser(S.view)}
async function loadUser(v){try{v.d=await api('/api/user/'+encodeURIComponent(v.name))}catch(e){v.err=e.message}if(S.view===v)render()}
function userPage(){
  const v=S.view;if(v.err)return fail(v.err);const d=v.d;if(!d)return spin;
  const u=d.user,mutual=d.iFollow&&d.followsMe;
  return `<div class="back" onclick="back()">${ic('back',18)} Geri</div><div class="prof">${av(u,128)}<h2>${esc(u.name)}</h2>${d.followsMe&&!d.self?`<span class="tag">${mutual?'Karşılıklı takip':'Seni takip ediyor'}</span>`:''}<p>${esc(d.bio||(d.self?'Henüz bir şey yazmadın.':''))}</p>
  <div class="counts"><button onclick="SOC.list('followers')"><b>${d.followers.length}</b><small>Takipçi</small></button><button onclick="SOC.list('following')"><b>${d.following.length}</b><small>Takip</small></button></div></div>
  ${d.self?`<button class="btn full" onclick="SOC.looks('avatar')">Keşfet: avatar ve çerçeveler</button>
    <div class="field" style="margin-top:14px"><label>Hakkımda</label><textarea class="inp" id="bio" maxlength="160">${esc(d.bio)}</textarea></div><button class="btn ghost full" onclick="SOC.saveBio()">Kaydet</button>`
  :`<div class="bar"><button class="btn ${d.iFollow?'ghost':''}" onclick="SOC.follow(${!d.iFollow})">${d.iFollow?'Takibi bırak':'Takip et'}</button><button class="btn ${mutual?'':'ghost'}" ${mutual?'':'disabled'} onclick="SOC.chat('${esc(u.name)}')">Mesaj gönder</button></div>
    ${mutual?'':`<div class="hint" style="margin-top:12px">${ic('lock',20)}<span>Mesajlaşmak için birbirinizi takip etmeniz gerekir.</span></div>`}`}`;
}
const row=(u,sub,fn,right)=>`<button class="li urow" onclick="${fn}">${av(u,44)}<div class="t">${esc(u.name)}${sub?`<small>${sub}</small>`:''}</div>${right||ic('chev',18)}</button>`;
const goUser=n=>`SOC.user('${esc(n)}')`;
function list(kind){
  const d=S.view.d;if(!d)return;const l=d[kind];
  const box=document.createElement('div');box.id='ov-sheet';box.className='ov';V3.close('sheet');
  box.innerHTML=`<div class="dim" onclick="V3.close('sheet')"></div><div class="sheet"><div class="grab"></div><b style="font-size:17px">${kind==='followers'?'Takipçiler':'Takip edilenler'}</b><div class="list" style="margin-top:10px">${l.length?l.map(u=>row(u,'',goUser(u.name))).join(''):'<div class="empty">Henüz kimse yok.</div>'}</div></div>`;
  document.body.appendChild(box);
}
async function follow(on){const v=S.view;try{v.d=await api('/api/follow',{method:'POST',body:{name:v.name,follow:on}});toast(on?'Takip ediliyor':'Takipten çıkıldı');V3.sound('pop');refresh()}catch(e){toast(e.message)}if(S.view===v)render()}
async function saveBio(){const v=S.view,b=$('bio').value;try{await api('/api/profile',{method:'POST',body:{bio:b}});if(v.d)v.d.bio=b.trim();info.bio=b.trim();toast('Kaydedildi');render()}catch(e){toast(e.message)}}

/* ---------- avatar / cerceve magazasi ---------- */
function looks(tab){nav('looks',{tab:tab||'avatar'});loadCos()}
async function loadCos(){try{cos=await api('/api/cos');me=cos.me}catch(e){cos={err:e.message}}if(vt()==='looks')render()}
const coinPr=n=>pr(n,'coin');
function preview(it){const m=myself();return it.kind==='frame'?Object.assign({},m,{frame:it.id,fimg:it.custom?it.img:'',fmode:it.mode}):{name:m.name,avatar:it.id,img:it.img,frame:m.frame,fimg:m.fimg,fmode:m.fmode}}
function looksPage(){
  if(!cos)return spin;if(cos.err)return fail(cos.err);const tab=S.view.tab,m=cos.me;
  const items=cos.items.filter(i=>i.kind===tab);
  return head('Keşfet','Avatarlar ve profil çerçeveleri · hareketli olanlar dahil')+`<div class="prof sm">${av(m,104)}${S.balance!==null?`<span class="tag">Bakiyen ${coinPr(S.balance)}</span>`:''}</div>
  <div class="seg" style="width:100%;margin-bottom:12px">${[['avatar','Avatarlar'],['frame','Çerçeveler']].map(([k,l])=>`<button class="${tab===k?'on':''}" onclick="SOC.tab('${k}')">${l}</button>`).join('')}</div>
  <div class="cosg">${items.map(i=>{const on=m[tab]===i.id;return `<button class="cos ${on?'on':''}" onclick="SOC.item('${i.id}')">${av(preview(i),64)}<b>${esc(i.name)}</b><small>${on?'Kullanılıyor':i.owned?(i.price?'Sende var':'Ücretsiz'):coinPr(i.price)}</small></button>`}).join('')}</div>`;
}
function tab(k){S.view.tab=k;render()}
function sheetBox(html){V3.close('sheet');const box=document.createElement('div');box.id='ov-sheet';box.className='ov';box.innerHTML=`<div class="dim" onclick="V3.close('sheet')"></div><div class="sheet"><div class="grab"></div>${html}</div>`;document.body.appendChild(box)}
function item(id){
  const i=cos.items.find(x=>x.id===id);if(!i)return;const on=cos.me[i.kind]===i.id;
  const ok=S.balance!==null&&S.balance>=i.price;
  sheetBox(`<div class="prof sm">${av(preview(i),140)}<h2>${esc(i.name)}</h2>${i.owned?'':`<p>${coinPr(i.price)}</p>`}</div>
  ${on?'<button class="btn full" disabled>Kullanılıyor</button>':i.owned?`<button class="btn full" onclick="SOC.equip('${i.id}')">Kullan</button>`:`<button class="btn full" id="buyb" ${ok?'':'disabled'} onclick="SOC.buy('${i.id}')">${ok?'Satın al':'Bakiyen yetersiz'}</button>`}`);
}
let buying=false;
async function buy(id){
  if(buying)return;buying=true;const b=$('buyb');if(b)b.disabled=true;
  try{await api('/api/cos/buy',{method:'POST',body:{id}});cos=await api('/api/cos/equip',{method:'POST',body:{id}});me=cos.me;V3.close('sheet');toast('Satın alındı ve kullanılıyor');V3.sound('claim');refreshBalance();render()}
  catch(e){toast(e.message);if(b)b.disabled=false}
  buying=false;
}
async function equip(id){try{cos=await api('/api/cos/equip',{method:'POST',body:{id}});me=cos.me;V3.close('sheet');V3.sound('pop');render()}catch(e){toast(e.message)}}

/* ---------- sohbet ---------- */
function chatsOpen(){nav('inbox',{});loadInbox()}
async function loadInbox(){try{inbox=(await api('/api/dm')).chats}catch(e){inbox={err:e.message}}if(vt()==='inbox'){const b=$('ibx');if(b)b.innerHTML=inboxList();else render()}}
function inboxList(){
  if(!inbox)return spin;if(inbox.err)return fail(inbox.err);
  if(!inbox.length)return `<div class="empty">Henüz sohbet edebileceğin kimse yok.<br>Oyuncu ara, takip et; o da seni takip edince burada görünür.</div>`;
  return `<div class="list">${inbox.map(c=>row(c.user,c.last?(c.mine?'Sen: ':'')+esc(c.last.slice(0,60)):'Merhaba de',`SOC.chat('${esc(c.user.name)}')`,c.unread?`<span class="nb">${c.unread}</span>`:'')).join('')}</div>`;
}
function inboxPage(){
  return head('Sohbet','Karşılıklı takipleştiğin oyuncular')+`<div class="search" style="margin-bottom:10px">${ic('search',18)}<input id="pq" placeholder="Oyuncu ara" oninput="SOC.find(this.value)" autocapitalize="off"></div><div id="found"></div><div id="ibx">${inboxList()}</div>`;
}
function find(q){clearTimeout(pickT);pickT=setTimeout(async()=>{const box=$('found');if(!box)return;if(!q.trim()){box.innerHTML='';return}
  try{const r=await api('/api/players?q='+encodeURIComponent(q.trim()));box.innerHTML=`<div class="list" style="margin-bottom:12px">${(r.players||[]).map(n=>row({name:n},'Profili gör',goUser(n))).join('')||'<div class="empty">Oyuncu bulunamadı.</div>'}</div>`}catch(e){toast(e.message)}},300)}
function chat(name){nav('dm',{name,d:null});loadDm(S.view)}
const tm=t=>new Date(t).toLocaleString('tr-TR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
function bubbles(v){
  if(v.err)return fail(v.err);if(!v.d)return spin;
  return v.d.messages.map(m=>`<div class="msg ${m.mine?'user':'model'}"><div>${esc(m.text)}<small>${tm(m.at)}</small></div></div>`).join('')||'<div class="empty">İlk mesajı sen gönder.</div>';
}
function paint(v,force){
  if(S.view!==v)return;const box=$('msgs');if(!box)return;
  if(v.d&&!$('dmh').dataset.done){$('dmh').innerHTML=av(v.d.user,38)+`<b>${esc(v.d.user.name)}</b>`;$('dmh').dataset.done=1}
  const near=box.scrollHeight-box.scrollTop-box.clientHeight<90;box.innerHTML=bubbles(v);if(near||force)box.scrollTop=box.scrollHeight;
}
let fetching=false;
async function loadDm(v,quiet){
  if(fetching&&quiet)return;fetching=true;
  try{const d=await api('/api/dm/'+encodeURIComponent(v.name));const same=v.d&&JSON.stringify(v.d.messages)===JSON.stringify(d.messages);const first=!v.d;v.d=d;v.err='';if(!same){paint(v,first);if(first)refresh()}}
  catch(e){if(!quiet||e.code==='NOT_MUTUAL'){v.err=e.message;paint(v)}}
  fetching=false;
}
function dmPage(){
  const v=S.view;
  return `<div class="ai dm"><section><header><button class="ib" onclick="back()">${ic('back',18)}</button><button id="dmh" class="dmh" ${v.d?'data-done="1"':''} onclick="SOC.user('${esc(v.name)}')">${v.d?av(v.d.user,38):''}<b>${esc(v.name)}</b></button></header>
  <div class="msgs" id="msgs">${bubbles(v)}</div>
  <div class="composer"><textarea id="dmin" rows="1" maxlength="500" placeholder="Mesaj yaz…" oninput="SOC.typing(this)" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();SOC.send()}">${esc(v.draft||'')}</textarea><button class="send" onpointerdown="event.preventDefault()" onclick="SOC.send()">${ic('send',20)}</button></div></section></div>`;
}
function typing(el){S.view.draft=el.value;el.style.height='auto';el.style.height=Math.min(120,el.scrollHeight)+'px'}
let sending=false;
async function send(){
  const v=S.view,el=$('dmin'),t=el.value.trim();if(!t||sending)return;sending=true;
  try{v.d=await api('/api/dm/'+encodeURIComponent(v.name),{method:'POST',body:{text:t}});v.draft='';if($('dmin')){$('dmin').value='';$('dmin').style.height='auto'}paint(v,true);V3.sound('tick')}
  catch(e){toast(e.message)}
  sending=false;
}
setInterval(()=>{if(!document.hidden&&S.token&&vt()==='dm'&&!S.view.err)loadDm(S.view,true)},3500);
setInterval(()=>{if(!document.hidden&&S.token){if(vt()==='inbox')loadInbox();refresh()}},20000);

/* ---------- yildiz, satis sayisi, yorumlar ---------- */
const stars=(n,s=14)=>[1,2,3,4,5].map(i=>PX.icon('star',i<=Math.round(n)?'gold':'gray',s)).join('');
function stat(p){
  const a=p.ratings?`${PX.icon('star','gold',13)} ${fmtNum(p.rating)} (${p.ratings})`:'',b=p.sold?`${p.sold} satıldı`:'';
  return a||b?`<div class="stat">${[a,b].filter(Boolean).join(' · ')}</div>`:'';
}
async function loadRevs(pid){try{revs[pid]=await api('/api/reviews/'+encodeURIComponent(pid))}catch(e){revs[pid]={err:e.message,reviews:[]}}apply(pid)}
function apply(pid){const d=revs[pid],p=prod(pid);if(p&&d&&!d.err){p.rating=d.rating;p.ratings=d.ratings;p.sold=d.sold}if(vt()==='product'&&S.view.id===pid)render()}
function reviews(pid){
  if(S.view.revFor!==pid){S.view.revFor=pid;loadRevs(pid)}
  const p=prod(pid),d=revs[pid];
  const top=`<div class="shd"><span>Yorumlar</span></div><div class="rsum"><b>${p.ratings?fmtNum(p.rating):'-'}</b><div><div class="st5">${stars(p.rating||0,18)}</div><small>${p.ratings||0} değerlendirme · ${p.sold||0} satıldı</small></div></div>`;
  if(!d)return top+spin;if(d.err)return top+fail(d.err);
  const mine=d.reviews.find(r=>r.mine),w=draft[pid]||(draft[pid]={stars:mine?mine.stars:0,text:mine?mine.text:''});
  return top+`<div class="rform"><div class="pick">${[1,2,3,4,5].map(i=>`<button onclick="SOC.pickStar('${esc(pid)}',${i})" aria-label="${i} yıldız">${PX.icon('star',i<=w.stars?'gold':'gray',30)}</button>`).join('')}</div>
  <textarea class="inp" maxlength="400" placeholder="Yorumunu yaz (isteğe bağlı)" oninput="SOC.revText('${esc(pid)}',this.value)">${esc(w.text)}</textarea>
  <div class="bar"><button class="btn" onclick="SOC.saveRev('${esc(pid)}')">${mine?'Yorumu güncelle':'Yorum yap'}</button>${mine?`<button class="btn ghost red" onclick="SOC.delRev('${esc(pid)}','')">Sil</button>`:''}</div></div>
  ${d.reviews.map(r=>`<div class="rev"><button onclick="SOC.user('${esc(r.user.name)}')">${av(r.user,40)}</button><div><div class="row"><b>${esc(r.user.name)}</b><small>${tm(r.at)}</small></div><div class="st5">${stars(r.stars)}${r.bought?'<span class="chip g">Satın aldı</span>':''}</div>${r.text?`<p>${esc(r.text)}</p>`:''}${S.admin&&!r.mine?`<button class="lnk" onclick="SOC.delRev('${esc(pid)}','${esc(r.user.name)}')">Yorumu sil</button>`:''}</div></div>`).join('')||'<div class="empty">İlk yorumu sen yap.</div>'}`;
}
function pickStar(pid,n){draft[pid].stars=n;V3.sound('tick');render()}
function revText(pid,t){draft[pid].text=t}
async function saveRev(pid){const w=draft[pid];if(!w.stars){toast('Önce yıldız seç');return}try{revs[pid]=await api('/api/reviews',{method:'POST',body:{product:pid,stars:w.stars,text:w.text}});toast('Yorumun kaydedildi');apply(pid)}catch(e){toast(e.message)}}
async function delRev(pid,who){if(!confirm('Yorum silinsin mi?'))return;try{revs[pid]=await api('/api/reviews/delete',{method:'POST',body:{product:pid,user:who}});if(!who)delete draft[pid];apply(pid)}catch(e){toast(e.message)}}

/* ---------- asistanin sepet onayi ---------- */
const lines=m=>m.cart.filter(c=>prod(c.id));
function cartCard(m,i){
  if(!m.cart||!m.cart.length)return '';const l=lines(m);
  if(m.done)return `<div class="aicart done">${m.done==='no'?'Vazgeçildi.':`${PX.icon('check','green',18)} Sepete eklendi. <button class="btn sm" onclick="go('cart')">Sepete git</button>`}</div>`;
  if(!l.length)return '';
  l.forEach(c=>{const k=curs(prod(c.id));if(!k.includes(c.cur))c.cur=k[0]});
  const tot=cur=>l.filter(c=>c.cur===cur).reduce((a,c)=>a+priceFor(prod(c.id),cur)*c.qty,0);
  return `<div class="aicart">${l.map(c=>{const p=prod(c.id),k=curs(p),n=m.cart.indexOf(c);return `<div class="acl">${thumb(p,20)}<div class="t"><b>${esc(p.name)}</b><small>${pr(priceFor(p,c.cur)*c.qty,c.cur)}</small>${k.length>1?`<div class="cur2">${k.map(x=>`<button class="${x===c.cur?'on':''}" onclick="SOC.aiEdit(${i},${n},'cur','${x}')">${x==='coin'?coinName():'TL'}</button>`).join('')}</div>`:''}</div>
    <div class="qty"><button onclick="SOC.aiEdit(${i},${n},'q',-1)">${ic('minus',14)}</button><b>${c.qty}</b><button onclick="SOC.aiEdit(${i},${n},'q',1)">${ic('plus',14)}</button></div></div>`}).join('')}
  <div class="atot">Toplam: ${['tl','coin'].filter(tot).map(x=>pr(tot(x),x)).join(' + ')}</div><div class="bar"><button class="btn" onclick="SOC.aiOk(${i})">Onayla, sepete ekle</button><button class="btn ghost" onclick="SOC.aiNo(${i})">Vazgeç</button></div></div>`;
}
function aiMsg(i){return V3.aiMsg(i)}
function aiEdit(i,n,kind,val){const m=aiMsg(i),c=m&&m.cart[n];if(!c||m.done)return;if(kind==='cur')c.cur=val;else{c.qty+=val;if(c.qty<1)m.cart.splice(n,1);else c.qty=Math.min(10,c.qty)}V3.aiSave();render()}
function aiOk(i){
  const m=aiMsg(i);if(!m||m.done)return;
  lines(m).forEach(c=>{const x=S.cart.find(y=>y.id===c.id&&y.cur===c.cur);if(x)x.qty=Math.min(10,x.qty+c.qty);else S.cart.push({id:c.id,cur:c.cur,qty:c.qty})});
  m.done='yes';saveCart();V3.aiSave();V3.sound('pop');toast('Sepete eklendi');render();
}
function aiNo(i){const m=aiMsg(i);if(!m||m.done)return;m.done='no';V3.aiSave();render()}

/* ---------- yonetici: avatar ve cerceve yonetimi ---------- */
let admItems=null;
function admOpen(){nav('admAv',{tab:'avatar',name:'',price:'',img:'',mode:'over'});admItems=null;admLoad()}
async function admLoad(){try{admItems=(await api('/api/admin/cos')).items}catch(e){admItems={err:e.message}}if(vt()==='admAv')render()}
function admPage(){
  const v=S.view,fr=v.tab==='frame';
  const pv=v.img?(fr?{name:S.user,fimg:v.img,fmode:v.mode}:{avatar:'u_x',img:v.img}):null;
  const list=!admItems?spin:admItems.err?fail(admItems.err):`<div class="list">${admItems.filter(i=>i.kind===v.tab&&i.id!=='skin'&&i.id!=='none').map(i=>`<div class="li admrow ${i.hidden?'off':''}">${av(preview(i),48)}<div class="t">${esc(i.name)}<small>${i.custom?'Senin eklediğin':i.hidden?'Kaldırıldı':'Hazır'}</small></div>
    <input class="inp" id="pr_${i.id}" inputmode="numeric" value="${i.price}" aria-label="Fiyat"><button class="tag" onclick="SOC.admPrice('${i.id}')">Kaydet</button>${i.custom?`<button class="tag del" onclick="SOC.admDel('${i.id}')">Sil</button>`:`<button class="tag ${i.hidden?'':'del'}" onclick="SOC.admHide('${i.id}',${!i.hidden})">${i.hidden?'Geri getir':'Kaldır'}</button>`}</div>`).join('')}</div>`;
  return head('Avatar ve çerçeveler','Ekle, fiyat belirle, kaldır · eklenenler Keşfet\'te görünür')+`<div class="seg" style="width:100%;margin-bottom:12px">${[['avatar','Avatarlar'],['frame','Çerçeveler']].map(([k,l])=>`<button class="${v.tab===k?'on':''}" onclick="SOC.admTab('${k}')">${l}</button>`).join('')}</div>
  <div class="field"><label>${fr?'Çerçeve resmi (ortası saydam PNG ya da GIF)':'Profil resmi (PNG, JPG, WEBP ya da hareketli GIF, kare)'}</label>${pv?`<div class="prof sm">${av(pv,120)}</div>`:''}<label class="btn ghost full" style="text-align:center;cursor:pointer">${v.img?'Resmi değiştir':'Resim / GIF seç'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" style="display:none" onchange="SOC.admUp(this)"></label></div>
  ${fr?`<div class="field"><label>Resim nasıl dursun?</label><select class="inp" onchange="S.view.mode=this.value;render()"><option value="over" ${v.mode==='over'?'selected':''}>Avatarın üstünde (ortası boş çerçeve)</option><option value="back" ${v.mode==='back'?'selected':''}>Avatarın arkasında (kenardan görünür)</option></select></div>`:''}
  <div class="field"><label>Ad</label><input class="inp" id="an" maxlength="30" value="${esc(v.name)}" oninput="S.view.name=this.value"></div>
  <div class="field"><label>Fiyat (${coinName()}, 0 = ücretsiz)</label><input class="inp" id="ap" inputmode="numeric" value="${esc(v.price)}" oninput="S.view.price=this.value"></div>
  <button class="btn full" style="margin-bottom:16px" onclick="SOC.admSave()">Ekle</button>${list}`;
}
function admTab(k){Object.assign(S.view,{tab:k,img:'',name:'',price:''});render()}
/* GIF oldugu gibi yuklenir; diger resimler saydamlik korunarak PNG olarak kucultulur */
function fitImg(f){return new Promise(res=>{if(f.type==='image/gif')return res(f);const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,512/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>res(b||f),'image/png')};im.onerror=()=>res(f);im.src=u})}
async function admUp(inp){const f=inp.files&&inp.files[0],v=S.view;if(!f)return;try{toast('Yükleniyor…');const r=await fetch(S.api+'/api/admin/media',{method:'POST',headers:{Authorization:'Bearer '+S.token},body:await fitImg(f)});const j=await r.json();if(!r.ok)throw new Error(j.message);v.img=j.media;render()}catch(e){toast(e.message||'Yüklenemedi (dosya çok büyük olabilir).')}}
const num=t=>{const n=Number(String(t).trim().replace(',','.')||0);return Number.isFinite(n)&&n>=0?n:null};
async function admPost(path,body,msg){try{admItems=(await api(path,{method:'POST',body})).items;cos=null;toast(msg);render();refresh();return true}catch(e){toast(e.message);return false}}
async function admSave(){const v=S.view,price=num(v.price);if(!v.img)return toast('Önce resim seç');if(price===null)return toast('Fiyat sayı olmalı');
  const body={kind:v.tab,name:v.name,price,image:v.img,mode:v.mode};v.img=v.name=v.price='';if(!await admPost('/api/admin/cos',body,'Eklendi, Keşfet\'te görünüyor'))Object.assign(v,{img:body.image,name:body.name,price:String(price)}),render()}
function admPrice(id){const price=num($('pr_'+id).value);if(price===null)return toast('Fiyat sayı olmalı');admPost('/api/admin/cos/update',{id,price},'Fiyat kaydedildi')}
function admHide(id,hidden){if(hidden&&!confirm('Mağazadan kaldırılsın mı? Kullananlar varsayılana döner.'))return;admPost('/api/admin/cos/update',{id,hidden},hidden?'Kaldırıldı':'Geri getirildi')}
function admDel(id){if(confirm('Tamamen silinsin mi? Kullananlar varsayılana döner.'))admPost('/api/admin/cos/delete',{id},'Silindi')}

Object.assign(V3.pages,{uprof:{title:'Profil',html:userPage},looks:{title:'Keşfet',html:looksPage},inbox:{title:'Sohbet',html:inboxPage},dm:{raw:1,html:dmPage},admAv:{title:'Avatarlar',html:admPage}});
return {av,skinFail,pix,refresh,reset,meCard,unread,user,list,follow,saveBio,looks,tab,item,buy,equip,chats:chatsOpen,find,chat,typing,send,stat,reviews,pickStar,revText,saveRev,delRev,cartCard,aiEdit,aiOk,aiNo,admOpen,admUp,admSave,admDel,admTab,admPrice,admHide,myself,info:()=>info};
})();
