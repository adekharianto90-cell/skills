// Format referensi: 16:9. Video referensi 1280x720 @60fps (hasil unduhan);
// template memakai 1920x1080 @30fps agar render lebih ringan.
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Lip-sync berbasis amplitudo audio. Atur lewat Remotion Studio sambil memutar suara.
export const MOUTH = {
  gain: 5, // pengali energi frekuensi rendah
  smallAt: 0.12, // level >= ini -> mulut "small"
  openAt: 0.35, // level >= ini -> mulut "open"
  holdFrames: 3, // mulut berubah paling cepat tiap N frame (anti-jitter)
  bins: 12, // jumlah bin frekuensi rendah yang dirata-rata
};

export const FADE_FRAMES = 8;
