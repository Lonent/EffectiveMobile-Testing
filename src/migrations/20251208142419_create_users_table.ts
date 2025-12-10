import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable("users", (table) => {
        table.increments("id").primary();
        table.string('name', 100).notNullable();
        table.date('birth').notNullable();
        table.string('email', 100).unique();
        table.boolean('isAdmin').defaultTo(false);
        table.boolean('status').defaultTo(true);
    });
}

export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable("users");
}