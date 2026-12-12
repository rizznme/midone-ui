use laravel::console::{Console, command};
use laravel::model::update;

use crate::models::User;

/// Make a GitHub account the author: replies carry the Author badge, and it moderates.
/// The account signs in with GitHub once first, so it exists here.
#[command("author:make")]
pub async fn make_author(
    /// The GitHub username, such as rizznme.
    nickname: String,
    console: &mut Console,
) -> laravel::Result<u8> {
    let Some(mut user) = User::first_where(User::nickname.eq(&nickname)).await? else {
        console.error(format!(
            "No one called {nickname} has signed in yet. Sign in with GitHub on the site first."
        ));
        return Ok(1);
    };
    update!(user {
        role: "author",
        trusted: true
    })
    .await?;
    console.success(format!("{nickname} is the author now."));
    Ok(0)
}
