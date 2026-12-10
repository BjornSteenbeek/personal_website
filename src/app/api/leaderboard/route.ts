import { readTopScores } from "@/actions/helpers/leaderboardScores";

const unavailableStatus = 503;

export async function GET() {
	try {
		return Response.json({ entries: await readTopScores() });
	} catch (error) {
		console.error("Reading the leaderboard failed.", error);
		return Response.json(
			{ error: "The leaderboard is unavailable." },
			{ status: unavailableStatus },
		);
	}
}
