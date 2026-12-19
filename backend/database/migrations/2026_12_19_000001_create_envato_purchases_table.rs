use laravel::db::AnyTransaction;

/// One ThemeForest purchase of a Midone item, by its purchase code. A code opens the
/// repository for one GitHub account; a refund takes the access back.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("envato_purchases", |table| {
            table.id();
            table.string("code").unique();
            table.foreign_id("envato_buyer_id").constrained().cascade_on_delete();
            table.big_integer("item_id");
            table.string("item_name");
            // "Regular License" or "Extended License".
            table.string("license");
            // As Envato sends them, ISO 8601 with an offset.
            table.string("sold_at");
            table.string("supported_until").nullable();
            // "valid", or "refunded" once Envato stops knowing the code.
            table.string("status").default("valid");
            // The GitHub account the code was used for; one code, one account.
            table.foreign_id("user_id").nullable().constrained().null_on_delete();
            table.timestamp("invited_at").nullable();
            table.timestamp("revoked_at").nullable();
            table.timestamp("checked_at").nullable();
            table.timestamps();

            table.index(["status"]);
        })
        .await
}
