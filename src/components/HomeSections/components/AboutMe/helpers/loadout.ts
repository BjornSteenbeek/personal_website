export type LoadoutItem = {
	label: string;
	value: string;
	isHighlighted?: boolean;
};

export const loadout: readonly LoadoutItem[] = [
	{ label: "Day job", value: "Fullstack web", isHighlighted: true },
	{ label: "Night job", value: "Game development" },
	{ label: "Graphics", value: "Learning shaders" },
	{ label: "Language", value: "TypeScript · PHP · GDScript" },
	{ label: "Framework", value: "Next.js · Laravel · Symfony" },
	{ label: "Engine", value: "Godot" },
];
