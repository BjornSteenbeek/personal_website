import {
	type CommitStats,
	calculateCommitStats,
} from "@/helpers/github/commitStats";

export const githubUsername = "BjornSteenbeek";

const oneDayInSeconds = 86400;

type GithubUser = {
	created_at: string;
};

type GithubCommitSearch = {
	total_count: number;
};

async function fetchFromGithub<Body>(path: string): Promise<Body> {
	const response = await fetch(`https://api.github.com${path}`, {
		headers: { Accept: "application/vnd.github+json" },
		next: { revalidate: oneDayInSeconds },
	});

	if (!response.ok) {
		throw new Error(`GitHub answered ${response.status} for ${path}.`);
	}

	return response.json();
}

function readAccountCreatedAt(user: GithubUser) {
	const accountCreatedAt = new Date(user.created_at);
	if (Number.isNaN(accountCreatedAt.getTime())) {
		throw new Error("GitHub sent no valid account creation date.");
	}
	return accountCreatedAt;
}

function readCommitTotal(commitSearch: GithubCommitSearch) {
	if (!Number.isInteger(commitSearch.total_count)) {
		throw new Error("GitHub sent no valid commit total.");
	}
	return commitSearch.total_count;
}

export async function fetchCommitStats(
	now = new Date(),
): Promise<CommitStats | null> {
	try {
		const [user, commitSearch] = await Promise.all([
			fetchFromGithub<GithubUser>(`/users/${githubUsername}`),
			fetchFromGithub<GithubCommitSearch>(
				`/search/commits?q=author:${githubUsername}&per_page=1`,
			),
		]);

		return calculateCommitStats(
			readCommitTotal(commitSearch),
			readAccountCreatedAt(user),
			now,
		);
	} catch (error) {
		console.error("Reading the commit stats from GitHub failed.", error);
		return null;
	}
}
