//! The Pro templates' files, for a buyer's CLI and AI agent: `npx midone-ui pro login <key>`, then
//! the MCP server lists and reads them. The key is the license key Polar gives with every plan
//! (the PRO_BENEFIT_ID benefit); Polar says whether it is still granted, so a yearly plan that
//! ended stops working by itself. The answer is kept for ten minutes.
//!
//! The files are a copy of the buyers' repository on this server (PRO_DIR), sent by
//! `scripts/deploy.sh pro`: text only, every template in its own folder (midone-vue, kez-react).
//!
//!   GET /api/pro/key                     is the key good, and the templates it opens
//!   GET /api/pro/files?template=<name>   every file of one template
//!   GET /api/pro/file?path=<path>        one file's text

use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::path::{Component, Path, PathBuf};

use laravel::cache;
use laravel::http::client;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::config::ProConfig;

const POLAR_VALIDATE: &str = "https://api.polar.sh/v1/customer-portal/license-keys/validate";
/// Larger than any source file; a bigger one is a build output, not something to read.
const MAX_BYTES: u64 = 512 * 1024;
const TEXT: &[&str] = &[
    "ts", "tsx", "js", "jsx", "mjs", "cjs", "vue", "svelte", "html", "css", "scss", "json", "md", "php", "blade.php", "txt", "yml",
    "yaml", "toml", "njk", "svg", "env.example", "lock",
];

fn config() -> ProConfig {
    laravel::config().section::<ProConfig>().clone()
}

/// Whether Polar still grants the key for a Midone plan. Polar unreachable is a 502, not a no.
async fn granted(key: &str) -> laravel::Result<bool> {
    let config = config();
    if config.benefit_id.is_empty() || key.len() > 200 {
        return Ok(false);
    }
    let mut hasher = DefaultHasher::new();
    key.hash(&mut hasher);
    let remembered = format!("pro-key:{:x}", hasher.finish());
    if let Some(answer) = cache::get::<bool>(&remembered).await? {
        return Ok(answer);
    }
    let response = client::post(POLAR_VALIDATE)
        .json(json!({ "key": key, "organization_id": config.organization_id, "benefit_id": config.benefit_id }))
        .accept_json()
        .timeout(10.seconds())
        .await?;
    laravel::abort_if(response.server_error(), 502)?;
    let answer = response.successful() && response.json::<Value>().map(|v| v["status"] == "granted").unwrap_or(false);
    cache::put(&remembered, answer, 10.minutes()).await?;
    Ok(answer)
}

/// The key from `Authorization: Bearer <key>`, granted, or 401.
async fn authorize(request: &Request) -> laravel::Result<()> {
    let key = request.bearer_token().unwrap_or_default().trim().to_owned();
    laravel::abort_if(key.is_empty(), 401)?;
    laravel::abort_unless(granted(&key).await?, 401)?;
    Ok(())
}

fn root() -> PathBuf {
    PathBuf::from(config().dir)
}

/// A relative path inside the copy, plain names only: no `..`, no root, no symlink out.
fn inside(relative: &str) -> Option<PathBuf> {
    let path = Path::new(relative);
    if relative.is_empty() || relative.contains('\\') || !path.components().all(|c| matches!(c, Component::Normal(_))) {
        return None;
    }
    let full = root().join(path);
    let meta = std::fs::symlink_metadata(&full).ok()?;
    (meta.is_file() && meta.len() <= MAX_BYTES).then_some(full)
}

fn is_text(name: &str) -> bool {
    TEXT.iter().any(|ext| name.ends_with(&format!(".{ext}"))) || matches!(name, "README" | "LICENSE" | ".env.example" | "artisan")
}

/// The templates: the copy's top folders.
fn templates() -> Vec<String> {
    let mut names: Vec<String> = std::fs::read_dir(root())
        .into_iter()
        .flatten()
        .flatten()
        .filter(|e| e.file_type().map(|t| t.is_dir()).unwrap_or(false))
        .filter_map(|e| e.file_name().into_string().ok())
        .filter(|n| !n.starts_with('.'))
        .collect();
    names.sort();
    names
}

fn walk(dir: &Path, base: &Path, out: &mut Vec<String>) {
    let Ok(entries) = std::fs::read_dir(dir) else { return };
    for entry in entries.flatten() {
        let Ok(kind) = entry.file_type() else { continue };
        let path = entry.path();
        let name = entry.file_name().to_string_lossy().into_owned();
        if name.starts_with('.') && name != ".env.example" || name == "node_modules" || name == "vendor" {
            continue;
        }
        if kind.is_dir() {
            walk(&path, base, out);
        } else if kind.is_file() && is_text(&name) && entry.metadata().map(|m| m.len() <= MAX_BYTES).unwrap_or(false) {
            if let Ok(relative) = path.strip_prefix(base) {
                out.push(relative.to_string_lossy().replace('\\', "/"));
            }
        }
    }
}

pub async fn key(request: Request) -> laravel::Result<Json<Value>> {
    authorize(&request).await?;
    Ok(Json(json!({ "ok": true, "templates": templates() })))
}

#[laravel::query]
pub struct Files {
    template: Option<String>,
}

pub async fn files(Query(query): Query<Files>, request: Request) -> laravel::Result<Json<Value>> {
    authorize(&request).await?;
    let template = query.template.unwrap_or_default();
    laravel::abort_unless(templates().contains(&template), 404)?;
    let mut out = Vec::new();
    walk(&root().join(&template), &root(), &mut out);
    out.sort();
    Ok(Json(json!({ "template": template, "files": out })))
}

#[laravel::query]
pub struct File {
    path: Option<String>,
}

pub async fn file(Query(query): Query<File>, request: Request) -> laravel::Result<Response> {
    authorize(&request).await?;
    let path = query.path.unwrap_or_default();
    let name = path.rsplit('/').next().unwrap_or_default().to_owned();
    let full = inside(&path).filter(|_| is_text(&name)).or_abort(404)?;
    let text = std::fs::read_to_string(full).ok().or_abort(404)?;
    Ok(text.with_header("content-type", "text/plain; charset=utf-8"))
}
