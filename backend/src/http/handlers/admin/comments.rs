//! Moderating the discussions. Only for the author (Left4code).

use laravel::auth::Auth;
use laravel::model::update;
use laravel::prelude::*;
use laravel::validation::InvalidInput;
use serde_json::{Value, json};

use crate::http::handlers::comments::item;
use crate::models::{Comment, User};

pub async fn author(auth: &Auth<User>) -> laravel::Result<User> {
    let user = auth.user().await?.ok_or_else(|| laravel::abort(401))?;
    laravel::abort_unless(user.is_author(), 403)?;
    Ok(user)
}

#[laravel::query]
pub struct Filter {
    /// pending (the default), visible, hidden or all.
    status: Option<String>,
}

/// The comments to look at, newest first, waiting ones by default, with the template
/// each is on.
pub async fn index(auth: Auth<User>, Query(filter): Query<Filter>) -> laravel::Result<Json<Value>> {
    let viewer = author(&auth).await?;
    let status = filter.status.unwrap_or_else(|| "pending".to_owned());
    let mut query = Comment::query().order_by(Comment::created_at.desc()).limit(200);
    if status != "all" {
        query = query.filter(Comment::status.eq(&status));
    }
    let comments = query.get().await?;
    let users = User::query()
        .filter(User::id.is_in(comments.iter().map(|comment| comment.user_id)))
        .get()
        .await?;
    let items: Vec<Value> = comments
        .iter()
        .map(|comment| {
            let mut value = item(comment, &users, Some(&viewer));
            value["template"] = json!(comment.template);
            if let Some(user) = users.iter().find(|user| user.id == comment.user_id) {
                value["user"]["banned"] = json!(user.banned);
                value["user"]["trusted"] = json!(user.trusted);
            }
            value
        })
        .collect();
    let pending = Comment::query().filter(Comment::status.eq("pending")).count().await?;
    Ok(Json(json!({ "pending": pending, "items": items })))
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateComment {
    /// visible (approve) or hidden.
    #[validate(required)]
    status: String,
}

/// Approve or hide a comment. Approving someone's comment trusts them, so their next
/// ones show without waiting.
pub async fn update(
    Params(id): Params<u64>,
    auth: Auth<User>,
    Valid(input): Valid<UpdateComment>,
) -> laravel::Result<Json<Value>> {
    author(&auth).await?;
    if !["visible", "hidden"].contains(&input.status.as_str()) {
        let mut errors = InvalidInput::new();
        errors.add("status".to_owned(), "It is either visible or hidden.");
        return Err(errors.into());
    }
    let mut comment = Comment::find_or_fail(id).await?;
    update!(comment { status: &input.status }).await?;
    if input.status == "visible"
        && let Some(mut user) = User::find(comment.user_id).await?
        && !user.trusted
    {
        update!(user { trusted: true }).await?;
    }
    Ok(Json(json!({ "id": comment.id, "status": comment.status })))
}
