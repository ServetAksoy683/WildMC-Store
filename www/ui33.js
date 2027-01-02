/* Wild MC Store 3.3: siyah-altin arayuz (ust cubuk, menu, ana sayfa, profil) */
Object.assign(P,{
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.500V12l3 2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/>',
 pen:'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',
 bars:'<path d="M5 20v-7M12 20V5M19 20v-10"/>',pal:'<path d="M12 3a9 9 0 1 0 0 18c2 0 1.500-2 1-3s0-2 1.500-2H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 11h.01M10 7.500h.01M15 7.500h.01"/>',
 bell:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500h.01"/>',
 screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>',
 shieldk:'<path d="M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>',
 play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.500l6 3.500-6 3.500z" fill="currentColor"/>',fire:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 1.500-4.500 3-6 0 2 1 3 2 3 1.500-2 0-5 1-8z"/>'});

const balNum=n=>Number(n).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2});
const coinBadge=()=>`<span class="wc">${coinSym()}</span>`;
const hasBal=()=>S.balance!==null&&S.info.coin&&S.info.coin.enabled;

function topUp(){
  sheetUi(`<b style="font-size:17px">Bakiye yükleme</b><p class="sub" style="margin:8px 0">Mağaza bakiyen sunucudaki oyun paranla aynıdır. Oyunda para kazandıkça burada da artar; uygulamadan gerçek parayla yükleme yoktur.</p><button class="btn full" onclick="V3.close('sheet');refreshBalance()">Bakiyeyi yenile</button>`);
}
function sheetUi(html){V3.close('sheet');const b=document.createElement('div');b.id='ov-sheet';b.className='ov';b.innerHTML=`<div class="dim" onclick="V3.close('sheet')"></div><div class="sheet"><div class="grab"></div>${html}</div>`;document.body.appendChild(b)}

/* ---------- ust cubuk ---------- */
header=function(){
  const n=cartCount(),u=SOC.unread();
  return `<header class="h33"><button class="brand" onclick="go('home')" aria-label="Ana sayfa"><img src="art-logo.webp" alt=""><span><b>Wild MC</b><em>Store</em></span></button>
  <div class="search hsearch">${ic('search',20)}<input id="hq" placeholder="Ürün, kategori veya özellik ara..." value="${esc(S.q)}" oninput="searchTop(this)"></div>
  ${hasBal()?`<div class="bal33"><button onclick="go('user')" aria-label="Bakiye">${coinBadge()}<b>${balNum(S.balance)}</b></button><button class="plus" onclick="topUp()" aria-label="Bakiye yükle">${ic('plus',18)}</button></div>`:'<span style="flex:1"></span>'}
  <button class="hbtn" onclick="go('cart')" aria-label="Sepet">${ic('cart',22)}${n?`<span class="badge">${n}</span>`:''}</button>
  <button class="hbtn" onclick="go('user')" aria-label="Profil">${ic('user',22)}${u?`<span class="badge">${u}</span>`:''}</button></header>`;
};
function searchTop(el){
  S.q=el.value;const pos=el.selectionStart,id=el.id;
  if(S.tab==='shop'&&!S.view){upd();return}
  S.tab='shop';S.view=null;render();const q=$(id);if(q&&q.offsetParent){q.focus();q.setSelectionRange(pos,pos)}else{const m=$('q');if(m){m.focus();m.setSelectionRange(pos,pos)}}
}

/* ---------- alt / yan menu ---------- */
nav=function(){
  const v=S.view&&S.view.type,t=v?'':S.tab,n=cartCount(),u=SOC.unread();
  const b=(cls,on,fn,i,l,badge)=>`<button class="${cls}${on?' on':''}" onclick="${fn}">${ic(i,23)}<span>${l}</span>${badge?`<span class="badge">${badge}</span>`:''}</button>`;
  return '<nav>'+
    b('bt',t==='home',"go('home')",'home','Ana Sayfa')+b('bt',t==='shop'||v==='cat',"go('shop')",'cart','Mağaza')+
    b('sd',t==='home',"go('home')",'home','Mağaza')+
    b('',t==='news',"go('news')",'news','Haberler')+
    b('sd',t==='map',"go('map')",'map','Haritalar')+b('sd',t==='cart',"go('cart')",'cart','Sepet',n)+b('sd',t==='user'||v==='uprof',"go('user')",'user','Profil',u)+
    (S.info.battlepass?b('',v==='bp',"V3.go('bp')",'star','Battlepass'):'')+
    (S.info.collection?b('sd',v==='col'||v==='colSet',"V3.go('col')",'grid','Koleksiyon'):'')+
    b('sd',v==='ai',"V3.go('ai')",'spark','Asistan')+b('sd',v==='looks',"SOC.looks()",'eye','Keşfet')+
    b('bt',false,'moreMenu()','grid','Daha Fazla',u)+
    '<div class="navtag">Wild MC Store<small>Daha fazlası mümkün!</small></div></nav>';
};
function moreMenu(){
  const it=[['user','Profil',"go('user')"],['cart','Sepet',"go('cart')"],['eye','Keşfet',"SOC.looks()"],['map','Haritalar',"go('map')"],S.info.collection&&['grid','Koleksiyon',"V3.go('col')"],['spark','Wild Asistan',"V3.go('ai')"],['chat','Sohbet',"SOC.chats()"]].filter(Boolean);
  sheetUi(`<div class="more">${it.map(([i,l,f])=>`<button onclick="V3.close('sheet');${f}">${ic(i,26)}<span>${l}</span></button>`).join('')}</div>`);
}
shell=function(title,body,withNav){
  navOn=true;const w=/^<div class="(home|catpage|home33|prof33|bp33)/.test(body)||['bp','col','colSet'].includes(S.view&&S.view.type);
  return header()+`<main id="main"><div class="pg${w?' w':''}">${body}</div></main>`+nav().replace('<nav>',withNav?'<nav>':'<nav class="sub">');
};

