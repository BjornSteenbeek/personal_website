import { Box } from "@chakra-ui/react";
import { Hero } from "@/components/Hero/Hero";
import { HomeSections } from "@/components/HomeSections/HomeSections";

export default function HomePage() {
	return (
		<Box as="main">
			<Hero />
			<HomeSections />
		</Box>
	);
}
