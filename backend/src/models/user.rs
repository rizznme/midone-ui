use laravel::auth::social::Provider;
use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::model;
use laravel::time::Timestamp;

/// Someone who signed in, with GitHub, Google or a code sent by email. Left4code is one of
/// them, with the role "author".
#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: u64,
    pub name: String,
    pub nickname: String,
    pub avatar: Option<String>,
    #[serde(skip)]
    pub email: String,
    #[serde(skip)]
    pub password: Option<PasswordHash>,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    #[serde(skip)]
    pub provider: Option<Provider>,
    #[serde(skip)]
    pub provider_id: Option<String>,
    pub role: String,
    pub trusted: bool,
    pub banned: bool,
    pub buyer: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl User {
    pub fn is_author(&self) -> bool {
        self.role == "author"
    }

    /// Signed in with GitHub, so `nickname` is their GitHub username: the account the claim
    /// page may invite to a repository. Google and email accounts have no GitHub account.
    pub fn is_github(&self) -> bool {
        self.provider.as_ref().is_some_and(|provider| provider.as_str() == Provider::GITHUB.as_str())
    }

    /// The account with this address, if any. Only ever asked with an address someone has
    /// shown is theirs (a provider verified it, or they typed the code sent to it).
    pub async fn with_email(email: &str) -> laravel::Result<Option<User>> {
        if email.is_empty() {
            return Ok(None);
        }
        User::query().filter(User::email.eq(email)).order_by(User::id.asc()).first().await
    }
}
