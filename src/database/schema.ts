import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const maxLeaderboardNameLength = 20;

export const leaderboard = pgTable("leaderboard", {
	id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
	name: varchar("name", { length: maxLeaderboardNameLength }).notNull(),
	score: integer("score").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});
