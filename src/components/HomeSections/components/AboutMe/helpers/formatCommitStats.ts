import type { CommitStats } from "@/helpers/commitStats/commitStats";

const missingNumber = "—";

const totalFormat = new Intl.NumberFormat("en-US");

const averageFormat = new Intl.NumberFormat("en-US", {
	minimumFractionDigits: 1,
	maximumFractionDigits: 1,
});

export type FormattedCommitStats = {
	total: string;
	averagePerDay: string;
};

export function formatCommitStats(
	commitStats: CommitStats | null,
): FormattedCommitStats {
	if (!commitStats) {
		return { total: missingNumber, averagePerDay: missingNumber };
	}

	return {
		total: totalFormat.format(commitStats.total),
		averagePerDay: averageFormat.format(commitStats.averagePerDay),
	};
}
