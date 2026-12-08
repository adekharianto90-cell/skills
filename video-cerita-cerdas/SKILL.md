---
name: video-cerita-cerdas
description: Make vertical "cerita cerdas" Shorts: minimal 2D stickman characters (thick black lines, flat colors, mostly frozen poses) over detailed 3D Blender environments, mystery hook → village rule → escalation → logical reveal → concrete-number payoff, ~100 s, Bodi narration. Use when the user asks for a "cerita cerdas" video, stickman + Blender style, or says "pakai skill cerita cerdas".
---

# Skill Video Cerita Cerdas (Shorts Vertikal)

> CATATAN ADAPTASI (workspace ini, 1 Des 2026): skill ini dipasang apa adanya atas perintah pengguna, dengan SATU pengecualian — langkah "Persetujuan & Drive" TIDAK dipakai: tidak ada upload ke folder Drive "animasi 3D"; video langsung di-upload + dijadwalkan ke YouTube @qennanmusic mengikuti alur biasa workspace ini. "Ketua" dalam file ini = Yang Mulia Kaisar; tetap panggil pengguna "Yang Mulia Kaisar". VO memakai konektor Gemini yang sudah ada di workspace ini (custom.google-gemini, gemini-tts.py, Bodi, gemini-3.8-flash-tts), bukan jalur custom.google-ai-studio yang disebut di file (tidak ada di workspace ini). Folder proyek yang dirujuk file ini (cerita-cerdas-ayam, cerita-cerdas-sawah, shorts, vo, preview/analisis-hoRIoDfgFBo) belum ada di workspace ini — dibuat saat skill pertama kali dipakai. Isi skill di bawah ini disalin persis dari file yang diunggah pengguna.

## Apa ini

Cara membuat Shorts vertikal "cerita cerdas": karakter 2D stickman (garis hitam tebal,
warna flat, animasi minimal) di atas lingkungan 3D (Blender). Modelnya video
"Kenapa Ada Orang yang Rajin Nyiramin Pohon Mangga Tetangga?" — channel Jadi Gini Ya
(@Jadi_Gini_Ya, 12,7 juta views, 100 detik, upload 22 Nov 2026).
File analisis: `~/workspace/preview/analisis-hoRIoDfgFBo/LAPORAN.md`.

Formula cerita: hook misteri 0–3 detik → aturan kampung → eskalasi → reveal
(penjual lapak = si tetangga) → penjelasan logis → payoff angka konkret → penutup
yang mudah diingat (lonceng / dua lampu). Durasi target ±100 detik (VO Bodi
biasanya jadi ±115 detik — kecepatan VO TIDAK diubah, atur di edit).

## Video referensi — yang ditiru

- Karakter praktis DIAM (beda piksel dalam satu shot ~6–8 per 0,5 detik). Gerakan
  hanya: (a) SATU ayunan lengan pelan per aksi (~10–15° dalam ~1 detik, badan
  diam total), (b) ganti ekspresi/pose INSTAN (netral→marah, ngantuk, tertawa =
  swap gambar + teks "HEHE"), (c) translasi horizontal konstan TANPA memantul
  (atau kamera pan mengikuti pose diam).
- Potongan (hard cut) tiap ~2,5–3,5 detik; SETIAP shot ada push-in pelan
  (1.00→~1.04–1.10). Potongan jatuh di AWAL klausa yang memperkenalkan objek,
  0–2 detik SEBELUM kata objeknya diucapkan. Tokoh selalu terbingkai utuh dengan
  margin; di shot detail objek, tokoh BOLEH sebagian di tepi ATAS sebagai konteks
  statis; close-up detail hanya menampilkan objeknya.
- Caption karaoke kata-per-kata, kata kunci kuning, angka besar kuning.
- Bentuk karakter referensi: kepala ~1/4 tinggi badan; badan panjang; lengan
  garis tipis menggantung di sisi, nyaris tak terlihat; caping = kerucut datar
  lebar dan runcing, POLOS; penjual = baju panjang hijau sage, 4 kancing putih.

## Alur kerja

1. **Ide** — lokasi dan lingkungan BARU tiap video; triknya sistem nyata kampung
   (mina padi, ayam jadi jam weker, dsb.); payoff angka konkret; file
   `~/workspace/shorts/YYYY-MM-DD-ide-cerita-cerdas-<topik>.md`.
2. **Naskah** — ±220–250 kata, 10 beat mengikuti frame kunci video mangga;
   file `~/workspace/shorts/YYYY-MM-DD-naskah-cerita-cerdas-<topik>.md` +
   narasi bersih `~/workspace/vo/cerita-cerdas-<topik>-narasi.txt`.
