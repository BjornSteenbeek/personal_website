"use client";

import { useSlotRecipe, VStack } from "@chakra-ui/react";
import { useRef } from "react";
import { AsteroidField } from "@/components/Hero/components/AsteroidField/AsteroidField";
import { idlePace } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { AsteroidStatus } from "@/components/Hero/components/AsteroidStatus/AsteroidStatus";
import { HeroBlackHole } from "@/components/Hero/components/HeroBlackHole";
import { HeroText } from "@/components/Hero/components/HeroText";
import { Starfield } from "@/components/Hero/components/Starfield";
import { useAsteroidCounts } from "@/components/Hero/hooks/useAsteroidCounts";
import { useHeroPause } from "@/components/Hero/hooks/useHeroPause";
import { heroRecipe } from "@/theme/recipes/hero";
import { spaceKeptFreeForStickyHeader } from "@/theme/system";

export function Hero() {
	const styles = useSlotRecipe({ recipe: heroRecipe })();
	const holeAnchorRef = useRef<HTMLDivElement>(null);
	const counts = useAsteroidCounts();
	const { isPaused, togglePause } = useHeroPause();

	return (
		<VStack
			as="section"
			aria-labelledby="hero-title"
			position="relative"
			alignItems="stretch"
			gap="0"
			minHeight={`calc(100svh - ${spaceKeptFreeForStickyHeader})`}
			overflow="hidden"
			css={styles.root}
		>
			<Starfield />
			<HeroBlackHole anchorRef={holeAnchorRef} isPaused={isPaused} />
			<AsteroidField
				holeAnchorRef={holeAnchorRef}
				isPaused={isPaused}
				pace={idlePace}
				onRockBroken={counts.countBrokenRock}
				onRocksSwallowed={counts.countSwallowedRocks}
			/>
			<HeroText />
			<AsteroidStatus
				rocksBroken={counts.rocksBroken}
				rocksSwallowed={counts.rocksSwallowed}
				isPaused={isPaused}
				onTogglePause={togglePause}
			/>
		</VStack>
	);
}
