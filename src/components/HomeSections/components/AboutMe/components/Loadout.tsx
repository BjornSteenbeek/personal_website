import { SimpleGrid, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { loadout } from "@/components/HomeSections/components/AboutMe/helpers/loadout";
import { aboutMeRecipe } from "@/theme/recipes/aboutMe";
import { loadoutCardRecipe } from "@/theme/recipes/loadoutCard";

function LoadoutCard({
	label,
	value,
	isHighlighted = false,
}: (typeof loadout)[number]) {
	const styles = useSlotRecipe({ recipe: loadoutCardRecipe })({
		isHighlighted,
	});

	return (
		<VStack as="li" alignItems="flex-start" gap="1.5" css={styles.root}>
			<Text as="span" css={styles.label}>
				{label}
			</Text>
			<Text as="span" css={styles.value}>
				{value}
			</Text>
		</VStack>
	);
}

export function Loadout() {
	const styles = useSlotRecipe({ recipe: aboutMeRecipe })();

	return (
		<VStack alignItems="stretch" gap="3">
			<Text id="loadout-label" as="span" css={styles.label}>
				Loadout
			</Text>
			<SimpleGrid
				as="ul"
				aria-labelledby="loadout-label"
				columns={{ base: 2, md: 3 }}
				gap="3"
				listStyle="none"
			>
				{loadout.map((item) => (
					<LoadoutCard key={item.label} {...item} />
				))}
			</SimpleGrid>
		</VStack>
	);
}
