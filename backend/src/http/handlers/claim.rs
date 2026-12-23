//! ThemeForest buyers claiming the private GitHub repository of the item they bought: they
//! show the purchase (Login with Envato, or a purchase code), sign in with GitHub, and that
//! account is invited to the item's repository (ENVATO_ITEM_REPOS), the same files as the
//! item's download and nothing more. The claim page (/templates/claim/) drives it; the live
//! demo links there.
//!
//! The Envato side is kept in the session (`envato_buyer`) until GitHub is connected, so the
//! two sign-ins can happen in either order. One purchase code opens the repository for one
//! GitHub account.

use laravel::auth::Auth;
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::time::Timestamp;
use laravel::validation::{InvalidInput, ValidRequest};
use serde_json::{Value, json};

use crate::config::EnvatoConfig;
use crate::envato::{self, Check, Sale};
use crate::github;
use crate::models::{EnvatoBuyer, EnvatoPurchase, User};

const SESSION_KEY: &str = "envato_buyer";
const PAGE: &str = "/templates/claim/";

#[laravel::query]
pub struct Back {
    back: Option<String>,
}

/// Only a path on this site, so the link can't be used to send people elsewhere.
fn safe(back: Option<String>) -> String {
    back.filter(|back| back.starts_with('/') && !back.starts_with("//") && !back.contains('\\'))
        .unwrap_or_else(|| PAGE.to_owned())
}

/// Off to Envato, with a random state the callback must bring back.
pub async fn redirect(session: Session, Query(query): Query<Back>) -> laravel::Result<Redirect> {
    let state = laravel::str::random(40);
    let Some(url) = envato::authorize_url(&state) else {
        return Err(laravel::abort(404));
    };
    session.put("envato_back", safe(query.back));
    session.put("envato_state", &state);
    Ok(Redirect::to(url))
}

#[laravel::query]
pub struct Callback {
    code: Option<String>,
    state: Option<String>,
    error: Option<String>,
}

/// Back from Envato: keep who they are and every purchase of an item that counts.
pub async fn callback(session: Session, Query(query): Query<Callback>) -> laravel::Result<Redirect> {
    let back = safe(session.pull("envato_back"));
    let expected: Option<String> = session.pull("envato_state");
    if query.error.as_deref() == Some("access_denied") {
        return Ok(Redirect::to(back));
    }
    // Each login's state works once, and only in the session that started it.
    let started_here = expected.is_some_and(|expected| query.state.as_deref() == Some(expected.as_str()));
    let Some(code) = query.code.filter(|code| !code.is_empty() && started_here) else {
        return Ok(Redirect::to(with_error(&back, "envato")));
    };
    let signed_in = async {
        let token = envato::exchange(&code).await?;
        let buyer = envato::buyer(&token).await?;
        let sales = envato::purchases(&token).await?;
        Ok::<_, laravel::Error>((buyer, sales))
    };
    let (profile, sales) = match signed_in.await {
        Ok(found) => found,
        Err(error) => {
            laravel::report(error);
            return Ok(Redirect::to(with_error(&back, "envato")));
        }
    };

    let buyer = save_buyer(
        &profile.username,
        BuyerDetails {
            email: profile.email,
            first_name: profile.first_name,
            surname: profile.surname,
            country: profile.country,
            image: profile.image,
        },
    )
    .await?;
    for sale in &sales {
        save_purchase(&buyer, sale).await?;
    }
    session.put(SESSION_KEY, buyer.id);
    Ok(Redirect::to(back))
}

fn with_error(back: &str, error: &str) -> String {
    let joiner = if back.contains('?') { '&' } else { '?' };
    format!("{back}{joiner}error={error}")
}

#[derive(Default)]
struct BuyerDetails {
    email: Option<String>,
    first_name: Option<String>,
    surname: Option<String>,
    country: Option<String>,
    image: Option<String>,
}

/// Finds or makes the buyer by Envato username. Details only ever fill in: a purchase code
/// knows no email, and must not blank the one a login gave.
async fn save_buyer(username: &str, details: BuyerDetails) -> laravel::Result<EnvatoBuyer> {
    let pick = |new: Option<String>, old: &str| new.filter(|value| !value.is_empty()).unwrap_or_else(|| old.to_owned());
    match EnvatoBuyer::first_where(EnvatoBuyer::username.eq(username)).await? {
        Some(mut buyer) => {
            let email = pick(details.email, &buyer.email);
            let first_name = pick(details.first_name, &buyer.first_name);
            let surname = pick(details.surname, &buyer.surname);
            let country = pick(details.country, &buyer.country);
            let image = details.image.or_else(|| buyer.image.clone());
            update!(buyer {
                email: &email,
                first_name: &first_name,
                surname: &surname,
                country: &country,
                image: image
            })
            .await?;
            Ok(buyer)
        }
        None => Ok(create!(EnvatoBuyer {
            username,
            email: details.email.unwrap_or_default(),
            first_name: details.first_name.unwrap_or_default(),
            surname: details.surname.unwrap_or_default(),
            country: details.country.unwrap_or_default(),
            image: details.image,
        })
        .await?),
    }
}

