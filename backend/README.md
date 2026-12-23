# Midone UI backend

The discussions under each template on midone-ui.com (`/templates/<id>/discussion/`), built
with [Laravel for Rust](https://github.com/laravel/rust). Small on purpose: the site is static
and only the discussion needs it.

People sign in on the site's `/login/` page with GitHub, Google, or a six-digit code sent by
email; there are no passwords. One person keeps one account: an address the provider verified
(or the code proved) signs in to the account that has it. Only an account that signed in with
GitHub can claim a repository, since the invitation goes to its GitHub username. A person's first comment waits for review; once
one is approved, their comments show right away. Replies go one level deep. Left4code is the
`author`: its replies carry the Author badge, and it moderates at `/admin/discussion/`.

| | |
|---|---|
| `GET /auth/github/redirect?back=<path>` | Off to GitHub; back to `<path>` on this site after |
| `GET /auth/google/redirect?back=<path>` | The same with Google |
| `POST /api/login/code` | `{ email, turnstile? }`: emails a six-digit code (10 minutes, 5 tries; 5 codes an address an hour) |
| `POST /api/login/verify` | `{ email, code }`: signs in, making the account the first time |
| `GET /api/session`, `DELETE /api/session` | Who is signed in, the providers set up (and the CSRF cookie); sign out |
| `GET /api/templates/{id}/comments` | The discussion: visible comments with replies, plus your own waiting ones |
| `POST /api/templates/{id}/comments` | `{ body, parent_id?, turnstile? }`, signed in, 5 a minute and 50 a day |
| `DELETE /api/comments/{id}` | Your own comment, or any for the author |
| `GET /api/admin/comments?status=` | For the author: `pending` (default), `visible`, `hidden`, `all` |
| `PATCH /api/admin/comments/{id}`, `PATCH /api/admin/users/{id}` | Approve or hide; ban or unban |

| `GET /auth/envato/redirect?back=<path>` | Login with Envato, for ThemeForest buyers claiming the repository |
| `GET /api/claim` | The claim page's state: Envato buyer and purchases, GitHub account, access |
| `POST /api/claim/code` | `{ code }`: a purchase code instead of Login with Envato, 5 a minute and 30 a day |
| `POST /api/claim` | Signed in with GitHub: invite that account to the repository |
| `GET /api/admin/buyers` | For the author: the ThemeForest buyers who claimed, with their purchases |

All of it is in the `web` group (session cookie, CSRF), under `/api` and `/auth`, which nginx
passes on in production and the site's dev server in development.

## Run it

Rust 1.99 or later, from [rustup.rs](https://rustup.rs).

```bash
cp .env.example .env
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://127.0.0.1:8030; `npm run site` forwards /api and /auth here
cargo test
cargo run -- author:make <github-username>   # after that account has signed in once
```

Signing in with GitHub needs a GitHub OAuth app (GitHub > Settings > Developer settings > OAuth Apps)
with the callback `<APP_URL>/auth/github/callback`, and Google an OAuth client with
`<APP_URL>/auth/google/callback`; put their IDs and secrets in `.env`. Locally the email codes
go to the log (`MAIL_MAILER=log`). When port 8030 is taken, run the backend with
`SERVER_PORT=8031` and the site with `MIDONE_BACKEND=http://127.0.0.1:8031`.

## ThemeForest buyers and the repository

`/templates/claim/` lets a ThemeForest buyer show a purchase of a Midone item (Login with
Envato, or a purchase code) and get their GitHub account invited to that item's repository
(`ENVATO_ITEM_REPOS`), which holds the same files as the item's download, filled by
`midone-docs/publish-repo.sh`. One code opens it for one account. The live demo links there from a corner card (`site/public/embed/claim.js`,
added to every demo page by nginx: `scripts/server/nginx-demo-claim.conf`).

- `cargo run -- envato:check` (daily, by cron) asks Envato about every claimed code and takes
  an item's repository back once the account has no valid purchase of it left. If many codes fail at
  once it takes nothing back and fails, since that is Envato being down.
- `cargo run -- envato:buyers > buyers.csv` exports the buyers: Envato username, name, email,
  country, GitHub account, purchases.
- On a laptop, `/auth/dev-envato/<username>` makes you a buyer with a sample purchase.

The settings are in `.env.example` (`ENVATO_*`, `BUYER_REPO_TOKEN`).

## Production

`scripts/server/setup-backend.sh` once (the server's user, `.env`, systemd unit and nginx
routes), then `./scripts/deploy.sh backend` for each release: built here for Linux, since the
server is too small for Rust.
