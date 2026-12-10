import type { Sql, TransactionSql } from "postgres";
import type { SeederRecords } from "./runPendingSeeders.ts";

export function postgresSeederRecords(
	connection: Sql,
): SeederRecords<TransactionSql> {
	return {
		createTableIfMissing: async () => {
			await connection`
				create table if not exists seeders (
					name text primary key,
					ran_at timestamp with time zone not null default now()
				)
			`;
		},
		readRanSeederNames: async () => {
			const rows = await connection<{ name: string }[]>`
				select name from seeders
			`;
			return rows.map((row) => row.name);
		},
		inTransaction: async (work) => {
			await connection.begin(work);
		},
		recordSeeder: async (transaction, name) => {
			await transaction`insert into seeders (name) values (${name})`;
		},
	};
}
