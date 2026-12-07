import { drizzle } from "drizzle-orm/postgres-js";
import { readDatabaseUrl } from "./readDatabaseUrl";
import * as schema from "./schema";

export const database = drizzle(readDatabaseUrl(), { schema });
