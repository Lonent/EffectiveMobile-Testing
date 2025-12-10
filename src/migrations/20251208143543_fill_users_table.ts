import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  const users = [
    {
      name: "Alice Johnson",
      birth: "1990-05-12",
      email: "alice@example.com",
      isAdmin: false,
      status: true
    },
    {
      name: "Bob Smith",
      birth: "1985-10-03",
      email: "bob@example.com",
      isAdmin: true,
      status: true
    },
    {
      name: "Charlie Brown",
      birth: "1998-02-21",
      email: "charlie@example.com",
      isAdmin: false,
      status: false
    },
    {
      name: "Diana Prince",
      birth: "1993-07-17",
      email: "diana@example.com",
      isAdmin: false,
      status: true
    },
    {
      name: "Edward Wilson",
      birth: "1988-12-30",
      email: "edward@example.com",
      isAdmin: false,
      status: true
    },
  ];

  await knex("users").insert(users);
}

export async function down(knex: Knex): Promise<void> {
  await knex("users")
    .whereIn("email", [
      "alice@example.com",
      "bob@example.com",
      "charlie@example.com",
      "diana@example.com",
      "edward@example.com"
    ])
    .delete();
}