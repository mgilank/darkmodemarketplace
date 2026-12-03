#!/usr/bin/env bash
# Pack extension jadi ZIP siap upload ke Chrome Web Store / load unpacked.
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' manifest.json)
OUT="dist/darkmode-tokopedia-toco-v${VERSION}.zip"

mkdir -p dist
rm -f "$OUT"
zip -r -X "$OUT" \
  manifest.json background.js content.js content.css \
  popup.html popup.css popup.js icons/icon16.png icons/icon48.png icons/icon128.png

echo "Packed: $OUT"