3. **VO** — narator Bodi via Google AI Studio, model `gemini-3.8-flash-tts`:
   `python3 ~/workspace/custom-connectors/custom.google-ai-studio/bin/gemini.py tts --text "$TEXT" --out <path>.wav --voice Bodi --model gemini-3.8-flash-tts`
   (teks dari file narasi via variabel shell). Hasil: `~/workspace/vo/cerita-cerdas-<topik>-bodi.wav`.
   VO dipakai apa adanya (kecepatan natural), TIDAK dipercepat.
4. **Storyboard** — 1 set dipakai ulang (malam–subuh–pagi), 3 kondisi cahaya,
   11 shot statis + staging per shot + daftar aset + checklist pre-render;
   file `~/workspace/shorts/YYYY-MM-DD-storyboard-cerita-cerdas-<topik>.md`.
5. **Set 3D (Blender)** — `~/workspace/cerita-cerdas-<topik>/blender/scene-<topik>.py`
   + `.blend`; render 11 still verifikasi 720×1280 (Eevee) di `.../out/`
   (still-S1.png … still-S10b.png + cover). Setup angin (env `ANGIN`, default
   OFF untuk still; `ANGIN=1 FRAME=<n> SHOTS=<shot>` untuk wind loop ±2,5 cm).
   KIRIM contoh still ke Ketua untuk dicek SEBELUM lanjut — jangan lanjut ke
   karakter/render penuh sebelum still disetujui.
6. **Karakter 2D** — script `build_characters.py` (PIL, supersampling 2x, PNG
   transparan 600×900) di `~/workspace/cerita-cerdas-<topik>/characters/`;
   lembar karakter `lembar-karakter.png` untuk dicek Ketua. Kepala ~1/4 tinggi;
   aksi lengan = layer terpisah dengan pivot bahu (untuk rotasi 12°).
7. **Compositing + edit** — daftar shot rinci dari naskah + timing kata VO
   (`words.json`, dibuat dari VO via `silencedetect`/transkripsi; anchor kata
   kunci divalidasi manual); hard cut; push-in 1.00→1.04; kamera per kata-objek;
   caption karaoke (`.ass`, kata terucap kuning, sisanya putih); angka besar
   kuning di area foreground kosong; kartu "Sebulan kemudian"; musik lembut;
   bunyi penutup. Output `~/workspace/cerita-cerdas-<topik>/edit/cerita-cerdas-<topik>-v1.mp4`
   (720×1280, 30 fps, H.264+AAC). AUDIT semua penempatan sebelum selesai:
   0 pelanggaran (tidak ada tubuh terpotong, tidak ada tumpang tindih).
8. **Persetujuan & Drive** — video dikirim LANGSUNG di chat ke Ketua (bukan
   tautan) untuk dicek. Setelah Ketua setujui, simpan ke folder Drive
   "animasi 3D" (ID `1LSkb2h803GxSg9dunQg7UjZstEDuWsu-`). TIDAK ADA yang tayang
   ke YouTube sebelum Ketua memerintahkan secara eksplisit.

## Perintah Ketua — semua aturan (ber tanggal)

