//! Envato (ThemeForest): "Login with Envato", the buyer's purchases of Left4code's items, and
//! checking a purchase code with the author's personal token.
//!
//! Login with Envato is written out here rather than through the framework's social login:
//! Envato ignores PKCE's code_challenge when authorizing, then refuses the token exchange that
//! carries a code_verifier ("code_verifier must not be provided without a code_challenge",
//! 19-12-2026), and social login always sends both. Envato does send `state` back, which is
//! what keeps a login from being started elsewhere. The permissions (username, email, account,
//! purchases of the app creator's items) are set on the app at build.envato.com, not per request.

use laravel::http::client;
use laravel::prelude::*;
use serde_json::Value;

use crate::config::EnvatoConfig;

const API: &str = "https://api.envato.com";

fn config() -> EnvatoConfig {
    laravel::config().section::<EnvatoConfig>().clone()
}

/// Where Envato sends the buyer back: Confirmation URL on the app, character for character.
pub fn redirect_uri() -> String {
    format!("{}/auth/envato/callback", laravel::config().app.url.trim_end_matches('/'))
}

/// Percent-encodes a query value (RFC 3986 unreserved characters stay as they are).
fn encode(value: &str) -> String {
    value
        .bytes()
        .map(|b| match b {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'.' | b'_' | b'~' => (b as char).to_string(),
            _ => format!("%{b:02X}"),
        })
        .collect()
}

/// Envato's authorization page for this login, or None when the app isn't set up.
pub fn authorize_url(state: &str) -> Option<String> {
    let client_id = config().client_id;
    if client_id.is_empty() {
        return None;
    }
    Some(format!(
        "{API}/authorization?response_type=code&client_id={}&redirect_uri={}&state={}",
        encode(&client_id),
        encode(&redirect_uri()),
        encode(state)
    ))
}

/// Trades the callback's code for an access token (valid for an hour; nothing here keeps it).
pub async fn exchange(code: &str) -> laravel::Result<String> {
    let EnvatoConfig { client_id, client_secret, .. } = config();
    let answer: Value = client::post(format!("{API}/token"))
        .form([
            ("grant_type", "authorization_code"),
            ("code", code),
            ("client_id", client_id.as_str()),
            ("client_secret", client_secret.as_str()),
            ("redirect_uri", redirect_uri().as_str()),
        ])
        .accept_json()
        .ensure_successful()
        .timeout(10.seconds())
        .await?
        .json()?;
    answer["access_token"]
        .as_str()
        .filter(|token| !token.is_empty())
        .map(str::to_owned)
        .ok_or_else(|| laravel::Error::msg("Envato's token answer has no access_token"))
}

/// Who signed in, from Envato's private user endpoints.
#[derive(Debug, Clone, Default)]
pub struct Buyer {
    pub username: String,
    pub email: Option<String>,
    pub first_name: Option<String>,
    pub surname: Option<String>,
    pub country: Option<String>,
    pub image: Option<String>,
}

async fn get(token: &str, path: &str) -> laravel::Result<Value> {
    Ok(client::get(format!("{API}{path}"))
        .token(token)
        .accept_json()
        .ensure_successful()
        .timeout(10.seconds())
        .await?
        .json()?)
}

pub async fn buyer(token: &str) -> laravel::Result<Buyer> {
    let username = get(token, "/v1/market/private/user/username.json").await?;
    let username = username["username"].as_str().unwrap_or_default().to_owned();
    if username.is_empty() {
        return Err(laravel::Error::msg("Envato sent no username"));
    }
    // Email and account are extras: an app registered without them still signs in.
    let email = get(token, "/v1/market/private/user/email.json").await.unwrap_or(Value::Null);
    let account = get(token, "/v1/market/private/user/account.json").await.unwrap_or(Value::Null);
    let account = &account["account"];
    let text = |value: &Value| value.as_str().map(str::to_owned).filter(|s| !s.is_empty());
    Ok(Buyer {
        username,
        email: text(&email["email"]),
        first_name: text(&account["firstname"]),
        surname: text(&account["surname"]),
        country: text(&account["country"]),
        image: text(&account["image"]),
    })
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
    config().items()
}

/// The repository a purchase of the item opens.
pub fn repo_for(item: i64) -> Option<String> {
    config().repo_for(item)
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
    let token = config().personal_token;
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
