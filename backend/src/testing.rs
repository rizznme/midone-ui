use laravel::Application;
use laravel::foundation::ApplicationBuilder;

/// Create a fresh application for tests, reading `.env.testing` or `.env` with the overrides below.
pub fn create() -> Application {
    configure().create()
}

pub fn configure() -> ApplicationBuilder {
    crate::configure()
        .for_testing(env!("CARGO_MANIFEST_DIR"))
        .with_envs([
            ("APP_ENV", "testing"),
            ("APP_DEBUG", "true"),
            ("CACHE_STORE", "memory"),
            ("OTEL_SDK_DISABLED", "true"),
            ("QUEUE_CONNECTION", "sync"),
            ("SESSION_DRIVER", "memory"),
            // Claiming the repository: two Midone items, and keys so nothing is skipped. Every
            // request to Envato and GitHub is faked in the tests.
            ("ENVATO_ITEM_IDS", "26366820, 999001"),
            ("ENVATO_PERSONAL_TOKEN", "test-personal-token"),
            ("BUYER_REPO", "midone-ui-dev/midone-templates"),
            ("BUYER_REPO_TOKEN", "test-repo-token"),
        ])
        .refresh_database()
}