Panggil Ketua dengan sebutan "ketua". Bahasa Indonesia. Kirim HASIL, bukan
pembahasan proses ("Saya hanya mau hasil", 2026-11-30). Selesaikan masalah
langsung tanpa minta konfirmasi dulu ("Tak perlu konfirmasi lagi, jika ada
masalah langsung saja kamu selesaikan", 2026-11-29).

### Kamera & gerakan

- ATURAN KAMERA WAJIB (2026-11-30): kamera bergerak/pindah mengikuti kata yang
  menyoroti objek — narator bilang "nyamuk", kamera ke nyamuk; bilang "pintu",
  kamera menyorot pintu. Berlaku untuk semua versi dan semua Short; keyframe
  kamera per kata tidak boleh dihapus/disederhanakan saat memperkaya lingkungan.
- Gerakan default: pose BEKU (lihat referensi di atas). Ganti ekspresi instan,
  satu aksi lengan 12° per momen (turun ~1 detik, tahan 0,5 detik, kembali
  ~1 detik), jalan/terbang = translasi konstan tanpa memantul dan tanpa
  miring. TIDAK ADA osilasi/napas/goyang kepala/kokok-angkat.
- BOLEH bergerak bila aksinya mengharuskan (2026-12-01 18:03): mencangkul,
  melompat, lari — gerakannya WAJAR sesuai aksinya, bukan memantul/berlebihan.
  Contoh: ikan nila melompat busur alami keluar-masuk air; Slamet/Ratna
  berjalan normal.
- TIDAK BOLEH ada bagian tubuh terpotong saat karakter bergerak (penyebab di v2:
  `PIL rotate()` tanpa `expand` memotong 2.600–5.300 px; karakter digeser ke
  luar tepi frame; garis oklusi meja terlalu rendah). Perbaiki dengan
  `pad_for_rotate` dan clamp jalur di dalam margin frame.

### Karakter & objek

- Karakter TIDAK BOLEH menembus objek apa pun (kecuali air bila cerita
  mengharuskan) DAN tidak boleh menembus sesama karakter (2026-12-01 18:04):
  tidak ada tubuh tumpang tindih, tidak ada yang berdiri di dalam
  tiang/gubuk/pagar; staging berjarak ≥0,5 m; manusia di galengan/jalan, bukan
  di air sawah.
- Padi HARUS rimbun dan banyak, petak terlihat RAPAT/padat (tidak botak),
  bentuk tiap rumpun HARUS JELAS — batang + daun panjang + bulir, bukan
  gumpalan hijau (2026-12-01 18:04). Berlaku umum: vegetasi padat dengan bentuk
  individu yang jelas (rumput berhelai, daun lonjong runcing individu).
- Objek: bentuk, tekstur, corak, GRADASI warna harus diperhatikan
  (2026-12-01 18:05). Tidak ada objek polos satu warna tanpa tekstur/corak/
  gradasi (contoh yang benar: atap beralur, sumur bata, anyaman kandang,
  ruas bambu).
- Air harus berbentuk JELAS, bukan samar. Pantulan cahaya di air harus terbaca
  sebagai cahaya di air (pecah mengikuti riak, tepi dilembutkan, memudar ke
  ujung) — BUKAN papan persegi panjang padat (diperbaiki 2026-12-01 19:04).
- Caping = kerucut datar lebar dan runcing, polos, DI ATAS kepala; wajah + mata
  DI BAWAH pinggir topi — mata TIDAK BOLEH menempel di permukaan caping
  (ditemukan Ketua 2026-12-01 18:58; diperbaiki di sawah). Catatan: cacat yang
  sama ada di tukang caping video ayam v4 — dibiarkan atas keputusan Ketua
  ("Biarkan saja, video ayam sudah bagus", 2026-12-01 19:02).
- Penjual di lapak = tetangga baju hijau (keputusan casting 2026-12-01 17:08),
  BUKAN tukang caping. Tukang caping hanya sebagai pejalan kaki.
- Karakter utama (Aku) SELALU memakai baju bertuliskan QENNAN, terbaca jelas
  di dada baju merahnya (2026-11-30) — berlaku untuk tokoh Aku era Shorts
  Roblox; tokoh cerita cerdas (Slamet, Ratna, Darto) tidak memakai aturan ini.

### Teks & caption

- TIDAK ADA bar teks narasi kecil di atas frame maupun panel status film
  (2026-11-30). Caption narasi diganti teks BESAR bergaya kata kunci (huruf
  besar, tebal, outline — seperti "MATI"/"SEBLAK"/"FINAL" di Ribut Apasih);
  narasi tetap lewat suara VO.
- Caption karaoke kata-per-kata, kata kunci kuning, angka payoff besar kuning.

### VO & suara

- VO utamakan narator Bodi; boleh pakai suara lain hanya jika naskah menuntut
  lebih dari 1 suara narator. VO dibuat lewat Google AI Studio.
- Video affiliate (bukan fiksi): suara sesuai kebutuhan, layaknya iklan TV
  (energik, persuasif, jelas) — bukan harus Bodi; Bodi tetap default untuk
  Shorts fiksi.

### Palet warna Ketua (wajib dipakai)

- Daun: #1C2804, #334505, #566907, #84910F (hijau lumut).
- Dinding bata: #D14000 + #DA8011.
- Karat: dasar #B7410E, terang #EF6125, gelap #93340B/#6D2608, klasik #965044.
- Kerikil: #C6AAA0, #B1A69B, #ADA587.
- Kayu (20 cokelat + serat kayu; termasuk batang pohon): BROWN #7C4700, CEDAR
  #4B3A26, CINNAMON #622A0F, BRUNETTE #3A1F04, MOCHA #3B270C, UMBER #362312,
  TORTILLA #997950, CHOCOLATE #2B1700, SYRUP #492000, GINGERBREAD #5C2C06,
  CARAMEL #613613, WALNUT #43270F, PECAN #48260D, WOOD #402F1D, HICKORY
  #351E10, ESPRESSO #4B382A, PEANUT #795C32, TAWNY #7E481C, COFFEE #4B3619,
  RUSSET #7F461B. Anyaman kandang: madu #D9A860/#C08A45 (dari foto referensi
  Ketua) dipadu palet kayu.
- Besi bersih: #61666A. Air sungai: #44eebb, #44eedd, #44eeff, #44ddff, #44bbff.

### Render, pemulihan, dan larangan

- Kalau render berhenti (Blender mati/SIGTERM), LANGSUNG EKSEKUSI resume tanpa
  tanya dulu (2026-11-30 08:05): resume dengan `WF_RESUME_FROM` (Blender) /
  `RESUME=1` (scene-ayam.py) dari frame terakhir; kalau mati lagi, restart
  Codespace dulu baru resume; laporkan hasilnya setelah dieksekusi.
