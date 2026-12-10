import { describe, expect, it } from "vitest";
import {
	runPendingSeeders,
	type Seeder,
	type SeederRecords,
} from "./runPendingSeeders";

type FakeTransaction = { recordedNames: string[] };

function createFakeRecords(alreadyRanNames: string[] = []) {
	const committedNames = [...alreadyRanNames];
	const records: SeederRecords<FakeTransaction> = {
		createTableIfMissing: async () => {},
		readRanSeederNames: async () => [...committedNames],
		inTransaction: async (work) => {
			const transaction: FakeTransaction = { recordedNames: [] };
			await work(transaction);
			committedNames.push(...transaction.recordedNames);
		},
		recordSeeder: async (transaction, name) => {
			transaction.recordedNames.push(name);
		},
	};
	return { records, committedNames };
}

function createSeeder(
	name: string,
	ranSeederNames: string[],
): Seeder<FakeTransaction> {
	return {
		name,
		seed: async () => {
			ranSeederNames.push(name);
		},
	};
}

describe("runPendingSeeders", () => {
	it("runs every seeder in order and records it", async () => {
		const ranSeederNames: string[] = [];
		const { records, committedNames } = createFakeRecords();
		const seeders = ["0001_first", "0002_second"].map((name) =>
			createSeeder(name, ranSeederNames),
		);

		await runPendingSeeders(seeders, records);

		expect(ranSeederNames).toEqual(["0001_first", "0002_second"]);
		expect(committedNames).toEqual(["0001_first", "0002_second"]);
	});

	it("skips seeders that already ran", async () => {
		const ranSeederNames: string[] = [];
		const { records } = createFakeRecords(["0001_first"]);
		const seeders = ["0001_first", "0002_second", "0003_third"].map((name) =>
			createSeeder(name, ranSeederNames),
		);

		const reportedNames = await runPendingSeeders(seeders, records);

		expect(ranSeederNames).toEqual(["0002_second", "0003_third"]);
		expect(reportedNames).toEqual(["0002_second", "0003_third"]);
	});

	it("runs nothing on a second run", async () => {
		const ranSeederNames: string[] = [];
		const { records } = createFakeRecords();
		const seeders = [createSeeder("0001_first", ranSeederNames)];

		await runPendingSeeders(seeders, records);
		await runPendingSeeders(seeders, records);

		expect(ranSeederNames).toEqual(["0001_first"]);
	});

	it("does not record a failing seeder and stops before the next one", async () => {
		const ranSeederNames: string[] = [];
		const { records, committedNames } = createFakeRecords();
		const failingSeeder: Seeder<FakeTransaction> = {
			name: "0002_failing",
			seed: async () => {
				throw new Error("Seeder failed");
			},
		};
		const seeders = [
			createSeeder("0001_first", ranSeederNames),
			failingSeeder,
			createSeeder("0003_third", ranSeederNames),
		];

		await expect(runPendingSeeders(seeders, records)).rejects.toThrow(
			"Seeder failed",
		);

		expect(committedNames).toEqual(["0001_first"]);
		expect(ranSeederNames).toEqual(["0001_first"]);
	});
});
