export type SectionIntroduction = {
	eyebrow: string;
	title: string;
	introduction?: string;
};

export const sectionIntroductions: Record<string, SectionIntroduction> = {
	work: {
		eyebrow: "Work",
		title: "Selected work",
	},
	devlog: {
		eyebrow: "Devlog",
		title: "Notes from the build",
		introduction:
			"Short posts on what I'm making, what broke, and what I learned fixing it.",
	},
	timeline: {
		eyebrow: "Timeline",
		title: "The road so far",
		introduction:
			"From the first line of code to fullstack by day and game dev by night.",
	},
	about: {
		eyebrow: "About me",
		title: "Hi, I'm Björn Steenbeek",
	},
};
