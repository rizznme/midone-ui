use laravel::auth::social::Provider;
use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::model;
use laravel::time::Timestamp;

/// Someone who signed in with GitHub. Left4code is one of them, with the role "author".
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
}
