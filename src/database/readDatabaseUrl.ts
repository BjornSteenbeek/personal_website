type DatabaseEnvironment = Record<string, string | undefined>;

export function readDatabaseUrl(
	environment: DatabaseEnvironment = process.env,
): string {
	const databaseUrl = environment.DATABASE_URL;

	if (!databaseUrl) {
		throw new Error(
			"DATABASE_URL is not set, so there is no database to connect to.",
		);
	}

	return databaseUrl;
}
