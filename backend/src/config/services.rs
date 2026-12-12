use laravel::config::Section;

/// Cloudflare Turnstile, which keeps scripts from posting. Without a secret nothing is
/// checked, so local work and tests need no keys.
#[derive(Debug, Clone, Section)]
pub struct TurnstileConfig {
    #[env("TURNSTILE_SECRET", default = "")]
    pub secret: String,
}
