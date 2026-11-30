#!/bin/sh
# Renders the favicon set from public/favicon.svg (the gradient "Em" mark,
# first added in d96556c).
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
sed 's| rx="14.1"||' \
  favicon.svg > "$tmp/touch.svg"
rsvg-convert -w 180 -h 180 "$tmp/touch.svg" -o apple-touch-icon.png

# The nav's mark: the same artwork as a circle, letters scaled to 80% so the
# round crop never clips them.
sed -e 's| rx="14.1"| rx="32"|' \
  -e 's|<path |<g transform="translate(32 32) scale(0.8) translate(-32 -32)"><path |' \
  -e 's|</svg>|</g></svg>|' \
  favicon.svg > mark.svg

ls -l mark.svg favicon.svg favicon.ico favicon-32x32.png favicon-96x96.png apple-touch-icon.png
