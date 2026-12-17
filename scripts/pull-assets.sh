#!/usr/bin/env bash
# Copies the brand and attorney images from lemondaddy.com into /public/assets so the PPC subdomain
# doesn't depend on the main site. Afterwards set ASSET_BASE = "/assets" in src/lib/site.ts.
set -euo pipefail
cd "$(dirname "$0")/.."
for f in brand/lemon-daddy-logo.svg brand/hero-lemon-rain.webp team/benjamin-drake.webp team/tarek-zohdy.webp team/marisa-mittelman.webp team/laura-goolsby.webp; do
  mkdir -p "public/assets/$(dirname "$f")"
  curl -fsSL "https://lemondaddy.com/assets/$f" -o "public/assets/$f"
  echo "saved public/assets/$f"
done
