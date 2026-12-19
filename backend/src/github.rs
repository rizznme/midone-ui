//! Inviting a buyer's GitHub account to the private repository, and taking it back.

use laravel::http::client;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::config::RepoConfig;

fn config() -> RepoConfig {
    laravel::config().section::<RepoConfig>().clone()
}

fn request(pending: client::PendingRequest, token: &str) -> client::PendingRequest {
    pending
        .token(token)
        .header("Accept", "application/vnd.github+json")
        .header("X-GitHub-Api-Version", "2022-11-28")
        .header("User-Agent", "midone-ui")
        .timeout(10.seconds())
}

/// Whether the repository can be shared at all (a token is set).
pub fn configured() -> bool {
    !config().token.is_empty()
}

/// Invites the account to read the repository. GitHub emails the invitation; an account that
/// already has access is left as it is.
pub async fn invite(login: &str) -> laravel::Result<()> {
    let RepoConfig { repo, token } = config();
    request(client::put(format!("https://api.github.com/repos/{repo}/collaborators/{login}")), &token)
        .json(json!({ "permission": "pull" }))
        .ensure_successful()
        .await?;
    Ok(())
}

/// Takes access back: as a collaborator, and an invitation not yet accepted.
pub async fn revoke(login: &str) -> laravel::Result<()> {
    let RepoConfig { repo, token } = config();
    let removed = request(client::delete(format!("https://api.github.com/repos/{repo}/collaborators/{login}")), &token).await?;
    // 204 removed, 404 was not one: both fine.
    laravel::abort_if(removed.server_error(), 502)?;

    let invitations: Value = request(client::get(format!("https://api.github.com/repos/{repo}/invitations")), &token)
        .query([("per_page", "100")])
        .ensure_successful()
        .await?
        .json()?;
    for invitation in invitations.as_array().into_iter().flatten() {
        let invitee = invitation["invitee"]["login"].as_str().unwrap_or_default();
        if invitee.eq_ignore_ascii_case(login) {
            if let Some(id) = invitation["id"].as_u64() {
                request(client::delete(format!("https://api.github.com/repos/{repo}/invitations/{id}")), &token)
                    .await?;
            }
        }
    }
    Ok(())
}
