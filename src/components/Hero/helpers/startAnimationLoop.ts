const smoothFrameStepInSeconds = 0.05;

export function startAnimationLoop(
	onFrame: (secondsSinceLastFrame: number) => void,
	longestFrameStepInSeconds = smoothFrameStepInSeconds,
) {
	const loop = {
		frameRequest: 0,
		previousTimestamp: undefined as number | undefined,
	};

	function step(timestamp: number) {
		const previousTimestamp = loop.previousTimestamp ?? timestamp;
		loop.previousTimestamp = timestamp;
		const secondsSinceLastFrame = (timestamp - previousTimestamp) / 1000;
		onFrame(
			Math.min(longestFrameStepInSeconds, Math.max(0, secondsSinceLastFrame)),
		);
		loop.frameRequest = requestAnimationFrame(step);
	}

	loop.frameRequest = requestAnimationFrame(step);
	return () => cancelAnimationFrame(loop.frameRequest);
}
