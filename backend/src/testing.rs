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
            // Claiming a repository: two Midone items with a repository each, and keys so
            // nothing is skipped. Every request to Envato and GitHub is faked in the tests.
            ("ENVATO_ITEM_REPOS", "26366820:midone-ui-dev/midone-html, 999001:midone-ui-dev/midone-laravel"),
            ("ENVATO_PERSONAL_TOKEN", "test-personal-token"),
            ("ENVATO_CLIENT_ID", "test-client"),
            ("ENVATO_CLIENT_SECRET", "test-secret"),
            ("APP_URL", "https://midone-ui.test"),
            ("BUYER_REPO_TOKEN", "test-repo-token"),
            // The Pro files: a small copy in tests/fixtures/pro, opened by a faked Polar.
            ("PRO_DIR", concat!(env!("CARGO_MANIFEST_DIR"), "/tests/fixtures/pro")),
            ("PRO_BENEFIT_IDS", "test-benefit,test-team"),
        ])
        .refresh_database()
}
