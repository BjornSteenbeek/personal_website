import { Container, Heading } from "@chakra-ui/react";

export default function HomePage() {
	return (
		<Container as="main" maxW="3xl" paddingY="16">
			<Heading as="h1" textStyle="h1" color="text.primary">
				Björn Steenbeek
			</Heading>
		</Container>
	);
}
