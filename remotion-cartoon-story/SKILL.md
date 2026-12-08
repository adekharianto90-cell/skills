---
name: remotion-cartoon-story
description: "Membuat video cerita kartun 2D bergaya 'kisah moral Indonesia' (karakter flat bergaris tebal, background ilustrasi lebar dengan kamera zoom/pan virtual, lip-sync mulut dari audio, voice-over) memakai Remotion, siap dijalankan di GitHub Codespaces. Gunakan skill ini setiap kali pengguna ingin membuat video animasi cerita/dongeng/kisah nyata kartun, video YouTube bergaya 'Penjual Mangga Culas', mengotomatiskan video kartun dengan Remotion/React, membuat template Remotion + devcontainer/Codespaces, lip-sync sederhana, atau merakit sprite + background + suara menjadi MP4, meskipun mereka tidak menyebut kata 'skill'."
---

# Remotion Cartoon Story

Merakit video cerita kartun 2D panjang (belasan menit) dari: **background plate** + **sprite karakter**
+ **suara per shot**. Kamera virtual (zoom/pan) dan lip-sync sprite memberi kesan animasi hidup.
Referensi gaya: video "Penjual Mangga Culas..." (lihat `references/style-analysis.md`).

Skill ini adalah sisi **kode dan render**. Untuk membuat prompt gambar/storyboard yang lebih detail,
skill `2-5d-cartoon-storytelling` bisa dipakai bersama, tetapi gaya video referensi ini adalah
**2D datar penuh** (background juga ilustrasi 2D, bukan 3D) dan **horizontal 16:9**.

## Isi skill
- `assets/template/`: proyek Remotion lengkap + `.devcontainer` untuk Codespaces (salin ke repo pengguna).
- `scripts/analyze-reference.sh`: analisis video referensi (metadata, loudness, daftar cut, contact sheet).
- `references/style-analysis.md`: spesifikasi gaya hasil analisis video referensi.
- `references/asset-pipeline.md`: cara membuat sprite, background, suara (prompt siap pakai).
- `references/codespaces.md`: setup Codespaces, render panjang per potongan, troubleshooting.

## Alur kerja

1. **Pahami input.** Minta/ambil naskah cerita. Bila pengguna memberi video referensi baru, jalankan
   `scripts/analyze-reference.sh` dan baca contact sheet-nya. Jangan berasumsi isi audio: bila tidak
   bisa ditranskrip, katakan terus terang dan minta naskah.
2. **Bible tokoh dan lokasi.** Per tokoh tulis satu *character lock* (rambut, baju, aksesori, warna);
   per lokasi satu plate (siang/malam dihitung terpisah). Contoh dan prompt: `references/asset-pipeline.md`.
3. **Pecah naskah menjadi shot.** Satu ucapan = satu shot. Variasikan framing (wide, medium, close-up)
   dan gerakan kamera (lihat "Kamera" di bawah). Tulis ke `src/data/story.json`.
4. **Siapkan aset** di `public/`: `backgrounds/`, `characters/<tokoh>/<pose>_<closed|small|open|blink>.png`,
   `voice/`, opsional `music/` dan `sfx/`. Tanpa aset, template tetap jalan dengan placeholder
   (`npm run placeholders`).
5. **Suara.** `npm run tts` (edge-tts, suara Indonesia) untuk draf, atau pakai rekaman/TTS lain.
6. **Validasi.** `npm run check` (semua rujukan aset ada) lalu `npm run dev` dan periksa di Studio.
7. **Render.** `npm run render:preview`, lalu `npm run render`; video panjang pakai
   `scripts/render-chunks.sh` (lihat `references/codespaces.md`).

## Menyiapkan proyek di Codespaces
1. Salin isi `assets/template/` ke root repo baru (jangan lupa `.devcontainer/` yang tersembunyi).
2. Pengguna membuat Codespace dari repo (disarankan mesin 4-core). `setup.sh` memasang ffmpeg,
   library Chrome headless, edge-tts, `npm install`, dan placeholder.
3. `npm run dev` -> port 3000 = Remotion Studio.

Bila Claude bekerja di lingkungan tanpa internet, jangan klaim sudah merender: berikan file ke
pengguna dan jelaskan bahwa render dilakukan di Codespaces.

## Model data (`src/data/story.json`)
```jsonc
{
  "showCaptions": false,
  "bgm": "ambient.mp3",           // opsional, di public/music
  "characters": {
    "budi": { "name": "Budi", "voice": "id-ID-ArdiNeural",
      "sprites": { "neutral": { "closed": "budi/neutral_closed.png", "small": "...", "open": "...", "blink": "..." } } }
  },
  "shots": [{
    "id": "s05",
    "bg": "room.png",
    "voice": "s05.mp3",           // durasi shot = durasi audio + holdSec (default 0.6s)
    "line": { "speaker": "budi", "text": "..." },
    "transition": "cut",          // cut | fade | dip
    "camera": { "from": {"x":960,"y":540,"scale":1.0}, "to": {"x":700,"y":500,"scale":1.8}, "ease": "inOut" },
    "characters": [
      { "id": "budi", "pose": "neutral", "x": 640, "y": 960, "height": 620, "speaking": true }
    ]
  }]
}
```
Koordinat dunia = piksel plate 1920x1080. `x,y` karakter = posisi **kaki** (tengah-bawah).
`camera.x,y` = titik dunia yang tampil di tengah layar; `scale` 1 = seluruh plate.

## Kamera (meniru referensi)
- Wide establishing: scale 1,0-1,2, dorong masuk pelan (+0,1-0,25) selama shot.
- Medium/close-up: scale 1,5-2,0 dengan pusat di kepala pembicara; geser sedikit (pan) sepanjang shot.
- Jangan zoom di atas ~2,2 kecuali plate beresolusi tinggi (disarankan 2560x1440).
- Ganti shot dengan cut; pakai `fade` untuk awal video/pergantian lokasi dan `dip` untuk pergantian hari-malam.
- Video referensi membuka dengan layar hitam yang memudar: set `transition: "fade"` pada shot pertama.

## Lip-sync dan gerak karakter
`VoiceMouth` membaca audio shot (`@remotion/media-utils`), menghitung energi frekuensi rendah, lalu memilih
sprite `closed`/`small`/`open` (diperbarui tiap `MOUTH.holdFrames` frame). `Character` menambah napas,
goyang tubuh, dan kedip. Hanya karakter dengan `"speaking": true` yang berbicara. Atur kepekaan di
`src/config.ts` (`MOUTH.gain`, `smallAt`, `openAt`) sambil memutar shot di Studio.

## Audio
Suara per shot berurutan (tanpa tumpang tindih). Musik latar `volume` 0,08-0,15 (`bgmVolume`).
Target akhir sekitar -14 LUFS seperti referensi; normalisasi bila perlu:
`ffmpeg -i out/video.mp4 -af loudnorm=I=-14:LRA=7:TP=-1.5 -c:v copy out/final.mp4`.

## Batasan yang perlu dikatakan ke pengguna
- Template belum diuji render penuh di lingkungan ini (tidak ada akses npm); pemeriksaan aset dan
  generator placeholder sudah diuji. Jalankan `npx remotion versions` dan `npm run render:preview`
  di Codespaces sebagai uji pertama.
- Lip-sync berbasis amplitudo (buka/tutup mulut), bukan fonem; hasilnya cukup untuk gaya referensi.
- Kualitas dan konsistensi tokoh bergantung pada aset yang dibuat; kunci tokoh dengan gambar referensi.
- Jangan menyalin karakter/cerita video asli apa adanya; pakai gaya dan teknik, buat cerita dan tokoh sendiri.
