//! ThemeForest buyers claiming their item's GitHub repository. Envato and GitHub are faked:
//! item 26366820 opens midone-ui-dev/midone-html and 999001 midone-ui-dev/midone-laravel (see
//! src/testing.rs); anything else opens nothing.

use app::models::{EnvatoPurchase, User};
use laravel::auth::social::Provider;
use laravel::http::client::{self, Request};
use laravel::model::create;
use laravel::testing::prelude::*;

const CODE: &str = "1a2b3c4d-1a2b-1a2b-1a2b-1a2b3c4d5e6f";
const OTHER_CODE: &str = "9f8e7d6c-9f8e-9f8e-9f8e-9f8e7d6c5b4a";

async fn github_account(nickname: &str) -> User {
    create!(User {
        name: nickname,
        nickname,
        email: format!("{nickname}@example.com"),
        // Signed in with GitHub: only such an account can be invited.
        provider: Provider::GITHUB,
        provider_id: nickname,
        role: "member",
        trusted: false,
        banned: false,
        buyer: false,
    })
    .await
    .unwrap()
}

fn sale(code: &str, item: i64, buyer: &str) -> serde_json::Value {
    json!({
        "amount": "29.00",
        "sold_at": "2024-03-01T10:00:00+11:00",
        "license": "Regular License",
        "supported_until": "2024-09-01T10:00:00+10:00",
        "item": { "id": item, "name": "Midone - HTML Admin Template" },
        "buyer": buyer,
        "code": code,
    })
}

fn state_of(location: &str) -> String {
    location.split("state=").nth(1).unwrap_or_default().split('&').next().unwrap_or_default().to_owned()
}

#[laravel::test]
async fn logging_in_with_envato_lists_the_midone_purchases(app: Application) {
    let http = client::fake()
        .with("api.envato.com/token", json!({ "access_token": "buyer-token", "token_type": "bearer", "expires_in": 3600 }))
        .with("api.envato.com/v1/market/private/user/username.json", json!({ "username": "ada_envato" }))
        .with("api.envato.com/v1/market/private/user/email.json", json!({ "email": "ada@example.com" }))
        .with(
            "api.envato.com/v1/market/private/user/account.json",
            json!({ "account": { "firstname": "Ada", "surname": "Lovelace", "country": "United Kingdom" } }),
        )
        .with(
            "api.envato.com/v3/market/buyer/list-purchases*",
            json!({ "count": 2, "results": [sale(CODE, 26366820, "ada_envato"), sale(OTHER_CODE, 12345, "ada_envato")] }),
        );

    let started = app.get("/auth/envato/redirect").await;
    let location = started.header("location").unwrap_or_default().to_owned();
    assert!(location.starts_with(
        "https://api.envato.com/authorization?response_type=code&client_id=test-client&redirect_uri=https%3A%2F%2Fmidone-ui.test%2Fauth%2Fenvato%2Fcallback&state="
    ));
    // No PKCE: Envato refuses a code_verifier it never got a challenge for.
    assert!(!location.contains("code_challenge"));

    let back = app
        .get(format!("/auth/envato/callback?code=abc&state={}&iss=https%3A%2F%2Fapi.envato.com", state_of(&location)))
        .with_cookies_from(&started)
        .await;
    back.assert_redirect_to("/templates/claim/");
    http.assert_sent(|request: &Request| {
        request.url() == "https://api.envato.com/token"
            && String::from_utf8_lossy(request.body()).contains("client_secret=test-secret")
            && String::from_utf8_lossy(request.body()).contains("code=abc")
            && !String::from_utf8_lossy(request.body()).contains("code_verifier")
    });

    // Only the Midone item; the other purchase isn't kept.
    app.get("/api/claim")
        .with_cookies_from(&back)
        .await
        .assert_ok()
        .assert_json(json!({
            "envato": { "username": "ada_envato", "name": "Ada Lovelace" },
            "purchases": [{ "item": "Midone - HTML Admin Template", "code": "…5e6f", "claimed_by": null }],
            "github": null,
            "access": false,
        }))
        .assert_json_count_at("purchases", 1);
    app.assert_database_has(
        "envato_buyers",
        json!({ "username": "ada_envato", "email": "ada@example.com", "country": "United Kingdom" }),
    )
    .await;
}

