use laravel::console::{Console, command};
use laravel::model::create;
use laravel::time::ToSpan;

use crate::models::{Comment, User};

const PEOPLE: [(&str, &str, &str, bool, bool); 6] = [
    // name, GitHub username, role, trusted, bought
    ("Left4code", "rizznme", "author", true, false),
    ("Marco Bianchi", "mbianchi-dev", "member", true, true),
    ("Jonas Weber", "jweber92", "member", true, false),
    ("Priya Nair", "priyanair", "member", true, true),
    ("Tom Hollis", "thollis", "member", false, false),
    ("Siti Rahmawati", "sitirahma", "member", false, true),
];

/// (template, who, hours ago, text, [(who, hours ago, text)], status)
type Thread = (&'static str, &'static str, i64, &'static str, &'static [(&'static str, i64, &'static str)], &'static str);
const THREADS: &[Thread] = &[
    ("vue", "mbianchi-dev", 72, "Does the top menu work on phones too? I need it for a client project.", &[("rizznme", 60, "Yes: on a phone both menus fold into one that slides in from the side. Try the live demo at a narrow width.")], "visible"),
    ("vue", "priyanair", 30, "Moved our dashboard over in an afternoon. AGENTS.md made Claude write pages that match the rest.", &[], "visible"),
    ("vue", "jweber92", 8, "Is there a way to start with only the dashboard and the menu, and add pages later?", &[("rizznme", 6, "Yes. Delete the pages you don't need and their lines in src/menu.ts and src/router.ts; the guide has a section on it."), ("jweber92", 5, "Perfect, thanks!")], "visible"),
    ("vue", "thollis", 1, "Is there an RTL version?", &[], "pending"),
    ("react", "priyanair", 50, "Which React Router mode does it use, data or declarative?", &[("rizznme", 44, "Declarative routes in src/router.tsx, each page loaded on demand. Moving to data routers is straightforward if you want loaders.")], "visible"),
    ("react", "sitirahma", 2, "Does it work with Next.js?", &[], "pending"),
    ("html", "jweber92", 40, "Can I drop these pages into a Django project?", &[("rizznme", 36, "Yes: npm run build gives plain HTML in dist/. Copy a page into your templates and keep the assets folder.")], "visible"),
    ("laravel", "mbianchi-dev", 20, "No database to start is great. How do I swap the demo data for my models?", &[("rizznme", 18, "Each page reads app/Demo/<Page>.php. Replace a key with your query in routes/web.php; the view keeps the same names.")], "visible"),
];

/// Sample discussions, to try the pages and the moderation. On a laptop by default (sign in as
/// any of them with /auth/dev/<username>); on the live site only with --live, for a short test,
/// and taken away again with --remove.
#[command("discussion:sample")]
pub async fn sample(
    /// Only this template's discussion, such as vue.
    #[arg(long)]
    only: Option<String>,
    /// Allow it outside a laptop: the comments are seen by everyone until --remove.
    #[arg(long)]
    live: bool,
    /// Take the sample people away, and with them every comment they wrote and the replies under those.
    #[arg(long)]
    remove: bool,
    console: &mut Console,
) -> laravel::Result<u8> {
    if remove {
        // Sample people have no GitHub account; real ones always do.
        let samples: Vec<&str> = PEOPLE.iter().filter(|person| person.2 != "author").map(|person| person.1).collect();
        let people = User::query().filter(User::provider.is_null() & User::nickname.is_in(samples)).get().await?;
        let ids: Vec<u64> = people.iter().map(|user| user.id).collect();
        let theirs = Comment::query().filter(Comment::user_id.is_in(ids.iter().copied())).get().await?;
        let threads: Vec<u64> = theirs.iter().map(|comment| comment.id).collect();
        Comment::query().filter(Comment::parent_id.is_in(threads.iter().copied())).delete().await?;
        Comment::query().filter(Comment::user_id.is_in(ids.iter().copied())).delete().await?;
        User::query().filter(User::id.is_in(ids.iter().copied())).delete().await?;
        console.success(format!("Removed {} sample people and their discussions.", people.len()));
        return Ok(0);
    }
    if !laravel::config().app.env.is_local() && !live {
        console.error("These are sample people and comments: on the live site only with --live, and --remove after.");
        return Ok(1);
    }
    let mut ids = std::collections::HashMap::new();
    for (name, nickname, role, trusted, buyer) in PEOPLE {
        let user = match User::first_where(User::nickname.eq(nickname)).await? {
            Some(user) => user,
            None => create!(User { name, nickname, email: "", role, trusted, banned: false, buyer }).await?,
        };
        ids.insert(nickname, user.id);
    }
    let at = |hours: i64| laravel::now() - hours.hours();
    for &(template, who, hours, body, replies, status) in THREADS {
        if only.as_deref().is_some_and(|only| only != template) {
            continue;
        }
        let comment = create!(Comment {
            template,
            user_id: ids[who],
            parent_id: None::<u64>,
            body,
            status,
            created_at: at(hours),
            updated_at: at(hours),
        })
        .await?;
        for &(by, hours, text) in replies {
            create!(Comment {
                template,
                user_id: ids[by],
                parent_id: Some(comment.id),
                body: text,
                status: "visible",
                created_at: at(hours),
                updated_at: at(hours),
            })
            .await?;
        }
    }
    console.success(format!(
        "Sample discussions on {}. Take them away with discussion:sample --remove.",
        only.as_deref().unwrap_or("vue, react, html and laravel")
    ));
    Ok(0)
}
