"use client";

import { useState } from "react";
import { Placement } from "@/components/Hero/components/AsteroidGame/components/SaveScore/components/Placement";
import { SaveScoreForm } from "@/components/Hero/components/AsteroidGame/components/SaveScore/components/SaveScoreForm";

type SaveScoreProps = {
	score: number;
};

export function SaveScore({ score }: SaveScoreProps) {
	const [savedRank, setSavedRank] = useState<number | null>(null);

	if (savedRank !== null) {
		return <Placement rank={savedRank} />;
	}
	return <SaveScoreForm score={score} onSaved={setSavedRank} />;
}
