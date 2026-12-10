import type { BoxProps, StackProps } from "@chakra-ui/react";

export type HomeSectionLayout = "stacked" | "sideBySide";

type HomeSectionLayoutProps = {
	body: StackProps;
	heading: StackProps;
	content: BoxProps;
};

export const homeSectionLayouts: Record<
	HomeSectionLayout,
	HomeSectionLayoutProps
> = {
	stacked: {
		body: { direction: "column", alignItems: "stretch", gap: "10" },
		heading: { maxWidth: "620px" },
		content: {},
	},
	sideBySide: {
		body: {
			direction: { base: "column", md: "row" },
			alignItems: { base: "stretch", md: "flex-start" },
			gap: "16",
			maxWidth: "1280px",
			marginX: "auto",
		},
		heading: { flex: { md: "0 1 420px" } },
		content: { flex: { md: "1 1 0" }, minWidth: "0" },
	},
};
