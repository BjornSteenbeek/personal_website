import {
	englishDataset,
	englishRecommendedTransformers,
	RegExpMatcher,
} from "obscenity";
import {
	allowedNamePattern,
	maxLeaderboardNameLength,
} from "@/helpers/leaderboard/leaderboardNameCharacters";

export type LeaderboardNameCheck =
	| { isValid: true; name: string }
	| { isValid: false; problem: "empty" | "notAllowed" | "profane" };

const nameSeparators = /[ _.-]/g;

const swearWordMatcher = new RegExpMatcher({
	...englishDataset.build(),
	...englishRecommendedTransformers,
});

function containsSwearWord(name: string) {
	const nameWithoutSeparators = name.replace(nameSeparators, "");
	return (
		swearWordMatcher.hasMatch(name) ||
		swearWordMatcher.hasMatch(nameWithoutSeparators)
	);
}

export function checkLeaderboardName(
	submittedName: unknown,
): LeaderboardNameCheck {
	if (typeof submittedName !== "string") {
		return { isValid: false, problem: "notAllowed" };
	}
	const name = submittedName.trim();
	if (name === "") {
		return { isValid: false, problem: "empty" };
	}
	if (
		name.length > maxLeaderboardNameLength ||
		!allowedNamePattern.test(name)
	) {
		return { isValid: false, problem: "notAllowed" };
	}
	if (containsSwearWord(name)) {
		return { isValid: false, problem: "profane" };
	}
	return { isValid: true, name };
}
