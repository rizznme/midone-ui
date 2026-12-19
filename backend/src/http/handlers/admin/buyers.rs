//! Left4code's ThemeForest buyers who claimed the repository: who they are on Envato, what
//! they bought, and the GitHub account it opened. Only for the author.

use laravel::auth::Auth;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::http::handlers::admin::comments::author;
use crate::models::{EnvatoBuyer, EnvatoPurchase, User};

/// Every buyer, newest first, with their purchases.
pub async fn index(auth: Auth<User>) -> laravel::Result<Json<Value>> {
    author(&auth).await?;
    Ok(Json(json!({ "items": buyers().await? })))
}

pub async fn buyers() -> laravel::Result<Vec<Value>> {
    let buyers = EnvatoBuyer::query().order_by(EnvatoBuyer::created_at.desc()).get().await?;
    let purchases = EnvatoPurchase::query()
        .filter(EnvatoPurchase::envato_buyer_id.is_in(buyers.iter().map(|buyer| buyer.id)))
        .get()
        .await?;
    let users = User::query()
        .filter(User::id.is_in(buyers.iter().filter_map(|buyer| buyer.user_id)))
        .get()
        .await?;
    Ok(buyers
        .iter()
        .map(|buyer| {
            let github = buyer.user_id.and_then(|id| users.iter().find(|user| user.id == id));
            json!({
                "id": buyer.id,
                "username": buyer.username,
                "email": buyer.email,
                "first_name": buyer.first_name,
                "surname": buyer.surname,
                "country": buyer.country,
                "github": github.map(|user| user.nickname.clone()),
                "github_email": github.map(|user| user.email.clone()),
                "created_at": buyer.created_at.to_string(),
                "purchases": purchases.iter().filter(|p| p.envato_buyer_id == buyer.id).map(|p| json!({
                    "item": p.item_name,
                    "item_id": p.item_id,
                    "license": p.license,
                    "sold_at": p.sold_at,
                    "supported_until": p.supported_until,
                    "status": p.status,
                    "invited_at": p.invited_at.map(|t| t.to_string()),
                })).collect::<Vec<_>>(),
            })
        })
        .collect())
}
