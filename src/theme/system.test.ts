import { describe, expect, it } from "vitest";
import { spaceKeptFreeForStickyHeader, system } from "@/theme/system";

describe("Event Horizon global styles", () => {
	it("keeps the top of a linked section clear of the sticky header", () => {
		expect(system._config.globalCss?.html).toMatchObject({
			scrollPaddingTop: spaceKeptFreeForStickyHeader,
		});
	});

	it("lets the page fill the screen so the footer sits at the bottom", () => {
		expect(system._config.globalCss?.body).toMatchObject({
			display: "flex",
			flexDirection: "column",
			minHeight: "100dvh",
		});
	});

	it("draws focus rings in the solar palette", () => {
		expect(system._config.globalCss?.html).toMatchObject({
			colorPalette: "solar",
		});
		expect(
			system.tokens.getByName("colors.solar.focusRing")?.originalValue,
		).toBe(system.tokens.getByName("colors.focus.ring")?.originalValue);
	});
});

describe("Event Horizon component styles", () => {
	it.each([
		"blackHole",
		"blackHoleMark",
		"footerLink",
		"gamePanel",
		"headerBar",
		"heroLink",
		"heroText",
		"iconButton",
		"navLink",
		"panelButton",
		"portraitCorner",
		"profileLink",
		"siteFooter",
		"siteHeader",
	])("defines the %s recipe", (recipeName) => {
		expect(system.getRecipe(recipeName)).toBeDefined();
	});

	it.each([
		"aboutMe",
		"commitStat",
		"currentlyCard",
		"hero",
		"homeSection",
		"leaderboardPanel",
		"leaderboardRow",
		"loadoutCard",
		"portrait",
		"roundOver",
		"scoreAttackHud",
		"textField",
	])("defines the %s slot recipe", (recipeName) => {
		expect(system.getSlotRecipe(recipeName)).toBeDefined();
	});

	it("defines the page gutter", () => {
		expect(system.token("spacing.page-gutter")).toBe("clamp(20px, 5vw, 80px)");
	});

	it("defines the header shadow", () => {
		expect(system.token("shadows.header")).toContain("inset");
	});
});
