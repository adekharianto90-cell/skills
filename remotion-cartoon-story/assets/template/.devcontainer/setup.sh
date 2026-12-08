#!/usr/bin/env bash
# Dijalankan otomatis oleh Codespaces setelah container dibuat.
set -e
sudo apt-get update
sudo apt-get install -y ffmpeg libnss3 libdbus-1-3 libatk1.0-0 libgbm-dev libasound2 \
  libxrandr2 libxkbcommon-dev libxfixes3 libxcomposite1 libxdamage1 \
  libatk-bridge2.0-0 libpango-1.0-0 libcairo2 libcups2 fonts-noto-color-emoji
pip install --user edge-tts
npm install
npx remotion browser ensure || true
node scripts/make-placeholders.mjs
echo "Siap. Jalankan: npm run dev"
