import type { CommitCount } from "@/helpers/commitStats/commitStats";
import { fetchGithubCommitCount } from "@/helpers/commitStats/githubCommitCount";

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
