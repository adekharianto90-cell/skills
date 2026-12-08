# Analisis video referensi

Sumber: "Penjual Mangga Culas, Buah Mangga Curian Malah Dijual Lagi, Akhirnya Malah Celaka"
(YouTube eM00j9hmoPU). File yang dianalisis: unduhan 720p. Analisis dari frame dan metadata saja;
**audio tidak ditranskrip**, jadi alur cerita dan dialog di bawah hanya dugaan dari gambar dan judul.

## Spesifikasi teknis (terukur)
- Durasi 16:29 (989 detik), 1280x720, 16:9, 60 fps (H.264 + AAC 44,1 kHz).
- Frame pertama hitam (fade-in dari hitam).
- Loudness terpadu -14 LUFS, LRA 4,5 LU: level suara sangat konsisten (kemungkinan voice-over/dialog dominan).
- 69 potongan keras terdeteksi (threshold 0,25): rata-rata shot sekitar 14 detik, median 10 detik,
  terpanjang 74 detik. Banyak shot panjang yang hanya bergerak lewat kamera + gerak karakter.

## Gaya visual (teramati)
- Karakter: kartun 2D datar, outline hitam tebal, bentuk sederhana, warna solid dengan shading cel tipis,
  mata besar putih berpupil kecil, alis ekspresif.
- Background: ilustrasi 2D bergaya cel (outline pada pohon/benda), BUKAN render 3D.
  Interior rumah: dinding krem retak dengan batu bata terlihat, bale-bale kayu, lukisan pemandangan,
  jendela kayu, atap seng. Luar ruang: langit biru, awan, gunung, sawah, palem, rumah kecil.
- Warna: interior hangat dan kalem (krem, cokelat kayu, abu-hijau); luar ruang jenuh (biru langit, hijau).
  Adegan malam: biru tua dengan bulan dan atap seng berkarat.
- Satu background lebar dipakai berulang untuk beberapa shot: close-up hanyalah crop/zoom dari
  plate yang sama (lukisan dan retakan dinding tampak identik di berbagai skala).
  Artinya: **kamera virtual (zoom/pan) di atas satu plate** + karakter terpisah.

## Animasi
- Kamera: dorong masuk/tarik keluar pelan dan pan lembut; framing berganti wide, medium, close-up.
- Karakter: goyang tubuh halus, napas, gerak kepala/mata, kedip; bentuk mulut berganti beberapa kali per
  detik saat bicara (lip-sync sederhana ganti sprite).
- Pose berganti saat aksi besar (jatuh, dipangku, berdiri); transisi antar adegan berupa cut,
  kadang fade.
- Subtitle tidak terlihat pada frame yang diperiksa (sampel tiap 20 detik); jadikan opsional.

## Daftar tokoh (teramati; kostum bisa berbeda antar adegan)
- Pria muda: rambut hitam pendek; varian rompi/kaus ungu tua berlengan cokelat + saku dada + celana krem;
  varian kaus mauve dan kaus hijau teal.
- Wanita: rambut gelap bergelombang sebahu; sweater teal tua + celana cokelat tua; varian oranye dan lavender.
- Pria paruh baya: rambut abu-abu, kaus polo abu-abu, celana abu-abu.
- Wanita berhijab marun, gamis mauve.
- Pria tua berkaus marun gelap + celana hitam; pemuda kaus biru-abu lengan putih.
Kunci tiap tokoh ke satu "character lock" (lihat asset-pipeline.md) dan jangan ubah antar shot.

## Lokasi (teramati)
1. Interior rumah siang. 2. Lapak mangga di bawah pohon besar (meja kayu, daun pisang, timbangan hijau,
keranjang anyaman). 3. Teras/halaman rumah siang. 4. Rumah malam (bulan, atap seng). 5. Kebun mangga
malam lalu siang.

## Struktur kasar dari frame (dugaan)
Dua orang di rumah dengan keranjang mangga (0:20-2:40) -> lapak mangga di bawah pohon (3:00-9:00) ->
warga datang ke teras rumah (9:20-11:40) -> malam, tokoh pria membawa keranjang ke kebun (12:00-13:00) ->
ia roboh di bawah pohon, warga menyaksikan dan sang wanita memangkunya (13:20-16:00).
