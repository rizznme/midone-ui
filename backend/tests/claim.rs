//! ThemeForest buyers claiming the GitHub repository. Envato and GitHub are faked: item
//! 26366820 and 999001 count (see src/testing.rs), anything else doesn't.

use app::models::{EnvatoPurchase, User};
use laravel::auth::social::{self, Provider};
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

#[laravel::test]
async fn logging_in_with_envato_lists_the_midone_purchases(app: Application) {
    let _social = social::fake().with(
        Provider::new("envato"),
        social::User::fake("ada_envato")
            .unverified_email("ada@example.com")
            .raw(json!({ "account": { "firstname": "Ada", "surname": "Lovelace", "country": "United Kingdom" } })),
    );
    let _http = client::fake().with(
        "api.envato.com/v3/market/buyer/list-purchases*",
        client::sequence().push(json!({
            "count": 2,
            "results": [sale(CODE, 26366820, "ada_envato"), sale(OTHER_CODE, 12345, "ada_envato")],
        })),
    );

    let started = app.get("/auth/envato/redirect").await;
    let back = app.get("/auth/envato/callback").with_cookies_from(&started).await;
    back.assert_redirect_to("/templates/claim/");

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
            "repo": "midone-ui-dev/midone-templates",
            "purchases": [{ "claimed_by": "you" }],
        }));

    http.assert_sent(|request: &Request| {
        request.url() == "https://api.github.com/repos/midone-ui-dev/midone-templates/collaborators/ada"
            && request.has_header("authorization", "Bearer test-repo-token")
    });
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
        .with("api.github.com/repos/midone-ui-dev/midone-templates/invitations*", json!([]))
        .with("api.github.com/*", 204);
    app.command("envato:check").await.assert_successful();

    http.assert_sent(|request: &Request| {
        request.method() == "DELETE"
            && request.url() == "https://api.github.com/repos/midone-ui-dev/midone-templates/collaborators/ada"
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
