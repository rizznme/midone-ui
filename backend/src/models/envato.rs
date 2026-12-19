use laravel::model::model;
use laravel::time::Timestamp;

/// Someone who bought a Midone item on ThemeForest and came to claim the repository.
#[model]
pub struct EnvatoBuyer {
    pub id: u64,
    pub username: String,
    pub email: String,
    pub first_name: String,
    pub surname: String,
    pub country: String,
    pub image: Option<String>,
    pub user_id: Option<u64>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

/// One ThemeForest purchase, by its purchase code.
#[model]
pub struct EnvatoPurchase {
    pub id: u64,
    #[serde(skip)]
    pub code: String,
    pub envato_buyer_id: u64,
    pub item_id: i64,
    pub item_name: String,
    pub license: String,
    pub sold_at: String,
    pub supported_until: Option<String>,
    pub status: String,
    pub user_id: Option<u64>,
    pub invited_at: Option<Timestamp>,
    pub revoked_at: Option<Timestamp>,
    pub checked_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl EnvatoPurchase {
    /// The code as people may see it: enough to tell two apart, not enough to use one.
    pub fn masked_code(&self) -> String {
        let tail: String = self.code.chars().rev().take(4).collect::<Vec<_>>().into_iter().rev().collect();
        format!("…{tail}")
    }
}
