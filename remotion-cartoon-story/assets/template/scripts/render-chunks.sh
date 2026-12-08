#!/usr/bin/env bash
# Render video panjang per potongan agar aman dari timeout/memori di Codespaces.
# Pakai: bash scripts/render-chunks.sh TOTAL_FRAMES [CHUNK_FRAMES=3000]
# TOTAL_FRAMES: lihat  npx remotion compositions src/index.ts  (kolom Duration)
set -euo pipefail
total=${1:?"isi TOTAL_FRAMES"}; chunk=${2:-3000}
mkdir -p out/chunks; : > out/list.txt
i=0; start=0
while [ "$start" -lt "$total" ]; do
  end=$((start + chunk - 1)); [ "$end" -ge "$total" ] && end=$((total - 1))
  f=$(printf "out/chunks/part_%03d.mp4" "$i")
  npx remotion render Story "$f" --frames="$start-$end" --concurrency=2 --codec=h264 --crf=20
  echo "file '$PWD/$f'" >> out/list.txt
  i=$((i + 1)); start=$((end + 1))
done
ffmpeg -y -f concat -safe 0 -i out/list.txt -c copy out/video.mp4
echo "Selesai: out/video.mp4"
