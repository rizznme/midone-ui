//! Cloudflare Turnstile: whether the person posting passed the check on the page.

use laravel::http::client;
use laravel::prelude::*;
use serde::Deserialize;

use crate::config::TurnstileConfig;

#[derive(Deserialize)]
struct Answer {
    success: bool,
}

/// Passed, or there is no secret to check with (local work, tests). When Cloudflare
/// can't be reached the post is refused: a comment can wait, the spam would not.
pub async fn passed(token: Option<&str>, ip: &str) -> bool {
    let secret = laravel::config().section::<TurnstileConfig>().secret.clone();
    if secret.is_empty() {
        return true;
    }
    let Some(token) = token.filter(|token| !token.is_empty()) else {
        return false;
    };
    let answer = client::post("https://challenges.cloudflare.com/turnstile/v0/siteverify")
        .form([("secret", secret.as_str()), ("response", token), ("remoteip", ip)])
        .timeout(5.seconds())
        .await;
    match answer.and_then(|response| response.json::<Answer>()) {
        Ok(answer) => answer.success,
        Err(_) => false,
    }
}
