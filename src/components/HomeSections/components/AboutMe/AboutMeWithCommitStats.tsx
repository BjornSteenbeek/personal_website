import { AboutMe } from "@/components/HomeSections/components/AboutMe/AboutMe";
import { fetchCommitStats } from "@/helpers/github/fetchCommitStats";

export async function AboutMeWithCommitStats() {
	return <AboutMe commitStats={await fetchCommitStats()} />;
}
