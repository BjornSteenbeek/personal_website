import {
	char,
	index,
	integer,
	pgTable,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { maxLeaderboardNameLength } from "../helpers/leaderboard/leaderboardNameCharacters";

const hexSha256Length = 64;

export const leaderboard = pgTable(
	"leaderboard",
	{
		id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
		name: varchar("name", { length: maxLeaderboardNameLength }).notNull(),
		score: integer("score").notNull(),
		ipHash: char("ip_hash", { length: hexSha256Length }).notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.notNull()
			.defaultNow()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		index("leaderboard_ip_hash_created_at_index").on(
			table.ipHash,
			table.createdAt,
		),
		index("leaderboard_score_id_index").on(table.score.desc(), table.id),
	],
);
