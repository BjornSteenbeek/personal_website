import { drizzle } from "drizzle-orm/postgres-js";
import { readDatabaseUrl } from "./readDatabaseUrl";
import * as schema from "./schema";

function connectToDatabase() {
	return drizzle(readDatabaseUrl(), { schema });
}

type Database = ReturnType<typeof connectToDatabase>;

const openConnection: { database?: Database } = {};

export function getDatabase() {
	openConnection.database ??= connectToDatabase();
	return openConnection.database;
}
