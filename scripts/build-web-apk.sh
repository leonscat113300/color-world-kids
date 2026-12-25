#!/bin/bash
# Build the fully-static web bundle for the offline Android APK.
# API routes don't exist in a static export, so they are moved aside for the
# build and restored afterwards (the APK stores artworks in IndexedDB).
set -e
cd "$(dirname "$0")/.."

# SAFETY: delivered APKs/keystore in public/apk-download would otherwise be
# bundled INTO the app as web assets (v1.5 lesson) — clear it before export.
if [ -d public/apk-download ]; then
  rm -rf public/apk-download
  echo "→ cleared public/apk-download (kept out of the app bundle)"
fi

echo "→ hiding API routes for static export…"
rm -rf .api-tmp
mv src/app/api .api-tmp

restore() {
  if [ -d .api-tmp ] && [ ! -d src/app/api ]; then
    mv .api-tmp src/app/api
  fi
}
trap restore EXIT

echo "→ next build (output: export)…"
NEXT_OUTPUT=export bun x next build

restore
echo "✓ static bundle ready in ./out"
