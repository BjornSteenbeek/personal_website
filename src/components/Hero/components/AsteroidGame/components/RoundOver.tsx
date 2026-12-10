"use client";

import { chakra, HStack, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { GamePanel } from "@/components/Hero/components/AsteroidGame/components/GamePanel";
import { SaveScore } from "@/components/Hero/components/AsteroidGame/components/SaveScore/SaveScore";
import { formatScore } from "@/components/Hero/components/AsteroidGame/helpers/formatScore";
import { panelButtonRecipe } from "@/theme/recipes/panelButton";
import { roundOverRecipe } from "@/theme/recipes/roundOver";

const PanelButton = chakra("button", panelButtonRecipe, {
	defaultProps: { type: "button" },
});

function verdictFor(score: number) {
	if (score === 0) {
		return "No rocks this time. Give it another go?";
	}
	return "Nice shooting. Can you beat it?";
}

type RoundOverProps = {
	score: number;
	onPlayAgain: () => void;
	onBackToSite: () => void;
};

export function RoundOver({
	score,
	onPlayAgain,
	onBackToSite,
}: RoundOverProps) {
	const styles = useSlotRecipe({ recipe: roundOverRecipe })();
	const playAgainRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		playAgainRef.current?.focus();
	}, []);

	return (
		<GamePanel
			variant="alert"
			role="dialog"
			aria-labelledby="round-over-title"
			top="50%"
			transform="translateY(-50%)"
			pointerEvents="auto"
			gap="18px"
		>
			<Text id="round-over-title" css={styles.title}>
				Time's up
			</Text>
			<VStack alignItems="stretch" gap="1.5">
				<Text css={styles.score}>{formatScore(score)}</Text>
				<Text css={styles.verdict}>{verdictFor(score)}</Text>
			</VStack>
			{score > 0 && <SaveScore score={score} />}
			<HStack flexWrap="wrap" gap="2" css={styles.actions}>
				<PanelButton ref={playAgainRef} variant="solar" onClick={onPlayAgain}>
					Play again
				</PanelButton>
				<PanelButton onClick={onBackToSite}>Back to the site</PanelButton>
			</HStack>
		</GamePanel>
	);
}
