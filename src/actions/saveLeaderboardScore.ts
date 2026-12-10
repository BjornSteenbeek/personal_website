"use server";

import { headers } from "next/headers";
import { storeScore } from "@/actions/helpers/leaderboardScores";
import {
	checkLeaderboardName,
	type LeaderboardNameCheck,
} from "@/helpers/leaderboard/checkLeaderboardName";
import { clientIpAddress } from "@/helpers/leaderboard/clientIpAddress";
import {
	hashIpAddress,
	readIpHashSecret,
} from "@/helpers/leaderboard/hashIpAddress";
import { isSavableScore } from "@/helpers/leaderboard/leaderboardScore";

export type SaveScoreResult =
	| { status: "saved"; rank: number }
	| { status: "rejected"; message: string };

const couldNotSaveMessage = "Your score could not be saved. Try again.";

type NameProblem = Extract<LeaderboardNameCheck, { isValid: false }>["problem"];

const nameProblemMessages: Record<NameProblem, string> = {
	empty: "Please enter a name.",
	profane: "Please pick a different name.",
	notAllowed: couldNotSaveMessage,
};

function rejected(message: string): SaveScoreResult {
	return { status: "rejected", message };
}

async function storeForThisVisitor(name: string, score: number) {
	const ipHash = hashIpAddress(
		clientIpAddress(await headers()),
		readIpHashSecret(),
	);
	return storeScore({ name, score, ipHash });
}

export async function saveLeaderboardScore(
	submittedName: unknown,
	submittedScore: unknown,
): Promise<SaveScoreResult> {
	const nameCheck = checkLeaderboardName(submittedName);
	if (!nameCheck.isValid) {
		return rejected(nameProblemMessages[nameCheck.problem]);
	}
	if (!isSavableScore(submittedScore)) {
		return rejected(couldNotSaveMessage);
	}
	try {
		const outcome = await storeForThisVisitor(nameCheck.name, submittedScore);
		if (outcome.status === "tooSoon") {
			return rejected("Please wait a moment before saving another score.");
		}
		return { status: "saved", rank: outcome.rank };
	} catch (error) {
		console.error("Saving a leaderboard score failed.", error);
		return rejected(couldNotSaveMessage);
	}
}
