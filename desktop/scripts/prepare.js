// ../www/index.html dosyasini app/ klasorune kopyalar (mobil ile ayni dosya kullanilir).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const src = path.join(root, '..', 'www', 'index.html');
fs.mkdirSync(path.join(root, 'app'), { recursive: true });
fs.copyFileSync(src, path.join(root, 'app', 'index.html'));
const icon = path.join(root, 'build', 'icon.png');
if (fs.existsSync(icon)) fs.copyFileSync(icon, path.join(root, 'app', 'icon.png'));
console.log('app/index.html hazir');
