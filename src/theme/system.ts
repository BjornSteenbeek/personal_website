import {
	createSystem,
	defaultConfig,
	defineConfig,
	defineTokens,
} from "@chakra-ui/react";
import { colorTokens, semanticColorTokens } from "@/theme/colors";
import { radiusTokens } from "@/theme/radii";
import { aboutMeRecipe } from "@/theme/recipes/aboutMe";
import { asteroidFieldRecipe } from "@/theme/recipes/asteroidField";
import { asteroidStatusRecipe } from "@/theme/recipes/asteroidStatus";
import { blackHoleRecipe } from "@/theme/recipes/blackHole";
import { blackHoleMarkRecipe } from "@/theme/recipes/blackHoleMark";
import { commitStatRecipe } from "@/theme/recipes/commitStat";
import { currentlyCardRecipe } from "@/theme/recipes/currentlyCard";
import { devlogCardRecipe } from "@/theme/recipes/devlogCard";
import { devlogCoverRecipe } from "@/theme/recipes/devlogCover";
import { devlogPostsRecipe } from "@/theme/recipes/devlogPosts";
import { devlogTagRecipe } from "@/theme/recipes/devlogTag";
import { footerLinkRecipe } from "@/theme/recipes/footerLink";
import { gamePanelRecipe } from "@/theme/recipes/gamePanel";
import { headerBarRecipe } from "@/theme/recipes/headerBar";
import { heroRecipe } from "@/theme/recipes/hero";
import { heroLinkRecipe } from "@/theme/recipes/heroLink";
import { heroTextRecipe } from "@/theme/recipes/heroText";
import { homeSectionRecipe } from "@/theme/recipes/homeSection";
import { hudButtonRecipe } from "@/theme/recipes/hudButton";
import { iconButtonRecipe } from "@/theme/recipes/iconButton";
import { leaderboardPanelRecipe } from "@/theme/recipes/leaderboardPanel";
import { leaderboardRowRecipe } from "@/theme/recipes/leaderboardRow";
import { loadoutCardRecipe } from "@/theme/recipes/loadoutCard";
import { navLinkRecipe } from "@/theme/recipes/navLink";
import { panelButtonRecipe } from "@/theme/recipes/panelButton";
import { portraitRecipe } from "@/theme/recipes/portrait";
import { portraitCornerRecipe } from "@/theme/recipes/portraitCorner";
import { profileLinkRecipe } from "@/theme/recipes/profileLink";
import { roundOverRecipe } from "@/theme/recipes/roundOver";
import { scoreAttackHudRecipe } from "@/theme/recipes/scoreAttackHud";
import { siteFooterRecipe } from "@/theme/recipes/siteFooter";
import { siteHeaderRecipe } from "@/theme/recipes/siteHeader";
import { textFieldRecipe } from "@/theme/recipes/textField";
import { timelineCornerRecipe } from "@/theme/recipes/timelineCorner";
import { timelineEntryRecipe } from "@/theme/recipes/timelineEntry";
import { timelineLinkRecipe } from "@/theme/recipes/timelineLink";
import { timelinePanelRecipe } from "@/theme/recipes/timelinePanel";
import { timelineTagRecipe } from "@/theme/recipes/timelineTag";
import { shadowTokens } from "@/theme/shadows";
import { spacingTokens } from "@/theme/spacing";
import { textStyles } from "@/theme/typography";

const fontTokens = defineTokens.fonts({
	heading: { value: "var(--font-space-grotesk), system-ui, sans-serif" },
	body: { value: "var(--font-inter), system-ui, sans-serif" },
	mono: { value: "var(--font-jetbrains-mono), ui-monospace, monospace" },
});

export const spaceKeptFreeForStickyHeader = "120px";

const eventHorizonConfig = defineConfig({
	globalCss: {
		"html, body": {
			backgroundColor: "bg.canvas",
			color: "text.primary",
		},
		body: {
			display: "flex",
			flexDirection: "column",
			minHeight: "100dvh",
		},
		html: {
			colorPalette: "solar",
			scrollPaddingTop: spaceKeptFreeForStickyHeader,
		},
	},
	theme: {
		tokens: {
			colors: colorTokens,
			fonts: fontTokens,
			radii: radiusTokens,
			shadows: shadowTokens,
			spacing: spacingTokens,
		},
		semanticTokens: {
			colors: semanticColorTokens,
		},
		textStyles,
		recipes: {
			devlogTag: devlogTagRecipe,
			asteroidField: asteroidFieldRecipe,
			blackHole: blackHoleRecipe,
			blackHoleMark: blackHoleMarkRecipe,
			footerLink: footerLinkRecipe,
			gamePanel: gamePanelRecipe,
			headerBar: headerBarRecipe,
			heroLink: heroLinkRecipe,
			heroText: heroTextRecipe,
			hudButton: hudButtonRecipe,
			iconButton: iconButtonRecipe,
			navLink: navLinkRecipe,
			panelButton: panelButtonRecipe,
			portraitCorner: portraitCornerRecipe,
			profileLink: profileLinkRecipe,
			siteFooter: siteFooterRecipe,
			siteHeader: siteHeaderRecipe,
			timelineCorner: timelineCornerRecipe,
			timelineLink: timelineLinkRecipe,
			timelinePanel: timelinePanelRecipe,
			timelineTag: timelineTagRecipe,
		},
		slotRecipes: {
			aboutMe: aboutMeRecipe,
			asteroidStatus: asteroidStatusRecipe,
			commitStat: commitStatRecipe,
			currentlyCard: currentlyCardRecipe,
			devlogCard: devlogCardRecipe,
			devlogCover: devlogCoverRecipe,
			devlogPosts: devlogPostsRecipe,
			hero: heroRecipe,
			homeSection: homeSectionRecipe,
			leaderboardPanel: leaderboardPanelRecipe,
			leaderboardRow: leaderboardRowRecipe,
			loadoutCard: loadoutCardRecipe,
			portrait: portraitRecipe,
			roundOver: roundOverRecipe,
			scoreAttackHud: scoreAttackHudRecipe,
			textField: textFieldRecipe,
			timelineEntry: timelineEntryRecipe,
		},
	},
});

export const system = createSystem(defaultConfig, eventHorizonConfig);
