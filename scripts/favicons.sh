#!/bin/sh
# Renders the favicon set from public/favicon.svg (the gradient "Em" mark).
# Needs rsvg-convert (brew install librsvg) and macOS sips for the .ico.
#
#     sh scripts/favicons.sh
set -eu
cd "$(dirname "$0")/../public"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

rsvg-convert -w 32 -h 32 favicon.svg -o favicon-32x32.png
# Google Search wants icon sizes in multiples of 48px.
rsvg-convert -w 96 -h 96 favicon.svg -o favicon-96x96.png
# For crawlers and tools that request /favicon.ico without reading the page.
rsvg-convert -w 48 -h 48 favicon.svg -o "$tmp/48.png"
sips -s format ico "$tmp/48.png" --out favicon.ico >/dev/null
# iOS rounds the corners itself, so the touch icon is a full-bleed square.
sed 's|<rect x="2" y="2" width="60" height="60" rx="14" fill="url(#g)" stroke="#eeecf6" stroke-width="3"/>|<rect width="64" height="64" fill="url(#g)"/>|' \
  favicon.svg > "$tmp/touch.svg"
rsvg-convert -w 180 -h 180 "$tmp/touch.svg" -o apple-touch-icon.png

ls -l favicon.svg favicon.ico favicon-32x32.png favicon-96x96.png apple-touch-icon.png
