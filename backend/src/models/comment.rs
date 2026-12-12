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

/// The templates that have a discussion.
pub const TEMPLATES: [&str; 5] = ["vue", "react", "svelte", "html", "laravel"];
