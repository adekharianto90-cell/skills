# Cartoon Story (Remotion)

1. Buka di GitHub Codespaces (Code > Codespaces > Create). Setup berjalan otomatis.
2. `npm run dev` lalu buka port 3000 (Remotion Studio).
3. Edit `src/data/story.json` (karakter, shot, kamera). Ganti aset placeholder di `public/`.
4. `npm run check` untuk memeriksa aset, `npm run tts` untuk membuat suara.
5. `npm run render:preview` (cepat) atau `npm run render` (akhir).
   Video panjang: `bash scripts/render-chunks.sh TOTAL_FRAMES`.
