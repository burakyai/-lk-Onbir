// Oyunun dosyalarını (depo kökündeki index.html, app.js, game.js, görseller, sesler) uygulama klasörüne (www/) kopyalar.
// Uygulamada oyun zaten telefonun içindedir: servis çalışanı (sw.js) ve yedek dosyalar kopyalanmaz.
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve('..'), www = path.resolve('www');
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'app.js', 'game.js', 'version.txt', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) fs.copyFileSync(path.join(root, f), path.join(www, f));
for (const d of ['img', 'snd']) fs.cpSync(path.join(root, d), path.join(www, d), { recursive: true, filter: s => !/\.bak/.test(s) });
let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8').replace(/<link rel="manifest" href="manifest\.json">\s*/, '');
fs.writeFileSync(path.join(www, 'index.html'), html);
const count = d => fs.readdirSync(d, { recursive: true }).length;
console.log('www hazır:', count(path.join(www, 'img')), 'görsel,', count(path.join(www, 'snd')), 'ses');
