import { Box, Container, Heading } from "@chakra-ui/react";
import { HomeSections } from "@/components/HomeSections/HomeSections";

export default function HomePage() {
	return (
		<Box as="main">
			<Container maxW="3xl" paddingY="16">
				<Heading as="h1" textStyle="h1" color="text.primary">
					Björn Steenbeek
				</Heading>
			</Container>
			<HomeSections />
		</Box>
	);
}
