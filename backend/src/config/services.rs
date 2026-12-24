use laravel::config::Section;

/// Cloudflare Turnstile, which keeps scripts from posting. Without a secret nothing is
/// checked, so local work and tests need no keys.
#[derive(Debug, Clone, Section)]
pub struct TurnstileConfig {
    #[env("TURNSTILE_SECRET", default = "")]
    pub secret: String,
}

/// Envato (ThemeForest): which repository each item's buyers get, the author's personal token
/// for checking purchase codes, and the app for "Login with Envato".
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
    /// The app registered at build.envato.com (its "OAuth client ID") and its secret. Without
    /// the ID the claim page offers the purchase code only.
    #[env("ENVATO_CLIENT_ID", default = "")]
    pub client_id: String,
    #[env("ENVATO_CLIENT_SECRET", default = "")]
    pub client_secret: String,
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

/// The Pro templates for a buyer's CLI and AI agent (handlers/pro.rs): the Polar organization and
/// the license-key benefit every Midone plan carries, and where the copy of the templates is.
#[derive(Debug, Clone, Section)]
pub struct ProConfig {
    #[env("POLAR_ORGANIZATION_ID", default = "28d087c5-63f9-4cc4-bc59-3c0e59fd87ee")]
    pub organization_id: String,
    /// The license-key benefits that open the files, comma-separated: "Pro key for the Midone CLI
    /// and AI agents" (3 devices) and "Team key for the Midone CLI and AI agents" (10 seats). Empty:
    /// no key opens anything.
    #[env("PRO_BENEFIT_IDS", default = "24107c6c-63b6-4b4c-a2d6-216f8c6b0593,e5f8b146-5bb7-4050-a34d-7a6b136088ba")]
    pub benefit_ids: String,
    #[env("PRO_DIR", default = "storage/pro")]
    pub dir: String,
}
