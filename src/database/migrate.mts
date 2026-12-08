import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";
import { readDatabaseUrl } from "./readDatabaseUrl.ts";

const migrationsFolder = "./drizzle";
const singleConnection = 1;

const connection = postgres(readDatabaseUrl(), { max: singleConnection });

try {
	await migrate(drizzle(connection), { migrationsFolder });
	console.log("Database migrations are up to date.");
} finally {
	await connection.end();
}
