// Memeriksa bahwa semua file yang dirujuk story.json ada di public/.
import {existsSync, readFileSync} from 'node:fs';

const story = JSON.parse(readFileSync('src/data/story.json', 'utf8'));
const missing = [];
const need = (p) => { if (!existsSync(`public/${p}`)) missing.push(p); };

for (const [id, c] of Object.entries(story.characters)) {
  for (const [pose, sp] of Object.entries(c.sprites)) {
    for (const [k, f] of Object.entries(sp)) need(`characters/${f}`);
  }
}
const ids = new Set(Object.keys(story.characters));
for (const s of story.shots) {
  need(`backgrounds/${s.bg}`);
  if (s.voice) need(`voice/${s.voice}`);
  for (const fx of s.sfx ?? []) need(`sfx/${fx.file}`);
  for (const cue of s.characters) {
    if (!ids.has(cue.id)) missing.push(`(shot ${s.id}) karakter tidak terdefinisi: ${cue.id}`);
    else if (!story.characters[cue.id].sprites[cue.pose]) missing.push(`(shot ${s.id}) pose tidak ada: ${cue.id}/${cue.pose}`);
  }
}
if (story.bgm) need(`music/${story.bgm}`);

if (missing.length) {
  console.error('Aset/rujukan hilang:\n - ' + missing.join('\n - '));
  process.exit(1);
}
console.log(`OK: ${story.shots.length} shot, ${ids.size} karakter, semua aset ditemukan.`);
