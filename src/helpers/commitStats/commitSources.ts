import type { CommitCount } from "@/helpers/commitStats/commitStats";
import { fetchGithubCommitCount } from "@/helpers/commitStats/githubCommitCount";
import { fetchGitlabCommitCount } from "@/helpers/commitStats/gitlabCommitCount";

export type CommitSource = {
	name: string;
	countCommits: (now: Date) => Promise<CommitCount>;
};

type Environment = Record<string, string | undefined>;

type CommitSourceSetup = {
	name: string;
	tokenVariable: string;
	countCommits: (token: string, now: Date) => Promise<CommitCount>;
};

const commitSourceSetups: readonly CommitSourceSetup[] = [
	{
		name: "GitHub BjornSteenbeek",
		tokenVariable: "GITHUB_PERSONAL_TOKEN",
		countCommits: fetchGithubCommitCount,
	},
	{
		name: "GitHub bjornsteenbeekEnrise",
		tokenVariable: "GITHUB_ENRISE_TOKEN",
		countCommits: fetchGithubCommitCount,
	},
	{
		name: "gitlab.com",
		tokenVariable: "GITLAB_COM_TOKEN",
		countCommits: (token) =>
			fetchGitlabCommitCount("https://gitlab.com", token),
	},
	{
		name: "gitlab.enrise.com",
		tokenVariable: "GITLAB_ENRISE_TOKEN",
		countCommits: (token) =>
			fetchGitlabCommitCount("https://gitlab.enrise.com", token),
	},
];

export function configuredCommitSources(
	environment: Environment = process.env,
): CommitSource[] {
	return commitSourceSetups.flatMap((setup) => {
		const token = environment[setup.tokenVariable];
		if (!token) {
			return [];
		}
		return [
			{
				name: setup.name,
				countCommits: (now: Date) => setup.countCommits(token, now),
			},
		];
	});
}
