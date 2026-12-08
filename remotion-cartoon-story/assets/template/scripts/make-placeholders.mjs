// Membuat aset placeholder (SVG + WAV) agar template bisa dirender tanpa aset asli.
// Ganti dengan aset hasil generate AI (lihat references/asset-pipeline.md).
import {mkdirSync, writeFileSync} from 'node:fs';

const W = 1920;
const H = 1080;
const dir = (p) => mkdirSync(p, {recursive: true});
['public/backgrounds', 'public/characters/budi', 'public/characters/sari', 'public/voice', 'public/music', 'public/sfx'].forEach(dir);

// --- Background ---
writeFileSync(
  'public/backgrounds/room.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#b9a58c"/>
  <rect y="880" width="${W}" height="200" fill="#6f6a66"/>
  <rect x="140" y="150" width="260" height="360" fill="#2d3438" stroke="#6b3f1d" stroke-width="18"/>
  <rect x="760" y="110" width="400" height="260" fill="#5da7d8" stroke="#6b3f1d" stroke-width="14"/>
  <rect x="640" y="760" width="760" height="130" fill="#7a4a24"/>
  <text x="${W / 2}" y="70" font-size="40" text-anchor="middle" fill="#fff" font-family="Arial">PLACEHOLDER: ruang dalam rumah</text>
</svg>`,
);
writeFileSync(
  'public/backgrounds/stall.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#7ec3f0"/>
  <rect y="560" width="${W}" height="520" fill="#6fb34a"/>
  <circle cx="300" cy="220" r="70" fill="#fff6c8"/>
  <rect x="60" y="0" width="240" height="700" fill="#7a4a24"/>
  <ellipse cx="260" cy="60" rx="520" ry="150" fill="#2f8a3a"/>
  <rect x="520" y="820" width="900" height="40" fill="#8a5a2b"/>
  <text x="${W / 2}" y="70" font-size="40" text-anchor="middle" fill="#fff" font-family="Arial">PLACEHOLDER: lapak mangga</text>
</svg>`,
);

// --- Karakter: sprite per bentuk mulut ---
function sprite(shirt, hair, mouth, eyesClosed) {
  const m =
    mouth === 'closed'
      ? '<path d="M82 118 Q100 124 118 118" stroke="#222" stroke-width="5" fill="none"/>'
      : mouth === 'small'
        ? '<ellipse cx="100" cy="120" rx="10" ry="6" fill="#5a1d1d" stroke="#222" stroke-width="3"/>'
        : '<ellipse cx="100" cy="122" rx="16" ry="14" fill="#5a1d1d" stroke="#222" stroke-width="3"/>';
  const eyes = eyesClosed
    ? '<path d="M72 92 h20 M108 92 h20" stroke="#222" stroke-width="5"/>'
    : '<circle cx="82" cy="92" r="9" fill="#fff" stroke="#222" stroke-width="4"/><circle cx="118" cy="92" r="9" fill="#fff" stroke="#222" stroke-width="4"/><circle cx="84" cy="93" r="4" fill="#222"/><circle cx="120" cy="93" r="4" fill="#222"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="500" viewBox="0 0 200 500">
  <g stroke="#111" stroke-width="6" stroke-linejoin="round">
    <rect x="62" y="230" width="30" height="240" rx="12" fill="#5b4636"/>
    <rect x="108" y="230" width="30" height="240" rx="12" fill="#5b4636"/>
    <rect x="40" y="150" width="120" height="120" rx="26" fill="${shirt}"/>
    <rect x="18" y="156" width="28" height="120" rx="14" fill="${shirt}"/>
    <rect x="154" y="156" width="28" height="120" rx="14" fill="${shirt}"/>
    <ellipse cx="100" cy="90" rx="52" ry="62" fill="#e0a06f"/>
    <path d="M48 80 Q100 10 152 80 Q100 40 48 80Z" fill="${hair}"/>
  </g>
  ${eyes}${m}
</svg>`;
}
for (const [name, shirt, hair] of [['budi', '#4a3550', '#161616'], ['sari', '#2f5a63', '#2a2a2a']]) {
  for (const mouth of ['closed', 'small', 'open']) {
    writeFileSync(`public/characters/${name}/neutral_${mouth}.svg`, sprite(shirt, hair, mouth, false));
  }
  writeFileSync(`public/characters/${name}/neutral_blink.svg`, sprite(shirt, hair, 'closed', true));
}

// --- Suara demo: 3 detik "bicara" (gelombang 140Hz dengan envelope suku kata ~4Hz) ---
const sr = 22050;
const secs = 3;
const n = sr * secs;
const buf = Buffer.alloc(44 + n * 2);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8);
buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(sr, 24); buf.writeUInt32LE(sr * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
for (let i = 0; i < n; i++) {
  const t = i / sr;
  const syl = Math.max(0, Math.sin(2 * Math.PI * 3.7 * t)) ** 1.5;
  const word = t % 1.1 < 0.9 ? 1 : 0.05;
  const v = Math.sin(2 * Math.PI * 140 * t) * 0.5 + Math.sin(2 * Math.PI * 280 * t) * 0.25 + Math.sin(2 * Math.PI * 420 * t) * 0.12;
  buf.writeInt16LE(Math.round(v * syl * word * 0.8 * 32767), 44 + i * 2);
}
writeFileSync('public/voice/demo.wav', buf);
console.log('Placeholder dibuat: backgrounds, characters, voice/demo.wav');
