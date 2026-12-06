import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { readDatabaseUrl } from "./readDatabaseUrl.ts";

const MIGRATIONS_FOLDER = "./drizzle";
const SINGLE_CONNECTION = 1;

const connection = postgres(readDatabaseUrl(), { max: SINGLE_CONNECTION });

try {
	await migrate(drizzle(connection), { migrationsFolder: MIGRATIONS_FOLDER });
	console.log("Database migrations are up to date.");
} finally {
	await connection.end();
}