/// Records a purchase Envato vouched for. A code seen before keeps its claim; Envato knowing
/// it again means it is valid again.
async fn save_purchase(buyer: &EnvatoBuyer, sale: &Sale) -> laravel::Result<EnvatoPurchase> {
    let now = Timestamp::now();
    match EnvatoPurchase::first_where(EnvatoPurchase::code.eq(&sale.code)).await? {
        Some(mut purchase) => {
            update!(purchase {
                envato_buyer_id: buyer.id,
                item_id: sale.item_id,
                item_name: &sale.item_name,
                license: &sale.license,
                sold_at: &sale.sold_at,
                supported_until: sale.supported_until.clone(),
                status: "valid",
                checked_at: Some(now)
            })
            .await?;
            Ok(purchase)
        }
        None => Ok(create!(EnvatoPurchase {
            code: &sale.code,
            envato_buyer_id: buyer.id,
            item_id: sale.item_id,
            item_name: &sale.item_name,
            license: &sale.license,
            sold_at: &sale.sold_at,
            supported_until: sale.supported_until.clone(),
            status: "valid",
            checked_at: Some(now),
        })
        .await?),
    }
}

/// The buyer this session showed it is, if any.
async fn session_buyer(session: &Session) -> laravel::Result<Option<EnvatoBuyer>> {
    match session.get::<u64>(SESSION_KEY) {
        Some(id) => Ok(EnvatoBuyer::find(id).await?),
        None => Ok(None),
    }
}

/// Everything the claim page shows: who they are on each side, their purchases, and whether
/// the repository is already theirs.
async fn state(session: &Session, viewer: Option<&User>) -> laravel::Result<Value> {
    let buyer = session_buyer(session).await?;
    let purchases = match &buyer {
        Some(buyer) => {
            EnvatoPurchase::query()
                .filter(EnvatoPurchase::envato_buyer_id.eq(buyer.id))
                .order_by(EnvatoPurchase::sold_at.desc())
                .get()
                .await?
        }
        None => Vec::new(),
    };
    // The repositories this GitHub account was invited to, by its valid purchases.
    let mut repos: Vec<String> = match viewer {
        Some(viewer) => EnvatoPurchase::query()
            .filter(
                EnvatoPurchase::user_id.eq(viewer.id)
                    & EnvatoPurchase::status.eq("valid")
                    & EnvatoPurchase::invited_at.is_not_null(),
            )
            .get()
            .await?
            .iter()
            .filter_map(|purchase| envato::repo_for(purchase.item_id))
            .collect(),
        None => Vec::new(),
    };
    repos.sort();
    repos.dedup();
    let claimers = User::query()
        .filter(User::id.is_in(purchases.iter().filter_map(|purchase| purchase.user_id)))
        .get()
        .await?;

    Ok(json!({
        "envato": buyer.as_ref().map(|buyer| json!({
            "username": buyer.username,
            "name": format!("{} {}", buyer.first_name, buyer.surname).trim(),
            "avatar": buyer.image,
        })),
        "purchases": purchases.iter().map(|purchase| json!({
            "id": purchase.id,
            "item": purchase.item_name,
            "license": purchase.license,
            "sold_at": purchase.sold_at,
            "code": purchase.masked_code(),
            "status": purchase.status,
            "repo": envato::repo_for(purchase.item_id),
            // Who it opened the repository for: this account, someone else, or no one yet.
            "claimed_by": purchase.user_id.map(|id| {
                if viewer.is_some_and(|viewer| viewer.id == id) {
                    json!("you")
                } else {
                    json!(claimers.iter().find(|user| user.id == id).map(|user| user.nickname.clone()))
                }
            }),
        })).collect::<Vec<_>>(),
        // Only a GitHub account can be invited; signed in with Google or an email code, the
        // page asks for GitHub as if no one were signed in.
        "github": viewer.filter(|viewer| viewer.is_github()).map(|viewer| json!({ "nickname": viewer.nickname, "avatar": viewer.avatar })),
        "access": !repos.is_empty(),
        "repos": repos,
        "open": github::configured(),
        // Login with Envato is set up; without it the page offers the purchase code only.
        "login": !laravel::config().section::<EnvatoConfig>().client_id.is_empty(),
    }))
}

