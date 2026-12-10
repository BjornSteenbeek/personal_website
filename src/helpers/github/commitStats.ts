export type CommitStats = {
	total: number;
	averagePerDay: number;
};

const millisecondsPerDay = 24 * 60 * 60 * 1000;

function daysBetween(start: Date, end: Date) {
	return (end.getTime() - start.getTime()) / millisecondsPerDay;
}

export function calculateCommitStats(
	total: number,
	accountCreatedAt: Date,
	now: Date,
): CommitStats {
	const daysSinceAccountCreated = Math.max(
		1,
		daysBetween(accountCreatedAt, now),
	);

	return {
		total,
		averagePerDay: total / daysSinceAccountCreated,
	};
}
