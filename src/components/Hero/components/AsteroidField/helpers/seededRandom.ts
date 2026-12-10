import type { Random } from "@/components/Hero/components/AsteroidField/helpers/asteroid";

const modulus = 2147483647;
const multiplier = 16807;

export function seededRandom(seed: number): Random {
	const state = { value: seed % modulus || 1 };
	return () => {
		state.value = (state.value * multiplier) % modulus;
		return (state.value - 1) / (modulus - 1);
	};
}
