#!/usr/bin/env bash
# Build midone-ui.com here and send it to the server. Nothing is built on the server
# and nothing goes through CI.
#
#   ./scripts/deploy.sh
#
# A failed build sends nothing. After sending, it fetches the live home page and
# checks that it is the page just built, so "done" means it is what people see.
#
# Server: the one cosmic-ui.com runs on (Ubuntu, user cosmic-ui with sudo). Add to
# ~/.ssh/config:
#   Host cosmic
#     HostName 103.150.84.94
#     User cosmic-ui
#     IdentityFile ~/.ssh/cosmic
#     IdentitiesOnly yes
#
# On the server:
#   /var/www/midone/site                the built site
#   /etc/nginx/sites-available/midone   serves it for midone-ui.com (www goes to the bare domain)
set -euo pipefail
HOST="${MIDONE_HOST:-cosmic}"
SITE_URL="${MIDONE_SITE_URL:-https://midone-ui.com}"
# The check asks this machine directly, so a stale DNS answer (here or at the ISP)
# can't make it look at another server.
SITE_IP="${MIDONE_SITE_IP:-103.150.84.94}"
SITE_HOST="${SITE_URL#*://}"; SITE_HOST="${SITE_HOST%%/*}"
PIN=(--resolve "$SITE_HOST:443:$SITE_IP" --resolve "$SITE_HOST:80:$SITE_IP")
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "== build"
(cd "$ROOT" && npx astro build >/dev/null)

echo "== send"
# Pages last, after the files they point at, and old files go only after both.
rsync -az "$ROOT/dist/_astro/" "$HOST:/var/www/midone/site/_astro/"
rsync -az --delete-after "$ROOT/dist/" "$HOST:/var/www/midone/site/"

echo "== check the live page"
built="$(grep -oE '/_astro/[^"]+\.(js|css)' "$ROOT/dist/index.html" | sort -u | shasum | cut -c1-12)"
live="$(curl -sf --max-time 20 "${PIN[@]}" "$SITE_URL/" | grep -oE '/_astro/[^"]+\.(js|css)' | sort -u | shasum | cut -c1-12)" || live="unreachable"
if [[ "$built" != "$live" ]]; then
  echo "live page ($live) is not the one just built ($built) at $SITE_URL" >&2
  exit 1
fi
echo "live: $SITE_URL ($built)"
