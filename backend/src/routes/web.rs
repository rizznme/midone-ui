use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use laravel::prelude::*;
use laravel::rate_limit::Limit;

use crate::http::handlers::{admin, comments, dev, session, social};

/// Everything is in the `web` group, for the session cookie and the CSRF check: the
/// site's discussion signs people in and posts as them. Under /api like Cosmic's, so
/// nginx and the site's dev server forward one prefix.
pub fn routes(route: &mut Router) {
    route.get("/auth/github/redirect", social::redirect);
    route.get("/auth/github/callback", social::callback);
    // Local only (APP_ENV=local): sign in as anyone, to try the discussion without GitHub.
    route.get("/auth/dev/{nickname}", dev::sign_in);

    route.prefix("/api").group(|route| {
        route.get("/session", session::show);
        route.delete("/session", session::destroy);

        route.get("/templates/{template}/comments", comments::index);

        route.middleware(Authenticate).group(|route| {
            // A person writes a few comments a day; more from one address is a script.
            route
                .post("/templates/{template}/comments", comments::store)
                .middleware(Throttle::per_minute(5).bucket("comments").and(Limit::per_day(50)));
            route.delete("/comments/{id}", comments::destroy);

            route.prefix("/admin").group(|route| {
                route.get("/comments", admin::comments::index);
                route.patch("/comments/{id}", admin::comments::update);
                route.patch("/users/{id}", admin::users::update);
            });
        });

        route.fallback(async || laravel::abort(404));
    });
}
