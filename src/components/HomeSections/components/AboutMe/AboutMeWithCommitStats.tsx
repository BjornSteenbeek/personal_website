import { AboutMe } from "@/components/HomeSections/components/AboutMe/AboutMe";
import { fetchCommitStats } from "@/helpers/commitStats/fetchCommitStats";

export async function AboutMeWithCommitStats() {
	return <AboutMe commitStats={await fetchCommitStats()} />;
}
