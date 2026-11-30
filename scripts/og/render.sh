#!/usr/bin/env bash
# Renders the link preview cards: public/og/og-en.jpg and public/og/og-ua.jpg.
# Needs macOS (sips), Google Chrome and internet access (Google Fonts).
set -euo pipefail

cd "$(dirname "$0")"

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT=../../public/og
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found at: $CHROME (set CHROME=/path/to/chrome)" >&2
  exit 1
fi

mkdir -p "$OUT"

# Escape a value for the right-hand side of sed's s|…|…|
esc() { printf '%s' "$1" | sed -e 's/[\\&|]/\\&/g'; }

# render LOCALE SITE STATUS FIRST LAST ROLE (values are HTML, so & is &amp;)
render() {
  local locale="$1" html="og-$1.html" png="$TMP/og-$1.png"

  sed -e "s|__SITE__|$(esc "$2")|" \
    -e "s|__STATUS__|$(esc "$3")|" \
    -e "s|__FIRST__|$(esc "$4")|" \
    -e "s|__LAST__|$(esc "$5")|" \
    -e "s|__ROLE__|$(esc "$6")|" \
    template.html > "$html"

  # A throwaway profile, so a Chrome that is already open does not interfere.
  "$CHROME" --headless=new --hide-scrollbars --window-size=1200,630 \
    --force-device-scale-factor=1 --virtual-time-budget=6000 \
    --user-data-dir="$TMP/profile" --no-first-run \
    --screenshot="$png" "file://$PWD/$html" 2> "$TMP/chrome.log" || {
    cat "$TMP/chrome.log" >&2
    exit 1
  }

  sips -s format jpeg -s formatOptions 86 "$png" --out "$OUT/og-$locale.jpg" > /dev/null
  echo "public/og/og-$locale.jpg"
}

render en 'Portfolio · Nuxt' 'Open to remote roles · Ukraine' \
  'Denys' 'Nyzhehorodtsev' 'Senior Frontend &amp; Fullstack'

render ua 'Портфоліо · Nuxt' 'Відкритий до віддаленої роботи · Україна' \
  'Денис' 'Нижегородцев' 'Senior Frontend &amp; Fullstack'
