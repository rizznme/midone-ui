# Midone UI backend

The discussions under each template on midone-ui.com (`/templates/<id>/discussion/`), built
with [Laravel for Rust](https://github.com/laravel/rust). Small on purpose: the site is static
and only the discussion needs it.

People sign in with GitHub, the only way in. A person's first comment waits for review; once
one is approved, their comments show right away. Replies go one level deep. Left4code is the
`author`: its replies carry the Author badge, and it moderates at `/admin/discussion/`.

| | |
|---|---|
| `GET /auth/github/redirect?back=<path>` | Off to GitHub; back to `<path>` on this site after |
| `GET /api/session`, `DELETE /api/session` | Who is signed in (and the CSRF cookie); sign out |
| `GET /api/templates/{id}/comments` | The discussion: visible comments with replies, plus your own waiting ones |
| `POST /api/templates/{id}/comments` | `{ body, parent_id?, turnstile? }`, signed in, 5 a minute and 50 a day |
| `DELETE /api/comments/{id}` | Your own comment, or any for the author |
| `GET /api/admin/comments?status=` | For the author: `pending` (default), `visible`, `hidden`, `all` |
| `PATCH /api/admin/comments/{id}`, `PATCH /api/admin/users/{id}` | Approve or hide; ban or unban |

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

Signing in needs a GitHub OAuth app (GitHub > Settings > Developer settings > OAuth Apps)
with the callback `<APP_URL>/auth/github/callback`; put its ID and secret in `.env`.

## Production

`scripts/server/setup-backend.sh` once (the server's user, `.env`, systemd unit and nginx
routes), then `./scripts/deploy.sh backend` for each release: built here for Linux, since the
server is too small for Rust.