#[laravel::test]
async fn a_callback_this_session_did_not_start_is_turned_away(app: Application) {
    let http = client::fake();
    let started = app.get("/auth/envato/redirect").await;
    app.get("/auth/envato/callback?code=abc&state=forged")
        .with_cookies_from(&started)
        .await
        .assert_redirect_to("/templates/claim/?error=envato");
    http.assert_nothing_sent();
}

#[laravel::test]
async fn a_purchase_code_then_github_opens_the_repository(app: Application) {
    let http = client::fake()
        .with("api.envato.com/v3/market/author/sale*", sale(CODE, 26366820, "ada_envato"))
        .with("api.github.com/*", 201);
    let ada = github_account("ada").await;

    let shown = app
        .post("/api/claim/code")
        .json(json!({ "code": format!("  {}  ", CODE.to_uppercase()) }))
        .await;
    shown.assert_ok().assert_json(json!({ "envato": { "username": "ada_envato" } }));

    app.post("/api/claim").json(json!({}))
        .with_cookies_from(&shown)
        .acting_as(&ada)
        .await
        .assert_ok()
        .assert_json(json!({
            "access": true,
            "repos": ["midone-ui-dev/midone-html"],
            "purchases": [{ "claimed_by": "you", "repo": "midone-ui-dev/midone-html" }],
        }));

    http.assert_sent(|request: &Request| {
        request.url() == "https://api.github.com/repos/midone-ui-dev/midone-html/collaborators/ada"
            && request.has_header("authorization", "Bearer test-repo-token")
    });
    // Only the item's own repository.
    http.assert_not_sent(|request: &Request| request.url().contains("midone-laravel"));
    assert!(User::find(ada.id).await.unwrap().unwrap().buyer);
}

#[laravel::test]
async fn one_code_opens_the_repository_for_one_account(app: Application) {
    let _http = client::fake()
        .with("api.envato.com/v3/market/author/sale*", sale(CODE, 26366820, "ada_envato"))
        .with("api.github.com/*", 201);
    let ada = github_account("ada").await;
    let eve = github_account("eve").await;

    let first = app.post("/api/claim/code").json(json!({ "code": CODE })).await;
    app.post("/api/claim").json(json!({})).with_cookies_from(&first).acting_as(&ada).await.assert_ok();

    let second = app.post("/api/claim/code").json(json!({ "code": CODE })).await;
    second.assert_ok().assert_json(json!({ "purchases": [{ "claimed_by": "ada" }] }));
    app.post("/api/claim").json(json!({}))
        .with_cookies_from(&second)
        .acting_as(&eve)
        .await
        .assert_unprocessable();
    assert!(!User::find(eve.id).await.unwrap().unwrap().buyer);
}

#[laravel::test]
async fn codes_envato_does_not_vouch_for_are_turned_away(app: Application) {
    let _http = client::fake()
        .with(&format!("author/sale?code={OTHER_CODE}"), sale(OTHER_CODE, 12345, "bob"))
        .with("api.envato.com/v3/market/author/sale*", 404);

    app.post("/api/claim/code").json(json!({ "code": "not-a-code" })).await.assert_unprocessable();
    app.post("/api/claim/code").json(json!({ "code": CODE })).await.assert_unprocessable();
    app.post("/api/claim/code").json(json!({ "code": OTHER_CODE })).await.assert_unprocessable();
    app.assert_database_count("envato_purchases", 0).await;
}

#[laravel::test]
async fn without_an_envato_purchase_there_is_nothing_to_claim(app: Application) {
    let ada = github_account("ada").await;
    app.post("/api/claim").json(json!({})).acting_as(&ada).await.assert_unprocessable();
}

