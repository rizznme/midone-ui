use laravel::auth::Auth;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::models::User;

/// What a page shows of the person signed in. `nickname` is their GitHub username, empty for
/// an account made with Google or an email code; `github` says which.
pub fn viewer(user: &User) -> Value {
    json!({
        "id": user.id,
        "name": user.name,
        "nickname": user.nickname,
        "avatar": user.avatar,
        "github": user.is_github(),
        "author": user.is_author(),
        "banned": user.banned,
    })
}

/// Who is signed in, if anyone, with their own address (shown to them only, in the top menu),
/// and the ways in this server offers (a provider without its keys is left off the sign-in
/// page). Also how a page gets its CSRF cookie before posting.
pub async fn show(auth: Auth<User>) -> laravel::Result<Json<Value>> {
    let user = auth.user().await?;
    let social = &laravel::config().social;
    Ok(Json(json!({
        "user": user.as_ref().map(|user| {
            let mut me = viewer(user);
            me["email"] = json!(user.email);
            me
        }),
        "providers": {
            "github": social.client("github").is_some(),
            "google": social.client("google").is_some(),
            "email": crate::http::handlers::email_login::available(),
        },
    })))
}

pub async fn destroy(auth: Auth<User>) -> laravel::Result<Json<Value>> {
    auth.logout().await?;
    Ok(Json(json!({ "user": null })))
}
