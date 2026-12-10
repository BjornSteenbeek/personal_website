"use client";

import { useEffect, useState } from "react";
import {
	fetchTopScores,
	type TopScores,
} from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/helpers/fetchTopScores";

export function useTopScores() {
	const [topScores, setTopScores] = useState<TopScores>({ status: "loading" });

	useEffect(() => {
		const request = new AbortController();
		fetchTopScores(request.signal).then((loaded) => {
			if (!request.signal.aborted) {
				setTopScores(loaded);
			}
		});
		return () => request.abort();
	}, []);

	return topScores;
}