/* ---------- 4 renkli kutu ---------- */
function tiles33(){
  const d=V3.daily(),u=SOC.unread(),t=[];
  if(S.info.battlepass)t.push(['purple',"V3.go('bp')",PX.icon('crown','purple',44),'Battlepass','Görevler ve ödüller']);
  if(S.info.collection)t.push(['green',"V3.go('col')",PX.icon('gem','emerald',44),'Koleksiyon','Setlerin 3D']);
  if(S.info.daily&&d&&d.open)t.push(['red',"V3.go('daily')",PX.icon('gift',null,44),d.title||'Günlük Giriş',d.canClaim?'Ödülün hazır!':d.count+'/7 alındı',d.canClaim]);
  t.push(['blue',"V3.go('ai')",`<img class="robot" src="${SOC.pix('v_robot')}" alt="">`,'Wild Asistan','Her şeyi sor']);
  if(t.length<4)t.push(['gold','SOC.chats()',PX.icon('book',null,44),'Sohbet',u?u+' yeni mesaj':'Arkadaşların',u>0]);
  return `<div class="t33">${t.map(([c,f,i,n,s,dot])=>`<button class="${c}" onclick="${f}">${dot?'<em></em>':''}<span class="ti">${i}</span><span class="tt"><b>${esc(n)}</b><small>${esc(s)}</small></span>${ic('chev',20)}</button>`).join('')}</div>`;
}

