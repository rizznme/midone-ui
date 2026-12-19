use laravel::Application;
use laravel::foundation::ApplicationBuilder;
use laravel::model;

use crate::models::User;
use crate::routes;

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_schema(laravel::db::schema!("database/schema"))
        .with_services(|app| {
            app.social().extend("envato", |_config| crate::envato::Envato);
        })
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        // In production nginx on the same machine passes every request on, so without
        // this every visitor would be 127.0.0.1 and share one posting limit.
        .with_middleware(|middleware, _| {
            middleware.trust_proxies(["127.0.0.1", "::1"]);
        })
        .with_routing(|routing, _| {
            routing.web(routes::web::routes).health("/up");
        })
}

pub fn create() -> Application {
    configure().create()
}
