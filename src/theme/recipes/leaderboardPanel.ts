import { defineSlotRecipe } from "@chakra-ui/react";

const scoreColumns = "44px 1fr auto";

export const leaderboardPanelRecipe = defineSlotRecipe({
	className: "leaderboard-panel",
	slots: ["eyebrow", "title", "columns", "row", "message", "footer"],
	base: {
		eyebrow: {
			textStyle: "label",
			color: "solar.400",
		},
		title: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "32px",
			lineHeight: "38px",
			color: "text.primary",
		},
		columns: {
			display: "grid",
			gridTemplateColumns: scoreColumns,
			gap: "3",
			paddingBottom: "2.5",
			textStyle: "label",
			letterSpacing: "0.12em",
			color: "text.muted",
		},
		row: {
			display: "grid",
			gridTemplateColumns: scoreColumns,
			gap: "3",
			alignItems: "center",
			paddingY: "11px",
			borderTopWidth: "1px",
			borderColor: "void.800",
			fontFamily: "mono",
			fontSize: "15px",
		},
		message: {
			fontSize: "15px",
			lineHeight: "24px",
			color: "text.secondary",
		},
		footer: {
			paddingTop: "3.5",
			borderTopWidth: "1px",
			borderColor: "void.800",
		},
	},
});