pub async fn show(session: Session, auth: Auth<User>) -> laravel::Result<Json<Value>> {
    let viewer = auth.user().await?;
    Ok(Json(state(&session, viewer.as_ref()).await?))
}

#[laravel::input]
#[validate(anyone)]
pub struct CodeInput {
    #[validate(required, max_length(100))]
    code: String,
}

fn invalid(field: &str, message: &str) -> laravel::Error {
    let mut errors = InvalidInput::new();
    errors.add(field.to_owned(), message);
    errors.into()
}

/// The other way to show a purchase: its code, checked with Envato as the author. The buyer's
/// Envato username comes with the answer; nothing else about them does.
pub async fn code(
    session: Session,
    auth: Auth<User>,
    input: ValidRequest<CodeInput>,
) -> laravel::Result<Json<Value>> {
    let Some(code) = envato::normalize(&input.code) else {
        return Err(invalid(
            "code",
            "That doesn't look like a purchase code. It has 36 characters, like 1a2b3c4d-1a2b-1a2b-1a2b-1a2b3c4d5e6f.",
        ));
    };
    let buyer = match envato::check(&code).await {
        Check::Valid(sale) => {
            let username = sale.buyer.clone().unwrap_or_else(|| format!("code-{}", &code[..8]));
            let buyer = save_buyer(&username, BuyerDetails::default()).await?;
            save_purchase(&buyer, &sale).await?;
            buyer
        }
        Check::OtherItem => {
            return Err(invalid("code", "This code is for another item. Only the Midone templates come with the repository."));
        }
        Check::Unknown => {
            return Err(invalid(
                "code",
                "Envato doesn't know this purchase code. Copy it again from your Downloads page on ThemeForest.",
            ));
        }
        Check::Unavailable => {
            return Err(invalid("code", "Envato can't be asked right now. Please try again in a few minutes."));
        }
    };
    session.put(SESSION_KEY, buyer.id);
    let viewer = auth.user().await?;
    Ok(Json(state(&session, viewer.as_ref()).await?))
}

/// Opens, for the GitHub account signed in, the repository of each of the buyer's purchases
/// that no other account has used: one repository per item, as its license says.
pub async fn store(session: Session, auth: Auth<User>) -> laravel::Result<Json<Value>> {
    let user = auth.user().await?.ok_or_else(|| laravel::abort(401))?;
    laravel::abort_if(user.banned, 403)?;
    // The invitation goes to `nickname` on GitHub: only an account that signed in with GitHub
    // has one that is really theirs.
    if !user.is_github() {
        return Err(invalid("github", "Sign in with GitHub first: the invitation goes to a GitHub account."));
    }
    let Some(mut buyer) = session_buyer(&session).await? else {
        return Err(invalid("envato", "Show your purchase first: log in with Envato, or enter a purchase code."));
    };
    let purchases = EnvatoPurchase::query()
        .filter(EnvatoPurchase::envato_buyer_id.eq(buyer.id) & EnvatoPurchase::status.eq("valid"))
        .get()
        .await?;
    let free: Vec<EnvatoPurchase> = purchases
        .into_iter()
        .filter(|purchase| purchase.user_id.is_none_or(|id| id == user.id))
        .filter(|purchase| envato::repo_for(purchase.item_id).is_some())
        .collect();
    if free.is_empty() {
        return Err(invalid(
            "envato",
            "These purchases already opened the repository for another GitHub account. Write to us if that wasn't you.",
        ));
    }
    if !github::configured() {
        return Err(invalid("github", "The repository can't be shared yet. Please try again later."));
    }

    let now = Timestamp::now();
    let mut invited: Vec<String> = Vec::new();
    for mut purchase in free {
        let Some(repo) = envato::repo_for(purchase.item_id) else { continue };
        if !invited.contains(&repo) {
            if let Err(error) = github::invite(&repo, &user.nickname).await {
                laravel::report(error);
                return Err(invalid("github", "GitHub didn't take the invitation. Please try again in a few minutes."));
            }
            invited.push(repo);
        }
        // Recorded per purchase as soon as its repository took the invitation, so a later
        // failure doesn't leave an invited repository unrecorded.
        update!(purchase {
            user_id: Some(user.id),
            invited_at: Some(now),
            revoked_at: None::<Timestamp>
        })
        .await?;
    }
    update!(buyer { user_id: Some(user.id) }).await?;
    let mut user = user;
    update!(user { buyer: true }).await?;

    Ok(Json(state(&session, Some(&user)).await?))
}
