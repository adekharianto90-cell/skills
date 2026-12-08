# GitHub Codespaces

## Menyiapkan
1. Buat repo GitHub baru, salin isi `assets/template/` ke root repo (termasuk folder `.devcontainer`).
2. Push, lalu di GitHub: Code > Codespaces > Create codespace on main.
   Pilih mesin 4-core (disarankan) agar render lebih cepat.
3. `postCreateCommand` otomatis memasang ffmpeg, library Chrome headless, edge-tts, `npm install`,
   dan membuat aset placeholder.
4. `npm run dev`: port 3000 terbuka sebagai Remotion Studio (tab Ports bila tidak terbuka otomatis).

## Cek versi
Semua paket Remotion harus versi sama persis: `npx remotion versions`. Bila beda, jalankan
`npx remotion upgrade`.

## Render
- Pratinjau cepat: `npm run render:preview` (setengah resolusi).
- Akhir: `npm run render` -> `out/video.mp4`.
- Video panjang (belasan menit, puluhan ribu frame): render per potongan.
  1. `npx remotion compositions src/index.ts` -> catat durasi (frames).
  2. `bash scripts/render-chunks.sh TOTAL_FRAMES 3000`.
  Unduh `out/video.mp4` dari panel Explorer (klik kanan > Download).
- Kisaran: 16 menit @30fps = sekitar 29.600 frame; di 4-core biasanya puluhan menit sampai beberapa jam.
  Turunkan beban dengan `--concurrency=2`, `--scale=0.5`, atau render lokal bila kuota Codespaces menipis.

## Masalah umum
- "Chrome Headless Shell gagal start": jalankan ulang `.devcontainer/setup.sh` (library sistem belum terpasang).
- Out of memory: turunkan `--concurrency` ke 1, pakai chunk lebih kecil.
- Audio tidak ada: pastikan file ada di `public/voice` dan `npm run check` lulus.
- Mulut terlalu aktif/pasif: ubah `MOUTH.gain`, `smallAt`, `openAt` di `src/config.ts`.
- Suara dari `getAudioData` gagal di render: gunakan mp3/wav, hindari format langka.
