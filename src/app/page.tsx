import { Container, Heading, Text } from "@chakra-ui/react";

export default function HomePage() {
  return (
    <Container as="main" maxW="3xl" paddingY="16">
      <Heading as="h1" size="3xl">
        Björn Steenbeek
      </Heading>
      <Text marginTop="4" fontSize="lg">
        This website is under construction.
      </Text>
    </Container>
  );
}
