import type { CommitCount } from "@/helpers/commitStats/commitStats";
import { fetchForADay } from "@/helpers/commitStats/fetchForADay";
import { readCount, readDate } from "@/helpers/commitStats/readApiValues";

type GithubAnswer<Data> = {
	data?: Data;
	errors?: { message: string }[];
};

type ViewerCreatedAt = {
	viewer: { createdAt: string };
};

type YearlyCommitContributions = {
	viewer: Record<string, { totalCommitContributions: number }>;
};

async function queryGithub<Data>(token: string, query: string): Promise<Data> {
	const response = await fetchForADay("https://api.github.com/graphql", {
		method: "POST",
		headers: {
			Authorization: `bearer ${token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ query }),
	});
	const answer: GithubAnswer<Data> = await response.json();

	if (!answer.data || answer.errors) {
		const reason = answer.errors?.[0]?.message ?? "no data";
		throw new Error(`GitHub refused the query: ${reason}`);
	}

	return answer.data;
}

export function yearsFrom(firstYear: number, lastYear: number) {
	return Array.from(
		{ length: lastYear - firstYear + 1 },
		(_, index) => firstYear + index,
	);
}

function yearlyCommitContribution(year: number, currentYear: number) {
	const from = `from: "${year}-01-01T00:00:00Z"`;
	const range =
		year === currentYear ? from : `${from}, to: "${year}-12-31T23:59:59Z"`;
	return `year${year}: contributionsCollection(${range}) { totalCommitContributions }`;
}

export function yearlyCommitContributionsQuery(
	years: readonly number[],
	currentYear: number,
) {
	const collections = years.map((year) =>
		yearlyCommitContribution(year, currentYear),
	);
	return `{ viewer { ${collections.join(" ")} } }`;
}

export async function fetchGithubCommitCount(
	token: string,
	now: Date,
): Promise<CommitCount> {
	const { viewer } = await queryGithub<ViewerCreatedAt>(
		token,
		"{ viewer { createdAt } }",
	);
	const accountCreatedAt = readDate(viewer.createdAt, "the GitHub createdAt");
	const years = yearsFrom(
		accountCreatedAt.getUTCFullYear(),
		now.getUTCFullYear(),
	);
	const contributions = await queryGithub<YearlyCommitContributions>(
		token,
		yearlyCommitContributionsQuery(years, now.getUTCFullYear()),
	);
	const total = Object.values(contributions.viewer).reduce(
		(sum, year) =>
			sum + readCount(year.totalCommitContributions, "a GitHub commit total"),
		0,
	);

	return { total, countingSince: accountCreatedAt };
}
