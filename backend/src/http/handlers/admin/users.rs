use laravel::auth::Auth;
use laravel::model::update;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::http::handlers::admin::comments::author;
use crate::models::{Comment, User};

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateUser {
    #[validate(required)]
    banned: bool,
}

/// Ban someone (their comments are hidden and they can't post), or let them back.
pub async fn update(
    Params(id): Params<u64>,
    auth: Auth<User>,
    Valid(input): Valid<UpdateUser>,
) -> laravel::Result<Json<Value>> {
    let me = author(&auth).await?;
    laravel::abort_if(id == me.id, 422)?;
    let mut user = User::find_or_fail(id).await?;
    update!(user { banned: input.banned }).await?;
    if input.banned {
        update!(Comment::query().filter(Comment::user_id.eq(user.id) & Comment::status.ne("hidden")) {
            status: "hidden"
        })
        .await?;
    }
    Ok(Json(json!({ "id": user.id, "banned": user.banned })))
}
