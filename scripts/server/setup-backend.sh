#!/usr/bin/env bash
# Once, before the first `./scripts/deploy.sh backend`: makes the backend's home on the server,
# its user, its .env, the systemd unit and the nginx routes. Run from this laptop:
#
#   GITHUB_CLIENT_ID=... GITHUB_CLIENT_SECRET=... ./scripts/server/setup-backend.sh
#
# The GitHub OAuth app's Authorization callback URL is https://midone-ui.com/auth/github/callback.
# The secrets go straight into the server's .env (readable by the midone user only), never into
# this repository. Safe to run again: it keeps an existing .env and database.
set -euo pipefail
HOST="${MIDONE_HOST:-cosmic}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
: "${GITHUB_CLIENT_ID:?set GITHUB_CLIENT_ID}" "${GITHUB_CLIENT_SECRET:?set GITHUB_CLIENT_SECRET}"

scp -q "$ROOT/scripts/server/midone-backend.service" "$HOST:/tmp/midone-backend.service"
scp -q "$ROOT/scripts/server/nginx-backend.conf" "$HOST:/tmp/midone-backend.conf"
ssh "$HOST" GITHUB_CLIENT_ID="$GITHUB_CLIENT_ID" GITHUB_CLIENT_SECRET="$GITHUB_CLIENT_SECRET" TURNSTILE_SECRET="${TURNSTILE_SECRET:-}" 'bash -s' <<'REMOTE'
set -euo pipefail
id midone >/dev/null 2>&1 || sudo useradd --system --home /var/www/midone/backend --shell /usr/sbin/nologin midone
sudo mkdir -p /var/www/midone/backend/storage/app /var/www/midone/backend/storage/logs
if [ ! -f /var/www/midone/backend/.env ]; then
  sudo tee /var/www/midone/backend/.env >/dev/null <<ENV
APP_NAME="Midone UI"
APP_ENV=production
APP_KEY=base64:$(head -c 32 /dev/urandom | base64)
APP_DEBUG=false
APP_URL=https://midone-ui.com
SERVER_PORT=8030
LOG_CHANNEL=stderr
LOG_LEVEL=warning
DB_CONNECTION=sqlite
DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc
CACHE_STORE=database
QUEUE_CONNECTION=sync
SESSION_DRIVER=database
SESSION_SECURE_COOKIE=true
GITHUB_CLIENT_ID=$GITHUB_CLIENT_ID
GITHUB_CLIENT_SECRET=$GITHUB_CLIENT_SECRET
TURNSTILE_SECRET=$TURNSTILE_SECRET
ENV
fi
sudo chown -R midone:midone /var/www/midone/backend
sudo chmod 600 /var/www/midone/backend/.env
sudo cp /tmp/midone-backend.service /etc/systemd/system/midone-backend.service
sudo systemctl daemon-reload
sudo systemctl enable midone-backend >/dev/null 2>&1
sudo cp /tmp/midone-backend.conf /etc/nginx/snippets/midone-backend.conf
# Into the HTTPS server block, once, before its catch-all location.
site=/etc/nginx/sites-available/midone
if ! grep -q "snippets/midone-backend.conf" "$site"; then
  sudo cp -a "$site" "$site.bak"
  sudo sed -i '0,/    location \/ {/s//    include snippets\/midone-backend.conf;\n\n    location \/ {/' "$site"
fi
if sudo nginx -t 2>/dev/null; then sudo systemctl reload nginx; else sudo cp -a "$site.bak" "$site"; echo "nginx refused the change; put back" >&2; exit 1; fi
echo "ready: deploy the backend with ./scripts/deploy.sh backend"
REMOTE
