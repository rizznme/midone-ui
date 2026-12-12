use laravel::db::AnyTransaction;

/// The discussion under each template, ThemeForest-style: comments, and replies one level deep.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("comments", |table| {
            table.id();
            // vue, react, html or laravel.
            table.string("template");
            table.foreign_id("user_id").constrained().cascade_on_delete();
            // The comment a reply answers; null for a comment.
            table.foreign_id("parent_id").nullable().references("comments").cascade_on_delete();
            table.text("body");
            // "pending" until a first comment is approved, "visible", or "hidden" by the author.
            table.string("status").default("visible");
            table.timestamps();

            table.index(["template", "status"]);
        })
        .await
}
