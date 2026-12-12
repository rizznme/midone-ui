use laravel::auth::Auth;
use laravel::http::{Created, NoContent};
use laravel::model::create;
use laravel::prelude::*;
use laravel::validation::{InvalidInput, ValidRequest};
use serde_json::{Value, json};

use crate::models::{Comment, TEMPLATES, User};
use crate::turnstile;

/// A comment as the page shows it, with who wrote it.
pub fn item(comment: &Comment, users: &[User], viewer: Option<&User>) -> Value {
    let user = users.iter().find(|user| user.id == comment.user_id);
    json!({
        "id": comment.id,
        "parent_id": comment.parent_id,
        "body": comment.body,
        "status": comment.status,
        "created_at": comment.created_at.to_string(),
        "mine": viewer.is_some_and(|viewer| viewer.id == comment.user_id),
        "user": user.map(|user| json!({
            "id": user.id,
            "name": user.name,
            "nickname": user.nickname,
            "avatar": user.avatar,
            "author": user.is_author(),
            "buyer": user.buyer,
        })),
    })
}

fn known(template: &str) -> laravel::Result<()> {
    laravel::abort_unless(TEMPLATES.contains(&template), 404)
}

/// A template's discussion: comments newest first, each with its replies oldest first.
/// Everyone sees what is visible; the person signed in also sees their own comments
/// waiting for review, marked as such.
pub async fn index(Params(template): Params<String>, auth: Auth<User>) -> laravel::Result<Json<Value>> {
    known(&template)?;
    let viewer = auth.user().await?;
    let shown = match &viewer {
        Some(viewer) => {
            Comment::status.eq("visible") | (Comment::status.eq("pending") & Comment::user_id.eq(viewer.id))
        }
        None => Comment::status.eq("visible"),
    };
    let comments = Comment::query()
        .filter(Comment::template.eq(&template) & shown)
        .order_by(Comment::created_at)
        .get()
        .await?;
    let users = User::query()
        .filter(User::id.is_in(comments.iter().map(|comment| comment.user_id)))
        .get()
        .await?;

    let reply_items = |parent: u64| -> Vec<Value> {
        comments
            .iter()
            .filter(|comment| comment.parent_id == Some(parent))
            .map(|comment| item(comment, &users, viewer.as_ref()))
            .collect()
    };
    let items: Vec<Value> = comments
        .iter()
        .rev()
        .filter(|comment| comment.parent_id.is_none())
        .map(|comment| {
            let mut value = item(comment, &users, viewer.as_ref());
            value["replies"] = Value::Array(reply_items(comment.id));
            value
        })
        .collect();
    let count = comments.iter().filter(|comment| comment.status == "visible").count();

    Ok(Json(json!({ "count": count, "items": items })))
}

/// Signed in is checked by the route (Authenticate); banned is checked in `store`.
#[laravel::input]
#[validate(anyone)]
pub struct StoreComment {
    #[validate(required, max_length(3000))]
    body: String,
    /// The comment this answers, for a reply.
    parent_id: Option<u64>,
    /// Cloudflare Turnstile's token from the page.
    turnstile: Option<String>,
}

/// A first comment waits for review; after one is approved, the person's comments
/// show right away. Replies go one level deep, under a visible comment.
pub async fn store(
    Params(template): Params<String>,
    auth: Auth<User>,
    input: ValidRequest<StoreComment>,
) -> laravel::Result<Created<Value>> {
    known(&template)?;
    let user = auth.user().await?.ok_or_else(|| laravel::abort(401))?;
    laravel::abort_if(user.banned, 403)?;

    let ip = input.request().ip().to_string();
    if !turnstile::passed(input.turnstile.as_deref(), &ip).await {
        let mut errors = InvalidInput::new();
        errors.add(
            "turnstile".to_owned(),
            "Please confirm you are not a robot, then post again.",
        );
        return Err(errors.into());
    }
    if let Some(parent_id) = input.parent_id {
        let parent = Comment::find(parent_id).await?;
        let fits = parent.is_some_and(|parent| {
            parent.template == template && parent.parent_id.is_none() && parent.status == "visible"
        });
        if !fits {
            let mut errors = InvalidInput::new();
            errors.add("parent_id".to_owned(), "That comment can't be replied to.");
            return Err(errors.into());
        }
    }

    let body = input.body.trim();
    if body.is_empty() {
        let mut errors = InvalidInput::new();
        errors.add("body".to_owned(), "Write something first.");
        return Err(errors.into());
    }
    let status = if user.trusted || user.is_author() {
        "visible"
    } else {
        "pending"
    };
    let comment = create!(Comment {
        template: &template,
        user_id: user.id,
        parent_id: input.parent_id,
        body,
        status,
    })
    .await?;

    Ok(Created(item(&comment, std::slice::from_ref(&user), Some(&user))))
}

/// People take back their own comments; the author may remove anyone's. A comment
/// goes with its replies.
pub async fn destroy(Params(id): Params<u64>, auth: Auth<User>) -> laravel::Result<NoContent> {
    let user = auth.user().await?.ok_or_else(|| laravel::abort(401))?;
    let comment = Comment::find_or_fail(id).await?;
    laravel::abort_unless(comment.user_id == user.id || user.is_author(), 403)?;
    comment.delete().await?;
    Ok(NoContent)
}
