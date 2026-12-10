import postgres from "postgres";
import { readDatabaseUrl } from "./readDatabaseUrl.ts";

const singleConnection = 1;

const exampleDevlogPosts = [
	{
		number: 1,
		slug: "making-the-black-hole-pull",
		title: "Making the black hole pull",
		published_on: "2026-11-10",
		excerpt:
			"How the gravity well works, and why asteroids spiral in instead of dropping straight into the event horizon.",
		tags: ["physics"],
		reading_minutes: 5,
	},
	{
		number: 2,
		slug: "pixel-asteroids-lit-like-a-shader",
		title: "Pixel asteroids, lit like a shader",
		published_on: "2026-11-24",
		excerpt:
			"Baking normals into each rock, lighting them with the accretion disk, and dithering the result down to a handful of colours.",
		tags: ["shaders"],
		reading_minutes: 8,
	},
	{
		number: 3,
		slug: "a-30-second-score-attack-on-my-homepage",
		title: "A 30-second score attack on my homepage",
		published_on: "2026-12-08",
		excerpt:
			"Turning the hero into a tiny game: a timer, combos for quick hits, and a leaderboard that will move to the backend later.",
		tags: ["gamedev", "web"],
		reading_minutes: 6,
	},
];

const connection = postgres(readDatabaseUrl(), { max: singleConnection });

try {
	await connection`
		insert into devlog_posts ${connection(exampleDevlogPosts)}
		on conflict (slug) do nothing
	`;
	console.log("The example devlog posts are in the database.");
} finally {
	await connection.end();
}
