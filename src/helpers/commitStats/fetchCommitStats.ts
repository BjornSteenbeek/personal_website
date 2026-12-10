import {
	type CommitSource,
	configuredCommitSources,
} from "@/helpers/commitStats/commitSources";
import {
	type CommitStats,
	calculateCommitStats,
} from "@/helpers/commitStats/commitStats";

async function countCommitsOf(source: CommitSource, now: Date) {
	try {
		return await source.countCommits(now);
	} catch (error) {
		throw new Error(`Counting the commits on ${source.name} failed.`, {
			cause: error,
		});
	}
}

export async function fetchCommitStats(
	now = new Date(),
	sources: readonly CommitSource[] = configuredCommitSources(),
): Promise<CommitStats | null> {
	if (sources.length === 0) {
		console.warn("No commit source has a token, so there are no commit stats.");
		return null;
	}

	try {
		const commitCounts = await Promise.all(
			sources.map((source) => countCommitsOf(source, now)),
		);
		return calculateCommitStats(commitCounts, now);
	} catch (error) {
		console.error("Reading the commit stats failed.", error);
		return null;
	}
}
