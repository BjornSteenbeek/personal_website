import { Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { commitStatRecipe } from "@/theme/recipes/commitStat";

type CommitStatProps = {
	value: string;
	caption: string;
	isHighlighted?: boolean;
};

export function CommitStat({
	value,
	caption,
	isHighlighted = false,
}: CommitStatProps) {
	const styles = useSlotRecipe({ recipe: commitStatRecipe })({
		isHighlighted,
	});

	return (
		<VStack as="li" alignItems="flex-start" gap="0.5" css={styles.root}>
			<Text as="span" css={styles.value}>
				{value}
			</Text>
			<Text as="span" css={styles.caption}>
				{caption}
			</Text>
		</VStack>
	);
}
