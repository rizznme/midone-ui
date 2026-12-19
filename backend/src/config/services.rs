use laravel::config::Section;

/// Cloudflare Turnstile, which keeps scripts from posting. Without a secret nothing is
/// checked, so local work and tests need no keys.
#[derive(Debug, Clone, Section)]
pub struct TurnstileConfig {
    #[env("TURNSTILE_SECRET", default = "")]
    pub secret: String,
}

/// Envato (ThemeForest): which repository each item's buyers get, and the author's personal
/// token for checking purchase codes. "Login with Envato" itself is the social provider
/// `envato`, with ENVATO_CLIENT_ID and ENVATO_CLIENT_SECRET.
#[derive(Debug, Clone, Section)]
pub struct EnvatoConfig {
    /// `item_id:owner/repo`, comma-separated: a buyer of the item gets that repository and no
    /// other, as their license says. Items not listed open nothing.
    #[env("ENVATO_ITEM_REPOS", default = "")]
    pub item_repos: String,
    /// A personal token (build.envato.com) with "View your items' sales history" and "Verify
    /// purchases of your items". Empty: purchase codes can't be checked.
    #[env("ENVATO_PERSONAL_TOKEN", default = "")]
    pub personal_token: String,
    /// Read here only to tell the claim page whether "Login with Envato" is set up.
    #[env("ENVATO_CLIENT_ID", default = "")]
    pub client_id: String,
}

impl EnvatoConfig {
    /// Each item with its repository.
    pub fn repos(&self) -> Vec<(u64, String)> {
        self.item_repos
            .split(',')
            .filter_map(|pair| {
                let (item, repo) = pair.split_once(':')?;
                let repo = repo.trim();
                (repo.contains('/')).then(|| Some((item.trim().parse().ok()?, repo.to_owned())))?
            })
            .collect()
    }

    pub fn items(&self) -> Vec<u64> {
        self.repos().into_iter().map(|(item, _)| item).collect()
    }

    pub fn repo_for(&self, item: i64) -> Option<String> {
        let item = u64::try_from(item).ok()?;
        self.repos().into_iter().find(|(id, _)| *id == item).map(|(_, repo)| repo)
    }
}

/// A token that may invite buyers to the items' repositories: a fine-grained token for those
/// repositories with "Administration: read and write". Empty: the claim page says
/// invitations open soon.
#[derive(Debug, Clone, Section)]
pub struct RepoConfig {
    #[env("BUYER_REPO_TOKEN", default = "")]
    pub token: String,
}
