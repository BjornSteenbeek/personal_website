export type CommitStats = {
	total: number;
	averagePerDay: number;
};

export type CommitCount = {
	total: number;
	countingSince: Date;
};

const millisecondsPerDay = 24 * 60 * 60 * 1000;

function daysBetween(start: Date, end: Date) {
	return (end.getTime() - start.getTime()) / millisecondsPerDay;
}

function earliestDate(dates: readonly Date[]) {
	return new Date(Math.min(...dates.map((date) => date.getTime())));
}

export function calculateCommitStats(
	commitCounts: readonly CommitCount[],
	now: Date,
): CommitStats {
	const total = commitCounts.reduce((sum, count) => sum + count.total, 0);
	const countingSince = earliestDate(
		commitCounts.map((count) => count.countingSince),
	);
	const daysCounted = Math.max(1, daysBetween(countingSince, now));

	return {
		total,
		averagePerDay: total / daysCounted,
	};
}