/* ---------- ana sayfa ---------- */
const media33=m=>S.api+'/media/'+encodeURIComponent(m);
function storyCard(){
  const st=V3.feed.stories,seen=jparse(LS.get('wmc_'+(S.user||'').toLowerCase()+'_stories','[]'),[]);
  const c=st.length?st.slice(0,3).map((s,i)=>`<button class="sc ${seen.includes(s.id)?'seen':''}" onclick="V3.story(${i})"><span>${/\.(mp4|webm)$/.test(s.media)?`<video src="${media33(s.media)}#t=0.1" muted preload="metadata" playsinline></video>`:`<img src="${media33(s.media)}" alt="">`}</span><small>${esc(s.title||'Wild MC')}</small></button>`).join('')
   :[['Wild MC',"go('news')",'<img class="fit" src="art-logo.webp" alt="">'],['Güncellemeler',"go('news')",'<img src="art-banner.webp" alt="">'],['Etkinlikler',V3.daily()&&V3.daily().open?"V3.go('daily')":"go('news')",PX.icon('gift',null,34)]].map(([n,f,i])=>`<button class="sc" onclick="${f}"><span>${i}</span><small>${n}</small></button>`).join('');
  return `<section class="box stbox"><h4>${ic('play',20)} Story<button onclick="${st.length?'V3.story(0)':"go('news')"}">Tümünü Gör ${ic('chev',14)}</button></h4><div class="scs">${c}</div></section>`;
}
function chatCard(){
  const l=SOC.info().last;
  return `<section class="box chbox" onclick="SOC.chats()"><h4>${ic('chat',20)} Sohbet<span class="on"><i></i>Çevrimiçi: ${S.info.online||0}</span></h4><div class="msg1">${l?SOC.av(l.user,38):'<img class="lg" src="art-logo.webp" alt="">'}<div><b>${esc(l?l.user.name:'Wild MC')}</b><small>${esc(l?l.text:'Arkadaşlarını takip et, sohbete başla.')}</small></div>${l?`<time>${new Date(l.at).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}</time>`:''}</div></section>`;
}
const pimg=(p,sz)=>p.image?`<img src="${esc(imgUrl(p.image))}" alt="">`:`<span class="noimg" style="--c:${esc(p.color||'#b5642a')}">${ic(ico(p.icon),sz)}</span>`;
function featCard(p,i){
  const words=p.name.split(' '),half=Math.ceil(words.length/2);
  return `<div class="feat f${i}${p.image?' has':''}" onclick="openP('${esc(p.id)}')">${p.image?`<div class="fbg" style="background-image:url('${esc(imgUrl(p.image))}')"></div>`:`<div class="fico">${ic(ico(p.icon),120)}</div>`}${i===0?`<span class="rib">${PX.icon('crown',null,16)} Öne Çıkan</span>`:''}
    <div class="ft"><h3>${esc(words.slice(0,half).join(' '))} <b>${esc(words.slice(half).join(' '))}</b></h3><p>${esc(p.short||'')}</p><div class="fp">${curs(p).map(c=>`<span>${c==='coin'?coinBadge()+fmtNum(priceFor(p,c)):money(priceFor(p,c))}</span>`).join('')}</div></div><button class="ybtn">İncele ${ic('chev',16)}</button></div>`;
}
homeView=function(){
  let feat=S.products.filter(p=>p.featured);S.products.forEach(p=>{if(feat.length<2&&!feat.includes(p))feat.push(p)});
  const pop=S.products.slice().sort((a,b)=>(b.sold||0)-(a.sold||0)).slice(0,4);
  return `<div class="home33"><div class="hmain">
    <button class="hero33" onclick="SOC.looks()" aria-label="Wild MC Store - Şimdi Keşfet"><img src="art-hero.webp" alt=""></button>
    ${tiles33()}
    ${feat.length?`<div class="feats">${feat.slice(0,2).map(featCard).join('')}</div>`:''}
  </div><aside class="hside">${storyCard()}${chatCard()}
    <button class="catbtn" onclick="go('shop')">${ic('grid',34)}<span><b>Kategoriler</b><small>Tüm ürünler</small></span>${ic('chev',20)}</button>
    <section class="box popbox"><h4>${ic('fire',20)} Popüler Ürünler<button onclick="go('shop')">Tümü ${ic('chev',14)}</button></h4><div class="pops">${pop.length?pop.map(p=>`<button onclick="openP('${esc(p.id)}')" aria-label="${esc(p.name)}">${pimg(p,34)}<small>${esc(p.name)}</small></button>`).join(''):'<div class="empty">Henüz ürün yok.</div>'}</div></section>
  </aside></div>`;
};
const shopView=()=>`<div class="home"><div class="search shsearch">${ic('search',18)}<input id="q" placeholder="Ürün, kategori veya özellik ara..." value="${esc(S.q)}" oninput="S.q=this.value;const h=$('hq');if(h)h.value=S.q;upd()"></div><div id="hbody">${homeBody()}</div></div>`;

