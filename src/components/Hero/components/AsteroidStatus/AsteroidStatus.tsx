"use client";

import { HStack, Text, useSlotRecipe } from "@chakra-ui/react";
import { PauseButton } from "@/components/Hero/components/AsteroidStatus/components/PauseButton";
import { formatCount } from "@/components/Hero/components/AsteroidStatus/helpers/formatCount";
import { asteroidStatusRecipe } from "@/theme/recipes/asteroidStatus";

type AsteroidStatusProps = {
	rocksBroken: number;
	rocksSwallowed: number;
	isPaused: boolean;
	onTogglePause: () => void;
};

export function AsteroidStatus({
	rocksBroken,
	rocksSwallowed,
	isPaused,
	onTogglePause,
}: AsteroidStatusProps) {
	const styles = useSlotRecipe({ recipe: asteroidStatusRecipe })();

	return (
		<HStack
			data-testid="asteroid-status"
			position="relative"
			justifyContent="space-between"
			flexWrap="wrap"
			gap="4"
			paddingBottom="7"
			pointerEvents="none"
			css={styles.root}
		>
			<HStack flexWrap="wrap" columnGap="6" rowGap="2">
				<Text css={styles.label}>
					Rocks broken{" "}
					<Text as="span" css={styles.brokenCount}>
						{formatCount(rocksBroken)}
					</Text>
				</Text>
				<Text css={styles.label}>
					Lost to the void{" "}
					<Text as="span" css={styles.swallowedCount}>
						{formatCount(rocksSwallowed)}
					</Text>
				</Text>
				<Text css={styles.label}>
					{isPaused ? "Resume" : "Click a rock to break it"}
				</Text>
			</HStack>
			<PauseButton isPaused={isPaused} onTogglePause={onTogglePause} />
		</HStack>
	);
}
