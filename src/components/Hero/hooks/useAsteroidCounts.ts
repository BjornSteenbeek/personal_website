"use client";

import { useCallback, useState } from "react";

export function useAsteroidCounts() {
	const [rocksBroken, setRocksBroken] = useState(0);
	const [rocksSwallowed, setRocksSwallowed] = useState(0);

	const countBrokenRock = useCallback(
		() => setRocksBroken((count) => count + 1),
		[],
	);
	const countSwallowedRocks = useCallback(
		(swallowedCount: number) =>
			setRocksSwallowed((count) => count + swallowedCount),
		[],
	);

	return { rocksBroken, rocksSwallowed, countBrokenRock, countSwallowedRocks };
}
