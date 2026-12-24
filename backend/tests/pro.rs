//! A buyer's CLI and AI agent reading the Pro templates with their Polar license key. Polar is
//! faked; the files are tests/fixtures/pro.

use laravel::http::client::{self, Request};
use laravel::testing::prelude::*;

const KEY: &str = "MIDONE-1111-2222";

fn granted() -> client::HttpFake {
    client::fake().with("api.polar.sh/v1/customer-portal/license-keys/validate", json!({ "status": "granted", "benefit_id": "test-benefit" }))
}

#[laravel::test]
async fn without_a_key_nothing_opens_and_polar_is_not_asked(app: Application) {
    let http = client::fake();
    app.get("/api/pro/key").await.assert_status(401);
    app.get("/api/pro/files?template=midone-vue").await.assert_status(401);
    http.assert_nothing_sent();
}

#[laravel::test]
async fn a_key_polar_does_not_know_or_took_back_opens_nothing(app: Application) {
    let _http = client::fake()
        .with("*validate", client::sequence().push(404).push(json!({ "status": "revoked" })));
    app.get("/api/pro/key").header("authorization", "Bearer MIDONE-unknown").await.assert_status(401);
    app.get("/api/pro/key").header("authorization", "Bearer MIDONE-revoked").await.assert_status(401);
}

#[laravel::test]
async fn a_granted_key_lists_and_reads_the_templates(app: Application) {
    let http = granted();
    let auth = format!("Bearer {KEY}");
    let key = app.get("/api/pro/key").header("authorization", &auth).await;
    key.assert_ok().assert_json_path("templates", json!(["kez-react", "midone-vue"]));
    http.assert_sent(|request: &Request| {
        let body = String::from_utf8_lossy(request.body());
        body.contains(KEY) && body.contains("test-benefit") && body.contains("28d087c5")
    });

    app.get("/api/pro/files?template=midone-vue")
        .header("authorization", &auth)
        .await
        .assert_ok()
        .assert_json_path("files", json!(["midone-vue/src/App.vue"]));
    let file = app.get("/api/pro/file?path=midone-vue/src/App.vue").header("authorization", &auth).await;
    file.assert_ok();
    assert!(file.text().contains("<p>Hello</p>"));

    // Polar was asked once: the answer is kept.
    http.assert_sent_count(1);
}

#[laravel::test]
async fn nothing_outside_the_templates_or_not_text_is_served(app: Application) {
    let _http = granted();
    let auth = format!("Bearer {KEY}");
    for path in ["../secret.txt", "midone-vue/../../secret.txt", "/etc/passwd", "midone-vue/src/logo.png", "midone-vue/src", ""] {
        app.get(format!("/api/pro/file?path={path}")).header("authorization", &auth).await.assert_status(404);
    }
    app.get("/api/pro/files?template=..").header("authorization", &auth).await.assert_status(404);
    app.get("/api/pro/files?template=nope").header("authorization", &auth).await.assert_status(404);
}

#[laravel::test]
async fn polar_down_is_a_502_not_a_no(app: Application) {
    let _http = client::fake().with("*validate", 500);
    app.get("/api/pro/key").header("authorization", &format!("Bearer {KEY}")).await.assert_status(502);
}
