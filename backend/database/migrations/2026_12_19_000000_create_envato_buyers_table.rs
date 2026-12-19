use laravel::db::AnyTransaction;

/// ThemeForest buyers who claimed the GitHub repository: who they are on Envato, kept so
/// Left4code knows its buyers. Filled from "Login with Envato", or from a purchase code
/// (then only the username is known).
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("envato_buyers", |table| {
            table.id();
            // The Envato username, which never changes.
            table.string("username").unique();
            table.string("email").default("");
            table.string("first_name").default("");
            table.string("surname").default("");
            table.string("country").default("");
            table.string("image").nullable();
            // The GitHub account they claimed with, once they have.
            table.foreign_id("user_id").nullable().constrained().null_on_delete();
            table.timestamps();
        })
        .await
}
