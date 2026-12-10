import { Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { aboutMeRecipe } from "@/theme/recipes/aboutMe";

export function Introduction() {
	const styles = useSlotRecipe({ recipe: aboutMeRecipe })();

	return (
		<VStack alignItems="flex-start" gap="4" maxWidth="620px">
			<Text css={styles.lead}>
				By day I'm a fullstack developer at Enrise, working in TypeScript and
				PHP. By night I swap the browser for Godot and work on a space horror
				game in 3D.
			</Text>
			<Text css={styles.body}>
				Making something from nothing drives me to make something, I love the
				journey and the results that come from my hands. Showing what I made and
				make my friends try out something that I made gives me a lot of energy!
			</Text>
		</VStack>
	);
}
