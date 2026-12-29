#!/usr/bin/env bash
# cap add android + cap sync'ten sonra calisir: ikon + HTTP izni
RES=android/app/src/main/res
MAN=android/app/src/main/AndroidManifest.xml

# Sunucu http:// oldugu icin acik metin trafigine izin ver (zorunlu)
if ! grep -q usesCleartextTraffic "$MAN"; then
  sed -i 's/<application/<application android:usesCleartextTraffic="true"/' "$MAN"
fi
grep -n "usesCleartextTraffic" "$MAN"

# Uygulama ici guncelleme: yerel eklenti + kurulum izni + surum numarasi
PKG=android/app/src/main/java/com/wildmc/store
mkdir -p "$PKG"
cp native/UpdaterPlugin.java native/MainActivity.java "$PKG/"
if ! grep -q REQUEST_INSTALL_PACKAGES "$MAN"; then
  sed -i 's#</manifest>#    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n</manifest>#' "$MAN"
fi
VER=$(node -p "require('./package.json').version")
# Her derlemede artan surum kodu: Android daha dusuk kodlu APK'yi kurmaz
CODE=$(node -p "const v=require('./package.json').version.split('.').map(Number);(v[0]*10000+v[1]*100+v[2])*1000+(Number(process.env.GITHUB_RUN_NUMBER||0)%1000)")
sed -i "s/versionCode [0-9]*/versionCode $CODE/; s/versionName \"[^\"]*\"/versionName \"$VER\"/" android/app/build.gradle
grep -n "versionCode\|versionName" android/app/build.gradle

# Ikon: logo her zaman www/index.html icinden uretilir. Basarisiz olursa varsayilan ikonla devam edilir.
set +e
node -e "
const fs=require('fs');
const s=fs.readFileSync('www/index.html','utf8');
const m=s.match(/const LOGO=\"data:image\/png;base64,([^\"]+)\"/);
if(!m){process.exit(1)}
fs.writeFileSync('logo-src.png',Buffer.from(m[1],'base64'));
"
if [ -s logo-src.png ] && convert logo-src.png -resize 48x48 /tmp/test-icon.png 2>/dev/null; then
  rm -rf "$RES"/mipmap-anydpi-v26
  for pair in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
    d=${pair%%:*}; s=${pair##*:}
    mkdir -p "$RES/mipmap-$d"
    convert logo-src.png -resize ${s}x${s} "$RES/mipmap-$d/ic_launcher.png"
    cp "$RES/mipmap-$d/ic_launcher.png" "$RES/mipmap-$d/ic_launcher_round.png"
    cp "$RES/mipmap-$d/ic_launcher.png" "$RES/mipmap-$d/ic_launcher_foreground.png"
  done
  echo "Ikon uretildi"
else
  echo "UYARI: Ikon uretilemedi, varsayilan ikon kullanilacak"
fi
exit 0
