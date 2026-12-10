import type { LeaderboardEntry } from "@/helpers/leaderboard/leaderboardEntry";

export type TopScores =
	| { status: "loading" }
	| { status: "unavailable" }
	| { status: "loaded"; entries: LeaderboardEntry[] };

const unavailable: TopScores = { status: "unavailable" };

export async function fetchTopScores(signal: AbortSignal): Promise<TopScores> {
	try {
		const response = await fetch("/api/leaderboard", {
			cache: "no-store",
			signal,
		});
		if (!response.ok) {
			return unavailable;
		}
		const { entries } = (await response.json()) as {
			entries: LeaderboardEntry[];
		};
		return { status: "loaded", entries };
	} catch {
		return unavailable;
	}
}
