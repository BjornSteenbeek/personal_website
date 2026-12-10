export type Seeder<Transaction> = {
	name: string;
	seed: (transaction: Transaction) => Promise<unknown>;
};

export type SeederRecords<Transaction> = {
	createTableIfMissing: () => Promise<void>;
	readRanSeederNames: () => Promise<string[]>;
	inTransaction: (
		work: (transaction: Transaction) => Promise<void>,
	) => Promise<void>;
	recordSeeder: (transaction: Transaction, name: string) => Promise<void>;
};

export async function runPendingSeeders<Transaction>(
	seeders: Seeder<Transaction>[],
	records: SeederRecords<Transaction>,
): Promise<string[]> {
	await records.createTableIfMissing();
	const ranSeederNames = new Set(await records.readRanSeederNames());
	const pendingSeeders = seeders.filter(
		(seeder) => !ranSeederNames.has(seeder.name),
	);

	for (const seeder of pendingSeeders) {
		await records.inTransaction(async (transaction) => {
			await seeder.seed(transaction);
			await records.recordSeeder(transaction, seeder.name);
		});
	}

	return pendingSeeders.map((seeder) => seeder.name);
}
