import { and, asc, count, desc, eq, gt, lt, or, sql } from "drizzle-orm";
import { getDatabase } from "@/database";
import { leaderboard } from "@/database/schema";
import type { LeaderboardEntry } from "@/helpers/leaderboard/leaderboardEntry";
import { leaderboardSize } from "@/helpers/leaderboard/leaderboardSize";

export const secondsBetweenSavesPerIp = 30;

export type NewLeaderboardScore = Omit<LeaderboardEntry, "id"> & {
	ipHash: string;
};

export type StoreScoreOutcome =
	| { status: "stored"; rank: number }
	| { status: "tooSoon" };

type Transaction = Parameters<
	Parameters<ReturnType<typeof getDatabase>["transaction"]>[0]
>[0];

export async function readTopScores(): Promise<LeaderboardEntry[]> {
	return getDatabase()
		.select({
			id: leaderboard.id,
			name: leaderboard.name,
			score: leaderboard.score,
		})
		.from(leaderboard)
		.orderBy(desc(leaderboard.score), asc(leaderboard.id))
		.limit(leaderboardSize);
}

async function waitForOtherSavesFromSameIp(
	transaction: Transaction,
	ipHash: string,
) {
	await transaction.execute(
		sql`select pg_advisory_xact_lock(hashtext(${ipHash}))`,
	);
}

async function hasSavedRecently(transaction: Transaction, ipHash: string) {
	const [recentSave] = await transaction
		.select({ id: leaderboard.id })
		.from(leaderboard)
		.where(
			and(
				eq(leaderboard.ipHash, ipHash),
				gt(
					leaderboard.createdAt,
					sql`now() - make_interval(secs => ${secondsBetweenSavesPerIp})`,
				),
			),
		)
		.limit(1);
	return recentSave !== undefined;
}

async function rankOfStoredScore(
	transaction: Transaction,
	stored: { id: number; score: number },
) {
	const [scoresAhead] = await transaction
		.select({ total: count() })
		.from(leaderboard)
		.where(
			or(
				gt(leaderboard.score, stored.score),
				and(eq(leaderboard.score, stored.score), lt(leaderboard.id, stored.id)),
			),
		);
	return (scoresAhead?.total ?? 0) + 1;
}

export async function storeScore(
	newScore: NewLeaderboardScore,
): Promise<StoreScoreOutcome> {
	return getDatabase().transaction(async (transaction) => {
		await waitForOtherSavesFromSameIp(transaction, newScore.ipHash);
		if (await hasSavedRecently(transaction, newScore.ipHash)) {
			return { status: "tooSoon" };
		}
		const [stored] = await transaction
			.insert(leaderboard)
			.values(newScore)
			.returning({ id: leaderboard.id, score: leaderboard.score });
		return {
			status: "stored",
			rank: await rankOfStoredScore(transaction, stored),
		};
	});
}
