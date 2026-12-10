import { readdir } from "node:fs/promises";
import type { TransactionSql } from "postgres";
import {
	listSeederFileNames,
	seederNameFromFileName,
} from "./listSeederFileNames.ts";
import type { Seeder } from "./runPendingSeeders.ts";

type SeederModule = {
	seed?: Seeder<TransactionSql>["seed"];
};

async function loadSeeder(
	seedersFolder: URL,
	fileName: string,
): Promise<Seeder<TransactionSql>> {
	const seederModule: SeederModule = await import(
		new URL(fileName, seedersFolder).href
	);

	if (typeof seederModule.seed !== "function") {
		throw new Error(`Seeder ${fileName} does not export a seed function.`);
	}

	return { name: seederNameFromFileName(fileName), seed: seederModule.seed };
}

export async function loadSeeders(
	seedersFolder: URL,
): Promise<Seeder<TransactionSql>[]> {
	const fileNames = listSeederFileNames(await readdir(seedersFolder));

	return Promise.all(
		fileNames.map((fileName) => loadSeeder(seedersFolder, fileName)),
	);
}
