#!/usr/bin/env bash
# Menganalisis video referensi: metadata, loudness, daftar potongan (cut), contact sheet.
# Pakai: bash scripts/analyze-reference.sh video.mp4 [detik_per_frame=20]
set -euo pipefail
v=${1:?"isi path video"}; step=${2:-20}
out=analysis; mkdir -p "$out"
echo "== Metadata =="
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of default=nw=1 "$v"
echo "== Loudness =="
ffmpeg -v info -i "$v" -af ebur128 -f null - 2>&1 | grep -E "^\s+(I|LRA):" | tail -2
echo "== Potongan (scene>0.25) =="
ffmpeg -v info -i "$v" -vf "select='gt(scene,0.25)',showinfo" -an -f null - 2>&1 \
  | grep -o "pts_time:[0-9.]*" | cut -d: -f2 > "$out/cuts.txt"
wc -l < "$out/cuts.txt"
awk 'NR>1{d=$1-p; s+=d; n++} {p=$1} END{if(n) printf "rata-rata shot: %.1f detik\n", s/n}' "$out/cuts.txt"
echo "== Contact sheet (3x3, 1 frame per ${step}s) =="
ffmpeg -v error -y -i "$v" -vf "fps=1/${step},scale=480:-1,tile=3x3" -q:v 4 "$out/sheet_%02d.jpg"
ls "$out"
