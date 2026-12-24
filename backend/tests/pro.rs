//! A buyer's CLI and AI agent reading the Pro templates with their Polar license key: logging in
//! takes a device or a seat (a Polar activation), and every read shows the key and the activation.
//! Polar is faked; the files are tests/fixtures/pro.

use laravel::http::client::{self, Request};
use laravel::testing::prelude::*;

const KEY: &str = "MIDONE-1111-2222";
const ACT: &str = "act-1";

fn granted() -> client::HttpFake {
    client::fake().with("api.polar.sh/v1/customer-portal/license-keys/validate", json!({ "status": "granted", "benefit_id": "test-benefit" }))
}

#[laravel::test]
async fn without_a_key_or_its_activation_nothing_opens_and_polar_is_not_asked(app: Application) {
    let http = client::fake();
    app.get("/api/pro/key").await.assert_status(401);
    app.get("/api/pro/key").header("authorization", &format!("Bearer {KEY}")).await.assert_status(401);
    http.assert_nothing_sent();
}

#[laravel::test]
async fn a_key_polar_does_not_know_took_back_or_of_another_product_opens_nothing(app: Application) {
    let _http = client::fake().with(
        "*validate",
        client::sequence().push(404).push(json!({ "status": "revoked", "benefit_id": "test-benefit" })).push(json!({ "status": "granted", "benefit_id": "another-product" })),
    );
    for key in ["MIDONE-unknown", "MIDONE-revoked", "MIDONE-other"] {
        app.get("/api/pro/key").header("authorization", &format!("Bearer {key}")).header("x-pro-activation", ACT).await.assert_status(401);
    }
}

#[laravel::test]
async fn a_granted_key_and_activation_list_and_read_the_templates(app: Application) {
    let http = granted();
    let auth = format!("Bearer {KEY}");
    let key = app.get("/api/pro/key").header("authorization", &auth).header("x-pro-activation", ACT).await;
    key.assert_ok().assert_json_path("templates", json!(["kez-react", "midone-vue"]));
    http.assert_sent(|request: &Request| {
        let body = String::from_utf8_lossy(request.body());
        body.contains(KEY) && body.contains(ACT) && body.contains("28d087c5")
    });
    app.get("/api/pro/files?template=midone-vue")
        .header("authorization", &auth)
        .header("x-pro-activation", ACT)
        .await
        .assert_ok()
        .assert_json_path("files", json!(["midone-vue/src/App.vue"]));
    let file = app.get("/api/pro/file?path=midone-vue/src/App.vue").header("authorization", &auth).header("x-pro-activation", ACT).await;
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
        app.get(format!("/api/pro/file?path={path}")).header("authorization", &auth).header("x-pro-activation", ACT).await.assert_status(404);
    }
    app.get("/api/pro/files?template=..").header("authorization", &auth).header("x-pro-activation", ACT).await.assert_status(404);
}

#[laravel::test]
async fn logging_in_takes_a_seat_named_after_the_machine(app: Application) {
    let http = client::fake().with("*activate", json!({ "id": ACT, "license_key": { "benefit_id": "test-team", "limit_activations": 10 } }));
    let answer = app.post("/api/pro/activate").json(json!({ "key": KEY, "label": "ada on studio-mac" })).await;
    answer.assert_ok().assert_json_path("activation", json!(ACT)).assert_json_path("limit", json!(10));
    http.assert_sent(|request: &Request| request.url().ends_with("/activate") && String::from_utf8_lossy(request.body()).contains("ada on studio-mac"));
}

#[laravel::test]
async fn when_every_seat_is_taken_it_says_so(app: Application) {
    let _http = client::fake().with("*activate", client::response().status(403).json(json!({ "detail": "License key only allows 10 activations." })));
    app.post("/api/pro/activate").json(json!({ "key": KEY, "label": "x" })).await.assert_status(409).assert_json_path("error", json!("full"));
}

#[laravel::test]
async fn a_key_of_another_product_takes_nothing_and_its_activation_is_given_back(app: Application) {
    let http = client::fake()
        .with("*deactivate", 204)
        .with("*activate", json!({ "id": ACT, "license_key": { "benefit_id": "another-product", "limit_activations": 3 } }));
    app.post("/api/pro/activate").json(json!({ "key": KEY, "label": "x" })).await.assert_status(401);
    http.assert_sent(|request: &Request| request.url().ends_with("/deactivate"));
}

#[laravel::test]
async fn logging_out_gives_the_seat_back(app: Application) {
    let http = client::fake().with("*deactivate", 204);
    app.post("/api/pro/deactivate").json(json!({ "key": KEY, "activation": ACT })).await.assert_ok().assert_json_path("released", json!(true));
    http.assert_sent(|request: &Request| String::from_utf8_lossy(request.body()).contains(ACT));
}

#[laravel::test]
async fn polar_down_is_a_502_not_a_no(app: Application) {
    let _http = client::fake().with("*validate", 500);
    app.get("/api/pro/key").header("authorization", &format!("Bearer {KEY}")).header("x-pro-activation", ACT).await.assert_status(502);
}
