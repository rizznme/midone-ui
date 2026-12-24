//! The Pro templates' files, for a buyer's CLI and AI agent: `npx midone-ui pro login <key>`, then
//! the MCP server lists and reads them. The key is the license key Polar gives with every plan (a
//! PRO_BENEFIT_IDS benefit): a personal key works on 3 devices, a Team key for 10 people. Logging in
//! takes one of them (a Polar activation, named after the machine); logging out, or the buyer in
//! Polar's portal, gives it back. Polar says whether the key and its activation still hold, so a
//! yearly plan that ended stops working by itself. The answer is kept for ten minutes.
//!
//! The files are a copy of the buyers' repository on this server (PRO_DIR), sent by
//! `scripts/deploy.sh pro`: text only, every template in its own folder (midone-vue, kez-react).
//!
//!   POST /api/pro/activate   { key, label }: takes a device or seat, gives its activation id
//!   POST /api/pro/deactivate { key, activation }: gives it back
//!   GET /api/pro/key                     is the key good, and the templates it opens
//!   GET /api/pro/files?template=<name>   every file of one template
//!   GET /api/pro/file?path=<path>        one file's text
//!
//! The GETs take the key as `Authorization: Bearer <key>` and the activation as `X-Pro-Activation`.

use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::path::{Component, Path, PathBuf};

use laravel::cache;
use laravel::http::client;
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::config::ProConfig;

const POLAR: &str = "https://api.polar.sh/v1/customer-portal/license-keys";
/// Larger than any source file; a bigger one is a build output, not something to read.
const MAX_BYTES: u64 = 512 * 1024;
const TEXT: &[&str] = &[
    "ts", "tsx", "js", "jsx", "mjs", "cjs", "vue", "svelte", "html", "css", "scss", "json", "md", "php", "blade.php", "txt", "yml",
    "yaml", "toml", "njk", "svg", "env.example", "lock",
];

fn config() -> ProConfig {
    laravel::config().section::<ProConfig>().clone()
}

/// The benefits whose keys open the files: a personal one and a Team one.
fn benefits() -> Vec<String> {
    config().benefit_ids.split(',').map(|b| b.trim().to_owned()).filter(|b| !b.is_empty()).collect()
}

fn opens(benefit: &Value) -> bool {
    benefit.as_str().is_some_and(|b| benefits().iter().any(|ours| ours == b))
}

/// Whether Polar still grants the key and this activation of it, for one of our benefits. Polar
/// unreachable is a 502, not a no.
async fn granted(key: &str, activation: &str) -> laravel::Result<bool> {
    if benefits().is_empty() || key.len() > 200 || activation.len() > 64 {
        return Ok(false);
    }
    let mut hasher = DefaultHasher::new();
    (key, activation).hash(&mut hasher);
    let remembered = format!("pro-key:{:x}", hasher.finish());
    if let Some(answer) = cache::get::<bool>(&remembered).await? {
        return Ok(answer);
    }
    let response = client::post(format!("{POLAR}/validate"))
        .json(json!({ "key": key, "organization_id": config().organization_id, "activation_id": activation }))
        .accept_json()
        .timeout(10.seconds())
        .await?;
    laravel::abort_if(response.server_error(), 502)?;
    let answer = response.successful()
        && response.json::<Value>().map(|v| v["status"] == "granted" && opens(&v["benefit_id"])).unwrap_or(false);
    cache::put(&remembered, answer, 10.minutes()).await?;
    Ok(answer)
}

/// The key and its activation from the request's headers, granted, or 401.
async fn authorize(request: &Request) -> laravel::Result<()> {
    let key = request.bearer_token().unwrap_or_default().trim().to_owned();
    let activation = request.header("x-pro-activation").unwrap_or_default().trim().to_owned();
    laravel::abort_if(key.is_empty() || activation.is_empty(), 401)?;
    laravel::abort_unless(granted(&key, &activation).await?, 401)?;
    Ok(())
}

#[laravel::input]
pub struct Activate {
    key: String,
    #[serde(default)]
    label: String,
}

/// Takes a device (personal key) or a seat (Team key). All taken: 409, with how to free one.
pub async fn activate(request: Request) -> laravel::Result<Response> {
    let input: Activate = request.parse()?;
    let key = input.key.trim();
    laravel::abort_if(key.is_empty() || key.len() > 200, 401)?;
    let label: String = input.label.chars().take(80).collect();
    let response = client::post(format!("{POLAR}/activate"))
        .json(json!({ "key": key, "organization_id": config().organization_id, "label": if label.is_empty() { "a device".to_owned() } else { label } }))
        .accept_json()
        .timeout(10.seconds())
        .await?;
    laravel::abort_if(response.server_error(), 502)?;
    if response.status() == 403 {
        let limit = response.json::<Value>().ok().and_then(|v| v["detail"].as_str().map(str::to_owned)).unwrap_or_default();
        return Ok((StatusCode::CONFLICT, Json(json!({ "error": "full", "detail": limit }))).into_response());
    }
    laravel::abort_unless(response.successful(), 401)?;
    let activation: Value = response.json()?;
    let id = activation["id"].as_str().unwrap_or_default().to_owned();
    // A key of some other product of ours takes nothing here: give the activation straight back.
    if !opens(&activation["license_key"]["benefit_id"]) {
        let _ = client::post(format!("{POLAR}/deactivate"))
            .json(json!({ "key": key, "organization_id": config().organization_id, "activation_id": id }))
            .timeout(10.seconds())
            .await;
        return Err(laravel::abort(401));
    }
    let limit = activation["license_key"]["limit_activations"].as_u64();
    Ok(Json(json!({ "activation": id, "limit": limit, "templates": templates() })).into_response())
}

#[laravel::input]
pub struct Deactivate {
    key: String,
    activation: String,
}

/// Gives a device or seat back.
pub async fn deactivate(request: Request) -> laravel::Result<Json<Value>> {
    let input: Deactivate = request.parse()?;
    let response = client::post(format!("{POLAR}/deactivate"))
        .json(json!({ "key": input.key.trim(), "organization_id": config().organization_id, "activation_id": input.activation.trim() }))
        .timeout(10.seconds())
        .await?;
    laravel::abort_if(response.server_error(), 502)?;
    Ok(Json(json!({ "released": response.successful() })))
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
