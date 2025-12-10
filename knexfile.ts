import dotenv from "dotenv";
import type {Knex} from "knex";

dotenv.config();

const config: Knex.Config = {
    client: "mysql2",
    connection: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
    },
    migrations: {
        directory: "./src/migrations",
        extension: "ts"
    }
};

export default config;
