import postgres from "postgres";
import { readDatabaseUrl } from "./readDatabaseUrl.ts";
import { loadSeeders } from "./seeding/loadSeeders.ts";
import { postgresSeederRecords } from "./seeding/postgresSeederRecords.ts";
import { runPendingSeeders } from "./seeding/runPendingSeeders.ts";

const seedersFolder = new URL("./seeders/", import.meta.url);
const singleConnection = 1;

const ignoreNotice = () => {};

const connection = postgres(readDatabaseUrl(), {
	max: singleConnection,
	onnotice: ignoreNotice,
});

try {
	const seeders = await loadSeeders(seedersFolder);
	const ranSeederNames = await runPendingSeeders(
		seeders,
		postgresSeederRecords(connection),
	);
	for (const seederName of ranSeederNames) {
		console.log(`Ran seeder ${seederName}.`);
	}
	console.log("Database seeders are up to date.");
} finally {
	await connection.end();
}
