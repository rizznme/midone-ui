//! Signing in on /login/: GitHub, Google, or a code sent by email, into one account per person.

use app::http::handlers::email_login::LoginCode;
use app::models::User;
use laravel::auth::social::{self, Provider};
use laravel::mail;
use laravel::model::create;
use laravel::testing::prelude::*;

async fn github_account(nickname: &str, email: &str) -> User {
    create!(User {
        name: nickname,
        nickname,
        email,
        provider: Provider::GITHUB,
        provider_id: format!("gh-{nickname}"),
        role: "member",
        trusted: false,
        banned: false,
        buyer: false,
    })
    .await
    .unwrap()
}

/// Asks for a code for `email` and returns the one the email carried.
async fn ask_code(app: &Application, mail: &mail::MailFake, email: &str) -> String {
    app.post("/api/login/code").json(json!({ "email": email })).await.assert_ok();
    mail.sent::<LoginCode>().last().expect("a code was sent").mailable().code.clone()
}

#[laravel::test]
async fn google_makes_an_account_without_a_github_handle(app: Application) {
    let _social = social::fake().with(
        Provider::GOOGLE,
        social::User::fake("g-1").name("Grace Hopper").verified_email("Grace@Example.com"),
    );

    let started = app.get("/auth/google/redirect?back=/blocks/").await;
    let back = app.get("/auth/google/callback").with_cookies_from(&started).await;
    back.assert_redirect_to("/blocks/");

    app.assert_database_has("users", json!({ "name": "Grace Hopper", "nickname": "", "email": "grace@example.com", "provider": "google" }))
        .await;
    app.get("/api/session")
        .with_cookies_from(&back)
        .await
        .assert_ok()
        .assert_json(json!({ "user": { "name": "Grace Hopper", "github": false, "email": "grace@example.com" } }));
}

#[laravel::test]
async fn google_with_a_known_address_signs_in_to_that_account(app: Application) {
    let ada = github_account("ada", "ada@example.com").await;
    let _social = social::fake().with(Provider::GOOGLE, social::User::fake("g-2").name("Ada L").verified_email("ada@example.com"));

    let started = app.get("/auth/google/redirect").await;
    let back = app.get("/auth/google/callback").with_cookies_from(&started).await;

    app.assert_database_count("users", 1).await;
    app.get("/api/session")
        .with_cookies_from(&back)
        .await
        .assert_json(json!({ "user": { "id": ada.id, "nickname": "ada", "github": true } }));
}

#[laravel::test]
async fn an_unverified_address_links_nothing(app: Application) {
    github_account("ada", "ada@example.com").await;
    let _social = social::fake().with(Provider::GOOGLE, social::User::fake("g-3").name("Not Ada").unverified_email("ada@example.com"));

    let started = app.get("/auth/google/redirect").await;
    app.get("/auth/google/callback").with_cookies_from(&started).await.assert_redirect();

    app.assert_database_count("users", 2).await;
    app.assert_database_has("users", json!({ "name": "Not Ada", "email": "", "provider": "google" })).await;
}

#[laravel::test]
async fn github_takes_over_an_account_made_with_an_email_code(app: Application) {
    let mail = mail::fake();
    let code = ask_code(&app, &mail, "lin@example.com").await;
    app.post("/api/login/verify").json(json!({ "email": "lin@example.com", "code": code })).await.assert_ok();

    let _social = social::fake().with(Provider::GITHUB, social::User::fake("777").name("Lin").verified_email("lin@example.com"));
    let started = app.get("/auth/github/redirect").await;
    app.get("/auth/github/callback").with_cookies_from(&started).await.assert_redirect();

    app.assert_database_count("users", 1).await;
    // The fake has no GitHub username, so the account's ID stands in for it.
    app.assert_database_has("users", json!({ "email": "lin@example.com", "nickname": "777", "provider": "github", "provider_id": "777" }))
        .await;
}

#[laravel::test]
async fn an_email_code_signs_in(app: Application) {
    let mail = mail::fake();
    let code = ask_code(&app, &mail, " Rina@Example.com ").await;
    assert_eq!(code.len(), 6);
    assert!(code.chars().all(|c| c.is_ascii_digit()));
    mail.assert_sent_where::<LoginCode>(|sent| sent.has_to("rina@example.com") && sent.subject().contains(&code));

    // Typed with a space in the middle, as people copy it.
    let typed = format!("{} {}", &code[..3], &code[3..]);
    let signed_in = app.post("/api/login/verify").json(json!({ "email": "rina@example.com", "code": typed })).await;
    signed_in.assert_ok().assert_json(json!({ "user": { "name": "rina", "nickname": "", "github": false } }));
    app.get("/api/session")
        .with_cookies_from(&signed_in)
        .await
        .assert_json(json!({ "user": { "email": "rina@example.com" } }));

    // A code works once.
    app.post("/api/login/verify").json(json!({ "email": "rina@example.com", "code": code })).await.assert_unprocessable();
}

#[laravel::test]
async fn an_email_code_signs_in_to_the_account_with_that_address(app: Application) {
    let ada = github_account("ada", "ada@example.com").await;
    let mail = mail::fake();
    let code = ask_code(&app, &mail, "ada@example.com").await;

    app.post("/api/login/verify")
        .json(json!({ "email": "ada@example.com", "code": code }))
        .await
        .assert_ok()
        .assert_json(json!({ "user": { "id": ada.id, "github": true } }));
    app.assert_database_count("users", 1).await;
}

#[laravel::test]
async fn five_wrong_codes_end_the_code(app: Application) {
    let mail = mail::fake();
    let code = ask_code(&app, &mail, "eve@example.com").await;
    let wrong = if code == "000000" { "111111" } else { "000000" };
    for _ in 0..5 {
        app.post("/api/login/verify").json(json!({ "email": "eve@example.com", "code": wrong })).await.assert_unprocessable();
    }
    // The right one is too late now.
    app.post("/api/login/verify").json(json!({ "email": "eve@example.com", "code": code })).await.assert_unprocessable();
    app.assert_database_count("users", 0).await;
}

#[laravel::test]
async fn a_code_is_only_for_its_own_address(app: Application) {
    let mail = mail::fake();
    let code = ask_code(&app, &mail, "rina@example.com").await;
    app.post("/api/login/verify").json(json!({ "email": "eve@example.com", "code": code })).await.assert_unprocessable();
    app.assert_database_count("users", 0).await;
}

#[laravel::test]
async fn an_address_gets_a_few_codes_an_hour(app: Application) {
    let mail = mail::fake();
    // Five sent this hour already (from other visitors: one visitor is throttled sooner).
    laravel::cache::put("login-code-sent:rina@example.com", 5, 1.hour()).await.unwrap();
    app.post("/api/login/code").json(json!({ "email": "rina@example.com" })).await.assert_unprocessable();
    app.post("/api/login/code").json(json!({ "email": "eve@example.com" })).await.assert_ok();
    mail.assert_sent_times::<LoginCode>(1);
}

#[laravel::test]
async fn only_a_github_account_can_claim_a_repository(app: Application) {
    let mail = mail::fake();
    let code = ask_code(&app, &mail, "rina@example.com").await;
    let signed_in = app.post("/api/login/verify").json(json!({ "email": "rina@example.com", "code": code })).await;

    // The claim page treats them as not signed in with GitHub, and the claim is refused.
    app.get("/api/claim").with_cookies_from(&signed_in).await.assert_ok().assert_json(json!({ "github": null }));
    app.post("/api/claim").json(json!({})).with_cookies_from(&signed_in).await.assert_unprocessable();
}
