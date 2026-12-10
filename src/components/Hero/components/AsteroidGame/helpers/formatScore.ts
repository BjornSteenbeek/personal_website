const scoreDigits = 5;

export function formatScore(score: number) {
	return String(score).padStart(scoreDigits, "0");
}
