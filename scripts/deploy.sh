#!/usr/bin/env bash
# Build midone-ui.com here and send it to the server. Nothing is built on the server
# and nothing goes through CI.
#
#   ./scripts/deploy.sh            the site
#   ./scripts/deploy.sh backend    the discussions' backend (backend/), built here for Linux
#   ./scripts/deploy.sh all        both
#   ./scripts/deploy.sh pro        the Pro templates' text files, for buyers' CLI and AI agents
#                                  (backend/src/http/handlers/pro.rs): the last commit of
#                                  ../midone-templates, or MIDONE_PRO_REPO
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
#   /etc/nginx/sites-available/midone   serves it for midone-ui.com (www goes to the bare domain),
#                                       and passes /api/ and /auth/ to the backend
#   /var/www/midone/backend             midone-backend, .env, storage/ (the discussions' database:
#                                       deploys never touch it). Set up once by scripts/server/setup-backend.sh
#   systemd midone-backend              runs it as user midone on 127.0.0.1:8030
set -euo pipefail
HOST="${MIDONE_HOST:-cosmic}"
SITE_URL="${MIDONE_SITE_URL:-https://midone-ui.com}"
# The check asks this machine directly, so a stale DNS answer (here or at the ISP)
# can't make it look at another server.
SITE_IP="${MIDONE_SITE_IP:-103.150.84.94}"
SITE_HOST="${SITE_URL#*://}"; SITE_HOST="${SITE_HOST%%/*}"
PIN=(--resolve "$SITE_HOST:443:$SITE_IP" --resolve "$SITE_HOST:80:$SITE_IP")
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WHAT="${1:-site}"
TARGET="x86_64-unknown-linux-gnu"
export PATH="$HOME/.cargo/bin:$PATH"
case "$WHAT" in all | site | backend | pro) ;; *) echo "usage: $0 [site|backend|all|pro]" >&2; exit 2 ;; esac

if [[ "$WHAT" == pro ]]; then
  REPO="${MIDONE_PRO_REPO:-$ROOT/../midone-templates}"
  echo "== pro: the last commit of $REPO, text files only"
  # Committed work only: what buyers get from the repository, nothing half-done.
  STAGE="$(mktemp -d)"; trap 'rm -rf "$STAGE"' EXIT
  git -C "$REPO" archive HEAD | tar -x -C "$STAGE"
  find "$STAGE" -type f ! \( -name '*.ts' -o -name '*.tsx' -o -name '*.js' -o -name '*.jsx' -o -name '*.mjs' -o -name '*.cjs' \
    -o -name '*.vue' -o -name '*.svelte' -o -name '*.html' -o -name '*.css' -o -name '*.scss' -o -name '*.json' -o -name '*.md' \
    -o -name '*.php' -o -name '*.txt' -o -name '*.yml' -o -name '*.yaml' -o -name '*.toml' -o -name '*.njk' -o -name '*.svg' \
    -o -name '*.lock' -o -name 'README' -o -name 'LICENSE' -o -name '.env.example' -o -name 'artisan' \) -delete
  find "$STAGE" -type f -size +512k -delete
  echo "   $(find "$STAGE" -type f | wc -l | tr -d ' ') files, $(du -sh "$STAGE" | cut -f1)"
  rsync -az --delete "$STAGE/" "$HOST:/tmp/midone-pro/"
  ssh "$HOST" 'set -e
    sudo mkdir -p /var/www/midone/backend/storage/pro
    sudo rsync -a --delete --chown=midone:midone /tmp/midone-pro/ /var/www/midone/backend/storage/pro/
    rm -rf /tmp/midone-pro'
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "${PIN[@]}" "$SITE_URL/api/pro/key")"
  [[ "$code" == 401 ]] || { echo "the live /api/pro/key answered $code without a key (expected 401)" >&2; exit 1; }
  echo "pro files live: $SITE_URL/api/pro/ (a key opens them)"
  exit 0
fi

if [[ "$WHAT" != site ]]; then
  echo "== backend: build for Linux"
  # The server (1 CPU, 1 GB) is too small to build Rust, so it is built here.
  command -v cargo-zigbuild >/dev/null || { echo "needs cargo-zigbuild and zig: brew install zig && cargo install cargo-zigbuild" >&2; exit 1; }
  (cd "$ROOT/backend" && cargo test --quiet >/dev/null && cargo zigbuild --release --target "$TARGET.2.39" --quiet)
  echo "== backend: send and restart"
  # Next to the running one first, then swapped in, so it never runs half-copied.
  rsync -az "$ROOT/backend/target/$TARGET/release/midone-backend" "$HOST:/tmp/midone-backend.new"
  ssh "$HOST" 'set -e
    cd /var/www/midone/backend
    sudo install -o midone -g midone -m 755 /tmp/midone-backend.new midone-backend
    sudo -u midone ./midone-backend migrate --force --quiet
    sudo systemctl restart midone-backend
    for i in 1 2 3 4 5 6 7 8 9 10; do curl -sf -o /dev/null http://127.0.0.1:8030/up && exit 0; sleep 1; done
    echo "backend did not come up:" >&2; sudo journalctl -u midone-backend -n 20 --no-pager >&2; exit 1'
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "${PIN[@]}" "$SITE_URL/api/templates/vue/comments")"
  [[ "$code" == 200 ]] || { echo "the live API answered $code" >&2; exit 1; }
  echo "backend live: $SITE_URL/api/"
  [[ "$WHAT" == backend ]] && exit 0
fi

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
