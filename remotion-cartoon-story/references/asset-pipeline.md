# Pipeline aset (gambar + suara)

Remotion hanya merakit. Aset dibuat di luar (generator gambar AI atau gambar manual).

## 1. Character lock
Tulis satu paragraf tetap per tokoh dan tempel di SETIAP prompt:
"Pria muda, rambut hitam pendek, rompi ungu tua berlengan cokelat dengan saku dada,
celana pendek krem, sandal hijau, kulit sawo matang."
Gunakan gambar referensi karakter yang sama di semua generasi bila alatnya mendukung.

## 2. Sprite karakter
Untuk tiap tokoh dan tiap pose (neutral, kaget, sedih, menunjuk, jatuh, dll.), buat PNG transparan:
- Gaya: kartun 2D datar, outline hitam tebal, bentuk sederhana, mata ekspresif, latar polos.
- 3 variasi mulut per pose: `closed`, `small`, `open`. Hasilkan pose dasar dulu, lalu minta model
  mengubah HANYA mulut (edit/inpaint) agar kepala dan badan identik. Tambahkan `blink` (mata tertutup) bila bisa.
- Hapus latar: `pip install "rembg[cli]"` lalu `rembg i in.png out.png`.
- Pangkas tepi transparan; kaki harus menyentuh tepi bawah gambar (anchor kaki di bawah-tengah).
- Penamaan: `public/characters/<tokoh>/<pose>_<closed|small|open|blink>.png`, lalu daftarkan di `story.json`.

Prompt dasar:
```
Flat 2D cartoon character, thick clean black outline, simple rounded shapes, flat colors with subtle
cel shading, large expressive eyes. [CHARACTER LOCK]. Full body, standing, [POSE], mouth [closed|slightly open|wide open].
Plain solid background. Same character as the reference image, do not change face, clothes or proportions.
```

## 3. Background (plate)
- 16:9, minimal 2560x1440 supaya tetap tajam saat zoom 1,8x. Tanpa karakter.
- Gaya: ilustrasi 2D bergaya cel, outline pada objek utama, palet hangat untuk interior dan jenuh untuk luar ruang.
- Satu plate per lokasi dan waktu (siang/malam); kamera yang membuat variasi shot.
- Sisakan lantai/tanah kosong untuk berdirinya karakter dan area kosong di sisi kiri/kanan untuk pan.
- Simpan di `public/backgrounds/`.

Prompt dasar:
```
Wide establishing illustration, flat 2D cartoon background with clean outlines and cel shading,
[LOKASI + WAKTU + PROP], empty of people, clear open floor area in the middle, 16:9.
```

## 4. Suara
- `npm run tts` memakai edge-tts (Indonesia): `id-ID-ArdiNeural` (pria), `id-ID-GadisNeural` (wanita).
  Isi `voice` per tokoh di `story.json`, dan `line.speaker`/`line.text` + nama file `voice` per shot.
- Untuk suara lebih ekspresif, pakai layanan TTS lain atau rekaman sendiri; simpan sebagai mp3/wav di `public/voice/`.
- Target loudness akhir sekitar -14 LUFS (mengikuti referensi). Musik latar rendah (volume 0,08-0,15).

## 5. Menyusun shot
Satu shot = satu ucapan. Gunakan variasi framing: wide (scale 1,0-1,2), medium (1,4-1,6),
close-up (1,8-2,2). Fokuskan kamera ke kepala pembicara (cx,cy = posisi kepala di koordinat dunia).
Kamera cukup bergerak 10-25% scale per shot supaya terasa halus.
