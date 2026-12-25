use laravel::model::model;
use laravel::time::Timestamp;

/// A comment on a template, or a reply to one (parent_id).
#[model]
pub struct Comment {
    pub id: u64,
    pub template: String,
    pub user_id: u64,
    pub parent_id: Option<u64>,
    pub body: String,
    pub status: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

/// The templates that have a discussion: the store's ids (site/lib/store.ts TEMPLATES), Midone's,
/// Kez's, Rocketman's and Tailwise's.
pub const TEMPLATES: [&str; 18] = [
    "vue", "react", "svelte", "html", "laravel", "kez-react", "kez-vue", "kez-svelte", "kez-html", "kez-laravel",
    "rocketman-vue", "rocketman-react", "rocketman-html", "rocketman-laravel",
    "tailwise-vue", "tailwise-react", "tailwise-html", "tailwise-laravel",
];
