"use client";

import { useSlotRecipe, VStack } from "@chakra-ui/react";
import { useRef } from "react";
import { AsteroidField } from "@/components/Hero/components/AsteroidField/AsteroidField";
import { AsteroidGame } from "@/components/Hero/components/AsteroidGame/AsteroidGame";
import { AsteroidStatus } from "@/components/Hero/components/AsteroidStatus/AsteroidStatus";
import { HeroBlackHole } from "@/components/Hero/components/HeroBlackHole";
import { HeroText } from "@/components/Hero/components/HeroText";
import { Starfield } from "@/components/Hero/components/Starfield";
import { useHeroGame } from "@/components/Hero/hooks/useHeroGame";
import { heroRecipe } from "@/theme/recipes/hero";
import { spaceKeptFreeForStickyHeader } from "@/theme/system";

export function Hero() {
	const styles = useSlotRecipe({ recipe: heroRecipe })();
	const heroRef = useRef<HTMLDivElement>(null);
	const holeAnchorRef = useRef<HTMLDivElement>(null);
	const game = useHeroGame(heroRef);

	return (
		<VStack
			ref={heroRef}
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
			<HeroBlackHole anchorRef={holeAnchorRef} isPaused={game.isPaused} />
			<AsteroidField
				holeAnchorRef={holeAnchorRef}
				isPaused={game.isPaused}
				pace={game.pace}
				onRockBroken={game.breakRock}
				onBonusShipDestroyed={game.scoreAttack.scoreBonusShip}
				onRocksSwallowed={game.counts.countSwallowedRocks}
			/>
			<VStack
				position="relative"
				flex="1"
				alignItems="stretch"
				gap="0"
				pointerEvents="none"
			>
				<HeroText isAway={game.isAwayFromHeroText} />
				<AsteroidGame
					scoreAttack={game.scoreAttack}
					isLeaderboardOpen={game.isLeaderboardOpen}
					onCloseLeaderboard={game.closeLeaderboard}
					onStartRound={game.startRound}
				/>
			</VStack>
			<AsteroidStatus
				rocksBroken={game.counts.rocksBroken}
				rocksSwallowed={game.counts.rocksSwallowed}
				isPaused={game.isPaused}
				isPlaying={game.isPlaying}
				isLeaderboardOpen={game.isLeaderboardOpen}
				onTogglePause={game.togglePause}
				onToggleLeaderboard={game.toggleLeaderboard}
				onStartRound={game.startRound}
				onStopRound={game.scoreAttack.stopRound}
			/>
		</VStack>
	);
}