/* ---------- profil ---------- */
profileView=function(){
  const me=SOC.myself(),i=SOC.info(),st=i.stats||{},d=S.info;
  const row=(ico,t,sub,right,fn)=>`<div class="srow"${fn?` onclick="${fn}"`:''}><span class="si">${ic(ico,24)}</span><div class="t"><b>${t}</b><small>${sub}</small></div>${right||ic('chev',18)}</div>`;
  const sw=on=>`<span class="sw ${on?'on':''}"></span>`;
  const snd=LS.get('wmc_sound','on')==='on',fx=LS.get('wmc_fx','on')==='on';
  const banner=`<section class="pban"><button class="pav" onclick="SOC.looks()" aria-label="Avatarı değiştir">${SOC.av(me,104)}<i class="${S.online?'on':''}"></i></button>
    <div class="pinfo"><h2>${esc(S.user)} <button onclick="SOC.user()" aria-label="Profili düzenle">${ic('pen',17)}</button></h2><div class="pst"><i class="${S.online?'on':''}"></i>${S.online?'Oyunda çevrimiçi':'Oyunda değil'}</div>
    <div class="pfl"><button onclick="SOC.user()">${PX.icon('crown',null,20)} ${i.followers||0} Takipçi</button><button onclick="SOC.user()">${ic('user',18)} ${i.following||0} Takip</button></div></div></section>`;
  const bal=hasBal()?`<section class="pbal"><img src="art-coins.webp" alt=""><div class="t"><small><b>Bakiyem</b> - ${coinName()}</small><strong>${coinBadge()}${balNum(S.balance)}</strong></div><button class="obtn" onclick="topUp()">Bakiye Yükle ${ic('chev',15)}</button></section>`:'';
  const settings=`<section class="sets33">
    ${row('user','Üye Bilgileri','Hesap bilgilerini görüntüle','','SOC.user()')}
    ${row('pal','Tema Ayarları','Arayüz temasını değiştir',`<select onchange="setTheme(this.value)">${[['dark','Koyu Tema'],['light','Açık Tema'],['auto','Otomatik']].map(([k,l])=>`<option value="${k}" ${S.theme===k?'selected':''}>${l}</option>`).join('')}</select>`)}
    ${row('bell','Ses Ayarları','Ödül ve tıklama seslerini yönet',sw(snd),"V3.toggle('wmc_sound')")}
    ${row('spark','Tema Efektleri','Kar, süslemeler ve animasyonlar',sw(fx),"V3.toggle('wmc_fx')")}
    ${row('shieldk','İki Aşamalı Doğrulama','Şifreden sonra güvenlik sorusu','','V3.open2fa()')}
    ${row('info','Uygulama Sürümü','v'+APP_VERSION,'<span class="obtn sm">Kontrol Et</span>','V3.checkUpdate(true)')}
    ${row('screen','Görünüm','Uygulama görünümünü özelleştir',`<div class="seg">${[['auto','Oto'],['light','Açık'],['dark','Koyu']].map(([k,l])=>`<button class="${S.theme===k?'on':''}" onclick="event.stopPropagation();setTheme('${k}')">${l}</button>`).join('')}</div>`)}
    ${row('globe','Sunucu Adresi',esc(S.api||'-'),'<span class="obtn sm">Değiştir</span>','chApi()')}</section>`;
  let orders=`<div class="sec">Siparişlerim<button class="tag" onclick="loadOrders();refreshBalance()">Yenile</button></div><div class="list">${S.orders.length?S.orders.map(o=>{const s=STAT[o.status]||[o.status,''];return `<div class="ord"><div class="row"><b>#${esc(o.id)}</b><span class="chip ${s[1]}">${s[0]}</span></div><small>${sumLines(o)}</small><div class="row"><small>${fdate(o.created)} · ${METH[o.method]||o.method}</small><b class="price" style="font-size:14px">${o.giftFrom?'Hediye':o.note?'Ücretsiz':pr(o.total,o.currency)}</b></div></div>`}).join(''):'<div class="empty" style="padding:22px">Henüz siparişin yok.</div>'}</div>`;
  if(S.admin){
    if(S.oldServer||!('stats' in i))orders+=`<div class="hint" style="margin-bottom:10px">${ic('bell',20)}<span><b>Sunucudaki S-Login eklentisi eski sürüm.</b> 3.3 JAR'ını yükleyip sunucuyu yeniden başlat.</span></div>`;
    else if(!(d.coin&&d.coin.enabled))orders+=`<div class="hint" style="margin-bottom:10px">${ic('bell',20)}<span>Bakiye sistemi kapalı: sunucuda Vault ya da bir ekonomi eklentisi bulunamadı.</span></div>`;
    const li=(t,s,f)=>`<div class="li" onclick="${f}" style="cursor:pointer"><div class="t">${t}<small>${s}</small></div>${ic('chev',18)}</div>`;
    orders+=`<div class="sec">Yönetici</div><div class="list">${li('Ürünleri yönet','Ürün ekle, düzenle, sil','openAdmProducts()')}${li('Kategorileri yönet','Kategori ekle, resim koy','openAdmCats()')}${V3.adminRows()}</div>
    <div class="sec">Bekleyen elden ödemeler</div><div class="list">${S.pending.length?S.pending.map(o=>`<div class="ord"><div class="row"><b>${esc(o.player)}</b><span class="price" style="font-size:15px">${money(o.total)}</span></div><small>${sumLines(o)}</small><small>#${esc(o.id)} · ${fdate(o.created)}</small><div class="bar"><button class="btn sm" onclick="adm('${esc(o.id)}','approve')">Ödeme alındı · onayla</button><button class="btn sm red" onclick="adm('${esc(o.id)}','reject')">Reddet</button></div></div>`).join(''):'<div class="empty" style="padding:22px">Bekleyen sipariş yok.</div>'}</div>`;
  }
  const stat=(i_,t,v)=>`<div>${i_}<span><small>${t}</small><b>${v}</b></span></div>`;
  return `<div class="prof33"><div class="p-ban">${banner}</div><div class="p-bal">${bal}</div><div class="p-tiles">${tiles33()}</div><div class="p-set">${settings}${orders}</div>
    <div class="p-side"><section class="box stats"><h4>${ic('bars',20)} Hesap İstatistikleri</h4>${stat(ic('cart',26),'Toplam Alışveriş',st.orders||0)}${stat(coinBadge(),'Harcanan Tutar',balNum(st.spent||0)+' TL')}${stat(ic('star',26),'Toplam Etkinlik',st.events||0)}</section>
    <img class="promo" src="art-promo.webp" alt="Wild MC Store"><button class="logout" onclick="logout()">${ic('out',20)} Çıkış Yap</button></div>
</div>`;
};
