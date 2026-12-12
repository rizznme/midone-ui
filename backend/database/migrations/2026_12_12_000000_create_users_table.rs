use laravel::db::AnyTransaction;

/// Everyone who has signed in with GitHub to join a discussion. There are no passwords.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("users", |table| {
            table.id();
            table.string("name");
            // The GitHub username, shown as @nickname.
            table.string("nickname");
            table.string("avatar").nullable();
            // Only for telling them about replies; never shown. Empty when GitHub keeps it private.
            table.string("email").default("");
            table.string("password").nullable();
            table.remember_token();
            table.string("provider").nullable();
            table.string("provider_id").nullable();
            // "member", or "author" for Left4code: replies with the Author badge and moderates.
            table.string("role").default("member");
            // Their first comment was approved, so the next ones show right away.
            table.boolean("trusted").default(false);
            table.boolean("banned").default(false);
            // Bought Midone Templates: the Purchased badge. Set from the checkout, later.
            table.boolean("buyer").default(false);
            table.timestamps();

            table.unique(["provider", "provider_id"]);
        })
        .await
}
