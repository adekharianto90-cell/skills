// Membuat suara per shot dengan edge-tts (gratis, ada suara Indonesia).
//   pip install edge-tts   (sudah dilakukan oleh .devcontainer/setup.sh)
// Pakai: npm run tts            -> hanya file yang belum ada
//        npm run tts -- --force -> buat ulang semua
import {existsSync, mkdirSync, readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';

const force = process.argv.includes('--force');
const story = JSON.parse(readFileSync('src/data/story.json', 'utf8'));
mkdirSync('public/voice', {recursive: true});

let made = 0;
for (const shot of story.shots) {
  if (!shot.voice || !shot.line) continue;
  if (shot.voice === 'demo.wav') continue;
  const out = `public/voice/${shot.voice}`;
  if (existsSync(out) && !force) continue;
  const voice = story.characters[shot.line.speaker]?.voice ?? 'id-ID-ArdiNeural';
  const args = ['--voice', voice, '--rate', '-5%', '--text', shot.line.text, '--write-media', out];
  const r = spawnSync('edge-tts', args, {stdio: 'inherit'});
  if (r.status !== 0) {
    console.error(`Gagal: ${shot.id}. Pastikan edge-tts terpasang (pip install edge-tts) dan ada internet.`);
    process.exit(1);
  }
  made++;
}
console.log(`Selesai. ${made} file suara dibuat.`);
