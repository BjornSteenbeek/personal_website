"use client";

import { RoundOver } from "@/components/Hero/components/AsteroidGame/components/RoundOver";
import { ScoreAttackHud } from "@/components/Hero/components/AsteroidGame/components/ScoreAttackHud";
import type { ScoreAttack } from "@/components/Hero/components/AsteroidGame/hooks/useScoreAttack";

type AsteroidGameProps = {
	scoreAttack: ScoreAttack;
};

export function AsteroidGame({ scoreAttack }: AsteroidGameProps) {
	if (scoreAttack.phase === "playing") {
		return <ScoreAttackHud round={scoreAttack.round} />;
	}
	if (scoreAttack.phase === "finished") {
		return (
			<RoundOver
				score={scoreAttack.round.score}
				onPlayAgain={scoreAttack.beginRound}
				onBackToSite={scoreAttack.leaveResult}
			/>
		);
	}
	return null;
}
