import { Box } from "@chakra-ui/react";
import { Hero } from "@/components/Hero/Hero";
import { HomeSections } from "@/components/HomeSections/HomeSections";
import { fetchCommitStats } from "@/helpers/github/fetchCommitStats";

export default async function HomePage() {
	const commitStats = await fetchCommitStats();

	return (
		<Box as="main">
			<Hero />
			<HomeSections commitStats={commitStats} />
		</Box>
	);
}
