import { defineConfig } from "drizzle-kit";
import { readDatabaseUrl } from "./src/database/readDatabaseUrl";

export default defineConfig({
	dialect: "postgresql",
	schema: "./src/database/schema.ts",
	out: "./drizzle",
	dbCredentials: {
		url: readDatabaseUrl(),
	},
});
