/* Minecraft tarzi piksel cizimler (16x16). Emoji yerine her yerde bunlar kullanilir. */
const PX=(()=>{
const M={diamond:['#1b8f92','#3fd9d0','#c4fff6'],emerald:['#0b7a33','#22c65a','#a9ffc2'],gold:['#b0760d','#f5c02c','#fff3a3'],iron:['#8b9096','#cfd3d8','#ffffff'],netherite:['#2f2a30','#5a4f5c','#8d7f8f'],
 red:['#8f1414','#e0352b','#ff9a8d'],purple:['#4b1d7a','#9b4dff','#dcb8ff'],blue:['#17418f','#3d7bea','#a9cbff'],wood:['#4a3318','#8a6231','#b98d4f'],leather:['#6e3f1e','#a8652f','#d69455'],
 white:['#b9c6d4','#eef4fb','#ffffff'],green:['#2c6b1f','#4ea63a','#97e37a'],orange:['#a84d06','#f07c14','#ffbe6b'],gray:['#4b4e55','#7d828c','#b9bec8'],cyan:['#1a6f86','#35b6d2','#b4f2ff']};
const MATK=[['NETHERITE','netherite'],['DIAMOND','diamond'],['GOLD','gold'],['EMERALD','emerald'],['IRON','iron'],['ENCHANTED','purple'],['LEATHER','leather'],['WOOD','wood'],['STONE','gray']];
/* # govde, l parlak, d golge, s sap, t sap acik, w beyaz, k siyah, g altin, r kirmizi, n yesil */
const S={
gem:['','','.....ll###','....lww####d','...lw##l###dd','..lw##l#####dd','..##########dd','...########dd','....######dd','.....####dd','......##dd','.......dd'],
ingot:['','','','','........ll##','......ll####d','....ll######dd','..ll######dddd','.#####ddddddd','.###ddddddd','.ddddddd'],
apple:['','........s','.......s.nn','......sn.nn','...####s####','..#ww########','.#ww##########','.#w###########','.############d','.###########dd','..#########dd','..########ddd','...###dd##dd'],
sword:['.............ll#','............ll##','...........ll#d','..........ll#d','.........ll#d','........ll#d','.......ll#d','..dd..ll#d','..d#dll#d','...d#l#d','....d#d','...ssd##d','..sts..dd','.sts','dds','dd'],
pickaxe:['','....lllll','..ll#####lll','.......ddd###s','..........dt##','.........sts#d#','........sts..#d','.......sts...#d','......sts....#d','.....sts.....#d','....sts......d','...sts','..sts','.sts','sts','ss'],
axe:['','.........ll','........l###','.......l#####','......l#######','.......dd#s###','.........sts##d','........sts.dd','.......sts','......sts','.....sts','....sts','...sts','..sts','.sts','ss'],
helmet:['','','','....######','...#llllll#','..#ll######d','..#l#######d','..##########d','..###....###d','..##......##d','..dd......ddd'],
chest_a:['','..###....###','.#ll##..####d','#l#####l#####d','#l##########dd','dd#l######d#dd','...#l#####d','...#l#####d','...########d','...########d','...#######dd','...dddddddd'],
shield:['','..##########d','..#llllllll#d','..#l##gg###ld','..#l##gg###ld','..#lggggggg#d','..#lggggggg#d','..#l##gg###ld','..d#l#gg##ld','...d#l####d','....d####d','.....d##d','......dd'],
book:['','....########','...#llllllll#','...#l####gg##d','...#l###gggg#d','...#l####gg##d','...#l########d','...#l########d','...#l########d','...dddddddddd','...wwwwwwwww#','....dddddddd'],
potion:['','......tttt','......ssss','......w..w','.....w....w','....w......w','...w##ll####w','...w#ll#####w','...w########w','...w#######dw','....w#####dw','.....wwwwww'],
elytra:['','...##....##','..#ll#..#ll#','.#ll##..##ll#','.#l###..###l#','.#l##d..d##l#','.####d..d####','.###dd..dd###','..##d....d##','..#dd....dd#','...d......d'],
dragon:['','..ss......ss','..sss....sss','...##########','..############','..#kk####kk##','..#rr####rr##','..############','...##########d','...##k####k#d','....########d','.....dddddd'],
totem:['','....gggggg','....gkggkg','....gggggg','..ggggddgggg','..g.gggggg.g','....gnggng','....gggggg','.....gggg','.....g..g','....gg..gg'],
star:['','.......l','......lll','......l#l','.....ll#ll','lllll##w##lllll','.ll###www###ll','...##wwwww##','....##www##','....###w###','...l##d#d##l','...l#d...d#l','..ld.......dl'],
orb:['','','.....dddd','...dd####dd','..d##llll##d','..d#lwwl###d','.d##lww#####d','.d##ll######d','.d##########d','..d########d','..d##d#####d','...dd####dd','.....dddd'],
trident:['..........#...#','...........l..#l','........#...l.#','.........l..l#','..........ll#d','...........#d.l','.........#d#...l','........#d...#','.......#d','......#d','.....#d','....#d','...#d','..#d','.#d'],
coin:['','.....gggg','...ggwwgggg','..gwggggggGg','..gwgGGGGggG','.gwggGgggGggG','.gggggGggGggG','.gggggGggGggG','.ggggGgggGggG','..gggGGGGggG','..gggggggggG','...ggggggGG','.....GGGG'],
key:['','....gggg','...g....g','..g..gg..g','..g.g..g.g','..g..gg..g','...g....g','....gggg.g','........gg','.........gg','..........gg.g','...........ggg','............gg.g','.............gg'],
gift:['','....gg..gg','...g..gg..g','....gggggg','.####lgg####','.####lgg####d','.ddddlggddddd','..###lgg###d','..###lgg###d','..###lgg###d','..###lgg###d','..dddlggdddd'],
crown:['','','.l.....l.....l','.#l...l#l...l#','.##l.l###l.l##','.###l#####l###','.##r###n###r##','.#############','.ddddddddddddd','.#l#l#l#l#l#l#'],
lock:['','.....tttt','....t....t','....t....t','....t....t','...gggggggg','...gwggggggG','...ggggkkggG','...ggggkkggG','...gggggkggG','...ggggggggG','...GGGGGGGGG'],
check:['','','','.............ll','............l##','...........l##d','..ll......l##d','..l##....l##d','...l##..l##d','....l##l##d','.....l###d','......l#d','.......d'],
cross:['','','..ll.......ll','..l##.....##d','...##l...##d','....##l.##d','.....#l##d','......###d','.....##d##','....##d.d##','...##d...d##','..##d.....d##','..dd.......dd'],
snow:['.......w','....w..w..w','.....w.w.w','..w...www...w','...w...w...w','....w..w..w','.w...w.w.w...w','..wwwwwwwwwww','.w...w.w.w...w','....w..w..w','...w...w...w','..w...www...w','.....w.w.w','....w..w..w','.......w'],
rocket:['.......r','......rrr','.....rrrrr','.....wrrrw','.....wwwww','.....rrrrr','.....wwwww','.....rrrrr','....rwwwwwr','....r.www.r','.......s','.......s','......ogo','.......o'],
chestbox:['','','..dddddddddddd','..d#llllllll#d','..d##########d','..d##########d','..ddddwwwwdddd','..d###wkkw###d','..d###wwww###d','..d##########d','..d##########d','..dddddddddddd'],
steve:['','...ssssssssss','...ssssssssss','...ss######ss','...s########s','...##########','...#wb####bw#','...####dd####','...##dssssd##','...##ssssss##','...##########'],
sound:['','.......#','......##........','.....###...l','..######.l..l','..######..l..l','..######..l..l','..######..l..l','..######.l..l','.....###...l','......##','.......#'],
mute:['','.......#','......##','.....###','..######.r...r','..######..r.r','..######...r','..######..r.r','..######.r...r','.....###','......##','.......#'],
tree:['.......g','......ggg','.......n','......nln','.....nnnnn','....nlnnrnn','......nnn','....nnnnnnn','...nlnrnnnln','.....nnnnn','...nnnnnnnnn','..nrnnnlnnrnn','.......ss','.......ss'],
pumpkin:['','.......nn','......n','...##l##l##','..#l###l###d','.#l#########d','.#ggg###ggg#d','.##g#####g##d','.#####g#####d','.##g#g#g#g##d','..#gggggg##d','...########d'],
warn:['','.......g','......ggg','......gkg','.....ggkgg','.....ggkgg','....gggkggg','....gggkggg','...ggggggggg','...ggggkgggg','..gggggggggggg','..GGGGGGGGGGGG'],
link:['','','.........llll','........l....l','.......l..l..l','......#..##.l','.....#..#..d','....#..##','..dd.##..d','.d..#...d','.d....d','.d...d','..ddd']
};
const EX={g:'#f5c02c',G:'#a86f0c',w:'#ffffff',k:'#1c1c22',r:'#e0352b',n:'#3fa33a',s:'#5b3d1c',t:'#9a7038',o:'#ff9b1f',b:'#3b52c9'};
const cache={};
function url(name,mat){
  const key=name+'|'+(mat||'');if(cache[key])return cache[key];
  const rows=S[name]||S.gift,p=M[mat]||M.gray,c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
  const at=(i,j)=>{const ch=(rows[j]||'')[i];return !ch||ch==='.'?null:ch==='#'?p[1]:ch==='l'?p[2]:ch==='d'?p[0]:EX[ch]||p[1]};
  for(let j=0;j<16;j++)for(let i=0;i<16;i++){let col=at(i,j);
    if(!col&&(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)))col='#17131a';
    if(col){x.fillStyle=col;x.fillRect(i,j,1,1)}}
  return cache[key]=c.toDataURL();
}
const icon=(name,mat,size)=>`<img class="px" src="${url(name,mat)}" width="${size||20}" height="${size||20}" alt="" draggable="false">`;
/* Battlepass / gunluk odul -> [cizim, malzeme] */
function pick(r){
  const m=(r.material||'').toUpperCase(),n=(r.name||'').toLocaleLowerCase('tr'),mat=(MATK.find(x=>m.includes(x[0]))||[0,''])[1];
  if(/TRIPWIRE_HOOK/.test(m))return ['key','gold'];
  const G={COAL:'netherite',REDSTONE:'red',LAPIS:'blue',QUARTZ:'white',AMETHYST:'purple',PRISMARINE:'cyan',GLOWSTONE:'gold'};
  for(const k in G)if(m.startsWith(k))return ['gem',G[k]];
  if(/ENDER_PEARL|ENDER_EYE|SLIME|MAGMA/.test(m))return ['orb',/MAGMA/.test(m)?'orange':/SLIME/.test(m)?'green':'cyan'];
  if(/ELYTRA/.test(m))return ['elytra','gray'];if(/NETHER_STAR/.test(m))return ['star','white'];if(/TOTEM/.test(m))return ['totem','gold'];
  if(/DRAGON|HEAD|SKULL/.test(m))return ['dragon','netherite'];if(/TRIDENT/.test(m))return ['trident','cyan'];if(/HEART_OF/.test(m))return ['orb','blue'];
  if(/APPLE/.test(m)||/elma/.test(n))return ['apple',/ENCHANTED/.test(m)||/büyülü/.test(n)?'purple':/GOLD/.test(m)||/altın/.test(n)?'gold':'red'];
  if(/PICKAXE|SHOVEL|HOE/.test(m))return ['pickaxe',mat||'iron'];if(/_AXE/.test(m))return ['axe',mat||'iron'];if(/SWORD|BOW|MACE/.test(m))return ['sword',mat||'iron'];
  if(/HELMET|SCUTE|SHELL/.test(m))return ['helmet',mat||'iron'];if(/CHESTPLATE|LEGGINGS|BOOTS/.test(m))return ['chest_a',mat||'iron'];if(/SHIELD/.test(m))return ['shield','wood'];
  if(/INGOT|SCRAP|DEBRIS/.test(m))return ['ingot',mat||'netherite'];if(/DIAMOND/.test(m))return ['gem','diamond'];if(/EMERALD/.test(m))return ['gem','emerald'];
  if(/BOOK/.test(m))return ['book',/ENCHANTED/.test(m)?'purple':'leather'];if(/EXPERIENCE|BOTTLE|POTION/.test(m))return ['potion','emerald'];if(/SHULKER|CHEST|BARREL/.test(m))return ['chestbox','wood'];
  if(/\$|para|coin/.test(n))return ['coin','gold'];if(/anahtar|key/.test(n))return ['key','gold'];if(/vip|unvan|premium/.test(n))return ['crown','gold'];if(/havai|fişek/.test(n))return ['rocket','red'];
  if(/xp|seviye|level/.test(n))return ['orb','green'];if(/regen|speed|hız|yenilenme|efekt/.test(n))return ['potion',/speed|hız/.test(n)?'cyan':'red'];
  if(m)return ['gem',mat||'purple'];return ['gift','red'];
}
const strip=t=>String(t==null?'':t).replace(/(?![©®™])[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu,'').replace(/[ \t]{2,}/g,' ');
return {url,icon,pick,strip,M,names:Object.keys(S)};
})();
