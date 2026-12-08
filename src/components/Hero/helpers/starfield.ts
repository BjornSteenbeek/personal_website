export type Star = {
	left: string;
	top: string;
	size: string;
	opacity: number;
};

const largeStarChance = 0.15;
const dimmestStarOpacity = 0.2;
const brightnessRange = 0.6;

function pseudoRandomFraction(seed: number) {
	const firstMix = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
	const secondMix = Math.imul(firstMix ^ (firstMix >>> 16), 0x45d9f3b);
	return ((secondMix ^ (secondMix >>> 16)) >>> 0) / 2 ** 32;
}

function toPercentage(fraction: number) {
	return `${(fraction * 100).toFixed(2)}%`;
}

function placeStar(starIndex: number): Star {
	const [horizontal, vertical, sizeRoll, brightness] = [1, 2, 3, 4].map(
		(offset) => pseudoRandomFraction(starIndex * 4 + offset),
	);
	const isLargeStar = sizeRoll < largeStarChance;

	return {
		left: toPercentage(horizontal),
		top: toPercentage(vertical),
		size: isLargeStar ? "3px" : "2px",
		opacity: Number(
			(dimmestStarOpacity + brightness * brightnessRange).toFixed(2),
		),
	};
}

export function createStarfield(starCount: number) {
	return Array.from({ length: starCount }, (_, starIndex) =>
		placeStar(starIndex),
	);
}
