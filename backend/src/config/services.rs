use laravel::config::Section;

/// Cloudflare Turnstile, which keeps scripts from posting. Without a secret nothing is
/// checked, so local work and tests need no keys.
#[derive(Debug, Clone, Section)]
pub struct TurnstileConfig {
    #[env("TURNSTILE_SECRET", default = "")]
    pub secret: String,
}

/// Envato (ThemeForest): which items give access to the repository, and the author's
/// personal token for checking purchase codes. "Login with Envato" itself is the social
/// provider `envato`, with ENVATO_CLIENT_ID and ENVATO_CLIENT_SECRET.
#[derive(Debug, Clone, Section)]
pub struct EnvatoConfig {
    /// The ThemeForest item IDs whose buyers are invited, comma-separated.
    #[env("ENVATO_ITEM_IDS", default = "")]
    pub item_ids: String,
    /// A personal token (build.envato.com) with "View your items' sales history" and "Verify
    /// purchases of your items". Empty: purchase codes can't be checked.
    #[env("ENVATO_PERSONAL_TOKEN", default = "")]
    pub personal_token: String,
    /// Read here only to tell the claim page whether "Login with Envato" is set up.
    #[env("ENVATO_CLIENT_ID", default = "")]
    pub client_id: String,
}

impl EnvatoConfig {
    pub fn items(&self) -> Vec<u64> {
        self.item_ids
            .split(',')
            .filter_map(|id| id.trim().parse().ok())
            .collect()
    }
}

/// The private repository buyers are invited to, and a token that may invite them: a
/// fine-grained token for that repository with "Administration: read and write".
#[derive(Debug, Clone, Section)]
pub struct RepoConfig {
    #[env("BUYER_REPO", default = "midone-ui-dev/midone-templates")]
    pub repo: String,
    #[env("BUYER_REPO_TOKEN", default = "")]
    pub token: String,
}
