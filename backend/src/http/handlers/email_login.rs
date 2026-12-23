//! Signing in with a code sent by email, for people without GitHub or Google (or who'd rather
//! not use them): they give their address, we email six digits, they type them on /login/.
//! No password is ever made.
//!
//! The code lives in the cache, hashed, for ten minutes, and dies after five wrong tries. An
//! address gets at most five codes an hour, so the form can't be used to flood someone's inbox
//! (the routes also throttle each visitor, and Turnstile checks the form when it is set up).

use laravel::auth::Auth;
use laravel::auth::social::Provider;
use laravel::cache;
use laravel::hash;
use laravel::mail::{self, Mailable, Message};
use laravel::model::create;
use laravel::prelude::*;
use laravel::validation::{InvalidInput, ValidRequest};
use serde_json::{Value, json};

use crate::http::handlers::session::viewer;
use crate::models::User;
use crate::turnstile;

const LIFETIME_MINUTES: i64 = 10;
const TRIES: i64 = 5;
const CODES_AN_HOUR: i64 = 5;

/// The email with the code: the code in the subject too, so it shows in the notification.
pub struct LoginCode {
    pub code: String,
}

impl Mailable for LoginCode {
    fn build(&self) -> laravel::Result<Message> {
        let code = &self.code;
        Ok(Message::new()
            .subject(format!("{code} is your Midone UI sign-in code"))
            .text(format!(
                "Your Midone UI sign-in code is {code}\n\nType it on the page you came from. It works for {LIFETIME_MINUTES} minutes.\n\nIf you didn't ask for it, you can ignore this email: no one can sign in without the code."
            ))
            .html(format!(
                r#"<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:28rem;margin:0 auto;padding:32px 24px;color:#1f2937">
<p style="margin:0 0 16px;font-size:15px">Your Midone UI sign-in code:</p>
<p style="margin:0 0 16px;font-size:32px;font-weight:600;letter-spacing:6px">{code}</p>
<p style="margin:0 0 24px;font-size:14px;color:#4b5563">Type it on the page you came from. It works for {LIFETIME_MINUTES} minutes.</p>
<p style="margin:0;font-size:13px;color:#6b7280">If you didn't ask for it, you can ignore this email: no one can sign in without the code.</p>
</div>"#
            )))
    }
}

/// Whether codes can be sent: a real mailer is set (MAIL_MAILER), or this isn't production, where
/// the `log` mailer writes them to the log to read. In production with `log` the code would never
/// arrive, so the sign-in page leaves the email form off and this route says so.
pub fn available() -> bool {
    let config = laravel::config();
    config.mail.default != "log" || !config.app.env.is_production()
}

fn invalid(field: &str, message: &str) -> laravel::Error {
    let mut errors = InvalidInput::new();
    errors.add(field.to_owned(), message);
    errors.into()
}

fn code_key(email: &str) -> String {
    format!("login-code:{email}")
}

fn tries_key(email: &str) -> String {
    format!("login-code-tries:{email}")
}

/// Six digits, each from the system's random bytes (the letters in `random` are skipped, so
/// every digit is as likely as any other).
fn six_digits() -> String {
    let mut code = String::with_capacity(6);
    while code.len() < 6 {
        code.extend(laravel::str::random(32).chars().filter(char::is_ascii_digit).take(6 - code.len()));
    }
    code
}

#[laravel::input]
#[validate(anyone)]
pub struct SendCode {
    #[validate(required, email, max_length(254))]
    email: String,
    /// Cloudflare Turnstile's token from the page.
    turnstile: Option<String>,
}

pub async fn send(input: ValidRequest<SendCode>) -> laravel::Result<Json<Value>> {
    if !available() {
        return Err(invalid("email", "Signing in by email isn't available yet. Please use GitHub for now."));
    }
    let ip = input.request().ip().to_string();
    if !turnstile::passed(input.turnstile.as_deref(), &ip).await {
        return Err(invalid("turnstile", "Please confirm you are not a robot, then try again."));
    }
    let email = input.email.trim().to_lowercase();
    let sent = cache::increment_or_add(&format!("login-code-sent:{email}"), 1, 1.hour()).await?;
    if sent > CODES_AN_HOUR {
        return Err(invalid("email", "We've sent this address several codes already. Please try again in an hour."));
    }

    let code = six_digits();
    let hashed = hash::make(&code).await?.as_str().to_owned();
    cache::put(&code_key(&email), hashed, LIFETIME_MINUTES.minutes()).await?;
    cache::forget(&tries_key(&email)).await?;
    mail::to(&email).send(LoginCode { code }).await?;
    Ok(Json(json!({ "sent": true, "email": email })))
}

#[laravel::input]
#[validate(anyone)]
pub struct VerifyCode {
    #[validate(required, email, max_length(254))]
    email: String,
    #[validate(required, max_length(20))]
    code: String,
}

pub async fn verify(auth: Auth<User>, input: ValidRequest<VerifyCode>) -> laravel::Result<Json<Value>> {
    let email = input.email.trim().to_lowercase();
    // Spaces and dashes are how people copy codes; only the digits count.
    let code: String = input.code.chars().filter(char::is_ascii_digit).collect();

    let Some(hashed) = cache::get::<String>(&code_key(&email)).await? else {
        return Err(invalid("code", "This code has expired. Ask for a new one."));
    };
    let tries = cache::increment_or_add(&tries_key(&email), 1, LIFETIME_MINUTES.minutes()).await?;
    if tries > TRIES {
        cache::forget(&code_key(&email)).await?;
        return Err(invalid("code", "Too many wrong codes. Ask for a new one."));
    }
    if code.len() != 6 || !hash::check(&code, &hashed).await {
        return Err(invalid("code", "That code isn't right. Check the email and try again."));
    }
    cache::forget(&code_key(&email)).await?;
    cache::forget(&tries_key(&email)).await?;

    let user = match User::with_email(&email).await? {
        Some(user) => user,
        None => {
            // Their name until they say otherwise: the part of the address before the @.
            let name = email.split('@').next().unwrap_or("Member").to_owned();
            create!(User {
                name: &name,
                nickname: "",
                email: &email,
                provider: Provider::new("email"),
                provider_id: &email,
                role: "member",
                trusted: false,
                banned: false,
                buyer: false,
            })
            .await?
        }
    };
    auth.login(&user).remember(true).await?;
    Ok(Json(json!({ "user": viewer(&user) })))
}
