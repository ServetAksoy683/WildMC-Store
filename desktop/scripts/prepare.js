// ../www klasorundeki dosyalari app/ klasorune kopyalar (mobil ile ayni dosya kullanilir).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const www = path.join(root, '..', 'www');
fs.mkdirSync(path.join(root, 'app'), { recursive: true });
for (const f of fs.readdirSync(www)) fs.copyFileSync(path.join(www, f), path.join(root, 'app', f));
const icon = path.join(root, 'build', 'icon.png');
if (fs.existsSync(icon)) fs.copyFileSync(icon, path.join(root, 'app', 'icon.png'));
console.log('app/ hazir');
