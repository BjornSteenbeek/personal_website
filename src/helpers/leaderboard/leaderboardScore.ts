export const lowestSavableScore = 1;
export const highestSavableScore = 50_000;

export function isSavableScore(score: unknown): score is number {
	return (
		typeof score === "number" &&
		Number.isInteger(score) &&
		score >= lowestSavableScore &&
		score <= highestSavableScore
	);
}