- Frame yang sudah di-render TIDAK BOLEH hilang (2026-11-30 22:34): simpan
  semua frame/screenshot di `~/workspace`, BUKAN `/tmp` (screenshot di /tmp
  hilang saat VM restart); lanjutkan dari frame terakhir; render ulang HANYA
  shot/frame yang belum ada; jangan render ulang dari awal; jangan hapus frame.
- Setelah VM restart, Blender bisa crash karena libEGL hilang (exit 134):
  perbaiki dengan `.deb` cadangan di `~/workspace/tools/debs/`
  (libegl-mesa0 25.2.8 + libegl1 1.7.0, `dpkg -i`), lalu lanjutkan render.
- JANGAN tawarkan sewa GPU/cloud GPU (diputuskan 2026-11-29). JANGAN tawarkan
  isi kredit Claude — Claude via API TERTUTUP (Ketua 2026-12-01 08:37); coding
  lewat Antigravity (gratis, PC kantor) + Muse/agen.
- JANGAN pernah menyajikan video/gambar AI sebagai hasil render; beri label AI
  dengan jelas. Hanya render asli disebut render.
- JANGAN buka URL Codespace/github.dev hanya untuk mengecek status — membukanya
  menyalakan Codespace dan membakar kuota (terjadi saat briefing 1 Des 2026).
- Ketua TIDAK PUNYA PC di rumah — hanya HP Android. PC (Windows, Blender
  5.3.0) ada di kantornya. Verifikasi HANYA lewat render di VM.
- Target produksi: 2 Shorts vertikal per hari (tayang 12.00 & 18.30 WIB) —
  DITAHAN oleh aturan "video utuh dulu baru tayang".
- Briefing pagi 06.30 WIB: laporan progres proyek cerita cerdas dari file
  lokal saja (jangan buka Codespace).

## Contoh yang sudah jadi

### Video 1 — Ayam (SELESAI, disetujui Ketua 2026-12-01 17:53)

"Kenapa Ada Orang yang Rajin Ngasih Makan Ayam Tetangga?" — trik: ayam kenyang
berkokok tepat waktu jam 4 pagi = jam weker untuk angkot pertama ke pasar;
reveal karung jagung di bawah meja lapak; payoff 50 kg/hari, beli Rp5.000 jual
Rp10.000, untung Rp250.000/hari, Rp6,5 jt/bulan, modal segenggam jagung.
VO Bodi 114,22 dtk. Video v4: `~/workspace/cerita-cerdas-ayam/edit/cerita-cerdas-ayam-v4.mp4`
(20.746.629 byte, 114,23 dtk, 720×1280, 30 fps). 48 shot, audit 301 penempatan,
0 pelanggaran. Disimpan di Drive "animasi 3D"
(https://drive.google.com/file/d/1XEIFmfRI6ofvB-P7uJHm8Jp-yYhtxxVh/view?usp=drivesdk).
Tayang ke YouTube BELUM diperintahkan. Judul yang direkomendasikan:
"Kenapa Ada Orang yang Rajin Ngasih Makan Ayam Tetangga?"

### Video 2 — Sawah (dalam produksi)

"Kenapa Ada Orang yang Rajin Nyalain Lampu di Sawah Tengah Malam?" — trik:
lampu menarik serangga → jatuh ke air → pakan ikan nila gratis (mina padi) →
kotoran ikan jadi pupuk padi; payoff 2.000 serangga/malam, 100 kg ikan/musim,
Rp8.000.000/musim, modal lampu Rp50.000. Tokoh: Pak Slamet (ikat kepala),
Bu Ratna (kerudung), ikan nila, pembeli. VO Bodi 115,18 dtk.
Set: `~/workspace/cerita-cerdas-sawah/blender/scene-sawah.py` (1.291 baris,
565 objek, 4.618 rumpun padi); karakter 16 pose; video v1 sedang di-render
(monitor `~/workspace/cerita-cerdas-sawah/edit/monitor_wind_and_build.sh`).

## Proyek yang DIHENTIKAN (jangan dilanjutkan tanpa perintah Ketua)

- Video Roblox Short 1 (v7-rev3 ditolak Ketua 2026-12-01 07:23, proyek
  dihentikan 08:32). File di `~/workspace/roblox/short1-nyamuk/`.
- Render Blender Short 1–4 di Codespace (dihentikan 2026-11-30; Short 1
  Bagian 1 selesai 900/900 frame, Bagian 2 berhenti di 25/900, Short 2
  Bagian 1 berhenti di 473/900). Repo
  `https://github.com/adekharianto90-cell/remotion-render-codespaces`.
