"use client";

import { LeaderboardPanel } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/LeaderboardPanel";
import { RoundOver } from "@/components/Hero/components/AsteroidGame/components/RoundOver";
import { ScoreAttackHud } from "@/components/Hero/components/AsteroidGame/components/ScoreAttackHud";
import type { ScoreAttack } from "@/components/Hero/components/AsteroidGame/hooks/useScoreAttack";

type AsteroidGameProps = {
	scoreAttack: ScoreAttack;
	isLeaderboardOpen: boolean;
	onCloseLeaderboard: () => void;
	onStartRound: () => void;
};

export function AsteroidGame({
	scoreAttack,
	isLeaderboardOpen,
	onCloseLeaderboard,
	onStartRound,
}: AsteroidGameProps) {
	if (scoreAttack.phase === "playing") {
		return <ScoreAttackHud round={scoreAttack.round} />;
	}
	if (scoreAttack.phase === "finished") {
		return (
			<RoundOver
				score={scoreAttack.round.score}
				onPlayAgain={onStartRound}
				onBackToSite={scoreAttack.leaveResult}
			/>
		);
	}
	if (isLeaderboardOpen) {
		return (
			<LeaderboardPanel
				onClose={onCloseLeaderboard}
				onStartRound={onStartRound}
			/>
		);
	}
	return null;
}
