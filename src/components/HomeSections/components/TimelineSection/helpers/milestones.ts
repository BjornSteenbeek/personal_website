import type { TimelineTag } from "@/components/HomeSections/components/TimelineSection/helpers/timelineTags";

export type Milestone = {
	period: string;
	title: string;
	text: string;
	tag: TimelineTag;
	isHighlighted?: boolean;
};

export const ongoingPeriod = "NOW";

export const milestones: readonly Milestone[] = [
	{
		period: ongoingPeriod,
		title: "Building Space Horror Game 3D",
		text: "A space horror game in 3D. Follow along in the devlog.",
		tag: "gameDev",
		isHighlighted: true,
	},
	{
		period: ongoingPeriod,
		title: "Fullstack developer at Enrise",
		text: "Building web applications with TypeScript and PHP.",
		tag: "work",
	},
	{
		period: "2023",
		title: "Bachelor's degree HBO-ICT",
		text: "Graduated in HBO-ICT at Windesheim.",
		tag: "education",
	},
	{
		period: "2022",
		title: "Minor in game development",
		text: "Made a game together with other students.",
		tag: "education",
	},
	{
		period: "2017–2023",
		title: "Seven internships",
		text: "Explored many different workplaces, and learned Unity by making small games such as Pong and Frogger and building game systems.",
		tag: "work",
	},
];
