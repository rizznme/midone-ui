//! Signing in with GitHub or Google: name and avatar come from the provider; there is no
//! form and no password. A code sent by email (email_login.rs) is the third way in.
//!
//! One person has one account: an address the provider has verified signs in to the account
//! that already has it, whichever way it was made. GitHub is the one that matters beyond
//! signing in (the claim page invites the GitHub account to a repository), so an account that
//! first signs in with GitHub takes on that GitHub account, and only GitHub sets `nickname`.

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
pub fn safe(back: Option<String>) -> String {
    back.filter(|back| back.starts_with('/') && !back.starts_with("//") && !back.contains('\\'))
        .unwrap_or_else(|| "/".to_owned())
}

pub async fn github_redirect(session: Session, query: Query<Back>) -> laravel::Result<Redirect> {
    redirect(session, query, Provider::GITHUB)
}

pub async fn github_callback(auth: Auth<User>, session: Session) -> laravel::Result<Redirect> {
    callback(auth, session, Provider::GITHUB).await
}

pub async fn google_redirect(session: Session, query: Query<Back>) -> laravel::Result<Redirect> {
    redirect(session, query, Provider::GOOGLE)
}

pub async fn google_callback(auth: Auth<User>, session: Session) -> laravel::Result<Redirect> {
    callback(auth, session, Provider::GOOGLE).await
}

fn redirect(session: Session, Query(query): Query<Back>, provider: Provider) -> laravel::Result<Redirect> {
    session.put("back", safe(query.back));
    social::redirect(provider)
}

async fn callback(auth: Auth<User>, session: Session, provider: Provider) -> laravel::Result<Redirect> {
    let back = safe(session.pull("back"));
    let profile = match social::user(provider.clone()).await {
        Ok(profile) => profile,
        Err(social::Error::Denied) => return Ok(Redirect::to(back)),
        Err(error) => return Err(error.into()),
    };
    let github = provider.as_str() == Provider::GITHUB.as_str();

    // GitHub's username is the person's handle (@nickname); Google has none.
    let nickname = if github { profile.nickname.clone().unwrap_or_else(|| profile.id.clone()) } else { String::new() };
    let name = profile
        .name
        .clone()
        .filter(|name| !name.trim().is_empty())
        .unwrap_or_else(|| if nickname.is_empty() { "Member".to_owned() } else { nickname.clone() });
    let email = profile
        .verified_email()
        .map(|email| email.trim().to_lowercase())
        .unwrap_or_default();

    // By the provider's ID first, which stays the same when someone renames their account.
    let user = match User::first_where(User::provider.eq(&profile.provider) & User::provider_id.eq(&profile.id)).await? {
        Some(mut user) => {
            update!(user { name: &name, avatar: &profile.avatar }).await?;
            if github {
                update!(user { nickname: &nickname }).await?;
            }
            if !email.is_empty() {
                update!(user { email: &email }).await?;
            }
            user
        }
        None => match User::with_email(&email).await? {
            // The same person, who came in another way before.
            Some(mut user) => {
                if github && !user.is_github() {
                    update!(user {
                        nickname: &nickname,
                        provider: &profile.provider,
                        provider_id: &profile.id
                    })
                    .await?;
                }
                if user.avatar.is_none() {
                    update!(user { avatar: &profile.avatar }).await?;
                }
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
        },
    };

    auth.login(&user).remember(true).await?;
    Ok(Redirect::to(back))
}
