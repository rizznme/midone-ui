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

/// The claim page on a laptop, where Envato can't send anyone back: be an Envato buyer with
/// one sample Midone purchase. Only when APP_ENV is local.
pub async fn envato(Params(username): Params<String>, session: Session) -> laravel::Result<Redirect> {
    use crate::models::{EnvatoBuyer, EnvatoPurchase};
    use laravel::model::create;

    laravel::abort_unless(laravel::config().app.env.is_local(), 404)?;
    let buyer = match EnvatoBuyer::first_where(EnvatoBuyer::username.eq(&username)).await? {
        Some(buyer) => buyer,
        None => {
            let buyer = create!(EnvatoBuyer {
                username: &username,
                email: format!("{username}@example.com"),
                first_name: "Sample",
                surname: "Buyer",
                country: "Indonesia",
            })
            .await?;
            create!(EnvatoPurchase {
                code: format!("00000000-0000-0000-0000-{:012}", buyer.id),
                envato_buyer_id: buyer.id,
                item_id: 26366820,
                item_name: "Midone - HTML Admin Dashboard Template",
                license: "Regular License",
                sold_at: "2025-06-01T10:00:00+10:00",
                status: "valid",
            })
            .await?;
            buyer
        }
    };
    session.put("envato_buyer", buyer.id);
    Ok(Redirect::to("/templates/claim/"))
}