async fn claimed(app: &Application, code: &str, nickname: &str) -> User {
    let user = github_account(nickname).await;
    let shown = app.post("/api/claim/code").json(json!({ "code": code })).await;
    app.post("/api/claim").json(json!({})).with_cookies_from(&shown).acting_as(&user).await.assert_ok();
    user
}

#[laravel::test]
async fn a_refund_takes_the_repository_back(app: Application) {
    let ada = {
        let _http = client::fake()
            .with("api.envato.com/v3/market/author/sale*", sale(CODE, 26366820, "ada_envato"))
            .with("api.github.com/*", 201);
        claimed(&app, CODE, "ada").await
    };

    let http = client::fake()
        .with("api.envato.com/v3/market/author/sale*", 404)
        .with("api.github.com/repos/*/invitations*", json!([]))
        .with("api.github.com/*", 204);
    app.command("envato:check").await.assert_successful();

    http.assert_sent(|request: &Request| {
        request.method() == "DELETE"
            && request.url() == "https://api.github.com/repos/midone-ui-dev/midone-html/collaborators/ada"
    });
    let purchase = EnvatoPurchase::query().first().await.unwrap().unwrap();
    assert_eq!(purchase.status, "refunded");
    assert!(!User::find(ada.id).await.unwrap().unwrap().buyer);
}

#[laravel::test]
async fn an_envato_outage_takes_nothing_back(app: Application) {
    {
        let _http = client::fake()
            .with("api.envato.com/v3/market/author/sale*", |request: &Request| {
                let code = request.url().rsplit('=').next().unwrap_or_default().to_owned();
                sale(&code, 26366820, &format!("buyer-{}", &code[..4]))
            })
            .with("api.github.com/*", 201);
        for (i, nickname) in ["ada", "bob", "cy", "dee", "eve"].iter().enumerate() {
            claimed(&app, &format!("{i}a2b3c4d-1a2b-1a2b-1a2b-1a2b3c4d5e6f"), nickname).await;
        }
    }

    let http = client::fake().with("api.envato.com/*", 404).with("api.github.com/*", 204);
    app.command("envato:check").await.assert_failed();

    http.assert_not_sent(|request: &Request| request.url().contains("api.github.com"));
    app.assert_database_count("envato_purchases", 5).await;
    app.assert_database_missing("envato_purchases", json!({ "status": "refunded" })).await;
}

#[laravel::test]
async fn each_item_opens_its_own_repository_and_a_refund_closes_only_that_one(app: Application) {
    let ada = github_account("ada").await;
    {
        let _http = client::fake()
            .with(&format!("author/sale?code={CODE}"), sale(CODE, 26366820, "ada_envato"))
            .with(&format!("author/sale?code={OTHER_CODE}"), sale(OTHER_CODE, 999001, "ada_envato"))
            .with("api.github.com/*", 201);
        let first = app.post("/api/claim/code").json(json!({ "code": CODE })).await;
        let second = app.post("/api/claim/code").with_cookies_from(&first).json(json!({ "code": OTHER_CODE })).await;
        app.post("/api/claim")
            .json(json!({}))
            .with_cookies_from(&second)
            .acting_as(&ada)
            .await
            .assert_ok()
            .assert_json(json!({ "repos": ["midone-ui-dev/midone-html", "midone-ui-dev/midone-laravel"] }));
    }

    // The Laravel purchase is refunded; the HTML one isn't.
    let http = client::fake()
        .with(&format!("author/sale?code={CODE}"), sale(CODE, 26366820, "ada_envato"))
        .with("api.envato.com/v3/market/author/sale*", 404)
        .with("api.github.com/repos/*/invitations*", json!([]))
        .with("api.github.com/*", 204);
    app.command("envato:check").await.assert_successful();

    http.assert_sent(|request: &Request| {
        request.method() == "DELETE" && request.url().ends_with("/repos/midone-ui-dev/midone-laravel/collaborators/ada")
    });
    http.assert_not_sent(|request: &Request| request.method() == "DELETE" && request.url().contains("midone-html"));
    assert!(User::find(ada.id).await.unwrap().unwrap().buyer);
}
