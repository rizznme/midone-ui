//! Envato (ThemeForest): "Login with Envato" as a social provider, the buyer's purchases of
//! Left4code's items, and checking a purchase code with the author's personal token.
//!
//! The OAuth flow is the standard authorization-code one at api.envato.com; the permissions
//! (username, email, account, purchases) are chosen when the app is registered at
//! build.envato.com, not per request, so the driver asks for no scopes.

use laravel::auth::social::{self, Driver, Email, Profile, Tokens};
use laravel::http::client;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::config::EnvatoConfig;

const API: &str = "https://api.envato.com";

pub struct Envato;

impl Driver for Envato {
    fn authorize_url(&self) -> String {
        format!("{API}/authorization")
    }

    fn token_url(&self) -> String {
        format!("{API}/token")
    }

    fn scopes(&self) -> &[&str] {
        &[]
    }

    async fn user(&self, tokens: &Tokens<'_>) -> Result<Profile, social::Error> {
        let token = tokens.access_token();
        let username = get(token, "/v1/market/private/user/username.json").await?;
        let username = username["username"].as_str().unwrap_or_default().to_owned();
        // Email and account are extras: an app registered without them still signs in.
        let email = get(token, "/v1/market/private/user/email.json").await.unwrap_or(Value::Null);
        let account = get(token, "/v1/market/private/user/account.json").await.unwrap_or(Value::Null);
        let account = &account["account"];
        let text = |value: &Value| value.as_str().map(str::to_owned).filter(|s| !s.is_empty());
        let name = [text(&account["firstname"]), text(&account["surname"])]
            .into_iter()
            .flatten()
            .collect::<Vec<_>>()
            .join(" ");

        Ok(Profile {
            id: username.clone(),
            name: Some(name).filter(|name| !name.is_empty()),
            nickname: Some(username),
            // Envato doesn't say it verified the address, so it is never used to link accounts.
            email: text(&email["email"]).map(|address| Email { address, verified: false }),
            avatar: text(&account["image"]),
            raw: json!({ "email": email, "account": account }),
        })
    }
}

async fn get(token: &str, path: &str) -> Result<Value, social::Error> {
    client::get(format!("{API}{path}"))
        .token(token)
        .accept_json()
        .ensure_successful()
        .timeout(10.seconds())
        .await
        .and_then(|response| response.json())
        .map_err(|error| social::Error::Provider(format!("Envato {path}: {error}")))
}

/// A purchase as both of Envato's answers describe it.
#[derive(Debug, Clone)]
pub struct Sale {
    pub code: String,
    pub item_id: i64,
    pub item_name: String,
    pub license: String,
    pub sold_at: String,
    pub supported_until: Option<String>,
    /// The buyer's Envato username: in the author's answer for a code only.
    pub buyer: Option<String>,
}

impl Sale {
    fn read(value: &Value, code: Option<&str>) -> Option<Self> {
        let text = |value: &Value| value.as_str().map(str::to_owned);
        Some(Self {
            code: code.map(str::to_owned).or_else(|| text(&value["code"]))?,
            item_id: value["item"]["id"].as_i64()?,
            item_name: text(&value["item"]["name"]).unwrap_or_default(),
            license: text(&value["license"]).unwrap_or_default(),
            sold_at: text(&value["sold_at"]).unwrap_or_default(),
            supported_until: text(&value["supported_until"]).filter(|s| !s.is_empty()),
            buyer: text(&value["buyer"]).filter(|s| !s.is_empty()),
        })
    }
}

/// The items whose buyers are invited.
pub fn items() -> Vec<u64> {
    laravel::config().section::<EnvatoConfig>().items()
}

/// The repository a purchase of the item opens.
pub fn repo_for(item: i64) -> Option<String> {
    laravel::config().section::<EnvatoConfig>().repo_for(item)
}

fn counts(sale: &Sale) -> bool {
    u64::try_from(sale.item_id).is_ok_and(|id| items().contains(&id))
}

/// The signed-in buyer's purchases of Left4code's items that open the repository, with the
/// access token "Login with Envato" gave. Envato lists only the app author's items here.
pub async fn purchases(token: &str) -> laravel::Result<Vec<Sale>> {
    let mut sales = Vec::new();
    // A buyer has a handful of Midone purchases; ten pages is a safe end.
    for page in 1..=10 {
        let answer = client::get(format!("{API}/v3/market/buyer/list-purchases"))
            .query([("page", page.to_string())])
            .token(token)
            .accept_json()
            .ensure_successful()
            .timeout(10.seconds())
            .await?
            .json::<Value>()?;
        let results = answer["results"].as_array().cloned().unwrap_or_default();
        if results.is_empty() {
            break;
        }
        sales.extend(results.iter().filter_map(|value| Sale::read(value, None)));
        let total = answer["count"].as_u64().unwrap_or(0);
        if total == 0 || sales.len() as u64 >= total {
            break;
        }
    }
    Ok(sales.into_iter().filter(counts).collect())
}

/// What Envato says about a purchase code, checked with the author's personal token.
pub enum Check {
    /// A sale of one of the items that open the repository.
    Valid(Sale),
    /// A real sale, of another item.
    OtherItem,
    /// Envato doesn't know the code: mistyped, or the purchase was refunded.
    Unknown,
    /// No personal token is set, or Envato couldn't be asked; try again later.
    Unavailable,
}

pub async fn check(code: &str) -> Check {
    let token = laravel::config().section::<EnvatoConfig>().personal_token.clone();
    if token.is_empty() {
        return Check::Unavailable;
    }
    let answer = client::get(format!("{API}/v3/market/author/sale"))
        .query([("code", code)])
        .token(&token)
        .accept_json()
        .timeout(10.seconds())
        .await;
    let Ok(response) = answer else {
        return Check::Unavailable;
    };
    // 404 for a code Envato doesn't know; 400 for one that isn't shaped like a code.
    if response.status() == 404 || response.status() == 400 {
        return Check::Unknown;
    }
    if !response.successful() {
        return Check::Unavailable;
    }
    match response.json::<Value>().ok().and_then(|value| Sale::read(&value, Some(code))) {
        Some(sale) if counts(&sale) => Check::Valid(sale),
        Some(_) => Check::OtherItem,
        None => Check::Unavailable,
    }
}

/// A purchase code as people paste it: trimmed, lower case, the 36-character UUID form.
pub fn normalize(code: &str) -> Option<String> {
    let code = code.trim().to_ascii_lowercase();
    let shaped = code.len() == 36
        && code.chars().enumerate().all(|(i, c)| {
            if [8, 13, 18, 23].contains(&i) { c == '-' } else { c.is_ascii_hexdigit() }
        });
    shaped.then_some(code)
}
