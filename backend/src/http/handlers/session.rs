use laravel::auth::Auth;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::models::User;

/// What a page shows of the person signed in.
pub fn viewer(user: &User) -> Value {
    json!({
        "id": user.id,
        "name": user.name,
        "nickname": user.nickname,
        "avatar": user.avatar,
        "author": user.is_author(),
        "banned": user.banned,
    })
}

/// Who is signed in, if anyone. Also how a page gets its CSRF cookie before posting.
pub async fn show(auth: Auth<User>) -> laravel::Result<Json<Value>> {
    let user = auth.user().await?;
    Ok(Json(json!({ "user": user.as_ref().map(viewer) })))
}

pub async fn destroy(auth: Auth<User>) -> laravel::Result<Json<Value>> {
    auth.logout().await?;
    Ok(Json(json!({ "user": null })))
}
