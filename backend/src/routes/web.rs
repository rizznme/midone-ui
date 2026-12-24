use laravel::auth::Authenticate;
use laravel::http::middleware::{PreventRequestForgery, Throttle};
use laravel::prelude::*;
use laravel::rate_limit::Limit;

use crate::http::handlers::{admin, claim, comments, dev, email_login, pro, session, social};

/// Everything is in the `web` group, for the session cookie and the CSRF check: the
/// site's discussion signs people in and posts as them. Under /api like Cosmic's, so
/// nginx and the site's dev server forward one prefix.
pub fn routes(route: &mut Router) {
    // Signing in: GitHub, Google, or a code sent by email (the site's /login/ page).
    route.get("/auth/github/redirect", social::github_redirect);
    route.get("/auth/github/callback", social::github_callback);
    route.get("/auth/google/redirect", social::google_redirect);
    route.get("/auth/google/callback", social::google_callback);
    // ThemeForest buyers showing their purchase, for the repository (/templates/claim/).
    route.get("/auth/envato/redirect", claim::redirect);
    route.get("/auth/envato/callback", claim::callback);
    // Local only (APP_ENV=local): sign in as anyone, to try the discussion without GitHub.
    route.get("/auth/dev/{nickname}", dev::sign_in);
    route.get("/auth/dev-envato/{username}", dev::envato);

    route.prefix("/api").group(|route| {
        route.get("/session", session::show);
        route.delete("/session", session::destroy);
        // A person asks for a code or two; more is someone flooding an inbox, or guessing.
        route
            .post("/login/code", email_login::send)
            .middleware(Throttle::per_minute(3).bucket("login-code").and(Limit::per_day(20)));
        route
            .post("/login/verify", email_login::verify)
            .middleware(Throttle::per_minute(10).bucket("login-verify").and(Limit::per_day(100)));

        route.get("/templates/{template}/comments", comments::index);

        // The Pro templates' files for a buyer's CLI and AI agent, opened by their Polar license
        // key. An agent reads many files while it works; thousands a day is a scraper.
        route.prefix("/pro").middleware(Throttle::per_minute(240).bucket("pro").and(Limit::per_day(20000))).group(|route| {
            // The CLI posts with no session or CSRF token: the license key is what it shows.
            route.post("/activate", pro::activate).without_middleware::<PreventRequestForgery>();
            route.post("/deactivate", pro::deactivate).without_middleware::<PreventRequestForgery>();
            route.get("/key", pro::key);
            route.get("/files", pro::files);
            route.get("/file", pro::file);
        });

        route.get("/claim", claim::show);
        // A real buyer pastes a code once or twice; many tries is guessing.
        route
            .post("/claim/code", claim::code)
            .middleware(Throttle::per_minute(5).bucket("claim-code").and(Limit::per_day(30)));

        route.middleware(Authenticate).group(|route| {
            // A person writes a few comments a day; more from one address is a script.
            route
                .post("/templates/{template}/comments", comments::store)
                .middleware(Throttle::per_minute(5).bucket("comments").and(Limit::per_day(50)));
            route.delete("/comments/{id}", comments::destroy);
            route
                .post("/claim", claim::store)
                .middleware(Throttle::per_minute(5).bucket("claim"));

            route.prefix("/admin").group(|route| {
                route.get("/comments", admin::comments::index);
                route.patch("/comments/{id}", admin::comments::update);
                route.patch("/users/{id}", admin::users::update);
                route.get("/buyers", admin::buyers::index);
            });
        });

        route.fallback(async || laravel::abort(404));
    });
}
