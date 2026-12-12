//! Trying the discussion on a laptop, where GitHub can't send anyone back: sign in as any
//! account by its username. Only when APP_ENV is local; anywhere else it doesn't exist (404).

use laravel::auth::Auth;
use laravel::prelude::*;

use crate::models::User;

#[laravel::query]
pub struct Back {
    back: Option<String>,
}

pub async fn sign_in(Params(nickname): Params<String>, auth: Auth<User>, Query(query): Query<Back>) -> laravel::Result<Redirect> {
    laravel::abort_unless(laravel::config().app.env.is_local(), 404)?;
    let user = User::query().filter(User::nickname.eq(&nickname)).first_or_fail().await?;
    auth.login(&user).await?;
    let back = query.back.filter(|back| back.starts_with('/') && !back.starts_with("//")).unwrap_or_else(|| "/templates/".to_owned());
    Ok(Redirect::to(back))
}
