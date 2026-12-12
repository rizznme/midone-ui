//! Signing in with GitHub: the only way in. Name, username and avatar come from
//! GitHub; there is no form and no password.

use laravel::auth::Auth;
use laravel::auth::social::{self, Provider};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::User;

#[laravel::query]
pub struct Back {
    /// The page to come back to, such as /templates/vue/discussion/.
    back: Option<String>,
}

/// Only a path on this site, so the link can't be used to send people elsewhere.
fn safe(back: Option<String>) -> String {
    back.filter(|back| back.starts_with('/') && !back.starts_with("//") && !back.contains('\\'))
        .unwrap_or_else(|| "/templates/".to_owned())
}

pub async fn redirect(session: Session, Query(query): Query<Back>) -> laravel::Result<Redirect> {
    session.put("back", safe(query.back));
    social::redirect(Provider::GITHUB)
}

pub async fn callback(auth: Auth<User>, session: Session) -> laravel::Result<Redirect> {
    let back = safe(session.pull("back"));
    let profile = match social::user(Provider::GITHUB).await {
        Ok(profile) => profile,
        Err(social::Error::Denied) => return Ok(Redirect::to(back)),
        Err(error) => return Err(error.into()),
    };

    let nickname = profile.nickname.clone().unwrap_or_else(|| profile.id.clone());
    let name = profile
        .name
        .clone()
        .filter(|name| !name.trim().is_empty())
        .unwrap_or_else(|| nickname.clone());
    let email = profile
        .verified_email()
        .map(|email| email.to_string())
        .unwrap_or_default();

    // By GitHub's ID, which stays the same when someone renames their account.
    let found = User::first_where(User::provider.eq(&profile.provider) & User::provider_id.eq(&profile.id)).await?;
    let user = match found {
        Some(mut user) => {
            update!(user {
                name: &name,
                nickname: &nickname,
                avatar: &profile.avatar,
                email: &email
            })
            .await?;
            user
        }
        None => {
            create!(User {
                name: &name,
                nickname: &nickname,
                avatar: &profile.avatar,
                email: &email,
                provider: &profile.provider,
                provider_id: &profile.id,
                role: "member",
                trusted: false,
                banned: false,
                buyer: false,
            })
            .await?
        }
    };

    auth.login(&user).remember(true).await?;
    Ok(Redirect::to(back))
}
