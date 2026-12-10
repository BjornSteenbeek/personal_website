import {
	char,
	date,
	index,
	integer,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { maxLeaderboardNameLength } from "../helpers/leaderboard/leaderboardNameCharacters";

const hexSha256Length = 64;
const maxDevlogSlugLength = 120;
const maxDevlogTitleLength = 160;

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

export const devlogPosts = pgTable(
	"devlog_posts",
	{
		id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
		number: integer("number").notNull().unique(),
		slug: varchar("slug", { length: maxDevlogSlugLength }).notNull().unique(),
		title: varchar("title", { length: maxDevlogTitleLength }).notNull(),
		publishedOn: date("published_on", { mode: "date" }).notNull(),
		excerpt: text("excerpt").notNull(),
		tags: text("tags").array().notNull().default([]),
		coverImageUrl: text("cover_image_url"),
		readingMinutes: integer("reading_minutes").notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.notNull()
			.defaultNow()
			.$onUpdate(() => new Date()),
	},
	(table) => [
		index("devlog_posts_published_on_number_index").on(
			table.publishedOn.desc(),
			table.number.desc(),
		),
	],
);
