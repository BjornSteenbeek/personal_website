import type { CommitCount } from "@/helpers/commitStats/commitStats";
import { fetchForADay } from "@/helpers/commitStats/fetchForADay";
import { readCount, readDate } from "@/helpers/commitStats/readApiValues";

type GitlabUser = {
	created_at: string;
};

type GitlabPushEvent = {
	push_data?: { commit_count?: number };
};

const maxEventPages = 50;

function requestGitlab(baseUrl: string, token: string, path: string) {
	return fetchForADay(`${baseUrl}/api/v4${path}`, {
		headers: { "PRIVATE-TOKEN": token },
	});
}

function commitsPushedIn(events: readonly GitlabPushEvent[]) {
	return events.reduce(
		(sum, event) =>
			sum +
			readCount(event.push_data?.commit_count ?? 0, "a GitLab commit count"),
		0,
	);
}

async function countPushedCommits(
	baseUrl: string,
	token: string,
	page = 1,
): Promise<number> {
	const response = await requestGitlab(
		baseUrl,
		token,
		`/events?action=pushed&per_page=100&page=${page}`,
	);
	const commitsOnPage = commitsPushedIn(await response.json());
	const nextPage = Number(response.headers.get("x-next-page"));

	if (!nextPage || page >= maxEventPages) {
		return commitsOnPage;
	}
	return commitsOnPage + (await countPushedCommits(baseUrl, token, nextPage));
}

export async function fetchGitlabCommitCount(
	baseUrl: string,
	token: string,
): Promise<CommitCount> {
	const userResponse = await requestGitlab(baseUrl, token, "/user");
	const user: GitlabUser = await userResponse.json();

	return {
		total: await countPushedCommits(baseUrl, token),
		countingSince: readDate(user.created_at, "the GitLab created_at"),
	};
}
