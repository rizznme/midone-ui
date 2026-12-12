use app::models::User;
use laravel::auth::social::{self, Provider};
use laravel::model::create;
use laravel::testing::prelude::*;

async fn person(nickname: &str, role: &str, trusted: bool) -> User {
    create!(User {
        name: nickname,
        nickname,
        email: "",
        role,
        trusted,
        banned: false,
        buyer: false,
    })
    .await
    .unwrap()
}

async fn post(app: &Application, user: &User, body: &str) -> serde_json::Value {
    app.post("/api/templates/vue/comments")
        .acting_as(user)
        .json(json!({ "body": body }))
        .await
        .assert_created()
        .json()
}

#[laravel::test]
async fn signing_in_with_github_comes_back_to_the_page(app: Application) {
    let _social = social::fake().with(
        Provider::GITHUB,
        social::User::fake("4242")
            .name("Ada Lovelace")
            .verified_email("ada@example.com"),
    );

    let started = app.get("/auth/github/redirect?back=/templates/vue/discussion/").await;
    started.assert_redirect();
    app.get("/auth/github/callback")
        .with_cookies_from(&started)
        .await
        .assert_redirect_to("/templates/vue/discussion/");

    // The fake has no GitHub username, so the account's ID stands in for it.
    app.assert_database_has(
        "users",
        json!({ "name": "Ada Lovelace", "nickname": "4242", "email": "ada@example.com", "provider_id": "4242", "role": "member" }),
    )
    .await;
}

#[laravel::test]
async fn coming_back_never_leaves_the_site(app: Application) {
    let _social = social::fake().with(Provider::GITHUB, social::User::fake("1").name("Eve"));

    let started = app.get("/auth/github/redirect?back=//evil.example.com/").await;
    app.get("/auth/github/callback")
        .with_cookies_from(&started)
        .await
        .assert_redirect_to("/templates/");
}

#[laravel::test]
async fn a_first_comment_waits_and_only_its_writer_sees_it(app: Application) {
    let ada = person("ada", "member", false).await;
    let comment = post(&app, &ada, "Does it work with Nuxt?").await;
    assert_eq!(comment["status"], "pending");

    app.get("/api/templates/vue/comments")
        .await
        .assert_ok()
        .assert_json(json!({ "count": 0, "items": [] }));
    app.get("/api/templates/vue/comments")
        .acting_as(&ada)
        .await
        .assert_ok()
        .assert_json_count_at("items", 1)
        .assert_json(json!({ "count": 0, "items": [{ "status": "pending", "mine": true }] }));
}

#[laravel::test]
async fn approving_a_first_comment_trusts_its_writer(app: Application) {
    let author = person("rizznme", "author", true).await;
    let ada = person("ada", "member", false).await;
    let first = post(&app, &ada, "Does it work with Nuxt?").await;

    app.patch(format!("/api/admin/comments/{}", first["id"]))
        .acting_as(&author)
        .json(json!({ "status": "visible" }))
        .await
        .assert_ok();

    // As the next request would load her: from the database, trusted now.
    let ada = User::find(ada.id).await.unwrap().unwrap();
    assert!(ada.trusted);
    let second = post(&app, &ada, "Thanks, it does.").await;
    assert_eq!(second["status"], "visible");
    app.get("/api/templates/vue/comments")
        .await
        .assert_ok()
        .assert_json(json!({ "count": 2 }));
}

#[laravel::test]
async fn the_author_replies_under_a_comment(app: Application) {
    let author = person("rizznme", "author", true).await;
    let ada = person("ada", "member", true).await;
    let question = post(&app, &ada, "Is there a top menu?").await;

    app.post("/api/templates/vue/comments")
        .acting_as(&author)
        .json(json!({ "body": "Yes, in every theme.", "parent_id": question["id"] }))
        .await
        .assert_created();

    app.get("/api/templates/vue/comments").await.assert_ok().assert_json(json!({
        "count": 2,
        "items": [{ "body": "Is there a top menu?", "replies": [{ "body": "Yes, in every theme.", "user": { "author": true } }] }]
    }));
}

#[laravel::test]
async fn replies_go_one_level_deep_and_stay_on_their_template(app: Application) {
    let ada = person("ada", "member", true).await;
    let question = post(&app, &ada, "Is there a top menu?").await;
    let reply = app
        .post("/api/templates/vue/comments")
        .acting_as(&ada)
        .json(json!({ "body": "Found it.", "parent_id": question["id"] }))
        .await
        .assert_created()
        .json();

    app.post("/api/templates/vue/comments")
        .acting_as(&ada)
        .json(json!({ "body": "Deeper", "parent_id": reply["id"] }))
        .await
        .assert_unprocessable();
    app.post("/api/templates/react/comments")
        .acting_as(&ada)
        .json(json!({ "body": "Elsewhere", "parent_id": question["id"] }))
        .await
        .assert_unprocessable();
}

#[laravel::test]
async fn guests_and_members_cant_post_or_moderate_where_they_shouldnt(app: Application) {
    let ada = person("ada", "member", true).await;
    app.post("/api/templates/vue/comments")
        .json(json!({ "body": "Hi" }))
        .await
        .assert_unauthorized();
    app.get("/api/admin/comments").acting_as(&ada).await.assert_forbidden();
    app.get("/api/templates/angular/comments").await.assert_not_found();
    app.post("/api/templates/vue/comments")
        .acting_as(&ada)
        .json(json!({ "body": "   " }))
        .await
        .assert_unprocessable();
}

#[laravel::test]
async fn banning_hides_comments_and_stops_posting(app: Application) {
    let author = person("rizznme", "author", true).await;
    let spammer = person("spam", "member", true).await;
    post(&app, &spammer, "Buy cheap things").await;

    app.patch(format!("/api/admin/users/{}", spammer.id))
        .acting_as(&author)
        .json(json!({ "banned": true }))
        .await
        .assert_ok();

    app.get("/api/templates/vue/comments")
        .await
        .assert_ok()
        .assert_json(json!({ "count": 0 }));
    let banned = User::find(spammer.id).await.unwrap().unwrap();
    app.post("/api/templates/vue/comments")
        .acting_as(&banned)
        .json(json!({ "body": "Again" }))
        .await
        .assert_forbidden();
}

#[laravel::test]
async fn people_take_back_their_own_comments_only(app: Application) {
    let ada = person("ada", "member", true).await;
    let bob = person("bob", "member", true).await;
    let comment = post(&app, &ada, "Typo").await;

    app.delete(format!("/api/comments/{}", comment["id"]))
        .acting_as(&bob)
        .await
        .assert_forbidden();
    app.delete(format!("/api/comments/{}", comment["id"]))
        .acting_as(&ada)
        .await
        .assert_no_content();
    app.get("/api/templates/vue/comments")
        .await
        .assert_ok()
        .assert_json(json!({ "count": 0 }));
}
