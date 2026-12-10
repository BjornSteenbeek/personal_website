"use client";

import { Box, HStack, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { formatScore } from "@/components/Hero/components/AsteroidGame/helpers/formatScore";
import {
	comboMultiplier,
	roundLengthInSeconds,
	type ScoreAttackRound,
} from "@/components/Hero/components/AsteroidGame/helpers/scoreAttackRound";
import { scoreAttackHudRecipe } from "@/theme/recipes/scoreAttackHud";

const runningOutFromSeconds = 10;

type ScoreAttackHudProps = {
	round: ScoreAttackRound;
};

export function ScoreAttackHud({ round }: ScoreAttackHudProps) {
	const isRunningOut = round.secondsLeft <= runningOutFromSeconds;
	const styles = useSlotRecipe({ recipe: scoreAttackHudRecipe })({
		urgency: isRunningOut ? "runningOut" : "calm",
	});
	const multiplier = comboMultiplier(round);
	const timeLeftShare = (round.secondsLeft / roundLengthInSeconds) * 100;

	return (
		<VStack
			role="group"
			aria-label="Score attack"
			data-testid="score-attack-hud"
			position="absolute"
			top={{ base: "auto", md: "7" }}
			bottom={{ base: "4", md: "auto" }}
			left="0"
			width="min(340px, 100%)"
			alignItems="stretch"
			gap="3.5"
			css={styles.root}
		>
			<HStack justifyContent="space-between" minHeight="26px">
				<Text css={styles.label}>Score</Text>
				{multiplier > 1 && <Text css={styles.combo}>Combo ×{multiplier}</Text>}
			</HStack>
			<Text css={styles.score}>{formatScore(round.score)}</Text>
			<VStack alignItems="stretch" gap="2">
				<HStack justifyContent="space-between" css={styles.label}>
					<Text>Time</Text>
					<Text css={styles.timeLeft}>{Math.ceil(round.secondsLeft)}s</Text>
				</HStack>
				<Box aria-hidden="true" css={styles.timeTrack}>
					<Box width={`${timeLeftShare}%`} css={styles.timeFill} />
				</Box>
			</VStack>
			<Text css={styles.hint}>
				Large 20 · Medium 50 · Small 100. Quick hits build a combo.
			</Text>
		</VStack>
	);
}
