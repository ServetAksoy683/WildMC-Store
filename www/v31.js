/* Wild MC Store 3.1 */
(()=>{
const END=new Date('2027-01-11T00:00:00+03:00');
const _api=api;
window.api=async(p,o)=>{
  if(p==='/api/daily/claim'&&Date.now()>=END)throw new Error('Günlük giriş etkinliği sona erdi.');
  const r=await _api(p,o);
  if(p==='/api/daily'){r.title=(r.title||'Günlük Giriş')+' · son gün 10 Ocak';if(Date.now()>=END){r.open=false;r.canClaim=false}}
  return r;
};

const PLAIN=['#f5c542','#ffffff','#e5484d','#3b82f6','#22c55e','#a855f7','#f97316','#64748b'];
const ANIM=[['#f5c542','#fff3b0'],['#ff0000','#ffb000','#00e676','#00b0ff','#d500f9'],['#00e5ff','#2962ff'],['#ff1744','#ff9100'],['#00e676','#003d1f'],['#d500f9','#ff80ab'],['#ffffff','#81d4fa'],['#111111','#f5c542']];
const FRAMES=[...PLAIN.map(c=>[c,false]),...ANIM.map(a=>[`conic-gradient(${a.join()},${a[0]})`,true])];
const HEADS=['','MHF_Steve','MHF_Alex','MHF_Creeper','MHF_Enderman','MHF_Skeleton','MHF_Pig','MHF_Golem'];
const key=k=>'p31_'+S.user+'_'+k;
const get=k=>Math.max(0,+LS.get(key(k),0)||0);
const head=i=>`https://mc-heads.net/avatar/${encodeURIComponent(HEADS[i]||S.user)}/96`;
const av=(a,f,cls='')=>{const [bg,an]=FRAMES[f]||FRAMES[0];return `<span class="av ${cls}"><i class="${an?'spin':''}" style="background:${bg}"></i><img src="${head(a)}" alt=""></span>`};

const soc=b=>api('/api/social',{method:'POST',body:b});
window.P31={set(k,v){LS.set(key(k),v);soc({do:'profile',a:get('a'),f:get('f')}).catch(e=>toast(e.message));document.querySelector('.p31')?.remove();draw()}};
function draw(){
  if(S.tab!=='user'||S.view||!S.user||!S.token)return;
  const pg=document.querySelector('#main .pg');if(!pg||pg.querySelector('.p31'))return;
  const a=get('a'),f=get('f');
  const d=document.createElement('div');d.className='p31';
  d.innerHTML=`${av(a,f,'big')}<b>${esc(S.user)}</b><small>Avatar (ilki kendi skinin)</small>
  <div class="row">${HEADS.map((_,i)=>`<button class="${i===a?'on':''}" onclick="P31.set('a',${i})"><img src="${head(i)}" alt="Avatar ${i+1}"></button>`).join('')}</div>
  <small>Çerçeve (8 sade, 8 animasyonlu)</small>
  <div class="row">${FRAMES.map((_,i)=>`<button class="${i===f?'on':''}" onclick="P31.set('f',${i})" aria-label="Çerçeve ${i+1}">${av(a,i)}</button>`).join('')}</div>`;
  pg.prepend(d);
  const box=document.createElement('div');d.append(box);
  soc({do:'profile',a,f}).then(r=>people(box,r.users)).catch(e=>box.textContent=e.message);
}
function el(html,cls){const d=document.createElement('div');d.className=cls||'';d.innerHTML=html;return d}
function people(box,users){
  box.innerHTML='<b>Oyuncular</b>';
  users.forEach(u=>{
    const r=el(`${av(u.a||0,u.f||0).replace(head(u.a||0),u.a?head(u.a):`https://mc-heads.net/avatar/${encodeURIComponent(u.name)}/96`)}<span>${esc(u.name)}</span><button>${u.followed?'Takibi bırak':'Takip et'}</button>${u.followed&&u.follower?'<button>Sohbet</button>':''}`,'usr');
    const [f,c]=r.querySelectorAll('button');
    f.onclick=()=>soc({do:'follow',to:u.name}).then(x=>people(box,x.users)).catch(e=>toast(e.message));
    if(c)c.onclick=()=>chat(u.name);
    box.append(r);
  });
}
function chat(to){
  const d=el(`<header><button>✕</button> ${esc(to)}</header><div class="m"></div><form><input maxlength="300" placeholder="Mesaj yaz"><button>Gönder</button></form>`,'dm');
  const m=d.querySelector('.m'),i=d.querySelector('input');
  const load=text=>soc({do:'chat',to,text}).then(r=>{m.innerHTML=r.msgs.map(x=>`<p class="${x.from===S.user?'me':''}">${esc(x.text)}</p>`).join('');m.scrollTop=m.scrollHeight}).catch(e=>toast(e.message));
  const t=setInterval(()=>load(),4000);
  d.querySelector('header button').onclick=()=>{clearInterval(t);d.remove()};
  d.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(v){i.value='';load(v)}};
  document.body.append(d);load();
}
function reviews(){
  if(!S.token||!S.view||S.view.type!=='product')return;
  const pg=document.querySelector('#main .pg');if(!pg||pg.querySelector('.rv'))return;
  const id=S.view.id,box=el('','rv');pg.append(box);
  const show=r=>{
    const l=Object.entries(r.reviews),avg=l.length?(l.reduce((a,x)=>a+x[1].s,0)/l.length).toFixed(1):'-';
    box.innerHTML=`<b>★ ${avg} (${l.length} yorum) · ${r.sold} adet satıldı</b><form><select>${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select><input maxlength="200" placeholder="Yorumun"><button>Gönder</button></form>${l.map(([n,x])=>`<p><b>${esc(n)}</b> ${'★'.repeat(+x.s)}<br>${esc(x.t)}</p>`).join('')}`;
    box.querySelector('form').onsubmit=e=>{e.preventDefault();soc({do:'product',to:id,stars:+box.querySelector('select').value,text:box.querySelector('input').value}).then(show).catch(x=>toast(x.message))};
  };
  soc({do:'product',to:id}).then(show).catch(e=>box.textContent=e.message);
}
new MutationObserver(()=>{draw();reviews()}).observe($('app'),{childList:true,subtree:true});

/* sohbetten sipariş: onay butonu olmadan sepete hiçbir şey eklenmez */
const low=s=>String(s).toLocaleLowerCase('tr-TR');
function offer(text){
  const t=low(text);
  if(!/(satın|sepet|ist[iı]?[y]?orum|alayım|alıcam|alacağım|almak)/.test(t)||/(istemi|istemiyo|almay|iptal|çıkar|sil)/.test(t))return;
  let rest=t;const found=[];
  [...S.products].sort((x,y)=>y.name.length-x.name.length).forEach(p=>{
    const n=low(p.name),i=rest.indexOf(n);if(i<0)return;
    const m=rest.slice(0,i).match(/(\d+)\s*(tane|adet|x)?\s*$/);
    found.push({p,q:Math.min(10,Math.max(1,m?+m[1]:1))});
    rest=rest.slice(0,i)+'|'+rest.slice(i+n.length);
  });
  if(!found.length)return;
  document.querySelector('.ask31')?.remove();
  const d=document.createElement('div');d.className='ask31';
  d.innerHTML=`<b>Sepete ekleyeyim mi?</b>${found.map(({p,q},i)=>`<label><input type="checkbox" checked value="${i}"> ${q} × ${esc(p.name)} <span>${pr(priceFor(p,curs(p)[0]),curs(p)[0])}</span></label>`).join('')}<div><button class="no">Vazgeç</button><button class="yes">Onayla</button></div>`;
  d.querySelector('.no').onclick=()=>d.remove();
  d.querySelector('.yes').onclick=()=>{
    const sel=[...d.querySelectorAll('input:checked')].map(c=>found[+c.value]);d.remove();
    if(!sel.length)return;
    sel.forEach(({p,q})=>addCart(p.id,q,true,curs(p)[0]));go('cart');toast('Sepete eklendi');
  };
  document.body.append(d);
}
const _send=V3.send;
V3.send=x=>{const el=$('ain');const t=x||(el&&el.value)||'';const r=_send(x);offer(t);return r};
})();
