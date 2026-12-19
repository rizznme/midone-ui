use laravel::console::{Console, command};
use laravel::model::update;
use laravel::time::Timestamp;

use crate::envato::{self, Check};
use crate::github;
use crate::http::handlers::admin::buyers::buyers;
use crate::models::{EnvatoPurchase, User};

/// Checks every claimed ThemeForest purchase with Envato, and takes an item's repository back
/// from a GitHub account once no valid purchase of that item is left. Run daily by cron.
///
/// A refunded purchase is one Envato no longer knows. An outage can look the same, so when
/// many codes fail at once nothing is taken back and the command fails instead.
#[command("envato:check")]
pub async fn check(
    /// Only report what would change.
    #[arg(long)]
    dry_run: bool,
    console: &mut Console,
) -> laravel::Result<u8> {
    let purchases = EnvatoPurchase::query()
        .filter(EnvatoPurchase::status.eq("valid") & EnvatoPurchase::user_id.is_not_null())
        .get()
        .await?;
    let mut unknown = Vec::new();
    let mut unavailable = 0;
    for purchase in &purchases {
        match envato::check(&purchase.code).await {
            Check::Valid(_) | Check::OtherItem => {
                if !dry_run {
                    let mut purchase = purchase.clone();
                    update!(purchase { checked_at: Some(Timestamp::now()) }).await?;
                }
            }
            Check::Unknown => unknown.push(purchase.clone()),
            Check::Unavailable => unavailable += 1,
        }
    }
    console.info(format!(
        "{} purchases checked: {} no longer known to Envato, {} could not be checked.",
        purchases.len(),
        unknown.len(),
        unavailable
    ));
    if unavailable > 0 && unknown.is_empty() && unavailable == purchases.len() {
        console.error("Envato could not be asked at all. Is ENVATO_PERSONAL_TOKEN set?");
        return Ok(1);
    }
    if unknown.len() > 3 && unknown.len() * 5 > purchases.len() {
        console.error("Too many codes failed at once; that looks like Envato, not refunds. Nothing was taken back.");
        return Ok(1);
    }

    for mut purchase in unknown {
        let Some(user_id) = purchase.user_id else { continue };
        let Some(mut user) = User::find(user_id).await? else { continue };
        console.warn(format!("{} ({}) for @{}: refunded", purchase.item_name, purchase.masked_code(), user.nickname));
        if dry_run {
            continue;
        }
        update!(purchase { status: "refunded", revoked_at: Some(Timestamp::now()) }).await?;
        let left = EnvatoPurchase::query()
            .filter(EnvatoPurchase::user_id.eq(user_id) & EnvatoPurchase::status.eq("valid"))
            .get()
            .await?;
        // Another valid purchase can open the same repository (bought twice); then it stays.
        if let Some(repo) = envato::repo_for(purchase.item_id) {
            if !left.iter().any(|other| envato::repo_for(other.item_id).as_deref() == Some(repo.as_str())) {
                github::revoke(&repo, &user.nickname).await?;
                console.warn(format!("@{} no longer has {repo}.", user.nickname));
            }
        }
        if left.is_empty() {
            update!(user { buyer: false }).await?;
        }
    }
    Ok(0)
}

/// The ThemeForest buyers who claimed the repository, as CSV: one row per purchase.
#[command("envato:buyers")]
pub async fn export(console: &mut Console) -> laravel::Result<u8> {
    let cell = |value: &serde_json::Value| {
        let text = match value {
            serde_json::Value::Null => String::new(),
            serde_json::Value::String(text) => text.clone(),
            other => other.to_string(),
        };
        format!("\"{}\"", text.replace('"', "\"\""))
    };
    console.line("envato_username,email,first_name,surname,country,github,github_email,item,license,sold_at,supported_until,status,invited_at");
    for buyer in buyers().await? {
        let purchases = buyer["purchases"].as_array().cloned().unwrap_or_default();
        for purchase in purchases {
            let row = [
                cell(&buyer["username"]),
                cell(&buyer["email"]),
                cell(&buyer["first_name"]),
                cell(&buyer["surname"]),
                cell(&buyer["country"]),
                cell(&buyer["github"]),
                cell(&buyer["github_email"]),
                cell(&purchase["item"]),
                cell(&purchase["license"]),
                cell(&purchase["sold_at"]),
                cell(&purchase["supported_until"]),
                cell(&purchase["status"]),
                cell(&purchase["invited_at"]),
            ];
            console.line(row.join(","));
        }
    }
    Ok(0)
}
